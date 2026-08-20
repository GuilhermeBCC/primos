# Medicao de custo para a montagem de T-083.
# Pergunta: quanto custa o lado (A) (v_p via math.comb) por par, e quanto custa
# CADA contador de laco a mais no mesmo par? A resposta decide o desenho do
# programa do executor: se o contador e barato, ele enumera os 49 mutantes na
# mesma passada; se e caro, ele precisa de funil.
import math, time

PRIMOS = [2, 3, 5, 7, 11]


def val_p(n, k, p):
    x = k; y = n - k; c = 0; carry = 0
    while x > 0 or y > 0 or carry > 0:
        rx = x % p; ry = y % p
        val = rx + ry + carry
        if val >= p:
            c += 1; carry = val // p
        else:
            carry = 0
        x //= p; y //= p
    return c


def lado_A_linha(n):
    # v_p(comb(n,k)) para os cinco primos, compartilhando math.comb (desenho de T-064 [0b])
    t = time.perf_counter()
    for k in range(n + 1):
        c = math.comb(n, k)
        for p in PRIMOS:
            v = 0; m = c
            while m % p == 0:
                m //= p; v += 1
    return time.perf_counter() - t


def lado_B_linha(n, mutantes):
    t = time.perf_counter()
    for k in range(n + 1):
        for p in PRIMOS:
            for _ in range(mutantes):
                val_p(n, k, p)
    return time.perf_counter() - t


print("# custo por linha n, cinco primos")
print("%6s %10s %14s %14s %14s %14s" % ("n", "pares", "A (comb)", "B x1", "B x10", "us/par/mut"))
for n in [250, 500, 1000, 1500, 2000]:
    a = lado_A_linha(n)
    b1 = lado_B_linha(n, 1)
    b10 = lado_B_linha(n, 10)
    marg = (b10 - b1) / 9 / (n + 1) * 1e6
    print("%6d %10d %14.4f %14.4f %14.4f %14.3f" % (n, n + 1, a, b1, b10, marg))

print()
# extrapolacao por amostragem: 1 linha a cada 100 na faixa 201..2000
amostra = list(range(250, 2001, 100))
tot_a = 0.0
tot_b1 = 0.0
for n in amostra:
    tot_a += lado_A_linha(n) / (n + 1)
    tot_b1 += lado_B_linha(n, 1) / (n + 1)
med_a = tot_a / len(amostra)
med_b1 = tot_b1 / len(amostra)
pares = sum(n + 1 for n in range(201, 2001))
print("# media por par (amostra de %d linhas): A = %.3f us   B(1 mutante, 5 primos) = %.3f us"
      % (len(amostra), med_a * 1e6, med_b1 * 1e6))
print("# pares por primo na faixa 201..2000 = %d ; total cinco primos = %d" % (pares, pares * 5))
print("# estimativa lado A na faixa inteira (uma vez, compartilhado): %.1f s" % (med_a * pares))
print("# estimativa lado B por mutante na faixa inteira: %.1f s" % (med_b1 * pares))
print("# estimativa 49 mutantes na faixa inteira (B) : %.1f s = %.1f min" % (med_b1 * pares * 49, med_b1 * pares * 49 / 60))
print("# estimativa 49 mutantes na sonda 201..400 (B): %.1f s"
      % (med_b1 * sum(n + 1 for n in range(201, 401)) * 49))
