import time
import csv
import os
from ortools.sat.python import cp_model

def get_primes(limit):
    """Gera números primos até o limite especificado usando divisão simples."""
    primes = []
    for i in range(2, limit + 1):
        is_prime = True
        for p in primes:
            if p * p > i:
                break
            if i % p == 0:
                is_prime = False
                break
        if is_prime:
            primes.append(i)
    return primes

def solve_modular_covering(B, K, timeout_sec=600):
    """
    Resolve o problema da Cobertura Modular (Bacias CRT).
    Verifica se é possível escolher fases phi_p para p <= B 
    tal que toda posição t em [0, K-1] satisfaça t % p == phi_p para algum p.
    """
    primes = get_primes(B)
    model = cp_model.CpModel()
    
    # Variáveis de Decisão: phi_p em [0, p-1]
    phi = {}
    for p in primes:
        phi[p] = model.NewIntVar(0, p - 1, f'phi_{p}')
        
    # Restrições de Cobertura
    # Para toda posição t na janela alvo K, pelo menos um primo deve cobri-la.
    for t in range(K):
        t_covered_vars = []
        for p in primes:
            # b_tp = 1 implica que phi_p == t % p
            b = model.NewBoolVar(f'cov_{t}_{p}')
            target_rem = t % p
            model.Add(phi[p] == target_rem).OnlyEnforceIf(b)
            t_covered_vars.append(b)
            
        # Pelo menos uma variável boolean deve ser verdadeira (t deve ser coberto)
        model.AddBoolOr(t_covered_vars)

    # Configuração do Solver
    solver = cp_model.CpSolver()
    solver.parameters.max_time_in_seconds = timeout_sec
    
    # Desativa logs internos para saída mais limpa
    solver.parameters.log_search_progress = False
    
    # Opcional: Symmetry Breaking ou Heurísticas Específicas do or-tools
    # solver.parameters.search_branching = cp_model.PORTFOLIO_SEARCH

    status_code = solver.Solve(model)
    
    # Captura métricas críticas da Transição de Fase
    branches = solver.NumBranches()
    wall_time = solver.WallTime()
    
    if status_code == cp_model.OPTIMAL or status_code == cp_model.FEASIBLE:
        status = "SAT"
    elif status_code == cp_model.INFEASIBLE:
        status = "UNSAT"
    else:
        status = "TIMEOUT"
        
    return status, wall_time, branches

def map_phase_transition(B, start_K=None):
    """
    Mapeia progressivamente a dificuldade computacional iterando K até atingir UNSAT ou TIMEOUT.
    """
    if start_K is None:
        start_K = B  # Estimativa conservadora inicial
        
    K = start_K
    print(f"\n==========================================")
    print(f" Mapeando Transição de Fase para B = {B}")
    print(f"==========================================")
    
    # Diretório para salvar dados granulares
    os.makedirs("dados", exist_ok=True)
    csv_file = os.path.join("dados", f"curva_transicao_B{B}.csv")
    file_exists = os.path.isfile(csv_file)
    
    with open(csv_file, mode='a', newline='') as f:
        writer = csv.writer(f)
        if not file_exists:
            writer.writerow(["B", "K", "Status", "Tempo_Segundos", "Nos_Avaliados"])
            
        while True:
            status, wall_time, branches = solve_modular_covering(B, K, timeout_sec=1200) # Timeout 20 min
            
            # Formatação do console baseada no tempo para destacar o pico exponencial
            time_str = f"{wall_time:7.3f}s"
            if wall_time > 10.0:
                time_str = f"[!] {time_str}"
            elif wall_time > 1.0:
                time_str = f"[*] {time_str}"
                
            print(f"[B={B:03d}] K={K:03d} | {status:<7} | {time_str} | Nós (Branches): {branches}")
            
            writer.writerow([B, K, status, f"{wall_time:.4f}", branches])
            f.flush()
            
            # Se for UNSAT, encontramos a Muralha Combinatória exata (Jacobsthal maxificado)
            if status == "UNSAT":
                print(f"\n>>> TRANSIÇÃO DE FASE CONCLUÍDA <<<")
                print(f"Limite Combinatório Matemático para B={B} é K_crit = {K - 1}\n")
                break
                
            # Se for TIMEOUT, encontramos a Muralha Computacional (exponencialidade)
            if status == "TIMEOUT":
                print(f"\n>>> MURALHA COMPUTACIONAL ATINGIDA <<<")
                print(f"O solver falhou por Timeout no K={K}.\n")
                break
                
            K += 1

if __name__ == "__main__":
    # Testando limites maiores para mapear o Abismo (Muralha NP)
    # Formato: (Limite_B, Start_K calibrado para não começar no UNSAT)
    limites_testes = [
        (43, 70),
        (47, 80),
        (53, 90),
        (71, 140),
        (97, 240)
    ]
    
    print("Iniciando Orquestrador de Transição de Fase NP/CRT (Escala Abissal)...")
    for b_test, start_k in limites_testes:
        map_phase_transition(b_test, start_K=start_k)
