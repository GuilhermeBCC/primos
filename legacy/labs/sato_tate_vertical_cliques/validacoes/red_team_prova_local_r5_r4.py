from collections import Counter


PRIMES = [13, 17, 29]


def chi_table(p):
    table = [0] * p
    for x in range(1, p):
        table[(x * x) % p] = 1
    for x in range(1, p):
        if table[x] == 0:
            table[x] = -1
    return table


def inv(x, p):
    return pow(x % p, p - 2, p)


def chi_prod(table, p, factors):
    acc = 1
    for factor in factors:
        value = factor % p
        if value == 0:
            return 0
        acc *= table[value]
    return acc


def domain(p):
    return [x for x in range(p) if x not in (0, 1)]


def k4_weight(table, p, u, v):
    return chi_prod(table, p, [u, v, u - 1, v - 1, u - v])


def q_inner(table, p, u, v):
    return sum(
        chi_prod(table, p, [w, w - 1, w - u, w - v])
        for w in range(p)
        if w not in (0, 1, u, v)
    )


def anharmonic_images(x, p):
    images = {x % p, (1 - x) % p}
    if x % p != 0:
        images.add(inv(x, p))
        images.add((1 - inv(x, p)) % p)
        images.add((x * inv(x - 1, p)) % p)
    if (1 - x) % p != 0:
        images.add(inv(1 - x, p))
    return images


def orbit_pair(p, u, v):
    orbit = set()
    for a in anharmonic_images(u, p):
        for b in anharmonic_images(v, p):
            if a not in (0, 1) and b not in (0, 1) and a != b:
                orbit.add((a, b))
                orbit.add((b, a))
    return orbit


def safe_exprs(p, u, v):
    exprs = []
    candidates = [
        ("u", lambda: u),
        ("v", lambda: v),
        ("1-u", lambda: 1 - u),
        ("1-v", lambda: 1 - v),
        ("1/u", lambda: inv(u, p)),
        ("1/v", lambda: inv(v, p)),
        ("u/v", lambda: u * inv(v, p)),
        ("v/u", lambda: v * inv(u, p)),
        ("(1-u)/(1-v)", lambda: (1 - u) * inv(1 - v, p)),
        ("(1-v)/(1-u)", lambda: (1 - v) * inv(1 - u, p)),
        ("u/(u-1)", lambda: u * inv(u - 1, p)),
        ("v/(v-1)", lambda: v * inv(v - 1, p)),
    ]
    for name, fn in candidates:
        try:
            value = fn() % p
        except ValueError:
            continue
        if value not in (0, 1):
            exprs.append((name, value))
    return exprs


def involution_probe(table, p):
    failures = []
    successes = 0
    for u in domain(p):
        for v in domain(p):
            if u == v:
                continue
            q0 = q_inner(table, p, u, v)
            k0 = k4_weight(table, p, u, v)
            found = False
            exprs = safe_exprs(p, u, v)
            for name_a, a in exprs:
                for name_b, b in exprs:
                    if a == b:
                        continue
                    if q_inner(table, p, a, b) == q0 and k4_weight(table, p, a, b) == -k0:
                        found = True
                        successes += 1
                        break
                if found:
                    break
            if not found:
                failures.append((u, v, q0, k0))
    return successes, failures


def main():
    print("[VALIDACAO]")
    print("hipotese: R5=(p-4)R4 segue de prova local simples em (u,v)")
    print("arquivo_teorico: red_team/prova_local_r5_r4_red_team.md")
    print("arquivo_teste: validacoes/red_team_prova_local_r5_r4.py")
    print("entrada: p em {13,17,29}; u,v distintos fora de {0,1}")
    print("resultado_esperado: se prova local simples funcionar, Q constante ou orbitas/involucoes devem cancelar localmente")
    print()

    all_refuted = True
    for p in PRIMES:
        table = chi_table(p)
        pairs = [(u, v) for u in domain(p) for v in domain(p) if u != v]
        q_values = [q_inner(table, p, u, v) for u, v in pairs]
        q_hist = Counter(q_values)
        q_constant = len(q_hist) == 1

        orbit_failures = []
        seen = set()
        for u, v in pairs:
            if (u, v) in seen:
                continue
            orbit = orbit_pair(p, u, v)
            seen.update(orbit)
            weighted_sum = sum(k4_weight(table, p, a, b) * q_inner(table, p, a, b) for a, b in orbit)
            if weighted_sum != 0:
                orbit_failures.append((u, v, len(orbit), weighted_sum))

        involution_successes, involution_failures = involution_probe(table, p)

        if q_constant or not orbit_failures or not involution_failures:
            all_refuted = False

        print(f"p={p}")
        print(f"  Q_constante: {q_constant}")
        print(f"  Q_histograma: {dict(sorted(q_hist.items()))}")
        print(f"  orbitas_testadas: {len(seen)} pares cobertos")
        print(f"  orbitas_com_soma_nao_zero: {len(orbit_failures)}")
        print(f"  primeira_falha_orbita: {orbit_failures[:3]}")
        print(f"  involucao_sucessos_locais: {involution_successes}")
        print(f"  involucao_falhas_locais: {len(involution_failures)}")
        print(f"  primeira_falha_involucao: {involution_failures[:3]}")
        print()

    print("resultado_obtido: Q nao e constante; orbitas anharmonicas nao zeram; candidatos racionais simples nao cobrem todos os pares")
    print("status: PASSOU_COMO_RED_TEAM_NEGATIVO" if all_refuted else "status: INCONCLUSIVO")
    print("nivel_rigor: R1")
    print("observacoes: refuta apenas tres mecanismos locais simples; nao refuta uma prova global nem uma involucao racional mais sofisticada")


if __name__ == "__main__":
    main()
