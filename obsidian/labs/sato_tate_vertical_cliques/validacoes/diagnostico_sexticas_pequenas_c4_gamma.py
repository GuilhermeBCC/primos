#!/usr/bin/env python3
"""Diagnostica familias das orbitas sexticas pequenas em c4(Gamma_e)."""

from __future__ import annotations

import csv
from collections import defaultdict
from pathlib import Path

from auditoria_classificacao_sextica_c4_gamma import Sextic, format_sextic, sextic_sums_many
from validacao_kovacikova_parametros_paley import u_for_prime


CLASS_CSV = Path("resultados/classificacao_sextica_c4_gamma.csv")
OUTPUT_CSV = Path("resultados/diagnostico_sexticas_pequenas_c4_gamma.csv")
PRIMES = [13, 17, 29, 37, 41, 53]
TRAIN_PRIMES = [13, 17, 29, 37, 41]
HOLDOUT_PRIMES = [53]
SMALL_SIZES = {1, 4, 6, 8}


def parse_factor(text: str) -> tuple:
    if text.startswith("A"):
        return ("A", int(text[1]) - 1, int(text[2]))
    if text.startswith("E"):
        return ("E", int(text[1]) - 1, int(text[2]) - 1)
    raise ValueError(f"fator desconhecido: {text}")


def parse_sextic(text: str) -> Sextic:
    return tuple(sorted(parse_factor(part) for part in text.split("*")))  # type: ignore[return-value]


def candidate_formulas() -> dict[str, object]:
    return {
        "(p-5)(p-7)": lambda p, u: (p - 5) * (p - 7),
        "-6(p-5)": lambda p, u: -6 * (p - 5),
        "2(p-4)(p-5)": lambda p, u: 2 * (p - 4) * (p - 5),
        "3(p-3)(p-5)": lambda p, u: 3 * (p - 3) * (p - 5),
        "-(p-3)(p-4)(p-5)": lambda p, u: -(p - 3) * (p - 4) * (p - 5),
        "2u-4p+26": lambda p, u: 2 * u - 4 * p + 26,
        "-2(p-5)(u+2)": lambda p, u: -2 * (p - 5) * (u + 2),
        "4u-2p+22": lambda p, u: 4 * u - 2 * p + 22,
        "2u(p-4)(p-5)": lambda p, u: 2 * u * (p - 4) * (p - 5),
    }


def known_formula_name(values: dict[int, int]) -> tuple[str, bool]:
    for name, formula in candidate_formulas().items():
        train_ok = all(values[p] == formula(p, u_for_prime(p)) for p in TRAIN_PRIMES)  # type: ignore[operator]
        holdout_ok = all(values[p] == formula(p, u_for_prime(p)) for p in HOLDOUT_PRIMES)  # type: ignore[operator]
        if train_ok:
            return name, holdout_ok
    return "SEM_AJUSTE_BASELINE", False


def main() -> int:
    rows = list(csv.DictReader(CLASS_CSV.open(encoding="utf-8")))
    small_rows = [row for row in rows if int(row["tamanho"]) in SMALL_SIZES]
    reps = [parse_sextic(row["representante"]) for row in small_rows]

    sums_by_prime = {p: sextic_sums_many(reps, p) for p in PRIMES}

    out_rows = []
    groups: dict[tuple[int, ...], list[str]] = defaultdict(list)
    family_hist: dict[str, int] = defaultdict(int)
    size_hist: dict[int, int] = defaultdict(int)
    holdout_failures = []
    for row, rep in zip(small_rows, reps):
        size = int(row["tamanho"])
        size_hist[size] += 1
        values = {p: sums_by_prime[p][rep] for p in PRIMES}
        train_vector = tuple(values[p] for p in TRAIN_PRIMES)
        groups[train_vector].append(row["classe"])
        family, holdout_ok = known_formula_name(values)
        family_hist[family] += 1
        if family != "SEM_AJUSTE_BASELINE" and not holdout_ok:
            holdout_failures.append(row["classe"])
        out = {
            "classe": row["classe"],
            "representante": format_sextic(rep),
            "tamanho": row["tamanho"],
            "familia_baseline": family,
            "holdout_p53_ok": holdout_ok if family != "SEM_AJUSTE_BASELINE" else "",
        }
        for p in PRIMES:
            out[f"valor_p{p}"] = values[p]
        out_rows.append(out)

    OUTPUT_CSV.parent.mkdir(parents=True, exist_ok=True)
    fieldnames = [
        "classe",
        "representante",
        "tamanho",
        "familia_baseline",
        "holdout_p53_ok",
    ] + [f"valor_p{p}" for p in PRIMES]
    with OUTPUT_CSV.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(out_rows)

    known_count = sum(count for family, count in family_hist.items() if family != "SEM_AJUSTE_BASELINE")
    unknown_count = family_hist["SEM_AJUSTE_BASELINE"]
    all_ok = (
        len(small_rows) == 7
        and sum(int(row["tamanho"]) for row in small_rows) == 39
        and unknown_count == 0
        and not holdout_failures
    )

    print("[VALIDACAO]")
    print("hipotese: as orbitas sexticas pequenas de tamanho 8/6/4/1 podem ser diagnosticadas por familias baseline")
    print("arquivo_teorico: teorias/diagnostico_sexticas_pequenas_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/diagnostico_sexticas_pequenas_c4_gamma.py")
    print("entrada: 7 representantes pequenos de resultados/classificacao_sextica_c4_gamma.csv")
    print("criterio_sucesso: todas as orbitas pequenas fecham em baseline com holdout p=53")
    print("nivel_rigor: R1/R2 computacional local")
    print()
    print(f"train_primes={TRAIN_PRIMES}")
    print(f"holdout_primes={HOLDOUT_PRIMES}")
    print(f"orbitas_pequenas={len(small_rows)}")
    print(f"termos_cobertos={sum(int(row['tamanho']) for row in small_rows)}")
    print(f"histograma_tamanhos={dict(sorted(size_hist.items()))}")
    print(f"familias_por_vetor_treino={len(groups)}")
    print(f"histograma_familias_baseline={dict(sorted(family_hist.items()))}")
    print(f"orbitas_com_baseline={known_count}")
    print(f"orbitas_sem_baseline={unknown_count}")
    print(f"holdout_failures={holdout_failures}")
    print()
    print("[FAMILIAS_POR_VETOR]")
    for values, classes in sorted(groups.items(), key=lambda item: (-len(item[1]), item[0])):
        print(f"classes={classes} valores_train={values}")
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print("resultado_obtido: diagnostico das 7 orbitas sexticas pequenas salvo em CSV")
    print("limite_da_validacao: nao deriva formulas; nao consolida B6; nao valida X_k nem W_3")
    print("proximo_passo: consolidar B6 se todas fecharem, ou ajustar familias sem baseline")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
