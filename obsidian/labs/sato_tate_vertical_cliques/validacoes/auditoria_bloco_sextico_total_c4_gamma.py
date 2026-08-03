#!/usr/bin/env python3
"""Audita o bloco sextico total B6 e mede o residuo R_ge7."""

from __future__ import annotations

import csv
from math import gcd
from pathlib import Path

from validacao_kovacikova_parametros_paley import u_for_prime


ACCUM_CSV = Path("resultados/subtotal_sextico_48_24_12_c4_gamma.csv")
SMALL_CSV = Path("resultados/diagnostico_sexticas_pequenas_c4_gamma.csv")
PREFIX_CSV = Path("resultados/prefixo_quintico_c4_gamma.csv")
OUTPUT_CSV = Path("resultados/bloco_sextico_total_c4_gamma.csv")
PRIMES = [13, 17, 29, 37, 41, 53]


def b6_formula(p: int) -> int:
    u = u_for_prime(p)
    return 6 * (3 * p * p * u + 174 * p * p - 99 * p * u - 3594 * p + 792 * u + 14736)


def gcd_of(values: list[int]) -> int:
    out = 0
    for value in values:
        out = gcd(out, abs(value))
    return out


def sign_set(values: list[int]) -> list[int]:
    return sorted({-1 if value < 0 else 1 if value > 0 else 0 for value in values})


def main() -> int:
    accum_rows = {
        int(row["p"]): row for row in csv.DictReader(ACCUM_CSV.open(encoding="utf-8"))
    }
    prefix_rows = {
        int(row["p"]): row for row in csv.DictReader(PREFIX_CSV.open(encoding="utf-8"))
    }
    small_rows = list(csv.DictReader(SMALL_CSV.open(encoding="utf-8")))

    out_rows = []
    failures = []
    residuals = []
    for p in PRIMES:
        s6_accum = int(accum_rows[p]["subtotal_48_24_12"])
        small_subtotal = sum(int(row["tamanho"]) * int(row[f"valor_p{p}"]) for row in small_rows)
        b6_total = s6_accum + small_subtotal
        expected = b6_formula(p)
        m4 = int(prefix_rows[p]["M4"])
        p5 = int(prefix_rows[p]["prefix_P5"])
        p6 = p5 + b6_total
        r_ge7 = m4 - p6
        residuals.append(r_ge7)
        ok = b6_total == expected
        out_rows.append(
            {
                "p": p,
                "u": u_for_prime(p),
                "S6_48_24_12": s6_accum,
                "S6_small": small_subtotal,
                "B6": b6_total,
                "formula": expected,
                "diff": b6_total - expected,
                "ok": ok,
                "M4": m4,
                "P5": p5,
                "P6": p6,
                "R_ge7": r_ge7,
            }
        )
        if not ok:
            failures.append((p, b6_total, expected))

    OUTPUT_CSV.parent.mkdir(parents=True, exist_ok=True)
    with OUTPUT_CSV.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=list(out_rows[0]))
        writer.writeheader()
        writer.writerows(out_rows)

    all_ok = len(small_rows) == 7 and not failures

    print("[VALIDACAO]")
    print("hipotese: o bloco sextico total B6 fecha em p e u_p e permite medir R_ge7=M4-P6")
    print("arquivo_teorico: teorias/bloco_sextico_total_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_bloco_sextico_total_c4_gamma.py")
    print("entrada: resultados/subtotal_sextico_48_24_12_c4_gamma.csv + resultados/diagnostico_sexticas_pequenas_c4_gamma.csv + resultados/prefixo_quintico_c4_gamma.csv")
    print("criterio_sucesso: B6 coincide com 6(3p^2u+174p^2-99pu-3594p+792u+14736)")
    print("nivel_rigor: R2 computacional local composicional")
    print()
    print("formula: B6 = 6*(3p^2*u_p + 174p^2 - 99p*u_p - 3594p + 792u_p + 14736)")
    print(f"orbitas_pequenas={len(small_rows)}")
    for row in out_rows:
        print(
            "p={p:3d} u={u:5d} S6_accum={S6_48_24_12:9d} S6_small={S6_small:9d} "
            "B6={B6:10d} formula={formula:10d} diff={diff:4d} R_ge7={R_ge7:10d} ok={ok}".format(
                **row
            )
        )
    print()
    print("[RESIDUO_R_GE7]")
    nonzero = [value for value in residuals if value != 0]
    print(f"linhas_R_ge7_naozero={len(nonzero)}")
    print(f"gcd_R_ge7_naozero={gcd_of(nonzero)}")
    print(f"sinais_R_ge7={sign_set(residuals)}")
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print("resultado_obtido: B6 auditado e R_ge7 salvo")
    print("limite_da_validacao: composicional a partir de subtotais orbitais; nao prova formulas e nao valida X_k ou W_3")
    print("proximo_passo: testar fatores finos de R_ge7 antes de qualquer tentativa de X_k ou W_3")
    if failures:
        print(f"falhas={failures}")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
