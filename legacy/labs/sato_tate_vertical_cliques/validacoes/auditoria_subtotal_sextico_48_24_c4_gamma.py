#!/usr/bin/env python3
"""Audita o subtotal sextico acumulado das orbitas de tamanho 48 e 24."""

from __future__ import annotations

import csv
from math import gcd
from pathlib import Path

from validacao_kovacikova_parametros_paley import u_for_prime


S6_48_CSV = Path("resultados/subtotal_sextico_tamanho48_c4_gamma.csv")
S6_24_CSV = Path("resultados/subtotal_sextico_tamanho24_c4_gamma.csv")
OUTPUT_CSV = Path("resultados/subtotal_sextico_48_24_c4_gamma.csv")
PRIMES = [13, 17, 29, 37, 41, 53]


def subtotal_formula(p: int) -> int:
    u = u_for_prime(p)
    return 24 * (36 * p * p - 18 * p * u - 816 * p + 180 * u + 3450)


def gcd_of(values: list[int]) -> int:
    out = 0
    for value in values:
        out = gcd(out, abs(value))
    return out


def main() -> int:
    s6_48_rows = {
        int(row["p"]): row for row in csv.DictReader(S6_48_CSV.open(encoding="utf-8"))
    }
    s6_24_rows = {
        int(row["p"]): row for row in csv.DictReader(S6_24_CSV.open(encoding="utf-8"))
    }

    out_rows = []
    failures = []
    residuals = []
    for p in PRIMES:
        s6_48 = int(s6_48_rows[p]["subtotal_com_multiplicidade"])
        s6_24 = int(s6_24_rows[p]["subtotal_com_multiplicidade"])
        subtotal = s6_48 + s6_24
        expected = subtotal_formula(p)
        r_ge6 = int(s6_48_rows[p]["R_ge6"])
        residual = r_ge6 - subtotal
        residuals.append(residual)
        ok = subtotal == expected
        out_rows.append(
            {
                "p": p,
                "u": u_for_prime(p),
                "S6_48": s6_48,
                "S6_24": s6_24,
                "subtotal_48_24": subtotal,
                "formula": expected,
                "diff": subtotal - expected,
                "ok": ok,
                "R_ge6": r_ge6,
                "R_ge7_parcial_48_24": residual,
            }
        )
        if not ok:
            failures.append((p, subtotal, expected))

    OUTPUT_CSV.parent.mkdir(parents=True, exist_ok=True)
    with OUTPUT_CSV.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=list(out_rows[0]))
        writer.writeheader()
        writer.writerows(out_rows)

    all_ok = not failures and len(out_rows) == len(PRIMES)

    print("[VALIDACAO]")
    print("hipotese: os subtotais sexticos 48+24 somam uma formula em p e u_p")
    print("arquivo_teorico: teorias/subtotal_sextico_48_24_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_subtotal_sextico_48_24_c4_gamma.py")
    print("entrada: resultados/subtotal_sextico_tamanho48_c4_gamma.csv + resultados/subtotal_sextico_tamanho24_c4_gamma.csv")
    print("criterio_sucesso: subtotal acumulado coincide com 24(36p^2-18pu-816p+180u+3450)")
    print("nivel_rigor: R2 computacional local composicional")
    print()
    print("formula: S6_48_24 = 24*(36p^2 - 18p*u_p - 816p + 180u_p + 3450)")
    for row in out_rows:
        print(
            "p={p:3d} u={u:5d} S6_48={S6_48:9d} S6_24={S6_24:9d} subtotal={subtotal_48_24:9d} "
            "formula={formula:9d} diff={diff:4d} R_ge7_48_24={R_ge7_parcial_48_24:10d} ok={ok}".format(
                **row
            )
        )
    print()
    print("[RESIDUO_PARCIAL_48_24]")
    print(f"gcd_R_ge7_parcial_48_24_naozero={gcd_of([x for x in residuals if x != 0])}")
    print(f"sinais_R_ge7_parcial_48_24={sorted({-1 if x < 0 else 1 if x > 0 else 0 for x in residuals})}")
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print("resultado_obtido: subtotal sextico acumulado 48+24 auditado e residuo parcial salvo")
    print("limite_da_validacao: composicional a partir de S1-277/S1-279; nao fecha grau 6 total e nao valida X_k ou W_3")
    print("proximo_passo: diagnosticar orbitas sexticas de tamanho 12")
    if failures:
        print(f"falhas={failures}")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
