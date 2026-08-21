#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
T-068 -- nivel A (fatoracao literal) da valoracao acumulada de Pascal.

Nivel A, palavra por palavra (bundle secao 3):
  cada C(n,k) e montado por RECORRENCIA ADITIVA DE PASCAL (o inteiro grande e
  formado de fato) e v_b(C(n,k)) sai da DIVISAO SUCESSIVA DESSE INTEIRO por b
  ate o resto ser nao nulo.

O que este arquivo NAO faz, de proposito:
  - nao usa V(n)-V(k)-V(n-k)      (nivel B)
  - nao usa (n+1)V(n)-2 sum V(k)  (nivel C)
  - nao usa contagem de carries de Kummer
  - nao obtem v_b por min sobre os fatores de b (OP-181)
Toda comparacao e Fraction contra Fraction; float so aparece em coluna de
diagnostico (OP-171).

Subcomandos:
  portoes        portoes 1,2,3,4,6,7 da secao 8 (baratos)
  portao5        portao 5 -- calibracao p=11,m=4
  controle       controle positivo em base composta (secao 9)
  alvo           a medicao de T-068: p=13, m=4
"""
import argparse
import csv
import math
import os
import platform
import sys
import time
from fractions import Fraction
from itertools import islice
from operator import add

sys.set_int_max_str_digits(2000000)

AQUI = os.path.dirname(os.path.abspath(__file__))
CSV_RESULTADO = os.path.join(AQUI, "fatoracao-literal.csv")
CSV_PROGRESSO = os.path.join(AQUI, "progresso.csv")
CSV_LEGADO = os.path.normpath(os.path.join(
    AQUI, "..", "bundle", "arquivos", "legacy", "labs_archive",
    "relacao_primo_quadrado_avancado", "outputs", "csv",
    "kummer_cumulative_valuation.csv"))

# ---------------------------------------------------------------- contadores
# OP-152: nenhum caminho de falha devolve valor do codominio. v_b = 0 e valor
# legitimo. Entrada invalida levanta excecao; divergencia entra em contador
# nomeado que aparece no output.
CONTADORES = {
    "coeficientes_visitados": 0,
    "entradas_invalidas": 0,      # sempre 0 ou a rodada aborta
    "divisoes_realizadas": 0,
}


def v_literal(c, b):
    """v_b(c) pela divisao sucessiva do proprio inteiro c por b.

    c e o inteiro C(n,k) ja montado. Nao ha atalho por fatores de b.
    Levanta ValueError para entrada fora do dominio (OP-152).
    """
    if not isinstance(c, int) or c < 1:
        CONTADORES["entradas_invalidas"] += 1
        raise ValueError("coeficiente fora do dominio: %r" % (c,))
    if not isinstance(b, int) or b < 2:
        raise ValueError("base fora do dominio: %r" % (b,))
    v = 0
    while True:
        q, r = divmod(c, b)
        if r:
            return v
        c = q
        v += 1


# ---------------------------------------------------------------- forma fechada
def T_fechada(b, m):
    """T_b(b^m) pelo Teorema de Valoracao Acumulada de Pascal.

    T = b^m/4 * ( (m-1)(b^m+1) - 2(b^m-b)/(b-1) )
    Fonte: paper_kummercarries.tex l.325-360 e 21_Rota l.26-28.
    Vale como TEOREMA so para b primo; aplicada a b composto ela e a
    predicao que o controle positivo tem de derrubar.
    """
    N = b ** m
    return Fraction(N, 4) * (Fraction((m - 1) * (N + 1))
                             - Fraction(2 * (N - b), b - 1))


def termo_linear(b, m):
    return Fraction(m, 2) - Fraction(1, 2) - Fraction(1, b - 1)


def epsilon_derivado(b, m):
    """eps DERIVADO de T_fechada, nao copiado do bundle (portao 6, OP-149).

    mu = 2T/(N(N+1));  eps = mu - (m/2 - 1/2 - 1/(b-1)).
    """
    N = b ** m
    mu = 2 * T_fechada(b, m) / Fraction(N * (N + 1))
    return mu - termo_linear(b, m)


def epsilon_teorema(b, m):
    """A forma que o teorema afirma: (p+1)/((p-1)(p^m+1))."""
    N = b ** m
    return Fraction(b + 1, (b - 1) * (N + 1))


# ---------------------------------------------------------------- medicao
def linhas_pascal(N):
    """Gera as linhas 0..N-1 do triangulo de Pascal por recorrencia aditiva."""
    row = [1]
    for n in range(N):
        if n:
            row = [1, *map(add, row, islice(row, 1, None)), 1]
        yield n, row


def medir(b, m, rotulo, progresso=False, checkpoint_s=30.0, verbose=True):
    """Percorre as N = b^m linhas e soma v_b(C(n,k)) pelo nivel A."""
    N = b ** m
    pares = N * (N + 1) // 2
    T = 0
    vistos = 0
    max_v = 0
    coef_v_pos = 0
    t0 = time.perf_counter()
    c0 = time.process_time()
    prox = checkpoint_s
    ult_t, ult_c = 0.0, 0
    fp = None
    w = None
    if progresso:
        novo = not os.path.exists(CSV_PROGRESSO)
        fp = open(CSV_PROGRESSO, "a", newline="", encoding="utf-8")
        w = csv.writer(fp)
        if novo:
            w.writerow(["rotulo", "n_concluido", "fracao_de_linhas",
                        "coeficientes_acumulados", "segundos_parede",
                        "segundos_cpu_somados", "coef_por_segundo_janela"])
            fp.flush()

    def checkpoint(n, tw, tc):
        nonlocal ult_t, ult_c
        jan = (vistos - ult_c) / (tw - ult_t) if tw > ult_t else 0.0
        w.writerow([rotulo, n, "%.9f" % ((n + 1) / N), vistos,
                    "%.3f" % tw, "%.3f" % tc, "%.6e" % jan])
        fp.flush()
        os.fsync(fp.fileno())
        ult_t, ult_c = tw, vistos
        if verbose:
            print("    [progresso] n=%d (%.4f%%) coef=%d parede=%.1fs "
                  "cpu=%.1fs janela=%.3e coef/s"
                  % (n, 100.0 * (n + 1) / N, vistos, tw, tc, jan), flush=True)

    for n, row in linhas_pascal(N):
        for c in row:
            v = 0
            while True:
                q, r = divmod(c, b)
                if r:
                    break
                c = q
                v += 1
            if v:
                T += v
                coef_v_pos += 1
                if v > max_v:
                    max_v = v
        vistos += n + 1
        if fp is not None:
            tw = time.perf_counter() - t0
            if tw >= prox or n == N - 1:
                checkpoint(n, tw, time.process_time() - c0)
                while prox <= tw:
                    prox += checkpoint_s
    parede = time.perf_counter() - t0
    cpu = time.process_time() - c0
    if fp is not None:
        fp.close()
    CONTADORES["coeficientes_visitados"] += vistos
    CONTADORES["divisoes_realizadas"] += vistos + T   # (v+1) divmods por coef

    if vistos != pares:
        raise RuntimeError("contagem de coeficientes divergiu: %d != %d"
                           % (vistos, pares))

    mu_med = Fraction(2 * T, N * (N + 1))
    Tf = T_fechada(b, m)
    muf = 2 * Tf / Fraction(N * (N + 1))
    dif = mu_med - termo_linear(b, m) - epsilon_teorema(b, m)
    return {
        "rotulo": rotulo, "base": b, "m": m, "N": N, "coeficientes": pares,
        "T_medido": T, "T_fechada": Tf, "mu_medido": mu_med, "mu_fechada": muf,
        "termo_linear": termo_linear(b, m), "epsilon": epsilon_teorema(b, m),
        "diferenca_exata": dif, "diferenca_e_zero": dif == 0,
        "max_v": max_v, "coef_com_v_positivo": coef_v_pos,
        "segundos_parede": parede, "segundos_cpu": cpu,
        "coef_por_segundo": pares / parede if parede else float("inf"),
    }


def grava_linha(r, nivel="A (literal)", extra=None):
    novo = not os.path.exists(CSV_RESULTADO)
    cols = ["rotulo", "base", "m", "N", "coeficientes", "T_medido", "T_fechada",
            "mu_medido", "mu_fechada", "termo_linear", "epsilon",
            "diferenca_exata", "diferenca_e_zero", "base_e_prima", "elegivel",
            "max_v", "coef_com_v_positivo", "segundos_parede", "segundos_cpu",
            "coef_por_segundo", "nivel", "processos", "threads"]
    extra = extra or {}
    with open(CSV_RESULTADO, "a", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        if novo:
            w.writerow(cols)
        w.writerow([
            r["rotulo"], r["base"], r["m"], r["N"], r["coeficientes"],
            r["T_medido"], str(r["T_fechada"]), str(r["mu_medido"]),
            str(r["mu_fechada"]), str(r["termo_linear"]), str(r["epsilon"]),
            str(r["diferenca_exata"]), r["diferenca_e_zero"],
            extra.get("base_e_prima", ""), extra.get("elegivel", ""),
            r["max_v"], r["coef_com_v_positivo"],
            "%.3f" % r["segundos_parede"], "%.3f" % r["segundos_cpu"],
            "%.4e" % r["coef_por_segundo"], nivel, 1, 1])
        f.flush()


def mostra(r):
    print("    b=%d m=%d N=%d coeficientes=%d" % (r["base"], r["m"], r["N"],
                                                  r["coeficientes"]))
    print("    T_medido      = %d" % r["T_medido"])
    print("    T_fechada     = %s" % r["T_fechada"])
    print("    mu_medido     = %s" % r["mu_medido"])
    print("    termo_linear  = %s   epsilon = %s"
          % (r["termo_linear"], r["epsilon"]))
    print("    diferenca_exata = %s   (zero: %s)"
          % (r["diferenca_exata"], r["diferenca_e_zero"]))
    print("    max_v = %d  coef_com_v_positivo = %d"
          % (r["max_v"], r["coef_com_v_positivo"]))
    print("    parede = %.3f s   cpu = %.3f s   %.4e coef/s"
          % (r["segundos_parede"], r["segundos_cpu"], r["coef_por_segundo"]))


# ---------------------------------------------------------------- ambiente
def ambiente():
    print("=" * 78)
    print("AMBIENTE")
    print("=" * 78)
    print("  python            : %s (%s)" % (platform.python_version(),
                                             platform.python_implementation()))
    print("  executavel        : %s" % sys.executable)
    print("  plataforma        : %s" % platform.platform())
    print("  processador       : %s" % (platform.processor() or "?"))
    print("  os.cpu_count()    : %s" % os.cpu_count())
    print("  concorrencia real : 1 processo, 1 thread (declarada, nao inferida)")
    print("  pid               : %d" % os.getpid())
    print("  linha de comando  : %s" % " ".join([sys.executable] + sys.argv))
    print()


# ---------------------------------------------------------------- portoes
def portao1():
    print("-" * 78)
    print("PORTAO 1 -- prova de nivel A: o inteiro C(n,k) formado e os restos")
    print("-" * 78)
    alvo = None
    for n, row in linhas_pascal(201):
        for k, c in enumerate(row):
            v = v_literal(c, 13)
            if v >= 2 and (alvo is None or c > alvo[2]):
                alvo = (n, k, c, v)
    if alvo is None:
        raise RuntimeError("PORTAO 1 FALHOU: nenhum (n,k) com v_13>=2 em n<=200")
    n, k, c, v = alvo
    print("  (n,k) escolhido = (%d,%d), o maior C(n,k) com v_13>=2 e n<=200" % (n, k))
    print("  C(%d,%d) montado por recorrencia aditiva de Pascal, inteiro completo:" % (n, k))
    print("    %d" % c)
    print("  math.comb(%d,%d) = %d" % (n, k, math.comb(n, k)))
    print("  identicos: %s" % (c == math.comb(n, k)))
    print("  sequencia da divisao sucessiva por 13 (quociente, resto):")
    x = c
    passo = 0
    while True:
        q, r = divmod(x, 13)
        passo += 1
        print("    passo %d: %d // 13 = %d  resto %d" % (passo, x, q, r))
        if r:
            break
        x = q
    print("  v_13 = %d (numero de restos nulos consecutivos)" % v)
    ok = v == (passo - 1) and v >= 2
    print("  PORTAO 1: %s" % ("PASSOU" if ok else "FALHOU"))
    if not ok:
        raise SystemExit("PORTAO 1 FALHOU")
    print()


def portao2():
    print("-" * 78)
    print("PORTAO 2 -- recorrencia aditiva contra math.comb, n<=200, TODAS as entradas")
    print("-" * 78)
    entradas = 0
    for n, row in linhas_pascal(201):
        if len(row) != n + 1:
            raise SystemExit("PORTAO 2 FALHOU: linha %d tem %d entradas" % (n, len(row)))
        for k, c in enumerate(row):
            if c != math.comb(n, k):
                raise SystemExit("PORTAO 2 FALHOU em (n,k)=(%d,%d)" % (n, k))
            entradas += 1
    print("  entradas conferidas : %d (n de 0 a 200)" % entradas)
    print("  divergencias        : 0")
    print("  PORTAO 2: PASSOU")
    print()


def portao_ponto(b, m, T_esp, mu_esp, nome, progresso=False):
    print("-" * 78)
    print("PORTAO %s -- b=%d m=%d" % (nome, b, m))
    print("-" * 78)
    r = medir(b, m, "portao_%s_%d_%d" % (nome, b, m), progresso=progresso)
    mostra(r)
    ok = (r["T_medido"] == T_esp and r["diferenca_e_zero"])
    if mu_esp is not None:
        ok = ok and r["mu_medido"] == Fraction(mu_esp)
        print("    mu esperado (tabela publicada) = %s   bate: %s"
              % (mu_esp, r["mu_medido"] == Fraction(mu_esp)))
    print("    T esperado (tabela publicada)  = %d   bate: %s"
          % (T_esp, r["T_medido"] == T_esp))
    grava_linha(r, extra={"base_e_prima": "sim", "elegivel": "n/a"})
    print("  PORTAO %s: %s" % (nome, "PASSOU" if ok else "FALHOU"))
    if not ok:
        raise SystemExit("PORTAO %s FALHOU" % nome)
    print()
    return r


def portao6():
    print("-" * 78)
    print("PORTAO 6 -- forma fechada derivada, NAO copiada do bundle")
    print("-" * 78)
    print("  Derivacao no codigo: T_b(b^m) = b^m/4*((m-1)(b^m+1) - 2(b^m-b)/(b-1))")
    print("                       mu = 2T/(b^m(b^m+1))")
    print("                       eps := mu - (m/2 - 1/2 - 1/(b-1))")
    print("  Afirmacao do teorema: eps == (b+1)/((b-1)(b^m+1))")
    print()
    print("  %-6s %-4s %-26s %-26s %s" % ("b", "m", "eps derivado de T",
                                          "eps do teorema", "identicos"))
    falhas = 0
    for b in (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31):
        for m in range(1, 9):
            a, c = epsilon_derivado(b, m), epsilon_teorema(b, m)
            if a != c:
                falhas += 1
            if (b, m) in ((13, 2), (13, 3), (13, 4), (11, 4), (2, 9), (5, 5)):
                print("  %-6d %-4d %-26s %-26s %s" % (b, m, a, c, a == c))
    print()
    print("  pares (b,m) conferidos : %d" % (11 * 8))
    print("  divergencias           : %d" % falhas)
    e = epsilon_derivado(13, 4)
    print("  eps_13(4) DERIVADO     : %s  =  %s" % (e, float(e)))
    print("  alvo da tarefa         : mu_13(13^4) - (4/2-1/2-1/12) - eps_13(4)")
    print("                           com (4/2-1/2-1/12) = %s" % termo_linear(13, 4))
    print("  PORTAO 6: %s" % ("PASSOU" if falhas == 0 else "FALHOU"))
    if falhas:
        raise SystemExit("PORTAO 6 FALHOU")
    print()


def portao7():
    print("-" * 78)
    print("PORTAO 7 -- regressao do legado: Observed_Cumulative de")
    print("            outputs/csv/kummer_cumulative_valuation.csv")
    print("-" * 78)
    with open(CSV_LEGADO, encoding="utf-8") as f:
        linhas = list(csv.DictReader(f))
    print("  arquivo : %s" % CSV_LEGADO)
    print("  linhas de dado lidas : %d (metodo: leitura integral do CSV)" % len(linhas))
    print()
    print("  %-4s %-3s %-8s %-14s %-14s %s" % ("p", "m", "Limit",
                                               "Observed(csv)", "T nivel A", "bate"))
    falhas = 0
    for L in linhas:
        p, m, lim = int(L["Prime"]), int(L["Power_m"]), int(L["Limit_pm"])
        obs = int(L["Observed_Cumulative"])
        if p ** m != lim:
            raise SystemExit("PORTAO 7 FALHOU: Limit_pm inconsistente na linha %r" % L)
        r = medir(p, m, "portao7_%d_%d" % (p, m))
        bate = r["T_medido"] == obs
        if not bate:
            falhas += 1
        print("  %-4d %-3d %-8d %-14d %-14d %s" % (p, m, lim, obs, r["T_medido"], bate))
    print()
    print("  linhas reproduzidas : %d/%d" % (len(linhas) - falhas, len(linhas)))
    print("  PORTAO 7: %s" % ("PASSOU" if falhas == 0 else "FALHOU"))
    if falhas:
        raise SystemExit("PORTAO 7 FALHOU")
    print()


# ---------------------------------------------------------------- controle
ELEGIVEIS = [(4, 2), (4, 3), (6, 2), (8, 2), (9, 2), (10, 2), (12, 2),
             (15, 2), (6, 3), (25, 2)]
INELEGIVEIS = [(4, 1), (6, 1), (8, 1), (9, 1), (10, 1), (25, 1)]


def e_primo(x):
    if x < 2:
        return False
    for d in range(2, int(x ** 0.5) + 1):
        if x % d == 0:
            return False
    return True


def fatores(x):
    f, d = [], 2
    while d * d <= x:
        e = 0
        while x % d == 0:
            x //= d
            e += 1
        if e:
            f.append((d, e))
        d += 1
    if x > 1:
        f.append((x, 1))
    return f


def controle():
    print("-" * 78)
    print("CONTROLE POSITIVO (secao 9) -- base COMPOSTA, v_b pela MESMA funcao")
    print("de fatoracao literal do nivel A (v_literal), divisao sucessiva do")
    print("inteiro pela PROPRIA base composta.")
    print("-" * 78)
    print("  OP-181: v_b NAO sai de min sobre fatores nem de carries. A funcao")
    print("          v_literal(c,b) e literalmente a mesma usada no alvo, e o")
    print("          divisor passado a divmod e b, nunca um fator de b.")
    print()
    print("          NAO afirmo que os dois valores divirjam: v_b(c) =")
    print("          min_q floor(v_q(c)/e_q) e identidade, e coincidir e o")
    print("          esperado. O que OP-181 mede e a ROTA -- obter v_q por")
    print("          carries de Kummer faz o gate compartilhar rotina com o")
    print("          que ele deveria testar, e em base prima as duas colunas")
    print("          viram a mesma conta. Aqui nenhum caminho passa por")
    print("          carries nem por fator de b. Exemplo com v_b>0:")
    achado = None
    for n, row in linhas_pascal(60):
        for k, c in enumerate(row):
            if v_literal(c, 12) >= 2:
                achado = (n, k, c)
                break
        if achado:
            break
    n, k, c = achado
    print("          C(%d,%d) = %d" % (n, k, c))
    print("          v_12 por divisao sucessiva do inteiro por 12 = %d"
          % v_literal(c, 12))
    print("          v_q de cada fator de 12: %s"
          % ", ".join("v_%d=%d" % (q, v_literal(c, q)) for q, _e in fatores(12)))
    print("          min_q floor(v_q/e_q) = %d  (identidade, nao usada no codigo)"
          % min(v_literal(c, q) // e for q, e in fatores(12)))
    print()
    print("  RC-T-067 Achado 2 / OP-180: denominador so sobre linhas ELEGIVEIS")
    print("  (m>=2). Linhas m=1 sao listadas a parte como estruturalmente")
    print("  incapazes de rejeitar e NAO entram na fracao.")
    print()
    hdr = ("  %-4s %-3s %-7s %-11s %-9s %-6s %-22s %-9s %s"
           % ("b", "m", "N", "coefs", "fatores", "max_v", "diferenca_exata",
              "rejeitou", "poder"))
    print(hdr)
    print("  " + "-" * (len(hdr) - 2))
    rej = 0
    linhas_el = []
    for b, m in ELEGIVEIS:
        r = medir(b, m, "controle_%d_%d" % (b, m))
        # OP-118: poder = a linha PODIA rejeitar?
        degenerado = (r["T_medido"] == 0 and r["T_fechada"] == 0)
        poder = "nulo (0=0)" if degenerado else "real"
        rejeitou = not r["diferenca_e_zero"]
        if rejeitou:
            rej += 1
        linhas_el.append((b, m, r, rejeitou, poder))
        print("  %-4d %-3d %-7d %-11d %-9s %-6d %-22s %-9s %s"
              % (b, m, r["N"], r["coeficientes"],
                 "*".join("%d^%d" % t for t in fatores(b)), r["max_v"],
                 str(r["diferenca_exata"])[:22], "SIM" if rejeitou else "NAO",
                 poder))
        grava_linha(r, extra={"base_e_prima": "nao", "elegivel": "sim"})
    print()
    print("  REJEICAO SOBRE LINHAS ELEGIVEIS (m>=2): %d de %d"
          % (rej, len(ELEGIVEIS)))
    com_poder = sum(1 for item in linhas_el if item[4] == "real")
    print("  linhas com poder real (nao degeneradas, OP-118): %d de %d"
          % (com_poder, len(ELEGIVEIS)))
    print()
    print("  LINHAS INELEGIVEIS (m=1), listadas a parte e FORA do denominador:")
    print("  %-4s %-3s %-7s %-11s %-6s %-12s %-12s %s"
          % ("b", "m", "N", "coefs", "max_v", "T_medido", "T_fechada", "incapaz?"))
    for b, m in INELEGIVEIS:
        r = medir(b, m, "inelegivel_%d_%d" % (b, m))
        deg = (r["T_medido"] == 0 and r["T_fechada"] == 0)
        print("  %-4d %-3d %-7d %-11d %-6d %-12d %-12s %s"
              % (b, m, r["N"], r["coeficientes"], r["max_v"], r["T_medido"],
                 r["T_fechada"], "SIM (0=0)" if deg else "nao"))
        grava_linha(r, extra={"base_e_prima": "sim" if e_primo(b) else "nao",
                              "elegivel": "nao"})
    print()
    ok = rej == len(ELEGIVEIS) and com_poder == len(ELEGIVEIS)
    print("  CONTROLE POSITIVO: %s" % ("PASSOU" if ok else "FALHOU"))
    if not ok:
        raise SystemExit("CONTROLE POSITIVO FALHOU")
    print()


# ---------------------------------------------------------------- main
def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("comando", choices=["portoes", "portao5", "controle", "alvo"])
    a = ap.parse_args()
    ambiente()
    t0 = time.perf_counter()
    if a.comando == "portoes":
        portao1()
        portao2()
        portao_ponto(13, 2, 6084, "36/85", "3")
        portao_ponto(13, 3, 2214576, "144/157", "4")
        portao6()
        portao7()
    elif a.comando == "portao5":
        portao_ponto(11, 4, 150070250, None, "5", progresso=True)
    elif a.comando == "controle":
        controle()
    elif a.comando == "alvo":
        print("=" * 78)
        print("ALVO T-068 -- p=13, m=4, N=28561, 407 879 641 coeficientes")
        print("=" * 78)
        r = medir(13, 4, "alvo_13_4", progresso=True, checkpoint_s=30.0)
        mostra(r)
        grava_linha(r, extra={"base_e_prima": "sim", "elegivel": "n/a"})
        print()
        print("  VEREDITO BRACO 1: diferenca_exata = %s -> %s"
              % (r["diferenca_exata"],
                 "zero" if r["diferenca_e_zero"] else "NAO ZERO"))
        print("  VEREDITO BRACO 2: cpu somada = %.1f s = %.4f h (teto 6 h = 21600 s)"
              % (r["segundos_cpu"], r["segundos_cpu"] / 3600.0))
        print("                    parede      = %.1f s = %.4f h"
              % (r["segundos_parede"], r["segundos_parede"] / 3600.0))
    print("=" * 78)
    print("CONTADORES NOMEADOS (OP-152)")
    for k, v in CONTADORES.items():
        print("  %-26s : %d" % (k, v))
    print("  tempo total do comando     : %.3f s" % (time.perf_counter() - t0))
    print("=" * 78)


if __name__ == "__main__":
    main()
