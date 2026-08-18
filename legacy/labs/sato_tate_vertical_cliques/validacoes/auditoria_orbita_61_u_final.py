#!/usr/bin/env python3
"""Auditoria local da orbita final (6,1) com termo -12-6u."""

from __future__ import annotations

from auditoria_mapa_complemento_512_v10 import PRIMES, chi_table, hadamard, restricted_pattern_counts, u_for_prime


ORBIT = [127, 191, 319]


def rep_value(rep: int, p: int, chi: list[int]) -> int:
    total = 0
    for x in range(p):
        for y in range(p):
            for z in range(p):
                vals = (x, x - 1, y, y - 1, z, z - 1, x - y, x - z, y - z)
                if any(v % p == 0 for v in vals):
                    continue
                term = 1
                for bit in range(9):
                    if (rep >> bit) & 1:
                        term *= chi[vals[bit] % p]
                total += term
    return total


def j_sum(p: int, chi: list[int]) -> int:
    total = 0
    for x in range(p):
        for y in range(p):
            total += chi[(x * (x - 1) * y * (y - 1) * (x - y)) % p]
    return total


def collapsed_components_rep127(p: int, chi: list[int]) -> tuple[int, int, int, int]:
    j_part = 0
    x_border = 0
    y_border = 0
    for x in range(p):
        for y in range(p):
            base = chi[(x * (x - 1) * y * (y - 1) * (x - y)) % p]
            if base == 0:
                continue
            # Para z admissivel:
            # sum_{z != 0,1,x,y} chi(z(z-1)) = -1 - chi(x(x-1)) - chi(y(y-1)).
            j_part += -base
            x_border += -base * chi[(x * (x - 1)) % p]
            y_border += -base * chi[(y * (y - 1)) % p]
    return j_part, x_border, y_border, j_part + x_border + y_border


def run() -> int:
    print("[AUDITORIA_ORBITA_61_U_FINAL]")
    print("hipotese: rep 127 vale -4-2u e orbita [127,191,319] vale -12-6u")
    print("arquivo_teorico: teorias/prova_orbita_61_u_final_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbita_61_u_final.py")
    print(f"primos: {PRIMES}")
    print("nivel_rigor: R3 local, usando identidade interna R3 J(p)=2u")
    print()

    failures = 0
    for p in PRIMES:
        chi = chi_table(p)
        u = u_for_prime(p)
        sums = hadamard(restricted_pattern_counts(p, chi))
        j = j_sum(p, chi)
        j_part, x_border, y_border, collapsed = collapsed_components_rep127(p, chi)
        rep_direct = rep_value(127, p, chi)
        orbit_direct = sum(sums[m] for m in ORBIT)

        expected_j = 2 * u
        expected_j_part = -2 * u
        expected_border = -2
        expected_rep = -4 - 2 * u
        expected_orbit = -12 - 6 * u
        ok = (
            j == expected_j
            and j_part == expected_j_part
            and x_border == expected_border
            and y_border == expected_border
            and collapsed == expected_rep
            and rep_direct == expected_rep
            and orbit_direct == expected_orbit
        )
        print(f"p={p} u={u}")
        print(f"  J={j} esperado_J={expected_j}")
        print(
            f"  componentes_rep127: j_part={j_part} esperado_j_part={expected_j_part} "
            f"x_border={x_border} esperado_borda={expected_border} "
            f"y_border={y_border} esperado_borda={expected_border}"
        )
        print(f"  colapsado={collapsed} rep_direto={rep_direct} esperado_rep={expected_rep}")
        print(f"  orbita={orbit_direct} esperado_orbita={expected_orbit}")
        print(f"  status={'PASSOU' if ok else 'FALHOU'}")
        print()
        if not ok:
            failures += 1

    print(f"status_global: {'PASSOU' if failures == 0 else 'FALHOU'}")
    print("observacoes: a anomalia final com u reduz a -J mais duas bordas constantes")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    raise SystemExit(run())
