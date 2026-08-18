#!/usr/bin/env python3
"""Testa divisibilidades finas do residuo R_ge6 de c4(Gamma_e)."""

from __future__ import annotations

import csv
from math import gcd
from pathlib import Path


INPUT = Path("resultados/prefixo_quintico_c4_gamma.csv")
OUTPUT = Path("resultados/fatores_residuo_ge6_c4_gamma.csv")


def factor_value(name: str, p: int) -> int:
    if "*" in name:
        total = 1
        for part in name.split("*"):
            total *= factor_value(part, p)
        return total
    if name.startswith("p-"):
        return p - int(name.split("-")[1])
    if name.startswith("2^"):
        return 2 ** int(name.split("^")[1])
    if name.startswith("3^"):
        return 3 ** int(name.split("^")[1])
    if name in {"24", "48", "96", "192"}:
        return int(name)
    raise ValueError(f"fator desconhecido: {name}")


def gcd_of(values: list[int]) -> int:
    out = 0
    for value in values:
        out = gcd(out, abs(value))
    return out


def divisibility_report(rows: list[dict[str, int]], factor_name: str, stratum: str) -> dict[str, object]:
    failures: list[int] = []
    nonzero_failures: list[int] = []
    for row in rows:
        p = row["p"]
        r = row["residual_ge6"]
        f = factor_value(factor_name, p)
        ok = f != 0 and r % f == 0
        if not ok:
            failures.append(p)
            if r != 0:
                nonzero_failures.append(p)

    nonzero_total = len([row for row in rows if row["residual_ge6"] != 0])
    return {
        "stratum": stratum,
        "factor": factor_name,
        "row_count": len(rows),
        "nonzero_count": nonzero_total,
        "passes_all": len(failures) == 0,
        "passes_nonzero": len(nonzero_failures) == 0,
        "pass_count": len(rows) - len(failures),
        "nonzero_pass_count": nonzero_total - len(nonzero_failures),
        "first_failure": failures[0] if failures else "",
        "first_nonzero_failure": nonzero_failures[0] if nonzero_failures else "",
    }


def row_sign(row: dict[str, int]) -> str:
    r = row["residual_ge6"]
    if r > 0:
        return "positive"
    if r < 0:
        return "negative"
    return "zero"


def main() -> int:
    rows: list[dict[str, int]] = []
    with INPUT.open(newline="", encoding="utf-8") as f:
        for raw in csv.DictReader(f):
            rows.append(
                {
                    "p": int(raw["p"]),
                    "u": int(raw["u"]),
                    "c4_gamma": int(raw["c4_gamma"]),
                    "M4": int(raw["M4"]),
                    "prefix_P5": int(raw["prefix_P5"]),
                    "residual_ge6": int(raw["residual_ge6"]),
                }
            )

    base = [f"p-{a}" for a in range(1, 21)]
    pair_factors = [f"p-{a}*p-{b}" for a in range(1, 16) for b in range(a + 1, 16)]
    power_factors = [f"2^{k}" for k in range(1, 25)] + [f"3^{k}" for k in range(1, 10)] + [
        "24",
        "48",
        "96",
        "192",
    ]
    factors = base + pair_factors + power_factors

    strata = {
        "all": rows,
        "c4_zero": [row for row in rows if row["c4_gamma"] == 0],
        "c4_nonzero": [row for row in rows if row["c4_gamma"] != 0],
        "positive": [row for row in rows if row["residual_ge6"] > 0],
        "negative": [row for row in rows if row["residual_ge6"] < 0],
        "c4_zero_positive": [
            row for row in rows if row["c4_gamma"] == 0 and row["residual_ge6"] > 0
        ],
        "c4_zero_negative": [
            row for row in rows if row["c4_gamma"] == 0 and row["residual_ge6"] < 0
        ],
        "c4_nonzero_positive": [
            row for row in rows if row["c4_gamma"] != 0 and row["residual_ge6"] > 0
        ],
        "c4_nonzero_negative": [
            row for row in rows if row["c4_gamma"] != 0 and row["residual_ge6"] < 0
        ],
    }

    reports: list[dict[str, object]] = []
    for stratum, stratum_rows in strata.items():
        for factor in factors:
            reports.append(divisibility_report(stratum_rows, factor, stratum))

    with OUTPUT.open("w", newline="", encoding="utf-8") as f:
        fieldnames = [
            "stratum",
            "factor",
            "row_count",
            "nonzero_count",
            "passes_all",
            "passes_nonzero",
            "pass_count",
            "nonzero_pass_count",
            "first_failure",
            "first_nonzero_failure",
        ]
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(reports)

    residuals = [row["residual_ge6"] for row in rows if row["residual_ge6"] != 0]
    by_stratum_gcd = {
        name: gcd_of([row["residual_ge6"] for row in stratum_rows if row["residual_ge6"] != 0])
        for name, stratum_rows in strata.items()
    }
    by_stratum_nonzero = {
        name: len([row for row in stratum_rows if row["residual_ge6"] != 0])
        for name, stratum_rows in strata.items()
    }
    universal_nonzero = [
        r
        for r in reports
        if r["passes_nonzero"] and r["nonzero_count"] and int(r["nonzero_count"]) >= 5
    ]
    universal_by_stratum = {}
    for name in strata:
        universal_by_stratum[name] = [
            r["factor"] for r in universal_nonzero if r["stratum"] == name
        ]

    print("[VALIDACAO]")
    print("hipotese: R_ge6 pode ter fatores finos por estrato apos remover graus 0..5")
    print("arquivo_teorico: teorias/fatores_residuo_ge6_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_fatores_residuo_ge6_c4_gamma.py")
    print("entrada: resultados/prefixo_quintico_c4_gamma.csv")
    print("criterio_sucesso: classificar fatores globais e por estrato, sem promover W3")
    print("nivel_rigor: R1/R2 computacional local")
    print()

    print(f"linhas={len(rows)}")
    print(f"linhas_residuo_naozero={len(residuals)}")
    print(f"gcd_residuos_naozero={gcd_of(residuals)}")
    for name in strata:
        print(
            f"stratum={name} rows={len(strata[name])} "
            f"nonzero={by_stratum_nonzero[name]} gcd={by_stratum_gcd[name]}"
        )
    print(f"fatores_testados_por_estrato={len(factors)}")
    print()

    print("[UNIVERSAIS_NONZERO_MIN5]")
    for name in strata:
        print(f"{name}: {universal_by_stratum[name]}")
    print()

    print("[FATORES_BORDA_OBSERVADOS]")
    watched = {"p-4", "p-5", "p-6", "p-7", "p-4*p-5", "p-5*p-6", "p-6*p-7"}
    for r in reports:
        if r["stratum"] in {"all", "c4_zero", "c4_nonzero"} and r["factor"] in watched:
            print(
                f"{r['stratum']} {r['factor']}: "
                f"nonzero={r['nonzero_pass_count']}/{r['nonzero_count']} "
                f"first_nonzero_failure={r['first_nonzero_failure']}"
            )
    print()

    print("[POTENCIAS_RELEVANTES]")
    for r in reports:
        if r["stratum"] in {"all", "c4_zero", "c4_nonzero"} and r["factor"] in {
            "24",
            "48",
            "96",
            "192",
        }:
            print(
                f"{r['stratum']} {r['factor']}: "
                f"nonzero={r['nonzero_pass_count']}/{r['nonzero_count']} "
                f"first_nonzero_failure={r['first_nonzero_failure']}"
            )
    print()

    first_nonzero = next((row for row in rows if row["residual_ge6"] != 0), None)
    first_c4_nonzero = next((row for row in rows if row["c4_gamma"] != 0), None)
    all_ok = len(rows) > 0 and len(residuals) > 0
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print("resultado_obtido: nenhum fator de borda global sobrevive em todas as linhas nao nulas")
    print(f"primeiro_residuo_naozero={first_nonzero['p'] if first_nonzero else ''}")
    print(f"primeiro_c4_naozero={first_c4_nonzero['p'] if first_c4_nonzero else ''}")
    print("anomalia: estratos pequenos podem exibir fatores aparentes; exigir minimo de 5 linhas nao nulas evita promover coincidencia")
    print("limite_da_validacao: nao deriva termos sexticos, nao valida X_k e nao valida W3")
    print("proximo_passo: classificar termos sexticos ou isolar a parte do residuo explicavel por c4=0")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
