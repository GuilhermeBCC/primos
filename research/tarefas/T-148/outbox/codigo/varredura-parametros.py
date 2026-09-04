# -*- coding: utf-8 -*-
# research-meta
# id: research.tarefas.T-148.varredura-parametros
# tipo_documento: evidencia.codigo
# estado_documental: ativo
# autoria: Guilherme Farias Lima
# criado_em: 2026-09-04
# atualizado_em: 2026-09-04
"""
T-148, ataque 1: o placar de `k` depende dos parametros livres que ninguem variou?

`espectro-k-livre-gamma-sobre-k.py` fixa, sem justificar nenhum deles: janela Hann,
X_MIN = 10^3, M = 2^20, PAD = 2^26, faixa de picos (4,30), remocao de media (nao detrend
linear), e uma lista de 20 zeros. Aqui cada eixo e variado UM DE CADA VEZ a partir do
baseline, com o crivo e o `Q` calculados exatamente como no gerador congelado.

Ground truth (§3 do papel): a linha `baseline` de cada k tem de reproduzir o placar do gerador
congelado. Se nao reproduzir, esta varredura nao mede o mesmo objeto e nada dela vale.
Ground truth aritmetico adicional: densidade medida contra 1/zeta(k).

Ordem de memoria: o `Q` de N=1e9 e liberado ANTES do laco de FFT, para que PAD=2^28 caiba.
"""
import numpy as np, time, sys
from math import pi

N = 10**9
GAMMA20 = np.array([14.134725142,21.022039639,25.010857580,30.424876126,32.935061588,
                    37.586178159,40.918719012,43.327073281,48.005150881,49.773832478,
                    52.970321478,56.446247697,59.347044003,60.831778525,65.112544048,
                    67.079810529,69.546401711,72.067157674,75.704690699,77.144840069])

BASE = dict(janela="hann", x_min=10**3, M=1 << 20, PAD=1 << 26, lo=4.0, hi=30.0,
            detrend="media", nzeros=20)

VARIANTES = [
    ("baseline",            {}),
    ("janela=hamming",      dict(janela="hamming")),
    ("janela=blackman",     dict(janela="blackman")),
    ("janela=retangular",   dict(janela="nenhuma")),
    ("janela=kaiser8",      dict(janela="kaiser8")),
    ("X_MIN=1e2",           dict(x_min=10**2)),
    ("X_MIN=1e4",           dict(x_min=10**4)),
    ("X_MIN=1e5",           dict(x_min=10**5)),
    ("M=2^18",              dict(M=1 << 18)),
    ("M=2^19",              dict(M=1 << 19)),
    ("M=2^21",              dict(M=1 << 21)),
    ("PAD=2^24",            dict(PAD=1 << 24)),
    ("PAD=2^25",            dict(PAD=1 << 25)),
    ("PAD=2^28",            dict(PAD=1 << 28)),
    ("faixa=(5,25)",        dict(lo=5.0, hi=25.0)),
    ("faixa=(6,35)",        dict(lo=6.0, hi=35.0)),
    ("faixa=(4,20)",        dict(lo=4.0, hi=20.0)),
    ("detrend=linear",      dict(detrend="linear")),
    ("zeros=10",            dict(nzeros=10)),
    ("zeros=15",            dict(nzeros=15)),
]


def janela(nome, M):
    if nome == "hann":       return np.hanning(M)
    if nome == "hamming":    return np.hamming(M)
    if nome == "blackman":   return np.blackman(M)
    if nome == "kaiser8":    return np.kaiser(M, 8.0)
    if nome == "nenhuma":    return np.ones(M)
    raise ValueError(nome)


def placar(picos, gamma, larg, tol=0.15):
    acertos = {2: 0, 3: 0, 4: 0}
    detalhe = []
    for f_ in picos:
        melhor = None
        for j in (2, 3, 4):
            alvo = gamma/j
            i = int(np.argmin(np.abs(alvo - f_)))
            err = (f_ - alvo[i])/larg
            if abs(err) < tol and (melhor is None or abs(err) < abs(melhor[1])):
                melhor = (j, err, i+1)
        if melhor:
            acertos[melhor[0]] += 1
        detalhe.append((f_, melhor))
    return acertos, detalhe


def sieve_Q(k, primes):
    free = np.ones(N + 1, dtype=bool); free[0] = False
    for p in primes:
        pk = int(p)**k
        if pk > N: break
        free[pk::pk] = False
    Q = np.cumsum(free, dtype=np.int64)
    del free
    return Q


def zeta(k):
    return float(np.sum(1.0/np.arange(1, 4_000_000, dtype=np.float64)**k)) + (1.0/((k-1)*4_000_000.0**(k-1)))


t0 = time.time()
lim = int(N**0.5) + 1
s = np.ones(lim + 1, dtype=bool); s[:2] = False
for i in range(2, int(lim**0.5) + 1):
    if s[i]: s[i*i::i] = False
PRIMES = np.flatnonzero(s)

KS = [int(a) for a in sys.argv[1:]] or [2, 3, 4]

for k in KS:
    print("\n" + "="*100)
    print("k = %d" % k)
    Q = sieve_Q(k, PRIMES)
    dens = 1.0/zeta(k)
    print("  ground truth aritmetico: densidade medida %.9f   1/zeta(%d) = %.9f   dif %+.2e"
          % (Q[N]/N, k, dens, Q[N]/N - dens))

    # pre-amostra todos os sinais (x_min, M) necessarios, para poder liberar Q antes das FFTs
    precisa = set()
    for _, mod in VARIANTES:
        cfg = dict(BASE); cfg.update(mod)
        precisa.add((cfg["x_min"], cfg["M"]))
    sinais = {}
    for x_min, M in sorted(precisa):
        u = np.linspace(np.log(x_min), np.log(N), M)
        x = np.exp(u)
        E = Q[x.astype(np.int64)].astype(np.float64) - x*dens
        sinais[(x_min, M)] = (u, E / x**(1.0/(2*k)))
    del Q
    print("  %d sinais pre-amostrados, Q liberado (%.0fs)" % (len(sinais), time.time()-t0))

    print("\n  %-18s | %-9s | placar /2 /3 /4 | picos (f, casa com)" % ("variante", "larg"))
    print("  " + "-"*96)
    for nome, mod in VARIANTES:
        cfg = dict(BASE); cfg.update(mod)
        u, g0 = sinais[(cfg["x_min"], cfg["M"])]
        g = g0.copy()
        if cfg["detrend"] == "linear":
            A = np.vstack([u, np.ones_like(u)]).T
            coef, *_ = np.linalg.lstsq(A, g, rcond=None)
            g = g - A @ coef
        else:
            g = g - g.mean()
        M = cfg["M"]
        g = g * janela(cfg["janela"], M)
        U = u[-1] - u[0]
        larg = 2*pi/U
        PAD = cfg["PAD"]
        esp = np.abs(np.fft.rfft(g, n=PAD))
        freqs = 2.0*pi*np.arange(len(esp))/(U*PAD/M)
        faixa = (freqs > cfg["lo"]) & (freqs < cfg["hi"])
        fr, ep = freqs[faixa], esp[faixa]
        del esp, freqs
        loc = (ep[1:-1] > ep[:-2]) & (ep[1:-1] > ep[2:])
        pf, pe = fr[1:-1][loc], ep[1:-1][loc]
        idx = np.argsort(pe)[::-1][:8]
        top = sorted(pf[idx])
        gam = GAMMA20[:cfg["nzeros"]]
        ac, det = placar(top, gam, larg)
        marca = "  <== PREVISTO" if ac[k] == max(ac.values()) and ac[k] > 0 else ""
        resumo = " ".join("%.3f%s" % (f_, ("/%d" % m[0]) if m else "/-") for f_, m in det)
        print("  %-18s | %.6f | %2d %2d %2d %-12s| %s" % (nome, larg, ac[2], ac[3], ac[4], marca, resumo))
        del ep, fr, pf, pe, g
    del sinais
    print("  (%.0fs)" % (time.time()-t0))

print("\ntempo total %.0fs" % (time.time()-t0))
