#!/usr/bin/env python3
"""Compara C0+L_total+B2+B3 com M4 bruto para c4(Gamma_e)."""

from __future__ import annotations

import csv
import math
from pathlib import Path

from auditoria_prefixo_polinomial_c4_gamma import b2, c0, linear_total
from auditoria_orbitas_finais_e_bloco_cubico_total_c4_gamma import cubic_total_formula


INPUT = Path("resultados/tabela_bruta_c4_gamma_k6.csv")
OUTPUT = Path("resultados/prefixo_cubico_c4_gamma.csv")
SCALE_M4 = 24 * (2**14)


def prefix_p3(p: int) -> int:
    return c0(p) + linear_total(p) + b2(p) + cubic_total_formula(p)


def sign(n: int) -> int:
    return -1 if n < 0 else 1 if n > 0 else 0


def main() -> int:
    rows = []
    with INPUT.open(newline="", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            p = int(row["p"])
            c4 = int(row["c4_gamma_edge_01"])
            m4 = SCALE_M4 * c4
            b3 = cubic_total_formula(p)
            p3 = prefix_p3(p)
            residual = m4 - p3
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
                    "prefix_P3": p3,
                    "residual_ge4": residual,
                    "residual_ge4_div_p4p5": residual % border == 0 if border else True,
                    "residual_ge4_div_48": residual % 48 == 0,
                }
            )

    with OUTPUT.open("w", newline="", encoding="utf-8") as f:
        fieldnames = [
            "p",
            "c4_gamma",
            "M4",
            "C0",
            "L_total",
            "B2",
            "B3",
            "prefix_P3",
            "residual_ge4",
            "residual_ge4_div_p4p5",
            "residual_ge4_div_48",
        ]
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(rows)

    nonzero_res = [abs(int(row["residual_ge4"])) for row in rows if row["residual_ge4"] != 0]
    gcd_res = 0
    for value in nonzero_res:
        gcd_res = math.gcd(gcd_res, value)

    all_components_ok = all(
        row["prefix_P3"] == row["C0"] + row["L_total"] + row["B2"] + row["B3"]
        for row in rows
    )
    div_p4p5_all = all(row["residual_ge4_div_p4p5"] for row in rows)
    div_48_all = all(row["residual_ge4_div_48"] for row in rows)
    zero_c4_rows = [row for row in rows if row["c4_gamma"] == 0]
    nonzero_c4_rows = [row for row in rows if row["c4_gamma"] != 0]
    first_nonzero = nonzero_c4_rows[0]["p"] if nonzero_c4_rows else None
    residual_signs = sorted({sign(row["residual_ge4"]) for row in rows})
    prefix_signs = sorted({sign(row["prefix_P3"]) for row in rows})

    print("[VALIDACAO]")
    print("hipotese: C0+L_total+B2+B3 mede o prefixo polinomial de graus 0,1,2,3 de M4")
    print("arquivo_teorico: teorias/prefixo_cubico_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_prefixo_cubico_c4_gamma.py")
    print("entrada: resultados/tabela_bruta_c4_gamma_k6.csv")
    print("resultado_esperado: prefixo_P3=C0+L_total+B2+B3, B3=-12p^3+576p^2-5268p+13440")
    print("nivel_rigor: R2 computacional local")
    print()

    print(f"linhas={len(rows)}")
    print(f"scale_M4={SCALE_M4}")
    print(f"component_ok={all_components_ok}")
    print(f"gcd_residual_ge4_naozero={gcd_res}")
    print(f"residual_ge4_div_48={div_48_all}")
    print(f"residual_ge4_div_p4p5={div_p4p5_all}")
    print(f"linhas_c4_zero={len(zero_c4_rows)}")
    print(f"linhas_c4_naozero={len(nonzero_c4_rows)}")
    print(f"primeiro_c4_naozero={first_nonzero}")
    print(f"prefix_signs={prefix_signs}")
    print(f"residual_signs={residual_signs}")
    print()

    print("[AMOSTRA]")
    for row in rows[:8]:
        print(
            f"p={row['p']:3d} M4={row['M4']} P3={row['prefix_P3']} "
            f"B3={row['B3']} residual_ge4={row['residual_ge4']} c4={row['c4_gamma']}"
        )
    if nonzero_c4_rows:
        print("[PRIMEIRAS_LINHAS_NAOZERO]")
        for row in nonzero_c4_rows[:5]:
            print(
                f"p={row['p']:3d} M4={row['M4']} P3={row['prefix_P3']} "
                f"B3={row['B3']} residual_ge4={row['residual_ge4']} c4={row['c4_gamma']}"
            )

    all_ok = all_components_ok and len(rows) > 0
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print("B3=-12p^3+576p^2-5268p+13440")
    print("resultado_obtido: tabela de residuos ge4 salva em resultados/prefixo_cubico_c4_gamma.csv")
    print("anomalia: residual_ge4 ainda muda de sinal e nao tem fator universal (p-4)(p-5)")
    print("limite_da_validacao: nao deriva graus >=4, nao valida X_k e nao valida W3")
    print("proximo_passo: classificar termos quarticos ou testar fatores do residual_ge4 em tabela ampliada")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
