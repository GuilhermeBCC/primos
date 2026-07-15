import time

def sieve(limit):
    """Retorna uma lista contendo True para primos e False para compostos."""
    is_prime = [True] * (limit + 1)
    is_prime[0] = is_prime[1] = False
    for i in range(2, int(limit**0.5) + 1):
        if is_prime[i]:
            for j in range(i*i, limit + 1, i):
                is_prime[j] = False
    return is_prime

def count_primes(limit):
    """Conta os primos até limit."""
    is_prime = sieve(limit)
    return sum(1 for x in is_prime if x)

def run_validation():
    print("======================================================")
    print("VERIFICAÇÃO DE GROUND TRUTH ARITMÉTICO (Regra 30)")
    print("======================================================\n")
    
    start_time = time.time()
    
    # Ground truth values from AGENTS.md Rule 30
    checks = [
        {"limit": 10**6, "expected": 78498},
        {"limit": 10**7, "expected": 664579}
    ]
    
    all_passed = True
    results_detail = []
    
    for check in checks:
        limit = check["limit"]
        expected = check["expected"]
        
        t0 = time.time()
        obtained = count_primes(limit)
        duration = time.time() - t0
        
        passed = (obtained == expected)
        if not passed:
            all_passed = False
            
        results_detail.append(
            f"pi(10^{len(str(limit))-1}) = {obtained} (esperado: {expected}) em {duration:.3f}s -> {'OK' if passed else 'ERRO'}"
        )
        print(results_detail[-1])
        
    duration_total = time.time() - start_time
    
    status = "PASSOU" if all_passed else "FALHOU"
    
    # Format according to Rule 6 of AGENTS.md
    print("\n" + "="*50)
    print("[VALIDACAO]")
    print("hipotese: O ambiente de computação aritmética está livre de erros de crivo e em conformidade com o ground truth tabelado.")
    print("arquivo_teorico: c:\\Users\\guilh\\projects\\javascript\\primos\\obsidian\\labs\\langlands_geometric_bridge\\teorias\\langlands_rosetta_stone.md")
    print("arquivo_teste: c:\\Users\\guilh\\projects\\javascript\\primos\\obsidian\\labs\\langlands_geometric_bridge\\validacoes\\verify_ground_truth.py")
    print("entrada: limite de crivagem = 10^6 e 10^7")
    print(f"resultado_esperado: pi(10^6)={checks[0]['expected']}, pi(10^7)={checks[1]['expected']}")
    print(f"resultado_obtido: pi(10^6)={count_primes(10**6)}, pi(10^7)={count_primes(10**7)}")
    print(f"status: {status}")
    print("nivel_rigor: R2")
    print(f"observacoes: Tempo total de execução: {duration_total:.3f} segundos.")
    print("="*50)

if __name__ == "__main__":
    run_validation()
