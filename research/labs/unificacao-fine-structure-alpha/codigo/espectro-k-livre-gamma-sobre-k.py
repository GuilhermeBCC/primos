# -*- coding: utf-8 -*-
# research-meta
# id: research.labs.unificacao-fine-structure-alpha.espectro-k-livre-gamma-sobre-k
# tipo_documento: evidencia.codigo
# estado_documental: ativo
# autoria: Guilherme Farias Lima
# criado_em: 2026-09-04
# atualizado_em: 2026-09-04
"""
O teste que decide. A tese e:

    sum_{n k-livre} n^{-s} = zeta(s)/zeta(ks)

Os termos oscilatorios de Q_k(x) = #{n<=x : n k-livre} vem dos ZEROS de zeta(ks), isto e
ks = rho = 1/2 + i*gamma, logo s = 1/(2k) + i*gamma/k.

PREVISAO FALSEAVEL, e ela e forte porque muda com k:
   k=2 (livre de quadrado): picos em gamma/2, amplitude x^{1/4}
   k=3 (livre de cubo)    : picos em gamma/3, amplitude x^{1/6}
   k=4                    : picos em gamma/4, amplitude x^{1/8}

Se k=3 der picos em gamma/3 e NAO em gamma/2, a explicacao classica esta confirmada e os
picos que LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA mediu sao reproducao de teoria conhecida.
Se k=3 der picos em gamma/2 tambem, minha tese esta errada e ha algo nao explicado.

Cada k e testado contra as previsoes de TODOS os k, para que a resposta seja discriminante e
nao so confirmatoria.
"""
import numpy as np, time
from math import pi

N = 10**9
X_MIN = 10**3
M = 1 << 20
PAD = 1 << 26
t0 = time.time()

lim = int(N**0.5) + 1
s = np.ones(lim + 1, dtype=bool); s[:2] = False
for i in range(2, int(lim**0.5) + 1):
    if s[i]: s[i*i::i] = False
PRIMES = [int(p) for p in np.flatnonzero(s)]

GAMMA = np.array([14.134725142,21.022039639,25.010857580,30.424876126,32.935061588,
                  37.586178159,40.918719012,43.327073281,48.005150881,49.773832478,
                  52.970321478,56.446247697,59.347044003,60.831778525,65.112544048,
                  67.079810529,69.546401711,72.067157674,75.704690699,77.144840069])

def zeta(k):
    # zeta(k) exata o suficiente para k=2,3,4 via serie rapida
    return float(np.sum(1.0/np.arange(1, 4_000_000, dtype=np.float64)**k)) + (1.0/((k-1)*4_000_000.0**(k-1)))

def rodar(k):
    print(f"\n{'='*72}\nk = {k}  ({'livre de quadrado' if k==2 else 'livre de cubo' if k==3 else 'livre de 4a potencia'})")
    free = np.ones(N + 1, dtype=bool); free[0] = False
    for p in PRIMES:
        pk = p**k
        if pk > N: break
        free[pk::pk] = False
    Q = np.cumsum(free, dtype=np.int64)
    del free
    dens_teo = 1.0/zeta(k)
    print(f"  densidade medida {Q[N]/N:.9f}   1/zeta({k}) = {dens_teo:.9f}   dif {Q[N]/N - dens_teo:+.2e}")

    u = np.linspace(np.log(X_MIN), np.log(N), M)
    x = np.exp(u)
    E = Q[x.astype(np.int64)].astype(np.float64) - x*dens_teo
    del Q
    g = E / x**(1.0/(2*k))          # amplitude prevista pela tese
    g -= g.mean(); g *= np.hanning(M)
    U = u[-1] - u[0]; larg = 2*pi/U
    esp = np.abs(np.fft.rfft(g, n=PAD)); del g
    freqs = 2.0*pi*np.arange(len(esp))/(U*PAD/M)

    faixa = (freqs > 4.0) & (freqs < 30.0)
    fr, ep = freqs[faixa], esp[faixa]
    piso = np.median(ep)
    loc = (ep[1:-1] > ep[:-2]) & (ep[1:-1] > ep[2:])
    pf, pe = fr[1:-1][loc], ep[1:-1][loc]
    top = sorted(zip(pf[np.argsort(pe)[::-1][:8]], pe[np.argsort(pe)[::-1][:8]]))

    print(f"  8 maiores picos (f entre 4 e 30). Para cada um, o melhor gamma_n/j entre j=2,3,4:")
    acertos = {2: 0, 3: 0, 4: 0}
    for f_, e_ in top:
        linha = f"    f={f_:8.4f}  {e_/piso:7.1f}x piso  |"
        melhor = None
        for j in (2, 3, 4):
            alvo = GAMMA/j
            i = int(np.argmin(np.abs(alvo - f_)))
            err = (f_ - alvo[i])/larg
            linha += f"  g{i+1}/{j}:{err:+.2f}larg"
            if abs(err) < 0.15 and (melhor is None or abs(err) < abs(melhor[1])):
                melhor = (j, err)
        if melhor: acertos[melhor[0]] += 1
        print(linha + (f"   <== casa com /{melhor[0]}" if melhor else "   (nenhum)"))
    print(f"  PLACAR dos 8 picos: /2 -> {acertos[2]}   /3 -> {acertos[3]}   /4 -> {acertos[4]}")

    def altura(a):
        i = int(np.argmin(np.abs(freqs - a)))
        w = max(1, int(round(0.5*larg/(freqs[1]-freqs[0]))))
        return esp[i-w:i+w+1].max()/piso
    rng = np.random.default_rng(7)
    ctrl = np.array([altura(c) for c in rng.uniform(4.0, 30.0, 300)])
    print("  altura mediana e percentil-no-controle, por divisor:")
    for j in (2, 3, 4):
        alvos = [a for a in GAMMA/j if 4.0 < a < 30.0]
        h = np.array([altura(a) for a in alvos])
        pct = np.median([100.0*(ctrl < altura(a)).mean() for a in alvos])
        marca = "   <== PREVISTO PARA ESTE k" if j == k else ""
        print(f"    gamma/{j}: mediana {np.median(h):6.2f}x   percentil mediano {pct:5.1f}   (n={len(alvos)}){marca}")
    print(f"  ({time.time()-t0:.0f}s)")

for k in (2, 3, 4):
    rodar(k)
print(f"\ntempo total {time.time()-t0:.0f}s")
