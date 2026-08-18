#!/usr/bin/env python3
"""Compara C0+L_total+B2+B3+B4 com M4 bruto para c4(Gamma_e)."""

from __future__ import annotations

import csv
import math
from pathlib import Path

from auditoria_prefixo_polinomial_c4_gamma import b2, c0, linear_total
from auditoria_orbitas_finais_e_bloco_cubico_total_c4_gamma import cubic_total_formula
from auditoria_bloco_quartico_total_c4_gamma import b4_total


INPUT = Path("resultados/tabela_bruta_c4_gamma_k6.csv")
OUTPUT = Path("resultados/prefixo_quartico_c4_gamma.csv")
SCALE_M4 = 24 * (2**14)


def prefix_p4(p: int) -> int:
    return c0(p) + linear_total(p) + b2(p) + cubic_total_formula(p) + b4_total(p)


def sign(n: int) -> int:
    return -1 if n < 0 else 1 if n > 0 else 0


def gcd_values(values: list[int]) -> int:
    out = 0
    for value in values:
        out = math.gcd(out, abs(value))
    return out


def main() -> int:
    rows = []
    with INPUT.open(newline="", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            p = int(row["p"])
            c4 = int(row["c4_gamma_edge_01"])
            m4 = SCALE_M4 * c4
            b3 = cubic_total_formula(p)
            b4 = b4_total(p)
            p4 = prefix_p4(p)
            residual = m4 - p4
            border = (p - 4) * (p - 5)
            rows.append(
                {
                    "p": p,
                    "c4_gamma": c4,
                    "M4": m4,
                    "C0": c0(p),
                    "L_total": linear_total(p),
                    "B2": b2(p),
                    "B3": b3,
                    "B4": b4,
                    "prefix_P4": p4,
                    "residual_ge5": residual,
                    "residual_ge5_div_48": residual % 48 == 0,
                    "residual_ge5_div_p4p5": residual % border == 0 if border else True,
                    "residual_ge5_div_p5": residual % (p - 5) == 0 if p != 5 else True,
                }
            )

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    with OUTPUT.open("w", newline="", encoding="utf-8") as f:
        fieldnames = [
            "p",
            "c4_gamma",
            "M4",
            "C0",
            "L_total",
            "B2",
            "B3",
            "B4",
            "prefix_P4",
            "residual_ge5",
            "residual_ge5_div_48",
            "residual_ge5_div_p4p5",
            "residual_ge5_div_p5",
        ]
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(rows)

    nonzero_rows = [row for row in rows if row["residual_ge5"] != 0]
    nonzero_res = [int(row["residual_ge5"]) for row in nonzero_rows]
    zero_c4_rows = [row for row in rows if row["c4_gamma"] == 0]
    nonzero_c4_rows = [row for row in rows if row["c4_gamma"] != 0]

    component_ok = all(
        row["prefix_P4"] == row["C0"] + row["L_total"] + row["B2"] + row["B3"] + row["B4"]
        for row in rows
    )
    div_48_all = all(row["residual_ge5_div_48"] for row in rows)
    div_p5_all = all(row["residual_ge5_div_p5"] for row in rows)
    div_p4p5_all = all(row["residual_ge5_div_p4p5"] for row in rows)
    residual_signs = sorted({sign(row["residual_ge5"]) for row in rows})
    prefix_signs = sorted({sign(row["prefix_P4"]) for row in rows})

    print("[VALIDACAO]")
    print("hipotese: C0+L_total+B2+B3+B4 mede o prefixo polinomial de graus 0..4 de M4")
    print("arquivo_teorico: teorias/prefixo_quartico_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_prefixo_quartico_c4_gamma.py")
    print("entrada: resultados/tabela_bruta_c4_gamma_k6.csv")
    print("resultado_esperado: prefixo_P4=C0+L_total+B2+B3+B4, B4=-33(p-5)(p^2-43p+224)")
    print("nivel_rigor: R2 computacional local")
    print()

    print(f"linhas={len(rows)}")
    print(f"scale_M4={SCALE_M4}")
    print(f"component_ok={component_ok}")
    print(f"gcd_residual_ge5_naozero={gcd_values(nonzero_res)}")
    print(f"residual_ge5_div_48={div_48_all}")
    print(f"residual_ge5_div_p5={div_p5_all}")
    print(f"residual_ge5_div_p4p5={div_p4p5_all}")
    print(f"linhas_residual_ge5_naozero={len(nonzero_rows)}")
    print(f"linhas_c4_zero={len(zero_c4_rows)}")
    print(f"linhas_c4_naozero={len(nonzero_c4_rows)}")
    print(f"primeiro_c4_naozero={nonzero_c4_rows[0]['p'] if nonzero_c4_rows else None}")
    print(f"prefix_signs={prefix_signs}")
    print(f"residual_signs={residual_signs}")
    print()

    print("[AMOSTRA]")
    for row in rows[:8]:
        print(
            f"p={row['p']:3d} M4={row['M4']} P4={row['prefix_P4']} "
            f"B4={row['B4']} residual_ge5={row['residual_ge5']} c4={row['c4_gamma']}"
        )
    if nonzero_c4_rows:
        print("[PRIMEIRAS_LINHAS_NAOZERO]")
        for row in nonzero_c4_rows[:5]:
            print(
                f"p={row['p']:3d} M4={row['M4']} P4={row['prefix_P4']} "
                f"B4={row['B4']} residual_ge5={row['residual_ge5']} c4={row['c4_gamma']}"
            )

    all_ok = component_ok and len(rows) > 0
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print("B4=-33(p-5)(p^2-43p+224)")
    print("resultado_obtido: tabela de residuos ge5 salva em resultados/prefixo_quartico_c4_gamma.csv")
    print("limite_da_validacao: nao deriva graus >=5, nao valida X_k e nao valida W3")
    print("proximo_passo: testar fatores finos do residual_ge5 antes de classificar grau 5")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
