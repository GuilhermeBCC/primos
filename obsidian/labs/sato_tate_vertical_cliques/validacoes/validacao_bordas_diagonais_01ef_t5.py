from validacao_kovacikova_parametros_paley import a_v, chi, t5_value
from validacao_reducao_afim_01ef_t5 import reduced_01ef_sum


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]


def unrestricted_weight_v1v(p):
    total = 0
    for v in range(p):
        if v in (0, 1):
            continue
        av = a_v(v, p)
        total += chi(v * (1 - v), p) * av * av
    return total


def unrestricted_weight_v(p):
    return sum(chi(v, p) * a_v(v, p) ** 2 for v in range(p) if v not in (0, 1))


def diagonal_contribution(p):
    total = 0
    for v in range(p):
        if v in (0, 1):
            continue
        for x in range(p):
            total += chi(v * (1 - v), p) * chi((x * (1 - x) * (x - v)) ** 2, p)
    return total


def symmetry_failures(p):
    failures = []
    for v in range(p):
        if v in (0, 1):
            continue
        if a_v(1 - v, p) != a_v(v, p):
            failures.append(("one_minus_v", v, a_v(1 - v, p), a_v(v, p)))
        inv = pow(v, -1, p)
        if a_v(inv, p) != chi(v, p) * a_v(v, p):
            failures.append(("inverse", v, a_v(inv, p), chi(v, p) * a_v(v, p)))
    return failures


def main():
    print("[VALIDACAO]")
    print("hipotese: R_01ef=T5 segue de simetrias de Legendre e da contribuicao diagonal -(p-3)")
    print("arquivo_teorico: teorias/prova_sublema_01ef_t5_v1.md")
    print("arquivo_teste: validacoes/validacao_bordas_diagonais_01ef_t5.py")
    print("entrada: primos p=13..149")
    print("nivel_rigor: R3 para auditoria computacional de uma prova formal curta")
    print("criterio_sucesso: simetrias sem falhas, diagonal=-(p-3), R_01ef=unrestricted-diagonal=T5")
    print()

    failures = []
    for p in PRIMES:
        sym_fail = symmetry_failures(p)
        raw_v = unrestricted_weight_v(p)
        raw_v1v = unrestricted_weight_v1v(p)
        diag = diagonal_contribution(p)
        reduced = reduced_01ef_sum(p)
        expected_diag = -(p - 3)
        t5 = t5_value(p)
        ok = (
            not sym_fail
            and raw_v == raw_v1v
            and diag == expected_diag
            and reduced == raw_v1v - diag
            and reduced == t5
            and t5 == raw_v + p - 3
        )
        print(
            "p={p:3d} sym_fail={sf:2d} sum_chiv={raw_v:7d} sum_chiv1v={raw_v1v:7d} "
            "diag={diag:5d} expected_diag={expected_diag:5d} R_01ef={reduced:7d} T5={t5:7d} ok={ok}".format(
                p=p,
                sf=len(sym_fail),
                raw_v=raw_v,
                raw_v1v=raw_v1v,
                diag=diag,
                expected_diag=expected_diag,
                reduced=reduced,
                t5=t5,
                ok=ok,
            )
        )
        if not ok:
            failures.append((p, sym_fail[:3], raw_v, raw_v1v, diag, reduced, t5))

    print()
    if failures:
        print(f"resultado_obtido: falhas={failures}")
        print("status: FALHOU")
        print("observacoes: revisar simetrias de Legendre, diagonal ou restricoes da soma reduzida.")
    else:
        print("resultado_obtido: a decomposicao formal R_01ef=T5 passou em todos os primos testados.")
        print("status: PASSOU")
        print("observacoes: a prova usa apenas mudancas de variavel de Legendre e a soma quadratica sum chi(v(1-v))=-1.")


if __name__ == "__main__":
    main()
