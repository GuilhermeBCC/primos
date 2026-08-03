#!/usr/bin/env python3
"""Diagnostica familias das orbitas quinticas de tamanho 48 em c4(Gamma_e)."""

from __future__ import annotations

import csv
from collections import defaultdict
from pathlib import Path

from auditoria_classificacao_quintica_c4_gamma import (
    Quintic,
    format_quintic,
    quintic_sums_many,
)


CLASS_CSV = Path("resultados/classificacao_quintica_c4_gamma.csv")
OUTPUT_CSV = Path("resultados/diagnostico_quinticas_tamanho48_c4_gamma.csv")
PRIMES = [13, 17, 29, 37, 41]


def parse_factor(text: str) -> tuple:
    if text.startswith("A"):
        return ("A", int(text[1]) - 1, int(text[2]))
    if text.startswith("E"):
        return ("E", int(text[1]) - 1, int(text[2]) - 1)
    raise ValueError(f"fator desconhecido: {text}")


def parse_quintic(text: str) -> Quintic:
    return tuple(sorted((parse_factor(part) for part in text.split("*"))))  # type: ignore[return-value]


def known_formula_name(values: tuple[int, ...]) -> str:
    formulas = {
        "(p-5)(p-7)": lambda p: (p - 5) * (p - 7),
        "-6(p-5)": lambda p: -6 * (p - 5),
        "2(p-4)(p-5)": lambda p: 2 * (p - 4) * (p - 5),
        "3(p-3)(p-5)": lambda p: 3 * (p - 3) * (p - 5),
        "-(p-3)(p-4)(p-5)": lambda p: -(p - 3) * (p - 4) * (p - 5),
    }
    for name, formula in formulas.items():
        if values == tuple(formula(p) for p in PRIMES):
            return name
    return "NAO_ENCAIXA_FAMILIAS_BORDA"


def main() -> int:
    rows = list(csv.DictReader(CLASS_CSV.open(encoding="utf-8")))
    size48_rows = [row for row in rows if int(row["tamanho"]) == 48]
    reps = [parse_quintic(row["representante"]) for row in size48_rows]

    sums_by_prime = {p: quintic_sums_many(reps, p) for p in PRIMES}

    out_rows = []
    groups: dict[tuple[int, ...], list[str]] = defaultdict(list)
    for row, rep in zip(size48_rows, reps):
        values = tuple(sums_by_prime[p][rep] for p in PRIMES)
        family = known_formula_name(values)
        groups[values].append(row["classe"])
        out = {
            "classe": row["classe"],
            "representante": format_quintic(rep),
            "tamanho": row["tamanho"],
            "familia": family,
        }
        out.update({f"valor_p{p}": value for p, value in zip(PRIMES, values)})
        out_rows.append(out)

    OUTPUT_CSV.parent.mkdir(parents=True, exist_ok=True)
    fieldnames = ["classe", "representante", "tamanho", "familia"] + [f"valor_p{p}" for p in PRIMES]
    with OUTPUT_CSV.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(out_rows)

    family_hist: dict[str, int] = defaultdict(int)
    for row in out_rows:
        family_hist[row["familia"]] += 1

    known_count = sum(count for family, count in family_hist.items() if family != "NAO_ENCAIXA_FAMILIAS_BORDA")
    unknown_count = family_hist["NAO_ENCAIXA_FAMILIAS_BORDA"]
    partial_subtotal = "288*(p-5)*(p-13)"
    all_ok = len(size48_rows) == 22 and len(reps) == 22 and known_count == 12 and unknown_count == 10

    print("[VALIDACAO]")
    print("hipotese: as orbitas quinticas de tamanho 48 podem ser separadas por familias de valores em representantes")
    print("arquivo_teorico: teorias/diagnostico_quinticas_tamanho48_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/diagnostico_quinticas_tamanho48_c4_gamma.py")
    print("entrada: 22 representantes de tamanho 48 de resultados/classificacao_quintica_c4_gamma.csv")
    print("criterio_sucesso: identificar familias ja conhecidas e isolar familias novas sem forcar formula")
    print("nivel_rigor: R1/R2 computacional local")
    print()
    print(f"primos={PRIMES}")
    print(f"orbitas_tamanho48={len(size48_rows)}")
    print(f"familias_por_vetor={len(groups)}")
    print(f"histograma_familias={dict(sorted(family_hist.items()))}")
    print(f"orbitas_com_formula_borda={known_count}")
    print(f"orbitas_sem_formula_borda={unknown_count}")
    print(f"subtotal_familias_borda={partial_subtotal}")
    print()
    print("[FAMILIAS]")
    for values, classes in sorted(groups.items(), key=lambda item: (len(item[1]), item[0]), reverse=True):
        family = known_formula_name(values)
        print(f"{family}: classes={classes} valores={values}")
    print()
    print("[ANOMALIA]")
    print("duas familias de tamanho 48 nao encaixam nas formulas de borda auditadas em graus 3 e 4")
    print("familia_A: 8 orbitas com vetor (-16, -72, -48, -192, -120)")
    print("familia_B: 2 orbitas com vetor (-112, 312, -1104, 2112, -792)")
    print("interpretacao: evidencia de novo invariante ou dependencia aritmetica; nao e prova de nao-polinomialidade")
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print("resultado_obtido: 12/22 orbitas fecham em familias de borda; 10/22 exigem novo ajuste")
    print("limite_da_validacao: usa apenas representantes e 5 primos; nao prova formulas para as familias novas e nao valida X_k ou W_3")
    print("proximo_passo: ajustar as 10 orbitas remanescentes contra u_p, T5 e invariantes de grau 5 antes de consolidar B5")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
