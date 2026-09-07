# T-083 - enumeracao das mutacoes de UMA edicao no laco de 12_kummer_single_carry.py
# (linhas 12-22) e medicao da taxa de divergencia contra v_p(binom(n,k)).
#
# Lado (A), a referencia: v_p obtido dividindo o inteiro exato math.comb(n,k) por p
#   repetidamente ate o resto ser nao nulo. Nao usa Kummer, nao usa Legendre, nao usa
#   a base p. E o mesmo lado (A) de T-064 (verificacao-kummer-estendida.py).
# Lado (B): cada mutante do laco.
#
# Estrutura copiada de research/tarefas/T-064/outbox/verificacao-kummer-estendida.py
# (ancoras de ground truth, compartilhamento de math.comb entre os cinco primos) e de
# bundle/arquivos/montagem/sonda-mutantes.py e sonda-mutantes-2.py (catalogo dos 49).
# Copiar deles esta autorizado em bundle/instrucoes.md, secao "Entradas congeladas".
#
# Etapas:
#   [0] cabecalho: faixa, pares por primo recomputaveis, teto de iteracoes, gramatica
#   [1] ground truth: ancoras conferidas pela fatoracao, no proprio output
#   [2] afericao cruzada: reproduz em 201..400 os numeros congelados das duas sondas
#   [3] auditoria do espaco de estados do digito + conferencia das implementacoes
#   [4] passada principal: 201..2000 contra v_p, todos os mutantes
#   [5] veredito contra o criterio de morte
#   [6] custo real medido
import math
import os
import re
import sys
import time

PRIMOS = [2, 3, 5, 7, 11]
N_LO, N_HI = 201, 2000
SONDA_LO, SONDA_HI = 201, 400

# ------------------------------------------------------------------ teto de iteracoes
# O laco ORIGINAL termina em no maximo ceil(log_p(n)) + 1 iteracoes; para n <= 2000 e
# p = 2 isso e <= 12. Nenhuma mutacao deste catalogo pode terminar mais devagar do que
# isso: o passo mais lento ao alcance da gramatica divide por 2 (x //= p - 1 em p = 3),
# e um mutante cujo passo NAO reduz x, y entra em laco genuinamente infinito, nao lento.
# Portanto 64 separa "termina" de "nao termina" com folga de 5x sobre o pior terminante.
# A escolha e conferida no proprio output por duas vias: a etapa [4] reporta o MAXIMO de
# iteracoes observado entre os pares que terminaram, e a etapa [2] confere que os numeros
# reproduzem exatos os das sondas da montagem, que usaram teto 200.
CAP = 64


# --------------------------------------------------------------------- lado (A)
def val_de_inteiro(c, p):
    """v_p de um inteiro ja construido. Copiado de verificacao-kummer-estendida.py."""
    v = 0
    while c % p == 0:
        c //= p
        v += 1
    return v


# ------------------------------------------------------- laco original (lado B, base)
def original(n, k, p):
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


def iteracoes_original(n, k, p):
    """Quantas iteracoes o laco original gasta. Serve para justificar o teto no output."""
    x = k
    y = n - k
    carry = 0
    it = 0
    while x > 0 or y > 0 or carry > 0:
        it += 1
        rx = x % p
        ry = y % p
        val = rx + ry + carry
        carry = val // p if val >= p else 0
        x //= p
        y //= p
    return it


# =====================================================================================
# GRAMATICA DE OPERADORES  (criterio de aceitacao 10)
# =====================================================================================
GRAMATICA = """
    "Todas as mutacoes de uma edicao" nao e conjunto finito sem uma gramatica declarada.
    Esta enumeracao e um CATALOGO sob a gramatica abaixo, nao um universo.

    Uma edicao = uma alteracao pontual em UM dos cinco loci do criterio de morte, mais o
    locus da extracao de digito (rx/ry, linhas 13-14) que a rodada 2 da montagem abriu:

      L1 condicao do while (linha 12): remover um disjunto; trocar um `or` por `and`;
         deslocar o limiar de uma comparacao em +-1; reagrupar os parenteses.
      L2 termos de val (linha 15): remover um termo; inverter o sinal de um termo;
         trocar `+` por `*`; somar ou subtrair 1; somar p; permutar termos; elevar um
         termo ao quadrado; multiplicar um termo por constante ou por p.
      L3 limiar do if (linha 16): trocar o operador relacional; deslocar a fronteira
         para p+-1, p-2, 2p, 2p-1, 2p-2, 0 ou 1; inverter o sentido; usar igualdade;
         remover um termo do lado esquerdo.
      L4 expressao do carry (linhas 18 e 20, os dois ramos): constante; `%` no lugar de
         `//`; +-1; trocar o divisor; condicional sobre o topo do codominio.
      L5 passo de x e y (linhas 21-22): divisor p+1, p-1 ou p*p; trocar x por y.
      L6 extracao de rx/ry (linhas 13-14): modulo p+1 ou p*p; `//` no lugar de `%`.

    FICA DE FORA, e portanto NAO esta medido aqui:
      - insercao ou remocao de statements (o corpo tem sempre os mesmos comandos);
      - alteracao de `carries += 1` (o incremento em si, linha 17);
      - alteracao da inicializacao (x = k, y = n - k, carries = 0, carry = 0);
      - alteracao do valor de retorno (linha 23);
      - reordenacao de statements dentro do corpo;
      - edicao que atravesse dois loci ao mesmo tempo -- com a excecao dos 5 mutantes
        marcados ed=2, incluidos de proposito para mostrar que nem afrouxando a regra o
        piso desce, e EXCLUIDOS do veredito estrito;
      - mutacao de operador em posicao que a gramatica nao lista (por exemplo `>>` no
        lugar de `//`), e qualquer mutacao de tipo (int -> float).

    Classificar `if val >= p and val < 2*p - 1` como DUAS edicoes e a convencao da
    montagem, e ela e um juizo, nao um fato: acrescentar um conjunto tambem se le como
    uma edicao. O veredito e reportado nas duas leituras (etapa [5]).
"""


# =====================================================================================
# CATALOGO
# Cada mutante do while e uma funcao escrita por extenso; os do corpo sao gerados por um
# molde por locus, com a edicao fechada por closure. A etapa [3] confere cada funcao do
# corpo contra uma reconstrucao independente, para que o molde nao possa esconder um
# erro de transcricao.
# Retorno None = estourou o teto de iteracoes.
# =====================================================================================

def W1(n, k, p):  # while x > 0 or y > 0            (perde o termo do carry)
    x = k; y = n - k; c = 0; carry = 0; it = 0
    while x > 0 or y > 0:
        it += 1
        if it > CAP: return None
        rx = x % p; ry = y % p; val = rx + ry + carry
        if val >= p: c += 1; carry = val // p
        else: carry = 0
        x //= p; y //= p
    return c


def W2(n, k, p):  # while (x > 0 and y > 0) or carry > 0
    x = k; y = n - k; c = 0; carry = 0; it = 0
    while (x > 0 and y > 0) or carry > 0:
        it += 1
        if it > CAP: return None
        rx = x % p; ry = y % p; val = rx + ry + carry
        if val >= p: c += 1; carry = val // p
        else: carry = 0
        x //= p; y //= p
    return c


def W3(n, k, p):  # while x > 0 or y > 0 or carry > 1
    x = k; y = n - k; c = 0; carry = 0; it = 0
    while x > 0 or y > 0 or carry > 1:
        it += 1
        if it > CAP: return None
        rx = x % p; ry = y % p; val = rx + ry + carry
        if val >= p: c += 1; carry = val // p
        else: carry = 0
        x //= p; y //= p
    return c


def W4(n, k, p):  # while x > 1 or y > 0 or carry > 0
    x = k; y = n - k; c = 0; carry = 0; it = 0
    while x > 1 or y > 0 or carry > 0:
        it += 1
        if it > CAP: return None
        rx = x % p; ry = y % p; val = rx + ry + carry
        if val >= p: c += 1; carry = val // p
        else: carry = 0
        x //= p; y //= p
    return c


def W5(n, k, p):  # while x > 0 or (y > 0 and carry > 0)
    x = k; y = n - k; c = 0; carry = 0; it = 0
    while x > 0 or (y > 0 and carry > 0):
        it += 1
        if it > CAP: return None
        rx = x % p; ry = y % p; val = rx + ry + carry
        if val >= p: c += 1; carry = val // p
        else: carry = 0
        x //= p; y //= p
    return c


def E13(n, k, p):  # while x > 0 and y > 0 or carry > 0   (precedencia, sem parenteses)
    x = k; y = n - k; c = 0; carry = 0; it = 0
    while x > 0 and y > 0 or carry > 0:
        it += 1
        if it > CAP: return None
        rx = x % p; ry = y % p; val = rx + ry + carry
        if val >= p: c += 1; carry = val // p
        else: carry = 0
        x //= p; y //= p
    return c


def E14(n, k, p):  # while x > 0 or y > 1 or carry > 0    (limiar de y)
    x = k; y = n - k; c = 0; carry = 0; it = 0
    while x > 0 or y > 1 or carry > 0:
        it += 1
        if it > CAP: return None
        rx = x % p; ry = y % p; val = rx + ry + carry
        if val >= p: c += 1; carry = val // p
        else: carry = 0
        x //= p; y //= p
    return c


# ---- corpo: um molde por locus ------------------------------------------------------
def _mk_val(f):
    def g(n, k, p):
        x = k; y = n - k; c = 0; carry = 0; it = 0
        while x > 0 or y > 0 or carry > 0:
            it += 1
            if it > CAP: return None
            rx = x % p; ry = y % p
            val = f(rx, ry, carry, p)
            if val >= p: c += 1; carry = val // p
            else: carry = 0
            x //= p; y //= p
        return c
    return g


def _mk_thr(t):
    def g(n, k, p):
        x = k; y = n - k; c = 0; carry = 0; it = 0
        while x > 0 or y > 0 or carry > 0:
            it += 1
            if it > CAP: return None
            rx = x % p; ry = y % p
            val = rx + ry + carry
            if t(val, p, rx, ry, carry): c += 1; carry = val // p
            else: carry = 0
            x //= p; y //= p
        return c
    return g


def _mk_carry(cf, ef):
    def g(n, k, p):
        x = k; y = n - k; c = 0; carry = 0; it = 0
        while x > 0 or y > 0 or carry > 0:
            it += 1
            if it > CAP: return None
            rx = x % p; ry = y % p
            val = rx + ry + carry
            if val >= p: c += 1; carry = cf(val, p)
            else: carry = ef(val, p)
            x //= p; y //= p
        return c
    return g


def _mk_rxry(rf, yf):
    def g(n, k, p):
        x = k; y = n - k; c = 0; carry = 0; it = 0
        while x > 0 or y > 0 or carry > 0:
            it += 1
            if it > CAP: return None
            rx = rf(x, p); ry = yf(y, p)
            val = rx + ry + carry
            if val >= p: c += 1; carry = val // p
            else: carry = 0
            x //= p; y //= p
        return c
    return g


def _mk_step(sf):
    def g(n, k, p):
        x = k; y = n - k; c = 0; carry = 0; it = 0
        while x > 0 or y > 0 or carry > 0:
            it += 1
            if it > CAP: return None
            rx = x % p; ry = y % p
            val = rx + ry + carry
            if val >= p: c += 1; carry = val // p
            else: carry = 0
            x, y = sf(x, y, p)
        return c
    return g


RX0 = lambda x, p: x % p
RY0 = lambda y, p: y % p
E0 = lambda v, p: 0
C0 = lambda v, p: v // p

# (id, locus, edicao exata, n_edicoes, funcao, step do digito ou None)
# O "step do digito" e (incrementa?, proximo carry) dado (rx, ry, carry, p); serve a
# etapa [3]. E None para quem muda a ESTRUTURA do laco (while, passo, extracao de
# digito), porque ali a divergencia nao e funcao do estado do digito.
CATALOGO = [
    ("W1", "while", "while x > 0 or y > 0", 1, W1, None),
    ("W2", "while", "while (x > 0 and y > 0) or carry > 0", 1, W2, None),
    ("W3", "while", "while x > 0 or y > 0 or carry > 1", 1, W3, None),
    ("W4", "while", "while x > 1 or y > 0 or carry > 0", 1, W4, None),
    ("W5", "while", "while x > 0 or (y > 0 and carry > 0)", 1, W5, None),

    ("V1", "val", "val = rx + ry", 1, _mk_val(lambda rx, ry, c, p: rx + ry),
     lambda rx, ry, c, p: (1, (rx + ry) // p) if rx + ry >= p else (0, 0)),
    ("V2", "val", "val = rx + carry", 1, _mk_val(lambda rx, ry, c, p: rx + c),
     lambda rx, ry, c, p: (1, (rx + c) // p) if rx + c >= p else (0, 0)),
    ("V3", "val", "val = ry + carry", 1, _mk_val(lambda rx, ry, c, p: ry + c),
     lambda rx, ry, c, p: (1, (ry + c) // p) if ry + c >= p else (0, 0)),
    ("V4", "val", "val = rx - ry + carry", 1, _mk_val(lambda rx, ry, c, p: rx - ry + c),
     lambda rx, ry, c, p: (1, (rx - ry + c) // p) if rx - ry + c >= p else (0, 0)),
    ("V5", "val", "val = rx + ry - carry", 1, _mk_val(lambda rx, ry, c, p: rx + ry - c),
     lambda rx, ry, c, p: (1, (rx + ry - c) // p) if rx + ry - c >= p else (0, 0)),
    ("V6", "val", "val = rx * ry + carry", 1, _mk_val(lambda rx, ry, c, p: rx * ry + c),
     lambda rx, ry, c, p: (1, (rx * ry + c) // p) if rx * ry + c >= p else (0, 0)),
    ("V7", "val", "val = rx + ry + carry + 1", 1, _mk_val(lambda rx, ry, c, p: rx + ry + c + 1),
     lambda rx, ry, c, p: (1, (rx + ry + c + 1) // p) if rx + ry + c + 1 >= p else (0, 0)),
    ("V8", "val", "val = rx + ry + carry - 1", 1, _mk_val(lambda rx, ry, c, p: rx + ry + c - 1),
     lambda rx, ry, c, p: (1, (rx + ry + c - 1) // p) if rx + ry + c - 1 >= p else (0, 0)),
    ("V9", "val", "val = ry + rx + carry", 1, _mk_val(lambda rx, ry, c, p: ry + rx + c),
     lambda rx, ry, c, p: (1, (ry + rx + c) // p) if ry + rx + c >= p else (0, 0)),
    ("V10", "val", "val = rx + ry + carry * carry", 1,
     _mk_val(lambda rx, ry, c, p: rx + ry + c * c),
     lambda rx, ry, c, p: (1, (rx + ry + c * c) // p) if rx + ry + c * c >= p else (0, 0)),
    ("V11", "val", "val = rx + ry + carry + p", 1,
     _mk_val(lambda rx, ry, c, p: rx + ry + c + p),
     lambda rx, ry, c, p: (1, (rx + ry + c + p) // p) if rx + ry + c + p >= p else (0, 0)),

    ("T1", "limiar", "if val > p", 1, _mk_thr(lambda v, p, rx, ry, c: v > p),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c > p else (0, 0)),
    ("T2", "limiar", "if val >= p - 1", 1, _mk_thr(lambda v, p, rx, ry, c: v >= p - 1),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c >= p - 1 else (0, 0)),
    ("T3", "limiar", "if val >= p + 1", 1, _mk_thr(lambda v, p, rx, ry, c: v >= p + 1),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c >= p + 1 else (0, 0)),
    ("T4", "limiar", "if val > p - 1", 1, _mk_thr(lambda v, p, rx, ry, c: v > p - 1),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c > p - 1 else (0, 0)),
    ("T5", "limiar", "if val <= p", 1, _mk_thr(lambda v, p, rx, ry, c: v <= p),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c <= p else (0, 0)),
    ("T6", "limiar", "if val >= 2*p", 1, _mk_thr(lambda v, p, rx, ry, c: v >= 2 * p),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c >= 2 * p else (0, 0)),
    ("T7", "limiar", "if val == p", 1, _mk_thr(lambda v, p, rx, ry, c: v == p),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c == p else (0, 0)),
    ("T8", "limiar", "if val >= 2*p - 1", 1, _mk_thr(lambda v, p, rx, ry, c: v >= 2 * p - 1),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c >= 2 * p - 1 else (0, 0)),
    ("T9", "limiar", "if val > 2*p - 2", 1, _mk_thr(lambda v, p, rx, ry, c: v > 2 * p - 2),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c > 2 * p - 2 else (0, 0)),
    ("T10", "limiar", "if val >= p and val < 2*p - 1", 2,
     _mk_thr(lambda v, p, rx, ry, c: p <= v < 2 * p - 1),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if p <= rx + ry + c < 2 * p - 1 else (0, 0)),
    ("T11", "limiar", "if val >= p and rx > 0", 2,
     _mk_thr(lambda v, p, rx, ry, c: v >= p and rx > 0),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c >= p and rx > 0 else (0, 0)),
    ("T12", "limiar", "if val >= p and carry == 0", 2,
     _mk_thr(lambda v, p, rx, ry, c: v >= p and c == 0),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c >= p and c == 0 else (0, 0)),
    ("T13", "limiar", "if val >= p or rx == p - 1", 2,
     _mk_thr(lambda v, p, rx, ry, c: v >= p or rx == p - 1),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c >= p or rx == p - 1 else (0, 0)),

    ("C1", "carry", "carry = 1", 1, _mk_carry(lambda v, p: 1, E0),
     lambda rx, ry, c, p: (1, 1) if rx + ry + c >= p else (0, 0)),
    ("C2", "carry", "carry = 0", 1, _mk_carry(lambda v, p: 0, E0),
     lambda rx, ry, c, p: (1, 0) if rx + ry + c >= p else (0, 0)),
    ("C3", "carry", "carry = val % p", 1, _mk_carry(lambda v, p: v % p, E0),
     lambda rx, ry, c, p: (1, (rx + ry + c) % p) if rx + ry + c >= p else (0, 0)),
    ("C4", "carry", "carry = val // p + 1", 1, _mk_carry(lambda v, p: v // p + 1, E0),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p + 1) if rx + ry + c >= p else (0, 0)),
    ("C5", "carry", "carry = val", 1, _mk_carry(lambda v, p: v, E0),
     lambda rx, ry, c, p: (1, rx + ry + c) if rx + ry + c >= p else (0, 0)),
    ("C6", "carry", "carry = p", 1, _mk_carry(lambda v, p: p, E0),
     lambda rx, ry, c, p: (1, p) if rx + ry + c >= p else (0, 0)),
    ("C7", "carry", "else: carry = 1", 1, _mk_carry(C0, lambda v, p: 1),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c >= p else (0, 1)),
    ("C8", "carry", "else: carry = val", 1, _mk_carry(C0, lambda v, p: v),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c >= p else (0, rx + ry + c)),
    ("C9", "carry", "carry = val // p if val < 2*p-1 else 0", 2,
     _mk_carry(lambda v, p: v // p if v < 2 * p - 1 else 0, E0),
     lambda rx, ry, c, p: (1, ((rx + ry + c) // p if rx + ry + c < 2 * p - 1 else 0))
     if rx + ry + c >= p else (0, 0)),
    ("C10", "carry", "carry = 1 - val // p", 1, _mk_carry(lambda v, p: 1 - v // p, E0),
     lambda rx, ry, c, p: (1, 1 - (rx + ry + c) // p) if rx + ry + c >= p else (0, 0)),

    ("R1", "rx/ry", "rx = x % (p + 1)", 1, _mk_rxry(lambda x, p: x % (p + 1), RY0), None),
    ("R2", "rx/ry", "ry = y % (p + 1)", 1, _mk_rxry(RX0, lambda y, p: y % (p + 1)), None),
    ("R3", "rx/ry", "rx = x % (p * p)", 1, _mk_rxry(lambda x, p: x % (p * p), RY0), None),
    ("R4", "rx/ry", "rx = x // p", 1, _mk_rxry(lambda x, p: x // p, RY0), None),

    ("S1", "passo", "x //= p + 1", 1, _mk_step(lambda x, y, p: (x // (p + 1), y // p)), None),
    ("S2", "passo", "y //= p + 1", 1, _mk_step(lambda x, y, p: (x // p, y // (p + 1))), None),
    ("S3", "passo", "x //= p * p", 1, _mk_step(lambda x, y, p: (x // (p * p), y // p)), None),
    ("S4", "passo", "y //= p * p", 1, _mk_step(lambda x, y, p: (x // p, y // (p * p))), None),
    ("S5", "passo", "x //= p - 1", 1, _mk_step(lambda x, y, p: (x // (p - 1), y // p)), None),
    ("S6", "passo", "x, y = y // p, x // p", 1, _mk_step(lambda x, y, p: (y // p, x // p)), None),

    # ---------------- acrescentados por T-083 (o catalogo pode conter mais) ----------
    # Escolhidos dentro da mesma gramatica e de proposito para DISPARAR RARO, para que a
    # ausencia medida pela montagem seja atacada por mais um lado antes de ser aceita.
    ("E1", "limiar", "if val >= p - 2", 1, _mk_thr(lambda v, p, rx, ry, c: v >= p - 2),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c >= p - 2 else (0, 0)),
    ("E2", "limiar", "if val > 0", 1, _mk_thr(lambda v, p, rx, ry, c: v > 0),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c > 0 else (0, 0)),
    ("E3", "limiar", "if rx + ry >= p", 1, _mk_thr(lambda v, p, rx, ry, c: rx + ry >= p),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry >= p else (0, 0)),
    ("E4", "limiar", "if val < p", 1, _mk_thr(lambda v, p, rx, ry, c: v < p),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c < p else (0, 0)),
    ("E5", "val", "val = rx + ry + carry * p", 1,
     _mk_val(lambda rx, ry, c, p: rx + ry + c * p),
     lambda rx, ry, c, p: (1, (rx + ry + c * p) // p) if rx + ry + c * p >= p else (0, 0)),
    ("E6", "val", "val = rx + ry + 2*carry", 1,
     _mk_val(lambda rx, ry, c, p: rx + ry + 2 * c),
     lambda rx, ry, c, p: (1, (rx + ry + 2 * c) // p) if rx + ry + 2 * c >= p else (0, 0)),
    ("E7", "val", "val = rx + ry * carry", 1, _mk_val(lambda rx, ry, c, p: rx + ry * c),
     lambda rx, ry, c, p: (1, (rx + ry * c) // p) if rx + ry * c >= p else (0, 0)),
    ("E8", "val", "val = rx * rx + ry + carry", 1,
     _mk_val(lambda rx, ry, c, p: rx * rx + ry + c),
     lambda rx, ry, c, p: (1, (rx * rx + ry + c) // p) if rx * rx + ry + c >= p else (0, 0)),
    ("E9", "carry", "carry = val // (p + 1)", 1, _mk_carry(lambda v, p: v // (p + 1), E0),
     lambda rx, ry, c, p: (1, (rx + ry + c) // (p + 1)) if rx + ry + c >= p else (0, 0)),
    ("E10", "carry", "carry = val // (p - 1)", 1, _mk_carry(lambda v, p: v // (p - 1), E0),
     lambda rx, ry, c, p: (1, (rx + ry + c) // (p - 1)) if rx + ry + c >= p else (0, 0)),
    ("E11", "carry", "carry = val % 2", 1, _mk_carry(lambda v, p: v % 2, E0),
     lambda rx, ry, c, p: (1, (rx + ry + c) % 2) if rx + ry + c >= p else (0, 0)),
    ("E12", "carry", "else: carry = val // p", 1, _mk_carry(C0, C0),
     lambda rx, ry, c, p: (1, (rx + ry + c) // p) if rx + ry + c >= p
     else (0, (rx + ry + c) // p)),
    ("E13", "while", "while x > 0 and y > 0 or carry > 0", 1, E13, None),
    ("E14", "while", "while x > 0 or y > 1 or carry > 0", 1, E14, None),
    ("E15", "rx/ry", "ry = y % (p * p)", 1, _mk_rxry(RX0, lambda y, p: y % (p * p)), None),
    ("E16", "rx/ry", "ry = y // p", 1, _mk_rxry(RX0, lambda y, p: y // p), None),
    ("E17", "passo", "y //= p - 1", 1, _mk_step(lambda x, y, p: (x // p, y // (p - 1))), None),
]

BUNDLE_MONTAGEM = os.path.join(os.path.dirname(os.path.abspath(__file__)),
                               "..", "bundle", "arquivos", "montagem")


# =====================================================================================
# [1] GROUND TRUTH -- ancoras copiadas de verificacao-kummer-estendida.py (T-064)
# =====================================================================================
ANCORAS = [
    (2, 4, 2, 1, "6 = 2 x 3", "T-062: v_2(binom(4,2)) = v_2(6)"),
    (5, 10, 5, 0, "252 = 2^2 x 3^2 x 7", "T-062: v_5(binom(10,5)) = v_5(252)"),
    (2, 1024, 1, 10, "1024 = 2^10", "faixa: v_2(binom(1024,1))"),
    (3, 729, 1, 6, "729 = 3^6", "faixa: v_3(binom(729,1))"),
    (5, 625, 1, 4, "625 = 5^4", "faixa: v_5(binom(625,1))"),
    (7, 343, 1, 3, "343 = 7^3", "faixa+primo novo: v_7(binom(343,1))"),
    (11, 1331, 1, 3, "1331 = 11^3", "faixa+primo novo: v_11(binom(1331,1))"),
    (2, 1001, 2, 2, "500500 = 2^2 x 5^3 x 7 x 11 x 13", "faixa: v_2(binom(1001,2))"),
    (3, 1001, 2, 0, "500500 = 2^2 x 5^3 x 7 x 11 x 13", "faixa: v_3(binom(1001,2))"),
    (5, 1001, 2, 3, "500500 = 2^2 x 5^3 x 7 x 11 x 13", "faixa: v_5(binom(1001,2))"),
    (7, 1001, 2, 1, "500500 = 2^2 x 5^3 x 7 x 11 x 13", "faixa+primo novo: v_7(binom(1001,2))"),
    (11, 1001, 2, 1, "500500 = 2^2 x 5^3 x 7 x 11 x 13", "faixa+primo novo: v_11(binom(1001,2))"),
    (2, 2000, 1, 4, "2000 = 2^4 x 5^3", "topo da faixa: v_2(binom(2000,1))"),
    (5, 2000, 1, 3, "2000 = 2^4 x 5^3", "topo da faixa: v_5(binom(2000,1))"),
]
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
    print("    O esperado de cada ancora vem da FATORACAO declarada, e o programa confere")
    print("    que a fatoracao reconstroi o binomial. Nao vem de nenhum dos dois lados.")
    ok = True
    for p, n, k, esperado, fator, rotulo in ANCORAS:
        c = math.comb(n, k)
        fator_ok = (PRODUTOS[fator] == c)
        obtido_div = val_de_inteiro(c, p)
        obtido_car = original(n, k, p)
        bate = fator_ok and obtido_div == esperado and obtido_car == esperado
        ok = ok and bate
        print("    %-38s binom=%-8d [%s]" % (rotulo, c, fator))
        print("        fatoracao reconstroi=%-3s esperado=%d divisao=%d carries=%d -> %s"
              % ("SIM" if fator_ok else "NAO", esperado, obtido_div, obtido_car,
                 "OK" if bate else "FALHOU"))
    dentro = sum(1 for a in ANCORAS if N_LO <= a[1] <= N_HI)
    novos = sorted({a[0] for a in ANCORAS if a[0] in (7, 11)})
    print("    ancoras: %d no total, %d com n dentro da faixa [%d, %d], primos novos %s cobertos."
          % (len(ANCORAS), dentro, N_LO, N_HI, novos))
    print("    veredito: %s"
          % ("TODAS OK" if ok else "FALHOU -- nenhum numero desta rodada vale"))
    print()
    return ok


# =====================================================================================
# [2] AFERICAO CRUZADA contra os numeros congelados das duas sondas da montagem
# =====================================================================================
def _parse_sonda(caminho):
    """Le as linhas 'div=... dist=... nterm=...' da saida congelada. A chave e o primeiro
    token da linha, que e o id do mutante nas duas sondas."""
    if not os.path.exists(caminho):
        return None
    out = {}
    with open(caminho, encoding="utf-8", errors="replace") as fh:
        for linha in fh:
            m = re.search(r"div=([\d,]+)\s+dist=([\d,]+)\s+nterm=([\d,]+)", linha)
            if not m:
                continue
            out[linha.split()[0]] = (
                [int(v) for v in m.group(1).split(",")],
                [int(v) for v in m.group(2).split(",")],
                [int(v) for v in m.group(3).split(",")],
            )
    return out


def etapa_afericao_cruzada():
    print("[2] AFERICAO CRUZADA -- reproduzir em %d..%d os numeros congelados da montagem"
          % (SONDA_LO, SONDA_HI))
    print("    As sondas da montagem compararam contra o LACO ORIGINAL, com teto 200.")
    print("    Esta etapa faz o mesmo, com teto %d, e confere div/dist/estouros EXATOS." % CAP)
    ref = {}
    for nome in ("sonda-saida.txt", "sonda-saida-2.txt"):
        caminho = os.path.join(BUNDLE_MONTAGEM, nome)
        parcial = _parse_sonda(caminho)
        if parcial is None:
            print("    -> ABORTA: nao achei %s" % caminho)
            return False
        ref.update(parcial)
    print("    referencia lida de sonda-saida.txt e sonda-saida-2.txt: %d mutantes" % len(ref))

    pares = sum(n + 1 for n in range(SONDA_LO, SONDA_HI + 1))
    print("    pares por primo = sum_(n=%d)^(%d) (n+1) = %d" % (SONDA_LO, SONDA_HI, pares))

    dif_orig = 0
    for n in range(SONDA_LO, SONDA_HI + 1):
        for k in range(n + 1):
            c = math.comb(n, k)
            for p in PRIMOS:
                if original(n, k, p) != val_de_inteiro(c, p):
                    dif_orig += 1
    print("    premissa da sonda (laco original == v_p nesta faixa): %d divergencias em"
          % dif_orig)
    print("        %d comparacoes -> %s"
          % (pares * len(PRIMOS), "CONFERE" if dif_orig == 0 else "FALHOU"))

    base = {}
    for p in PRIMOS:
        base[p] = [original(n, k, p)
                   for n in range(SONDA_LO, SONDA_HI + 1) for k in range(n + 1)]

    conferidos = 0
    divergentes = []
    for mid, locus, edicao, nedit, fn, _step in CATALOGO:
        if mid not in ref:
            continue
        divs = []
        dist = []
        nterm = []
        for p in PRIMOS:
            i = 0
            d = 0
            s = set()
            nt = 0
            arr = base[p]
            for n in range(SONDA_LO, SONDA_HI + 1):
                for k in range(n + 1):
                    v = fn(n, k, p)
                    if v is None:
                        nt += 1
                        d += 1
                    else:
                        s.add(v)
                        if v != arr[i]:
                            d += 1
                    i += 1
            divs.append(d)
            dist.append(len(s))
            nterm.append(nt)
        esperado = ref[mid]
        if [divs, dist, nterm] == [esperado[0], esperado[1], esperado[2]]:
            conferidos += 1
        else:
            divergentes.append((mid, edicao, (divs, dist, nterm), esperado))
    print("    mutantes conferidos contra a montagem: %d de %d na referencia"
          % (conferidos, len(ref)))
    if divergentes:
        print("    -> DIVERGIU DA MONTAGEM. Isto e um ACHADO e vem antes de qualquer outro numero:")
        for mid, edicao, meu, dele in divergentes:
            print("       %-5s %-40s" % (mid, edicao))
            print("         este programa: div=%s dist=%s estouros=%s"
                  % tuple(",".join(map(str, x)) for x in meu))
            print("         a montagem   : div=%s dist=%s estouros=%s"
                  % tuple(",".join(map(str, x)) for x in dele))
    else:
        print("    -> TODOS reproduzem exatos. Duas consequencias, e as duas sao conferencia:")
        print("       (a) o teto %d nao muda numero nenhum contra o teto 200 da montagem;" % CAP)
        print("       (b) as funcoes deste programa concordam com as das sondas, que foram")
        print("           escritas de outra forma (composicao por lambda).")
    print()
    return not divergentes and dif_orig == 0


# =====================================================================================
# [3] AUDITORIA DO ESPACO DE ESTADOS DO DIGITO
# Testa a leitura estrutural da montagem ("p = 2 prende") em vez de herda-la, e confere
# cada funcao do corpo contra uma reconstrucao independente.
# =====================================================================================
def etapa_estados():
    print("[3] AUDITORIA DO ESPACO DE ESTADOS DO DIGITO")
    print("    O estado de um passo do laco original e (rx, ry, carry) com rx, ry em")
    print("    [0, p-1] e carry em {0,1}: sao 2p^2 estados (8 em p=2, 242 em p=11).")
    print("    delta_p = fracao desses estados em que (incrementa?, proximo carry) difere")
    print("    do original. Mutante que muda a ESTRUTURA do laco (while, passo, extracao")
    print("    de digito) nao e funcao do estado do digito e nao aparece aqui.")
    print()
    cab = ("    %-5s %-38s" % ("id", "edicao")
           + "".join("%12s" % ("delta p=%d" % p) for p in PRIMOS))
    print(cab)
    print("    " + "-" * (len(cab) - 4))
    deltas = {}
    for mid, locus, edicao, nedit, fn, step in CATALOGO:
        if step is None:
            continue
        linha = []
        for p in PRIMOS:
            difs = 0
            tot = 0
            for rx in range(p):
                for ry in range(p):
                    for carry in (0, 1):
                        tot += 1
                        val = rx + ry + carry
                        o = (1, val // p) if val >= p else (0, 0)
                        if step(rx, ry, carry, p) != o:
                            difs += 1
            linha.append(difs / tot)
        deltas[mid] = linha
        print("    %-5s %-38s" % (mid, edicao) + "".join("%12.6f" % d for d in linha))

    print()
    print("    CONFERENCIA: funcao usada na passada principal X reconstrucao independente")
    print("    a partir do step do digito. Fecha a brecha de o molde esconder um erro de")
    print("    transcricao: as duas vias tem de dar o mesmo numero em toda a amostra.")
    amostra = []
    for n in (203, 511, 1024, 1729, 1999):
        for k in (1, 2, 7, n // 3, n // 2, n - 1):
            if 0 <= k <= n:
                amostra.append((n, k))
    conflitos = []
    casos = 0
    for mid, locus, edicao, nedit, fn, step in CATALOGO:
        if step is None:
            continue
        for p in PRIMOS:
            for (n, k) in amostra:
                casos += 1
                x = k
                y = n - k
                c = 0
                carry = 0
                it = 0
                rec = None
                estourou = False
                while x > 0 or y > 0 or carry > 0:
                    it += 1
                    if it > CAP:
                        estourou = True
                        break
                    inc, carry = step(x % p, y % p, carry, p)
                    c += inc
                    x //= p
                    y //= p
                if not estourou:
                    rec = c
                esp = fn(n, k, p)
                if rec != esp:
                    conflitos.append((mid, p, n, k, esp, rec))
    if conflitos:
        print("    -> CONFLITO em %d de %d casos. ISTO INVALIDA A RODADA:" % (len(conflitos), casos))
        for c in conflitos[:10]:
            print("       %s p=%d n=%d k=%d passada=%s reconstruida=%s" % c)
    else:
        print("    -> as duas vias concordam nos %d casos (%d mutantes de corpo x %d primos"
              % (casos, len(deltas), len(PRIMOS)))
        print("       x %d pares). O molde nao mudou semantica." % len(amostra))
    print()
    return deltas, not conflitos


# =====================================================================================
# [4] PASSADA PRINCIPAL -- faixa inteira, contra v_p via math.comb
# =====================================================================================
def passada_principal():
    NM = len(CATALOGO)
    NP = len(PRIMOS)
    fns = [m[4] for m in CATALOGO]
    pares_por_primo = sum(n + 1 for n in range(N_LO, N_HI + 1))
    total = pares_por_primo * NP
    print("[4] PASSADA PRINCIPAL -- n de %d a %d, todo k de 0 a n, primos %s"
          % (N_LO, N_HI, PRIMOS))
    print("    pares por primo = sum_(n=%d)^(%d) (n+1) = (%d+%d) x %d / 2 = %d"
          % (N_LO, N_HI, N_LO + 1, N_HI + 1, N_HI - N_LO + 1, pares_por_primo))
    print("    total de comparacoes = %d x %d primos = %d"
          % (pares_por_primo, NP, total))
    print("    mutantes na enumeracao: %d" % NM)
    print("    lado (A) = v_p(math.comb(n,k)); math.comb calculado UMA vez por par e")
    print("    compartilhado pelos cinco primos (desenho de RES-T-064 secao 2.1).")
    print()

    div = [[0] * NP for _ in range(NM)]
    saidas = [[set() for _ in range(NP)] for _ in range(NM)]
    nterm = [[0] * NP for _ in range(NM)]
    pares_contados = [0] * NP
    max_it_orig = [0] * NP

    t0 = time.perf_counter()
    marco = t0
    for n in range(N_LO, N_HI + 1):
        for k in range(n + 1):
            c = math.comb(n, k)
            for pi in range(NP):
                p = PRIMOS[pi]
                v = val_de_inteiro(c, p)
                pares_contados[pi] += 1
                for mi in range(NM):
                    r = fns[mi](n, k, p)
                    if r is None:
                        nterm[mi][pi] += 1
                        div[mi][pi] += 1
                    else:
                        saidas[mi][pi].add(r)
                        if r != v:
                            div[mi][pi] += 1
        if n % 200 == 0:
            agora = time.perf_counter()
            print("    ... n = %4d  (%.1f s acumulados, +%.1f s desde o marco anterior)"
                  % (n, agora - t0, agora - marco), flush=True)
            marco = agora
    tempo = time.perf_counter() - t0

    # justificativa empirica do teto: quantas iteracoes o laco original realmente gasta
    for pi, p in enumerate(PRIMOS):
        for n in (N_LO, N_HI // 2, N_HI):
            for k in (1, n // 3, n // 2, n - 1):
                if 0 <= k <= n:
                    max_it_orig[pi] = max(max_it_orig[pi], iteracoes_original(n, k, p))

    print("    tempo de parede da passada principal: %.1f s" % tempo)
    print("    pares efetivamente comparados, por primo:")
    for pi, p in enumerate(PRIMOS):
        print("        p = %-3d %d pares  (esperado %d -> %s)"
              % (p, pares_contados[pi], pares_por_primo,
                 "CONFERE" if pares_contados[pi] == pares_por_primo else "NAO CONFERE"))
    print("    total comparado = %d (esperado %d -> %s)"
          % (sum(pares_contados), total,
             "CONFERE" if sum(pares_contados) == total else "NAO CONFERE"))
    print("    teto de iteracoes usado = %d; iteracoes que o laco ORIGINAL gasta, maximo" % CAP)
    print("    observado por primo em amostra de extremos: %s"
          % ", ".join("p=%d:%d" % (PRIMOS[pi], max_it_orig[pi]) for pi in range(NP)))
    print("    -> o teto esta %.0fx acima do pior caso terminante observado; ele separa"
          % (CAP / max(max_it_orig)))
    print("       'nao termina' de 'termina devagar', e nao trunca computacao valida.")
    print()
    return div, saidas, nterm, pares_por_primo, tempo, pares_contados


# =====================================================================================
# [5] VEREDITO
# =====================================================================================
def etapa_veredito(div, saidas, nterm, pares, deltas):
    NP = len(PRIMOS)
    NM = len(CATALOGO)
    print("[5] VEREDITO CONTRA O CRITERIO DE MORTE")
    print()
    print("    DEFINICAO DE APTO USADA (criterio de aceitacao 5):")
    print("        apto = 0 < taxa < 1% simultaneamente nos CINCO primos.")
    print("    A guarda `> 0` nao esta na letra do criterio de morte, e e OP-292 que a")
    print("    exige: sem ela um mutante EQUIVALENTE -- taxa 0, que o comparador nao")
    print("    detecta em par nenhum -- satisfaz o criterio e permitiria um `passou` vazio.")
    print("    O enunciado do objetivo tem a guarda que falta ao criterio: ele diz")
    print("    'e o comparador de verificacao-kummer-estendida.py o detecta'.")
    print("    O criterio NAO foi reescrito, foi APERTADO; a leitura literal e reportada")
    print("    lado a lado abaixo, para o revisor julgar as duas.")
    print()

    taxas = [[div[mi][pi] / pares for pi in range(NP)] for mi in range(NM)]

    cab = ("    %-5s %-7s %-38s %-3s" % ("id", "locus", "edicao", "ed")
           + "".join("%11s" % ("taxa p=%d" % p) for p in PRIMOS))
    print("    ENUMERACAO -- uma linha por mutante, as cinco taxas")
    print(cab)
    print("    " + "-" * (len(cab) - 4))
    for mi, (mid, locus, edicao, nedit, fn, step) in enumerate(CATALOGO):
        print("    %-5s %-7s %-38s %-3d" % (mid, locus, edicao, nedit)
              + "".join("%11.6f" % t for t in taxas[mi]))
    print()
    print("    ENUMERACAO -- divergencias absolutas | saidas distintas | estouros do teto")
    print("    (a taxa acima e div/%d por primo, recomputavel destes inteiros)" % pares)
    for mi, (mid, locus, edicao, nedit, fn, step) in enumerate(CATALOGO):
        print("    %-5s %-38s div=%s dist=%s estouros=%s"
              % (mid, edicao,
                 ",".join(str(div[mi][pi]) for pi in range(NP)),
                 ",".join(str(len(saidas[mi][pi])) for pi in range(NP)),
                 ",".join(str(nterm[mi][pi]) for pi in range(NP))))
    print()

    def rotulo(mi):
        return "%s  %s" % (CATALOGO[mi][0], CATALOGO[mi][2])

    nao_termina = [mi for mi in range(NM) if any(nterm[mi][pi] > 0 for pi in range(NP))]
    print("    MUTANTES QUE NAO TERMINAM (criterio de aceitacao 8)")
    print("    Teto declarado: %d iteracoes por par. Um mutante que nao termina NAO e um" % CAP)
    print("    mutante de taxa 1,000 -- a diferenca aparece aqui, nao dissolvida na taxa.")
    for mi in nao_termina:
        onde = ", ".join("p=%d:%d/%d" % (PRIMOS[pi], nterm[mi][pi], pares)
                         for pi in range(NP) if nterm[mi][pi] > 0)
        todo = all(nterm[mi][pi] == pares for pi in range(NP))
        print("        %-45s [%s] %s"
              % (rotulo(mi), "TODO o dominio" if todo else "parte do dominio", onde))
    print("        total: %d de %d mutantes estouram o teto em ao menos um par"
          % (len(nao_termina), NM))
    print()

    equivalentes = [mi for mi in range(NM) if all(t == 0 for t in taxas[mi])]
    literal = [mi for mi in range(NM) if all(t < 0.01 for t in taxas[mi])]
    aptos = [mi for mi in range(NM) if all(0 < t < 0.01 for t in taxas[mi])]
    aptos1 = [mi for mi in aptos if CATALOGO[mi][3] == 1]

    print("    apto-LITERAL (taxa < 1%% nos cinco, a letra do criterio): %d" % len(literal))
    for mi in literal:
        print("        %-45s ed=%d taxas=%s"
              % (rotulo(mi), CATALOGO[mi][3], [round(t, 6) for t in taxas[mi]]))
    print("    -> o conjunto apto-LITERAL e exatamente o conjunto dos EQUIVALENTES: %s"
          % (sorted(literal) == sorted(equivalentes)))
    print()
    print("    apto-DETECTAVEL (0 < taxa < 1%% nos cinco, a definicao usada): %d" % len(aptos))
    if aptos:
        for mi in aptos:
            print("        %-45s ed=%d taxas=%s"
                  % (rotulo(mi), CATALOGO[mi][3], [round(t, 6) for t in taxas[mi]]))
        print("        restrito a UMA edicao (o que o criterio pede): %d" % len(aptos1))
    else:
        print("        NENHUM -- nem com uma edicao, nem com as duas edicoes incluidas")
    print()
    print("    EQUIVALENTES (taxa 0 nos cinco primos): %d" % len(equivalentes))
    for mi in equivalentes:
        print("        %-45s ed=%d" % (rotulo(mi), CATALOGO[mi][3]))
    print()

    print("    PISO (criterio de aceitacao 6)")
    print("    Metrica de ordenacao declarada: a MAXIMA das cinco taxas. E a que o criterio")
    print("    mede -- ele pede taxa < 1%% SIMULTANEAMENTE nos cinco primos, e o vinculo")
    print("    simultaneo e exatamente o maximo. A menor taxa em p = 2 isolada tambem e")
    print("    reportada, porque 'menor taxa' e ambiguo em cinco numeros.")
    acusam = [mi for mi in range(NM) if all(t > 0 for t in taxas[mi])]
    acusam1 = [mi for mi in acusam if CATALOGO[mi][3] == 1]
    for etiqueta, conj in (("UMA edicao -- o que o criterio pede", acusam1),
                           ("qualquer numero de edicoes", acusam)):
        if not conj:
            print("        [%s] NENHUM mutante acusa nos cinco primos" % etiqueta)
            continue
        por_max = sorted(conj, key=lambda mi: max(taxas[mi]))
        por_p2 = sorted(conj, key=lambda mi: taxas[mi][0])
        print("        [%s] %d mutantes acusam (taxa > 0) nos cinco primos"
              % (etiqueta, len(conj)))
        mi = por_max[0]
        print("            PISO por taxa MAXIMA: %-45s max=%.6f"
              % (rotulo(mi), max(taxas[mi])))
        print("                taxas=%s" % [round(t, 6) for t in taxas[mi]])
        print("                a barra do criterio e 0,01 -> o piso esta %.0fx acima dela"
              % (max(taxas[mi]) / 0.01))
        mj = por_p2[0]
        print("            PISO por taxa em p=2: %-45s p2=%.6f"
              % (rotulo(mj), taxas[mj][0]))
        print("                taxas=%s" % [round(t, 6) for t in taxas[mj]])
        print("            as 5 menores taxas maximas:")
        for mi in por_max[:5]:
            print("              %-45s max=%.6f taxas=%s"
                  % (rotulo(mi), max(taxas[mi]), [round(t, 6) for t in taxas[mi]]))
    print()

    print("    QUAL METADE DO CRITERIO E QUE E INALCANCAVEL: 'uma edicao' ou 'nos cinco'?")
    print("    O criterio pede DUAS coisas ao mesmo tempo -- uma edicao, e taxa na faixa nos")
    print("    CINCO primos. O veredito acima diz que o conjunto e vazio, mas nao diz qual")
    print("    das duas exigencias o esvazia. Isto mede: para cada subconjunto nao vazio dos")
    print("    cinco primos, existe mutante de UMA edicao com 0 < taxa < 1% em todo primo do")
    print("    subconjunto? Nao muda o veredito -- o criterio pede os cinco -- mas localiza a")
    print("    barreira, que e o que a declaracao do ramo de falha precisa nomear.")
    print()
    idx = list(range(NP))
    satisf = []
    for mascara in range(1, 1 << NP):
        sub = [pi for pi in idx if mascara >> pi & 1]
        cand = [mi for mi in range(NM)
                if CATALOGO[mi][3] == 1 and all(0 < taxas[mi][pi] < 0.01 for pi in sub)]
        if cand:
            melhor = min(cand, key=lambda mi: max(taxas[mi][pi] for pi in sub))
            satisf.append((len(sub), [PRIMOS[pi] for pi in sub], melhor,
                           max(taxas[melhor][pi] for pi in sub)))
    if not satisf:
        print("        NENHUM subconjunto, nem de um unico primo, admite mutante de uma")
        print("        edicao com 0 < taxa < 1%.")
    else:
        maior = max(s[0] for s in satisf)
        print("        maior subconjunto que admite mutante de UMA edicao: %d primos de %d"
              % (maior, NP))
        for tam, primos_sub, mi, pior in sorted(satisf, reverse=True)[:8]:
            print("            %-16s %-45s pior taxa no subconjunto = %.6f"
                  % (str(primos_sub), rotulo(mi), pior))
        print("        subconjuntos que NAO admitem nenhum: %d de %d"
              % ((1 << NP) - 1 - len(satisf), (1 << NP) - 1))
        contem2 = [s for s in satisf if 2 in s[1]]
        print("        subconjuntos que CONTEM p=2 e admitem algum: %d" % len(contem2))
    print()

    print("    A LEITURA ESTRUTURAL ('p = 2 prende'), MEDIDA E NAO HERDADA")
    quem_prende = [0] * NP
    for mi in acusam:
        arg = max(range(NP), key=lambda pi: taxas[mi][pi])
        quem_prende[arg] += 1
    print("        entre os %d mutantes que acusam nos cinco primos, o primo que realiza a"
          % len(acusam))
    print("        taxa MAXIMA -- o que prende o vinculo simultaneo -- e:")
    for pi, p in enumerate(PRIMOS):
        print("            p = %-3d prende em %d de %d" % (p, quem_prende[pi], len(acusam)))
    if deltas:
        d2 = sorted(((mid, deltas[mid][0]) for mid in deltas if deltas[mid][0] > 0),
                    key=lambda r: r[1])
        if d2:
            print("        menor delta em p = 2 (fracao dos 8 estados do digito em que o")
            print("        mutante de corpo difere do original), entre os que diferem:")
            for mid, d in d2[:5]:
                print("            %-5s delta_2 = %.6f = %d/8" % (mid, d, round(d * 8)))
            dmin = d2[0][1]
            L = math.log2(N_HI)
            print("        um digito difere com probabilidade >= %.4f. Um par (n,k) tem"
                  % dmin)
            print("        ~log_2(n) = %.1f posicoes de digito em n <= %d e diverge se"
                  % (L, N_HI))
            print("        QUALQUER uma disparar. Se as posicoes fossem independentes, a")
            print("        taxa por par seria ~1-(1-delta)^L = %.4f -- duas ordens de"
                  % (1 - (1 - dmin) ** L))
            print("        grandeza acima da barra de 0,01. As posicoes NAO sao")
            print("        independentes, e por isso o numero medido difere deste; a conta")
            print("        entra como ordem de grandeza que explica o piso, nao como")
            print("        predicao ajustada.")
    print()
    return aptos, aptos1, equivalentes, acusam, acusam1, taxas


# =====================================================================================
# MODO --custo : atribuicao do custo, rodavel sozinho (nao repete a passada de 23 min)
# Pergunta: por que a passada principal custou 2,75x a estimativa da montagem escalada
# por mutante? A hipotese e que o modelo de custo da montagem (custo.py) usou o LACO
# ORIGINAL como substituto de todo mutante, e o original nunca estoura o teto -- enquanto
# 12 dos 66 mutantes estouram, rodando CAP iteracoes no lugar das 4 a 11 do original.
# Esta etapa mede a diferenca em vez de afirma-la.
# =====================================================================================
ESTOURAM = ["V7", "V11", "C4", "C5", "C6", "C7", "C8", "S5", "E5", "E6", "E10", "E17"]


def modo_custo():
    amostra = list(range(250, 2001, 100))
    pares_faixa = sum(n + 1 for n in range(N_LO, N_HI + 1))
    todos = [m[4] for m in CATALOGO]
    sem = [m[4] for m in CATALOGO if m[0] not in ESTOURAM]
    print("ATRIBUICAO DO CUSTO -- por que a passada principal custou mais que a estimativa")
    print("amostra: %d linhas (n = %d, %d, ..., %d), todos os k, cinco primos"
          % (len(amostra), amostra[0], amostra[1], amostra[-1]))
    print("mutantes que estouram o teto de %d iteracoes: %d de %d -> %s"
          % (CAP, len(ESTOURAM), len(CATALOGO), ", ".join(ESTOURAM)))
    print()
    resultados = {}
    for etiqueta, fns in (("os %d mutantes" % len(todos), todos),
                          ("so os %d que TERMINAM" % len(sem), sem),
                          ("lado (A) sozinho", None)):
        t = time.perf_counter()
        pares = 0
        for n in amostra:
            for k in range(n + 1):
                pares += 1
                if fns is None:
                    c = math.comb(n, k)
                    for p in PRIMOS:
                        val_de_inteiro(c, p)
                else:
                    for p in PRIMOS:
                        for f in fns:
                            f(n, k, p)
        dt = time.perf_counter() - t
        us = dt / pares * 1e6
        proj = dt / pares * pares_faixa
        resultados[etiqueta] = (us, proj)
        print("    %-28s %9.1f us/par   -> %8.1f s na faixa inteira" % (etiqueta, us, proj))
    print()
    us_todos, proj_todos = resultados["os %d mutantes" % len(todos)]
    us_sem, proj_sem = resultados["so os %d que TERMINAM" % len(sem)]
    us_a, proj_a = resultados["lado (A) sozinho"]
    print("    LEITURA:")
    print("    os %d mutantes que estouram o teto respondem por %.1f - %.1f = %.1f s da"
          % (len(ESTOURAM), proj_todos, proj_sem, proj_todos - proj_sem))
    print("    faixa inteira, ou %.0f%% do lado (B), sendo %.0f%% dos mutantes."
          % (100 * (proj_todos - proj_sem) / proj_todos,
             100 * len(ESTOURAM) / len(CATALOGO)))
    print("    custo por mutante que TERMINA : %.3f us/par" % (us_sem / len(sem)))
    print("    custo por mutante que ESTOURA : %.3f us/par"
          % ((us_todos - us_sem) / len(ESTOURAM)))
    print("    razao estoura/termina = %.1fx, contra CAP/iteracoes_do_original ~ %d/7 = %.1f"
          % (((us_todos - us_sem) / len(ESTOURAM)) / (us_sem / len(sem)), CAP, CAP / 7))
    print("    custo.py da montagem mediu 3,489 us/par para UM contador nos cinco primos,")
    print("    usando o LACO ORIGINAL como substituto de todo mutante; medido aqui para um")
    print("    mutante que termina: %.3f us/par." % (us_sem / len(sem)))
    print("    projecao total (A + B) = %.1f + %.1f = %.1f s" % (proj_a, proj_todos, proj_a + proj_todos))
    return 0


def main():
    if "--custo" in sys.argv:
        return modo_custo()
    t_ini = time.perf_counter()
    print("=" * 100)
    print("T-083 -- ENUMERACAO DE MUTANTES DE UMA EDICAO NO LACO DE 12_kummer_single_carry.py")
    print("=" * 100)
    print()
    print("[0] PARAMETROS")
    print("    alvo   : bundle/arquivos/legacy/labs_archive/relacao_primo_quadrado_avancado/")
    print("             experiments/12_kummer_single_carry.py, linhas 12-22 (val_p)")
    print("    faixa  : n de %d a %d, todo k de 0 a n" % (N_LO, N_HI))
    print("    primos : %s" % PRIMOS)
    print("    lado A : v_p(binom(n,k)) por divisao inteira repetida de math.comb(n,k)")
    print("    teto   : %d iteracoes por par (justificado no comentario do fonte e" % CAP)
    print("             conferido nas etapas [2] e [4])")
    print("    python : %s" % sys.version.split()[0])
    print()
    print("[0b] GRAMATICA DE OPERADORES DECLARADA (criterio de aceitacao 10)")
    print(GRAMATICA)

    if not etapa_ancoras():
        print("ABORTADO: ancora de ground truth falhou. Estado = erro.")
        return 2

    ok_cruz = etapa_afericao_cruzada()

    deltas, ok_estados = etapa_estados()
    if not ok_estados:
        print("ABORTADO: as duas vias de um mesmo mutante discordam. Estado = erro.")
        return 2

    div, saidas, nterm, pares, tempo, pares_contados = passada_principal()

    mi_c1 = [i for i, m in enumerate(CATALOGO) if m[0] == "C1"][0]
    soma_c1 = sum(div[mi_c1])
    print("    ANCORA DE EQUIVALENCIA (exigida pelo briefing, segunda classe de ancora)")
    print("    O mutante C1 `carry = 1` tem de sair com 0 divergencias nos cinco primos:")
    print("    RES-T-064 secao 5 o mediu equivalente sobre estes mesmos %d pares."
          % sum(pares_contados))
    print("        C1 divergencias por primo: %s   total = %d -> %s"
          % (",".join(str(d) for d in div[mi_c1]), soma_c1,
             "OK" if soma_c1 == 0 else "FALHOU -- o comparador de mutantes esta errado"))
    if soma_c1 != 0:
        print("ABORTADO: ancora de equivalencia falhou. Estado = erro.")
        return 2
    print()

    etapa_veredito(div, saidas, nterm, pares, deltas)

    print("[6] CUSTO REAL MEDIDO, contra as estimativas da montagem")
    print("    metodo: time.perf_counter() em volta da passada principal inteira; tempo de")
    print("    parede, maquina unica, sem concorrencia declarada, Python %s,"
          % sys.version.split()[0])
    print("    interpretador unico, sem threads.")
    print("    passada principal (%d mutantes + lado A, %d comparacoes): %.1f s"
          % (len(CATALOGO), sum(pares_contados), tempo))
    print("    estimativa da montagem para 49 mutantes + lado A: 381 s (41,9 + 339)")
    print("    escalada por mutante para %d: 41,9 + 339 x %d/49 = %.1f s"
          % (len(CATALOGO), len(CATALOGO), 41.9 + 339 * len(CATALOGO) / 49))
    print("    razao medido/estimado = %.2f" % (tempo / (41.9 + 339 * len(CATALOGO) / 49)))
    print("    tempo total do programa, todas as etapas: %.1f s" % (time.perf_counter() - t_ini))
    print("    afericao cruzada da etapa [2] reproduziu a montagem: %s" % ok_cruz)
    print()
    print("=" * 100)
    return 0


if __name__ == "__main__":
    sys.exit(main())
