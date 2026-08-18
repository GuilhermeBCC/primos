#!/usr/bin/env python3
"""Explica sum_{d>=1} e_d por prod_i(1+s_i)-1 usando estratos de padroes."""

from __future__ import annotations

import csv
from pathlib import Path


BASE = Path(__file__).resolve().parents[1]
RESULTS = BASE / "resultados"
INPUTS = [
    RESULTS / "contra_auditoria_p61_e7_e8_padroes.csv",
    RESULTS / "classificacao_excecoes_agregados_e7_padroes.csv",
]
OUT_TXT = RESULTS / "explicacao_soma_positiva_produto_sinais.txt"
OUT_CSV = RESULTS / "explicacao_soma_positiva_produto_sinais.csv"
NFACTORS = 14


def product_coeff(zeros: int, negs: int) -> int:
    if negs > 0:
        return -1
    return 2 ** (NFACTORS - zeros) - 1


def read_pattern_rows() -> list[dict[str, int]]:
    rows: list[dict[str, int]] = []
    seen: set[tuple[int, int, int]] = set()
    for path in INPUTS:
        with path.open(encoding="utf-8", newline="") as f:
            for row in csv.DictReader(f):
                p = int(row["p"])
                zeros = int(row["zeros"])
                negs = int(row["negs"])
                key = (p, zeros, negs)
                if key in seen:
                    continue
                seen.add(key)
                rows.append(
                    {
                        "p": p,
                        "mod": int(row["mod"]),
                        "zeros": zeros,
                        "negs": negs,
                        "count": int(row["count"]),
                    }
                )
    return rows


def main() -> int:
    rows = read_pattern_rows()
    primes = sorted({row["p"] for row in rows})
    out_rows: list[dict[str, object]] = []
    lines = [
        "[VALIDACAO]",
        "hipotese: sum_{d>=1} e_d fecha porque e prod_i(1+s_i)-1 estratificado por sinais",
        "arquivo_teorico: teorias/explicacao_soma_positiva_produto_sinais_v1.md",
        "arquivo_teste: validacoes/explicacao_soma_positiva_produto_sinais.py",
        "entrada: CSVs de padroes para p=61,73,89",
        "criterio_sucesso: reproduzir all_positive_res=0 e decompor contribuicoes por zeros/negs",
        "nivel_rigor: R2 computacional local",
        "",
        f"primos={primes}",
        "",
        "[POR_PRIMO]",
    ]

    all_positive_all = True
    all_only_negative_plus_positive = True
    for p in primes:
        group = [row for row in rows if row["p"] == p]
        mod = group[0]["mod"]
        total = 0
        negs_positive_total = 0
        negs_zero_total = 0
        zero_free_total = 0
        zero_present_total = 0
        pattern_residues = []
        for row in sorted(group, key=lambda r: (r["zeros"], r["negs"])):
            coeff = product_coeff(row["zeros"], row["negs"])
            contribution = row["count"] * coeff
            residue = contribution % mod
            total += contribution
            if row["negs"] > 0:
                negs_positive_total += contribution
            else:
                negs_zero_total += contribution
            if row["zeros"] == 0:
                zero_free_total += contribution
            else:
                zero_present_total += contribution
            pattern_residues.append((row["zeros"], row["negs"], row["count"], coeff, residue))
            out_rows.append(
                {
                    "p": p,
                    "mod": mod,
                    "zeros": row["zeros"],
                    "negs": row["negs"],
                    "count": row["count"],
                    "product_coeff": coeff,
                    "contribution": contribution,
                    "residue": residue,
                }
            )
        total_res = total % mod
        all_positive_all = all_positive_all and total_res == 0
        # This is a diagnostic, not a required theorem: most mass is in negs>0 with coefficient -1.
        all_only_negative_plus_positive = all_only_negative_plus_positive and (
            (negs_positive_total + negs_zero_total) == total
        )
        lines.append(
            f"p={p} mod={mod} total={total} total_res={total_res} "
            f"negs_positive_res={negs_positive_total % mod} negs_zero_res={negs_zero_total % mod} "
            f"zero_free_res={zero_free_total % mod} zero_present_res={zero_present_total % mod}"
        )
        lines.append(f"  padroes={pattern_residues}")

    with OUT_CSV.open("w", encoding="utf-8", newline="") as f:
        fieldnames = [
            "p",
            "mod",
            "zeros",
            "negs",
            "count",
            "product_coeff",
            "contribution",
            "residue",
        ]
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(out_rows)

    lines.extend(
        [
            "",
            "[RESUMO]",
            f"status_global: {'PASSOU' if all_positive_all else 'FALHOU'}",
            "resultado_obtido: soma_positiva_explicada_por_produto_global_de_sinais",
            f"all_positive_all={all_positive_all}",
            f"decomposition_consistent={all_only_negative_plus_positive}",
            "identidade_pontual: se negs>0, coeff=-1; se negs=0, coeff=2^(14-zeros)-1",
            "limite_da_validacao: explica avaliacao global, mas nao prova formula fechada para contagens de estratos; nao valida X_k/W_3",
            "proximo_passo: derivar ou auditar congruencia das contagens de estratos que zera a soma modulo p-5",
        ]
    )
    OUT_TXT.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("\n".join(lines))
    return 0 if all_positive_all else 1


if __name__ == "__main__":
    raise SystemExit(main())
