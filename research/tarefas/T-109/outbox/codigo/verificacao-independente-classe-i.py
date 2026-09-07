# T-109 - reconferencia INDEPENDENTE dos 15 mutantes da classe I, para distinguir bug de
# fenomeno na anomalia da secao 7 do resultado (papel agente-cientifico secao 7: "o teste
# que distingue bug de fenomeno").
#
# Comando exato:
#
#   cd research/tarefas/T-109
#   python outbox/codigo/verificacao-independente-classe-i.py \
#       > outbox/tabelas/saida-verificacao-independente.txt 2>&1
#
# POR QUE ESTE PROGRAMA EXISTE. A passada principal
# (outbox/codigo/visibilidade-suporte-mutantes.py) mede que 15 mutantes sao invisiveis ao
# predicado de suporte, e que 12 deles NAO sao estritamente unilaterais -- 11 divergem so
# para BAIXO e C3 diverge nos DOIS sentidos (402.318 sobe e 59.535 desce em p=7) e ainda
# assim tem suporte_dif = 0. Isso contraria o mecanismo que `T-086` secao 7 ofereceu para a
# cegueira de E10, que era dominacao monotona (`val // (p-1) >= val // p`, logo o mutante
# nunca subestima e {v > 0} esta contido em {v_M > 0}). Um mutante que diverge nos dois
# sentidos nao pode ser explicado por dominacao em nenhuma das duas direcoes. Antes de
# interpretar, e preciso separar "o contador de suporte tem bug" de "o fenomeno e mais
# amplo que o mecanismo proposto".
#
# O QUE E INDEPENDENTE AQUI, e o que nao e:
#
#   - o lado (A) NAO usa math.comb e NAO divide o inteiro por p. Usa a identidade de
#     Legendre por soma de digitos, v_p(C(n,k)) = (s_p(k) + s_p(n-k) - s_p(n)) / (p - 1) --
#     a mesma terceira via de RC-T-086-r2. Rota aritmetica completamente distinta da
#     `val_de_inteiro` importada de T-083;
#   - os 15 mutantes sao RETRANSCRITOS a mao aqui, a partir da coluna `edicao` da tabela
#     por mutante, e NAO importados de enumeracao-mutantes.py. Se a transcricao de T-083
#     tivesse defeito, esta copia nao o herdaria;
#   - o contador de suporte e reescrito, e conta o par ordenado (a == 0, M == 0) em vez de
#     comparar as duas condicoes -- publica a matriz 2x2 inteira, nao so a diagonal. Isso
#     e mais forte do que repetir `suporte_dif`: um contador que devolve 0 por estar
#     quebrado apareceria aqui como matriz com celulas fora da diagonal zeradas TAMBEM nos
#     controles positivos, e o programa afere isso.
#   - o que NAO e independente: a faixa, os primos e a lista dos 15, que vem da passada
#     principal. Isto e reconferencia da MEDICAO, nao da escolha do objeto.
#
# CAP: o laco copiado usa o mesmo teto 64 de T-083. Nenhum dos 15 e da classe N, entao
# nenhum deles deveria estourar; se algum estourar, o programa reclama.

import sys
import time

PRIMOS = (7, 11)
N_LO, N_HI = 201, 2000
CAP = 64


def s_p(m, p):
    """Soma dos digitos de m na base p."""
    s = 0
    while m:
        s += m % p
        m //= p
    return s


def val_por_legendre(n, k, p):
    """v_p(C(n,k)) = (s_p(k) + s_p(n-k) - s_p(n)) / (p-1). Nao constroi o inteiro."""
    return (s_p(k, p) + s_p(n - k, p) - s_p(n, p)) // (p - 1)


# --------------------------------------------------------------------------------------
# Os 15 da classe I, RETRANSCRITOS da coluna `edicao` da tabela por mutante. Cada um e o
# laco original com UMA edicao. O original, para referencia:
#
#   x, y, carries, carry = k, n - k, 0, 0
#   while x > 0 or y > 0 or carry > 0:
#       rx, ry = x % p, y % p
#       val = rx + ry + carry
#       if val >= p:  carries += 1; carry = val // p
#       else:         carry = 0
#       x //= p; y //= p
#   return carries
#
# Cada funcao abaixo devolve None se passar de CAP iteracoes.
# --------------------------------------------------------------------------------------

def _laco(n, k, p, f_val, f_thr, f_carry_sim, f_carry_nao):
    x, y = k, n - k
    carries = carry = it = 0
    while x > 0 or y > 0 or carry > 0:
        it += 1
        if it > CAP:
            return None
        rx, ry = x % p, y % p
        val = f_val(rx, ry, carry, p)
        if f_thr(val, p, rx, ry, carry):
            carries += 1
            carry = f_carry_sim(val, p)
        else:
            carry = f_carry_nao(val, p)
        x //= p
        y //= p
    return carries


VAL0 = lambda rx, ry, c, p: rx + ry + c                    # noqa: E731
THR0 = lambda v, p, rx, ry, c: v >= p                      # noqa: E731
CSIM0 = lambda v, p: v // p                                # noqa: E731
CNAO0 = lambda v, p: 0                                     # noqa: E731

MUTANTES = {
    # id    edicao                                    val,          limiar,        carry-sim,   carry-nao
    "V1":  ("val = rx + ry",
            lambda rx, ry, c, p: rx + ry, THR0, CSIM0, CNAO0),
    "V5":  ("val = rx + ry - carry",
            lambda rx, ry, c, p: rx + ry - c, THR0, CSIM0, CNAO0),
    "E6":  ("val = rx + ry + 2*carry",
            lambda rx, ry, c, p: rx + ry + 2 * c, THR0, CSIM0, CNAO0),
    "T10": ("if val >= p and val < 2*p - 1",
            VAL0, lambda v, p, rx, ry, c: p <= v < 2 * p - 1, CSIM0, CNAO0),
    "T11": ("if val >= p and rx > 0",
            VAL0, lambda v, p, rx, ry, c: v >= p and rx > 0, CSIM0, CNAO0),
    "T12": ("if val >= p and carry == 0",
            VAL0, lambda v, p, rx, ry, c: v >= p and c == 0, CSIM0, CNAO0),
    "E3":  ("if rx + ry >= p",
            VAL0, lambda v, p, rx, ry, c: rx + ry >= p, CSIM0, CNAO0),
    "C2":  ("carry = 0",
            VAL0, THR0, lambda v, p: 0, CNAO0),
    "C3":  ("carry = val % p",
            VAL0, THR0, lambda v, p: v % p, CNAO0),
    "C4":  ("carry = val // p + 1",
            VAL0, THR0, lambda v, p: v // p + 1, CNAO0),
    "C9":  ("carry = val // p if val < 2*p-1 else 0",
            VAL0, THR0, lambda v, p: v // p if v < 2 * p - 1 else 0, CNAO0),
    "C10": ("carry = 1 - val // p",
            VAL0, THR0, lambda v, p: 1 - v // p, CNAO0),
    "E9":  ("carry = val // (p + 1)",
            VAL0, THR0, lambda v, p: v // (p + 1), CNAO0),
    "E10": ("carry = val // (p - 1)",
            VAL0, THR0, lambda v, p: v // (p - 1), CNAO0),
    "E11": ("carry = val % 2",
            VAL0, THR0, lambda v, p: v % 2, CNAO0),
}

# Controles POSITIVOS, tambem retranscritos: E2 e E4 devem mover o suporte. Entram aqui
# para que a matriz 2x2 deste programa seja aferida contra um caso que a obriga a ter
# celulas FORA da diagonal. Sem eles, "tudo na diagonal" nao distingue fenomeno de
# contador quebrado.
CONTROLES = {
    "E2": ("if val > 0",
           VAL0, lambda v, p, rx, ry, c: v > 0, CSIM0, CNAO0),
    "E4": ("if val < p",
           VAL0, lambda v, p, rx, ry, c: v < p, CSIM0, CNAO0),
}


def main():
    print("=" * 78)
    print("T-109 -- reconferencia independente dos 15 da classe I + 2 controles positivos")
    print("=" * 78)
    print("Python %s" % sys.version.split()[0])
    print("lado (A) por Legendre/soma de digitos, SEM math.comb e SEM divisao repetida")
    print("mutantes RETRANSCRITOS a mao, NAO importados de enumeracao-mutantes.py")
    print("faixa n de %d a %d, todo k, primos %s, CAP = %d"
          % (N_LO, N_HI, list(PRIMOS), CAP))
    print()

    # ancoras do lado (A) por Legendre contra a rota de divisao do inteiro exato
    print("[1] GROUND TRUTH -- Legendre/digitos contra math.comb + divisao repetida")
    import math
    falhas = 0
    for (n, k) in [(200, 100), (243, 6), (240, 10), (1000, 500), (2000, 1000), (1729, 42)]:
        c = math.comb(n, k)
        for p in PRIMOS:
            v = c
            e = 0
            while v % p == 0:
                v //= p
                e += 1
            g = val_por_legendre(n, k, p)
            ok = g == e
            falhas += 0 if ok else 1
            print("    v_%-2d(C(%4d,%4d)): Legendre %2d, divisao %2d  %s"
                  % (p, n, k, g, e, "CONFERE" if ok else "NAO CONFERE"))
    if falhas:
        raise SystemExit("ERRO: as duas rotas do lado (A) divergem; nada abaixo vale.")
    print("    -> as duas rotas concordam")
    print()

    alvos = list(MUTANTES.items()) + list(CONTROLES.items())
    nomes = [m for m, _ in alvos]
    fns = [(v[1], v[2], v[3], v[4]) for _, v in alvos]
    NA, NP = len(alvos), len(PRIMOS)

    # matriz 2x2 do suporte, por mutante e por primo:
    #   [a==0 & M==0, a==0 & M>0, a>0 & M==0, a>0 & M>0]
    m22 = [[[0, 0, 0, 0] for _ in range(NP)] for _ in range(NA)]
    est = [[0] * NP for _ in range(NA)]
    div = [[0] * NP for _ in range(NA)]
    pares = [0] * NP

    print("[2] PASSADA -- %d alvos x %d primos" % (NA, NP), flush=True)
    t0 = time.perf_counter()
    for n in range(N_LO, N_HI + 1):
        for k in range(n + 1):
            for pi in range(NP):
                p = PRIMOS[pi]
                a = val_por_legendre(n, k, p)
                az = a == 0
                pares[pi] += 1
                for ai in range(NA):
                    fv, ft, fs, fc = fns[ai]
                    r = _laco(n, k, p, fv, ft, fs, fc)
                    if r is None:
                        est[ai][pi] += 1
                        div[ai][pi] += 1
                        continue
                    if r != a:
                        div[ai][pi] += 1
                    m22[ai][pi][(0 if az else 2) + (0 if r == 0 else 1)] += 1
        if n % 400 == 0:
            print("    ... n = %4d  (%.1f s)" % (n, time.perf_counter() - t0), flush=True)
    parede = time.perf_counter() - t0
    print("    tempo de parede: %.1f s" % parede)
    print()

    print("[3] MATRIZ 2x2 DO SUPORTE, por alvo e por primo")
    print("    colunas: (a=0,M=0) (a=0,M>0) (a>0,M=0) (a>0,M>0) | fora_da_diagonal | div")
    print("    'fora_da_diagonal' = (a=0,M>0) + (a>0,M=0) = suporte_dif")
    print()
    cab = "    %-5s %-3s %11s %11s %11s %11s %11s %11s" % (
        "id", "p", "a=0,M=0", "a=0,M>0", "a>0,M=0", "a>0,M>0", "fora_diag", "div")
    print(cab)
    print("    " + "-" * (len(cab) - 4))
    fora = {}
    for ai, nome in enumerate(nomes):
        for pi, p in enumerate(PRIMOS):
            c = m22[ai][pi]
            f = c[1] + c[2]
            fora[(nome, p)] = f
            soma = sum(c) + est[ai][pi]
            marca = "" if soma == pares[pi] else "  <-- SOMA NAO FECHA"
            print("    %-5s %-3d %11d %11d %11d %11d %11d %11d%s"
                  % (nome, p, c[0], c[1], c[2], c[3], f, div[ai][pi], marca))
    print()

    print("[4] VEREDITO DA RECONFERENCIA")
    est_tot = sum(sum(l) for l in est)
    print("    estouros do teto entre os 17 alvos: %d (esperado 0, nenhum e da classe N)"
          % est_tot)
    classe_i_ok = all(fora[(m, p)] == 0 for m in MUTANTES for p in PRIMOS)
    ctrl_ok = all(fora[(m, p)] > 0 for m in CONTROLES for p in PRIMOS)
    print("    os 15 da classe I com fora_da_diagonal == 0 nos dois primos: %s"
          % ("SIM (reconfere)" if classe_i_ok else "NAO -- a classe I NAO reconfere"))
    print("    os 2 controles positivos com fora_da_diagonal > 0 nos dois primos: %s"
          % ("SIM (a matriz sabe sair da diagonal)" if ctrl_ok else "NAO -- matriz suspeita"))
    if classe_i_ok and ctrl_ok and est_tot == 0:
        print()
        print("    -> a cegueira dos 15 RECONFERE por rota independente, e o contador nao")
        print("       esta preso na diagonal: os controles positivos o tiram dela. A")
        print("       anomalia (12 dos 15 NAO sao estritamente unilaterais) e fenomeno")
        print("       medido, e nao artefato do contador de suporte da passada principal.")
    else:
        print()
        print("    -> RECONFERENCIA FALHOU. Nao interprete a anomalia.")
        raise SystemExit(1)
    print()
    print("FIM.")


if __name__ == "__main__":
    main()
