#!/usr/bin/env python3
"""Isola a falha p=41 dos vetores sem-baseline do grau 7."""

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
OUT_TXT = RESULTS / "auditoria_falha_p41_sem_baseline_grau7.txt"
OUT_CSV = RESULTS / "falha_p41_por_familia_grau7.csv"
PRIMES = [13, 17, 29, 37, 41, 53]
TARGET_P = 41


def read_rows() -> list[dict[str, str]]:
    rows: list[dict[str, str]] = []
    for size, path in INPUTS.items():
        with path.open(encoding="utf-8", newline="") as f:
            for row in csv.DictReader(f):
                row = dict(row)
                row["tamanho_bloco"] = str(size)
                rows.append(row)
    return rows


def weighted(row: dict[str, str], p: int) -> int:
    return int(row["tamanho_bloco"]) * int(row[f"valor_p{p}"])


def residue(value: int, p: int) -> int:
    return value % (p - 5)


def summarize_group(rows: list[dict[str, str]]) -> dict[int, tuple[int, int, bool]]:
    out = {}
    for p in PRIMES:
        total = sum(weighted(row, p) for row in rows)
        res = residue(total, p)
        out[p] = (total, res, res == 0)
    return out


def main() -> int:
    rows = read_rows()
    by_kind: dict[str, list[dict[str, str]]] = {
        "SEM_AJUSTE_BASELINE": [row for row in rows if row["familia_baseline"] == "SEM_AJUSTE_BASELINE"],
        "BASELINE": [row for row in rows if row["familia_baseline"] != "SEM_AJUSTE_BASELINE"],
        "TOTAL": rows,
    }

    by_family: dict[str, list[dict[str, str]]] = defaultdict(list)
    by_size: dict[str, list[dict[str, str]]] = defaultdict(list)
    by_size_family: dict[tuple[str, str], list[dict[str, str]]] = defaultdict(list)
    for row in rows:
        family = row["familia_baseline"]
        size = row["tamanho_bloco"]
        by_family[family].append(row)
        by_size[size].append(row)
        by_size_family[(size, family)].append(row)

    expected_size_counts = {48: 48, 24: 36, 12: 18, 8: 6}
    size_counts = Counter(int(row["tamanho_bloco"]) for row in rows)
    total_ok = len(rows) == 108 and dict(size_counts) == expected_size_counts
    sem_residue_ok = residue(sum(weighted(row, TARGET_P) for row in by_kind["SEM_AJUSTE_BASELINE"]), TARGET_P) == 24

    csv_rows = []
    for family, group in sorted(by_family.items()):
        target_total = sum(weighted(row, TARGET_P) for row in group)
        csv_rows.append(
            {
                "grupo": "familia",
                "chave": family,
                "orbitas": str(len(group)),
                "peso_total": str(sum(int(row["tamanho_bloco"]) for row in group)),
                "weighted_p41": str(target_total),
                "residue_p41_mod36": str(residue(target_total, TARGET_P)),
                "div_p41": str(residue(target_total, TARGET_P) == 0),
            }
        )
    for size, group in sorted(by_size.items(), key=lambda item: int(item[0]), reverse=True):
        target_total = sum(weighted(row, TARGET_P) for row in group)
        csv_rows.append(
            {
                "grupo": "tamanho",
                "chave": size,
                "orbitas": str(len(group)),
                "peso_total": str(sum(int(row["tamanho_bloco"]) for row in group)),
                "weighted_p41": str(target_total),
                "residue_p41_mod36": str(residue(target_total, TARGET_P)),
                "div_p41": str(residue(target_total, TARGET_P) == 0),
            }
        )

    with OUT_CSV.open("w", encoding="utf-8", newline="") as f:
        fieldnames = ["grupo", "chave", "orbitas", "peso_total", "weighted_p41", "residue_p41_mod36", "div_p41"]
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(csv_rows)

    summaries = {kind: summarize_group(group) for kind, group in by_kind.items()}
    family_p41 = {
        family: residue(sum(weighted(row, TARGET_P) for row in group), TARGET_P)
        for family, group in by_family.items()
    }
    size_p41 = {
        size: residue(sum(weighted(row, TARGET_P) for row in group), TARGET_P)
        for size, group in by_size.items()
    }
    size_family_p41 = {
        f"{size}:{family}": residue(sum(weighted(row, TARGET_P) for row in group), TARGET_P)
        for (size, family), group in by_size_family.items()
    }

    complement = (-summaries["SEM_AJUSTE_BASELINE"][TARGET_P][1]) % (TARGET_P - 5)
    families_with_complement = [family for family, res in sorted(family_p41.items()) if res == complement]
    size_families_with_complement = [key for key, res in sorted(size_family_p41.items()) if res == complement]

    lines = [
        "[VALIDACAO]",
        "hipotese: residuo p=41 dos sem-baseline cancela com baseline ou por agrupamento transversal",
        "arquivo_teorico: teorias/auditoria_falha_p41_sem_baseline_grau7_v1.md",
        "arquivo_teste: validacoes/auditoria_falha_p41_sem_baseline_grau7.py",
        "entrada: CSVs de diagnostico setimo por tamanho",
        "criterio_sucesso: reproduzir 108 orbitas e residuo sem-baseline 24 mod 36",
        "nivel_rigor: R2 computacional local",
        "",
        f"total_orbitas={len(rows)}",
        f"size_counts={dict(sorted(size_counts.items(), reverse=True))}",
        f"sem_baseline_orbitas={len(by_kind['SEM_AJUSTE_BASELINE'])}",
        f"baseline_orbitas={len(by_kind['BASELINE'])}",
        f"complemento_necessario_p41={complement}",
        "",
        "[AGREGADOS]",
    ]
    for kind in ["SEM_AJUSTE_BASELINE", "BASELINE", "TOTAL"]:
        summary = summaries[kind]
        lines.append(f"{kind}:")
        for p in PRIMES:
            total, res, div = summary[p]
            lines.append(f"  p={p} weighted={total} residue_mod_pminus5={res} div={div}")

    lines.extend(["", "[P41_POR_FAMILIA]"])
    for family, group in sorted(by_family.items(), key=lambda item: item[0]):
        total = sum(weighted(row, TARGET_P) for row in group)
        lines.append(
            f"familia={family} orbitas={len(group)} peso={sum(int(row['tamanho_bloco']) for row in group)} "
            f"weighted={total} residue={residue(total, TARGET_P)}"
        )

    lines.extend(["", "[P41_POR_TAMANHO]"])
    for size, group in sorted(by_size.items(), key=lambda item: int(item[0]), reverse=True):
        total = sum(weighted(row, TARGET_P) for row in group)
        lines.append(f"tamanho={size} orbitas={len(group)} weighted={total} residue={residue(total, TARGET_P)}")

    lines.extend(
        [
            "",
            "[COMPLEMENTOS]",
            f"familias_com_residuo_complementar={families_with_complement}",
            f"tamanho_familias_com_residuo_complementar={size_families_with_complement}",
            "",
            "[RESUMO]",
            f"status_global: {'PASSOU' if total_ok and sem_residue_ok else 'FALHOU'}",
            "resultado_obtido: baseline_cancela_residuo_sem_baseline_no_agregado_p41"
            if summaries["TOTAL"][TARGET_P][2]
            else "resultado_obtido: grau7_total_ainda_falha_p41_no_diagnostico",
            "limite_da_validacao: fechamento modulo p-5 em p=41 nao prova formula; seis primos locais; nao valida X_k nem W_3",
            "proximo_passo: auditar se o cancelamento baseline+sem-baseline e estavel em todos os primos e por familias minimas",
        ]
    )

    OUT_TXT.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("\n".join(lines))
    return 0 if total_ok and sem_residue_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
