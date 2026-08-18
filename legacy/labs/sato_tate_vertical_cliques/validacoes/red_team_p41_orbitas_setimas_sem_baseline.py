#!/usr/bin/env python3
"""Red team direto dos valores p=41 das orbitas setimas sem-baseline."""

from __future__ import annotations

import csv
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
OUT_TXT = RESULTS / "red_team_p41_orbitas_setimas_sem_baseline.txt"
OUT_CSV = RESULTS / "red_team_p41_orbitas_setimas_sem_baseline.csv"
P = 41


def parse_factor(text: str) -> tuple:
    if text.startswith("A"):
        return ("A", int(text[1]) - 1, int(text[2]))
    if text.startswith("E"):
        return ("E", int(text[1]) - 1, int(text[2]) - 1)
    raise ValueError(f"fator desconhecido: {text}")


def parse_septic(text: str) -> Septic:
    return tuple(sorted(parse_factor(part) for part in text.split("*")))  # type: ignore[return-value]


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


def direct_sum(rep: Septic, p: int) -> int:
    total = 0
    chi_table = [chi(x, p) for x in range(p)]
    for xs in d4_tuples(p):
        prod = 1
        for factor in rep:
            prod *= chi_table[factor_value(factor, xs, p) % p]
            if prod == 0:
                break
        total += prod
    return total


def chi_sanity(p: int) -> dict[str, int]:
    values = [chi(x, p) for x in range(p)]
    return {
        "zeros": values.count(0),
        "positivos": values.count(1),
        "negativos": values.count(-1),
        "soma": sum(values),
    }


def main() -> int:
    rows = read_sem_rows()
    sanity = chi_sanity(P)
    sanity_ok = sanity == {"zeros": 1, "positivos": 20, "negativos": 20, "soma": 0}

    out_rows = []
    mismatches = []
    orbit_size_mismatches = []
    weighted_total = 0
    for row in rows:
        rep = parse_septic(row["representante"])
        recomputed = direct_sum(rep, P)
        csv_value = int(row[f"valor_p{P}"])
        size = int(row["tamanho_bloco"])
        orbit_size = len(septic_orbit(rep))
        weighted = size * recomputed
        weighted_total += weighted
        residue = weighted % (P - 5)
        if recomputed != csv_value:
            mismatches.append((row["classe"], csv_value, recomputed))
        if orbit_size != size:
            orbit_size_mismatches.append((row["classe"], size, orbit_size))
        out_rows.append(
            {
                "classe": row["classe"],
                "tamanho_csv": str(size),
                "tamanho_orbita_recomputado": str(orbit_size),
                "representante": format_septic(rep),
                "valor_csv_p41": str(csv_value),
                "valor_recomputado_p41": str(recomputed),
                "match_csv": str(recomputed == csv_value),
                "weighted_p41": str(weighted),
                "weighted_residue_mod36": str(residue),
            }
        )

    with OUT_CSV.open("w", encoding="utf-8", newline="") as f:
        fieldnames = [
            "classe",
            "tamanho_csv",
            "tamanho_orbita_recomputado",
            "representante",
            "valor_csv_p41",
            "valor_recomputado_p41",
            "match_csv",
            "weighted_p41",
            "weighted_residue_mod36",
        ]
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(out_rows)

    contributors = [
        f"{row['classe']}:size={row['tamanho_csv']}:value={row['valor_recomputado_p41']}:res={row['weighted_residue_mod36']}"
        for row in out_rows
        if int(row["weighted_residue_mod36"]) != 0
    ]
    status_ok = (
        len(rows) == 35
        and sanity_ok
        and not mismatches
        and not orbit_size_mismatches
        and weighted_total % (P - 5) == 24
    )

    lines = [
        "[VALIDACAO]",
        "hipotese: falha p=41 pode ser artefato de CSV ou agrupamento orbital",
        "arquivo_teorico: teorias/red_team_p41_orbitas_setimas_sem_baseline_v1.md",
        "arquivo_teste: validacoes/red_team_p41_orbitas_setimas_sem_baseline.py",
        "entrada: 35 classes SEM_AJUSTE_BASELINE dos CSVs setimos",
        "criterio_sucesso: recomputar valores p=41 e residuo 24 mod 36",
        "nivel_rigor: R2 computacional local",
        "",
        f"p={P}",
        f"chi_sanity={sanity}",
        f"chi_sanity_ok={sanity_ok}",
        f"classes_sem_baseline={len(rows)}",
        f"mismatches_csv={mismatches}",
        f"orbit_size_mismatches={orbit_size_mismatches}",
        f"weighted_total_p41={weighted_total}",
        f"weighted_residue_mod36={weighted_total % (P - 5)}",
        "",
        "[CONTRIBUINTES_RESIDUO_NAOZERO]",
    ]
    lines.extend(contributors)
    lines.extend(
        [
            "",
            "[RESUMO]",
            f"status_global: {'PASSOU' if status_ok else 'FALHOU'}",
            "resultado_obtido: falha_p41_reproduzida_por_recomputacao_direta_dos_representantes",
            "limite_da_validacao: recomputa representantes e tamanhos orbitais, nao todos os membros de cada orbita; nao valida X_k nem W_3",
            "proximo_passo: auditar constancia por membro orbital ou testar cancelamento com grau 8+ antes de subtotal setimo",
        ]
    )
    OUT_TXT.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("\n".join(lines))
    return 0 if status_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
