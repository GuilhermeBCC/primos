"""
Análise teórica do fator Z2: verificar se a simetria nos dois maiores primos
é uma translação CRT por delta = K_crit + 1 (= j, o valor de Jacobsthal).

Hipótese: Se {phi_p} cobre [0, K_crit-1], então {phi_p + j mod p} também cobre,
porque j é o comprimento do gap de Jacobsthal e a cobertura é periódica mod P#.
"""
import math

def get_primes(limit):
    primes = []
    for i in range(2, limit + 1):
        is_prime = True
        for p in primes:
            if p * p > i: break
            if i % p == 0: is_prime = False; break
        if is_prime: primes.append(i)
    return primes

JACOBSTHAL = {13: 22, 17: 26, 19: 34, 23: 40}

# Dados extraídos das soluções anteriores
solutions = {
    13: [
        {2:0, 3:1, 5:0, 7:3, 11:0, 13:9},
        {2:0, 3:1, 5:0, 7:3, 11:9, 13:11},
    ],
    17: [
        {2:0, 3:0, 5:2, 7:5, 11:1, 13:0, 17:11},
        {2:0, 3:0, 5:2, 7:5, 11:1, 13:11, 17:13},
    ],
    19: [
        {2:0, 3:1, 5:1, 7:2, 11:5, 13:3, 17:0, 19:15},
        {2:0, 3:1, 5:1, 7:2, 11:5, 13:3, 17:15, 19:17},
    ],
}

print("=" * 70)
print(" ANÁLISE TEÓRICA DO FATOR Z2")
print("=" * 70)

for B in [13, 17, 19]:
    primes = get_primes(B)
    j = JACOBSTHAL[B]
    k_crit = j - 1
    
    sol_a = solutions[B][0]
    sol_b = solutions[B][1]
    
    # Calcular delta entre as duas soluções
    deltas = {p: (sol_b[p] - sol_a[p]) % p for p in primes}
    
    print(f"\n--- B={B}, j={j}, K_crit={k_crit} ---")
    print(f"  Deltas entre Sol1 e Sol2:")
    for p in primes:
        d = deltas[p]
        j_mod_p = j % p
        neg_j_mod_p = (-j) % p
        match_j = "= j mod p" if d == j_mod_p else ""
        match_neg_j = "= -j mod p" if d == neg_j_mod_p else ""
        kcrit_mod_p = k_crit % p
        match_kc = "= K_crit mod p" if d == kcrit_mod_p else ""
        print(f"    p={p:>2}: delta={d:>2}, j mod p={j_mod_p:>2} {match_j}"
              f", -j mod p={neg_j_mod_p:>2} {match_neg_j}"
              f", K_crit mod p={kcrit_mod_p:>2} {match_kc}")

    # Testar: a translação é por K_crit? por j? por outro valor?
    # Verificar CRT: qual inteiro delta satisfaz todos os deltas?
    P_hash = math.prod(primes)
    
    # Encontrar delta via CRT
    delta_candidates = []
    for d_candidate in range(P_hash):
        if all(d_candidate % p == deltas[p] for p in primes):
            delta_candidates.append(d_candidate)
            if len(delta_candidates) >= 3:
                break
    
    if delta_candidates:
        delta_crt = delta_candidates[0]
        print(f"  Delta CRT = {delta_crt}")
        print(f"  j = {j}")
        print(f"  K_crit = {k_crit}")
        print(f"  P# = {P_hash}")
        print(f"  P# - j = {P_hash - j}")
        print(f"  Delta == j? {delta_crt == j}")
        print(f"  Delta == K_crit? {delta_crt == k_crit}")
        print(f"  Delta == P#-j? {delta_crt == P_hash - j}")
        print(f"  Delta == P#-K_crit? {delta_crt == P_hash - k_crit}")
        print(f"  Delta == P#-K_crit-1? {delta_crt == P_hash - k_crit - 1}")

# Agora verificar a propriedade de cobertura
print(f"\n{'='*70}")
print(f" VERIFICAÇÃO: translação preserva cobertura?")
print(f"{'='*70}")

for B in [13, 17, 19]:
    primes = get_primes(B)
    j = JACOBSTHAL[B]
    k_crit = j - 1
    
    sol = solutions[B][0]
    
    # Verificar cobertura original
    coverage_orig = set()
    for p in primes:
        phi = sol[p]
        t = phi
        while t < k_crit:
            coverage_orig.add(t)
            t += p
    
    ok_orig = len(coverage_orig) == k_crit
    
    # Verificar cobertura da translação por delta
    deltas = {p: (solutions[B][1][p] - solutions[B][0][p]) % p for p in primes}
    
    coverage_trans = set()
    for p in primes:
        phi_new = (sol[p] + deltas[p]) % p
        t = phi_new
        while t < k_crit:
            coverage_trans.add(t)
            t += p
    
    ok_trans = len(coverage_trans) == k_crit
    
    # Qual é a cobertura original estendida? Cobrir [0, K_crit + j - 1]?
    coverage_extended = set()
    for p in primes:
        phi = sol[p]
        for t in range(phi, k_crit + j, p):
            coverage_extended.add(t)
    
    # Quais posições NÃO são cobertas na extensão?
    uncovered_ext = set(range(k_crit + j)) - coverage_extended
    
    print(f"\n  B={B}: Cobertura original [0,{k_crit-1}]? {ok_orig}")
    print(f"  B={B}: Cobertura transladada [0,{k_crit-1}]? {ok_trans}")
    print(f"  B={B}: Posições NÃO cobertas em [0,{k_crit+j-1}]: {sorted(uncovered_ext)}")
    if uncovered_ext:
        # Qual é a distância entre as posições não cobertas?
        unc = sorted(uncovered_ext)
        if len(unc) >= 2:
            gaps = [unc[i+1]-unc[i] for i in range(len(unc)-1)]
            print(f"         Gaps entre não-cobertos: {gaps}")
            print(f"         Primeira não-coberta: {unc[0]}, K_crit={k_crit}")
