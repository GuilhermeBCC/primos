#!/usr/bin/env python3
"""Audita todos os vetores recorrentes SEM_AJUSTE_BASELINE do grau 7."""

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
OUT_TXT = RESULTS / "auditoria_vetores_recorrentes_sem_baseline_grau7.txt"
OUT_CSV = RESULTS / "vetores_recorrentes_sem_baseline_grau7.csv"
PRIMES = [13, 17, 29, 37, 41, 53]
TRAIN_PRIMES = [13, 17, 29, 37, 41]


def read_rows() -> list[dict[str, str]]:
    rows: list[dict[str, str]] = []
    for size, path in INPUTS.items():
        with path.open(encoding="utf-8", newline="") as f:
            for row in csv.DictReader(f):
                if row["familia_baseline"] != "SEM_AJUSTE_BASELINE":
                    continue
                row = dict(row)
                row["tamanho_bloco"] = str(size)
                row["vetor_treino"] = tuple(int(row[f"valor_p{p}"]) for p in TRAIN_PRIMES)  # type: ignore[assignment]
                rows.append(row)
    return rows


def mod_zero(value: int, modulus: int) -> bool:
    return value % modulus == 0


def main() -> int:
    rows = read_rows()
    by_vector: dict[tuple[int, ...], list[dict[str, str]]] = defaultdict(list)
    for row in rows:
        by_vector[row["vetor_treino"]].append(row)  # type: ignore[index]

    recurrent = {
        vector: group
        for vector, group in by_vector.items()
        if len(group) >= 2
    }

    expected_total_sem = 35
    expected_recurrent = 5
    total_weight_recurrent = sum(
        int(row["tamanho_bloco"]) for group in recurrent.values() for row in group
    )
    aggregate_weighted = {
        p: sum(int(row["tamanho_bloco"]) * int(row[f"valor_p{p}"]) for row in rows)
        for p in PRIMES
    }
    aggregate_residues = {p: aggregate_weighted[p] % (p - 5) for p in PRIMES}
    aggregate_div = {p: aggregate_residues[p] == 0 for p in PRIMES}

    csv_rows: list[dict[str, str]] = []
    lines = [
        "[VALIDACAO]",
        "hipotese: restauracao de p-5 por peso orbital pode ser geral nos vetores sem baseline recorrentes",
        "arquivo_teorico: teorias/auditoria_vetores_recorrentes_sem_baseline_grau7_v1.md",
        "arquivo_teste: validacoes/auditoria_vetores_recorrentes_sem_baseline_grau7.py",
        "entrada: CSVs de diagnostico setimo por tamanho",
        "criterio_sucesso: 35 linhas sem baseline e 5 vetores recorrentes",
        "nivel_rigor: R2 computacional local",
        "",
        f"sem_baseline_total={len(rows)}",
        f"vetores_sem_baseline_total={len(by_vector)}",
        f"vetores_recorrentes={len(recurrent)}",
        f"peso_total_recorrente={total_weight_recurrent}",
        f"aggregate_weighted_div_pminus5={aggregate_div}",
        f"aggregate_weighted_residues={aggregate_residues}",
        "",
        "[VETORES]",
    ]

    restored_all = 0
    persistent_failures = 0
    for idx, (vector, group) in enumerate(
        sorted(recurrent.items(), key=lambda item: (-len(item[1]), item[0])), start=1
    ):
        size_counts = Counter(int(row["tamanho_bloco"]) for row in group)
        total_weight = sum(int(row["tamanho_bloco"]) for row in group)
        classes = [f"{row['classe']}(sz{row['tamanho_bloco']})" for row in group]
        values_by_prime: dict[int, set[int]] = {
            p: {int(row[f"valor_p{p}"]) for row in group}
            for p in PRIMES
        }
        consistent_values = all(len(values) == 1 for values in values_by_prime.values())

        individual_div = {}
        weighted_div = {}
        weighted_residues = {}
        weighted_values = {}
        for p in PRIMES:
            values = values_by_prime[p]
            weighted = sum(int(row["tamanho_bloco"]) * int(row[f"valor_p{p}"]) for row in group)
            weighted_values[p] = weighted
            weighted_residues[p] = weighted % (p - 5)
            weighted_div[p] = mod_zero(weighted, p - 5)
            individual_div[p] = all(mod_zero(value, p - 5) for value in values)

        restored_primes = [
            p for p in PRIMES if (not individual_div[p]) and weighted_div[p]
        ]
        failed_weighted = [p for p in PRIMES if not weighted_div[p]]
        if not failed_weighted:
            restored_all += 1
        else:
            persistent_failures += 1

        label = f"V{idx}"
        lines.append(
            f"{label} vetor={vector} classes={len(group)} size_counts={dict(sorted(size_counts.items(), reverse=True))} "
            f"peso={total_weight} consistent_values={consistent_values}"
        )
        lines.append(f"  classes={classes}")
        lines.append(f"  individual_div_pminus5={individual_div}")
        lines.append(f"  weighted_div_pminus5={weighted_div}")
        lines.append(f"  weighted_residues={weighted_residues}")
        lines.append(f"  restored_primes={restored_primes}")
        lines.append(f"  failed_weighted_primes={failed_weighted}")

        csv_row = {
            "label": label,
            "vetor": str(vector),
            "classes": str(len(group)),
            "size_counts": str(dict(sorted(size_counts.items(), reverse=True))),
            "peso": str(total_weight),
            "consistent_values": str(consistent_values),
            "restored_primes": str(restored_primes),
            "failed_weighted_primes": str(failed_weighted),
        }
        for p in PRIMES:
            csv_row[f"weighted_p{p}"] = str(weighted_values[p])
            csv_row[f"weighted_residue_p{p}"] = str(weighted_residues[p])
            csv_row[f"weighted_div_p{p}"] = str(weighted_div[p])
        csv_rows.append(csv_row)

    with OUT_CSV.open("w", newline="", encoding="utf-8") as f:
        fieldnames = [
            "label",
            "vetor",
            "classes",
            "size_counts",
            "peso",
            "consistent_values",
            "restored_primes",
            "failed_weighted_primes",
        ]
        for p in PRIMES:
            fieldnames.extend([f"weighted_p{p}", f"weighted_residue_p{p}", f"weighted_div_p{p}"])
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(csv_rows)

    status_ok = len(rows) == expected_total_sem and len(recurrent) == expected_recurrent
    conclusion = (
        "restauracao_ponderada_nao_e_geral"
        if persistent_failures
        else "restauracao_ponderada_geral_na_amostra"
    )
    lines.extend(
        [
            "",
            "[RESUMO]",
            f"status_global: {'PASSOU' if status_ok else 'FALHOU'}",
            f"resultado_obtido: {conclusion}",
            f"vetores_com_pminus5_ponderado_total={restored_all}",
            f"vetores_com_falha_ponderada={persistent_failures}",
            "limite_da_validacao: seis primos e vetores recorrentes locais; nao prova formula estrutural, nao valida X_k nem W_3",
            "proximo_passo: isolar vetores com falha ponderada e testar pareamento/cancelamento entre vetores",
        ]
    )
    OUT_TXT.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("\n".join(lines))
    return 0 if status_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
