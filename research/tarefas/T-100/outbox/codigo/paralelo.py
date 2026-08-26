#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
T-100 -- medicao do ganho real do paralelismo POR LINHA no nivel A.

A alavanca medida e exatamente a que o bundle de T-068 secao 4.1 nomeia:
o nivel A e sequencial em n (a linha n sai da linha n-1 por soma), mas a
EXTRACAO DE v_p das n+1 entradas de uma linha JA MONTADA nao e -- e essa
extracao que se distribui entre W processos.

Nivel A preservado palavra por palavra (bundle de T-068 secao 3):
  cada C(n,k) e montado por RECORRENCIA ADITIVA DE PASCAL (o inteiro grande
  e formado de fato) e v_p(C(n,k)) sai da DIVISAO SUCESSIVA DESSE INTEIRO
  por p ate o resto ser nao nulo.

Nada aqui usa V(n)-V(k)-V(n-k), nem (n+1)V(n)-2 sum V(k), nem carries de
Kummer, nem min sobre fatores de b. A rotina de extracao e byte a byte a
mesma nos tres modos (funcao `extrai`), para que a comparacao de tempo seja
da DISTRIBUICAO e nao de duas aritmeticas diferentes.

Modos de paralelismo (dois, porque a alavanca admite duas realizacoes e
medir so a pior seria benchmark injusto -- papel secao 5):

  ipc         o processo mestre monta a linha (unico caminho sequencial) e
              ENVIA as entradas aos W trabalhadores. Fiel a letra de 4.1:
              um so montador, W extratores. Paga serializacao de inteiro
              grande em cada entrada.

  redundante  cada trabalhador monta a MESMA linha por recorrencia aditiva
              (custo de montagem duplicado W vezes) e extrai apenas a sua
              fatia k = w, w+W, w+2W, ... Zero IPC por entrada. E a forma
              mais forte da alavanca: se ela nao alcanca 2x aqui, nao
              alcanca em lugar nenhum sob este nivel A.

  serial      W=1, mesmo laco, sem processo filho. E o denominador medido
              nesta maquina, ao lado do denominador pre-registrado de
              T-068 (362,057 s).

A fatia e ESTRIDADA (k mod W), nao contigua em blocos: as entradas do meio
da linha sao as maiores e um corte em blocos daria desbalanceamento de
carga que nada tem a ver com a alavanca.

Subcomandos:
  portoes                 ground truth ANTES de qualquer medicao (papel s.3)
  bench --p --m --modo --workers --repeticoes
"""
import argparse
import csv
import json
import math
import os
import platform
import statistics
import sys
import time
from fractions import Fraction
from itertools import islice
from multiprocessing import Pool, cpu_count
from operator import add

sys.set_int_max_str_digits(2000000)

AQUI = os.path.dirname(os.path.abspath(__file__))
TABELAS = os.path.normpath(os.path.join(AQUI, "..", "tabelas"))

# ------------------------------------------------------------------ contadores
# OP-152: nenhum caminho de falha devolve valor do codominio. v_p = 0 e valor
# legitimo. Entrada invalida levanta excecao; divergencia entra em contador
# nomeado que aparece no output.
CONTADORES = {
    "coeficientes_visitados": 0,
    "entradas_invalidas": 0,
    "divisoes_realizadas": 0,
    "linhas_montadas": 0,
    "fatias_despachadas": 0,
    "bytes_serializados_estimados": 0,
}


# ------------------------------------------------------------------ nucleo
def linhas_pascal(N):
    """Linhas 0..N-1 do triangulo de Pascal por RECORRENCIA ADITIVA."""
    row = [1]
    for n in range(N):
        if n:
            row = [1, *map(add, row, islice(row, 1, None)), 1]
        yield n, row


def extrai(entradas, b):
    """Soma de v_b sobre `entradas`, por divisao sucessiva do proprio inteiro.

    UNICA rotina de extracao do arquivo. Devolve (T_parcial, vistos, max_v,
    coef_com_v_positivo). Entrada fora do dominio levanta ValueError -- nunca
    devolve sentinela dentro do codominio (OP-152).
    """
    T = 0
    vistos = 0
    max_v = 0
    positivos = 0
    for c in entradas:
        if not isinstance(c, int) or c < 1:
            raise ValueError("coeficiente fora do dominio: %r" % (c,))
        vistos += 1
        v = 0
        while True:
            q, r = divmod(c, b)
            if r:
                break
            c = q
            v += 1
        if v:
            T += v
            positivos += 1
            if v > max_v:
                max_v = v
    return T, vistos, max_v, positivos


def _combina(acc, parcial):
    return (acc[0] + parcial[0], acc[1] + parcial[1],
            max(acc[2], parcial[2]), acc[3] + parcial[3])


# ------------------------------------------------------------------ forma fechada
def T_fechada(b, m):
    """T_b(b^m) = b^m/4 * ((m-1)(b^m+1) - 2(b^m-b)/(b-1))."""
    N = b ** m
    return Fraction(N, 4) * (Fraction((m - 1) * (N + 1))
                             - Fraction(2 * (N - b), b - 1))


def termo_linear(b, m):
    return Fraction(m, 2) - Fraction(1, 2) - Fraction(1, b - 1)


def epsilon_teorema(b, m):
    N = b ** m
    return Fraction(b + 1, (b - 1) * (N + 1))


# ------------------------------------------------------------------ modo serial
def roda_serial(b, m):
    N = b ** m
    t0 = time.perf_counter()
    c0 = time.process_time()
    acc = (0, 0, 0, 0)
    linhas = 0
    for _n, row in linhas_pascal(N):
        linhas += 1
        acc = _combina(acc, extrai(row, b))
    parede = time.perf_counter() - t0
    cpu = time.process_time() - c0
    CONTADORES["linhas_montadas"] += linhas
    return acc, parede, cpu, cpu


# ------------------------------------------------------------------ modo ipc
def _tarefa_ipc(args):
    entradas, b = args
    return extrai(entradas, b)


def roda_ipc(b, m, W, lote_entradas=250_000):
    """Mestre monta a linha; W trabalhadores extraem as entradas enviadas.

    As linhas sao acumuladas ate `lote_entradas` entradas para amortizar a
    chamada de despacho -- sem isso o custo medido seria o de 14 641 chamadas
    de pool, e nao o da alavanca. O custo de SERIALIZAR os inteiros grandes
    permanece integral: e ele que a leitura literal de 4.1 paga.
    """
    N = b ** m
    t0 = time.perf_counter()
    c0 = time.process_time()
    acc = (0, 0, 0, 0)
    linhas = 0
    despachos = 0
    bytes_est = 0
    with Pool(processes=W) as pool:
        buffer = []
        def despacha(buf):
            nonlocal acc, despachos, bytes_est
            if not buf:
                return
            fatias = [buf[w::W] for w in range(W)]
            fatias = [f for f in fatias if f]
            for r in pool.map(_tarefa_ipc, [(f, b) for f in fatias]):
                acc = _combina(acc, r)
            despachos += len(fatias)
            bytes_est += sum(c.bit_length() for c in buf) // 8

        for _n, row in linhas_pascal(N):
            linhas += 1
            buffer.extend(row)
            if len(buffer) >= lote_entradas:
                despacha(buffer)
                buffer = []
        despacha(buffer)
    parede = time.perf_counter() - t0
    cpu_mestre = time.process_time() - c0
    CONTADORES["linhas_montadas"] += linhas
    CONTADORES["fatias_despachadas"] += despachos
    CONTADORES["bytes_serializados_estimados"] += bytes_est
    return acc, parede, cpu_mestre, None


# ------------------------------------------------------------------ modo redundante
def _tarefa_redundante(args):
    b, m, w, W = args
    N = b ** m
    c0 = time.process_time()
    acc = (0, 0, 0, 0)
    for n, row in linhas_pascal(N):
        if w <= n:
            acc = _combina(acc, extrai(islice(row, w, None, W), b))
    return acc, time.process_time() - c0


def roda_redundante(b, m, W):
    """Cada trabalhador monta a linha inteira e extrai so a fatia k = w (mod W)."""
    t0 = time.perf_counter()
    c0 = time.process_time()
    with Pool(processes=W) as pool:
        partes = pool.map(_tarefa_redundante, [(b, m, w, W) for w in range(W)])
    parede = time.perf_counter() - t0
    acc = (0, 0, 0, 0)
    cpu_somada = 0.0
    for parcial, cpu_w in partes:
        acc = _combina(acc, parcial)
        cpu_somada += cpu_w
    CONTADORES["linhas_montadas"] += (b ** m) * W
    return acc, parede, time.process_time() - c0, cpu_somada


# ------------------------------------------------------------------ despacho
def roda(b, m, modo, W):
    if modo == "serial":
        return roda_serial(b, m)
    if modo == "ipc":
        return roda_ipc(b, m, W)
    if modo == "redundante":
        return roda_redundante(b, m, W)
    raise ValueError("modo desconhecido: %r" % (modo,))


def medicao(b, m, modo, W, rotulo):
    N = b ** m
    pares = N * (N + 1) // 2
    acc, parede, cpu_mestre, cpu_somada = roda(b, m, modo, W)
    T, vistos, max_v, positivos = acc
    CONTADORES["coeficientes_visitados"] += vistos
    CONTADORES["divisoes_realizadas"] += vistos + T
    if vistos != pares:
        raise RuntimeError("contagem de coeficientes divergiu: %d != %d"
                           % (vistos, pares))
    mu = Fraction(2 * T, N * (N + 1))
    dif = mu - termo_linear(b, m) - epsilon_teorema(b, m)
    return {
        "rotulo": rotulo, "base": b, "m": m, "N": N, "coeficientes": pares,
        "modo": modo, "processos": W,
        "T_medido": T, "T_fechada": T_fechada(b, m),
        "mu_medido": mu, "diferenca_exata": dif, "diferenca_e_zero": dif == 0,
        "max_v": max_v, "coef_com_v_positivo": positivos,
        "segundos_parede": parede,
        "segundos_cpu_mestre": cpu_mestre,
        "segundos_cpu_somada": cpu_somada,
        "coef_por_segundo": pares / parede if parede else float("inf"),
    }


# ------------------------------------------------------------------ portoes
def portoes():
    """Ground truth ANTES de produzir qualquer numero (papel secao 3).

    Nao ha tabela de pi(x)/psi(x) neste objeto: o valor tabelado do nivel A
    e T_p(p^m). Confiro (a) a recorrencia aditiva contra math.comb em TODA
    entrada com n<=200, (b) T_13(13^2) = 6 084 e T_13(13^3) = 2 214 576, que
    sao os portoes 3 e 4 publicados de T-068, pelos TRES modos, e (c) que os
    tres modos devolvem T identico entre si.
    """
    print("-" * 78)
    print("PORTAO 1 -- recorrencia aditiva contra math.comb, TODAS as entradas n<=200")
    print("-" * 78)
    entradas = 0
    for n, row in linhas_pascal(201):
        if len(row) != n + 1:
            raise SystemExit("PORTAO 1 FALHOU: linha %d tem %d entradas" % (n, len(row)))
        for k, c in enumerate(row):
            if c != math.comb(n, k):
                raise SystemExit("PORTAO 1 FALHOU em (n,k)=(%d,%d)" % (n, k))
            entradas += 1
    print("  entradas conferidas : %d" % entradas)
    print("  divergencias        : 0")
    print("  PORTAO 1: PASSOU")
    print()

    print("-" * 78)
    print("PORTAO 2 -- prova de que a extracao e literal: o inteiro e os restos")
    print("-" * 78)
    alvo = None
    for n, row in linhas_pascal(201):
        for k, c in enumerate(row):
            v, _, _, _ = extrai([c], 13)
            if v >= 2 and (alvo is None or c > alvo[2]):
                alvo = (n, k, c, v)
    n, k, c, v = alvo
    print("  (n,k) = (%d,%d), maior C(n,k) com v_13>=2 e n<=200" % (n, k))
    print("  C(%d,%d) montado por recorrencia aditiva, inteiro completo:" % (n, k))
    print("    %d" % c)
    print("  math.comb(%d,%d) identico: %s" % (n, k, c == math.comb(n, k)))
    x = c
    passo = 0
    while True:
        q, r = divmod(x, 13)
        passo += 1
        print("    passo %d: %d // 13 = %d  resto %d" % (passo, x, q, r))
        if r:
            break
        x = q
    print("  v_13 = %d (restos nulos consecutivos); passos = %d" % (v, passo))
    if v != passo - 1 or v < 2:
        raise SystemExit("PORTAO 2 FALHOU")
    print("  PORTAO 2: PASSOU")
    print()

    print("-" * 78)
    print("PORTAO 3 -- T tabelado de T-068 pelos TRES modos")
    print("-" * 78)
    esperado = {(13, 2): 6084, (13, 3): 2214576}
    print("  %-8s %-14s %-4s %-14s %-14s %-9s %s"
          % ("p,m", "modo", "W", "T obtido", "T esperado", "bate", "parede(s)"))
    vistas = {}
    falhas = 0
    for (b, m), T_esp in esperado.items():
        for modo, W in (("serial", 1), ("ipc", 4), ("redundante", 4)):
            r = medicao(b, m, modo, W, "portao_%d_%d_%s" % (b, m, modo))
            bate = r["T_medido"] == T_esp and r["diferenca_e_zero"]
            if not bate:
                falhas += 1
            vistas.setdefault((b, m), set()).add(r["T_medido"])
            print("  %-8s %-14s %-4d %-14d %-14d %-9s %.3f"
                  % ("%d,%d" % (b, m), modo, W, r["T_medido"], T_esp,
                     "sim" if bate else "NAO", r["segundos_parede"]))
    print()
    for chave, valores in vistas.items():
        print("  p=%d m=%d : %d valor(es) distinto(s) entre os 3 modos -> %s"
              % (chave[0], chave[1], len(valores), sorted(valores)))
        if len(valores) != 1:
            falhas += 1
    print("  PORTAO 3: %s" % ("PASSOU" if falhas == 0 else "FALHOU"))
    if falhas:
        raise SystemExit("PORTAO 3 FALHOU")
    print()
    print("  Nenhum resultado deste arquivo vale se qualquer portao acima falhar.")
    print()


# ------------------------------------------------------------------ ambiente
def ambiente(argv):
    print("=" * 78)
    print("AMBIENTE")
    print("=" * 78)
    print("  python            : %s (%s)" % (platform.python_version(),
                                             platform.python_implementation()))
    print("  executavel        : %s" % sys.executable)
    print("  plataforma        : %s" % platform.platform())
    print("  processador       : %s" % (platform.processor() or "?"))
    print("  os.cpu_count()    : %s" % os.cpu_count())
    print("  multiprocessing   : start method = %s" % __import__("multiprocessing").get_start_method())
    print("  flags             : sem -O; sys.flags.optimize=%d" % sys.flags.optimize)
    print("  pid               : %d" % os.getpid())
    print("  linha de comando  : %s" % " ".join([sys.executable] + argv))
    print("  hora (UTC)        : %s" % time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()))
    print()


CSV_COLS = ["rotulo", "base", "m", "N", "coeficientes", "modo", "processos",
            "repeticao", "T_medido", "diferenca_exata", "diferenca_e_zero",
            "max_v", "coef_com_v_positivo", "segundos_parede",
            "segundos_cpu_mestre", "segundos_cpu_somada", "coef_por_segundo"]


def grava(r, rep, caminho):
    novo = not os.path.exists(caminho)
    os.makedirs(os.path.dirname(caminho), exist_ok=True)
    with open(caminho, "a", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        if novo:
            w.writerow(CSV_COLS)
        w.writerow([r["rotulo"], r["base"], r["m"], r["N"], r["coeficientes"],
                    r["modo"], r["processos"], rep, r["T_medido"],
                    str(r["diferenca_exata"]), r["diferenca_e_zero"],
                    r["max_v"], r["coef_com_v_positivo"],
                    "%.3f" % r["segundos_parede"],
                    "%.3f" % r["segundos_cpu_mestre"],
                    "" if r["segundos_cpu_somada"] is None
                    else "%.3f" % r["segundos_cpu_somada"],
                    "%.4e" % r["coef_por_segundo"]])
        f.flush()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("comando", choices=["portoes", "bench"])
    ap.add_argument("--p", type=int, default=11)
    ap.add_argument("--m", type=int, default=4)
    ap.add_argument("--modo", default="serial",
                    choices=["serial", "ipc", "redundante"])
    ap.add_argument("--workers", type=int, default=1)
    ap.add_argument("--repeticoes", type=int, default=1)
    ap.add_argument("--csv", default=os.path.join(TABELAS, "medicoes.csv"))
    ap.add_argument("--rotulo", default=None)
    a = ap.parse_args()
    ambiente(sys.argv)
    t0 = time.perf_counter()

    if a.comando == "portoes":
        portoes()
    else:
        rotulo = a.rotulo or ("%s_w%d_%d_%d" % (a.modo, a.workers, a.p, a.m))
        print("=" * 78)
        print("BENCH  p=%d m=%d N=%d  modo=%s  processos=%d  repeticoes=%d"
              % (a.p, a.m, a.p ** a.m, a.modo, a.workers, a.repeticoes))
        print("=" * 78)
        paredes = []
        Ts = set()
        for rep in range(1, a.repeticoes + 1):
            r = medicao(a.p, a.m, a.modo, a.workers, rotulo)
            paredes.append(r["segundos_parede"])
            Ts.add(r["T_medido"])
            grava(r, rep, a.csv)
            print("  rep %d/%d  T = %d  diferenca_exata = %s  parede = %.3f s"
                  "  cpu_mestre = %.3f s  cpu_somada = %s  %.4e coef/s"
                  % (rep, a.repeticoes, r["T_medido"], r["diferenca_exata"],
                     r["segundos_parede"], r["segundos_cpu_mestre"],
                     "n/d" if r["segundos_cpu_somada"] is None
                     else "%.3f s" % r["segundos_cpu_somada"],
                     r["coef_por_segundo"]), flush=True)
        print()
        print("  T distintos entre as repeticoes : %d -> %s" % (len(Ts), sorted(Ts)))
        print("  parede min / mediana / max      : %.3f / %.3f / %.3f s"
              % (min(paredes), statistics.median(paredes), max(paredes)))
        if len(paredes) > 1:
            print("  parede media +/- desvio         : %.3f +/- %.3f s"
                  % (statistics.mean(paredes), statistics.stdev(paredes)))
        print("  max/min de parede               : %.3fx"
              % (max(paredes) / min(paredes)))
        print("  linha registrada em             : %s" % a.csv)
        print(json.dumps({"modo": a.modo, "processos": a.workers,
                          "p": a.p, "m": a.m,
                          "T": sorted(Ts), "paredes": paredes}, indent=2))

    print("=" * 78)
    print("CONTADORES NOMEADOS (OP-152)")
    for k, v in CONTADORES.items():
        print("  %-32s : %d" % (k, v))
    print("  tempo total do comando           : %.3f s" % (time.perf_counter() - t0))
    print("=" * 78)


if __name__ == "__main__":
    main()
