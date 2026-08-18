#!/usr/bin/env python3
"""Consolida diagnosticos das orbitas de grau 7 por tamanho."""

from __future__ import annotations

import csv
from collections import Counter, defaultdict
from pathlib import Path


BASE = Path(__file__).resolve().parents[1]
RESULTS = BASE / "resultados"
INPUTS = {
    48: RESULTS / "diagnostico_setimas_tamanho48_c4_gamma.csv",
    24: RESULTS / "diagnostico_setimas_tamanho24_c4_gamma.csv",
    12: RESULTS / "diagnostico_setimas_tamanho12_c4_gamma.csv",
    8: RESULTS / "diagnostico_setimas_tamanho8_c4_gamma.csv",
}
OUT_TXT = RESULTS / "auditoria_consolidacao_diagnostico_setimo_por_tamanhos.txt"
OUT_CSV = RESULTS / "consolidacao_diagnostico_setimo_por_tamanhos.csv"
PRIMES = [13, 17, 29, 37, 41]


def read_rows() -> list[dict[str, str]]:
    rows = []
    for size, path in INPUTS.items():
        with path.open(encoding="utf-8", newline="") as f:
            for row in csv.DictReader(f):
                row = dict(row)
                row["tamanho_bloco"] = str(size)
                row["vetor_treino"] = tuple(int(row[f"valor_p{p}"]) for p in PRIMES)  # type: ignore[assignment]
                rows.append(row)
    return rows


def main() -> int:
    rows = read_rows()
    by_size: dict[int, list[dict[str, str]]] = defaultdict(list)
    for row in rows:
        by_size[int(row["tamanho_bloco"])].append(row)

    expected_sizes = {48: 48, 24: 36, 12: 18, 8: 6}
    size_ok = {size: len(by_size[size]) == expected for size, expected in expected_sizes.items()}
    total_ok = len(rows) == 108 and all(size_ok.values())

    family_hist = Counter(row["familia_baseline"] for row in rows)
    pminus5_failures = [row for row in rows if row["div_p_minus_5_all"] != "True"]
    sem_rows = [row for row in rows if row["familia_baseline"] == "SEM_AJUSTE_BASELINE"]

    sem_by_vector: dict[tuple[int, ...], list[str]] = defaultdict(list)
    all_by_vector: dict[tuple[int, ...], list[str]] = defaultdict(list)
    for row in rows:
        label = f"{row['classe']}(sz{row['tamanho_bloco']})"
        vector = row["vetor_treino"]  # type: ignore[assignment]
        all_by_vector[vector].append(label)
        if row["familia_baseline"] == "SEM_AJUSTE_BASELINE":
            sem_by_vector[vector].append(label)

    recurrent_sem = {vec: labels for vec, labels in sem_by_vector.items() if len(labels) >= 2}

    with OUT_CSV.open("w", newline="", encoding="utf-8") as f:
        fieldnames = [
            "tamanho",
            "orbitas",
            "com_baseline",
            "sem_baseline",
            "falhas_p_minus_5",
            "familias",
        ]
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        for size in sorted(expected_sizes, reverse=True):
            group = by_size[size]
            hist = Counter(row["familia_baseline"] for row in group)
            writer.writerow(
                {
                    "tamanho": size,
                    "orbitas": len(group),
                    "com_baseline": sum(1 for row in group if row["familia_baseline"] != "SEM_AJUSTE_BASELINE"),
                    "sem_baseline": hist["SEM_AJUSTE_BASELINE"],
                    "falhas_p_minus_5": sum(1 for row in group if row["div_p_minus_5_all"] != "True"),
                    "familias": dict(sorted(hist.items())),
                }
            )

    recommendation = (
        "auditar vetores recorrentes SEM_AJUSTE_BASELINE antes de subtotal setimo"
        if recurrent_sem
        else "subtotal setimo pode ser tentado como diagnostico composicional"
    )

    lines = [
        "[VALIDACAO]",
        "hipotese: diagnosticos setimos por tamanho revelam se ha familia faltante recorrente antes de subtotal",
        "arquivo_teorico: teorias/consolidacao_diagnostico_setimo_por_tamanhos_v1.md",
        "arquivo_teste: validacoes/consolidacao_diagnostico_setimo_por_tamanhos.py",
        "entrada: CSVs de diagnostico tamanho 48/24/12/8",
        "criterio_sucesso: total 108 orbitas e tamanhos 48,36,18,6",
        "nivel_rigor: R2 computacional local",
        "",
        f"total_orbitas={len(rows)}",
        f"size_ok={size_ok}",
        f"familias_globais={dict(sorted(family_hist.items()))}",
        f"orbitas_com_baseline={len(rows) - len(sem_rows)}",
        f"orbitas_sem_baseline={len(sem_rows)}",
        f"falhas_p_minus_5={len(pminus5_failures)}",
        f"recurrent_sem_vectors={len(recurrent_sem)}",
        "",
        "[POR_TAMANHO]",
    ]
    for size in sorted(expected_sizes, reverse=True):
        group = by_size[size]
        hist = Counter(row["familia_baseline"] for row in group)
        lines.append(
            f"tamanho={size} orbitas={len(group)} com_baseline="
            f"{sum(1 for row in group if row['familia_baseline'] != 'SEM_AJUSTE_BASELINE')} "
            f"sem_baseline={hist['SEM_AJUSTE_BASELINE']} "
            f"falhas_p_minus_5={sum(1 for row in group if row['div_p_minus_5_all'] != 'True')} "
            f"familias={dict(sorted(hist.items()))}"
        )

    lines.extend(["", "[VETORES_SEM_BASELINE_RECORRENTES]"])
    for vec, labels in sorted(recurrent_sem.items(), key=lambda item: (-len(item[1]), item[0])):
        lines.append(f"vetor={vec} classes={labels}")

    lines.extend(["", "[VETORES_MAIS_RECORRENTES_TODOS]"])
    for vec, labels in sorted(all_by_vector.items(), key=lambda item: (-len(item[1]), item[0]))[:10]:
        lines.append(f"vetor={vec} n={len(labels)} classes={labels}")

    lines.extend(
        [
            "",
            "[RESUMO]",
            f"status_global: {'PASSOU' if total_ok else 'FALHOU'}",
            f"resultado_obtido: {recommendation}",
            "limite_da_validacao: vetores recorrentes nao provam familia estrutural; nao valida X_k nem W_3",
            "proximo_passo: auditar vetores recorrentes SEM_AJUSTE_BASELINE e residuos modulo p-5 antes de subtotal setimo",
        ]
    )
    OUT_TXT.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("\n".join(lines))
    return 0 if total_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
