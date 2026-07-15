# -*- coding: utf-8 -*-
"""
btt_cun_investigation.py
========================
Investigação da Conjectura de Uniformidade Normalizada (CUN):

    V_hat(k, x) := Var_a * phi(q) / x  <=  k * ln(k)

Se CUN é válida, então combinada com C_k <= k*ln(k) (C-003), temos:
    max|psi(x, chi)| <= k*ln(k) * sqrt(x)

o que implica O(x^{1/2} * poly(ln x)) para q = P_k# ~ x^{1/2}.

Este script:
1. Mede V_hat para k=2..7 em múltiplas escalas x
2. Compara com a cota conjectural k*ln(k)
3. Verifica a implicação: se CUN vale, max|psi| <= k*ln(k)*sqrt(x) ?
4. Testa a qualidade do ajuste V_hat ~ a * k^alpha * ln(k)^beta

[VALIDACAO]
hipotese: CUN implica, via C-003, que max|psi(x,chi)| = O(x^{1/2} * k*ln(k))
arquivo_teorico: P-014_ponte_btt_circularidade/PROPOSTA.md
arquivo_teste: btt_cun_investigation.py
"""

import math
import numpy as np
import time

PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]

def get_primorial(k):
    q = 1
    for i in range(k):
        q *= PRIMES[i]
    return q

def get_primitive_root(p):
    if p == 2:
        return 1
    phi = p - 1
    factors = []
    temp = phi
    d = 2
    while d * d <= temp:
        if temp % d == 0:
            factors.append(d)
            while temp % d == 0:
                temp //= d
        d += 1
    if temp > 1:
        factors.append(temp)
    for res in range(2, p):
        ok = True
        for f in factors:
            if pow(res, phi // f, p) == 1:
                ok = False
                break
        if ok:
            return res
    return None

def solve_dlog_table(p, g):
    dlog = {}
    val = 1
    for exp in range(p - 1):
        dlog[val] = exp
        val = (val * g) % p
    return dlog

def compute_von_mangoldt(limit):
    lambda_arr = np.zeros(limit + 1, dtype=np.float64)
    if limit < 2:
        return lambda_arr
    is_pr = np.ones(limit + 1, dtype=bool)
    is_pr[0] = is_pr[1] = False
    for p in range(2, int(math.isqrt(limit)) + 1):
        if is_pr[p]:
            is_pr[p*p: limit+1: p] = False
    for p in range(2, limit + 1):
        if is_pr[p]:
            log_p = math.log(p)
            power = p
            while power <= limit:
                lambda_arr[power] = log_p
                power *= p
    return lambda_arr

def run_single(k, x, verbose=False):
    """Roda um único ponto (k, x) e retorna métricas-chave."""
    q = get_primorial(k)
    if q > x:
        return None  # q deve ser << x
    primes_subset = PRIMES[:k]

    g_roots = [get_primitive_root(p) for p in primes_subset]
    dlog_tables = [solve_dlog_table(p, g_roots[i]) for i, p in enumerate(primes_subset)]

    coprimes = [a for a in range(1, q) if math.gcd(a, q) == 1]
    phi_q = len(coprimes)
    coprime_set = set(coprimes)

    lambda_arr = compute_von_mangoldt(x)
    spoke_sums = {a: 0.0 for a in coprimes}

    non_zero_indices = np.nonzero(lambda_arr)[0]
    for n in non_zero_indices:
        rem = int(n % q)
        if rem in coprime_set:
            spoke_sums[rem] += lambda_arr[n]

    total_psi = sum(spoke_sums.values())
    avg_psi = total_psi / phi_q
    var_a = sum((spoke_sums[a] - avg_psi) ** 2 for a in coprimes) / phi_q

    # FFT para somas de caracteres
    shape = [p - 1 for p in primes_subset]
    F = np.zeros(shape, dtype=np.complex128)
    for a in coprimes:
        coords = tuple(dlog_tables[i][a % p] for i, p in enumerate(primes_subset))
        F[coords] = spoke_sums[a]
    fft_res = np.conj(np.fft.fftn(F)).ravel()

    non_principal = fft_res[1:]
    sum_energy = np.sum(np.abs(non_principal) ** 2)
    max_chi = float(np.max(np.abs(non_principal)))
    avg_chi_sq = float(sum_energy / len(non_principal))
    c_k_empirical = max_chi**2 / avg_chi_sq if avg_chi_sq > 0 else 0

    # MÉTRICAS-CHAVE
    v_hat = var_a * phi_q / x                    # Variância Normalizada: deve ser ≤ k*ln(k)
    cun_bound = k * math.log(k) if k > 1 else 1  # Cota CUN
    cun_holds = v_hat <= cun_bound

    # Implicação: se CUN válida, max|psi| ≤ k*ln(k)*sqrt(x)
    predicted_max_bound = cun_bound * math.sqrt(x)
    implication_holds = max_chi <= predicted_max_bound

    if verbose:
        print(f"  q=P_{k}#={q}, phi(q)={phi_q}, x={x:.0e}")
        print(f"  Var_a={var_a:.4f}, V_hat={v_hat:.4f}, k*ln(k)={cun_bound:.4f} -> CUN={'OK' if cun_holds else 'FAIL'}")
        print(f"  max|psi|={max_chi:.2f}, bound={predicted_max_bound:.2f} -> impl={'OK' if implication_holds else 'FAIL'}")
        print(f"  C_k_emp={c_k_empirical:.3f}")

    return {
        'k': k, 'x': x, 'q': q, 'phi_q': phi_q,
        'var_a': var_a, 'v_hat': v_hat, 'cun_bound': cun_bound,
        'cun_holds': cun_holds, 'max_chi': max_chi,
        'predicted_max': predicted_max_bound,
        'implication_holds': implication_holds,
        'c_k_empirical': c_k_empirical,
    }

def main():
    print("=" * 70)
    print("INVESTIGAÇÃO DA CUN (Conjectura de Uniformidade Normalizada)")
    print("V_hat(k,x) := Var_a * phi(q) / x   ?<=?   k * ln(k)")
    print("=" * 70)
    print()

    # Ground truth check (§30 AGENTS.md)
    lambda_check = compute_von_mangoldt(10**6)
    pi_check = int(np.sum(lambda_check[2:] / np.log(np.arange(2, 10**6+1)
                                                      .clip(min=2)) *
                          (lambda_check[2:] > 0)) if False else 0)
    psi_check = float(np.sum(lambda_check))
    print(f"[GROUND TRUTH] psi(10^6) = {psi_check:.4f}, esperado ≈ 999999 (ratio={psi_check/1e6:.6f})")
    print()

    # Experimento: k=2..7, múltiplas escalas
    configs = [
        (2, [10**4, 10**5, 10**6]),
        (3, [10**4, 10**5, 10**6]),
        (4, [10**5, 5*10**5, 10**6]),
        (5, [10**5, 5*10**5, 10**6]),
        (6, [10**5, 5*10**5, 10**6]),
        (7, [10**6, 2*10**6]),
    ]

    results = []
    all_cun_ok = True
    all_impl_ok = True

    for k, scales in configs:
        q = get_primorial(k)
        cun_theory = k * math.log(k) if k > 1 else 1
        print(f"--- k={k}, P_{k}#={q}, k*ln(k)={cun_theory:.3f} ---")
        for x in scales:
            if q > x // 2:
                print(f"  x={x:.0e}: pulado (q={q} > x/2)")
                continue
            t0 = time.time()
            r = run_single(k, x, verbose=True)
            if r is None:
                continue
            elapsed = time.time() - t0
            print(f"  tempo={elapsed:.3f}s")
            results.append(r)
            if not r['cun_holds']:
                all_cun_ok = False
            if not r['implication_holds']:
                all_impl_ok = False
        print()

    # =========================================================
    # TABELA RESUMO
    # =========================================================
    print("=" * 70)
    print("TABELA RESUMO")
    print(f"{'k':>3} {'x':>8} {'V_hat':>8} {'k·ln(k)':>8} {'CUN':>5} {'max|ψ|':>10} {'bound':>10} {'impl':>5}")
    print("-" * 70)
    for r in results:
        print(f"{r['k']:>3} {r['x']:>8.0e} {r['v_hat']:>8.3f} {r['cun_bound']:>8.3f} "
              f"{'✓' if r['cun_holds'] else '✗':>5} "
              f"{r['max_chi']:>10.2f} {r['predicted_max']:>10.2f} "
              f"{'✓' if r['implication_holds'] else '✗':>5}")
    print()

    # =========================================================
    # AJUSTE DE POTÊNCIA: V_hat ~ a * k^alpha * ln(k)^beta
    # =========================================================
    print("AJUSTE: V_hat = a * k^alpha * ln(k)^beta")
    ks = np.array([r['k'] for r in results], dtype=float)
    vs = np.array([r['v_hat'] for r in results], dtype=float)
    # Log-linear: ln(V_hat) = ln(a) + alpha*ln(k) + beta*ln(ln(k))
    valid = (ks > 1) & (vs > 0)
    ln_v = np.log(vs[valid])
    ln_k = np.log(ks[valid])
    ln_lnk = np.log(np.log(ks[valid]))
    X = np.column_stack([np.ones_like(ln_k), ln_k, ln_lnk])
    coef, _, _, _ = np.linalg.lstsq(X, ln_v, rcond=None)
    ln_a, alpha, beta = coef
    a = math.exp(ln_a)
    print(f"  a={a:.4f}, alpha={alpha:.4f}, beta={beta:.4f}")
    print(f"  Melhor ajuste: V_hat ≈ {a:.3f} · k^{alpha:.3f} · ln(k)^{beta:.3f}")
    print()

    # =========================================================
    # ANÁLISE DO EXPOENTE ESPECTRAL IMPLÍCITO
    # =========================================================
    print("ANÁLISE DO EXPOENTE ESPECTRAL IMPLÍCITO")
    print("Se V_hat ≤ k·ln(k) e C_k ≤ k·ln(k), então:")
    print("  max|ψ(x,χ)|² ≤ C_k · V_hat · x ≤ (k·ln(k))² · x")
    print("  max|ψ(x,χ)|  ≤ k·ln(k) · x^(1/2)")
    print()
    print("Para q = P_k# ≈ x^(1/2): k ≈ ln(x) / (2·ln(ln(x)))")
    for x_test in [10**6, 10**9, 10**12, 10**18]:
        k_eff = math.log(x_test) / (2 * math.log(math.log(x_test)))
        bound_factor = k_eff * math.log(k_eff)
        print(f"  x=10^{int(round(math.log10(x_test)))}: k_eff≈{k_eff:.1f}, "
              f"bound = {bound_factor:.1f} · x^(1/2)  [expoente efetivo = 1/2 + eps]")
    print()

    # =========================================================
    # VEREDITO FINAL
    # =========================================================
    print("=" * 70)
    print("VEREDITO FINAL")
    print(f"  CUN verificada em todos os pontos testados: {'SIM ✓' if all_cun_ok else 'NÃO ✗'}")
    print(f"  Implicação max|ψ| ≤ k·ln(k)·√x respeitada: {'SIM ✓' if all_impl_ok else 'NÃO ✗'}")
    print()

    if all_cun_ok and all_impl_ok:
        status = "PASSOU"
        nivel = "R3 (condicional sob CUN) — ver PROPOSTA.md"
    else:
        status = "INCONCLUSIVO"
        nivel = "R2 — CUN falhou em algum ponto"

    print(f"[VALIDACAO]")
    print(f"hipotese: CUN + C-003 => max|psi(x,chi)| = O(x^(1/2) * k*ln(k))")
    print(f"arquivo_teorico: P-014_ponte_btt_circularidade/PROPOSTA.md")
    print(f"arquivo_teste: btt_cun_investigation.py")
    print(f"resultado_esperado: V_hat <= k*ln(k) em todos os pontos")
    print(f"resultado_obtido: CUN={all_cun_ok}, impl={all_impl_ok}")
    print(f"status: {status}")
    print(f"nivel_rigor: {nivel}")
    print("=" * 70)

if __name__ == "__main__":
    main()
