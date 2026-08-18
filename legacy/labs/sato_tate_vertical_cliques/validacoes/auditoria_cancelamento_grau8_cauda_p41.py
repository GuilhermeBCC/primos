#!/usr/bin/env python3
"""Mede graus 7, 8 e cauda 8+ em p=41 por polinomios elementares."""

from __future__ import annotations

import csv
from collections import Counter
from math import comb
from pathlib import Path

from auditoria_classificacao_quadratica_c4_gamma import FACTORS, chi, d4_tuples, factor_value


BASE = Path(__file__).resolve().parents[1]
RESULTS = BASE / "resultados"
OUT_TXT = RESULTS / "auditoria_cancelamento_grau8_cauda_p41.txt"
OUT_CSV = RESULTS / "cancelamento_por_grau_p41.csv"
P = 41
MOD = P - 5
NFACTORS = len(FACTORS)


def chi_sanity(p: int) -> dict[str, int]:
    values = [chi(x, p) for x in range(p)]
    return {
        "zeros": values.count(0),
        "positivos": values.count(1),
        "negativos": values.count(-1),
        "soma": sum(values),
    }


def pattern_counts(p: int) -> Counter[tuple[int, int]]:
    counts: Counter[tuple[int, int]] = Counter()
    chi_table = [chi(x, p) for x in range(p)]
    for xs in d4_tuples(p):
        zeros = 0
        negs = 0
        for idx, factor in enumerate(FACTORS):
            value = chi_table[factor_value(factor, xs, p) % p]
            if value == 0:
                zeros += 1
            elif value < 0:
                negs += 1
        counts[(zeros, negs)] += 1
    return counts


def elementary_coeff(nonzero: int, negs: int, degree: int) -> int:
    positives = nonzero - negs
    total = 0
    for j in range(max(0, degree - positives), min(negs, degree) + 1):
        total += (-1) ** j * comb(negs, j) * comb(positives, degree - j)
    return total


def degree_totals(counts: Counter[tuple[int, int]]) -> dict[int, int]:
    totals = {degree: 0 for degree in range(NFACTORS + 1)}
    for (zeros, negs), count in counts.items():
        nonzero = NFACTORS - zeros
        for degree in range(nonzero + 1):
            totals[degree] += count * elementary_coeff(nonzero, negs, degree)
    return totals


def main() -> int:
    sanity = chi_sanity(P)
    sanity_ok = sanity == {"zeros": 1, "positivos": 20, "negativos": 20, "soma": 0}
    counts = pattern_counts(P)
    totals = degree_totals(counts)
    d4_count = sum(counts.values())
    expected_d4_count = (P - 2) * (P - 3) * (P - 4) * (P - 5)

    tail_8_14 = sum(totals[d] for d in range(8, NFACTORS + 1))
    degree7_plus_8 = totals[7] + totals[8]
    degree7_plus_tail = totals[7] + tail_8_14
    all_positive_degrees = sum(totals[d] for d in range(1, NFACTORS + 1))

    with OUT_CSV.open("w", encoding="utf-8", newline="") as f:
        fieldnames = ["grau", "total", "residue_mod36", "div_mod36"]
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        for degree in range(NFACTORS + 1):
            writer.writerow(
                {
                    "grau": degree,
                    "total": totals[degree],
                    "residue_mod36": totals[degree] % MOD,
                    "div_mod36": totals[degree] % MOD == 0,
                }
            )

    status_ok = sanity_ok and d4_count == expected_d4_count and totals[7] % MOD == 24
    lines = [
        "[VALIDACAO]",
        "hipotese: cauda 8+ pode cancelar o residuo setimo p=41 modulo p-5",
        "arquivo_teorico: teorias/auditoria_cancelamento_grau8_cauda_p41_v1.md",
        "arquivo_teste: validacoes/auditoria_cancelamento_grau8_cauda_p41.py",
        "entrada: 14 fatores de c4(Gamma_e), dominio D4, p=41",
        "criterio_sucesso: reproduzir grau7 residuo 24 mod 36 e medir grau8/cauda sem CSV",
        "nivel_rigor: R2 computacional local",
        "",
        f"p={P}",
        f"mod={MOD}",
        f"chi_sanity={sanity}",
        f"chi_sanity_ok={sanity_ok}",
        f"d4_count={d4_count}",
        f"expected_d4_count={expected_d4_count}",
        f"pattern_count={len(counts)}",
        "",
        "[GRAUS]",
    ]
    for degree in range(NFACTORS + 1):
        lines.append(f"grau={degree} total={totals[degree]} residue={totals[degree] % MOD} div={totals[degree] % MOD == 0}")

    lines.extend(
        [
            "",
            "[AGREGADOS]",
            f"grau7={totals[7]} residue={totals[7] % MOD}",
            f"grau8={totals[8]} residue={totals[8] % MOD}",
            f"cauda8_14={tail_8_14} residue={tail_8_14 % MOD}",
            f"grau7_plus_8={degree7_plus_8} residue={degree7_plus_8 % MOD} div={degree7_plus_8 % MOD == 0}",
            f"grau7_plus_cauda8_14={degree7_plus_tail} residue={degree7_plus_tail % MOD} div={degree7_plus_tail % MOD == 0}",
            f"todos_graus_positivos={all_positive_degrees} residue={all_positive_degrees % MOD} div={all_positive_degrees % MOD == 0}",
            "",
            "[RESUMO]",
            f"status_global: {'PASSOU' if status_ok else 'FALHOU'}",
            "resultado_obtido: "
            + (
                "cauda8_14_cancela_residuo_setimo_p41"
                if degree7_plus_tail % MOD == 0
                else "cauda8_14_nao_cancela_residuo_setimo_p41"
            ),
            "limite_da_validacao: apenas p=41; fechamento modular nao prova formula, nao valida X_k nem W_3",
            "proximo_passo: se houver cancelamento, repetir em mais primos; se nao houver, localizar grau minimo que cancela ou revisar relacao com R_ge7",
        ]
    )
    OUT_TXT.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("\n".join(lines))
    return 0 if status_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
