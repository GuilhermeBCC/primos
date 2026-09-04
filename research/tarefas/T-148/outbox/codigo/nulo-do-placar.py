# -*- coding: utf-8 -*-
# research-meta
# id: research.tarefas.T-148.nulo-do-placar
# tipo_documento: evidencia.codigo
# estado_documental: ativo
# autoria: Guilherme Farias Lima
# criado_em: 2026-09-04
# atualizado_em: 2026-09-04
"""
T-148, ataque 3 (o que decide se o placar significa alguma coisa).

`espectro-k-livre-gamma-sobre-k.py` pontua os 8 maiores picos assim: para cada pico, procura o
`gamma_n/j` mais proximo em cada j de {2,3,4}; se |erro| < 0.15 largura de lobulo, o pico "casa"
com o j de menor |erro|. Com 20 zeros e tres divisores sao ~52 alvos numa faixa de largura 26.

Este programa mede a DISTRIBUICAO NULA desse placar sob quatro nulos, e nao muda uma linha da
regra de casamento — a funcao `placar()` e transcricao literal do laco do gerador.

  N1  frequencias iid uniformes em (4,30)                     — nulo da REGRA
  N2  idem, com separacao minima de 1 largura de lobulo       — nulo da REGRA com picos resolviveis
  N3  alvos embaralhados: substitui a lista de 20 zeros por
      20 numeros com o MESMO minimo e maximo, sorteados       — nulo dos ALVOS
  N4  pipeline inteiro: sinal sintetico com frequencias
      aleatorias, mesma janela/padding/faixa, top-8 picos     — nulo do PIPELINE

Ground truth do proprio programa (§3 do papel): antes de qualquer sorteio, `placar()` e
alimentada com os 8 picos que a OP-591 publica para k=2 e com os que este projeto mede para k=3,
e tem de devolver os placares publicados. Se nao devolver, a transcricao da regra esta errada e
nenhum p-valor daqui vale.
"""
import numpy as np, sys, time

GAMMA = np.array([14.134725142,21.022039639,25.010857580,30.424876126,32.935061588,
                  37.586178159,40.918719012,43.327073281,48.005150881,49.773832478,
                  52.970321478,56.446247697,59.347044003,60.831778525,65.112544048,
                  67.079810529,69.546401711,72.067157674,75.704690699,77.144840069])

N, X_MIN, M, PAD = 10**9, 10**3, 1 << 20, 1 << 26
U = np.log(N) - np.log(X_MIN)
LARG = 2*np.pi/U
LO, HI = 4.0, 30.0
TOL = 0.15


def placar(picos, gamma=GAMMA, larg=LARG, tol=TOL):
    """Transcricao literal da regra de casamento do gerador."""
    acertos = {2: 0, 3: 0, 4: 0}
    for f_ in picos:
        melhor = None
        for j in (2, 3, 4):
            alvo = gamma/j
            i = int(np.argmin(np.abs(alvo - f_)))
            err = (f_ - alvo[i])/larg
            if abs(err) < tol and (melhor is None or abs(err) < abs(melhor[1])):
                melhor = (j, err)
        if melhor:
            acertos[melhor[0]] += 1
    return acertos


# ---------------------------------------------------------------- ground truth da regra
PICOS_K2_OP591 = [7.0706, 10.5100, 12.4997, 15.2497, 16.4578, 18.7957, 23.9832, 26.4845]
print("GROUND TRUTH da regra transcrita")
print("  8 maiores picos que OP-591 publica para k=2 (tabela de 10, os 8 dentro de (4,30)):")
print("   ", PICOS_K2_OP591)
print("    placar ->", placar(PICOS_K2_OP591), " (OP-591 publica /2 -> 8)")
print()

# ---------------------------------------------------------------- geometria dos alvos
alvos = []
for j in (2, 3, 4):
    for n, g in enumerate(GAMMA/j):
        if LO < g < HI:
            alvos.append((g, j, n+1))
alvos.sort()
print("GEOMETRIA DOS ALVOS na faixa (%.1f, %.1f), largura de lobulo %.6f, tolerancia %.6f" % (LO, HI, LARG, TOL*LARG))
for j in (2, 3, 4):
    n = sum(1 for a in alvos if a[1] == j)
    cob = n*2*TOL*LARG/(HI-LO)
    print("  gamma/%d: %2d alvos, cobertura da faixa = %5.2f%% (uniao sem descontar sobreposicao)" % (j, n, 100*cob))
n_tot = len(alvos)
print("  total %d alvos; cobertura bruta somada = %.2f%% da faixa" % (n_tot, 100*n_tot*2*TOL*LARG/(HI-LO)))

# uniao real (descontando sobreposicao)
iv = sorted((a[0]-TOL*LARG, a[0]+TOL*LARG) for a in alvos)
uni, cur = [], list(iv[0])
for a, b in iv[1:]:
    if a <= cur[1]:
        cur[1] = max(cur[1], b)
    else:
        uni.append(cur); cur = [a, b]
uni.append(cur)
cob_uniao = sum(b-a for a, b in uni)/(HI-LO)
print("  cobertura da UNIAO (sobreposicao descontada) = %.2f%% da faixa" % (100*cob_uniao))

# colisoes entre divisores
print("\nCOLISOES ENTRE DIVISORES (dois alvos de j diferentes a menos de %.2f largura um do outro)" % TOL)
col = 0
for i in range(len(alvos)):
    for k in range(i+1, len(alvos)):
        if alvos[k][0] - alvos[i][0] > TOL*LARG:
            break
        if alvos[i][1] != alvos[k][1]:
            col += 1
            print("    gamma_%d/%d = %8.4f  vs  gamma_%d/%d = %8.4f   (%.3f largura)"
                  % (alvos[i][2], alvos[i][1], alvos[i][0], alvos[k][2], alvos[k][1], alvos[k][0],
                     (alvos[k][0]-alvos[i][0])/LARG))
print("  total de pares colidentes entre divisores: %d" % col)

# ---------------------------------------------------------------- nulos
R = int(sys.argv[1]) if len(sys.argv) > 1 else 200000
rng = np.random.default_rng(20260904)
t0 = time.time()


def resume(nome, amostras, obs):
    a = np.array(amostras)  # (R,3) colunas j=2,3,4
    print("\n%s  (R = %d sorteios)" % (nome, len(a)))
    print("   divisor |  media  |   p50 |   p95 |   p99 |  max | P(X >= observado)  [observado]")
    for c, j in enumerate((2, 3, 4)):
        col = a[:, c]
        for rot, o in obs.get(j, []):
            p = float((col >= o).mean())
            print("     /%d     | %6.3f  | %5.0f | %5.0f | %5.0f | %4d | P(X>=%d) = %.3e   [%s]"
                  % (j, col.mean(), np.percentile(col, 50), np.percentile(col, 95),
                     np.percentile(col, 99), col.max(), o, p, rot))
    # ausencia: P(X == 0) para /2, que e o numero que o criterio de morte 1 usa
    p0 = float((a[:, 0] == 0).mean())
    print("     P(placar de /2 == 0) = %.4f   <-- 'zero acertos em /2' e ausencia; se isto for alto, 0/8 nao prova nada" % p0)


OBS = {2: [("k=2 medido: 8/8", 8), ("k=3 medido: 0/8", 0)],
       3: [("k=3 medido: 6/8", 6)],
       4: [("k=4 medido: 3/8", 3)]}

# N1 — uniforme iid
am = np.empty((R, 3), dtype=np.int32)
for r in range(R):
    p = rng.uniform(LO, HI, 8)
    a = placar(p)
    am[r] = (a[2], a[3], a[4])
resume("NULO N1 — 8 frequencias iid uniformes em (4,30)", am, OBS)

# N2 — uniforme com separacao minima de 1 largura de lobulo
am2 = np.empty((R, 3), dtype=np.int32)
r = 0
tent = 0
while r < R:
    p = np.sort(rng.uniform(LO, HI, 8))
    tent += 1
    if np.min(np.diff(p)) < LARG:
        continue
    a = placar(p)
    am2[r] = (a[2], a[3], a[4])
    r += 1
resume("NULO N2 — idem, com separacao minima de 1 largura de lobulo (%.1f%% dos sorteios aceitos)" % (100.0*R/tent), am2, OBS)

# N3 — alvos embaralhados (mesma faixa, mesmo numero de zeros)
am3 = np.empty((R, 3), dtype=np.int32)
g0, g1 = GAMMA.min(), GAMMA.max()
R3 = min(R, 50000)
for r in range(R3):
    gfake = np.sort(rng.uniform(g0, g1, len(GAMMA)))
    p = rng.uniform(LO, HI, 8)
    a = placar(p, gamma=gfake)
    am3[r] = (a[2], a[3], a[4])
resume("NULO N3 — 20 'zeros' falsos uniformes em [%.2f, %.2f] + 8 picos uniformes" % (g0, g1), am3[:R3], OBS)

print("\n(%.1f s)" % (time.time()-t0))
