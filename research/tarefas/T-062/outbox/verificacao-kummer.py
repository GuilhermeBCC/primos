#!/usr/bin/env python3
"""
T-062 -- conferir a contagem de carries dos seis scripts de Kummer contra o
coeficiente binomial exato.

Compara, para p em {2,3,5} e 0 <= k <= n <= 200:
  (A) v_p(binom(n,k)) obtido dividindo o inteiro exato math.comb(n,k) por p
      repetidamente ate o resto ser nao nulo;
  (B) a contagem de carries produzida pelo laco transcrito verbatim de
      12_kummer_single_carry.py (funcao val_p, linhas 6-22).

Saida do proprio programa, nesta ordem:
  1. ancoras de ground truth;
  2. digest dos blocos de laco dos scripts que contam carries;
  3. controle positivo (comparador com contador quebrado -- tem de acusar);
  4. comparacao real, por primo, com contagem de pares.

Uso:  python outbox/verificacao-kummer.py     (de research/tarefas/T-062/)
      ou  python verificacao-kummer.py        (de dentro da outbox)
Os caminhos dos seis scripts sao resolvidos a partir de __file__.
"""

import hashlib
import math
import os
import re
import sys
import time

EXPERIMENTS = os.path.join(
    os.path.dirname(os.path.abspath(__file__)),
    "..", "bundle", "arquivos", "legacy", "labs_archive",
    "relacao_primo_quadrado_avancado", "experiments",
)

SCRIPTS = {
    12: "12_kummer_single_carry.py",
    13: "13_kummer_general_carry.py",
    14: "14_kummer_row_carry.py",
    15: "15_kummer_valuation_sum.py",
    16: "16_kummer_cumulative_valuation.py",
    17: "17_kummer_asymptotic_valuation.py",
}

PRIMOS = [2, 3, 5]
N_MAX = 200
VAL_P_DIGEST_ESPERADO = "c57ae019a81ab0326bf8"


# ---------------------------------------------------------------- lado (B)
def val_p(n, k, p):
    """Transcrito verbatim de 12_kummer_single_carry.py linhas 6-22
    (comentario da linha 7 omitido; nenhuma outra alteracao)."""
    x = k
    y = n - k
    carries = 0
    carry = 0
    while x > 0 or y > 0 or carry > 0:
        rx = x % p
        ry = y % p
        val = rx + ry + carry
        if val >= p:
            carries += 1
            carry = val // p
        else:
            carry = 0
        x //= p
        y //= p
    return carries


def val_p_quebrado(n, k, p):
    """Identico a val_p, com uma unica mutacao: 'if val >= p' vira 'if val > p'.
    Existe para provar que o comparador sabe reprovar."""
    x = k
    y = n - k
    carries = 0
    carry = 0
    while x > 0 or y > 0 or carry > 0:
        rx = x % p
        ry = y % p
        val = rx + ry + carry
        if val > p:            # <-- mutacao deliberada
            carries += 1
            carry = val // p
        else:
            carry = 0
        x //= p
        y //= p
    return carries


# ---------------------------------------------------------------- lado (A)
def val_p_por_divisao(n, k, p):
    """v_p do inteiro exato math.comb(n,k), por divisao inteira repetida.
    Nao usa Kummer, nao usa Legendre, nao usa a base p."""
    c = math.comb(n, k)
    v = 0
    while c % p == 0:
        c //= p
        v += 1
    return v


# ---------------------------------------------------- extracao dos blocos
BLOCO_ABRE = "while x > 0 or y > 0 or carry > 0:"


def extrai_bloco(caminho):
    """Extrai o bloco do laco de carries por indentacao: a linha do while
    mais todas as linhas seguintes com indentacao estritamente maior
    (linhas em branco sao ignoradas). Devolve None se o while nao existe."""
    with open(caminho, "r", encoding="utf-8") as fh:
        linhas = fh.read().splitlines()
    for i, linha in enumerate(linhas):
        if linha.strip() == BLOCO_ABRE:
            base = len(linha) - len(linha.lstrip())
            bloco = [linha]
            for prox in linhas[i + 1:]:
                if not prox.strip():
                    continue
                if len(prox) - len(prox.lstrip()) <= base:
                    break
                bloco.append(prox)
            return bloco
    return None


def normaliza(bloco):
    """Remove indentacao, colapsa espaco em branco interno e desdobra a
    atribuicao em tupla 'rx, ry = x % p, y % p' em duas linhas simples.
    Sao as unicas diferencas de forma entre os blocos."""
    saida = []
    for linha in bloco:
        t = re.sub(r"\s+", " ", linha.strip())
        m = re.match(r"^rx, ry = (.+?), (.+)$", t)
        if m:
            saida.append("rx = %s" % m.group(1))
            saida.append("ry = %s" % m.group(2))
        else:
            saida.append(t)
    return "\n".join(saida)


# ---------------------------------------------------------------- etapas
def etapa_ancoras():
    print("[1] GROUND TRUTH -- ancoras conferidas pelo proprio programa")
    ok = True
    casos = [
        (2, 4, 2, 1, "v_2(binom(4,2)) = v_2(6)"),
        (5, 10, 5, 0, "v_5(binom(10,5)) = v_5(252)"),
    ]
    for p, n, k, esperado, rotulo in casos:
        c = math.comb(n, k)
        obtido_div = val_p_por_divisao(n, k, p)
        obtido_car = val_p(n, k, p)
        bate = (obtido_div == esperado and obtido_car == esperado)
        ok = ok and bate
        print("    %-28s binom = %-4d esperado = %d  divisao = %d  carries = %d  -> %s"
              % (rotulo, c, esperado, obtido_div, obtido_car, "OK" if bate else "FALHOU"))
    print("    ancoras: %s" % ("TODAS OK" if ok else "FALHOU -- nenhum numero desta rodada vale"))
    print()
    return ok


def etapa_digests():
    print("[2] BLOCOS DE LACO -- sao os cinco o mesmo algoritmo?")
    print("    extracao por indentacao a partir de: %s" % BLOCO_ABRE)
    print("    normalizacao: strip + colapso de espaco + desdobra 'rx, ry = a, b'")
    digests = {}
    for num in sorted(SCRIPTS):
        nome = SCRIPTS[num]
        caminho = os.path.join(EXPERIMENTS, nome)
        with open(caminho, "rb") as fh:
            sha_arquivo = hashlib.sha256(fh.read()).hexdigest()
        with open(caminho, "r", encoding="utf-8") as fh:
            n_carries = fh.read().count("carries")
        bloco = extrai_bloco(caminho)
        if bloco is None:
            print("    %-38s sha256(arq) = %s  ocorrencias de 'carries' = %d"
                  % (nome, sha_arquivo[:16], n_carries))
            print("        -> SEM laco de carries: NAO COMPARAVEL")
            continue
        d = hashlib.sha256(normaliza(bloco).encode("utf-8")).hexdigest()
        digests[num] = d
        print("    %-38s sha256(arq) = %s  linhas do bloco = %2d  sha256(bloco norm) = %s"
              % (nome, sha_arquivo[:16], len(bloco), d[:20]))
    distintos = set(digests.values())
    print("    blocos extraidos: %d   digests distintos: %d" % (len(digests), len(distintos)))
    if len(distintos) == 1:
        print("    -> os %d blocos sao textualmente o MESMO algoritmo apos normalizacao."
              % len(digests))
        print("       verificar um verifica os %d, quanto ao texto." % len(digests))
    else:
        print("    -> ATENCAO: os blocos NAO coincidem. Cada um precisaria de teste proprio.")
    print()

    bloco_proprio = extrai_bloco(os.path.abspath(__file__))
    digest_proprio = (hashlib.sha256(normaliza(bloco_proprio).encode("utf-8")).hexdigest()
                      if bloco_proprio is not None else None)
    digest_12 = digests.get(12)
    digest_ok = (digest_proprio is not None
                 and digest_proprio[:20] == VAL_P_DIGEST_ESPERADO
                 and digest_12 is not None
                 and digest_12[:20] == VAL_P_DIGEST_ESPERADO
                 and digest_proprio == digest_12)
    print("[2b] ELO DA TRANSCRICAO -- val_p deste artefato x script 12")
    print("    digest esperado              = %s" % VAL_P_DIGEST_ESPERADO)
    print("    digest val_p deste artefato  = %s" %
          (digest_proprio[:20] if digest_proprio is not None else "BLOCO AUSENTE"))
    print("    digest script 12             = %s" %
          (digest_12[:20] if digest_12 is not None else "BLOCO AUSENTE"))
    print("    elo da transcricao: %s" % ("OK" if digest_ok else "FALHOU"))
    print()
    return digests, distintos, digest_ok


def compara(contador):
    """Roda o comparador contra o inteiro exato. Devolve
    (pares_por_primo, divergencias_por_primo, menor_par_divergente)."""
    pares = {}
    divs = {}
    menor = {}
    for p in PRIMOS:
        n_pares = 0
        n_div = 0
        primeiro = None
        for n in range(N_MAX + 1):
            for k in range(n + 1):
                a = val_p_por_divisao(n, k, p)
                b = contador(n, k, p)
                n_pares += 1
                if a != b:
                    n_div += 1
                    if primeiro is None:
                        primeiro = (n, k, a, b)
        pares[p] = n_pares
        divs[p] = n_div
        menor[p] = primeiro
    return pares, divs, menor


def imprime_comparacao(rotulo, pares, divs, menor):
    for p in PRIMOS:
        linha = ("    p = %d: pares comparados = %5d   divergencias = %5d"
                 % (p, pares[p], divs[p]))
        if menor[p] is None:
            print(linha + "   menor par divergente = nenhum")
        else:
            n, k, a, b = menor[p]
            print(linha + "   menor par divergente = (n=%d, k=%d): divisao = %d, carries = %d"
                  % (n, k, a, b))
    total_pares = sum(pares.values())
    total_div = sum(divs.values())
    print("    total: %d pares, %d divergencias  [%s]" % (total_pares, total_div, rotulo))
    print()
    return total_pares, total_div


def main():
    print("=== T-062: valoracao por divisao inteira x contagem de carries ===")
    print("Python %s" % sys.version.split()[0])
    print("faixa: p em {2,3,5}, n de 0 a %d, k de 0 a n (todos os pares)" % N_MAX)
    esperado_por_primo = (N_MAX + 1) * (N_MAX + 2) // 2
    print("pares esperados por primo = (%d+1)(%d+2)/2 = %d ; total = %d"
          % (N_MAX, N_MAX, esperado_por_primo, esperado_por_primo * len(PRIMOS)))
    print()

    ancoras_ok = etapa_ancoras()
    if not ancoras_ok:
        print("ESTADO: erro -- ancora de ground truth falhou.")
        return 2

    _, _, digest_ok = etapa_digests()
    if not digest_ok:
        print("ESTADO: erro -- digest de val_p diverge do script 12 ou do esperado.")
        return 4

    print("[3] CONTROLE POSITIVO -- o comparador sabe reprovar?")
    print("    mesmo comparador, contador mutado: 'if val >= p' -> 'if val > p'")
    pares_q, divs_q, menor_q = compara(val_p_quebrado)
    _, total_div_q = imprime_comparacao("controle positivo", pares_q, divs_q, menor_q)
    if total_div_q == 0:
        print("ESTADO: erro -- o controle positivo NAO acusou divergencia.")
        print("        O comparador nao sabe reprovar; nenhum numero desta rodada vale.")
        return 3
    print("    -> o comparador acusa. Ele sabe reprovar.")
    print()

    print("[3b] PODER DO PROPRIO MUTANTE -- o controle e degenerado em algum primo?")
    print("     um mutante que devolve sempre a mesma coisa acusa muito e prova pouco.")
    for p in PRIMOS:
        vistos = {}
        for n in range(N_MAX + 1):
            for k in range(n + 1):
                v = val_p_quebrado(n, k, p)
                vistos[v] = vistos.get(v, 0) + 1
        faixa = " ".join("v=%d:%d" % (v, vistos[v]) for v in sorted(vistos))
        deg = "SIM -- constante" if len(vistos) == 1 else "nao"
        print("     p = %d: saidas distintas do mutante = %d  [%s]  degenerado: %s"
              % (p, len(vistos), faixa, deg))
    print()

    print("[4] COMPARACAO REAL -- val_p verbatim de 12_kummer_single_carry.py")
    inicio_comparacao = time.perf_counter()
    pares_r, divs_r, menor_r = compara(val_p)
    tempo_comparacao = time.perf_counter() - inicio_comparacao
    total_pares, total_div = imprime_comparacao("comparacao real", pares_r, divs_r, menor_r)
    print("    tempo_compara_val_p = %.6f s  [time.perf_counter]" % tempo_comparacao)
    print()

    print("[4b] DISTRIBUICAO DA VALORACAO -- o acordo esta concentrado em v=0?")
    print("     contado sobre o lado (A), divisao inteira de math.comb, mesma faixa")
    for p in PRIMOS:
        dist = {}
        for n in range(N_MAX + 1):
            for k in range(n + 1):
                v = val_p_por_divisao(n, k, p)
                dist[v] = dist.get(v, 0) + 1
        total = sum(dist.values())
        nao_zero = total - dist.get(0, 0)
        faixa = " ".join("v=%d:%d" % (v, dist[v]) for v in sorted(dist))
        print("     p = %d: %s" % (p, faixa))
        print("            pares com v > 0 = %d de %d ; valoracao maxima = %d"
              % (nao_zero, total, max(dist)))
    print()

    print("[5] VEREDITO DO CRITERIO DE MORTE")
    if total_div == 0:
        print("    nenhum par divergente em %d comparacoes." % total_pares)
        print("    ESTADO: passou")
    else:
        for p in PRIMOS:
            if menor_r[p] is not None:
                n, k, a, b = menor_r[p]
                print("    p = %d -> menor par divergente (n=%d, k=%d): divisao = %d, carries = %d"
                      % (p, n, k, a, b))
        print("    ESTADO: falhou (criterio de morte atingido)")
    print()
    print("[6] NAO COMPARADO")
    print("    17_kummer_asymptotic_valuation.py: 0 ocorrencias de 'carries', sem laco.")
    print("    Nao conta carries; nao e comparavel e nao entra como acordo.")
    return 0 if total_div == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
