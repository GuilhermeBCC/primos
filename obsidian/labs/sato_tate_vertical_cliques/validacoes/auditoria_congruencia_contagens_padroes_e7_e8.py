#!/usr/bin/env python3
"""Audita cancelamentos residuais entre padroes de e7+e8."""

from __future__ import annotations

import csv
from itertools import combinations
from pathlib import Path


BASE = Path(__file__).resolve().parents[1]
RESULTS = BASE / "resultados"
INPUT = RESULTS / "e7_e8_por_padroes.csv"
OUT_TXT = RESULTS / "auditoria_congruencia_contagens_padroes_e7_e8.txt"
OUT_CSV = RESULTS / "congruencia_contagens_padroes_e7_e8.csv"


def read_rows() -> list[dict[str, int | bool]]:
    rows: list[dict[str, int | bool]] = []
    with INPUT.open(encoding="utf-8", newline="") as f:
        for row in csv.DictReader(f):
            rows.append(
                {
                    "p": int(row["p"]),
                    "mod": int(row["mod"]),
                    "zeros": int(row["zeros"]),
                    "negs": int(row["negs"]),
                    "count": int(row["count"]),
                    "coeff": int(row["coeff_e7_e8"]),
                    "contribution": int(row["contribution"]),
                    "residue": int(row["residue"]),
                    "divisible": row["divisible"] == "True",
                }
            )
    return rows


def zero_sum_subsets(items: list[tuple[int, int]], mod: int, max_size: int = 4) -> list[list[int]]:
    # items are (negs, residue); return first disjoint greedy cover by small zero-sum groups.
    remaining = set(range(len(items)))
    groups: list[list[int]] = []
    changed = True
    while changed:
        changed = False
        for size in range(2, min(max_size, len(remaining)) + 1):
            found = None
            for combo in combinations(sorted(remaining), size):
                if sum(items[i][1] for i in combo) % mod == 0:
                    found = list(combo)
                    break
            if found is not None:
                groups.append(found)
                remaining.difference_update(found)
                changed = True
                break
    if remaining:
        groups.append(sorted(remaining))
    return groups


def test_involution(nonzero: list[dict[str, int | bool]], mod: int, name: str) -> tuple[bool, list[str]]:
    by_n = {int(row["negs"]): int(row["residue"]) for row in nonzero}
    messages = []
    used = set()
    ok = True
    for n, residue in sorted(by_n.items()):
        if n in used:
            continue
        if name == "14-n":
            m = 14 - n
        elif name == "15-n":
            m = 15 - n
        elif name == "adjacent":
            m = n + 1 if n % 2 == 0 else n - 1
        else:
            raise ValueError(name)
        if m not in by_n:
            ok = False
            messages.append(f"n={n} sem_par={m} residue={residue}")
            used.add(n)
            continue
        pair_sum = (residue + by_n[m]) % mod
        if pair_sum != 0:
            ok = False
            messages.append(f"n={n},m={m} soma={pair_sum}")
        else:
            messages.append(f"n={n},m={m} soma=0")
        used.add(n)
        used.add(m)
    return ok, messages


def main() -> int:
    rows = read_rows()
    primes = sorted({int(row["p"]) for row in rows})
    out_rows = []
    lines = [
        "[VALIDACAO]",
        "hipotese: residuos de padroes e7+e8 cancelam por involucoes simples ou pequenos agrupamentos",
        "arquivo_teorico: teorias/auditoria_congruencia_contagens_padroes_e7_e8_v1.md",
        "arquivo_teste: validacoes/auditoria_congruencia_contagens_padroes_e7_e8.py",
        "entrada: resultados/e7_e8_por_padroes.csv",
        "criterio_sucesso: soma residual zero nos primos problematicos e classificacao dos pareamentos",
        "nivel_rigor: R2 computacional local",
        "",
        f"primos={primes}",
        "",
        "[POR_PRIMO]",
    ]
    all_zero = True
    for p in primes:
        group = [row for row in rows if int(row["p"]) == p]
        mod = int(group[0]["mod"])
        nonzero = [row for row in group if int(row["residue"]) != 0]
        total_res = sum(int(row["residue"]) for row in nonzero) % mod
        all_zero = all_zero and total_res == 0
        items = [(int(row["negs"]), int(row["residue"])) for row in nonzero]
        subset_groups = zero_sum_subsets(items, mod)
        involution_results = {}
        for name in ["14-n", "15-n", "adjacent"]:
            ok, messages = test_involution(nonzero, mod, name) if nonzero else (True, [])
            involution_results[name] = (ok, messages)

        if not nonzero:
            classification = "padrao_a_padrao"
        elif any(ok for ok, _messages in involution_results.values()):
            classification = "involucao_simples"
        elif all(sum(items[i][1] for i in subset) % mod == 0 for subset in subset_groups):
            classification = "agrupamentos_pequenos"
        else:
            classification = "cancelamento_global_sem_pareamento"

        lines.append(
            f"p={p} mod={mod} nonzero={[(int(r['negs']), int(r['residue'])) for r in nonzero]} "
            f"total_res={total_res} classification={classification}"
        )
        for name, (ok, messages) in involution_results.items():
            lines.append(f"  involucao={name} ok={ok} detalhes={messages}")
        lines.append(
            "  grupos_zero="
            + str([[items[i] for i in subset] for subset in subset_groups])
        )
        out_rows.append(
            {
                "p": p,
                "mod": mod,
                "nonzero_count": len(nonzero),
                "total_residue": total_res,
                "classification": classification,
                "involution_14_minus_n": involution_results["14-n"][0],
                "involution_15_minus_n": involution_results["15-n"][0],
                "involution_adjacent": involution_results["adjacent"][0],
                "zero_groups": str([[items[i] for i in subset] for subset in subset_groups]),
            }
        )

    with OUT_CSV.open("w", encoding="utf-8", newline="") as f:
        fieldnames = [
            "p",
            "mod",
            "nonzero_count",
            "total_residue",
            "classification",
            "involution_14_minus_n",
            "involution_15_minus_n",
            "involution_adjacent",
            "zero_groups",
        ]
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(out_rows)

    simple_all = all(
        row["classification"] in ("padrao_a_padrao", "involucao_simples")
        for row in out_rows
    )
    lines.extend(
        [
            "",
            "[RESUMO]",
            f"status_global: {'PASSOU' if all_zero else 'FALHOU'}",
            f"resultado_obtido: {'involucao_simples_suficiente' if simple_all else 'involucoes_simples_insuficientes'}",
            f"all_total_residue_zero={all_zero}",
            f"simple_all={simple_all}",
            "limite_da_validacao: particoes pequenas nao sao prova canonica; nao valida X_k nem W_3",
            "proximo_passo: se involucoes simples falham, tentar provar congruencia das contagens por formulas em p ou ampliar primos",
        ]
    )
    OUT_TXT.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("\n".join(lines))
    return 0 if all_zero else 1


if __name__ == "__main__":
    raise SystemExit(main())
