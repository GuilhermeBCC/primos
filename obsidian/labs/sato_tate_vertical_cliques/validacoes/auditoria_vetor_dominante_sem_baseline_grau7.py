#!/usr/bin/env python3
"""Audita o vetor recorrente dominante SEM_AJUSTE_BASELINE do grau 7."""

from __future__ import annotations

import csv
from fractions import Fraction
from pathlib import Path


BASE = Path(__file__).resolve().parents[1]
RESULTS = BASE / "resultados"
INPUTS = {
    48: RESULTS / "diagnostico_setimas_tamanho48_c4_gamma.csv",
    24: RESULTS / "diagnostico_setimas_tamanho24_c4_gamma.csv",
    12: RESULTS / "diagnostico_setimas_tamanho12_c4_gamma.csv",
    8: RESULTS / "diagnostico_setimas_tamanho8_c4_gamma.csv",
}
OUT_TXT = RESULTS / "auditoria_vetor_dominante_sem_baseline_grau7.txt"
OUT_CSV = RESULTS / "vetor_dominante_sem_baseline_grau7.csv"
PRIMES = [13, 17, 29, 37, 41, 53]
TRAIN_PRIMES = [13, 17, 29, 37, 41]
TARGET_VECTOR = (-48, 312, -912, 2112, -600)


def read_rows() -> list[dict[str, str]]:
    rows = []
    for size, path in INPUTS.items():
        with path.open(encoding="utf-8", newline="") as f:
            for row in csv.DictReader(f):
                row = dict(row)
                row["tamanho_bloco"] = str(size)
                vector = tuple(int(row[f"valor_p{p}"]) for p in TRAIN_PRIMES)
                if row["familia_baseline"] == "SEM_AJUSTE_BASELINE" and vector == TARGET_VECTOR:
                    rows.append(row)
    return rows


def solve_exact(matrix, vector):
    n = len(matrix)
    if n == 0 or len(matrix[0]) != n:
        return None
    aug = [[Fraction(x) for x in row] + [Fraction(vector[i])] for i, row in enumerate(matrix)]
    for col in range(n):
        pivot = None
        for r in range(col, n):
            if aug[r][col] != 0:
                pivot = r
                break
        if pivot is None:
            return None
        if pivot != col:
            aug[col], aug[pivot] = aug[pivot], aug[col]
        pv = aug[col][col]
        aug[col] = [x / pv for x in aug[col]]
        for r in range(n):
            if r == col:
                continue
            factor = aug[r][col]
            if factor:
                aug[r] = [aug[r][c] - factor * aug[col][c] for c in range(n + 1)]
    return [aug[i][-1] for i in range(n)]


def u_for_prime_local(p: int) -> int:
    # Values already used across the lab for p=1 mod 4 in this validation set.
    return {13: 5, 17: -15, 29: 21, 37: -35, 41: 9, 53: 45}[p]


def basis_value(name: str, p: int, u: int) -> int:
    return {
        "1": 1,
        "p": p,
        "u": u,
        "p2": p * p,
        "pu": p * u,
        "u2": u * u,
    }[name]


def loo_failures(values: dict[int, int], basis: list[str]):
    if len(basis) != len(PRIMES) - 1:
        return None
    failures = []
    for held in PRIMES:
        train = [p for p in PRIMES if p != held]
        matrix = [[basis_value(b, p, u_for_prime_local(p)) for b in basis] for p in train]
        vector = [values[p] for p in train]
        coeffs = solve_exact(matrix, vector)
        if coeffs is None:
            failures.append((held, "singular", None, values[held]))
            continue
        pred = sum(coeffs[i] * basis_value(basis[i], held, u_for_prime_local(held)) for i in range(len(basis)))
        if pred != values[held]:
            failures.append((held, "diff", pred, values[held]))
    return failures


def fmt_frac(x):
    if x is None:
        return "None"
    if isinstance(x, Fraction):
        return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
    return str(x)


def main() -> int:
    rows = read_rows()
    size_counts: dict[int, int] = {}
    for row in rows:
        size = int(row["tamanho_bloco"])
        size_counts[size] = size_counts.get(size, 0) + 1
    total_weight = sum(int(row["tamanho_bloco"]) for row in rows)
    values = {p: int(rows[0][f"valor_p{p}"]) for p in PRIMES} if rows else {}
    weighted_values = {p: total_weight * values[p] for p in PRIMES}
    weighted_div_pminus5 = {p: weighted_values[p] % (p - 5) == 0 for p in PRIMES}
    individual_div_pminus5 = {p: values[p] % (p - 5) == 0 for p in PRIMES}

    basis = ["1", "p", "u", "p2", "pu"]
    loo_individual = loo_failures(values, basis)
    normalized_weighted = {p: weighted_values[p] // (p - 5) for p in PRIMES}
    loo_weighted_norm = loo_failures(normalized_weighted, basis)

    with OUT_CSV.open("w", newline="", encoding="utf-8") as f:
        fieldnames = [
            "classe",
            "tamanho",
            "representante",
        ] + [f"valor_p{p}" for p in PRIMES]
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        for row in rows:
            writer.writerow(
                {
                    "classe": row["classe"],
                    "tamanho": row["tamanho_bloco"],
                    "representante": row["representante"],
                    **{f"valor_p{p}": row[f"valor_p{p}"] for p in PRIMES},
                }
            )

    status = len(rows) == 11 and all(weighted_div_pminus5.values())
    lines = [
        "[VALIDACAO]",
        "hipotese: o vetor dominante sem baseline pode restaurar p-5 apos ponderacao por tamanho orbital",
        "arquivo_teorico: teorias/auditoria_vetor_dominante_sem_baseline_grau7_v1.md",
        "arquivo_teste: validacoes/auditoria_vetor_dominante_sem_baseline_grau7.py",
        "entrada: CSVs de diagnostico setimo por tamanho",
        "criterio_sucesso: encontrar 11 classes, medir ponderacao e separar LOO de interpolacao",
        "nivel_rigor: R2 computacional local",
        "",
        f"target_vector={TARGET_VECTOR}",
        f"classes_encontradas={len(rows)}",
        f"size_counts={dict(sorted(size_counts.items(), reverse=True))}",
        f"total_weight={total_weight}",
        f"individual_div_pminus5={individual_div_pminus5}",
        f"weighted_div_pminus5={weighted_div_pminus5}",
        "",
        "[VALORES]",
    ]
    for p in PRIMES:
        lines.append(
            f"p={p} u={u_for_prime_local(p)} valor={values[p]} "
            f"valor_mod_pminus5={values[p] % (p - 5)} "
            f"ponderado={weighted_values[p]} ponderado/(p-5)={normalized_weighted[p]}"
        )
    lines.extend(["", "[CLASSES]"])
    for row in rows:
        lines.append(f"{row['classe']} tamanho={row['tamanho_bloco']} rep={row['representante']}")
    lines.extend(
        [
            "",
            "[AJUSTES_LOO]",
            f"basis={basis}",
            f"individual_loo_failures={len(loo_individual) if loo_individual is not None else 'NA'}",
        ]
    )
    if loo_individual:
        for failure in loo_individual:
            lines.append(f"  individual holdout_p={failure[0]} motivo={failure[1]} pred={fmt_frac(failure[2])} esperado={failure[3]}")
    lines.append(f"weighted_norm_loo_failures={len(loo_weighted_norm) if loo_weighted_norm is not None else 'NA'}")
    if loo_weighted_norm:
        for failure in loo_weighted_norm:
            lines.append(f"  weighted_norm holdout_p={failure[0]} motivo={failure[1]} pred={fmt_frac(failure[2])} esperado={failure[3]}")

    conclusion = (
        "ponderacao_orbital_restaurou_pmenos5_no_vetor_dominante"
        if all(weighted_div_pminus5.values())
        else "ponderacao_orbital_nao_restaurou_pmenos5"
    )
    lines.extend(
        [
            "",
            "[RESUMO]",
            f"status_global: {'PASSOU' if status else 'FALHOU'}",
            f"resultado_obtido: {conclusion}; ajustes LOO nao promovidos se falharem",
            "limite_da_validacao: seis primos e um vetor; nao prova familia estrutural, nao valida X_k nem W_3",
            "proximo_passo: auditar os demais vetores recorrentes e verificar se a restauracao por peso orbital e geral",
        ]
    )
    OUT_TXT.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("\n".join(lines))
    return 0 if status else 1


if __name__ == "__main__":
    raise SystemExit(main())
