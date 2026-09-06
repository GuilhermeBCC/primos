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
# =====================================================================================
# T-108 -- COPIA EDITADA DE research/tarefas/T-083/outbox/enumeracao-mutantes.py
# (sha256 da fonte congelada:
#  55a17bc41f7487e5e04b70d43eed223250bffec52aeb8aa10dcd931fbb1e1c8c, conferido contra
#  bundle/manifesto-montagem.md e contra RES-T-086 secao 2 por
#  outbox/codigo/conferir-digests.js)
#
# Pergunta desta tarefa: existe, no catalogo, mutante com taxa de divergencia contra o
# lado (A) no intervalo ABERTO (0; 0,01) em p=3? E em p=5? Faixa n 201..2000, todos os k,
# denominador 1.982.700 por primo.
#
# AS QUATRO EDICOES DESTA COPIA, declaradas aqui como bundle/instrucoes.md item 2 manda.
# Fora delas o arquivo e byte a byte a fonte congelada; confira por diff contra
# bundle/arquivos/research/tarefas/T-083/outbox/enumeracao-mutantes.py.
#
# [E1] PRIMOS NAO FOI ALTERADO -- e esta e uma decisao, nao uma omissao. Continua
#      [2, 3, 5, 7, 11]. O briefing (item 2) autorizava restringir a [3, 5] por custo;
#      NAO restringi, e a razao e evidencia, nao gosto: rodar os cinco primos permite
#      reproduzir as 66x5 celulas ja publicadas em RES-T-083 secoes 5 e 5.1 (edicao [E3]),
#      e nao so as duas colunas que esta tarefa pergunta. Isso importa mais aqui do que
#      importaria noutra rodada, porque a metade da etapa [2] que compara contra as sondas
#      congeladas nao pode rodar neste bundle (edicao [E2]): a reproducao das cinco colunas
#      inteiras e o substituto mais forte disponivel, e cobre faixa MAIOR (201..2000, contra
#      201..400 das sondas). Custo pago: o programa inteiro, contra ~2/5 do lado (B) se
#      fossem so dois primos.
#
# [E2] etapa [2], AFERICAO CRUZADA: a metade que le as sondas congeladas da montagem de
#      T-083 (bundle/arquivos/montagem/sonda-saida.txt e sonda-saida-2.txt) NAO PODE RODAR
#      nesta tarefa. Esses dois arquivos vivem em research/tarefas/T-083/bundle/, que o
#      manifesto deste bundle exclui em bloco ("os bundles congelados das tres tarefas de
#      origem, em bloco e por inteiro (49 + 9 + 46 = 104 arquivos)"), e ler fora do bundle
#      congelado e violacao de escopo (papel agente-cientifico, secao 10). O original
#      abortava a etapa INTEIRA com `return False` ao nao achar os arquivos, o que levaria
#      junto a metade autossuficiente dela. Esta copia:
#        (a) declara a ausencia e o motivo dela no proprio output;
#        (b) RODA a metade autossuficiente -- a premissa da sonda, "o laco original == v_p
#            em 201..400", 301.500 comparacoes, que nao depende de arquivo nenhum;
#        (c) aponta o substituto, que e a edicao [E3].
#      Nada e silenciado: a etapa reporta NAO EXECUTADA, nunca CONFERE.
#
# [E3] etapa [2b] NOVA -- REPRODUCAO DE RES-T-083. Le a tabela das secoes 5 e 5.1 do
#      proprio RES-T-083 congelado NESTE bundle (sha256 impresso em tempo de execucao) e
#      compara, celula a celula, contra a medicao desta rodada: divergencias absolutas,
#      saidas distintas e estouros do teto -- 66 mutantes x 5 primos x 3 campos. Confere
#      ainda (i) que as taxas publicadas na secao 5 sao div/1.982.700 das da secao 5.1 e
#      (ii) que a coluna `ed` da secao 5 bate com o campo nedit do CATALOGO deste programa.
#      Nenhum numero de referencia e transcrito a mao: tudo e parseado do arquivo congelado.
#      E o ancoramento que bundle/instrucoes.md item 6 manda tratar como ground truth A
#      REPRODUZIR, nunca como resposta a repetir.
#      Sobre OP-447 / RC-T-107 (ancorar grandeza NOVA contra tabela de grandeza ANTIGA so
#      valida a nova se as duas lerem os mesmos argumentos): aqui a grandeza e A MESMA dos
#      dois lados -- taxa = divergencias / 1.982.700, mesma faixa n 201..2000, todos os k,
#      mesmo lado (A) por math.comb, mesmo catalogo de 66. Nao existe perturbacao da entrada
#      que mova a minha leitura e deixe a publicada fixa, porque as duas sao a mesma funcao
#      dos mesmos argumentos. O ancoramento e legitimo, e esta e a declaracao por escrito
#      que o item 6 do briefing exige.
#
# [E4] etapa [5b] NOVA -- VEREDITO DE T-108, que o original nao computa: ele mede "apto nos
#      CINCO primos simultaneamente", e esta tarefa pergunta por p=3 e por p=5
#      SEPARADAMENTE. Publica, para cada um dos dois primos: o veredito sobre o intervalo
#      ABERTO (0; 0,01) nas DUAS leituras (ESTRITA, ed=1, a letra do contrato; e AMPLA, os
#      66), e a MENOR TAXA ESTRITAMENTE POSITIVA com a contagem absoluta que a produz e o
#      denominador, nas DUAS decomposicoes -- com e sem os estouros do teto --, como
#      bundle/instrucoes.md itens 4 e 7 exigem. Acrescenta tambem segundos de CPU sobre
#      segundos de parede ao custo (OP-440), porque esta maquina roda agendas concorrentes
#      e parede sozinha nao distingue codigo lento de maquina disputada.
#
# A etapa [5] original (veredito de T-083, apto nos cinco primos) foi PRESERVADA e roda
# antes da [5b]. Nada foi removido deste programa.
# =====================================================================================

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
    # [E2] -- ver cabecalho. As duas sondas congeladas nao estao neste bundle.
    ref = {}
    print("    [E2] REFERENCIA DAS SONDAS: AUSENTE DESTE BUNDLE, e a etapa NAO a inventa.")
    print("        sonda-saida.txt e sonda-saida-2.txt vivem em research/tarefas/T-083/")
    print("        bundle/arquivos/montagem/. O manifesto deste bundle exclui em bloco os")
    print("        bundles das tres tarefas de origem (104 arquivos), e ler fora do bundle")
    print("        congelado e violacao de escopo (papel agente-cientifico, secao 10).")
    print("        Portanto: a comparacao por mutante contra as sondas NAO RODOU.")
    print("        O que RODA aqui e a metade autossuficiente (a premissa), abaixo; e o")
    print("        substituto, de faixa MAIOR, e a etapa [2b].")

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
    if not ref:
        print("    -> METADE POR MUTANTE: NAO EXECUTADA (referencia ausente, ver acima).")
        print("       NAO leia isto como 'conferiu': leia como 'nao foi medido aqui'.")
        print("       veredito da premissa (unica metade executada): %s"
              % ("CONFERE" if dif_orig == 0 else "FALHOU"))
        print()
        return dif_orig == 0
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


# =====================================================================================
# [2b] REPRODUCAO DE RES-T-083 -- ver [E3] no cabecalho
# Le a tabela das secoes 5 e 5.1 do RES-T-083 congelado NESTE bundle e compara celula a
# celula contra a medicao desta rodada. Nao ha numero transcrito a mao aqui: a referencia
# e parseada do arquivo congelado, cujo sha256 e impresso no output.
# =====================================================================================
RES_T083 = os.path.join(os.path.dirname(os.path.abspath(__file__)),
                        "..", "..", "bundle", "arquivos", "research", "tarefas",
                        "T-083", "outbox", "resultado.md")


def _limpa(cel):
    return cel.replace("**", "").replace("`", "").strip()


def _ler_res_t083(caminho):
    """Devolve (taxas_pub, ed_pub, div_pub, dist_pub, nterm_pub, sha256, secao5_n, secao51_n).

    Secao 5:   | id | locus | edicao | ed | p=2 | p=3 | p=5 | p=7 | p=11 |
    Secao 5.1: | id | divergencias (5) | saidas distintas (5) | estouros (5) |
    """
    import hashlib
    bruto = open(caminho, "rb").read()
    sha = hashlib.sha256(bruto).hexdigest()
    texto = bruto.decode("utf-8")
    ids = {m[0] for m in CATALOGO}

    taxas_pub, ed_pub = {}, {}
    div_pub, dist_pub, nterm_pub = {}, {}, {}
    for linha in texto.split("\n"):
        if not linha.startswith("|"):
            continue
        col = [_limpa(c) for c in linha.strip().strip("|").split("|")]
        if not col or col[0] not in ids:
            continue
        if len(col) == 9 and col[0] not in taxas_pub:
            # secao 5: id, locus, edicao, ed, cinco taxas
            try:
                ed = int(col[3])
                tx = [float(c.replace(".", "").replace(",", ".")) for c in col[4:9]]
            except ValueError:
                continue
            taxas_pub[col[0]] = tx
            ed_pub[col[0]] = ed
        elif len(col) == 4 and col[0] not in div_pub:
            # secao 5.1: id, divergencias, saidas distintas, estouros
            try:
                campos = [[int(v) for v in c.split(",")] for c in col[1:4]]
            except ValueError:
                continue
            if not all(len(c) == 5 for c in campos):
                continue
            div_pub[col[0]], dist_pub[col[0]], nterm_pub[col[0]] = campos
    return taxas_pub, ed_pub, div_pub, dist_pub, nterm_pub, sha


def etapa_reproducao_t083(div, saidas, nterm, pares):
    print("[2b] REPRODUCAO DE RES-T-083 -- ground truth que bundle/instrucoes.md item 6")
    print("     manda REPRODUZIR, nunca repetir. Referencia parseada do arquivo congelado,")
    print("     nao transcrita a mao.")
    if not os.path.exists(RES_T083):
        print("     -> ABORTA: nao achei %s" % RES_T083)
        return False
    taxas_pub, ed_pub, div_pub, dist_pub, nterm_pub, sha = _ler_res_t083(RES_T083)
    print("     fonte : %s" % os.path.normpath(RES_T083))
    print("     sha256: %s" % sha)
    print("     (bundle/manifesto-montagem.md pina RES-T-083 em")
    print("      cc279c8f6a95b72a377ef9220401ce03fefe9ba6200ed6586094ce7cebc23436)")
    print("     lidos da secao 5: %d mutantes com ed e cinco taxas" % len(taxas_pub))
    print("     lidos da secao 5.1: %d mutantes com div, saidas distintas e estouros"
          % len(div_pub))
    print()

    NP = len(PRIMOS)
    faltando = [m[0] for m in CATALOGO if m[0] not in div_pub or m[0] not in taxas_pub]
    if faltando:
        print("     -> mutantes do CATALOGO ausentes da tabela publicada: %s" % faltando)

    # (i) coerencia INTERNA da fonte: taxa publicada == div publicada / 1.982.700
    inc_interna = []
    for mid, tx in taxas_pub.items():
        if mid not in div_pub:
            continue
        for pi in range(NP):
            if abs(div_pub[mid][pi] / pares - tx[pi]) > 5e-7:
                inc_interna.append((mid, PRIMOS[pi], tx[pi], div_pub[mid][pi] / pares))
    print("     (i) coerencia interna da fonte -- taxa da secao 5 == div da secao 5.1 / %d:"
          % pares)
    print("         %d celulas conferidas, %d incoerentes"
          % (len(taxas_pub) * NP, len(inc_interna)))
    for c in inc_interna[:10]:
        print("           %s p=%d publicada=%.6f recomputada=%.6f" % c)

    # (ii) ed da secao 5 == nedit do CATALOGO
    inc_ed = [(m[0], ed_pub.get(m[0]), m[3]) for m in CATALOGO
              if m[0] in ed_pub and ed_pub[m[0]] != m[3]]
    print("     (ii) coluna `ed` da secao 5 == campo nedit do CATALOGO deste programa:")
    print("          %d mutantes conferidos, %d divergentes" % (len(ed_pub), len(inc_ed)))
    for c in inc_ed[:10]:
        print("            %s publicada=%s catalogo=%s" % c)

    # (iii) a reproducao propriamente dita
    campos = (("divergencias", div_pub, lambda mi, pi: div[mi][pi]),
              ("saidas distintas", dist_pub, lambda mi, pi: len(saidas[mi][pi])),
              ("estouros do teto", nterm_pub, lambda mi, pi: nterm[mi][pi]))
    print("     (iii) MEDICAO DESTA RODADA x TABELA PUBLICADA, celula a celula:")
    total = 0
    batem = 0
    divergentes = []
    for rotulo, publicado, obter in campos:
        t = b = 0
        for mi, m in enumerate(CATALOGO):
            mid = m[0]
            if mid not in publicado:
                continue
            for pi in range(NP):
                t += 1
                meu = obter(mi, pi)
                dele = publicado[mid][pi]
                if meu == dele:
                    b += 1
                else:
                    divergentes.append((rotulo, mid, PRIMOS[pi], meu, dele))
        total += t
        batem += b
        print("           %-18s %4d de %4d celulas batem" % (rotulo, b, t))
    print("           %-18s %4d de %4d celulas batem" % ("TOTAL", batem, total))
    if divergentes:
        print()
        print("     -> DIVERGIU DO PUBLICADO. Isto e um ACHADO e vem ANTES de qualquer")
        print("        interpretacao (papel agente-cientifico, secao 7):")
        for c in divergentes[:40]:
            print("        %-18s %-5s p=%-3d medido=%-12s publicado=%-12s" % c)
        if len(divergentes) > 40:
            print("        ... e mais %d" % (len(divergentes) - 40))
    ok = (not divergentes) and (not inc_interna) and (not inc_ed) and (not faltando)
    print()
    print("     veredito da reproducao: %s"
          % ("REPRODUZ EXATO nos tres campos, nos cinco primos" if ok
             else "NAO REPRODUZ -- ver acima"))
    print()
    return ok


# =====================================================================================
# [5b] VEREDITO DE T-108 -- ver [E4] no cabecalho
# =====================================================================================
def etapa_veredito_t108(div, nterm, pares):
    NM = len(CATALOGO)
    ALVOS = [(PRIMOS.index(3), 3), (PRIMOS.index(5), 5)]
    print("[5b] VEREDITO DE T-108 -- p=3 e p=5, SEPARADAMENTE")
    print()
    print("     PERGUNTA (objetivo de T-108, verbatim do front matter de bundle/tarefa.md):")
    print("     existe, no catalogo de mutantes de uma edicao de T-083, algum mutante cuja")
    print("     taxa de divergencia contra o lado (A) fique no intervalo ABERTO (0; 0,01)")
    print("     em p=3, e algum em p=5, na faixa n de %d a %d e todos os k?" % (N_LO, N_HI))
    print()
    print("     denominador por primo = %d (recomputavel: (%d+%d) x %d / 2)"
          % (pares, N_LO + 1, N_HI + 1, N_HI - N_LO + 1))
    print("     DUAS DECOMPOSICOES DA DIVERGENCIA (bundle/instrucoes.md item 7):")
    print("       COM estouros  : taxa = div / %d, e div = (resposta errada + nao terminou)."
          % pares)
    print("                       E a definicao de RES-T-083 secao 5.1 e a do VEREDITO aqui,")
    print("                       porque e a grandeza que a tabela publicada mede.")
    print("       SEM estouros  : taxa = (div - estouros) / %d, so resposta errada." % pares)
    print()

    for pi, p in ALVOS:
        print("     ---------------------------------------------------------------- p = %d" % p)
        for etiqueta, com_estouro in (("COM estouros (veredito)", True),
                                      ("SEM estouros (controle)", False)):
            val = [(div[mi][pi] if com_estouro else div[mi][pi] - nterm[mi][pi])
                   for mi in range(NM)]
            taxa = [v / pares for v in val]
            for leitura, filtro in (("ESTRITA (ed=1, a letra do contrato)",
                                     lambda mi: CATALOGO[mi][3] == 1),
                                    ("AMPLA (os 66, ed=1 e ed=2)",
                                     lambda mi: True)):
                conj = [mi for mi in range(NM) if filtro(mi)]
                dentro = [mi for mi in conj if 0 < taxa[mi] < 0.01]
                pos = [mi for mi in conj if val[mi] > 0]
                print("       [%s] leitura %s" % (etiqueta, leitura))
                print("         mutantes considerados: %d" % len(conj))
                print("         no intervalo ABERTO (0; 0,01): %d%s"
                      % (len(dentro), "" if dentro else "   <- NENHUM"))
                for mi in dentro:
                    print("           %-5s %-40s div=%d taxa=%.6f"
                          % (CATALOGO[mi][0], CATALOGO[mi][2], val[mi], taxa[mi]))
                if pos:
                    mmin = min(pos, key=lambda mi: val[mi])
                    empate = [CATALOGO[mi][0] for mi in pos if val[mi] == val[mmin]]
                    print("         MENOR TAXA ESTRITAMENTE POSITIVA: %.6f" % taxa[mmin])
                    print("           contagem absoluta que a produz: %d" % val[mmin])
                    print("           denominador                   : %d" % pares)
                    print("           mutante                       : %-5s %s"
                          % (CATALOGO[mmin][0], CATALOGO[mmin][2]))
                    print("           ed=%d, estouros do teto neste primo=%d"
                          % (CATALOGO[mmin][3], nterm[mmin][pi]))
                    if len(empate) > 1:
                        print("           EMPATE no mesmo inteiro: %s" % ", ".join(empate))
                    print("           recomputavel: %d / %d = %.6f"
                          % (val[mmin], pares, val[mmin] / pares))
                else:
                    print("         MENOR TAXA ESTRITAMENTE POSITIVA: NAO EXISTE (todas 0)")
                print()

    print("     RESUMO DO CRITERIO DE MORTE (front matter de bundle/tarefa.md):")
    print("     'falha se, para p=3 OU para p=5, nenhum mutante de uma edicao do catalogo")
    print("      ficar em (0; 0,01)'. A leitura ESTRITA (ed=1) e a que o criterio nomeia.")
    disparou = []
    for pi, p in ALVOS:
        taxa = [div[mi][pi] / pares for mi in range(NM)]
        dentro1 = [mi for mi in range(NM) if CATALOGO[mi][3] == 1 and 0 < taxa[mi] < 0.01]
        dentro66 = [mi for mi in range(NM) if 0 < taxa[mi] < 0.01]
        print("       p=%-3d ed=1: %d em (0; 0,01)    |  os 66: %d em (0; 0,01)"
              % (p, len(dentro1), len(dentro66)))
        if not dentro1:
            disparou.append(p)
    print("     -> pela leitura ESTRITA, o criterio de morte %s"
          % ("DISPARA (nenhum mutante ed=1 em (0; 0,01) em p=%s)"
             % ", ".join(str(p) for p in disparou) if disparou else "NAO dispara"))
    print("     O executor NAO transiciona a tarefa para `falhou`: entrega em")
    print("     resultado_entregue e o revisor-critico pratica a terminal com")
    print("     --por-criterio-de-morte. Resultado negativo tambem passa por revisao.")
    print()


def custo_cpu_parede(t_ini):
    """OP-440: parede sozinha nao distingue codigo lento de maquina disputada.

    time.process_time() e o tempo de CPU DESTE processo (usuario + sistema), e
    time.perf_counter() e a parede. A razao entre os dois e o numero que torna a
    contencao visivel: este programa e single-thread, entao a razao tem teto 1,0 e cai
    conforme a maquina esta disputada. Estado da maquina no instante da medicao vai em
    outbox/resultado.md, medido fora deste programa.
    """
    parede = time.perf_counter() - t_ini
    cpu = time.process_time()
    return ("    custo, medido com relogio duplo (OP-440):\n"
            "        segundos de parede : %.1f\n"
            "        segundos de CPU    : %.1f  (time.process_time, usuario+sistema)\n"
            "        cpu / parede       : %.3f  (programa single-thread: teto 1,000;\n"
            "                             abaixo disso a maquina esteve disputada)"
            % (parede, cpu, cpu / parede if parede else float("nan")))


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

    ok_repro = etapa_reproducao_t083(div, saidas, nterm, pares)

    etapa_veredito(div, saidas, nterm, pares, deltas)

    etapa_veredito_t108(div, nterm, pares)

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
    print("    premissa da etapa [2] conferiu: %s   (a metade por mutante NAO rodou:" % ok_cruz)
    print("    referencia ausente do bundle -- ver [E2] no cabecalho)")
    print("    reproducao de RES-T-083 na etapa [2b] (66x5x3 celulas): %s" % ok_repro)
    print(custo_cpu_parede(t_ini))
    print()
    print("=" * 100)
    return 0


if __name__ == "__main__":
    sys.exit(main())
