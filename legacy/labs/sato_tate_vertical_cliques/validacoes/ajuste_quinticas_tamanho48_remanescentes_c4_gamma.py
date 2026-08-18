#!/usr/bin/env python3
"""Ajusta as familias quinticas remanescentes de tamanho 48 contra p, u_p e T5."""

from __future__ import annotations

import csv
from collections import defaultdict
from pathlib import Path

from auditoria_classificacao_quintica_c4_gamma import Quintic, format_quintic, quintic_sums_many
from validacao_kovacikova_parametros_paley import t5_value, u_for_prime


DIAG_CSV = Path("resultados/diagnostico_quinticas_tamanho48_c4_gamma.csv")
OUTPUT_CSV = Path("resultados/ajuste_quinticas_tamanho48_remanescentes_c4_gamma.csv")
PRIMES = [13, 17, 29, 37, 41, 53]
TRAIN_PRIMES = [13, 17, 29, 37, 41]
HOLDOUT_PRIMES = [53]


def parse_factor(text: str) -> tuple:
    if text.startswith("A"):
        return ("A", int(text[1]) - 1, int(text[2]))
    if text.startswith("E"):
        return ("E", int(text[1]) - 1, int(text[2]) - 1)
    raise ValueError(f"fator desconhecido: {text}")


def parse_quintic(text: str) -> Quintic:
    return tuple(sorted(parse_factor(part) for part in text.split("*")))  # type: ignore[return-value]


def formula_familia_a(p: int, u: int) -> int:
    return 2 * u - 4 * p + 26


def formula_familia_b(p: int, u: int) -> int:
    return -2 * (p - 5) * (u + 2)


def main() -> int:
    rows = list(csv.DictReader(DIAG_CSV.open(encoding="utf-8")))
    rem_rows = [row for row in rows if row["familia"] == "NAO_ENCAIXA_FAMILIAS_BORDA"]
    reps = [parse_quintic(row["representante"]) for row in rem_rows]

    sums_by_prime = {p: quintic_sums_many(reps, p) for p in PRIMES}

    orbit_rows = []
    group_counts: dict[str, int] = defaultdict(int)
    failures = []
    for row, rep in zip(rem_rows, reps):
        values = {p: sums_by_prime[p][rep] for p in PRIMES}
        train_vector = tuple(values[p] for p in TRAIN_PRIMES)
        if train_vector == tuple(formula_familia_a(p, u_for_prime(p)) for p in TRAIN_PRIMES):
            family = "A=2u-4p+26"
            expected = {p: formula_familia_a(p, u_for_prime(p)) for p in PRIMES}
        elif train_vector == tuple(formula_familia_b(p, u_for_prime(p)) for p in TRAIN_PRIMES):
            family = "B=-2(p-5)(u+2)"
            expected = {p: formula_familia_b(p, u_for_prime(p)) for p in PRIMES}
        else:
            family = "SEM_AJUSTE"
            expected = {p: None for p in PRIMES}

        group_counts[family] += 1
        for p in PRIMES:
            ok = expected[p] == values[p]
            if not ok:
                failures.append((row["classe"], p, values[p], expected[p], family))
        orbit_rows.append(
            {
                "classe": row["classe"],
                "representante": format_quintic(rep),
                "familia_ajustada": family,
                **{f"valor_p{p}": values[p] for p in PRIMES},
            }
        )

    OUTPUT_CSV.parent.mkdir(parents=True, exist_ok=True)
    fieldnames = ["classe", "representante", "familia_ajustada"] + [f"valor_p{p}" for p in PRIMES]
    with OUTPUT_CSV.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(orbit_rows)

    all_ok = len(rem_rows) == 10 and dict(group_counts) == {"A=2u-4p+26": 8, "B=-2(p-5)(u+2)": 2} and not failures

    print("[VALIDACAO]")
    print("hipotese: as 10 orbitas quinticas remanescentes de tamanho 48 fecham em formulas simples envolvendo u_p")
    print("arquivo_teorico: teorias/ajuste_quinticas_tamanho48_remanescentes_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/ajuste_quinticas_tamanho48_remanescentes_c4_gamma.py")
    print("entrada: 10 representantes remanescentes de resultados/diagnostico_quinticas_tamanho48_c4_gamma.csv")
    print("criterio_sucesso: formulas ajustadas em p=13,17,29,37,41 tambem passam no holdout p=53")
    print("nivel_rigor: R2 computacional local")
    print()
    print(f"train_primes={TRAIN_PRIMES}")
    print(f"holdout_primes={HOLDOUT_PRIMES}")
    print("[INVARIANTES]")
    for p in PRIMES:
        print(f"p={p:3d} u={u_for_prime(p):5d} T5={t5_value(p):7d}")
    print()
    print("[FAMILIAS_AJUSTADAS]")
    print(f"histograma={dict(group_counts)}")
    print("A=2u-4p+26: 8 orbitas")
    print("B=-2(p-5)(u+2): 2 orbitas")
    print("coeficiente_T5_observado=0 nas duas formulas candidatas")
    print()
    print("[RED_TEAM]")
    print("risco: ajuste em poucos primos nao e prova formal; p=53 e apenas holdout computacional")
    print("controle: formulas usam u_p e nao T5; portanto nao sustentam inferencia sobre W_3")
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print("resultado_obtido: as 10 orbitas remanescentes de tamanho 48 foram ajustadas por duas familias em u_p")
    print("limite_da_validacao: nao prova simbolica; nao consolida B5 total; nao valida X_k nem W_3")
    print("proximo_passo: consolidar as 22 orbitas de tamanho 48 combinando borda e familias em u_p")
    if failures:
        print(f"falhas={failures}")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
