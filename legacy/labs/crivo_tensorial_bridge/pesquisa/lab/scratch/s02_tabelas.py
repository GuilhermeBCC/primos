# -*- coding: utf-8 -*-
"""
s02_tabelas.py -- le scratch/ckpt_T001.json (gerado por s01_frenteB_nulo.py) e emite:
  (T1) tabela da FRENTE B (k, q, phi, v_hat, k ln k, R_medido, R_hooley, x/q, x/q^2)
  (T2) TAMANHOS DE EFEITO LADO A LADO: os 3 preditores SEM PARAMETRO LIVRE avaliados
       nos MESMOS pontos -- P1 = k ln k (cota CUN), P2 = ln q (Hooley), P3 = <v_null>
       (nulo de embaralhamento). Erro relativo assinado contra v_hat medido.
  (T3) tabela do NULO (media, sigma, min, max, razao real/nulo, sigmas de distancia)
  (T4) controle (b) JITTER
  (T5) ALAVANCA FUTURA: x necessario para que (log_3 x)^2 alcance k ln k
       (Fiorilli-Martin Thm 1.4: V_Lambda(x;q) = Omega(x (log_3 x)^2)), SEM tocar x>=1e8.
NAO gera dado novo; so deriva. Nenhuma faixa nova e tocada.
"""
import json, math, os
import numpy as np

S = os.path.dirname(os.path.abspath(__file__))
d = json.load(open(os.path.join(S, "ckpt_T001.json"), encoding="utf-8"))
fb, nu, ji = d["frenteB"], d["nulo"], d["jitter"]
key = lambda r: (r["x"], r["k"])
NU = {key(r): r for r in nu}
JI = {key(r): r for r in ji}

print("### T1 -- FRENTE B (medido; script s01_frenteB_nulo.py)\n")
print("| k | q=P_k# | phi(q) | x | v_hat | k ln k | R_medido | R_hooley | x/q | x/q^2 | x>=q^2 ? |")
print("|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|:--|")
for r in fb:
    print(f"| {r['k']} | {r['q']} | {r['phi_q']} | {r['x']:.0e} | {r['v_hat']:.4f} | "
          f"{r['cun_bound']:.3f} | {r['R_medido']:.4f} | {r['R_hooley']:.4f} | "
          f"{r['x_sobre_q']:.2f} | {r['x_sobre_q2']:.3e} | {'SIM' if r['regime_x_ge_q2'] else 'NAO'} |")

print("\n### T2 -- TAMANHOS DE EFEITO LADO A LADO (mesmos pontos, 3 preditores sem parametro livre)\n")
print("| k | x | v_hat medido | P1=k ln k | err P1 | P2=ln q (Hooley) | err P2 | P3=<v_null> | err P3 |")
print("|--:|--:|--:|--:|--:|--:|--:|--:|--:|")
errs = {"P1": [], "P2": [], "P3": []}
for r in fb:
    v = r["v_hat"]; n = NU[key(r)]["v_null_media"]
    p1, p2, p3 = r["cun_bound"], r["ln_q"], n
    e1, e2, e3 = (p1 - v) / v, (p2 - v) / v, (p3 - v) / v
    errs["P1"].append(abs(e1)); errs["P2"].append(abs(e2)); errs["P3"].append(abs(e3))
    print(f"| {r['k']} | {r['x']:.0e} | {v:.4f} | {p1:.3f} | {e1:+.2f} | {p2:.3f} | {e2:+.2f} | {p3:.3f} | {e3:+.2f} |")
print(f"\nErro relativo absoluto MEDIANO sobre os 12 pontos: "
      f"P1(k ln k)={np.median(errs['P1']):.2f}  P2(ln q)={np.median(errs['P2']):.2f}  "
      f"P3(<v_null>)={np.median(errs['P3']):.2f}")

print("\n### T3 -- NULO DE EMBARALHAMENTO (24 seeds; SS28)\n")
print("| k | x | phi(q) | M valores | v_hat real | <v_null> | sigma | min | max | real/<null> | (real-<null>)/sigma | sum Lambda^2/x |")
print("|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|")
for r in nu:
    print(f"| {r['k']} | {r['x']:.0e} | {r['phi_q']} | {r['M_valores']} | {r['v_real']:.4f} | "
          f"{r['v_null_media']:.4f} | {r['v_null_sigma']:.4f} | {r['v_null_min']:.4f} | "
          f"{r['v_null_max']:.4f} | {r['razao_real_sobre_null']:.4f} | "
          f"{r['sigmas_de_distancia']:+.2f} | {r['soma_Lambda2_sobre_x']:.4f} |")

print("\n### T3b -- estabilidade do NULO em x (mesmo k), e comparacao com ln x\n")
print("| k | <v_null>(1e6) | <v_null>(1e7) | razao | v_hat(1e6) | v_hat(1e7) | razao |")
print("|--:|--:|--:|--:|--:|--:|--:|")
for k in sorted({r["k"] for r in nu}):
    a, b = NU[(10**6, k)], NU[(10**7, k)]
    print(f"| {k} | {a['v_null_media']:.4f} | {b['v_null_media']:.4f} | {b['v_null_media']/a['v_null_media']:.3f} | "
          f"{a['v_real']:.4f} | {b['v_real']:.4f} | {b['v_real']/a['v_real']:.3f} |")
print(f"\nln(1e6)={math.log(1e6):.4f}  ln(1e7)={math.log(1e7):.4f}  ln(1e7)/ln(1e6)={math.log(1e7)/math.log(1e6):.4f}")
print("Predicao analitica do nulo: <v_null> = (1-1/phi) * (sum Lambda(n)^2)/x  -- confronto:")
for r in nu:
    pred = (1 - 1.0 / r["phi_q"]) * r["soma_Lambda2_sobre_x"]
    print(f"  k={r['k']} x={r['x']:.0e}: predito={pred:.4f}  medido={r['v_null_media']:.4f}  "
          f"desvio_rel={(r['v_null_media']-pred)/pred:+.4f}  ({abs(r['v_null_media']-pred)/r['v_null_sigma']:.2f} sigma)")

print("\n### T4 -- CONTROLE (b) JITTER GAUSSIANO sigma=0.1 (SS27b: queda >50% = artefato)\n")
print("| k | x | v_hat real | v_hat com jitter | queda relativa |")
print("|--:|--:|--:|--:|--:|")
mx = 0.0
for r in ji:
    mx = max(mx, abs(r["queda_relativa"]))
    print(f"| {r['k']} | {r['x']:.0e} | {r['v_real']:.4f} | {r['v_jitter']:.4f} | {r['queda_relativa']:+.4f} |")
print(f"\nQueda relativa MAXIMA em modulo = {mx:.4f} (limiar SS27b = 0.50) -> "
      f"{'NAO e artefato de discretizacao' if mx < 0.5 else 'ARTEFATO'}")
print("Consistencia: v_hat recomputado pelo caminho numpy vs run_full_btt(), erro max = "
      f"{max(abs(r['v_recheck']-r['v_real']) for r in ji):.3e}")

print("\n### T5 -- ALAVANCA FUTURA (extrapolacao; NENHUM x>=1e8 tocado)\n")
print("Fiorilli-Martin Thm 1.4 (q fixo, incondicional): V_Lambda(x;q) = Omega(x (log_3 x)^2),")
print("e v_hat = V_Lambda(x;q)/x (identidade exata, ver nota). Logo v_hat = Omega((log_3 x)^2).")
print("Com constante Omega = C (absoluta, nao explicitada no artigo), o cruzamento v_hat > k ln k")
print("exige (log_3 x)^2 > (k ln k)/C. Abaixo: x necessario para C=1.\n")
print("| k | k ln k | log_3 x necessario | log_2 x = e^(log_3 x) | log x | x |")
print("|--:|--:|--:|--:|--:|--:|")
for k in range(2, 8):
    b = k * math.log(k)
    l3 = math.sqrt(b)
    l2 = math.exp(l3)
    l1 = math.exp(l2)
    print(f"| {k} | {b:.3f} | {l3:.4f} | {l2:.4f} | {l1:.4e} | e^({l1:.3e}) ~ 10^({l1/math.log(10):.3e}) |")
print("\nPara referencia, o valor de (log_3 x)^2 nas escalas atingiveis:")
for X in [1e6, 1e7, 1e8, 1e9, 1e12, 1e30, 1e100]:
    l3 = math.log(math.log(math.log(X)))
    print(f"  x=1e{int(round(math.log10(X))):3d}: log_3 x = {l3:.4f}   (log_3 x)^2 = {l3*l3:.4f}")
print("\nGanho de (log_3 x)^2 ao ir de x=1e7 (autorizado) para x=1e9 (faixa RESERVADA/proibida):")
a = math.log(math.log(math.log(1e7))); b2 = math.log(math.log(math.log(1e9)))
print(f"  {a*a:.4f} -> {b2*b2:.4f}  = fator {b2*b2/(a*a):.4f}  (ganho aditivo {b2*b2-a*a:+.4f})")

# --- contagem citada no "Achado nao previsto" da nota N-001 ---
print("\n### T6 -- <v_null> vs a cota k ln k (nao pedido por nenhuma bifurcacao)\n")
n_exc = 0
for r in nu:
    b = r["k"] * math.log(r["k"])
    ex = r["v_null_media"] > b
    n_exc += ex
    print(f"  k={r['k']} x={r['x']:.0e}: <v_null>={r['v_null_media']:.4f} vs k ln k={b:.4f} "
          f"-> {'EXCEDE' if ex else 'nao excede'}")
print(f"\n  <v_null> excede a cota CUN em {n_exc} de {len(nu)} pontos.")
