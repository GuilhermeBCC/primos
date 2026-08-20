# Sonda de montagem T-083 - enumeracao das mutacoes de UMA edicao no laco de
# 12_kummer_single_carry.py (linhas 12-22) e medicao da taxa de divergencia
# contra o laco original.
#
# Base de comparacao: o laco ORIGINAL, e nao math.comb. T-064 mediu 0 divergencias
# entre o laco original e v_p(binom(n,k)) em 9.913.500 pares na faixa 201..2000 nos
# cinco primos; nessa faixa os dois lados sao a mesma funcao, entao a taxa de um
# mutante contra o original e igual a taxa dele contra v_p. Isto vale para a sonda de
# viabilidade da montagem; o executor mede contra math.comb, que e a pergunta da tarefa.
import time

PRIMOS = [2, 3, 5, 7, 11]
N_LO, N_HI = 201, 400
CAP = 200  # teto de iteracoes: mutante nao-terminante e detectado, nao trava a sonda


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


def W_drop_carry(n, k, p):
    x = k; y = n - k; c = 0; carry = 0; it = 0
    while x > 0 or y > 0:
        it += 1
        if it > CAP: return None
        rx = x % p; ry = y % p; val = rx + ry + carry
        if val >= p: c += 1; carry = val // p
        else: carry = 0
        x //= p; y //= p
    return c


def W_and(n, k, p):
    x = k; y = n - k; c = 0; carry = 0; it = 0
    while (x > 0 and y > 0) or carry > 0:
        it += 1
        if it > CAP: return None
        rx = x % p; ry = y % p; val = rx + ry + carry
        if val >= p: c += 1; carry = val // p
        else: carry = 0
        x //= p; y //= p
    return c


def W_carry_gt1(n, k, p):
    x = k; y = n - k; c = 0; carry = 0; it = 0
    while x > 0 or y > 0 or carry > 1:
        it += 1
        if it > CAP: return None
        rx = x % p; ry = y % p; val = rx + ry + carry
        if val >= p: c += 1; carry = val // p
        else: carry = 0
        x //= p; y //= p
    return c


def W_x_gt1(n, k, p):
    x = k; y = n - k; c = 0; carry = 0; it = 0
    while x > 1 or y > 0 or carry > 0:
        it += 1
        if it > CAP: return None
        rx = x % p; ry = y % p; val = rx + ry + carry
        if val >= p: c += 1; carry = val // p
        else: carry = 0
        x //= p; y //= p
    return c


def W_regroup(n, k, p):
    x = k; y = n - k; c = 0; carry = 0; it = 0
    while x > 0 or (y > 0 and carry > 0):
        it += 1
        if it > CAP: return None
        rx = x % p; ry = y % p; val = rx + ry + carry
        if val >= p: c += 1; carry = val // p
        else: carry = 0
        x //= p; y //= p
    return c


def _gen(valf, thrf, carryf, elsef, stepf):
    def f(n, k, p):
        x = k; y = n - k; c = 0; carry = 0; it = 0
        while x > 0 or y > 0 or carry > 0:
            it += 1
            if it > CAP: return None
            rx = x % p; ry = y % p
            val = valf(rx, ry, carry, p)
            if thrf(val, p):
                c += 1
                carry = carryf(val, p)
            else:
                carry = elsef(val, p)
            x, y = stepf(x, y, p)
        return c
    return f


V0 = lambda rx, ry, carry, p: rx + ry + carry
T0 = lambda val, p: val >= p
C0 = lambda val, p: val // p
E0 = lambda val, p: 0
S0 = lambda x, y, p: (x // p, y // p)

MUTANTES = [
    ("W1  while x>0 or y>0                       (perde termo do carry)", W_drop_carry),
    ("W2  while (x>0 and y>0) or carry>0         (or vira and)", W_and),
    ("W3  while x>0 or y>0 or carry>1            (limiar do carry)", W_carry_gt1),
    ("W4  while x>1 or y>0 or carry>0            (limiar de x)", W_x_gt1),
    ("W5  while x>0 or (y>0 and carry>0)         (reagrupamento)", W_regroup),
    ("V1  val = rx + ry                          (perde carry de entrada)", _gen(lambda rx, ry, c, p: rx + ry, T0, C0, E0, S0)),
    ("V2  val = rx + carry                       (perde ry)", _gen(lambda rx, ry, c, p: rx + c, T0, C0, E0, S0)),
    ("V3  val = ry + carry                       (perde rx)", _gen(lambda rx, ry, c, p: ry + c, T0, C0, E0, S0)),
    ("V4  val = rx - ry + carry                  (sinal de ry)", _gen(lambda rx, ry, c, p: rx - ry + c, T0, C0, E0, S0)),
    ("V5  val = rx + ry - carry                  (sinal do carry)", _gen(lambda rx, ry, c, p: rx + ry - c, T0, C0, E0, S0)),
    ("V6  val = rx * ry + carry                  (operador)", _gen(lambda rx, ry, c, p: rx * ry + c, T0, C0, E0, S0)),
    ("V7  val = rx + ry + carry + 1              (off-by-one +)", _gen(lambda rx, ry, c, p: rx + ry + c + 1, T0, C0, E0, S0)),
    ("V8  val = rx + ry + carry - 1              (off-by-one -)", _gen(lambda rx, ry, c, p: rx + ry + c - 1, T0, C0, E0, S0)),
    ("T1  if val > p                             (mutante de T-062)", _gen(V0, lambda v, p: v > p, C0, E0, S0)),
    ("T2  if val >= p - 1", _gen(V0, lambda v, p: v >= p - 1, C0, E0, S0)),
    ("T3  if val >= p + 1", _gen(V0, lambda v, p: v >= p + 1, C0, E0, S0)),
    ("T4  if val > p - 1                         (reescrita de >= p)", _gen(V0, lambda v, p: v > p - 1, C0, E0, S0)),
    ("T5  if val <= p                            (sentido invertido)", _gen(V0, lambda v, p: v <= p, C0, E0, S0)),
    ("T6  if val >= 2*p", _gen(V0, lambda v, p: v >= 2 * p, C0, E0, S0)),
    ("T7  if val == p                            (igualdade)", _gen(V0, lambda v, p: v == p, C0, E0, S0)),
    ("C1  carry = 1                              (sugerido em T-064)", _gen(V0, T0, lambda v, p: 1, E0, S0)),
    ("C2  carry = 0                              (contador morto)", _gen(V0, T0, lambda v, p: 0, E0, S0)),
    ("C3  carry = val % p", _gen(V0, T0, lambda v, p: v % p, E0, S0)),
    ("C4  carry = val // p + 1", _gen(V0, T0, lambda v, p: v // p + 1, E0, S0)),
    ("C5  carry = val", _gen(V0, T0, lambda v, p: v, E0, S0)),
    ("C6  carry = p", _gen(V0, T0, lambda v, p: p, E0, S0)),
    ("C7  else: carry = 1                        (ramo else)", _gen(V0, T0, C0, lambda v, p: 1, S0)),
    ("C8  else: carry = val                      (ramo else)", _gen(V0, T0, C0, lambda v, p: v, S0)),
    ("S1  x //= p + 1", _gen(V0, T0, C0, E0, lambda x, y, p: (x // (p + 1), y // p))),
    ("S2  y //= p + 1", _gen(V0, T0, C0, E0, lambda x, y, p: (x // p, y // (p + 1)))),
    ("S3  x //= p * p", _gen(V0, T0, C0, E0, lambda x, y, p: (x // (p * p), y // p))),
    ("S4  y //= p * p", _gen(V0, T0, C0, E0, lambda x, y, p: (x // p, y // (p * p)))),
    ("S5  x //= p - 1  (p=2 vira x//1: nao termina)", _gen(V0, T0, C0, E0, lambda x, y, p: (x // (p - 1) if p > 2 else x, y // p))),
]


def main():
    t0 = time.perf_counter()
    pares_por_primo = sum(n + 1 for n in range(N_LO, N_HI + 1))
    print("# sonda de montagem T-083 - n de %d a %d, todos os k, primos %s" % (N_LO, N_HI, PRIMOS))
    print("# pares por primo = sum_(n=%d)^(%d) (n+1) = %d" % (N_LO, N_HI, pares_por_primo))
    print("# base de comparacao: laco original de 12_kummer_single_carry.py linhas 12-22")
    print("# teto de iteracoes por par = %d (mutante nao-terminante conta como divergencia)" % CAP)
    print()
    base = {}
    for p in PRIMOS:
        arr = []
        for n in range(N_LO, N_HI + 1):
            for k in range(n + 1):
                arr.append(original(n, k, p))
        base[p] = arr
    print("# original pre-computado em %.1f s" % (time.perf_counter() - t0))
    print()
    hdr = "%-62s" % "mutante" + "".join("%14s" % ("taxa p=" + str(p)) for p in PRIMOS)
    print(hdr)
    print("-" * len(hdr))
    resumo = []
    for nome, fn in MUTANTES:
        taxas = []; divs = []; distintas = []; nterm = []
        for p in PRIMOS:
            i = 0; d = 0; saidas = set(); nao_termina = 0
            for n in range(N_LO, N_HI + 1):
                for k in range(n + 1):
                    v = fn(n, k, p)
                    if v is None:
                        nao_termina += 1
                        d += 1
                    else:
                        saidas.add(v)
                        if v != base[p][i]:
                            d += 1
                    i += 1
            divs.append(d); taxas.append(d / pares_por_primo)
            distintas.append(len(saidas)); nterm.append(nao_termina)
        resumo.append((nome, divs, taxas, distintas, nterm))
        print("%-62s" % nome + "".join("%14.6f" % t for t in taxas))
    print()
    print("# detalhe: divergencias absolutas | saidas distintas | pares nao-terminantes")
    for nome, divs, taxas, distintas, nterm in resumo:
        print("%-62s" % nome + " div=" + ",".join(str(d) for d in divs)
              + " dist=" + ",".join(str(d) for d in distintas)
              + " nterm=" + ",".join(str(d) for d in nterm))
    print()
    print("# veredito da sonda contra o criterio de morte de T-083")
    print("# apto-literal    : taxa < 1% nos CINCO primos (letra do criterio; taxa 0 passa)")
    print("# apto-detectavel : 0 < taxa < 1% nos CINCO primos (leitura conservadora)")
    lit = [n for n, d, t, x, z in resumo if all(v < 0.01 for v in t)]
    det = [n for n, d, t, x, z in resumo if all(0 < v < 0.01 for v in t)]
    print("apto-literal    (%d): %s" % (len(lit), "; ".join(lit) if lit else "NENHUM"))
    print("apto-detectavel (%d): %s" % (len(det), "; ".join(det) if det else "NENHUM"))
    print()
    vivos = [(n, t) for n, d, t, x, z in resumo if all(v > 0 for v in t)]
    if vivos:
        vivos.sort(key=lambda r: max(r[1]))
        print("# piso: menor taxa MAXIMA entre os que acusam nos cinco primos (5 primeiros)")
        for n, t in vivos[:5]:
            print("#   %-62s max=%.6f  taxas=%s" % (n, max(t), [round(v, 6) for v in t]))
    eq = [n for n, d, t, x, z in resumo if all(v == 0 for v in t)]
    print("# equivalentes (taxa 0 nos cinco primos, %d): %s" % (len(eq), "; ".join(eq) if eq else "NENHUM"))
    print()
    print("# tempo total %.1f s" % (time.perf_counter() - t0))


main()
