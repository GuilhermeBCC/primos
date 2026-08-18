#!/usr/bin/env python3
"""Audita o subtotal das 40 orbitas sexticas de tamanho 48."""

from __future__ import annotations

import csv
from math import gcd
from pathlib import Path

from validacao_kovacikova_parametros_paley import u_for_prime


DIAG_CSV = Path("resultados/diagnostico_sexticas_tamanho48_c4_gamma.csv")
PREFIX_CSV = Path("resultados/prefixo_quintico_c4_gamma.csv")
OUTPUT_CSV = Path("resultados/subtotal_sextico_tamanho48_c4_gamma.csv")
PRIMES = [13, 17, 29, 37, 41, 53]


def subtotal_formula(p: int) -> int:
    u = u_for_prime(p)
    return 48 * (9 * p * p - 4 * p * u - 256 * p + 54 * u + 1157)


def gcd_of(values: list[int]) -> int:
    out = 0
    for value in values:
        out = gcd(out, abs(value))
    return out


def main() -> int:
    diag_rows = list(csv.DictReader(DIAG_CSV.open(encoding="utf-8")))
    prefix_rows = {
        int(row["p"]): row for row in csv.DictReader(PREFIX_CSV.open(encoding="utf-8"))
    }
    size48_rows = [row for row in diag_rows if int(row["tamanho"]) == 48]

    out_rows = []
    failures = []
    partial_residuals = []
    for p in PRIMES:
        rep_sum = sum(int(row[f"valor_p{p}"]) for row in size48_rows)
        subtotal = 48 * rep_sum
        expected = subtotal_formula(p)
        residual_ge6 = int(prefix_rows[p]["residual_ge6"])
        residual_after_s6_48 = residual_ge6 - subtotal
        partial_residuals.append(residual_after_s6_48)
        ok = subtotal == expected
        out_rows.append(
            {
                "p": p,
                "u": u_for_prime(p),
                "soma_representantes": rep_sum,
                "subtotal_com_multiplicidade": subtotal,
                "formula": expected,
                "diff": subtotal - expected,
                "ok": ok,
                "R_ge6": residual_ge6,
                "R_ge7_parcial": residual_after_s6_48,
            }
        )
        if not ok:
            failures.append((p, subtotal, expected))

    OUTPUT_CSV.parent.mkdir(parents=True, exist_ok=True)
    with OUTPUT_CSV.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=list(out_rows[0]))
        writer.writeheader()
        writer.writerows(out_rows)

    all_ok = len(size48_rows) == 40 and not failures

    print("[VALIDACAO]")
    print("hipotese: as 40 orbitas sexticas de tamanho 48 somam uma formula em p e u_p")
    print("arquivo_teorico: teorias/subtotal_sextico_tamanho48_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_subtotal_sextico_tamanho48_c4_gamma.py")
    print("entrada: resultados/diagnostico_sexticas_tamanho48_c4_gamma.csv")
    print("criterio_sucesso: subtotal com multiplicidade 48 coincide com 48(9p^2-4pu-256p+54u+1157)")
    print("nivel_rigor: R2 computacional local")
    print()
    print("formula: S6_48 = 48*(9p^2 - 4p*u_p - 256p + 54u_p + 1157)")
    print(f"orbitas_tamanho48={len(size48_rows)}")
    for row in out_rows:
        print(
            "p={p:3d} u={u:5d} reps={soma_representantes:6d} subtotal={subtotal_com_multiplicidade:9d} "
            "formula={formula:9d} diff={diff:4d} R_ge6={R_ge6:9d} R_ge7_parcial={R_ge7_parcial:10d} ok={ok}".format(
                **row
            )
        )
    print()
    print("[RESIDUO_PARCIAL]")
    print(f"gcd_R_ge7_parcial_naozero={gcd_of([x for x in partial_residuals if x != 0])}")
    print(f"sinais_R_ge7_parcial={sorted({-1 if x < 0 else 1 if x > 0 else 0 for x in partial_residuals})}")
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print("resultado_obtido: subtotal das orbitas sexticas de tamanho 48 auditado e residuo parcial salvo")
    print("limite_da_validacao: usa valores de representantes da S1-276; nao prova simbolica, nao fecha grau 6 total e nao valida X_k ou W_3")
    print("proximo_passo: diagnosticar orbitas sexticas de tamanho 24")
    if failures:
        print(f"falhas={failures}")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
