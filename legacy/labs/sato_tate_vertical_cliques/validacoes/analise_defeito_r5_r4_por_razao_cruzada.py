from collections import defaultdict


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]


def chi(a, p):
    a %= p
    if a == 0:
        return 0
    return 1 if pow(a, (p - 1) // 2, p) == 1 else -1


def inv(a, p):
    return pow(a % p, p - 2, p)


def domain(p):
    return [x for x in range(p) if x not in (0, 1)]


def k4(p, u, v):
    return chi(u * v * (u - 1) * (v - 1) * (u - v), p)


def q_inner(p, u, v):
    total = 0
    for w in range(p):
        if w in (0, 1, u, v):
            continue
        total += chi(w * (w - 1) * (w - u) * (w - v), p)
    return total


def cross_ratio(p, a, b, c, d):
    return ((a - c) * (b - d) * inv((a - d) * (b - c), p)) % p


def anharmonic_orbit(p, lam):
    vals = set()
    candidates = [
        lam,
        1 - lam,
        inv(lam, p),
        1 - inv(lam, p),
        inv(1 - lam, p),
        lam * inv(lam - 1, p),
    ]
    for x in candidates:
        x %= p
        if x not in (0, 1):
            vals.add(x)
    return tuple(sorted(vals))


def canonical_cross_ratio(p, u, v):
    values = set()
    points = [0, 1, u, v]
    for a in points:
        for b in points:
            if b == a:
                continue
            for c in points:
                if c in (a, b):
                    continue
                for d in points:
                    if d in (a, b, c):
                        continue
                    values.add(cross_ratio(p, a, b, c, d))
    orbit = set()
    for value in values:
        orbit.update(anharmonic_orbit(p, value))
    return tuple(sorted(orbit))


def main():
    print("[VALIDACAO]")
    print("hipotese: o defeito de R5=(p-4)R4 pode cancelar por classes de razao cruzada")
    print("arquivo_teorico: teorias/defeito_r5_r4_razao_cruzada_v1_beta.md")
    print("arquivo_teste: validacoes/analise_defeito_r5_r4_por_razao_cruzada.py")
    print("entrada: pares ordenados (u,v), u,v distintos fora de {0,1}")
    print("criterio_sucesso_exploratorio: soma do defeito por classe anharmonica igual a zero")
    print("nivel_rigor: R1")
    print()

    global_failures = []
    class_failures = []
    for p in PRIMES:
        by_class = defaultdict(int)
        total_defect = 0
        for u in domain(p):
            for v in domain(p):
                if u == v:
                    continue
                defect = k4(p, u, v) * (q_inner(p, u, v) - (p - 4))
                by_class[canonical_cross_ratio(p, u, v)] += defect
                total_defect += defect

        nonzero_classes = [(cls, val) for cls, val in by_class.items() if val != 0]
        if total_defect != 0:
            global_failures.append((p, total_defect))
        if nonzero_classes:
            class_failures.append((p, len(nonzero_classes), nonzero_classes[:5]))

        print(f"p={p}")
        print(f"  classes_anharmonicas: {len(by_class)}")
        print(f"  defeito_global: {total_defect}")
        print(f"  classes_com_defeito_nao_zero: {len(nonzero_classes)}")
        print(f"  primeiras_classes_nao_zero: {nonzero_classes[:5]}")
        print()

    if global_failures:
        print(f"resultado_obtido: falha global inesperada {global_failures}")
        print("status: FALHOU")
    elif class_failures:
        print("resultado_obtido: defeito global zera, mas nao zera por classe anharmonica individual")
        print("status: PASSOU_COMO_DIAGNOSTICO_NEGATIVO")
    else:
        print("resultado_obtido: defeito zera em cada classe anharmonica")
        print("status: PASSOU_COMO_ESTRUTURA_LOCALIZADA")

    print("observacoes: se houver classes nao nulas, a prova deve acoplar classes ou usar uma identidade global mais forte")


if __name__ == "__main__":
    main()
