#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Banda de erro Monte Carlo das medias dos quatro nulos de T-148.

Motivo: a sexta entrega publicou "4 das 9 comparacoes fora de 0,01" e, treze
linhas abaixo, "o nulo da regra e o nulo do pipeline sao o mesmo nulo". As duas
nao podem ser verdadeiras juntas enquanto o limite 0,01 for um numero nu, sem
banda: N4 roda R = 3.000 e N1 roda R = 200.000, e a incerteza da media de N4
e maior que o proprio limite. Este script mede essa incerteza a partir SO do
que a saida bruta ja publica (media, p50, p95, p99, max, R) — nao reexecuta
nulo nenhum e nao inventa distribuicao.

Duas cotas, porque nenhuma sozinha decide:

  TETO   Bhatia-Davis:  Var <= (M - mu) * (mu - m),  com m = 0 (contagem).
         Sigma maximo possivel => banda maxima => o teste mais dificil de
         passar para DECLARAR divergencia. Quem sobrevive aqui diverge mesmo.

  PISO   E[X^2] = E[X] + E[X(X-1)], com E[X(X-1)] limitado por baixo pelas
         caudas que os percentis garantem: p95 = v  =>  P(X >= v) > 0,05;
         p99 = w  =>  P(X >= w) > 0,01. Camadas sem dupla contagem:
         E[X(X-1)] >= 0,04*g(p95) + 0,01*g(p99),  g(x) = x(x-1).
         Sigma minimo plausivel => banda minima => o teste mais dificil de
         passar para DECLARAR igualdade. Quem some aqui e ruido mesmo.

GROUND TRUTH (regra 3 do papel: o programa se confere antes de produzir).
Tres conferencias fechadas, impressas no output; qualquer uma falhando
invalida todo o resto.

Uso:  python banda-mc-das-medias.py
Le:   ../tabelas/nulo-do-placar.txt, ../tabelas/nulo-do-pipeline.txt
"""

import math
import os
import re
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
TABELAS = os.path.join(AQUI, "..", "tabelas")

LIMITE_PUBLICADO = 0.01  # o numero nu que a sexta entrega usou como criterio


def ler(nome):
    with open(os.path.join(TABELAS, nome), "r", encoding="utf-8") as fh:
        return fh.read().splitlines()


def extrair_nulos(linhas, origem):
    """Devolve a lista de nulos lidos de uma tabela bruta.

    Le apenas a PRIMEIRA linha de cada divisor dentro de cada bloco NULO; a
    segunda linha de /2 repete a mesma distribuicao com outro observado.
    """
    nulos = []
    atual = None
    for i, linha in enumerate(linhas, start=1):
        cab = re.match(r"\s*NULO (N\d)\b.*?\(R = (\d+)[^)]*\)", linha)
        if cab:
            atual = {
                "nome": cab.group(1),
                "R": int(cab.group(2)),
                "origem": origem,
                "divisores": {},
                "linhas": {},
            }
            nulos.append(atual)
            continue
        if atual is None:
            continue
        m = re.match(
            r"\s*(/\d)\s*\|\s*([\d.]+)\s*\|\s*(\d+)\s*\|\s*(\d+)\s*\|\s*(\d+)\s*\|\s*(\d+)\s*\|",
            linha,
        )
        if m:
            d = m.group(1)
            if d in atual["divisores"]:
                continue
            atual["divisores"][d] = (
                float(m.group(2)),
                int(m.group(3)),
                int(m.group(4)),
                int(m.group(5)),
                int(m.group(6)),
            )
            atual["linhas"][d] = i
    return nulos


def g(x):
    return x * (x - 1)


def var_teto(mu, maximo):
    """Bhatia-Davis com suporte [0, max]."""
    return (maximo - mu) * mu


def var_piso(mu, p95, p99):
    """Piso por caudas garantidas pelos percentis."""
    e_g = 0.04 * g(p95) + 0.01 * g(p99)
    return max(0.0, mu + e_g - mu * mu)


def se(var, R):
    return math.sqrt(var / R)


def ground_truth():
    """Tres conferencias fechadas. Devolve (ok, linhas de relato)."""
    rel = []
    ok = True

    # 1. Bhatia-Davis em caso fechado: Bernoulli(p) tem Var = p(1-p) e atinge a
    #    igualdade da cota com suporte [0,1]. O teto tem de dar exatamente isso.
    p = 0.3
    esperado, obtido = p * (1 - p), var_teto(p, 1)
    bate = abs(obtido - esperado) < 1e-12
    ok = ok and bate
    rel.append(
        "  [%s] Bhatia-Davis em Bernoulli(0,3), suporte [0,1]: esperado %.6f, obtido %.6f"
        % ("OK" if bate else "FALHOU", esperado, obtido)
    )

    # 2. Identidade E[X^2] = E[X] + E[X(X-1)] numa distribuicao explicita.
    pmf = {0: 0.5, 1: 0.3, 2: 0.15, 3: 0.05}
    mu = sum(x * q for x, q in pmf.items())
    ex2 = sum(x * x * q for x, q in pmf.items())
    exx1 = sum(g(x) * q for x, q in pmf.items())
    bate = abs(ex2 - (mu + exx1)) < 1e-12
    ok = ok and bate
    rel.append(
        "  [%s] E[X^2] = E[X] + E[X(X-1)]: %.6f = %.6f + %.6f"
        % ("OK" if bate else "FALHOU", ex2, mu, exx1)
    )

    # 3. Ordenacao das cotas na mesma distribuicao: piso <= Var real <= teto.
    #    Nela p95 = 2 e p99 = 3 (P(X<=2) = 0,95; P(X<=3) = 1,00).
    var_real = ex2 - mu * mu
    piso, teto = var_piso(mu, 2, 3), var_teto(mu, 3)
    bate = piso <= var_real <= teto
    ok = ok and bate
    rel.append(
        "  [%s] piso %.6f <= Var real %.6f <= teto %.6f"
        % ("OK" if bate else "FALHOU", piso, var_real, teto)
    )
    return ok, rel


def main():
    print("BANDA DE ERRO MONTE CARLO DAS MEDIAS DOS QUATRO NULOS (T-148)")
    print("fonte: outbox/tabelas/nulo-do-placar.txt e nulo-do-pipeline.txt")
    print("nao reexecuta nulo; le media, p50, p95, p99, max e R ja publicados")
    print("")
    print("GROUND TRUTH (o programa se confere antes de produzir)")
    ok, rel = ground_truth()
    for linha in rel:
        print(linha)
    if not ok:
        print("")
        print("GROUND TRUTH FALHOU — nenhum resultado abaixo vale. Abortado.")
        return 1
    print("  3 de 3 conferem.")
    print("")

    nulos = extrair_nulos(ler("nulo-do-placar.txt"), "nulo-do-placar.txt")
    nulos = nulos + extrair_nulos(ler("nulo-do-pipeline.txt"), "nulo-do-pipeline.txt")
    porNome = {}
    for n in nulos:
        porNome[n["nome"]] = n
    if sorted(porNome) != ["N1", "N2", "N3", "N4"]:
        print("ABORTADO: esperava N1..N4, li %s" % sorted(porNome))
        return 1

    print("SIGMA E ERRO PADRAO DA MEDIA, POR NULO E DIVISOR")
    print("  R = sorteios; SE = sigma/sqrt(R); piso e teto sao cotas, nao estimativas")
    print("")
    print(
        "  nulo | div |      R |    mu | p95 | p99 | max | sigma piso | sigma teto |  SE piso |  SE teto"
    )
    for nome in ["N1", "N2", "N3", "N4"]:
        n = porNome[nome]
        for d in ["/2", "/3", "/4"]:
            mu, _p50, p95, p99, mx = n["divisores"][d]
            vp, vt = var_piso(mu, p95, p99), var_teto(mu, mx)
            print(
                "  %4s | %3s | %6d | %5.3f | %3d | %3d | %3d | %10.4f | %10.4f | %8.5f | %8.5f"
                % (
                    nome, d, n["R"], mu, p95, p99, mx,
                    math.sqrt(vp), math.sqrt(vt), se(vp, n["R"]), se(vt, n["R"]),
                )
            )
    print("")

    print("AS NOVE COMPARACOES CONTRA N1, EM UNIDADES DE ERRO PADRAO")
    print("  |dif| = |mu_X - mu_N1|; SE_dif = sqrt(SE_X^2 + SE_N1^2)")
    print("  z_teto usa o sigma MAXIMO -> banda maxima -> sobreviver aqui = divergir mesmo")
    print("  z_piso usa o sigma MINIMO -> banda minima -> sumir aqui    = ser ruido mesmo")
    print("")
    print(
        "  nulo | div |   mu   | mu_N1 |  |dif| | > 0,010? | SE_dif piso | SE_dif teto | z_piso | z_teto"
    )
    fora_do_limite_nu = []
    reais_sob_teto = []
    ruido_sob_piso = []
    n1 = porNome["N1"]
    for nome in ["N2", "N3", "N4"]:
        n = porNome[nome]
        for d in ["/2", "/3", "/4"]:
            mu, _p50, p95, p99, mx = n["divisores"][d]
            mu1, _p501, p951, p991, mx1 = n1["divisores"][d]
            dif = abs(mu - mu1)
            sd_piso = math.hypot(
                se(var_piso(mu, p95, p99), n["R"]),
                se(var_piso(mu1, p951, p991), n1["R"]),
            )
            sd_teto = math.hypot(
                se(var_teto(mu, mx), n["R"]),
                se(var_teto(mu1, mx1), n1["R"]),
            )
            z_piso = dif / sd_piso if sd_piso > 0 else float("inf")
            z_teto = dif / sd_teto if sd_teto > 0 else float("inf")
            excede = dif > LIMITE_PUBLICADO + 1e-12
            if excede:
                fora_do_limite_nu.append((nome, d, dif))
            if z_teto >= 2.0:
                reais_sob_teto.append((nome, d, dif, z_teto))
            if z_piso < 2.0:
                ruido_sob_piso.append((nome, d, dif, z_piso))
            print(
                "  %4s | %3s | %6.3f | %5.3f | %6.3f | %8s | %11.5f | %11.5f | %6.2f | %6.2f"
                % (
                    nome, d, mu, mu1, dif, "SIM" if excede else "nao",
                    sd_piso, sd_teto, z_piso, z_teto,
                )
            )
    print("")

    print("LEITURA")
    print(
        "  sob o limite NU de %.3f, sem banda: %d das 9 fora: %s"
        % (
            LIMITE_PUBLICADO,
            len(fora_do_limite_nu),
            ", ".join("%s %s (%.3f)" % t for t in fora_do_limite_nu),
        )
    )
    print(
        "  divergem sob o TETO (z >= 2 com o sigma maximo): %d das 9: %s"
        % (
            len(reais_sob_teto),
            ", ".join("%s %s (z=%.1f)" % (a, b, z) for a, b, _d, z in reais_sob_teto),
        )
    )
    print(
        "  sao ruido sob o PISO (z < 2 com o sigma minimo): %d das 9: %s"
        % (
            len(ruido_sob_piso),
            ", ".join("%s %s (z=%.2f)" % (a, b, z) for a, b, _d, z in ruido_sob_piso),
        )
    )
    divergentes = sorted(set(a for a, _b, _d, _z in reais_sob_teto))
    print(
        "  nulos com ao menos uma divergencia sob o teto: %s"
        % (", ".join(divergentes) if divergentes else "nenhum")
    )
    print("")
    print("  Onde o limite nu e o SE discordam, quem decide e o SE: 0,010 e um")
    print("  numero escolhido, e a resolucao do instrumento e medida.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
