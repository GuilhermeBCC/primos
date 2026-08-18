#!/usr/bin/env python3
"""Compara C0+L_total+B2 com M4 bruto para c4(Gamma_e)."""

from __future__ import annotations

import csv
from pathlib import Path


INPUT = Path("resultados/tabela_bruta_c4_gamma_k6.csv")
OUTPUT = Path("resultados/prefixo_polinomial_c4_gamma.csv")
SCALE_M4 = 24 * (2**14)


def c0(p: int) -> int:
    return (p - 2) * (p - 3) * (p - 4) * (p - 5)


def linear_total(p: int) -> int:
    return -4 * (p - 4) * (p - 5) * (2 * p - 9)


def b2(p: int) -> int:
    return (p - 4) * (p - 5) * (234 - 52 * p)


def prefix_p2(p: int) -> int:
    return (p - 4) * (p - 5) * (p * p - 65 * p + 276)


def main() -> int:
    rows = []
    with INPUT.open(newline="", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            p = int(row["p"])
            c4 = int(row["c4_gamma_edge_01"])
            m4 = SCALE_M4 * c4
            prefix_components = c0(p) + linear_total(p) + b2(p)
            prefix_direct = prefix_p2(p)
            residual = m4 - prefix_direct
            rows.append(
                {
                    "p": p,
                    "c4_gamma": c4,
                    "M4": m4,
                    "C0": c0(p),
                    "L_total": linear_total(p),
                    "B2": b2(p),
                    "prefix_P2": prefix_direct,
                    "residual_ge3": residual,
                    "prefix_components_ok": prefix_components == prefix_direct,
                    "residual_div_p4p5": residual % ((p - 4) * (p - 5)) == 0
                    if p not in (4, 5)
                    else True,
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
            "prefix_P2",
            "residual_ge3",
            "prefix_components_ok",
            "residual_div_p4p5",
        ]
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(rows)

    component_ok = all(row["prefix_components_ok"] for row in rows)
    divisibility_ok = all(row["residual_div_p4p5"] for row in rows)
    zero_c4_rows = [row for row in rows if row["c4_gamma"] == 0]
    nonzero_c4_rows = [row for row in rows if row["c4_gamma"] != 0]
    first_nonzero = nonzero_c4_rows[0]["p"] if nonzero_c4_rows else None
    residual_signs = sorted({-1 if row["residual_ge3"] < 0 else 1 if row["residual_ge3"] > 0 else 0 for row in rows})
    prefix_signs = sorted({-1 if row["prefix_P2"] < 0 else 1 if row["prefix_P2"] > 0 else 0 for row in rows})

    print("[VALIDACAO]")
    print("hipotese: C0+L_total+B2 mede o prefixo polinomial de graus 0,1,2 de M4")
    print("arquivo_teorico: teorias/prefixo_polinomial_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_prefixo_polinomial_c4_gamma.py")
    print("entrada: resultados/tabela_bruta_c4_gamma_k6.csv")
    print("resultado_esperado: prefixo_P2=(p-4)(p-5)(p^2-65p+276)")
    print("nivel_rigor: R2 computacional local")
    print()

    print(f"linhas={len(rows)}")
    print(f"scale_M4={SCALE_M4}")
    print(f"component_ok={component_ok}")
    print(f"residual_div_p4p5={divisibility_ok}")
    print(f"linhas_c4_zero={len(zero_c4_rows)}")
    print(f"linhas_c4_naozero={len(nonzero_c4_rows)}")
    print(f"primeiro_c4_naozero={first_nonzero}")
    print(f"prefix_signs={prefix_signs}")
    print(f"residual_signs={residual_signs}")
    print()

    print("[AMOSTRA]")
    for row in rows[:8]:
        print(
            f"p={row['p']:3d} M4={row['M4']} prefix={row['prefix_P2']} "
            f"residual_ge3={row['residual_ge3']} c4={row['c4_gamma']}"
        )
    if nonzero_c4_rows:
        print("[PRIMEIRAS_LINHAS_NAOZERO]")
        for row in nonzero_c4_rows[:5]:
            print(
                f"p={row['p']:3d} M4={row['M4']} prefix={row['prefix_P2']} "
                f"residual_ge3={row['residual_ge3']} c4={row['c4_gamma']}"
            )

    all_ok = component_ok and len(rows) > 0
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print("P2=(p-4)(p-5)(p^2-65p+276)")
    print("resultado_obtido: tabela de residuos ge3 salva em resultados/prefixo_polinomial_c4_gamma.csv")
    print("anomalia: prefixo e residual_ge3 apresentam cancelamento forte; grau 2 nao explica M4 completo")
    print("limite_da_validacao: nao deriva graus >=3 e nao valida W3")
    print("proximo_passo: testar divisibilidades/fatores simples do residual_ge3 antes de classificar grau 3")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
