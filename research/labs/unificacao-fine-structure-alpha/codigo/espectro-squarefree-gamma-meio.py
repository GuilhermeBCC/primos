# -*- coding: utf-8 -*-
# research-meta
# id: research.labs.unificacao-fine-structure-alpha.espectro-squarefree-gamma-meio
# tipo_documento: evidencia.codigo
# estado_documental: ativo
# autoria: Guilherme Farias Lima
# criado_em: 2026-09-04
# atualizado_em: 2026-09-04
"""
Versao 2. A v1 tinha dois defeitos meus, e os dois importam:

1. RESOLUCAO. U = log(N/x_min) = 9.21 dava passo de frequencia 0.68, e os "picos" que achei
   caiam todos em multiplos exatos do passo — eu estava lendo indice de bin, nao posicao de
   pico. Corrigido com zero-padding de 64x, que interpola a DTFT exatamente (nao inventa
   resolucao, mas localiza o maximo do lobulo com precisao muito melhor que a largura dele).

2. CONTROLE ERRADO. Embaralhar mu^2 preserva a densidade mas transforma Q num passeio
   aleatorio, cujo erro vai como sqrt(x) — MUITO maior que x^{1/4}. Dividir por x^{1/4}
   entao explode, e o "controle" deu SNR MAIOR que o real. Isso nao refuta nada, so mede que
   passeio aleatorio e grande. Substituido por dois controles que discriminam de verdade:
     (a) o espectro em gamma_n/2 contra o espectro em frequencias de controle sorteadas na
         mesma faixa — testa se a posicao dos picos e especial;
     (b) o espectro em gamma_n (NAO dividido por 2) — se a tese zeta(s)/zeta(2s) estiver
         certa, os picos estao em gamma/2 e NAO em gamma.

TESE: sum mu^2(n) n^-s = zeta(s)/zeta(2s); os polos oscilatorios vem dos zeros de zeta(2s),
em s = 1/4 + i*gamma/2. Logo E(x)=Q(x)-x/zeta(2), normalizado por x^{1/4}, oscila com
frequencias gamma/2 em log x. Se confirmado, os picos do lab sao TEORIA CLASSICA reproduzida.
"""
import numpy as np, time

N = 10**9
X_MIN = 10**3
M = 1 << 20          # amostras do sinal
PAD = 1 << 26        # comprimento apos zero-padding -> grade de frequencia 64x mais fina
t0 = time.time()

lim = int(N**0.5) + 1
s = np.ones(lim + 1, dtype=bool); s[:2] = False
for i in range(2, int(lim**0.5) + 1):
    if s[i]: s[i*i::i] = False
primes = np.flatnonzero(s)

sf = np.ones(N + 1, dtype=bool); sf[0] = False
for p in primes:
    p2 = int(p)*int(p)
    if p2 > N: break
    sf[p2::p2] = False
Q = np.cumsum(sf, dtype=np.int64)
del sf
zeta2 = np.pi**2/6.0
print(f"N={N:.0e}  densidade {Q[N]/N:.10f}  vs 1/zeta(2)={1/zeta2:.10f}  ({time.time()-t0:.1f}s)")

u = np.linspace(np.log(X_MIN), np.log(N), M)
x = np.exp(u)
E = Q[x.astype(np.int64)].astype(np.float64) - x/zeta2
g = E / x**0.25
g -= g.mean()
g *= np.hanning(M)
U = u[-1] - u[0]
print(f"U={U:.4f}  largura natural do lobulo 2pi/U={2*np.pi/U:.4f}  grade apos padding={2*np.pi/(U*PAD/M):.5f}")

esp = np.abs(np.fft.rfft(g, n=PAD))
freqs = 2.0*np.pi*np.arange(len(esp))/(U*PAD/M)
del g

GAMMA = np.array([14.134725142,21.022039639,25.010857580,30.424876126,32.935061588,
                  37.586178159,40.918719012,43.327073281,48.005150881,49.773832478,
                  52.970321478,56.446247697,59.347044003,60.831778525,65.112544048])

faixa = (freqs > 5.0) & (freqs < 35.0)
fr, ep = freqs[faixa], esp[faixa]
piso = np.median(ep)

# maximos locais, ordenados por altura
loc = (ep[1:-1] > ep[:-2]) & (ep[1:-1] > ep[2:])
pf, pe = fr[1:-1][loc], ep[1:-1][loc]
ordem = np.argsort(pe)[::-1][:10]
tops = sorted(zip(pf[ordem], pe[ordem]))

print("\n=== 10 MAIORES PICOS entre f=5 e f=35 ===")
print(" posicao do pico | altura/piso | gamma_n/2 mais proximo | erro | erro em larguras")
larg = 2*np.pi/U
for f_, e_ in tops:
    d = GAMMA/2.0 - f_
    j = int(np.argmin(np.abs(d)))
    err = f_ - GAMMA[j]/2.0
    print(f"   f={f_:8.4f}  {e_/piso:9.1f}x   gamma_{j+1}/2={GAMMA[j]/2:8.4f}  {err:+.4f}  ({err/larg:+.3f} larg)")

def altura(alvo):
    j = int(np.argmin(np.abs(freqs - alvo)))
    w = max(1, int(round(0.5*larg/(freqs[1]-freqs[0]))))
    return esp[j-w:j+w+1].max()

print("\n=== TESTE (a): gamma_n/2 contra frequencias de CONTROLE sorteadas ===")
rng = np.random.default_rng(4)
ctrl = rng.uniform(5.0, 35.0, 400)
hc = np.array([altura(c) for c in ctrl])
ha = np.array([altura(a) for a in GAMMA/2.0 if 5.0 < a < 35.0])
print(f"  altura mediana em gamma_n/2      : {np.median(ha)/piso:9.1f}x piso   (n={len(ha)})")
print(f"  altura mediana em controle       : {np.median(hc)/piso:9.1f}x piso   (n={len(hc)})")
print(f"  razao                            : {np.median(ha)/np.median(hc):9.2f}")
print(f"  percentil de cada gamma_n/2 na distribuicao de controle:")
for a in GAMMA/2.0:
    if not (5.0 < a < 35.0): continue
    pct = 100.0*(hc < altura(a)).mean()
    print(f"    gamma/2={a:8.4f}  altura={altura(a)/piso:9.1f}x  percentil {pct:5.1f}")

print("\n=== TESTE (b): gamma_n (NAO dividido por 2) na mesma faixa ===")
hg = np.array([altura(a) for a in GAMMA if 5.0 < a < 35.0])
print(f"  altura mediana em gamma_n        : {np.median(hg)/piso:9.1f}x piso   (n={len(hg)})")
print(f"  percentil mediano de gamma_n no controle: {np.median([100.0*(hc<altura(a)).mean() for a in GAMMA if 5.0<a<35.0]):5.1f}")
print(f"\ntempo {time.time()-t0:.1f}s")
