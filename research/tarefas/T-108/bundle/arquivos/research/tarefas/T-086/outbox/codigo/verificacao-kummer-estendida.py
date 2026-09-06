#!/usr/bin/env python3
"""
T-064 -- estender a conferencia de T-062: a contagem de carries do laco de
12_kummer_single_carry.py continua igual a v_p(binom(n,k)) fora da faixa medida
la, e com um controle positivo NAO DEGENERADO nos cinco primos.

Compara, para p em {2,3,5,7,11} e n de 201 a 2000, todos os k de 0 a n:
  (A) v_p(binom(n,k)) obtido dividindo o inteiro exato math.comb(n,k) por p
      repetidamente ate o resto ser nao nulo;
  (B) a contagem de carries produzida pelo laco transcrito verbatim de
      12_kummer_single_carry.py (funcao val_p, linhas 6-22).

Diferencas em relacao ao programa de T-062, e o motivo de cada uma:
  * faixa n de 201 a 2000 (T-062 rodou 0 a 200) e cinco primos (T-062 rodou tres);
  * o lado (A) e computado UMA VEZ por par (n,k) e o mesmo inteiro exato e
    dividido pelos cinco primos. E a mesma aritmetica de T-062, so sem reconstruir
    math.comb(n,k) cinco vezes; a etapa [0b] mede o que essa escolha custa;
  * o controle positivo e escolhido por DUAS propriedades independentes -- acusar
    divergencia E nao ser constante -- em vez de so uma (OP-282);
  * a mutacao que a instrucao da tarefa sugeria (carry = val // p -> carry = 1)
    e medida explicitamente, contra o lado (A) e contra o proprio original.

Saida do proprio programa, nesta ordem:
  [0]  faixa, contagem de pares recomputada, ambiente;
  [0b] custo medido do compartilhamento de math.comb entre os cinco primos;
  [1]  ancoras de ground truth, incluindo ancoras DENTRO da faixa nova e nos
       primos novos, com fatoracao explicita;
  [2]  sonda dos quatro mutantes candidatos (n de 201 a 400), com as duas
       propriedades medidas por primo, e a escolha do controle;
  [3]  controle positivo na faixa inteira: divergencias, saidas distintas,
       menor par divergente, por primo;
  [3b] a mutacao sugerida pela instrucao (carry = 1), medida;
  [3c] T-086: o controle de taxa BAIXA 'carry = val // (p - 1)', em p=7 e p=11;
  [4]  comparacao real na faixa inteira, por primo, com contagem de pares;
  [4b] distribuicao da valoracao, contada sobre o lado (A);
  [5]  veredito do criterio de morte;
  [6]  17_kummer_asymptotic_valuation.py -- em T-086 a etapa foi TENTADA e NAO
       remedida: as 6 fontes de legacy/labs_archive/ estao ausentes do bundle.

Uso:  python outbox/verificacao-kummer-estendida.py   (de research/tarefas/T-064/)
      ou  python verificacao-kummer-estendida.py      (de dentro da outbox)

Argumento opcional: um inteiro que substitui o fim da faixa (default 2000). Serve
para smoke test barato; o cabecalho [0] sempre imprime a faixa efetivamente
rodada, e a entrega usa o default.
Os caminhos dos seis scripts sao resolvidos a partir de __file__.

-------------------------------------------------------------------------------
EDICOES DE T-086 sobre a copia congelada de T-064 (sha256 do original:
e326f0f99bf7d15b1dc9a79b2d7518f84305ead8dcfc52ae261087fb81dec847). Sao CINCO,
e nenhuma toca val_p, val_p_por_divisao, val_de_inteiro, as ancoras ou a sonda:

  (T-086/a) acrescenta mut_carry_pm1 -- o laco com a UNICA edicao
            'carry = val // p' -> 'carry = val // (p - 1)' no ramo 'val >= p'.
            E a mutacao E10 do catalogo de T-083. Funcao nova; nao substitui
            nenhuma existente.
  (T-086/b) passada_principal passa a contar, SO em PRIMOS_CONTROLE_BAIXO =
            [7, 11], as divergencias desse mutante contra o lado (A), as saidas
            distintas e o menor par divergente. Os contadores de T-064 seguem
            intactos e sobre os cinco primos.
  (T-086/c) acrescenta a etapa [3c] e o veredito [5b] do criterio de morte de
            T-086. O veredito [5] de T-064 fica como estava.
  (T-086/d) etapa_nao_comparavel passa a declarar 'FONTE AUSENTE DO BUNDLE'
            quando o arquivo do experimento nao existe, em vez de levantar
            FileNotFoundError. Os seis scripts de legacy/labs_archive/ NAO foram
            montados no bundle de T-086; sem esta edicao o programa aborta na
            etapa [6], depois de ja ter impresso todas as medicoes. A etapa nao
            alimenta nenhum numero desta entrega.
  (T-086/e) mede o SENTIDO de cada divergencia do controle de taxa baixa (sobe /
            desce) e a concordancia de suporte com o lado (A) sobre v > 0. Nao
            altera nenhum contador de T-064 nem de (T-086/b).

Por que p=7 e p=11 e nao os cinco: em p=2 vale val // (p - 1) = val // 1 = val,
e o carry cresce sem cota superior -- o laco nao termina. O programa confere a
cota de terminacao no proprio output da etapa [3c], por primo, antes de rodar.
-------------------------------------------------------------------------------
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

PRIMOS = [2, 3, 5, 7, 11]
N_INI = 201
N_FIM = 2000

# sonda dos candidatos a mutante: faixa curta, mesma da tabela da montagem
SONDA_INI = 201
SONDA_FIM = 400

# (T-086/b) primos em que o controle de taxa BAIXA e medido. Ver a nota de
# terminacao no cabecalho: p = 2 esta fora porque o laco mutado nao termina la.
PRIMOS_CONTROLE_BAIXO = [7, 11]

# (T-086/c) contagens medidas por RES-T-083 e conferidas aritmeticamente por
# RC-T-083 contra o denominador, e que o criterio de morte de T-086 manda
# conferir. RC-T-083 NAO executou enumeracao-mutantes.py: recomputou do proprio
# documento. Sao HERDADAS: alvo a bater, nao medicao desta rodada.
T083_ESPERADO = {7: 13320, 11: 3690}
T083_DENOMINADOR = 1982700
LIMITE_TAXA_BAIXA = 0.01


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


# ------------------------------------------------- candidatos a controle
# Cada um e val_p com UMA edicao no laco. O rotulo diz qual.

def mut_carry_1(n, k, p):
    """MUTANTE SUGERIDO PELA INSTRUCAO DA TAREFA: 'carry = val // p' -> 'carry = 1'."""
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
            carry = 1            # <-- mutacao
        else:
            carry = 0
        x //= p
        y //= p
    return carries


def mut_val_maior(n, k, p):
    """O mutante de T-062: 'if val >= p' -> 'if val > p'."""
    x = k
    y = n - k
    carries = 0
    carry = 0
    while x > 0 or y > 0 or carry > 0:
        rx = x % p
        ry = y % p
        val = rx + ry + carry
        if val > p:              # <-- mutacao
            carries += 1
            carry = val // p
        else:
            carry = 0
        x //= p
        y //= p
    return carries


def mut_sem_carry_entrada(n, k, p):
    """'val = rx + ry + carry' -> 'val = rx + ry': perde o carry de entrada."""
    x = k
    y = n - k
    carries = 0
    carry = 0
    while x > 0 or y > 0 or carry > 0:
        rx = x % p
        ry = y % p
        val = rx + ry          # <-- mutacao
        if val >= p:
            carries += 1
            carry = val // p
        else:
            carry = 0
        x //= p
        y //= p
    return carries


def mut_limiar_pm1(n, k, p):
    """'if val >= p' -> 'if val >= p - 1'."""
    x = k
    y = n - k
    carries = 0
    carry = 0
    while x > 0 or y > 0 or carry > 0:
        rx = x % p
        ry = y % p
        val = rx + ry + carry
        if val >= p - 1:         # <-- mutacao
            carries += 1
            carry = val // p
        else:
            carry = 0
        x //= p
        y //= p
    return carries


def mut_carry_pm1(n, k, p):
    """(T-086/a) CONTROLE DE TAXA BAIXA: 'carry = val // p' -> 'carry = val // (p - 1)'.
    Uma unica edicao no laco, no ramo 'val >= p'; o ramo 'else' segue carry = 0.
    E a mutacao E10 do catalogo de T-083 (enumeracao-mutantes.py L432-433).
    NAO termina em p = 2: la p - 1 = 1 e o carry nao decresce. Use so com p >= 3."""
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
            carry = val // (p - 1)   # <-- mutacao
        else:
            carry = 0
        x //= p
        y //= p
    return carries


CANDIDATOS = [
    ("carry = 1              (sugerido pela instrucao)", mut_carry_1),
    ("if val > p             (mutante de T-062)       ", mut_val_maior),
    ("val = rx + ry          (perde carry de entrada) ", mut_sem_carry_entrada),
    ("if val >= p - 1        (limiar deslocado)       ", mut_limiar_pm1),
]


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


def val_de_inteiro(c, p):
    """v_p de um inteiro ja construido. Mesma aritmetica de val_p_por_divisao,
    sem reconstruir math.comb. Usada quando o mesmo binomial serve cinco primos."""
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
    atribuicao em tupla 'rx, ry = x % p, y % p' em duas linhas simples."""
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
def etapa_cabecalho(n_fim):
    print("=== T-064: valoracao por divisao inteira x contagem de carries, faixa estendida ===")
    print("[0] FAIXA E CONTAGEM DE PARES")
    print("    Python %s" % sys.version.split()[0])
    print("    plataforma: %s" % sys.platform)
    print("    faixa: p em {%s}, n de %d a %d, k de 0 a n (todos os pares)"
          % (", ".join(str(p) for p in PRIMOS), N_INI, n_fim))
    por_primo = (N_INI + 1 + n_fim + 1) * (n_fim - N_INI + 1) // 2
    total = por_primo * len(PRIMOS)
    print("    pares por primo = sum_{n=%d}^{%d} (n+1) = (%d + %d) x %d / 2 = %d"
          % (N_INI, n_fim, N_INI + 1, n_fim + 1, n_fim - N_INI + 1, por_primo))
    print("    total nos %d primos = %d x %d = %d"
          % (len(PRIMOS), por_primo, len(PRIMOS), total))
    print()
    return por_primo, total


def etapa_custo_comb():
    """Mede o que custa compartilhar math.comb entre os cinco primos, contra
    reconstruir o binomial uma vez por primo. Amostra: uma linha inteira."""
    print("[0b] CUSTO DO COMPARTILHAMENTO DE math.comb -- a alternativa, medida")
    print("     amostra: a linha n = 1000 inteira (1.001 pares), os cinco primos,")
    print("     so o lado (A). Cronometro: time.perf_counter().")
    n = 1000

    t0 = time.perf_counter()
    soma_a = 0
    for k in range(n + 1):
        c = math.comb(n, k)
        for p in PRIMOS:
            soma_a += val_de_inteiro(c, p)
    t_compartilhado = time.perf_counter() - t0

    t0 = time.perf_counter()
    soma_b = 0
    for k in range(n + 1):
        for p in PRIMOS:
            soma_b += val_p_por_divisao(n, k, p)
    t_separado = time.perf_counter() - t0

    print("     math.comb uma vez por par, dividido pelos 5 primos : %.4f s" % t_compartilhado)
    print("     math.comb uma vez por (par, primo) -- 5x construcoes: %.4f s" % t_separado)
    print("     razao = %.2fx ; soma de controle identica nos dois: %s (%d)"
          % (t_separado / t_compartilhado if t_compartilhado else float("nan"),
             "SIM" if soma_a == soma_b else "NAO -- as duas vias divergem",
             soma_a))
    if soma_a != soma_b:
        print("     -> ABORTA: as duas vias do lado (A) nao coincidem.")
        return False
    print("     -> as duas vias dao o MESMO valor. A escolha e de custo, nao de metodo.")
    print()
    return True


ANCORAS = [
    # (p, n, k, v esperado, fatoracao declarada do binomial, rotulo)
    (2, 4, 2, 1, "6 = 2 x 3",
     "T-062: v_2(binom(4,2)) = v_2(6)"),
    (5, 10, 5, 0, "252 = 2^2 x 3^2 x 7",
     "T-062: v_5(binom(10,5)) = v_5(252)"),
    (2, 1024, 1, 10, "1024 = 2^10",
     "NOVA/faixa: v_2(binom(1024,1)) = v_2(1024)"),
    (3, 729, 1, 6, "729 = 3^6",
     "NOVA/faixa: v_3(binom(729,1)) = v_3(729)"),
    (5, 625, 1, 4, "625 = 5^4",
     "NOVA/faixa: v_5(binom(625,1)) = v_5(625)"),
    (7, 343, 1, 3, "343 = 7^3",
     "NOVA/faixa+primo: v_7(binom(343,1)) = v_7(343)"),
    (11, 1331, 1, 3, "1331 = 11^3",
     "NOVA/faixa+primo: v_11(binom(1331,1)) = v_11(1331)"),
    (2, 1001, 2, 2, "500500 = 2^2 x 5^3 x 7 x 11 x 13",
     "NOVA/faixa: v_2(binom(1001,2)) = v_2(500500)"),
    (3, 1001, 2, 0, "500500 = 2^2 x 5^3 x 7 x 11 x 13",
     "NOVA/faixa: v_3(binom(1001,2)) = v_3(500500)"),
    (5, 1001, 2, 3, "500500 = 2^2 x 5^3 x 7 x 11 x 13",
     "NOVA/faixa: v_5(binom(1001,2)) = v_5(500500)"),
    (7, 1001, 2, 1, "500500 = 2^2 x 5^3 x 7 x 11 x 13",
     "NOVA/faixa+primo: v_7(binom(1001,2)) = v_7(500500)"),
    (11, 1001, 2, 1, "500500 = 2^2 x 5^3 x 7 x 11 x 13",
     "NOVA/faixa+primo: v_11(binom(1001,2)) = v_11(500500)"),
    (2, 2000, 1, 4, "2000 = 2^4 x 5^3",
     "NOVA/topo da faixa: v_2(binom(2000,1)) = v_2(2000)"),
    (5, 2000, 1, 3, "2000 = 2^4 x 5^3",
     "NOVA/topo da faixa: v_5(binom(2000,1)) = v_5(2000)"),
]

# a fatoracao declarada, como produto, para o programa conferir que ela reconstroi
# o binomial -- a ancora se justifica no proprio output, nao por afirmacao no texto
PRODUTOS = {
    "6 = 2 x 3": 2 * 3,
    "252 = 2^2 x 3^2 x 7": 4 * 9 * 7,
    "1024 = 2^10": 2 ** 10,
    "729 = 3^6": 3 ** 6,
    "625 = 5^4": 5 ** 4,
    "343 = 7^3": 7 ** 3,
    "1331 = 11^3": 11 ** 3,
    "500500 = 2^2 x 5^3 x 7 x 11 x 13": 4 * 125 * 7 * 11 * 13,
    "2000 = 2^4 x 5^3": 16 * 125,
}


def etapa_ancoras():
    print("[1] GROUND TRUTH -- ancoras conferidas pelo proprio programa")
    print("    o esperado de cada ancora vem da FATORACAO declarada, nao de nenhum")
    print("    dos dois lados; o programa confere que a fatoracao reconstroi o binomial.")
    ok = True
    for p, n, k, esperado, fator, rotulo in ANCORAS:
        c = math.comb(n, k)
        produto = PRODUTOS[fator]
        fator_ok = (produto == c)
        obtido_div = val_p_por_divisao(n, k, p)
        obtido_car = val_p(n, k, p)
        bate = fator_ok and obtido_div == esperado and obtido_car == esperado
        ok = ok and bate
        print("    %-44s binom = %-8d [%s]" % (rotulo, c, fator))
        print("        fatoracao reconstroi o binomial = %-3s  esperado = %d  divisao = %d  carries = %d  -> %s"
              % ("SIM" if fator_ok else "NAO", esperado, obtido_div, obtido_car,
                 "OK" if bate else "FALHOU"))
    dentro = sum(1 for a in ANCORAS if N_INI <= a[1] <= N_FIM)
    primos_novos = sorted({a[0] for a in ANCORAS if a[0] in (7, 11)})
    print("    ancoras: %d no total, %d com n dentro da faixa nova [%d, %d],"
          % (len(ANCORAS), dentro, N_INI, N_FIM))
    print("             e os primos novos %s cobertos." % primos_novos)
    print("    veredito das ancoras: %s"
          % ("TODAS OK" if ok else "FALHOU -- nenhum numero desta rodada vale"))
    print()
    return ok


def sonda_candidatos():
    """Roda os quatro candidatos a mutante na faixa curta [SONDA_INI, SONDA_FIM],
    medindo as duas propriedades por primo: acusa divergencia, e nao e constante."""
    print("[2] SONDA DOS CANDIDATOS A CONTROLE POSITIVO -- n de %d a %d"
          % (SONDA_INI, SONDA_FIM))
    pares_sonda = (SONDA_INI + 1 + SONDA_FIM + 1) * (SONDA_FIM - SONDA_INI + 1) // 2
    print("    pares por primo nesta sonda = sum_{n=%d}^{%d}(n+1) = (%d + %d) x %d / 2 = %d"
          % (SONDA_INI, SONDA_FIM, SONDA_INI + 1, SONDA_FIM + 1,
             SONDA_FIM - SONDA_INI + 1, pares_sonda))
    print("    um controle positivo util precisa das DUAS propriedades ao mesmo tempo:")
    print("      (1) ACUSA  -- divergencias > 0 contra o lado (A); senao nao afere o comparador;")
    print("      (2) NAO E CONSTANTE -- mais de uma saida distinta; senao o alvo e trivial.")
    print()

    t0 = time.perf_counter()
    divs = {rot: {p: 0 for p in PRIMOS} for rot, _ in CANDIDATOS}
    saidas = {rot: {p: set() for p in PRIMOS} for rot, _ in CANDIDATOS}
    n_pares = {p: 0 for p in PRIMOS}
    for n in range(SONDA_INI, SONDA_FIM + 1):
        for k in range(n + 1):
            c = math.comb(n, k)
            for p in PRIMOS:
                a = val_de_inteiro(c, p)
                n_pares[p] += 1
                for rot, fn in CANDIDATOS:
                    m = fn(n, k, p)
                    saidas[rot][p].add(m)
                    if m != a:
                        divs[rot][p] += 1
    t_sonda = time.perf_counter() - t0

    print("    pares efetivamente comparados por primo: %s"
          % " ".join("p=%d:%d" % (p, n_pares[p]) for p in PRIMOS))
    print()
    print("    %-52s %-22s %s" % ("mutante (uma edicao no laco)", "metrica",
                                  "  ".join("p=%-7d" % p for p in PRIMOS)))
    aptos = []
    for rot, _ in CANDIDATOS:
        print("    %-52s %-22s %s"
              % (rot, "divergencias", "  ".join("%-9d" % divs[rot][p] for p in PRIMOS)))
        print("    %-52s %-22s %s"
              % ("", "saidas distintas",
                 "  ".join("%-9d" % len(saidas[rot][p]) for p in PRIMOS)))
        acusa = all(divs[rot][p] > 0 for p in PRIMOS)
        nao_const = all(len(saidas[rot][p]) > 1 for p in PRIMOS)
        print("    %-52s %-22s acusa nos 5 = %-4s   nao-constante nos 5 = %-4s   APTO = %s"
              % ("", "veredito",
                 "SIM" if acusa else "NAO", "SIM" if nao_const else "NAO",
                 "SIM" if (acusa and nao_const) else "NAO"))
        if acusa and nao_const:
            aptos.append(rot)
        print()
    print("    tempo da sonda: %.3f s (time.perf_counter())" % t_sonda)
    print("    candidatos aptos (as duas propriedades, nos cinco primos): %s"
          % (", ".join(r.strip() for r in aptos) if aptos else "NENHUM"))
    print()
    return divs, saidas, n_pares, aptos, pares_sonda


def passada_principal(n_fim, mutante_rot, mutante_fn):
    """Passada unica sobre a faixa inteira. math.comb calculado uma vez por par
    e reaproveitado pelos cinco primos. Mede, no mesmo laco:
      - comparacao real (val_p verbatim x lado A);
      - controle positivo (mutante escolhido x lado A) + saidas distintas dele;
      - a mutacao sugerida pela instrucao (carry = 1) x lado A e x val_p;
      - distribuicao de v_p do lado (A)."""
    pares = {p: 0 for p in PRIMOS}
    div_real = {p: 0 for p in PRIMOS}
    menor_real = {p: None for p in PRIMOS}
    div_mut = {p: 0 for p in PRIMOS}
    menor_mut = {p: None for p in PRIMOS}
    saidas_mut = {p: {} for p in PRIMOS}
    div_c1 = {p: 0 for p in PRIMOS}
    dif_c1_orig = {p: 0 for p in PRIMOS}
    saidas_c1 = {p: {} for p in PRIMOS}
    dist = {p: {} for p in PRIMOS}
    # (T-086/b) so nos primos do controle de taxa baixa
    div_pm1 = {p: 0 for p in PRIMOS_CONTROLE_BAIXO}
    menor_pm1 = {p: None for p in PRIMOS_CONTROLE_BAIXO}
    saidas_pm1 = {p: {} for p in PRIMOS_CONTROLE_BAIXO}
    pares_pm1 = {p: 0 for p in PRIMOS_CONTROLE_BAIXO}
    # (T-086/e) sentido da divergencia e suporte: o mutante so sobe? so desce?
    # concorda com o lado (A) sobre 'algum carry disparou'?
    sobe_pm1 = {p: 0 for p in PRIMOS_CONTROLE_BAIXO}
    desce_pm1 = {p: 0 for p in PRIMOS_CONTROLE_BAIXO}
    suporte_dif_pm1 = {p: 0 for p in PRIMOS_CONTROLE_BAIXO}

    t0 = time.perf_counter()
    for n in range(N_INI, n_fim + 1):
        for k in range(n + 1):
            c = math.comb(n, k)
            for p in PRIMOS:
                a = val_de_inteiro(c, p)
                b = val_p(n, k, p)
                m = mutante_fn(n, k, p)
                c1 = mut_carry_1(n, k, p)

                pares[p] += 1
                dist[p][a] = dist[p].get(a, 0) + 1
                saidas_mut[p][m] = saidas_mut[p].get(m, 0) + 1
                saidas_c1[p][c1] = saidas_c1[p].get(c1, 0) + 1

                if a != b:
                    div_real[p] += 1
                    if menor_real[p] is None:
                        menor_real[p] = (n, k, a, b)
                if a != m:
                    div_mut[p] += 1
                    if menor_mut[p] is None:
                        menor_mut[p] = (n, k, a, m)
                if a != c1:
                    div_c1[p] += 1
                if c1 != b:
                    dif_c1_orig[p] += 1

                if p in PRIMOS_CONTROLE_BAIXO:          # (T-086/b)
                    mb = mut_carry_pm1(n, k, p)
                    pares_pm1[p] += 1
                    saidas_pm1[p][mb] = saidas_pm1[p].get(mb, 0) + 1
                    if (a == 0) != (mb == 0):          # (T-086/e)
                        suporte_dif_pm1[p] += 1
                    if a != mb:
                        div_pm1[p] += 1
                        if mb > a:
                            sobe_pm1[p] += 1
                        else:
                            desce_pm1[p] += 1
                        if menor_pm1[p] is None:
                            menor_pm1[p] = (n, k, a, mb)
    t_total = time.perf_counter() - t0

    return {
        "pares": pares, "div_real": div_real, "menor_real": menor_real,
        "div_mut": div_mut, "menor_mut": menor_mut, "saidas_mut": saidas_mut,
        "div_c1": div_c1, "dif_c1_orig": dif_c1_orig, "saidas_c1": saidas_c1,
        "dist": dist, "tempo": t_total, "mutante": mutante_rot,
        "div_pm1": div_pm1, "menor_pm1": menor_pm1,
        "saidas_pm1": saidas_pm1, "pares_pm1": pares_pm1,
        "sobe_pm1": sobe_pm1, "desce_pm1": desce_pm1,
        "suporte_dif_pm1": suporte_dif_pm1,
    }


def etapa_nao_comparavel():
    # (T-086/d) o rotulo e apurado ANTES de imprimir, para nao contradizer as
    # linhas seguintes quando as fontes do bundle estao ausentes.
    ausentes = [SCRIPTS[n] for n in sorted(SCRIPTS)
                if not os.path.exists(os.path.join(EXPERIMENTS, SCRIPTS[n]))]
    if ausentes:
        print("[6] ETAPA TENTADA; %d FONTES AUSENTES; NAO REMEDIDA NESTA RODADA"
              % len(ausentes))
    else:
        print("[6] NAO COMPARADO -- remedido neste programa, nao herdado de T-062")
    print("    criterio: existe o laco '%s' no arquivo?" % BLOCO_ABRE)
    for num in sorted(SCRIPTS):
        nome = SCRIPTS[num]
        caminho = os.path.join(EXPERIMENTS, nome)
        if not os.path.exists(caminho):                 # (T-086/d)
            print("    %-38s FONTE AUSENTE DO BUNDLE DE T-086 -- nao remedido nesta rodada"
                  % nome)
            print("        caminho procurado: %s" % os.path.normpath(caminho))
            continue
        with open(caminho, "rb") as fh:
            sha = hashlib.sha256(fh.read()).hexdigest()
        with open(caminho, "r", encoding="utf-8") as fh:
            n_carries = fh.read().count("carries")
        bloco = extrai_bloco(caminho)
        if bloco is None:
            print("    %-38s sha256 = %s  'carries' = %2d  -> SEM laco: NAO COMPARAVEL"
                  % (nome, sha[:16], n_carries))
        else:
            d = hashlib.sha256(normaliza(bloco).encode("utf-8")).hexdigest()
            print("    %-38s sha256 = %s  'carries' = %2d  bloco norm = %s"
                  % (nome, sha[:16], n_carries, d[:20]))
    if ausentes:                                        # (T-086/d)
        print("    %d de %d fontes ausentes do bundle de T-086: a etapa [6] NAO foi"
              % (len(ausentes), len(SCRIPTS)))
        print("    remedida nesta rodada. Nenhum numero de [0b] a [5b] depende dela.")
    print("    17_kummer_asymptotic_valuation.py nao conta carries, nao foi comparado,")
    print("    e NAO entra como sexto acordo. Ele avalia so a forma fechada.")
    print()


def main():
    n_fim = N_FIM
    if len(sys.argv) > 1:
        n_fim = int(sys.argv[1])
        if n_fim != N_FIM:
            print("### AVISO: faixa reduzida por argumento (n_fim = %d). Nao e a entrega. ###\n"
                  % n_fim)

    t_parede_0 = time.perf_counter()

    por_primo, total = etapa_cabecalho(n_fim)

    if not etapa_custo_comb():
        print("ESTADO: erro -- as duas vias do lado (A) divergem.")
        return 2

    if not etapa_ancoras():
        print("ESTADO: erro -- ancora de ground truth falhou.")
        print("        Nenhum numero desta rodada vale.")
        return 2

    _, _, _, aptos, _ = sonda_candidatos()
    if not aptos:
        print("ESTADO: falhou -- nenhum mutante nao degenerado construivel.")
        print("        Segunda metade do criterio de morte acionada.")
        return 1

    escolhido_rot = aptos[0]
    escolhido_fn = dict((r, f) for r, f in CANDIDATOS)[escolhido_rot]
    print("    CONTROLE ESCOLHIDO: %s" % escolhido_rot.strip())
    print("    (primeiro apto na ordem declarada de CANDIDATOS; a escolha e do executor)")
    print()

    print("[3]/[3b]/[4]/[4b] PASSADA PRINCIPAL -- faixa inteira, uma so varredura")
    print("    math.comb calculado uma vez por par e reaproveitado pelos %d primos."
          % len(PRIMOS))
    print("    Na mesma passada: comparacao real, controle positivo, mutacao sugerida")
    print("    pela instrucao, e distribuicao de v_p. Aguarde.")
    print()
    r = passada_principal(n_fim, escolhido_rot, escolhido_fn)
    print("    tempo da passada principal: %.2f s (time.perf_counter())" % r["tempo"])
    print()

    print("[3] CONTROLE POSITIVO na faixa inteira -- mutante: %s" % escolhido_rot.strip())
    for p in PRIMOS:
        sd = r["saidas_mut"][p]
        faixa = " ".join("v=%d:%d" % (v, sd[v]) for v in sorted(sd))
        mp = r["menor_mut"][p]
        menor = "nenhum" if mp is None else "(n=%d, k=%d): divisao = %d, mutante = %d" % mp
        print("    p = %-2d pares = %d  divergencias acusadas = %d"
              % (p, r["pares"][p], r["div_mut"][p]))
        print("           saidas distintas = %d  [%s]  degenerado: %s"
              % (len(sd), faixa, "SIM -- constante" if len(sd) == 1 else "nao"))
        print("           menor par divergente = %s" % menor)
    acusa = all(r["div_mut"][p] > 0 for p in PRIMOS)
    nao_const = all(len(r["saidas_mut"][p]) > 1 for p in PRIMOS)
    print("    -> acusa nos cinco primos: %s ; nao-constante nos cinco primos: %s"
          % ("SIM" if acusa else "NAO", "SIM" if nao_const else "NAO"))
    if not acusa:
        print("ESTADO: erro -- o controle positivo NAO acusou. Nenhum numero desta rodada vale.")
        return 3
    if not nao_const:
        print("ESTADO: falhou -- controle degenerado; demonstracao de poder fraca.")
        return 1
    print("    -> o comparador sabe reprovar, e o alvo detectado NAO e trivial.")
    print()

    print("[3b] A MUTACAO SUGERIDA PELA INSTRUCAO -- 'carry = val // p' -> 'carry = 1'")
    print("     medida contra o lado (A) e contra o proprio original val_p:")
    for p in PRIMOS:
        sd = r["saidas_c1"][p]
        print("     p = %-2d divergencias contra o lado (A) = %-6d  saidas distintas = %-2d"
              "  pares em que difere de val_p = %d"
              % (p, r["div_c1"][p], len(sd), r["dif_c1_orig"][p]))
    equiv = all(r["dif_c1_orig"][p] == 0 for p in PRIMOS)
    print("     -> equivalente ao original nos cinco primos: %s" % ("SIM" if equiv else "NAO"))
    print("        Causa aritmetica: no ramo 'val >= p' vale rx,ry <= p-1 e carry em {0,1},")
    print("        logo p <= val <= 2p-1, logo val // p ja e 1. Ela NAO serve como controle.")
    print("        Referencia do defeito de formulacao: OP-282.")
    print()

    print("[3c] T-086 -- CONTROLE DE TAXA BAIXA: 'carry = val // p' -> 'carry = val // (p - 1)'")
    print("     uma unica edicao no laco, ramo 'val >= p'. Mutacao E10 do catalogo de T-083.")
    print("     Medido SO em p = %s, na mesma faixa n de %d a %d e todos os k."
          % (PRIMOS_CONTROLE_BAIXO, N_INI, n_fim))
    print("     Fora de escopo por terminacao: p = 2 da val // 1 = val e o carry nao decresce.")
    print("     Cota de terminacao conferida abaixo, por primo:")
    for p in PRIMOS_CONTROLE_BAIXO:
        # ponto fixo de carry_{i+1} = (rx + ry + carry_i) // (p - 1) com rx, ry <= p - 1
        c = 0
        for _ in range(64):
            c = (2 * (p - 1) + c) // (p - 1)
        print("       p = %-2d carry maximo do laco mutado converge para %d (finito) -> termina"
              % (p, c))
    print()
    print("     %-4s %-12s %-12s %-12s %-10s" % ("p", "divergencias", "denominador", "taxa", "no (0; 0,01)"))
    taxa_ok = True
    acusa_baixo = True
    for p in PRIMOS_CONTROLE_BAIXO:
        d = r["div_pm1"][p]
        den = r["pares_pm1"][p]
        taxa = d / den if den else float("nan")
        dentro = 0.0 < taxa < LIMITE_TAXA_BAIXA
        taxa_ok = taxa_ok and dentro
        acusa_baixo = acusa_baixo and d > 0
        print("     %-4d %-12d %-12d %-12.6f %-10s" % (p, d, den, taxa, "SIM" if dentro else "NAO"))
    print()
    for p in PRIMOS_CONTROLE_BAIXO:
        sd = r["saidas_pm1"][p]
        faixa = " ".join("v=%d:%d" % (v, sd[v]) for v in sorted(sd))
        mp = r["menor_pm1"][p]
        menor = "nenhum" if mp is None else "(n=%d, k=%d): divisao = %d, mutante = %d" % mp
        print("     p = %-2d saidas distintas = %d  [%s]" % (p, len(sd), faixa))
        print("            degenerado: %s" % ("SIM -- constante" if len(sd) == 1 else "nao"))
        print("            menor par divergente = %s" % menor)
    print()
    print("     ANOMALIA MEDIDA (T-086/e) -- sentido da divergencia e suporte.")
    print("     'suporte' = o predicado 'algum carry disparou', isto e, v > 0. Um")
    print("     comparador que so olhasse esse predicado nao veria este mutante.")
    print("     %-4s %-14s %-14s %-26s" % ("p", "mutante sobe", "mutante desce", "discordam em v > 0"))
    for p in PRIMOS_CONTROLE_BAIXO:
        print("     %-4d %-14d %-14d %-26d"
              % (p, r["sobe_pm1"][p], r["desce_pm1"][p], r["suporte_dif_pm1"][p]))
    print("     leitura: sobe + desce tem de reproduzir a coluna 'divergencias' acima.")
    print()

    print("     CONFRONTO com as contagens medidas por RES-T-083 e conferidas")
    print("     aritmeticamente por RC-T-083 (herdadas; nao medidas nesta rodada):")
    conferem = True
    for p in PRIMOS_CONTROLE_BAIXO:
        esp = T083_ESPERADO[p]
        obt = r["div_pm1"][p]
        den = r["pares_pm1"][p]
        bate = (obt == esp) and (den == T083_DENOMINADOR)
        conferem = conferem and bate
        print("       p = %-2d T-083: %d de %d   |   T-086: %d de %d   -> %s"
              % (p, esp, T083_DENOMINADOR, obt, den,
                 "CONFERE" if bate else "DIFERE"))
    print()

    print("[4] COMPARACAO REAL -- val_p verbatim de 12_kummer_single_carry.py")
    for p in PRIMOS:
        mp = r["menor_real"][p]
        menor = "nenhum" if mp is None else "(n=%d, k=%d): divisao = %d, carries = %d" % mp
        print("    p = %-2d pares comparados = %d  divergencias = %d  menor par divergente = %s"
              % (p, r["pares"][p], r["div_real"][p], menor))
    total_pares = sum(r["pares"].values())
    total_div = sum(r["div_real"].values())
    print("    total: %d pares, %d divergencias" % (total_pares, total_div))
    print("    contagem esperada da faixa declarada: %d por primo, %d no total -> %s"
          % (por_primo, total,
             "CONFERE" if (total_pares == total and
                           all(r["pares"][p] == por_primo for p in PRIMOS))
             else "NAO CONFERE"))
    print()

    print("[4b] DISTRIBUICAO DA VALORACAO -- contada sobre o lado (A), mesma faixa")
    for p in PRIMOS:
        d = r["dist"][p]
        tot = sum(d.values())
        nao_zero = tot - d.get(0, 0)
        faixa = " ".join("v=%d:%d" % (v, d[v]) for v in sorted(d))
        print("     p = %-2d %s" % (p, faixa))
        print("            pares com v > 0 = %d de %d ; valoracao maxima = %d"
              % (nao_zero, tot, max(d)))
    print()

    print("[5] VEREDITO DO CRITERIO DE MORTE")
    if total_div == 0:
        print("    nenhum par divergente em %d comparacoes." % total_pares)
        print("    primeira metade do criterio de morte: NAO acionada.")
        print("    segunda metade ('nenhum mutante nao degenerado construivel para p = 2'):")
        print("      NAO acionada -- %d candidato(s) apto(s), controle usado: %s"
              % (len(aptos), escolhido_rot.strip()))
        print("    ESTADO: passou")
    else:
        for p in PRIMOS:
            if r["menor_real"][p] is not None:
                n, k, a, b = r["menor_real"][p]
                print("    p = %-2d -> menor par divergente (n=%d, k=%d): divisao = %d, carries = %d"
                      % (p, n, k, a, b))
        print("    ESTADO: falhou (criterio de morte atingido)")
    print()

    print("[5b] VEREDITO DO CRITERIO DE MORTE DE T-086")
    print("     tres condicoes, todas literais do enunciado; a tarefa FALHA se qualquer")
    print("     uma disparar:")
    print("       (i)   a taxa em p=7 ou p=11 fora do intervalo aberto (0; 0,01) : %s"
          % ("nao disparou" if taxa_ok else "DISPAROU"))
    print("       (ii)  o comparador nao acusar divergencia alguma em algum dos dois: %s"
          % ("nao disparou" if acusa_baixo else "DISPAROU"))
    print("       (iii) as contagens absolutas diferirem de 13.320 e 3.690 em 1.982.700: %s"
          % ("nao disparou" if conferem else "DISPAROU"))
    morte_t086 = not (taxa_ok and acusa_baixo and conferem)
    print("     ESTADO T-086: %s" % ("falhou (criterio de morte atingido)" if morte_t086
                                     else "passou"))
    if not morte_t086:
        print("     Leitura permitida: o comparador acusa, em p=7 e p=11 e nesta faixa, um")
        print("     mutante de uma edicao cuja taxa e estritamente positiva e abaixo de 0,01.")
        print("     Nao se conclui nada sobre p=2, p=3, p=5, sobre outras faixas, nem sobre")
        print("     a hipotese de Kummer.")
    print()

    etapa_nao_comparavel()

    print("[7] CUSTO REAL DE PAREDE")
    t_parede = time.perf_counter() - t_parede_0
    print("    programa inteiro, do inicio ao fim: %.2f s (%.2f min)"
          % (t_parede, t_parede / 60.0))
    print("    passada principal (faixa inteira, 3 contadores x %d primos): %.2f s"
          % (len(PRIMOS), r["tempo"]))
    print("    metodo: time.perf_counter() em volta dos trechos.")
    print("    contraste declarado na instrucao da tarefa: 0,092 s, que sao de T-062")
    print("    (n <= 200, tres primos, 60.903 pares) e nao desta faixa.")
    print("    AVISO: este tempo nao e comparavel ao de T-064 -- outra maquina, outro")
    print("    interpretador, e um contador a mais (o de [3c]) na mesma passada.")
    if total_div != 0:
        return 1
    return 4 if morte_t086 else 0


if __name__ == "__main__":
    sys.exit(main())
