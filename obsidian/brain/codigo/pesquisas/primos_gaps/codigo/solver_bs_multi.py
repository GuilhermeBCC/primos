import time
import sys
from ortools.sat.python import cp_model

def get_primes(max_prime):
    def is_prime(n):
        if n < 2: return False
        if n < 4: return True
        if n % 2 == 0 or n % 3 == 0: return False
        i = 5
        while i * i <= n:
            if n % i == 0 or n % (i + 2) == 0: return False
            i += 6
        return True
    return [p for p in range(2, max_prime + 1) if is_prime(p)]

def run_cp_sat(B, K, timeout_sec=600):
    primes = get_primes(B)
    model = cp_model.CpModel()
    
    x = {}
    for p in primes:
        x[p] = [model.NewBoolVar(f'x_{p}_{r}') for r in range(p)]
        model.AddExactlyOne(x[p])
    
    # Symmetry breaking: fix phi_2 = 0
    model.Add(x[2][0] == 1)
    
    for t in range(K):
        coverage_cond = []
        for p in primes:
            r = t % p
            coverage_cond.append(x[p][r])
        model.Add(sum(coverage_cond) >= 1)
        
    solver = cp_model.CpSolver()
    solver.parameters.num_search_workers = 8
    solver.parameters.max_time_in_seconds = timeout_sec
    
    start_time = time.time()
    status = solver.Solve(model)
    elapsed = time.time() - start_time
    
    if status in (cp_model.OPTIMAL, cp_model.FEASIBLE):
        return "SAT", elapsed
    elif status == cp_model.INFEASIBLE:
        return "UNSAT", elapsed
    else:
        return "TIMEOUT", elapsed

def find_k_crit(B, k_min, k_max, timeout_sec=600):
    print(f"\n=========================================")
    print(f"=== Buscando K_crit para B={B} ===")
    print(f"=== Range inicial: [{k_min}, {k_max}] ===")
    print(f"=========================================\n")
    
    best_sat = k_min
    best_unsat = k_max
    
    while best_unsat - best_sat > 1:
        K = (best_sat + best_unsat) // 2
        print(f"Testando K = {K} (Range: {best_sat}..{best_unsat})...")
        
        result, elapsed = run_cp_sat(B, K, timeout_sec)
        print(f"  -> Resultado: {result} em {elapsed:.1f}s")
        
        if result == "SAT":
            best_sat = K
        elif result == "UNSAT":
            best_unsat = K
        else:
            print(f"  -> TIMEOUT! Aumente o tempo limite ou ajuste a busca.")
            return None
            
    print(f"\n>>> CONCLUIDO: Para B={B}, o K_crit = {best_sat}")
    print(f">>> SAT em {best_sat}, UNSAT em {best_unsat}\n")
    return best_sat

if __name__ == "__main__":
    # Testar B=101, 103, 107, 109
    
    # K_crit aproximado = 0.43 * pi(B)^2
    # pi(101)=26 -> 0.43*26^2 = 290
    # pi(103)=27 -> 0.43*27^2 = 313
    # pi(107)=28 -> 0.43*28^2 = 337
    # pi(109)=29 -> 0.43*29^2 = 361
    
    targets = [
        (101, 280, 305),
        (103, 300, 325),
        (107, 325, 350),
        (109, 345, 375)
    ]
    
    resultados = []
    
    for B, k_min, k_max in targets:
        k_crit = find_k_crit(B, k_min, k_max, timeout_sec=300)
        resultados.append((B, k_crit))
        
    print("RESUMO DOS K_CRIT ENCONTRADOS:")
    for B, k_crit in resultados:
        print(f"B={B}: K_crit = {k_crit}")
