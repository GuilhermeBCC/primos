# -*- coding: utf-8 -*-
# research-meta
# id: research.tarefas.T-148.nulo-do-pipeline
# tipo_documento: evidencia.codigo
# estado_documental: ativo
# autoria: Guilherme Farias Lima
# criado_em: 2026-09-04
# atualizado_em: 2026-09-04
"""
T-148, ataque 3b: o nulo N1/N2 sorteia FREQUENCIAS. Este sorteia SINAIS e roda o pipeline
inteiro — janela Hann, zero-padding, deteccao de maximo local, escolha dos 8 maiores, regra de
casamento —, para que leakage, lobulos laterais e a propria deteccao de pico entrem no nulo.

Sinal nulo: soma de oscilacoes em frequencias ALEATORIAS na mesma faixa, com a mesma lei de
amplitude decrescente, mais ruido branco. Nada nele conhece os zeros de zeta.

Economia: M = 2^16 e PAD = 2^22 preservam a razao M/PAD = 1/64 do gerador congelado, logo a
largura de lobulo (2pi/U) e a grade apos padding (largura/64) sao IDENTICAS as do baseline.
O que muda e so a taxa de amostragem do sinal sintetico, irrelevante para frequencias < 35.
"""
import numpy as np, sys, time
from math import pi

GAMMA = np.array([14.134725142,21.022039639,25.010857580,30.424876126,32.935061588,
                  37.586178159,40.918719012,43.327073281,48.005150881,49.773832478,
                  52.970321478,56.446247697,59.347044003,60.831778525,65.112544048,
                  67.079810529,69.546401711,72.067157674,75.704690699,77.144840069])

N, X_MIN = 10**9, 10**3
M, PAD = 1 << 16, 1 << 22
u = np.linspace(np.log(X_MIN), np.log(N), M)
U = u[-1] - u[0]
LARG = 2*pi/U
LO, HI = 4.0, 30.0
JAN = np.hanning(M)
freqs = 2.0*pi*np.arange(PAD//2 + 1)/(U*PAD/M)
FAIXA = (freqs > LO) & (freqs < HI)
FR = freqs[FAIXA]


def placar(picos, tol=0.15):
    ac = {2: 0, 3: 0, 4: 0}
    for f_ in picos:
        melhor = None
        for j in (2, 3, 4):
            alvo = GAMMA/j
            i = int(np.argmin(np.abs(alvo - f_)))
            err = (f_ - alvo[i])/LARG
            if abs(err) < tol and (melhor is None or abs(err) < abs(melhor[1])):
                melhor = (j, err)
        if melhor:
            ac[melhor[0]] += 1
    return ac


def top8(g):
    g = g - g.mean()
    esp = np.abs(np.fft.rfft(g*JAN, n=PAD))
    ep = esp[FAIXA]
    loc = (ep[1:-1] > ep[:-2]) & (ep[1:-1] > ep[2:])
    pf, pe = FR[1:-1][loc], ep[1:-1][loc]
    if len(pf) < 8:
        return list(pf)
    return list(pf[np.argsort(pe)[::-1][:8]])


# ------------------------------------------------------- ground truth do pipeline sintetico
# Alimentado com um sinal cujas frequencias SAO gamma_n/2, o pipeline tem de devolver placar
# alto em /2. Se nao devolver, este nulo nao mede o mesmo pipeline e nada dele vale.
rng = np.random.default_rng(1)
alvo2 = np.array([a for a in GAMMA/2 if LO < a < HI])[:8]
g = sum((1.0/(i+1)**0.5)*np.cos(w*u + rng.uniform(0, 2*pi)) for i, w in enumerate(alvo2))
print("GROUND TRUTH do pipeline: sinal com 8 frequencias = gamma_n/2 exatos")
print("   picos recuperados:", " ".join("%.4f" % f for f in sorted(top8(g))))
print("   placar ->", placar(top8(g)), "(esperado: /2 alto)\n")

R = int(sys.argv[1]) if len(sys.argv) > 1 else 2000
N_OSC = 8
t0 = time.time()
am = np.empty((R, 3), dtype=np.int32)
rng = np.random.default_rng(20260904)
for r in range(R):
    w = rng.uniform(LO, HI, N_OSC)
    a = 1.0/np.sqrt(np.arange(1, N_OSC+1))
    ph = rng.uniform(0, 2*pi, N_OSC)
    g = (a[:, None]*np.cos(w[:, None]*u[None, :] + ph[:, None])).sum(0)
    g = g + 0.30*rng.standard_normal(M)
    ac = placar(top8(g))
    am[r] = (ac[2], ac[3], ac[4])

print("NULO N4 — pipeline inteiro sobre sinal de %d oscilacoes em frequencias aleatorias  (R = %d)" % (N_OSC, R))
print("   divisor |  media |  p50 |  p95 |  p99 |  max | P(X >= observado)  [observado]")
OBS = {2: [("k=2 medido: 8/8", 8), ("k=3 medido: 0/8", 0)], 3: [("k=3 medido: 6/8", 6)], 4: [("k=4 medido: 3/8", 3)]}
for c, j in enumerate((2, 3, 4)):
    col = am[:, c]
    for rot, o in OBS[j]:
        print("     /%d     | %6.3f | %4.0f | %4.0f | %4.0f | %4d | P(X>=%d) = %.3e   [%s]"
              % (j, col.mean(), np.percentile(col, 50), np.percentile(col, 95), np.percentile(col, 99),
                 col.max(), o, float((col >= o).mean()), rot))
print("     P(placar de /2 == 0) = %.4f" % float((am[:, 0] == 0).mean()))
print("\n(%.1f s)" % (time.time()-t0))
