#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""T-100 -- toda razao publicada, recomputada dos tempos brutos.

Papel secao 6: se a tabela traz tempos e uma razao, a razao tem de ser
recomputavel dos tempos com os mesmos algarismos significativos. Este
arquivo NAO mede nada: le os CSV de outbox/tabelas/ e imprime as razoes.
"""
import csv, os, statistics, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
TAB = os.path.normpath(os.path.join(AQUI, "..", "tabelas"))

def carrega(nome):
    with open(os.path.join(TAB, nome), encoding="utf-8") as f:
        return list(csv.DictReader(f))

def paredes(linhas, modo, W, p=None, m=None):
    return [float(l["segundos_parede"]) for l in linhas
            if l["modo"] == modo and int(l["processos"]) == W
            and (p is None or int(l["base"]) == p)
            and (m is None or int(l["m"]) == m)]

def bloco(titulo):
    print()
    print("=" * 78); print(titulo); print("=" * 78)

# ---------------------------------------------------------------- alvo 11,4
alvo = carrega("alvo-11-4.csv")
ser = paredes(alvo, "serial", 1)
par = paredes(alvo, "redundante", 12)
T_PRE = 362.057          # T-068, RES-T-068 l.447 (parede publicada)
T_T068_HOJE = 1626.203   # fatoracao-literal.py sha256 52fe26f4..., rodado hoje

bloco("ALVO p=11 m=4 (N=14641, 107 186 761 coeficientes) -- 12 PROCESSOS")
print("  serial nesta sessao (paralelo.py)   : %s  n=%d" % (ser, len(ser)))
print("  redundante W=12 nesta sessao        : %s  n=%d" % (par, len(par)))
print("  T-068 congelado, rodado hoje        : %.3f s" % T_T068_HOJE)
print("  T-068 pre-registrado (2026-08-21)   : %.3f s" % T_PRE)
print()
pm = statistics.median(par)
print("  mediana da parede paralela          : %.3f s" % pm)
print()
print("  SPEEDUP (parede serial / parede paralela), 12 processos:")
print("    (a) mesma implementacao, mesma sessao : %.3f / %.3f = %.4fx"
      % (ser[0], pm, ser[0] / pm))
print("    (b) codigo de T-068 rodado hoje       : %.3f / %.3f = %.4fx"
      % (T_T068_HOJE, pm, T_T068_HOJE / pm))
print("    (c) denominador PRE-REGISTRADO        : %.3f / %.3f = %.4fx"
      % (T_PRE, pm, T_PRE / pm))
print("    limiar do criterio de morte           : 2.0000x")
print("    dispara o criterio em (a),(b),(c)     : %s, %s, %s"
      % (ser[0] / pm < 2, T_T068_HOJE / pm < 2, T_PRE / pm < 2))
print()
print("  PARA ALCANCAR 2x, a parede paralela teria de cair a:")
for nome, d in (("(a)", ser[0]), ("(b)", T_T068_HOJE), ("(c)", T_PRE)):
    print("    %s <= %.3f s   (medido %.3f s, excesso de %.1f%%)"
          % (nome, d / 2, pm, 100.0 * (pm / (d / 2) - 1)))
print()
print("  REPRODUTIBILIDADE do denominador pre-registrado:")
print("    mesmo arquivo, mesmo ponto, mesma maquina, 5 dias depois")
print("    %.3f / %.3f = %.4fx mais lento (parede)" % (T_T068_HOJE, T_PRE, T_T068_HOJE / T_PRE))
print("    cpu: 1363.438 / 357.078 = %.4fx" % (1363.438 / 357.078))
print()
print("  A minha implementacao contra a de T-068, AMBAS HOJE:")
print("    parede %.3f / %.3f = %.4fx" % (ser[0], T_T068_HOJE, ser[0] / T_T068_HOJE))
print("    cpu    1416.000 / 1363.438 = %.4fx" % (1416.000 / 1363.438))
print()
print("  CUSTO EM CPU (leitura (b) de OP-337) contra parede (leitura (a)):")
cpu_ser = 1416.000
cpu_par = statistics.median([float(l["segundos_cpu_somada"]) for l in alvo
                             if l["modo"] == "redundante"])
print("    cpu somada serial   : %.3f s" % cpu_ser)
print("    cpu somada W=12     : %.3f s" % cpu_par)
print("    CPU multiplicada por %.4fx enquanto a parede foi dividida por %.4fx"
      % (cpu_par / cpu_ser, ser[0] / pm))

# ---------------------------------------------------------------- escala
bloco("ESCALA -- speedup contra o proprio serial, por ponto e por W")
for arq, p, m, coefs in (("escala-13-3.csv", 13, 3, 2414503),
                         ("escala-17-3.csv", 17, 3, 12071241)):
    linhas = carrega(arq)
    base_modo, base_W = ("redundante", 1) if arq.startswith("escala-13") else ("serial", 1)
    b = paredes(linhas, base_modo, base_W, p, m)
    if not b:
        continue
    bm = statistics.median(b)
    print()
    print("  p=%d m=%d  N=%d  coeficientes=%d   denominador=%s W=%d mediana %.3f s (n=%d)"
          % (p, m, p ** m, coefs, base_modo, base_W, bm, len(b)))
    print("    %-12s %-4s %-10s %-10s %-10s %s"
          % ("modo", "W", "min(s)", "mediana(s)", "max(s)", "speedup(mediana)"))
    for modo in ("redundante", "ipc"):
        for W in (1, 2, 3, 4, 6, 8, 12):
            v = paredes(linhas, modo, W, p, m)
            if not v:
                continue
            print("    %-12s %-4d %-10.3f %-10.3f %-10.3f %.4fx"
                  % (modo, W, min(v), statistics.median(v), max(v),
                     bm / statistics.median(v)))

bloco("SPEEDUP EM 12 PROCESSOS CONTRA O TAMANHO DA LINHA")
print("  %-10s %-8s %-14s %-14s %-14s %s"
      % ("p,m", "N", "coeficientes", "serial(s)", "W=12(s)", "speedup"))
pontos = [
    ("13,3", 2197, 2414503, "escala-13-3.csv", ("redundante", 1)),
    ("17,3", 4913, 12071241, "escala-17-3.csv", ("serial", 1)),
]
for rot, N, coefs, arq, (bmodo, bW) in pontos:
    linhas = carrega(arq)
    p, m = int(rot.split(",")[0]), int(rot.split(",")[1])
    b = statistics.median(paredes(linhas, bmodo, bW, p, m))
    d = statistics.median(paredes(linhas, "redundante", 12, p, m))
    print("  %-10s %-8d %-14d %-14.3f %-14.3f %.4fx" % (rot, N, coefs, b, d, b / d))
print("  %-10s %-8d %-14d %-14.3f %-14.3f %.4fx"
      % ("11,4", 14641, 107186761, ser[0], pm, ser[0] / pm))
print()
print("  linha n de Pascal em p=11 m=4: a maior entrada C(14640,7320) tem"
      " ~14 640 bits (~1 830 B);")
print("  o conjunto de trabalho de UM processo e ~2 linhas; com 12 processos"
      " isso e multiplicado por 12.")
