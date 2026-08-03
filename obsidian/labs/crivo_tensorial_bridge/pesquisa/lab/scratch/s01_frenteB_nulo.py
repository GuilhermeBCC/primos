# -*- coding: utf-8 -*-
"""
s01_frenteB_nulo.py  --  scratch descartavel do briefing B-001 (tarefa T-001).

Faz, nesta ordem:
  [0] GROUND TRUTH (AGENTS.md SS30): pi(1e6)=78498, pi(1e7)=664579 pelo MESMO crivo
      usado por compute_von_mangoldt(); e psi(x)/x ~ 1.
  [1] FRENTE B: tabela k=2..7, x in {1e6, 1e7} com v_hat/cun_bound medidos por
      run_full_btt() IMPORTADO de codigo/btt_r3_validation.py (nao modificado),
      mais R_hooley = ln(q)/(k ln k) (ZERO parametro ajustado) e x/q, x/q^2 (LT-010).
  [2] NULO DE EMBARALHAMENTO (LT-002 / SS27a / SS28): preserva o multiconjunto exato
      {Lambda(n) : n<=x, gcd(n,q)=1, Lambda(n)>0} e redistribui uniformemente entre
      os phi(q) residuos coprimos. 24 seeds. Reporta <v_null> +- sigma, min, max.
  [3] CONTROLE (b) JITTER gaussiano sigma=0.1 sobre os valores de Lambda (SS27b):
      queda >50% em v_hat => artefato de discretizacao.

Checkpoint (LT-009): grava scratch/ckpt_T001.json apos CADA (k,x) concluido.

FAIXAS TOCADAS: k=2..7, x in {1e6, 1e7}. NADA acima de 1e7 (x>=1e8 e RESERVADO).
"""
import os, sys, json, math, time
import numpy as np

LAB = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".."))
sys.path.insert(0, os.path.join(LAB, "codigo"))

import btt_r3_validation as BTT  # importado, NAO modificado

SCRATCH = os.path.dirname(os.path.abspath(__file__))
CKPT = os.path.join(SCRATCH, "ckpt_T001.json")

KS = [2, 3, 4, 5, 6, 7]
XS = [10**6, 10**7]
N_SEEDS = 24            # SS28 exige >=20
JITTER_SIGMA = 0.1      # SS27 (b)

state = {"ground_truth": {}, "frenteB": [], "nulo": [], "jitter": []}


def save():
    with open(CKPT, "w", encoding="utf-8") as f:
        json.dump(state, f, indent=1)


# ----------------------------------------------------------------- [0] GT
def ground_truth():
    print("=" * 78)
    print("[SS30] GROUND TRUTH -- antes de qualquer resultado novo")
    print("=" * 78)
    esperado = {10**6: 78498, 10**7: 664579}
    ok_all = True
    for x in XS:
        lam = BTT.compute_von_mangoldt(x)
        # pi(x): quantos n<=x com Lambda(n)>0 sao PRIMOS (n = p, nao p^m com m>=2)
        nz = np.nonzero(lam)[0]
        # primo <=> Lambda(n)>0 e n nao e potencia propria; detectamos por exp(Lambda)==n
        n_pi = int(np.sum(np.abs(np.exp(lam[nz]) - nz) < 1e-6))
        psi_ratio = float(np.sum(lam)) / x
        ok = (n_pi == esperado[x])
        ok_all &= ok
        print(f"  pi({x:.0e}) = {n_pi}   esperado {esperado[x]}   -> {'OK' if ok else 'FAIL'}")
        print(f"  psi({x:.0e})/x = {psi_ratio:.6f}  (esperado ~1)")
        state["ground_truth"][str(x)] = {"pi": n_pi, "pi_esperado": esperado[x],
                                         "ok": bool(ok), "psi_sobre_x": psi_ratio}
        del lam
    state["ground_truth"]["todos_ok"] = bool(ok_all)
    save()
    print(f"  GROUND TRUTH GLOBAL: {'OK' if ok_all else 'FAIL'}\n")
    return ok_all


# --------------------------------------------------- utilitarios do nulo
def valores_coprimos(lam, q):
    """Multiconjunto exato {Lambda(n)>0 : n<=x, gcd(n,q)=1} -- a marginal preservada."""
    nz = np.nonzero(lam)[0]
    vals = lam[nz]
    # gcd(n,q)=1 <=> n nao divisivel por nenhum primo de q (q = primorial)
    keep = np.ones(len(nz), dtype=bool)
    qq = q
    d = 2
    primos_q = []
    while d * d <= qq:
        if qq % d == 0:
            primos_q.append(d)
            while qq % d == 0:
                qq //= d
        d += 1
    if qq > 1:
        primos_q.append(qq)
    for p in primos_q:
        keep &= (nz % p != 0)
    return vals[keep]


def v_hat_de_somas(sums, x, phi_q):
    """MESMO caminho aritmetico de run_full_btt(): var_a = media aritmetica dos
    desvios ao quadrado (divide por phi_q); v_hat = var_a * phi_q / x."""
    avg = sums.sum() / phi_q
    var_a = float(np.sum((sums - avg) ** 2) / phi_q)
    return var_a * phi_q / x, var_a


# ------------------------------------------------------------- principal
def main():
    t_ini = time.time()
    ground_truth()

    print("=" * 78)
    print("[FRENTE B + NULO]  k=2..7, x in {1e6, 1e7}")
    print("=" * 78)

    for x in XS:
        lam = BTT.compute_von_mangoldt(x)
        for k in KS:
            t0 = time.time()
            q = BTT.get_primorial(k)
            r = BTT.run_full_btt(k, x)          # REAL, caminho de codigo original
            phi_q = r["phi_q"]
            v_real = r["v_hat"]
            cun = r["cun_bound"]
            r_med = v_real / cun
            r_hoo = math.log(q) / cun           # ZERO parametro ajustado
            linha = {
                "k": k, "x": x, "q": q, "phi_q": phi_q,
                "v_hat": v_real, "cun_bound": cun,
                "R_medido": r_med, "R_hooley": r_hoo,
                "ln_q": math.log(q), "ln_x": math.log(x),
                "x_sobre_q": x / q, "x_sobre_q2": x / (q * q),
                "regime_x_ge_q2": bool(x >= q * q),
                "identity_err": r["identity_err"],
                "cun_ok": bool(r["cun_ok"]),
            }
            state["frenteB"].append(linha)
            save()  # LT-009: checkpoint por (k,x)

            # ---- NULO: shuffle preservando o multiconjunto de Lambda ----
            vals = valores_coprimos(lam, q)
            M = len(vals)
            # consistencia: soma total do nulo == soma total do real
            v_nulls = []
            rng_master = np.random.default_rng(20260802)
            seeds = rng_master.integers(0, 2**31 - 1, size=N_SEEDS)
            for s in seeds:
                rng = np.random.default_rng(int(s))
                idx = rng.integers(0, phi_q, size=M)
                sums = np.bincount(idx, weights=vals, minlength=phi_q).astype(np.float64)
                vh, _ = v_hat_de_somas(sums, x, phi_q)
                v_nulls.append(vh)
            v_nulls = np.array(v_nulls)
            nulo = {
                "k": k, "x": x, "phi_q": phi_q, "M_valores": int(M),
                "n_seeds": N_SEEDS,
                "v_null_media": float(v_nulls.mean()),
                "v_null_sigma": float(v_nulls.std(ddof=1)),
                "v_null_min": float(v_nulls.min()),
                "v_null_max": float(v_nulls.max()),
                "v_real": v_real,
                "razao_real_sobre_null": v_real / float(v_nulls.mean()),
                "sigmas_de_distancia": (v_real - float(v_nulls.mean())) / float(v_nulls.std(ddof=1)),
                "soma_Lambda2_sobre_x": float(np.sum(vals ** 2) / x),
            }
            state["nulo"].append(nulo)
            save()

            # ---- CONTROLE (b): JITTER gaussiano sigma=0.1 no REAL ----
            # reconstroi as somas reais por residuo e adiciona ruido N(0,0.1) por valor
            nz = np.nonzero(lam)[0]
            rem = nz % q
            # mapa residuo coprimo -> indice
            coprimes = np.array([a for a in range(1, q) if math.gcd(a, q) == 1])
            pos = -np.ones(q, dtype=np.int64)
            pos[coprimes] = np.arange(len(coprimes))
            pidx = pos[rem]
            sel = pidx >= 0
            pidx_s = pidx[sel]
            vals_r = lam[nz][sel]
            sums_real = np.bincount(pidx_s, weights=vals_r, minlength=phi_q)
            vh_check, _ = v_hat_de_somas(sums_real, x, phi_q)
            rngj = np.random.default_rng(777 + k)
            vjs = []
            for _ in range(5):
                noisy = vals_r + rngj.normal(0.0, JITTER_SIGMA, size=len(vals_r))
                sj = np.bincount(pidx_s, weights=noisy, minlength=phi_q)
                vjs.append(v_hat_de_somas(sj, x, phi_q)[0])
            vj = float(np.mean(vjs))
            jit = {"k": k, "x": x, "v_real": v_real, "v_recheck": vh_check,
                   "v_jitter": vj, "queda_relativa": (v_real - vj) / v_real}
            state["jitter"].append(jit)
            save()

            print(f"  k={k} x={x:.0e} phi={phi_q:7d} | v_hat={v_real:8.4f} "
                  f"kln k={cun:6.3f} R_med={r_med:.4f} R_hoo={r_hoo:.4f} | "
                  f"x/q={x/q:10.2f} x/q2={x/(q*q):.3e} {'[x>=q^2]' if x>=q*q else '[x<q^2]'} | "
                  f"nulo={nulo['v_null_media']:8.4f}+-{nulo['v_null_sigma']:.4f} "
                  f"real/nulo={nulo['razao_real_sobre_null']:.4f} | "
                  f"jit_queda={jit['queda_relativa']:+.2e} | t={time.time()-t0:.1f}s")
        del lam
    print(f"\n  tempo total = {time.time()-t_ini:.1f}s")
    print(f"  checkpoint final em {CKPT}")


if __name__ == "__main__":
    main()
