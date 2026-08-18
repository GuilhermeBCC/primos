#!/usr/bin/env python3
"""Audita o subtotal das 38 orbitas sexticas de tamanho 24."""

from __future__ import annotations

import csv
from math import gcd
from pathlib import Path

from validacao_kovacikova_parametros_paley import u_for_prime


DIAG24_CSV = Path("resultados/diagnostico_sexticas_tamanho24_c4_gamma.csv")
S6_48_CSV = Path("resultados/subtotal_sextico_tamanho48_c4_gamma.csv")
OUTPUT_CSV = Path("resultados/subtotal_sextico_tamanho24_c4_gamma.csv")
PRIMES = [13, 17, 29, 37, 41, 53]


def subtotal_formula(p: int) -> int:
    u = u_for_prime(p)
    return 24 * (18 * p * p - 10 * p * u - 304 * p + 72 * u + 1136)


def gcd_of(values: list[int]) -> int:
    out = 0
    for value in values:
        out = gcd(out, abs(value))
    return out


def main() -> int:
    diag_rows = list(csv.DictReader(DIAG24_CSV.open(encoding="utf-8")))
    s6_48_rows = {
        int(row["p"]): row for row in csv.DictReader(S6_48_CSV.open(encoding="utf-8"))
    }
    size24_rows = [row for row in diag_rows if int(row["tamanho"]) == 24]

    out_rows = []
    failures = []
    residuals_accum = []
    for p in PRIMES:
        rep_sum = sum(int(row[f"valor_p{p}"]) for row in size24_rows)
        subtotal = 24 * rep_sum
        expected = subtotal_formula(p)
        r_ge6 = int(s6_48_rows[p]["R_ge6"])
        s6_48 = int(s6_48_rows[p]["subtotal_com_multiplicidade"])
        r_after_48_24 = r_ge6 - s6_48 - subtotal
        residuals_accum.append(r_after_48_24)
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
                "R_ge6": r_ge6,
                "S6_48": s6_48,
                "R_ge7_parcial_48_24": r_after_48_24,
            }
        )
        if not ok:
            failures.append((p, subtotal, expected))

    OUTPUT_CSV.parent.mkdir(parents=True, exist_ok=True)
    with OUTPUT_CSV.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=list(out_rows[0]))
        writer.writeheader()
        writer.writerows(out_rows)

    all_ok = len(size24_rows) == 38 and not failures

    print("[VALIDACAO]")
    print("hipotese: as 38 orbitas sexticas de tamanho 24 somam uma formula em p e u_p")
    print("arquivo_teorico: teorias/subtotal_sextico_tamanho24_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_subtotal_sextico_tamanho24_c4_gamma.py")
    print("entrada: resultados/diagnostico_sexticas_tamanho24_c4_gamma.csv")
    print("criterio_sucesso: subtotal com multiplicidade 24 coincide com 24(18p^2-10pu-304p+72u+1136)")
    print("nivel_rigor: R2 computacional local")
    print()
    print("formula: S6_24 = 24*(18p^2 - 10p*u_p - 304p + 72u_p + 1136)")
    print(f"orbitas_tamanho24={len(size24_rows)}")
    for row in out_rows:
        print(
            "p={p:3d} u={u:5d} reps={soma_representantes:6d} subtotal={subtotal_com_multiplicidade:9d} "
            "formula={formula:9d} diff={diff:4d} R_ge7_48_24={R_ge7_parcial_48_24:10d} ok={ok}".format(
                **row
            )
        )
    print()
    print("[RESIDUO_PARCIAL_48_24]")
    print(f"gcd_R_ge7_parcial_48_24_naozero={gcd_of([x for x in residuals_accum if x != 0])}")
    print(f"sinais_R_ge7_parcial_48_24={sorted({-1 if x < 0 else 1 if x > 0 else 0 for x in residuals_accum})}")
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print("resultado_obtido: subtotal das orbitas sexticas de tamanho 24 auditado e residuo parcial acumulado salvo")
    print("limite_da_validacao: usa valores de representantes da S1-278; nao prova simbolica, nao fecha grau 6 total e nao valida X_k ou W_3")
    print("proximo_passo: consolidar subtotal sextico acumulado 48+24 ou diagnosticar orbitas de tamanho 12")
    if failures:
        print(f"falhas={failures}")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
