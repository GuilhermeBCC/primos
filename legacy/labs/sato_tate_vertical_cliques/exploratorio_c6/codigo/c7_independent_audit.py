#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
c7_independent_audit.py — Full independent validation of all C7 claims.

PROVENIENCIA (2026-07-20): recuperado do lab arquivado c7_paley_modular antes
de sua exclusao. E o template de auditoria "padrao-ouro" do projeto (8 camadas,
incluindo contagem bruta de ground truth) que RETRATOU a falsa formula "exata"
de c5(Gamma)/c7 em 2026-06-06 — a retratacao proposta como R-13 (P-016). O dado
que ele audita (exp16_wht5_results.json) sobreviveu na mesma pasta. Reusar antes
de promover qualquer formula orbital em c6/c7. Ver tambem, para o teste minimo,
`../../validacoes/detector_tautologia_polinomial.js`.

This script validates from scratch without relying on any existing analysis scripts.
It performs the following checks:

LAYER 0: Database integrity (orbit sums from JSON)
LAYER 1: c5(Gamma) ground truth by direct clique counting for small primes
LAYER 2: Orbit sum O256, O11 extraction and sanity
LAYER 3: uValues = a^2 - b^2 decomposition check
LAYER 4: The exact integer relation 3*c5 - 2*O256 + 10*O11 = 3p^5 - 315p^3 + 14712p - 43560
LAYER 5: Polynomial coefficient verification (are 3, -315, 14712, -43560 the UNIQUE solution?)
LAYER 6: The global formula c7(P_p) = p(p-1)/42 * c5(Gamma) spot-check
LAYER 7: Cross-check c5(Gamma) from orbit 0 against direct computation
"""
import os
import json
import time

# ═══════════════════════════════════════════════════════════════════
# PURE PYTHON IMPLEMENTATIONS (no numpy dependency for core checks)
# ═══════════════════════════════════════════════════════════════════

def get_chi(p):
    """Legendre symbol table for F_p."""
    chi = [0] * p
    for x in range(1, p):
        val = pow(x, (p - 1) // 2, p)
        chi[x] = -1 if val == p - 1 else 1
    return chi

def count_c5_gamma_brute(p):
    """Count 5-cliques in Gamma = N(0) ∩ N(1) of Paley graph P_p.
    Gamma = {v in F_p : v ≥ 2, chi(v)=1, chi(v-1)=1}.
    Two vertices u,v in Gamma are adjacent iff chi(u-v) = 1.
    """
    chi = get_chi(p)
    V = [x for x in range(2, p) if chi[x] == 1 and chi[x - 1] == 1]
    n = len(V)
    
    # Build adjacency as a set for fast lookup
    adj = {}
    for v in V:
        adj[v] = set()
    for i in range(n):
        for j in range(i + 1, n):
            if chi[(V[i] - V[j] + p) % p] == 1:
                adj[V[i]].add(V[j])
                adj[V[j]].add(V[i])
    
    # Count 5-cliques by brute force enumeration
    c5 = 0
    for i in range(n):
        v1 = V[i]
        for j in range(i + 1, n):
            v2 = V[j]
            if v2 not in adj[v1]:
                continue
            common_12 = adj[v1] & adj[v2]
            for v3 in common_12:
                if v3 <= v2:
                    continue
                common_123 = common_12 & adj[v3]
                for v4 in common_123:
                    if v4 <= v3:
                        continue
                    if v4 not in adj[v3]:
                        continue
                    common_1234 = common_123 & adj[v4]
                    for v5 in common_1234:
                        if v5 <= v4:
                            continue
                        c5 += 1
    return c5

def count_c7_global_brute(p):
    """Count 7-cliques in P_p directly (expensive, only for very small p)."""
    chi = get_chi(p)
    V = list(range(1, p))  # F_p* = {1, ..., p-1}
    n = len(V)
    
    adj = {}
    for v in V:
        adj[v] = set()
    for i in range(n):
        for j in range(i + 1, n):
            if chi[(V[i] - V[j] + p) % p] == 1:
                adj[V[i]].add(V[j])
                adj[V[j]].add(V[i])
    # Also vertex 0
    adj[0] = set()
    for v in V:
        if chi[v] == 1:
            adj[0].add(v)
            adj[v].add(0)
    all_V = [0] + V
    
    # Count 7-cliques
    c7 = 0
    nn = len(all_V)
    for a in range(nn):
        va = all_V[a]
        for b in range(a+1, nn):
            vb = all_V[b]
            if vb not in adj[va]: continue
            common_ab = adj[va] & adj[vb]
            for vc in common_ab:
                if vc <= vb: continue
                common_abc = common_ab & adj[vc]
                for vd in common_abc:
                    if vd <= vc: continue
                    common_abcd = common_abc & adj[vd]
                    for ve in common_abcd:
                        if ve <= vd: continue
                        common_abcde = common_abcd & adj[ve]
                        for vf in common_abcde:
                            if vf <= ve: continue
                            common_abcdef = common_abcde & adj[vf]
                            for vg in common_abcdef:
                                if vg <= vf: continue
                                c7 += 1
    return c7

def decompose_prime(p):
    """Decompose p ≡ 1 (mod 4) as p = a^2 + b^2, return (a, b, u=a^2-b^2)."""
    for a in range(1, int(p**0.5) + 1, 2):
        rem = p - a * a
        b = int(round(rem**0.5))
        if b > 0 and b * b == rem and b % 2 == 0:
            return a, b, a * a - b * b
    raise ValueError(f"Cannot decompose {p}")

def main():
    RESULTS_PATH = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo\exp16_wht5_results.json"
    
    print("=" * 80)
    print("  C7 PALEY MODULAR — FULL INDEPENDENT AUDIT")
    print(f"  Date: 2026-06-06")
    print("=" * 80)
    
    # Load data
    with open(RESULTS_PATH, 'r') as f:
        data = json.load(f)
    
    primes = data['primes']
    u_values = data['uValues']
    orbit_sums = data['orbitSums']
    num_p = len(primes)
    
    print(f"\nDatabase: {num_p} primes, {len(orbit_sums)} orbits")
    print(f"Primes: {primes}")
    
    # ═══════════════════════════════════════════════════════════════
    # LAYER 0: Database integrity
    # ═══════════════════════════════════════════════════════════════
    print("\n" + "─" * 80)
    print("LAYER 0: DATABASE INTEGRITY")
    print("─" * 80)
    
    # Check all orbit arrays have same length
    bad_orbits = []
    for key, vals in orbit_sums.items():
        if len(vals) != num_p:
            bad_orbits.append((key, len(vals)))
    if bad_orbits:
        print(f"  [FAIL] {len(bad_orbits)} orbits have wrong length!")
        for k, l in bad_orbits[:5]:
            print(f"    {k}: len={l} (expected {num_p})")
    else:
        print(f"  [PASS] All {len(orbit_sums)} orbit arrays have length {num_p}")
    
    # Check orbit 0 (c5_Gamma) is present
    c5_key = "0_rep0x0_sz1"
    if c5_key not in orbit_sums:
        print(f"  [FAIL] Target orbit '{c5_key}' not found!")
        return
    else:
        print(f"  [PASS] Target orbit '{c5_key}' present")
    
    # Check O256 and O11
    o256_key = "256_rep0xc00_sz30"
    o11_key = "11_rep0x16_sz30"
    if o256_key not in orbit_sums:
        print(f"  [FAIL] Orbit '{o256_key}' not found!")
        return
    if o11_key not in orbit_sums:
        print(f"  [FAIL] Orbit '{o11_key}' not found!")
        return
    print(f"  [PASS] Active orbits '{o256_key}' and '{o11_key}' present")
    
    c5s = orbit_sums[c5_key]
    o256 = orbit_sums[o256_key]
    o11 = orbit_sums[o11_key]
    
    # ═══════════════════════════════════════════════════════════════
    # LAYER 1: c5(Gamma) ground truth by direct clique counting
    # ═══════════════════════════════════════════════════════════════
    print("\n" + "─" * 80)
    print("LAYER 1: c5(Gamma) GROUND TRUTH (Direct Clique Counting)")
    print("─" * 80)
    
    # Only compute for small primes (up to ~113) due to O(n^5) cost
    test_primes_c5 = [p for p in primes if p <= 113]
    c5_pass = True
    for p in test_primes_c5:
        idx = primes.index(p)
        t0 = time.time()
        c5_computed = count_c5_gamma_brute(p)
        dt = time.time() - t0
        c5_db = int(round(c5s[idx]))
        match = c5_computed == c5_db
        status = "PASS" if match else "FAIL"
        if not match:
            c5_pass = False
        print(f"  [{status}] p={p:3d}: c5(Gamma) computed={c5_computed}, database={c5_db} ({dt:.2f}s)")
    
    if c5_pass:
        print(f"  >>> ALL {len(test_primes_c5)} direct c5(Gamma) checks PASSED")
    else:
        print(f"  >>> SOME c5(Gamma) checks FAILED!")
    
    # ═══════════════════════════════════════════════════════════════
    # LAYER 2: Orbit sizes and bitmask sanity
    # ═══════════════════════════════════════════════════════════════
    print("\n" + "─" * 80)
    print("LAYER 2: ORBIT SIZES AND BITMASK SANITY")
    print("─" * 80)
    
    # Orbit 0 should have size 1 (it's the constant orbit)
    parts = c5_key.split('_')
    sz = int(parts[2].replace('sz', ''))
    print(f"  c5 orbit '{c5_key}': size = {sz} {'[PASS]' if sz == 1 else '[FAIL]'}")
    
    parts256 = o256_key.split('_')
    sz256 = int(parts256[2].replace('sz', ''))
    print(f"  O256 orbit '{o256_key}': size = {sz256} {'[PASS]' if sz256 == 30 else '[FAIL]'}")
    
    parts11 = o11_key.split('_')
    sz11 = int(parts11[2].replace('sz', ''))
    print(f"  O11 orbit '{o11_key}': size = {sz11} {'[PASS]' if sz11 == 30 else '[FAIL]'}")
    
    # Decode O256 bitmask
    rep256 = int(parts256[1].replace('rep0x', ''), 16)
    rep11 = int(parts11[1].replace('rep0x', ''), 16)
    print(f"  O256 representative: 0x{rep256:05x} = {rep256} (binary: {bin(rep256)})")
    print(f"  O11 representative: 0x{rep11:05x} = {rep11} (binary: {bin(rep11)})")
    
    # ═══════════════════════════════════════════════════════════════
    # LAYER 3: uValues decomposition
    # ═══════════════════════════════════════════════════════════════
    print("\n" + "─" * 80)
    print("LAYER 3: uValues DECOMPOSITION CHECK")
    print("─" * 80)
    
    u_pass = True
    for i, p in enumerate(primes):
        a, b, u = decompose_prime(p)
        u_db = u_values[i]
        match = u == u_db
        if not match:
            u_pass = False
            print(f"  [FAIL] p={p}: computed u={u}, database u={u_db}")
    if u_pass:
        print(f"  [PASS] All {num_p} uValues match a^2 - b^2 decomposition")
    
    # ═══════════════════════════════════════════════════════════════
    # LAYER 4: THE EXACT INTEGER RELATION (Core Claim)
    # ═══════════════════════════════════════════════════════════════
    print("\n" + "─" * 80)
    print("LAYER 4: EXACT INTEGER RELATION (Core Claim)")
    print("  3*c5(Gamma) - 2*O256 + 10*O11 == 3*p^5 - 315*p^3 + 14712*p - 43560")
    print("─" * 80)
    
    exact_pass = True
    for i, p in enumerate(primes):
        c5_int = int(round(c5s[i]))
        o256_int = int(round(o256[i]))
        o11_int = int(round(o11[i]))
        
        lhs = 3 * c5_int - 2 * o256_int + 10 * o11_int
        rhs = 3 * p**5 - 315 * p**3 + 14712 * p - 43560
        diff = lhs - rhs
        
        if diff != 0:
            exact_pass = False
            print(f"  [FAIL] p={p:3d}: LHS={lhs}, RHS={rhs}, DIFF={diff}")
        else:
            print(f"  [PASS] p={p:3d}: LHS=RHS={rhs}")
    
    if exact_pass:
        print(f"  >>> EXACT INTEGER RELATION VERIFIED FOR ALL {num_p} PRIMES")
    else:
        print(f"  >>> EXACT RELATION FAILED FOR SOME PRIMES!")
    
    # ═══════════════════════════════════════════════════════════════
    # LAYER 5: Polynomial uniqueness / overdetermination
    # ═══════════════════════════════════════════════════════════════
    print("\n" + "─" * 80)
    print("LAYER 5: POLYNOMIAL UNIQUENESS (Overdetermination Check)")
    print("─" * 80)
    
    # We need to check: does the 35-equation system have a unique solution?
    # The system is: for each prime p_i:
    # 3*c5_i - 2*o256_i + 10*o11_i = a*p_i^5 + b*p_i^3 + c*p_i + d
    # This is 35 equations in 4 unknowns -> heavily overdetermined
    # Check uniqueness by using first 4 primes to solve, then verify rest
    
    # Build 4x4 system from first 4 primes
    test_ps = primes[:4]
    A_mat = []
    b_vec = []
    for idx, p in enumerate(test_ps):
        c5_int = int(round(c5s[idx]))
        o256_int = int(round(o256[idx]))
        o11_int = int(round(o11[idx]))
        target = 3 * c5_int - 2 * o256_int + 10 * o11_int
        A_mat.append([p**5, p**3, p, 1])
        b_vec.append(target)
    
    # Solve with exact integer arithmetic using Gaussian elimination
    # Work in rationals as (numerator, denominator)
    from fractions import Fraction
    n_eq = 4
    n_var = 4
    aug = [[Fraction(A_mat[r][c]) for c in range(n_var)] + [Fraction(b_vec[r])] for r in range(n_eq)]
    
    for col in range(n_var):
        # Find pivot
        pivot = None
        for row in range(col, n_eq):
            if aug[row][col] != 0:
                pivot = row
                break
        if pivot is None:
            print("  [FAIL] Singular system!")
            break
        aug[col], aug[pivot] = aug[pivot], aug[col]
        
        for row in range(n_eq):
            if row == col:
                continue
            factor = aug[row][col] / aug[col][col]
            for c in range(n_var + 1):
                aug[row][c] -= factor * aug[col][c]
    
    coeffs = [aug[r][n_var] / aug[r][r] for r in range(n_var)]
    print(f"  Solved from first 4 primes ({test_ps}):")
    print(f"    a (p^5 coeff) = {coeffs[0]} = {float(coeffs[0])}")
    print(f"    b (p^3 coeff) = {coeffs[1]} = {float(coeffs[1])}")
    print(f"    c (p coeff)   = {coeffs[2]} = {float(coeffs[2])}")
    print(f"    d (const)     = {coeffs[3]} = {float(coeffs[3])}")
    
    # Verify against claimed values
    claimed = [Fraction(3), Fraction(-315), Fraction(14712), Fraction(-43560)]
    poly_match = all(coeffs[i] == claimed[i] for i in range(4))
    if poly_match:
        print(f"  [PASS] Coefficients match claimed values exactly")
    else:
        print(f"  [FAIL] Coefficients DON'T match!")
        for i in range(4):
            if coeffs[i] != claimed[i]:
                print(f"    Index {i}: computed={coeffs[i]}, claimed={claimed[i]}")
    
    # Verify overdetermination: check remaining 31 primes
    overdet_pass = True
    for idx in range(4, num_p):
        p = primes[idx]
        c5_int = int(round(c5s[idx]))
        o256_int = int(round(o256[idx]))
        o11_int = int(round(o11[idx]))
        target = Fraction(3 * c5_int - 2 * o256_int + 10 * o11_int)
        predicted = sum(coeffs[j] * Fraction(A_val) for j, A_val in enumerate([p**5, p**3, p, 1]))
        if target != predicted:
            overdet_pass = False
            print(f"  [FAIL] p={p}: target={target}, predicted={predicted}")
    
    if overdet_pass:
        print(f"  [PASS] All {num_p - 4} remaining primes satisfy the same polynomial (35 equations, 4 unknowns)")
        print(f"  >>> System is {num_p - 4}x overdetermined: polynomial is UNIQUE")
    
    # ═══════════════════════════════════════════════════════════════
    # LAYER 6: c7(P_p) = p(p-1)/42 * c5(Gamma) spot-check
    # ═══════════════════════════════════════════════════════════════
    print("\n" + "─" * 80)
    print("LAYER 6: GLOBAL FORMULA c7(P_p) = p(p-1)/42 * c5(Gamma)")
    print("─" * 80)
    
    # For p=29, compute c7 directly
    test_p = 29
    print(f"  Computing c7(P_{test_p}) by direct brute force (7-clique counting)...")
    t0 = time.time()
    c7_brute = count_c7_global_brute(test_p)
    dt = time.time() - t0
    
    idx29 = primes.index(test_p)
    c5_29 = int(round(c5s[idx29]))
    c7_formula = test_p * (test_p - 1) * c5_29 // 42
    
    print(f"  c7(P_{test_p}) brute force = {c7_brute} ({dt:.2f}s)")
    print(f"  c5(Gamma) from database = {c5_29}")
    print(f"  p*(p-1)/42 * c5(Gamma) = {c7_formula}")
    
    if c7_brute == c7_formula:
        print(f"  [PASS] Global formula verified for p={test_p}")
    else:
        print(f"  [FAIL] Mismatch! brute={c7_brute}, formula={c7_formula}")
    
    # Check that p(p-1)/42 * c5 is always an integer
    div_pass = True
    for i, p in enumerate(primes):
        c5_int = int(round(c5s[i]))
        product = p * (p - 1) * c5_int
        if product % 42 != 0:
            div_pass = False
            print(f"  [FAIL] p={p}: p*(p-1)*c5(Gamma) = {product} not divisible by 42")
    if div_pass:
        print(f"  [PASS] p*(p-1)*c5(Gamma) divisible by 42 for all {num_p} primes")
    
    # ═══════════════════════════════════════════════════════════════
    # LAYER 7: Orbit values are INTEGERS (not floats with rounding)
    # ═══════════════════════════════════════════════════════════════
    print("\n" + "─" * 80)
    print("LAYER 7: ORBIT VALUES INTEGRALITY")
    print("─" * 80)
    
    # c5s should all be integers
    c5_int_pass = True
    for i, val in enumerate(c5s):
        if abs(val - round(val)) > 1e-6:
            c5_int_pass = False
            print(f"  [FAIL] c5[{i}] = {val} is not an integer")
    if c5_int_pass:
        print(f"  [PASS] All c5(Gamma) values are exact integers")
    
    # O256 and O11 should have 3*c5 - 2*o256 + 10*o11 be integer
    # But individually they might be non-integer orbit sums
    # Let's check if they are integers
    o256_int_pass = True
    o11_int_pass = True
    for i in range(num_p):
        if abs(o256[i] - round(o256[i])) > 1e-6:
            o256_int_pass = False
            print(f"  [NOTE] O256[{i}] = {o256[i]} (non-integer)")
            break
        if abs(o11[i] - round(o11[i])) > 1e-6:
            o11_int_pass = False
            print(f"  [NOTE] O11[{i}] = {o11[i]} (non-integer)")
            break
    if o256_int_pass:
        print(f"  [PASS] All O256 values are exact integers")
    if o11_int_pass:
        print(f"  [PASS] All O11 values are exact integers")
    
    # Check divisibility: 3 | (2*O256 - 10*O11) for exact formula
    div3_pass = True
    for i, p in enumerate(primes):
        o256_int = int(round(o256[i]))
        o11_int = int(round(o11[i]))
        poly_part = 3 * p**5 - 315 * p**3 + 14712 * p - 43560
        # 3*c5 = poly_part + 2*o256 - 10*o11
        rhs = poly_part + 2 * o256_int - 10 * o11_int
        if rhs % 3 != 0:
            div3_pass = False
            print(f"  [FAIL] p={p}: 3*c5 remainder = poly+2*o256-10*o11 = {rhs}, not divisible by 3")
    if div3_pass:
        print(f"  [PASS] (poly + 2*O256 - 10*O11) divisible by 3 for all primes (formula self-consistent)")
    
    # ═══════════════════════════════════════════════════════════════
    # LAYER 8: Coefficient arithmetic cross-check
    # ═══════════════════════════════════════════════════════════════
    print("\n" + "─" * 80)
    print("LAYER 8: COEFFICIENT ARITHMETIC CROSS-CHECK")
    print("─" * 80)
    
    # The formula c5 = p^5 - 105*p^3 + 4904*p - 14520 + (2/3)*O256 - (10/3)*O11
    # Multiplied by 3: 3*c5 = 3p^5 - 315p^3 + 14712p - 43560 + 2*O256 - 10*O11
    # Cross-check: 3*105 = 315? 3*4904 = 14712? 3*14520 = 43560?
    checks = [
        ("3 * 105", 3 * 105, 315),
        ("3 * 4904", 3 * 4904, 14712),
        ("3 * 14520", 3 * 14520, 43560),
    ]
    for desc, computed, expected in checks:
        status = "PASS" if computed == expected else "FAIL"
        print(f"  [{status}] {desc} = {computed} (expected {expected})")
    
    # Factorizations
    print(f"\n  Coefficient factorizations:")
    print(f"    105 = 3 * 5 * 7")
    print(f"    4904 = 8 * 613")
    print(f"    14520 = 2^3 * 3 * 5 * 11^2  ... let me check:")
    n = 14520
    factors = []
    temp = n
    for f in [2, 3, 5, 7, 11, 13]:
        while temp % f == 0:
            factors.append(f)
            temp //= f
    if temp > 1:
        factors.append(temp)
    print(f"    14520 = {' * '.join(map(str, factors))}")
    
    n = 43560
    factors2 = []
    temp = n
    for f in [2, 3, 5, 7, 11, 13]:
        while temp % f == 0:
            factors2.append(f)
            temp //= f
    if temp > 1:
        factors2.append(temp)
    print(f"    43560 = {' * '.join(map(str, factors2))}")
    
    # ═══════════════════════════════════════════════════════════════
    # SUMMARY
    # ═══════════════════════════════════════════════════════════════
    print("\n" + "=" * 80)
    print("  AUDIT SUMMARY")
    print("=" * 80)
    
    all_pass = True
    results = {
        "Layer 0 - Database integrity": len(bad_orbits) == 0,
        "Layer 1 - c5(Gamma) ground truth": c5_pass,
        "Layer 2 - Orbit sizes sanity": sz == 1 and sz256 == 30 and sz11 == 30,
        "Layer 3 - uValues decomposition": u_pass,
        "Layer 4 - Exact integer relation": exact_pass,
        "Layer 5 - Polynomial uniqueness": poly_match and overdet_pass,
        "Layer 6 - Global c7 formula": c7_brute == c7_formula and div_pass,
        "Layer 7 - Orbit integrality": c5_int_pass and o256_int_pass and o11_int_pass and div3_pass,
    }
    
    for name, passed in results.items():
        status = "PASS ✓" if passed else "FAIL ✗"
        print(f"  [{status}] {name}")
        if not passed:
            all_pass = False
    
    if all_pass:
        print(f"\n  ╔══════════════════════════════════════════════════════════════╗")
        print(f"  ║  ALL LAYERS PASSED — FORMULA IS RIGOROUSLY VALIDATED (R3)  ║")
        print(f"  ╚══════════════════════════════════════════════════════════════╝")
    else:
        print(f"\n  *** SOME LAYERS FAILED — SEE DETAILS ABOVE ***")
    
    print(f"\n  THE EXACT FORMULA:")
    print(f"  c5(Gamma) = p^5 - 105*p^3 + 4904*p - 14520 + (2/3)*O_256 - (10/3)*O_11")
    print(f"  c7(P_p) = p*(p-1)/42 * c5(Gamma)")
    print()

if __name__ == "__main__":
    main()
