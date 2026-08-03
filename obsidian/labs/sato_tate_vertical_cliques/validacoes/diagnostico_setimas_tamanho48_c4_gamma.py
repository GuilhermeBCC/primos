#!/usr/bin/env python3
"""Diagnostica familias das orbitas de grau 7 e tamanho 48 em c4(Gamma_e)."""

from __future__ import annotations

import csv
from collections import defaultdict
from pathlib import Path

from auditoria_classificacao_quadratica_c4_gamma import FACTORS, chi, d4_tuples, factor_value
from auditoria_classificacao_setima_c4_gamma import Septic, format_septic
from validacao_kovacikova_parametros_paley import u_for_prime


BASE = Path(__file__).resolve().parents[1]
CLASS_CSV = BASE / "resultados" / "classificacao_setima_c4_gamma.csv"
OUTPUT_CSV = BASE / "resultados" / "diagnostico_setimas_tamanho48_c4_gamma.csv"
OUTPUT_TXT = BASE / "resultados" / "auditoria_diagnostico_setimas_tamanho48_c4_gamma.txt"
PRIMES = [13, 17, 29, 37, 41, 53]
TRAIN_PRIMES = [13, 17, 29, 37, 41]
HOLDOUT_PRIMES = [53]


def parse_factor(text: str) -> tuple:
    if text.startswith("A"):
        return ("A", int(text[1]) - 1, int(text[2]))
    if text.startswith("E"):
        return ("E", int(text[1]) - 1, int(text[2]) - 1)
    raise ValueError(f"fator desconhecido: {text}")


def parse_septic(text: str) -> Septic:
    return tuple(sorted(parse_factor(part) for part in text.split("*")))  # type: ignore[return-value]


FACTOR_INDEX = {factor: idx for idx, factor in enumerate(FACTORS)}


def septic_sums_many_fast(reps: list[Septic], p: int) -> dict[Septic, int]:
    masks = []
    for rep in reps:
        mask = 0
        for factor in rep:
            mask |= 1 << FACTOR_INDEX[factor]
        masks.append(mask)

    totals = [0] * len(reps)
    chi_table = [chi(x, p) for x in range(p)]
    for xs in d4_tuples(p):
        zero_mask = 0
        neg_mask = 0
        for idx, factor in enumerate(FACTORS):
            value = chi_table[factor_value(factor, xs, p) % p]
            if value == 0:
                zero_mask |= 1 << idx
            elif value < 0:
                neg_mask |= 1 << idx
        for i, mask in enumerate(masks):
            if zero_mask & mask:
                continue
            totals[i] += -1 if (neg_mask & mask).bit_count() % 2 else 1
    return {rep: totals[i] for i, rep in enumerate(reps)}


def candidate_formulas() -> dict[str, object]:
    formulas: dict[str, object] = {
        "-14(p-5)": lambda p, u: -14 * (p - 5),
        "-6(p-5)": lambda p, u: -6 * (p - 5),
        "-2(p-5)": lambda p, u: -2 * (p - 5),
        "2(p-5)": lambda p, u: 2 * (p - 5),
        "6(p-5)": lambda p, u: 6 * (p - 5),
        "(p-5)(p-7)": lambda p, u: (p - 5) * (p - 7),
        "2(p-4)(p-5)": lambda p, u: 2 * (p - 4) * (p - 5),
        "3(p-3)(p-5)": lambda p, u: 3 * (p - 3) * (p - 5),
        "-(p-3)(p-4)(p-5)": lambda p, u: -(p - 3) * (p - 4) * (p - 5),
        "2u-4p+26": lambda p, u: 2 * u - 4 * p + 26,
        "4u-2p+22": lambda p, u: 4 * u - 2 * p + 22,
        "-2(p-5)(u+2)": lambda p, u: -2 * (p - 5) * (u + 2),
        "2u(p-4)(p-5)": lambda p, u: 2 * u * (p - 4) * (p - 5),
    }
    return formulas


def known_formula_name(values: dict[int, int]) -> tuple[str, bool]:
    for name, formula in candidate_formulas().items():
        train_ok = all(values[p] == formula(p, u_for_prime(p)) for p in TRAIN_PRIMES)  # type: ignore[operator]
        holdout_ok = all(values[p] == formula(p, u_for_prime(p)) for p in HOLDOUT_PRIMES)  # type: ignore[operator]
        if train_ok:
            return name, holdout_ok
    return "SEM_AJUSTE_BASELINE", False


def main() -> int:
    with CLASS_CSV.open(encoding="utf-8", newline="") as f:
        rows = list(csv.DictReader(f))
    size48_rows = [row for row in rows if int(row["tamanho"]) == 48]
    reps = [parse_septic(row["representante"]) for row in size48_rows]

    sums_by_prime = {p: septic_sums_many_fast(reps, p) for p in PRIMES}

    out_rows = []
    groups: dict[tuple[int, ...], list[str]] = defaultdict(list)
    family_hist: dict[str, int] = defaultdict(int)
    holdout_failures = []
    pminus5_failures = []
    for row, rep in zip(size48_rows, reps):
        values = {p: sums_by_prime[p][rep] for p in PRIMES}
        train_vector = tuple(values[p] for p in TRAIN_PRIMES)
        groups[train_vector].append(row["classe"])
        family, holdout_ok = known_formula_name(values)
        family_hist[family] += 1
        if family != "SEM_AJUSTE_BASELINE" and not holdout_ok:
            holdout_failures.append(row["classe"])
        div_pminus5_all = all(values[p] % (p - 5) == 0 for p in PRIMES)
        if not div_pminus5_all:
            pminus5_failures.append(row["classe"])
        out = {
            "classe": row["classe"],
            "representante": format_septic(rep),
            "tamanho": row["tamanho"],
            "familia_baseline": family,
            "holdout_p53_ok": holdout_ok if family != "SEM_AJUSTE_BASELINE" else "",
            "div_p_minus_5_all": div_pminus5_all,
        }
        out.update({f"valor_p{p}": values[p] for p in PRIMES})
        out.update({f"valor_p{p}_over_p_minus_5": values[p] // (p - 5) if values[p] % (p - 5) == 0 else "" for p in PRIMES})
        out_rows.append(out)

    OUTPUT_CSV.parent.mkdir(parents=True, exist_ok=True)
    fieldnames = [
        "classe",
        "representante",
        "tamanho",
        "familia_baseline",
        "holdout_p53_ok",
        "div_p_minus_5_all",
    ] + [f"valor_p{p}" for p in PRIMES] + [f"valor_p{p}_over_p_minus_5" for p in PRIMES]
    with OUTPUT_CSV.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(out_rows)

    known_count = sum(count for family, count in family_hist.items() if family != "SEM_AJUSTE_BASELINE")
    unknown_count = family_hist["SEM_AJUSTE_BASELINE"]
    all_ok = len(size48_rows) == 48 and len(reps) == 48 and not holdout_failures

    lines = [
        "[VALIDACAO]",
        "hipotese: orbitas setimas de tamanho 48 podem ser diagnosticadas por familias baseline e fator p-5",
        "arquivo_teorico: teorias/diagnostico_setimas_tamanho48_c4_gamma_v1.md",
        "arquivo_teste: validacoes/diagnostico_setimas_tamanho48_c4_gamma.py",
        "entrada: 48 representantes de tamanho 48 de resultados/classificacao_setima_c4_gamma.csv",
        "criterio_sucesso: avaliar orbitas, testar baseline conservador, fator p-5 e holdout p=53",
        "nivel_rigor: R1/R2 computacional local",
        "",
        f"train_primes={TRAIN_PRIMES}",
        f"holdout_primes={HOLDOUT_PRIMES}",
        f"orbitas_tamanho48={len(size48_rows)}",
        f"familias_por_vetor_treino={len(groups)}",
        f"histograma_familias_baseline={dict(sorted(family_hist.items()))}",
        f"orbitas_com_baseline={known_count}",
        f"orbitas_sem_baseline={unknown_count}",
        f"holdout_failures={holdout_failures}",
        f"pminus5_failures={pminus5_failures}",
        "",
        "[FAMILIAS_POR_VETOR]",
    ]
    for values, classes in sorted(groups.items(), key=lambda item: (-len(item[1]), item[0])):
        lines.append(f"classes={classes} valores_train={values}")
    lines.extend(
        [
            "",
            "[RESUMO]",
            f"status_global: {'PASSOU' if all_ok else 'FALHOU'}",
            "resultado_obtido: diagnostico das 48 orbitas setimas de tamanho 48 salvo em CSV",
            "limite_da_validacao: baseline conservador; orbitas sem ajuste nao sao familia nova provada; nao valida X_k nem W_3",
            "proximo_passo: diagnosticar orbitas setimas de tamanho 24, preservando as sem-baseline de tamanho 48 para ajuste posterior se necessario",
        ]
    )
    OUTPUT_TXT.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("\n".join(lines))
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
