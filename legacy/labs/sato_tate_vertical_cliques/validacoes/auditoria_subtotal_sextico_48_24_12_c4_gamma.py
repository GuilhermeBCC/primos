#!/usr/bin/env python3
"""Audita o subtotal sextico acumulado das orbitas de tamanho 48, 24 e 12."""

from __future__ import annotations

import csv
from math import gcd
from pathlib import Path

from validacao_kovacikova_parametros_paley import u_for_prime


S6_48_24_CSV = Path("resultados/subtotal_sextico_48_24_c4_gamma.csv")
DIAG12_CSV = Path("resultados/diagnostico_sexticas_tamanho12_c4_gamma.csv")
OUTPUT_CSV = Path("resultados/subtotal_sextico_48_24_12_c4_gamma.csv")
PRIMES = [13, 17, 29, 37, 41, 53]


def subtotal_formula(p: int) -> int:
    u = u_for_prime(p)
    return 12 * (83 * p * p - 36 * p * u - 1760 * p + 364 * u + 7277)


def gcd_of(values: list[int]) -> int:
    out = 0
    for value in values:
        out = gcd(out, abs(value))
    return out


def main() -> int:
    accum_rows = {
        int(row["p"]): row for row in csv.DictReader(S6_48_24_CSV.open(encoding="utf-8"))
    }
    diag12_rows = list(csv.DictReader(DIAG12_CSV.open(encoding="utf-8")))
    size12_rows = [row for row in diag12_rows if int(row["tamanho"]) == 12]

    out_rows = []
    failures = []
    residuals = []
    for p in PRIMES:
        s6_48_24 = int(accum_rows[p]["subtotal_48_24"])
        rep_sum_12 = sum(int(row[f"valor_p{p}"]) for row in size12_rows)
        s6_12 = 12 * rep_sum_12
        subtotal = s6_48_24 + s6_12
        expected = subtotal_formula(p)
        r_ge6 = int(accum_rows[p]["R_ge6"])
        residual = r_ge6 - subtotal
        residuals.append(residual)
        ok = subtotal == expected
        out_rows.append(
            {
                "p": p,
                "u": u_for_prime(p),
                "S6_48_24": s6_48_24,
                "soma_representantes_12": rep_sum_12,
                "S6_12": s6_12,
                "subtotal_48_24_12": subtotal,
                "formula": expected,
                "diff": subtotal - expected,
                "ok": ok,
                "R_ge6": r_ge6,
                "R_ge7_parcial_48_24_12": residual,
            }
        )
        if not ok:
            failures.append((p, subtotal, expected))

    OUTPUT_CSV.parent.mkdir(parents=True, exist_ok=True)
    with OUTPUT_CSV.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=list(out_rows[0]))
        writer.writeheader()
        writer.writerows(out_rows)

    all_ok = len(size12_rows) == 11 and not failures

    print("[VALIDACAO]")
    print("hipotese: os subtotais sexticos 48+24+12 somam uma formula em p e u_p")
    print("arquivo_teorico: teorias/subtotal_sextico_48_24_12_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_subtotal_sextico_48_24_12_c4_gamma.py")
    print("entrada: resultados/subtotal_sextico_48_24_c4_gamma.csv + resultados/diagnostico_sexticas_tamanho12_c4_gamma.csv")
    print("criterio_sucesso: subtotal acumulado coincide com 12(83p^2-36pu-1760p+364u+7277)")
    print("nivel_rigor: R2 computacional local composicional")
    print()
    print("formula: S6_48_24_12 = 12*(83p^2 - 36p*u_p - 1760p + 364u_p + 7277)")
    print(f"orbitas_tamanho12={len(size12_rows)}")
    for row in out_rows:
        print(
            "p={p:3d} u={u:5d} S6_48_24={S6_48_24:9d} S6_12={S6_12:8d} subtotal={subtotal_48_24_12:9d} "
            "formula={formula:9d} diff={diff:4d} R_ge7_48_24_12={R_ge7_parcial_48_24_12:10d} ok={ok}".format(
                **row
            )
        )
    print()
    print("[RESIDUO_PARCIAL_48_24_12]")
    print(f"gcd_R_ge7_parcial_48_24_12_naozero={gcd_of([x for x in residuals if x != 0])}")
    print(f"sinais_R_ge7_parcial_48_24_12={sorted({-1 if x < 0 else 1 if x > 0 else 0 for x in residuals})}")
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print("resultado_obtido: subtotal sextico acumulado 48+24+12 auditado e residuo parcial salvo")
    print("limite_da_validacao: composicional a partir de S1-277/S1-279/S1-281; nao fecha grau 6 total e nao valida X_k ou W_3")
    print("proximo_passo: diagnosticar orbitas sexticas pequenas de tamanho 8/6/4/1")
    if failures:
        print(f"falhas={failures}")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
