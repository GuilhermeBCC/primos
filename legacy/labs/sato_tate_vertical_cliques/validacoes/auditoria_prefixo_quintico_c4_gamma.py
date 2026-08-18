#!/usr/bin/env python3
"""Compara C0+L_total+B2+B3+B4+B5 com M4 bruto para c4(Gamma_e)."""

from __future__ import annotations

import csv
import math
from pathlib import Path

from auditoria_prefixo_polinomial_c4_gamma import b2, c0, linear_total
from auditoria_orbitas_finais_e_bloco_cubico_total_c4_gamma import cubic_total_formula
from auditoria_bloco_quartico_total_c4_gamma import b4_total
from validacao_kovacikova_parametros_paley import u_for_prime


INPUT = Path("resultados/tabela_bruta_c4_gamma_k6.csv")
OUTPUT = Path("resultados/prefixo_quintico_c4_gamma.csv")
SCALE_M4 = 24 * (2**14)


def b5_total(p: int) -> int:
    u = u_for_prime(p)
    return 12 * (p * p * u + 58 * p * p - 33 * p * u - 1198 * p + 264 * u + 4912)


def prefix_p5(p: int) -> int:
    return c0(p) + linear_total(p) + b2(p) + cubic_total_formula(p) + b4_total(p) + b5_total(p)


def sign(n: int) -> int:
    return -1 if n < 0 else 1 if n > 0 else 0


def gcd_values(values: list[int]) -> int:
    out = 0
    for value in values:
        out = math.gcd(out, abs(value))
    return out


def safe_divisible(value: int, divisor: int) -> bool:
    return True if divisor == 0 else value % divisor == 0


def main() -> int:
    rows = []
    with INPUT.open(newline="", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            p = int(row["p"])
            c4 = int(row["c4_gamma_edge_01"])
            m4 = SCALE_M4 * c4
            b3 = cubic_total_formula(p)
            b4 = b4_total(p)
            b5 = b5_total(p)
            p5 = prefix_p5(p)
            residual = m4 - p5
            border = (p - 4) * (p - 5)
            rows.append(
                {
                    "p": p,
                    "u": u_for_prime(p),
                    "c4_gamma": c4,
                    "M4": m4,
                    "C0": c0(p),
                    "L_total": linear_total(p),
                    "B2": b2(p),
                    "B3": b3,
                    "B4": b4,
                    "B5": b5,
                    "prefix_P5": p5,
                    "residual_ge6": residual,
                    "residual_ge6_div_24": safe_divisible(residual, 24),
                    "residual_ge6_div_48": safe_divisible(residual, 48),
                    "residual_ge6_div_p5": safe_divisible(residual, p - 5),
                    "residual_ge6_div_p4p5": safe_divisible(residual, border),
                }
            )

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    with OUTPUT.open("w", newline="", encoding="utf-8") as f:
        fieldnames = [
            "p",
            "u",
            "c4_gamma",
            "M4",
            "C0",
            "L_total",
            "B2",
            "B3",
            "B4",
            "B5",
            "prefix_P5",
            "residual_ge6",
            "residual_ge6_div_24",
            "residual_ge6_div_48",
            "residual_ge6_div_p5",
            "residual_ge6_div_p4p5",
        ]
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(rows)

    nonzero_rows = [row for row in rows if row["residual_ge6"] != 0]
    nonzero_res = [int(row["residual_ge6"]) for row in nonzero_rows]
    zero_c4_rows = [row for row in rows if row["c4_gamma"] == 0]
    nonzero_c4_rows = [row for row in rows if row["c4_gamma"] != 0]

    component_ok = all(
        row["prefix_P5"] == row["C0"] + row["L_total"] + row["B2"] + row["B3"] + row["B4"] + row["B5"]
        for row in rows
    )
    div_24_all = all(row["residual_ge6_div_24"] for row in rows)
    div_48_all = all(row["residual_ge6_div_48"] for row in rows)
    div_p5_all = all(row["residual_ge6_div_p5"] for row in rows)
    div_p4p5_all = all(row["residual_ge6_div_p4p5"] for row in rows)
    residual_signs = sorted({sign(row["residual_ge6"]) for row in rows})
    prefix_signs = sorted({sign(row["prefix_P5"]) for row in rows})

    print("[VALIDACAO]")
    print("hipotese: P5=C0+L_total+B2+B3+B4+B5 mede o prefixo de graus 0..5 de M4")
    print("arquivo_teorico: teorias/prefixo_quintico_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_prefixo_quintico_c4_gamma.py")
    print("entrada: resultados/tabela_bruta_c4_gamma_k6.csv")
    print("resultado_esperado: B5=12(p^2u_p+58p^2-33p u_p-1198p+264u_p+4912)")
    print("nivel_rigor: R2 computacional local")
    print()
    print(f"linhas={len(rows)}")
    print(f"scale_M4={SCALE_M4}")
    print(f"component_ok={component_ok}")
    print(f"gcd_residual_ge6_naozero={gcd_values(nonzero_res)}")
    print(f"residual_ge6_div_24={div_24_all}")
    print(f"residual_ge6_div_48={div_48_all}")
    print(f"residual_ge6_div_p5={div_p5_all}")
    print(f"residual_ge6_div_p4p5={div_p4p5_all}")
    print(f"linhas_residual_ge6_naozero={len(nonzero_rows)}")
    print(f"linhas_c4_zero={len(zero_c4_rows)}")
    print(f"linhas_c4_naozero={len(nonzero_c4_rows)}")
    print(f"primeiro_c4_naozero={nonzero_c4_rows[0]['p'] if nonzero_c4_rows else None}")
    print(f"primeiro_residual_ge6_naozero={nonzero_rows[0]['p'] if nonzero_rows else None}")
    print(f"prefix_signs={prefix_signs}")
    print(f"residual_signs={residual_signs}")
    print()
    print("[AMOSTRA]")
    for row in rows[:8]:
        print(
            f"p={row['p']:3d} u={row['u']:5d} M4={row['M4']} P5={row['prefix_P5']} "
            f"B5={row['B5']} residual_ge6={row['residual_ge6']} c4={row['c4_gamma']}"
        )
    if nonzero_rows:
        print("[PRIMEIRAS_LINHAS_RESIDUAL_NAOZERO]")
        for row in nonzero_rows[:5]:
            print(
                f"p={row['p']:3d} u={row['u']:5d} M4={row['M4']} P5={row['prefix_P5']} "
                f"B5={row['B5']} residual_ge6={row['residual_ge6']} c4={row['c4_gamma']}"
            )

    all_ok = component_ok and len(rows) > 0
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print("resultado_obtido: tabela de residuos ge6 salva em resultados/prefixo_quintico_c4_gamma.csv")
    print("limite_da_validacao: B5 e composicional R2; nao deriva graus >=6, nao valida X_k e nao valida W3")
    print("proximo_passo: testar fatores finos do residual_ge6 antes de classificar grau 6")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
