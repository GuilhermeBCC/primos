#!/usr/bin/env python3
"""Audita formulas das orbitas quinticas de tamanho 24 em c4(Gamma_e)."""

from __future__ import annotations

import csv
from collections import defaultdict
from pathlib import Path

from auditoria_classificacao_quintica_c4_gamma import Quintic, format_quintic, quintic_sums_many
from validacao_kovacikova_parametros_paley import t5_value, u_for_prime


CLASS_CSV = Path("resultados/classificacao_quintica_c4_gamma.csv")
OUTPUT_CSV = Path("resultados/formulas_quinticas_tamanho24_c4_gamma.csv")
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


FORMULAS = {
    "(p-5)(p-7)": lambda p, u: (p - 5) * (p - 7),
    "-6(p-5)": lambda p, u: -6 * (p - 5),
    "2(p-4)(p-5)": lambda p, u: 2 * (p - 4) * (p - 5),
    "3(p-3)(p-5)": lambda p, u: 3 * (p - 3) * (p - 5),
    "2u-4p+26": lambda p, u: 2 * u - 4 * p + 26,
    "-2(p-5)(u+2)": lambda p, u: -2 * (p - 5) * (u + 2),
    "4u-2p+22": lambda p, u: 4 * u - 2 * p + 22,
}


def subtotal_formula(p: int) -> int:
    u = u_for_prime(p)
    return 96 * (4 * p * p - p * u - 71 * p + 11 * u + 273)


def main() -> int:
    rows = list(csv.DictReader(CLASS_CSV.open(encoding="utf-8")))
    size24_rows = [row for row in rows if int(row["tamanho"]) == 24]
    reps = [parse_quintic(row["representante"]) for row in size24_rows]
    sums_by_prime = {p: quintic_sums_many(reps, p) for p in PRIMES}

    out_rows = []
    family_hist: dict[str, int] = defaultdict(int)
    failures = []
    for row, rep in zip(size24_rows, reps):
        values = {p: sums_by_prime[p][rep] for p in PRIMES}
        family = "SEM_AJUSTE"
        for name, formula in FORMULAS.items():
            if all(values[p] == formula(p, u_for_prime(p)) for p in TRAIN_PRIMES):
                family = name
                break
        family_hist[family] += 1
        for p in PRIMES:
            expected = FORMULAS[family](p, u_for_prime(p)) if family in FORMULAS else None
            if values[p] != expected:
                failures.append((row["classe"], p, values[p], expected, family))
        out = {
            "classe": row["classe"],
            "representante": format_quintic(rep),
            "familia": family,
        }
        out.update({f"valor_p{p}": values[p] for p in PRIMES})
        out_rows.append(out)

    subtotal_failures = []
    subtotal_rows = []
    for p in PRIMES:
        rep_sum = sum(sums_by_prime[p][rep] for rep in reps)
        subtotal = 24 * rep_sum
        expected = subtotal_formula(p)
        subtotal_rows.append((p, u_for_prime(p), rep_sum, subtotal, expected, subtotal - expected))
        if subtotal != expected:
            subtotal_failures.append((p, subtotal, expected))

    OUTPUT_CSV.parent.mkdir(parents=True, exist_ok=True)
    fieldnames = ["classe", "representante", "familia"] + [f"valor_p{p}" for p in PRIMES]
    with OUTPUT_CSV.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(out_rows)

    expected_hist = {
        "(p-5)(p-7)": 9,
        "-6(p-5)": 15,
        "2(p-4)(p-5)": 2,
        "3(p-3)(p-5)": 1,
        "2u-4p+26": 2,
        "-2(p-5)(u+2)": 2,
        "4u-2p+22": 5,
    }
    all_ok = len(size24_rows) == 36 and dict(family_hist) == expected_hist and not failures and not subtotal_failures

    print("[VALIDACAO]")
    print("hipotese: as 36 orbitas quinticas de tamanho 24 fecham em familias de borda e u_p")
    print("arquivo_teorico: teorias/formulas_quinticas_tamanho24_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_quinticas_tamanho24_c4_gamma.py")
    print("entrada: representantes das 36 orbitas de tamanho 24")
    print("criterio_sucesso: formulas ajustadas em p=13,17,29,37,41 passam no holdout p=53 e subtotal confere")
    print("nivel_rigor: R2 computacional local")
    print()
    print(f"train_primes={TRAIN_PRIMES}")
    print(f"holdout_primes={HOLDOUT_PRIMES}")
    print(f"histograma_familias={dict(family_hist)}")
    print("coeficiente_T5_observado=0 nas familias ajustadas")
    print()
    print("[SUBTOTAL]")
    print("formula: S5_24 = 96*(4p^2 - p*u_p - 71p + 11u_p + 273)")
    for p, u, rep_sum, subtotal, expected, diff in subtotal_rows:
        print(f"p={p:3d} u={u:5d} reps={rep_sum:7d} subtotal={subtotal:9d} formula={expected:9d} diff={diff:4d} ok={diff == 0}")
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print("resultado_obtido: orbitas quinticas de tamanho 24 fechadas experimentalmente por borda e u_p")
    print("limite_da_validacao: R2; nao prova simbolica e nao fecha orbitas menores")
    print("proximo_passo: consolidar subtotal quintico 48+24")
    if failures:
        print(f"falhas_orbitas={failures}")
    if subtotal_failures:
        print(f"falhas_subtotal={subtotal_failures}")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
