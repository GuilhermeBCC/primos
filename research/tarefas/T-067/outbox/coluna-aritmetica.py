#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
T-067 - coluna aritmetica por fatoracao real, estendida.

Mede  T_b(b^m) = sum_{0 <= k <= n < b^m} v_b( C(n,k) )  e compara, em racionais
exatos (Fraction, tolerancia zero), com a forma fechada da Rota 21 via

    mu_b(b^m) = 2*T / (b^m * (b^m + 1))
    fechada   = m/2 - 1/2 - 1/(b-1) + (b+1)/((b-1)*(b^m+1))

TRES NIVEIS DE MEDICAO, declarados porque NAO sao a mesma coisa
---------------------------------------------------------------
A  "fatoracao literal"  - constroi o inteiro C(n,k) de fato, por recorrencia
   ADITIVA exata de Pascal (linha[i] = anterior[i-1] + anterior[i], so somas),
   e extrai v_b por divisao sucessiva do proprio inteiro por b. Nao usa
   digitos, nem carries, nem Kummer, nem Legendre, nem a aditividade da
   valoracao. E o unico nivel que factora o coeficiente. Custa O(N^3) bits.

B  "valoracao por coeficiente" - v_p(C(n,k)) = V(n) - V(k) - V(n-k), com
   V(x) = sum_{j<=x} v_p(j) e cada v_p(j) obtido por divisao sucessiva do
   inteiro j por p. Um valor calculado POR COEFICIENTE. Nao usa digitos,
   carries, Kummer nem Legendre; usa (i) C(n,k) = n!/(k!(n-k)!) e (ii) a
   aditividade de v_p sobre produtos -- que e propriedade EXCLUSIVA de p
   primo, e e exatamente por isso que o nivel B nao serve de controle
   positivo em base composta (ver CONTROLE POSITIVO abaixo).

C  "reducao O(N)" - colapso algebrico do nivel B:
   sum_k [V(n)-V(k)-V(n-k)] = (n+1)*V(n) - 2*sum_{k<=n} V(k).
   NAO e rota independente: e a mesma identidade do nivel B somada de outro
   jeito (a armadilha que OP-149 mede). Entra so como cruzamento de
   implementacao contra B, e o output diz isso.

O nivel B e conferido contra o nivel A COEFICIENTE A COEFICIENTE em todo ponto
onde A cabe (portao 4). Acima do teto de A, B roda sozinho e o resultado diz
isso explicitamente.

CONTROLE POSITIVO (base composta): usa o nivel A obrigatoriamente. Em base
composta v_b NAO e aditiva sobre produtos, logo o nivel B nem calcula v_b --
calcula outra quantidade. Rodar o controle positivo pelo nivel B seria a
mesma perda de poder que OP-181 mede num gate por carries.

Sem sentinela: nenhum caminho de falha devolve um valor do codominio (OP-152).
v_b = 0 e valor legitimo; falha levanta excecao ou incrementa contador nomeado.
"""

import argparse
import csv
import math
import multiprocessing as mp
import os
import sys
import time
from fractions import Fraction

import numpy as np

PY = sys.version.split()[0]
CPU = os.cpu_count()


# ---------------------------------------------------------------- utilidades

def v_of_int(c, b):
    """v_b(c) por divisao sucessiva do proprio inteiro c por b. Exige c > 0."""
    if c <= 0:
        raise ValueError("v_of_int exige c > 0; recebeu %r" % (c,))
    e = 0
    while c % b == 0:
        c //= b
        e += 1
    return e


def v_table(N, b):
    """v_b(j) para j em [0, N), por divisao sucessiva.

    Vetorizado marcando multiplos de b^i: identico a dividir j por b ate o
    resto ser nao nulo, porque v_b(j) = #{i >= 1 : b^i | j}.
    """
    v = np.zeros(N, dtype=np.int64)
    q = b
    while q < N:
        v[q::q] += 1
        if q > (N - 1) // b:
            break
        q *= b
    return v


def V_table(N, b):
    """V(x) = sum_{j=1..x} v_b(j), para x em [0, N)."""
    return np.cumsum(v_table(N, b), dtype=np.int64)


def fechada(b, m):
    """Forma fechada de mu, em Fraction exata."""
    Nb = b ** m
    return (Fraction(m, 2) - Fraction(1, 2) - Fraction(1, b - 1)
            + Fraction(b + 1, (b - 1) * (Nb + 1)))


def mu_de_T(T, N):
    return Fraction(2 * T, N * (N + 1))


def T_da_fechada(b, m):
    """T que a forma fechada preve, como Fraction (pode nao ser inteiro)."""
    N = b ** m
    return fechada(b, m) * Fraction(N * (N + 1), 2)


def C(n, k):
    return math.comb(n, k)


# --------------------------------------------------------- nivel A (literal)

def nivel_A(b, m, coletar_linhas=False):
    """Fatoracao literal: monta C(n,k) por soma exata de Pascal, divide por b.

    Devolve (T, n_coef, segundos, linhas).
    """
    N = b ** m
    t0 = time.perf_counter()
    T = 0
    n_coef = 0
    linhas = []
    linha = [1]
    for n in range(N):
        if n:
            nova = [1] * (n + 1)
            ant = linha
            for i in range(1, n):
                nova[i] = ant[i - 1] + ant[i]
            linha = nova
        vals = [v_of_int(c, b) for c in linha]
        T += sum(vals)
        n_coef += len(vals)
        if coletar_linhas:
            linhas.append(np.array(vals, dtype=np.int64))
    return T, n_coef, time.perf_counter() - t0, linhas


# ----------------------------------------------- nivel B (por coeficiente)

def nivel_B_linhas(p, m):
    """Gera (n, array de v_p(C(n,k)) para k=0..n). So valido para p primo."""
    N = p ** m
    V = V_table(N, p)
    for n in range(N):
        Vc = V[:n + 1]
        yield n, V[n] - Vc - Vc[::-1]


def nivel_B(p, m, n0=0, n1=None):
    """Soma v_p(C(n,k)) por coeficiente, linhas n em [n0, n1).

    Cada coeficiente recebe o proprio valor, materializado no array row; a
    soma so acontece depois. Devolve (T, n_coef, segundos).
    """
    N = p ** m
    if n1 is None:
        n1 = N
    V = V_table(N, p)
    t0 = time.perf_counter()
    T = 0
    n_coef = 0
    for n in range(n0, n1):
        Vc = V[:n + 1]
        row = V[n] - Vc
        row -= Vc[::-1]
        T += int(row.sum())
        n_coef += n + 1
    return T, n_coef, time.perf_counter() - t0


def _worker(arg):
    p, m, n0, n1 = arg
    T, n_coef, _ = nivel_B(p, m, n0, n1)
    return T, n_coef


def nivel_B_par(p, m, jobs):
    """Nivel B com multiprocessing por faixa de linhas.

    Faixas balanceadas por CUSTO: a linha n custa n+1 coeficientes, entao
    corto em quantis do triangulo, nao em pedacos iguais de n.
    """
    N = p ** m
    total = N * (N + 1) // 2
    cortes = [0]
    for j in range(1, jobs):
        alvo = int(total * j / jobs)
        n = (math.isqrt(1 + 8 * alvo) - 1) // 2
        cortes.append(max(cortes[-1], min(N, int(n))))
    cortes.append(N)
    faixas = [(p, m, cortes[i], cortes[i + 1])
              for i in range(len(cortes) - 1) if cortes[i + 1] > cortes[i]]
    t0 = time.perf_counter()
    with mp.Pool(len(faixas)) as pool:
        res = pool.map(_worker, faixas)
    dt = time.perf_counter() - t0
    return sum(r[0] for r in res), sum(r[1] for r in res), dt, len(faixas)


# --------------------------------------------------------- nivel C (reducao)

def nivel_C(p, m):
    """Colapso algebrico do nivel B. NAO e rota independente."""
    N = p ** m
    V = V_table(N, p)
    t0 = time.perf_counter()
    S = np.cumsum(V, dtype=np.int64)
    n = np.arange(1, N + 1, dtype=np.int64)
    T = int((n * V - 2 * S).sum())
    return T, time.perf_counter() - t0


def controle_B_composto(pontos):
    """SEGUNDO controle positivo: o nivel B carrega primalidade, ou nao?

    A pergunta que decide se o nivel B e coluna ARITMETICA ou apenas mais uma
    identidade formal como a coluna contada de RES-T-065 secao 5.3 (que bate
    em 26 linhas de base composta e por isso nao carrega primalidade).

    Rodo a MESMA conta do nivel B -- W(n) - W(k) - W(n-k), com W = cumsum de
    v_b(j) -- em base COMPOSTA, e pergunto se ela bate com a forma fechada.

    - se bater: o nivel B e base-agnostico, nao carrega primalidade, e nao
      serve de lastro aritmetico. Seria achado grave contra a minha propria
      entrega.
    - se nao bater: a rota do nivel B distingue primo de composto, logo o
      conteudo aritmetico esta la.
    """
    print("=" * 78)
    print("CONTROLE POSITIVO 2 - o nivel B distingue primo de composto?")
    print("Mesma conta do nivel B, em base composta. Se BATER, o nivel B e")
    print("identidade formal sem conteudo aritmetico (classe R-13 / secao 5.3).")
    print("=" * 78)
    print("%-5s %-3s %-6s %-16s %-24s %-9s %s"
          % ("base", "m", "N", "T_nivelB", "diferenca_exata", "rejeita?",
             "controle_positivo"))
    n_rej = 0
    for b, m in pontos:
        N = b ** m
        T, _, _ = nivel_B(b, m)
        d = mu_de_T(T, N) - fechada(b, m)
        rej = d != 0
        n_rej += rej
        print("%-5d %-3d %-6d %-16d %-24s %-9s %s"
              % (b, m, N, T, str(d), "sim" if rej else "NAO", "sim"))
    print("-" * 78)
    print("PODER (OP-118): %d de %d linhas rejeitaram." % (n_rej, len(pontos)))
    if n_rej == 0:
        print("O nivel B NAO distingue primo de composto: seria identidade")
        print("formal sem conteudo aritmetico. ACHADO contra esta entrega.")
    print()


def verificar_A_vs_B(p, m):
    """Confere A contra B COEFICIENTE A COEFICIENTE em lockstep, sem guardar
    o triangulo: monta a linha de Pascal por soma exata, factora cada inteiro
    por divisao sucessiva, e compara com V(n)-V(k)-V(n-k) da mesma linha.

    Serve para empurrar o teto da verificacao literal muito acima do teto em
    que o nivel A cabe como medicao rotineira.
    """
    N = p ** m
    V = V_table(N, p)
    t0 = time.perf_counter()
    disc = 0
    checados = 0
    T_A = 0
    T_B = 0
    linha = [1]
    for n in range(N):
        if n:
            nova = [1] * (n + 1)
            ant = linha
            for i in range(1, n):
                nova[i] = ant[i - 1] + ant[i]
            linha = nova
        vA = np.fromiter((v_of_int(c, p) for c in linha), dtype=np.int64,
                         count=n + 1)
        Vc = V[:n + 1]
        vB = V[n] - Vc - Vc[::-1]
        if not np.array_equal(vA, vB):
            disc += int((vA != vB).sum())
        T_A += int(vA.sum())
        T_B += int(vB.sum())
        checados += n + 1
    dt = time.perf_counter() - t0
    print("=" * 78)
    print("VERIFICACAO LITERAL EM LOCKSTEP - p=%d m=%d N=%d" % (p, m, N))
    print("=" * 78)
    print("coeficientes conferidos um a um : %d" % checados)
    print("divergencias A vs B             : %d" % disc)
    print("T pelo nivel A (fatoracao literal): %d" % T_A)
    print("T pelo nivel B (por coeficiente)  : %d" % T_B)
    print("T_A == T_B                       : %s" % (T_A == T_B))
    d = mu_de_T(T_A, N) - fechada(p, m)
    print("diferenca_exata (nivel A)        : %s" % d)
    print("segundos                         : %.1f" % dt)
    print("taxa do nivel A (coef/s)         : %.3e" % (checados / dt))
    print()
    return T_A, T_B, disc, checados, dt


# ==================================================================== PORTOES

def sieve(n):
    s = np.ones(n + 1, dtype=bool)
    s[:2] = False
    for i in range(2, int(n ** 0.5) + 1):
        if s[i]:
            s[i * i::i] = False
    return s


def portoes():
    """Ground truth. Qualquer falha aborta: nenhum resultado do programa vale."""
    print("=" * 78)
    print("PORTOES DE GROUND TRUTH (papel secao 3; instrucoes 8.3)")
    print("=" * 78)
    falhas = 0

    # -- portao 1: pi(x) contra tabela do papel secao 3
    s = sieve(10 ** 7)
    for x, esperado in ((10 ** 6, 78498), (10 ** 7, 664579)):
        obtido = int(s[:x + 1].sum())
        ok = obtido == esperado
        falhas += not ok
        print("portao 1  pi(1e%d) esperado=%d obtido=%d  %s"
              % (round(math.log10(x)), esperado, obtido, "OK" if ok else "FALHOU"))

    # -- portao 2: psi(x)/x contra tabela do papel secao 3
    x = 10 ** 6
    psi = 0.0
    for q in np.flatnonzero(s[:x + 1]):
        q = int(q)
        lg = math.log(q)
        pk = q
        while pk <= x:
            psi += lg
            if pk > x // q:
                break
            pk *= q
    razao = psi / x
    ok = abs(razao - 0.9996) < 5e-4
    falhas += not ok
    print("portao 2  psi(1e6)/1e6 esperado~0,9996 obtido=%.6f  %s"
          % (razao, "OK" if ok else "FALHOU"))

    # -- portao 3: v_b de inteiros conhecidos, por divisao sucessiva
    # C(10,5) = 252 = 2^2 * 3^2 * 7 ; C(4,2) = 6 = 2 * 3
    casos = [(6, 2, 1), (8, 2, 3), (C(4, 2), 2, 1), (C(10, 5), 2, 2),
             (C(10, 5), 3, 2), (C(10, 5), 7, 1), (81, 3, 4), (100, 10, 2),
             (64, 4, 3), (1, 5, 0), (C(1000, 500), 3, 4)]
    mau = 0
    for c, b, esperado in casos:
        obtido = v_of_int(c, b)
        if obtido != esperado:
            mau += 1
            print("portao 3  v_%d(%d) esperado=%d obtido=%d  FALHOU"
                  % (b, c, esperado, obtido))
    falhas += mau > 0
    print("portao 3  v_b por divisao sucessiva: %d/%d casos  %s"
          % (len(casos) - mau, len(casos), "OK" if mau == 0 else "FALHOU"))

    # -- portao 4: nivel A == nivel B, COEFICIENTE A COEFICIENTE
    disc = 0
    checados = 0
    for p, m in ((2, 5), (3, 4), (5, 3), (7, 3), (11, 2), (13, 2), (17, 2),
                 (19, 2), (23, 2)):
        _, _, _, linhas = nivel_A(p, m, coletar_linhas=True)
        for n, rowB in nivel_B_linhas(p, m):
            if not np.array_equal(linhas[n], rowB):
                disc += int((linhas[n] != rowB).sum())
            checados += len(rowB)
    ok = disc == 0
    falhas += not ok
    print("portao 4  nivel A == nivel B: %d coeficientes conferidos um a um, "
          "%d divergencias  %s" % (checados, disc, "OK" if ok else "FALHOU"))

    # -- portao 5: CSV do legado LEG-OUT-CSV-KUMMER-CUMULATIVE-VALUATION
    leg = [(2, 0, 0), (2, 1, 0), (2, 2, 1), (2, 3, 12), (2, 4, 92),
           (2, 5, 576), (2, 6, 3216), (2, 7, 16704), (2, 8, 82624),
           (2, 9, 394752), (3, 0, 0), (3, 1, 0), (3, 2, 9), (3, 3, 216),
           (3, 4, 3402), (3, 5, 44712), (3, 6, 532899), (5, 0, 0), (5, 1, 0),
           (5, 2, 100), (5, 3, 6000), (5, 4, 245000), (5, 5, 8550000)]
    mau = 0
    for p, m, esperado in leg:
        T, _, _ = nivel_B(p, m)
        if T != esperado:
            mau += 1
            print("portao 5  p=%d m=%d esperado=%d obtido=%d  FALHOU"
                  % (p, m, esperado, T))
    ok = mau == 0
    falhas += not ok
    print("portao 5  CSV legado kummer_cumulative_valuation: %d/%d linhas  %s"
          % (len(leg) - mau, len(leg), "OK" if ok else "FALHOU"))

    # -- portao 6: nivel C == nivel B (cruzamento de implementacao, nao de modelo)
    mau = 0
    for p, m in ((2, 6), (3, 4), (5, 3), (7, 3), (11, 3), (13, 3)):
        TB, _, _ = nivel_B(p, m)
        TC, _ = nivel_C(p, m)
        if TB != TC:
            mau += 1
            print("portao 6  p=%d m=%d B=%d C=%d  FALHOU" % (p, m, TB, TC))
    ok = mau == 0
    falhas += not ok
    print("portao 6  nivel C == nivel B em 6 pontos  %s  "
          "(cruzamento de IMPLEMENTACAO; C e colapso algebrico de B, "
          "nao rota independente)" % ("OK" if ok else "FALHOU"))

    # -- portao 7: os 11 pontos de RES-T-065 secao 5.3 (regressao, criterio 3)
    r65 = [(7, 1, 0), (7, 2, 441), (7, 3, 49392), (7, 4, 3846402),
           (11, 1, 0), (11, 2, 3025), (11, 3, 798600), (11, 4, 150070250),
           (13, 1, 0), (13, 2, 6084), (13, 3, 2214576)]
    mau = 0
    for p, m, esperado in r65:
        T, _, _ = nivel_B(p, m)
        if T != esperado:
            mau += 1
            print("portao 7  p=%d m=%d RES-T-065=%d obtido=%d  DIVERGE"
                  % (p, m, esperado, T))
    ok = mau == 0
    falhas += not ok
    print("portao 7  RES-T-065 secao 5.3: %d/%d pontos reproduzidos  %s"
          % (len(r65) - mau, len(r65), "OK" if ok else "FALHOU"))

    # -- portao 8: os 6 pontos de RC-T-065 3.4 (numeros sem artefato, limite 11.4)
    rc65 = [(17, 2, 18496), (17, 3, 11319552), (19, 2, 29241),
            (19, 3, 22223160), (23, 2, 64009), (23, 3, 70665936)]
    mau = 0
    for p, m, esperado in rc65:
        T, _, _ = nivel_B(p, m)
        if T != esperado:
            mau += 1
            print("portao 8  p=%d m=%d RC-T-065=%d obtido=%d  DIVERGE"
                  % (p, m, esperado, T))
    ok = mau == 0
    falhas += not ok
    print("portao 8  RC-T-065 secao 3.4: %d/%d pontos reproduzidos  %s"
          % (len(rc65) - mau, len(rc65), "OK" if ok else "FALHOU"))

    print("-" * 78)
    if falhas:
        print("PORTOES: %d FALHA(S). Nenhum resultado deste programa vale. "
              "Abortando." % falhas)
        sys.exit(2)
    print("PORTOES: 8/8 OK. Medicao liberada.")
    print()


# ================================================ controle positivo composto

def controle_positivo(pontos):
    """Base composta, v_b por fatoracao LITERAL (nivel A). Tem de falhar."""
    print("=" * 78)
    print("CONTROLE POSITIVO - base composta, v_b por fatoracao literal (nivel A)")
    print("Mecanismo: v_b nao e aditiva sobre produtos em base composta, logo a")
    print("forma fechada (derivada via Kummer, que exige primo) tem de falhar.")
    print("Nivel B nao pode rodar aqui: ele nem calcula v_b (ver OP-181).")
    print("=" * 78)
    print("%-5s %-3s %-6s %-14s %-26s %-9s %s"
          % ("base", "m", "N", "T_medido", "diferenca_exata", "rejeita?",
             "controle_positivo"))
    linhas = []
    for b, m in pontos:
        N = b ** m
        T, n_coef, dt, _ = nivel_A(b, m)
        d = mu_de_T(T, N) - fechada(b, m)
        rejeita = d != 0
        print("%-5d %-3d %-6d %-14d %-26s %-9s %s"
              % (b, m, N, T, str(d), "sim" if rejeita else "NAO", "sim"))
        sys.stdout.flush()
        linhas.append(dict(base=b, m=m, N=N, T=T, coeficientes=n_coef,
                           segundos=round(dt, 3), diferenca_exata=str(d),
                           rejeita="sim" if rejeita else "nao",
                           controle_positivo="sim", nivel="A (literal)"))
    n_rej = sum(1 for l in linhas if l["rejeita"] == "sim")
    print("-" * 78)
    print("PODER DO CONTROLE (OP-118): %d de %d linhas de base composta "
          "REJEITARAM a forma fechada." % (n_rej, len(linhas)))
    if n_rej == 0:
        print("PODER ZERO: o controle nao rejeita nada. ACHADO, nao resultado.")
    print()
    return linhas


# ============================================================ medicao principal

def medir(pontos, jobs, tetoA, limiar_par):
    print("=" * 78)
    print("MEDICAO - base prima")
    print("=" * 78)
    print("%-4s %-3s %-9s %-17s %-19s %-24s %-10s %-11s %s"
          % ("p", "m", "N", "coeficientes", "T_medido", "diferenca_exata",
             "seg", "coef/s", "nivel"))
    linhas = []
    for p, m in pontos:
        N = p ** m
        n_coef = N * (N + 1) // 2
        conferido_por_A = "nao"
        if N <= tetoA:
            T, n_coef2, dt, _ = nivel_A(p, m)
            nivel = "A (literal)"
            if n_coef2 != n_coef:
                raise AssertionError("contagem A p=%d m=%d" % (p, m))
            TB, _, _ = nivel_B(p, m)
            if TB != T:
                print("  !! A=%d e B=%d DIVERGEM em p=%d m=%d" % (T, TB, p, m))
            conferido_por_A = "sim"
        elif jobs > 1 and n_coef > limiar_par:
            T, n_coef2, dt, nf = nivel_B_par(p, m, jobs)
            nivel = "B (%d proc)" % nf
            if n_coef2 != n_coef:
                raise AssertionError("contagem B-par p=%d m=%d" % (p, m))
        else:
            T, n_coef2, dt = nivel_B(p, m)
            nivel = "B (1 proc)"
            if n_coef2 != n_coef:
                raise AssertionError("contagem B p=%d m=%d" % (p, m))
        d = mu_de_T(T, N) - fechada(p, m)
        taxa = n_coef / dt if dt > 0 else float("inf")
        print("%-4d %-3d %-9d %-17d %-19d %-24s %-10.2f %-11.3e %s"
              % (p, m, N, n_coef, T, str(d), dt, taxa, nivel))
        sys.stdout.flush()
        linhas.append(dict(p=p, m=m, N=N, coeficientes=n_coef, T_medido=T,
                           T_fechada=str(T_da_fechada(p, m)),
                           mu_medido=str(mu_de_T(T, N)),
                           mu_fechada=str(fechada(p, m)),
                           diferenca_exata=str(d),
                           bate="sim" if d == 0 else "NAO",
                           segundos=round(dt, 3),
                           coef_por_segundo="%.3e" % taxa,
                           nivel=nivel, conferido_por_nivel_A=conferido_por_A,
                           controle_positivo="nao"))
    print()
    return linhas


PRIMOS_PADRAO = [
    (7, 1), (7, 2), (7, 3), (7, 4),
    (11, 1), (11, 2), (11, 3), (11, 4),
    (13, 1), (13, 2), (13, 3), (13, 4),
    (17, 1), (17, 2), (17, 3),
    (19, 1), (19, 2), (19, 3),
    (23, 1), (23, 2), (23, 3),
]

COMPOSTOS_PADRAO = [(4, 2), (4, 3), (6, 2), (6, 3), (9, 2), (9, 3),
                    (10, 2), (10, 3), (12, 2), (15, 2), (8, 2), (25, 2)]

CAMPOS = ["p", "m", "N", "coeficientes", "T_medido", "T_fechada", "mu_medido",
          "mu_fechada", "diferenca_exata", "bate", "segundos",
          "coef_por_segundo", "nivel", "conferido_por_nivel_A",
          "controle_positivo"]


def parse_pontos(s):
    out = []
    for tok in s.split(","):
        tok = tok.strip()
        if not tok:
            continue
        a, b = tok.split(":")
        out.append((int(a), int(b)))
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--primos", default=None, help="lista p:m separada por virgula")
    ap.add_argument("--compostos", default=None)
    ap.add_argument("--jobs", type=int, default=1)
    ap.add_argument("--teto-a", type=int, default=2500,
                    help="N maximo em que o nivel A (fatoracao literal) roda")
    ap.add_argument("--limiar-par", type=float, default=5e8,
                    help="coeficientes acima dos quais o nivel B paraleliza")
    ap.add_argument("--sem-portoes", action="store_true")
    ap.add_argument("--verificar-a-vs-b", default=None,
                    help="p:m - lockstep literal vs por-coeficiente")
    ap.add_argument("--controle-b", default=None,
                    help="b:m - roda o nivel B em base composta")
    ap.add_argument("--csv", default=None)
    args = ap.parse_args()

    print("T-067 coluna aritmetica - Python %s, numpy %s, cpu_count=%d, jobs=%d"
          % (PY, np.__version__, CPU, args.jobs))
    print("teto do nivel A (fatoracao literal): N <= %d" % args.teto_a)
    print("limiar de paralelismo do nivel B: %.3g coeficientes" % args.limiar_par)
    print()

    if not args.sem_portoes:
        portoes()

    if args.controle_b:
        controle_B_composto(parse_pontos(args.controle_b))

    if args.verificar_a_vs_b:
        for p, m in parse_pontos(args.verificar_a_vs_b):
            verificar_A_vs_B(p, m)

    primos = parse_pontos(args.primos) if args.primos is not None else PRIMOS_PADRAO
    compostos = (parse_pontos(args.compostos) if args.compostos is not None
                 else COMPOSTOS_PADRAO)

    lin_p = medir(primos, args.jobs, args.teto_a, args.limiar_par) if primos else []
    lin_c = controle_positivo(compostos) if compostos else []

    nao_zero = [l for l in lin_p if l["bate"] != "sim"]
    print("=" * 78)
    print("RESUMO: %d pares primos medidos, %d com diferenca exata NAO NULA."
          % (len(lin_p), len(nao_zero)))
    for l in nao_zero:
        print("  DIVERGENTE p=%d m=%d T_medido=%d T_fechada=%s diferenca=%s"
              % (l["p"], l["m"], l["T_medido"], l["T_fechada"],
                 l["diferenca_exata"]))
    print("=" * 78)

    if args.csv:
        novo = not os.path.exists(args.csv)
        with open(args.csv, "a", newline="", encoding="utf-8") as fh:
            w = csv.DictWriter(fh, fieldnames=CAMPOS, extrasaction="ignore")
            if novo:
                w.writeheader()
            for l in lin_p:
                w.writerow(l)
            for l in lin_c:
                seg = l["segundos"]
                w.writerow(dict(
                    p=l["base"], m=l["m"], N=l["N"],
                    coeficientes=l["coeficientes"], T_medido=l["T"],
                    T_fechada=str(T_da_fechada(l["base"], l["m"])),
                    mu_medido=str(mu_de_T(l["T"], l["N"])),
                    mu_fechada=str(fechada(l["base"], l["m"])),
                    diferenca_exata=l["diferenca_exata"],
                    bate="nao" if l["rejeita"] == "sim" else "sim",
                    segundos=seg,
                    coef_por_segundo=("%.3e" % (l["coeficientes"] / seg)
                                      if seg else "inf"),
                    nivel=l["nivel"], conferido_por_nivel_A="sim",
                    controle_positivo="sim"))
        print("CSV: %s" % args.csv)


if __name__ == "__main__":
    main()
