# -*- coding: utf-8 -*-
# research-meta
# id: research.labs.unificacao-fine-structure-alpha.nulo-casamento-ao-acaso
# tipo_documento: evidencia.codigo
# estado_documental: ativo
# autoria: Guilherme Farias Lima
# criado_em: 2026-09-04
# atualizado_em: 2026-09-04
#
# Monte Carlo do nulo de casamento. Responde OP-597: quanto do placar de OP-591 e acaso.
#
# PROVENIENCIA, e ela importa para quem for julgar: este gerador e do DONO, rodado depois de
# OP-591 ja estar em tarefa, e portanto NAO passou pelo rito de tres atores. O dono ja errou
# tres vezes nesta mesma linha nesta mesma sessao (busca de duplicata, sha256 dos pinos, e um
# controle com P=0,64 apresentado como decisivo). Quem usar isto deve REPRODUZIR, nao confiar.
"""
O ataque mais provavel contra OP-591, feito contra mim mesmo antes que o critico o faca.

O placar "8 dos 8 picos casam com gamma/2" so significa alguma coisa se casar ao ACASO for
raro. Com 20 zeros e tres divisores, ha ~52 alvos na faixa [4,30] e tolerancia de 0,15 largura
de lobulo. Talvez qualquer conjunto de 8 frequencias case com quase tudo.

Monte Carlo: sorteia 8 frequencias uniformes em [4,30], aplica EXATAMENTE a mesma regra de
casamento do gerador (melhor divisor entre 2,3,4 com erro < 0,15 largura), e mede:
  (a) quantos dos 8 casam com ALGUM divisor;
  (b) quantos casam com o divisor MAIS votado (o placar do vencedor);
  (c) com que frequencia o vencedor e o /2 especificamente, com placar >= 8.
"""
import numpy as np

LARG = 0.4548          # largura natural do lobulo, U = 13.8155
TOL = 0.15 * LARG      # mesma tolerancia do gerador
LO, HI = 4.0, 30.0
GAMMA = np.array([14.134725142,21.022039639,25.010857580,30.424876126,32.935061588,
                  37.586178159,40.918719012,43.327073281,48.005150881,49.773832478,
                  52.970321478,56.446247697,59.347044003,60.831778525,65.112544048,
                  67.079810529,69.546401711,72.067157674,75.704690699,77.144840069])
ALVOS = {j: GAMMA/j for j in (2, 3, 4)}
for j, a in ALVOS.items():
    print(f"  alvos gamma/{j} dentro de [{LO},{HI}]: {int(((a>LO)&(a<HI)).sum())}")
print(f"  tolerancia de casamento: +-{TOL:.4f}  (faixa tem largura {HI-LO})")
cob = sum(2*TOL*int(((a>LO)&(a<HI)).sum()) for a in ALVOS.values())
print(f"  fracao da faixa coberta por ALGUM alvo (sem descontar sobreposicao): {cob/(HI-LO):.3f}\n")

def placar(fs):
    """Mesma regra do gerador: para cada f, o melhor divisor com erro < 0.15 larg."""
    c = {2: 0, 3: 0, 4: 0}
    algum = 0
    for f in fs:
        melhor = None
        for j in (2, 3, 4):
            e = np.min(np.abs(ALVOS[j] - f))
            if e < TOL and (melhor is None or e < melhor[1]):
                melhor = (j, e)
        if melhor:
            c[melhor[0]] += 1
            algum += 1
    return c, algum

rng = np.random.default_rng(20260904)
N = 200_000
casam, vencedor, venc2_8, venc_qualquer_8 = [], [], 0, 0
por_divisor_8 = {2: 0, 3: 0, 4: 0}
for _ in range(N):
    c, algum = placar(rng.uniform(LO, HI, 8))
    casam.append(algum)
    v = max(c, key=lambda k: c[k])
    vencedor.append(c[v])
    if c[v] >= 8:
        venc_qualquer_8 += 1
        por_divisor_8[v] += 1
    if c[2] >= 8:
        venc2_8 += 1

casam = np.array(casam); vencedor = np.array(vencedor)
print(f"Monte Carlo, {N} sorteios de 8 frequencias uniformes em [{LO},{HI}]:")
print(f"  casam com ALGUM divisor: media {casam.mean():.2f} de 8   (p95 = {np.percentile(casam,95):.0f})")
print(f"  placar do divisor mais votado: media {vencedor.mean():.2f}   (p95 = {np.percentile(vencedor,95):.0f}, p99.9 = {np.percentile(vencedor,99.9):.0f})")
print()
print(f"  P(algum divisor levar 8 de 8)   = {venc_qualquer_8/N:.2e}   ({venc_qualquer_8} de {N})")
print(f"  P(o /2 levar 8 de 8)            = {venc2_8/N:.2e}   ({venc2_8} de {N})")
print(f"  reparticao dos casos 8/8 por divisor: {por_divisor_8}")
print()
# k=3 mediu 6 de 8 em /3 e 0 em /2 — qual a chance disso ao acaso?
c3_6, c3_6_e_c2_0 = 0, 0
for _ in range(N):
    c, _ = placar(rng.uniform(LO, HI, 8))
    if c[3] >= 6:
        c3_6 += 1
        if c[2] == 0:
            c3_6_e_c2_0 += 1
print(f"  P(/3 levar >=6 de 8)            = {c3_6/N:.2e}")
print(f"  P(/3 >=6 E /2 == 0)             = {c3_6_e_c2_0/N:.2e}   <- o que k=3 mediu")
