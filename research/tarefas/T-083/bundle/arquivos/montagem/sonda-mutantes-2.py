# Sonda de montagem T-083, rodada 2 - candidatos escolhidos para DISPARAR RARO.
# A rodada 1 nao achou nenhum mutante com 0 < taxa < 1% nos cinco primos; o menor
# maximo entre os que acusam foi 0,567. Esta rodada testa se a ausencia e do catalogo
# ou da estrutura, atacando de proposito as configuracoes de digito mais raras:
# limiares deslocados para o extremo do codominio de val, e mutacoes de rx/ry.
import time

PRIMOS = [2, 3, 5, 7, 11]
N_LO, N_HI = 201, 400
CAP = 200


def original(n, k, p):
    x = k; y = n - k; carries = 0; carry = 0
    while x > 0 or y > 0 or carry > 0:
        rx = x % p; ry = y % p
        val = rx + ry + carry
        if val >= p:
            carries += 1
            carry = val // p
        else:
            carry = 0
        x //= p; y //= p
    return carries


def _gen(rxf, ryf, valf, thrf, carryf, elsef, stepf):
    def f(n, k, p):
        x = k; y = n - k; c = 0; carry = 0; it = 0
        while x > 0 or y > 0 or carry > 0:
            it += 1
            if it > CAP: return None
            rx = rxf(x, p); ry = ryf(y, p)
            val = valf(rx, ry, carry, p)
            if thrf(val, p, rx, ry, carry):
                c += 1
                carry = carryf(val, p)
            else:
                carry = elsef(val, p)
            x, y = stepf(x, y, p)
        return c
    return f


RX0 = lambda x, p: x % p
RY0 = lambda y, p: y % p
V0 = lambda rx, ry, c, p: rx + ry + c
T0 = lambda v, p, rx, ry, c: v >= p
C0 = lambda v, p: v // p
E0 = lambda v, p: 0
S0 = lambda x, y, p: (x // p, y // p)

# O codominio de val no original e [0, 2p-1]. O ramo do if executa em [p, 2p-1].
# val == 2p-1 e a configuracao mais rara do ramo (rx=ry=p-1 e carry=1).
MUTANTES = [
    ("R1  rx = x % (p + 1)", _gen(lambda x, p: x % (p + 1), RY0, V0, T0, C0, E0, S0)),
    ("R2  ry = y % (p + 1)", _gen(RX0, lambda y, p: y % (p + 1), V0, T0, C0, E0, S0)),
    ("R3  rx = x % (p * p)", _gen(lambda x, p: x % (p * p), RY0, V0, T0, C0, E0, S0)),
    ("R4  rx = x // p       (no lugar de x % p)", _gen(lambda x, p: x // p, RY0, V0, T0, C0, E0, S0)),
    ("T8  if val >= 2*p - 1     (extremo alto do codominio)", _gen(RX0, RY0, V0, lambda v, p, rx, ry, c: v >= 2 * p - 1, C0, E0, S0)),
    ("T9  if val > 2*p - 2      (reescrita de >= 2p-1)", _gen(RX0, RY0, V0, lambda v, p, rx, ry, c: v > 2 * p - 2, C0, E0, S0)),
    ("T10 if val >= p and val < 2*p - 1  (perde so o topo)", _gen(RX0, RY0, V0, lambda v, p, rx, ry, c: p <= v < 2 * p - 1, C0, E0, S0)),
    ("T11 if val >= p and rx > 0         (perde rx == 0)", _gen(RX0, RY0, V0, lambda v, p, rx, ry, c: v >= p and rx > 0, C0, E0, S0)),
    ("T12 if val >= p and carry == 0     (perde carry de entrada)", _gen(RX0, RY0, V0, lambda v, p, rx, ry, c: v >= p and c == 0, C0, E0, S0)),
    ("T13 if val >= p or rx == p - 1", _gen(RX0, RY0, V0, lambda v, p, rx, ry, c: v >= p or rx == p - 1, C0, E0, S0)),
    ("C9  carry = val // p if val < 2*p - 1 else 0  (so o topo)", _gen(RX0, RY0, V0, T0, lambda v, p: v // p if v < 2 * p - 1 else 0, E0, S0)),
    ("C10 carry = 1 - val // p", _gen(RX0, RY0, V0, T0, lambda v, p: 1 - v // p, E0, S0)),
    ("V9  val = rx + ry + carry, com rx e ry trocados de posicao (nulo)", _gen(RX0, RY0, lambda rx, ry, c, p: ry + rx + c, T0, C0, E0, S0)),
    ("V10 val = rx + ry + carry * carry", _gen(RX0, RY0, lambda rx, ry, c, p: rx + ry + c * c, T0, C0, E0, S0)),
    ("V11 val = rx + ry + carry + p     (soma o proprio p)", _gen(RX0, RY0, lambda rx, ry, c, p: rx + ry + c + p, T0, C0, E0, S0)),
    ("S6  x //= p, y //= p  ->  x, y = x // p, y // p invertidos (y//p, x//p)", _gen(RX0, RY0, V0, T0, C0, E0, lambda x, y, p: (y // p, x // p))),
]


def main():
    t0 = time.perf_counter()
    pares = sum(n + 1 for n in range(N_LO, N_HI + 1))
    print("# sonda rodada 2 - n de %d a %d, %d pares por primo, primos %s" % (N_LO, N_HI, pares, PRIMOS))
    print("# alvo: mutante que dispare RARO. Criterio: 0 < taxa < 1%% nos cinco primos.")
    print()
    base = {}
    for p in PRIMOS:
        arr = []
        for n in range(N_LO, N_HI + 1):
            for k in range(n + 1):
                arr.append(original(n, k, p))
        base[p] = arr
    hdr = "%-64s" % "mutante" + "".join("%13s" % ("p=" + str(p)) for p in PRIMOS)
    print(hdr)
    print("-" * len(hdr))
    res = []
    for nome, fn in MUTANTES:
        taxas = []; divs = []; dist = []; nterm = []
        for p in PRIMOS:
            i = 0; d = 0; s = set(); nt = 0
            for n in range(N_LO, N_HI + 1):
                for k in range(n + 1):
                    v = fn(n, k, p)
                    if v is None:
                        nt += 1; d += 1
                    else:
                        s.add(v)
                        if v != base[p][i]: d += 1
                    i += 1
            divs.append(d); taxas.append(d / pares); dist.append(len(s)); nterm.append(nt)
        res.append((nome, divs, taxas, dist, nterm))
        print("%-64s" % nome + "".join("%13.6f" % t for t in taxas))
    print()
    for nome, divs, taxas, dist, nterm in res:
        print("%-64s div=%s dist=%s nterm=%s" % (nome, ",".join(map(str, divs)), ",".join(map(str, dist)), ",".join(map(str, nterm))))
    print()
    det = [n for n, d, t, x, z in res if all(0 < v < 0.01 for v in t)]
    eq = [n for n, d, t, x, z in res if all(v == 0 for v in t)]
    print("apto-detectavel (0 < taxa < 1%% nos cinco) (%d): %s" % (len(det), "; ".join(det) if det else "NENHUM"))
    print("equivalentes (%d): %s" % (len(eq), "; ".join(eq) if eq else "NENHUM"))
    vivos = sorted([(n, t) for n, d, t, x, z in res if all(v > 0 for v in t)], key=lambda r: max(r[1]))
    print("# piso desta rodada (5 menores taxas maximas entre os que acusam nos cinco):")
    for n, t in vivos[:5]:
        print("#   %-64s max=%.6f taxas=%s" % (n, max(t), [round(v, 6) for v in t]))
    print()
    print("# tempo %.1f s" % (time.perf_counter() - t0))


main()
