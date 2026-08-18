#!/usr/bin/env python3
"""Audita constancia orbital em p=41 para orbitas setimas sem-baseline."""

from __future__ import annotations

import csv
from collections import Counter
from pathlib import Path

from auditoria_classificacao_quadratica_c4_gamma import FACTORS, chi, d4_tuples, factor_value
from auditoria_classificacao_setima_c4_gamma import Septic, format_septic, septic_orbit


BASE = Path(__file__).resolve().parents[1]
RESULTS = BASE / "resultados"
INPUTS = {
    48: RESULTS / "diagnostico_setimas_tamanho48_c4_gamma.csv",
    24: RESULTS / "diagnostico_setimas_tamanho24_c4_gamma.csv",
    12: RESULTS / "diagnostico_setimas_tamanho12_c4_gamma.csv",
    8: RESULTS / "diagnostico_setimas_tamanho8_c4_gamma.csv",
}
OUT_TXT = RESULTS / "auditoria_constancia_orbital_p41_sem_baseline_grau7.txt"
OUT_CSV = RESULTS / "constancia_orbital_p41_sem_baseline_grau7.csv"
P = 41
FACTOR_INDEX = {factor: idx for idx, factor in enumerate(FACTORS)}


def parse_factor(text: str) -> tuple:
    if text.startswith("A"):
        return ("A", int(text[1]) - 1, int(text[2]))
    if text.startswith("E"):
        return ("E", int(text[1]) - 1, int(text[2]) - 1)
    raise ValueError(f"fator desconhecido: {text}")


def parse_septic(text: str) -> Septic:
    return tuple(sorted(parse_factor(part) for part in text.split("*")))  # type: ignore[return-value]


def septic_mask(rep: Septic) -> int:
    mask = 0
    for factor in rep:
        mask |= 1 << FACTOR_INDEX[factor]
    return mask


def read_sem_rows() -> list[dict[str, str]]:
    rows: list[dict[str, str]] = []
    for size, path in INPUTS.items():
        with path.open(encoding="utf-8", newline="") as f:
            for row in csv.DictReader(f):
                if row["familia_baseline"] != "SEM_AJUSTE_BASELINE":
                    continue
                row = dict(row)
                row["tamanho_bloco"] = str(size)
                rows.append(row)
    return rows


def pattern_counts(p: int) -> Counter[tuple[int, int]]:
    counts: Counter[tuple[int, int]] = Counter()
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
        counts[(zero_mask, neg_mask)] += 1
    return counts


def values_for_masks(masks: set[int], counts: Counter[tuple[int, int]]) -> dict[int, int]:
    totals = {mask: 0 for mask in masks}
    for zero_mask, neg_mask in counts:
        count = counts[(zero_mask, neg_mask)]
        for mask in masks:
            if zero_mask & mask:
                continue
            totals[mask] += -count if (neg_mask & mask).bit_count() % 2 else count
    return totals


def main() -> int:
    rows = read_sem_rows()
    class_orbits: list[tuple[dict[str, str], list[Septic]]] = []
    all_masks: set[int] = set()
    for row in rows:
        rep = parse_septic(row["representante"])
        members = sorted(septic_orbit(rep))
        class_orbits.append((row, members))
        all_masks.update(septic_mask(member) for member in members)

    counts = pattern_counts(P)
    mask_values = values_for_masks(all_masks, counts)

    out_rows = []
    failures = []
    orbit_size_mismatches = []
    csv_mismatches = []
    weighted_total = 0
    total_members = 0
    for row, members in class_orbits:
        expected_size = int(row["tamanho_bloco"])
        csv_value = int(row[f"valor_p{P}"])
        member_values = [mask_values[septic_mask(member)] for member in members]
        unique_values = sorted(set(member_values))
        total_members += len(members)
        if len(members) != expected_size:
            orbit_size_mismatches.append((row["classe"], expected_size, len(members)))
        if unique_values != [csv_value]:
            failures.append((row["classe"], csv_value, unique_values))
        if mask_values[septic_mask(parse_septic(row["representante"]))] != csv_value:
            csv_mismatches.append(row["classe"])
        weighted_total += expected_size * csv_value
        out_rows.append(
            {
                "classe": row["classe"],
                "tamanho_csv": str(expected_size),
                "membros_recomputados": str(len(members)),
                "valor_csv_p41": str(csv_value),
                "valores_unicos_membros_p41": str(unique_values),
                "constante": str(unique_values == [csv_value]),
                "weighted_p41": str(expected_size * csv_value),
                "weighted_residue_mod36": str((expected_size * csv_value) % (P - 5)),
            }
        )

    with OUT_CSV.open("w", encoding="utf-8", newline="") as f:
        fieldnames = [
            "classe",
            "tamanho_csv",
            "membros_recomputados",
            "valor_csv_p41",
            "valores_unicos_membros_p41",
            "constante",
            "weighted_p41",
            "weighted_residue_mod36",
        ]
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(out_rows)

    status_ok = (
        len(rows) == 35
        and total_members == 1056
        and not failures
        and not orbit_size_mismatches
        and not csv_mismatches
        and weighted_total % (P - 5) == 24
    )
    lines = [
        "[VALIDACAO]",
        "hipotese: falha p=41 pode ser artefato de constancia orbital",
        "arquivo_teorico: teorias/auditoria_constancia_orbital_p41_sem_baseline_grau7_v1.md",
        "arquivo_teste: validacoes/auditoria_constancia_orbital_p41_sem_baseline_grau7.py",
        "entrada: 35 orbitas SEM_AJUSTE_BASELINE dos CSVs setimos",
        "criterio_sucesso: todos os membros orbitais constantes em p=41 e residuo 24 mod 36 reproduzido",
        "nivel_rigor: R2 computacional local",
        "",
        f"p={P}",
        f"classes_sem_baseline={len(rows)}",
        f"membros_orbitais_total={total_members}",
        f"pattern_count={len(counts)}",
        f"unique_masks_avaliados={len(all_masks)}",
        f"orbit_size_mismatches={orbit_size_mismatches}",
        f"csv_mismatches={csv_mismatches}",
        f"constancia_failures={failures}",
        f"weighted_total_p41={weighted_total}",
        f"weighted_residue_mod36={weighted_total % (P - 5)}",
        "",
        "[CLASSES_RESIDUO_NAOZERO]",
    ]
    for out in out_rows:
        if int(out["weighted_residue_mod36"]) != 0:
            lines.append(
                f"{out['classe']} size={out['tamanho_csv']} value={out['valor_csv_p41']} "
                f"residue={out['weighted_residue_mod36']}"
            )
    lines.extend(
        [
            "",
            "[RESUMO]",
            f"status_global: {'PASSOU' if status_ok else 'FALHOU'}",
            "resultado_obtido: constancia_orbital_p41_confirmada_para_sem_baseline_setimo",
            "limite_da_validacao: apenas p=41 e sem-baseline; nao prova formula geral, nao valida X_k nem W_3",
            "proximo_passo: testar se grau 8+ cancela o residuo 24 mod 36 do grau 7 em p=41",
        ]
    )
    OUT_TXT.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("\n".join(lines))
    return 0 if status_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
