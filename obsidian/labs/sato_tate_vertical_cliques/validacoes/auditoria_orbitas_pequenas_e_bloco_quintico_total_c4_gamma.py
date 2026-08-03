#!/usr/bin/env python3
"""Audita as orbitas quinticas pequenas finais e consolida o bloco B5."""

from __future__ import annotations

import csv
from collections import defaultdict
from pathlib import Path

from auditoria_classificacao_quintica_c4_gamma import Quintic, format_quintic, quintic_sums_many
from validacao_kovacikova_parametros_paley import t5_value, u_for_prime


CLASS_CSV = Path("resultados/classificacao_quintica_c4_gamma.csv")
OUTPUT_CSV = Path("resultados/orbitas_pequenas_e_bloco_quintico_total_c4_gamma.csv")
PRIMES = [13, 17, 29, 37, 41, 53]


def parse_factor(text: str) -> tuple:
    if text.startswith("A"):
        return ("A", int(text[1]) - 1, int(text[2]))
    if text.startswith("E"):
        return ("E", int(text[1]) - 1, int(text[2]) - 1)
    raise ValueError(f"fator desconhecido: {text}")


def parse_quintic(text: str) -> Quintic:
    return tuple(sorted(parse_factor(part) for part in text.split("*")))  # type: ignore[return-value]


FORMULAS = {
    "-6(p-5)": lambda p, u: -6 * (p - 5),
    "4u-2p+22": lambda p, u: 4 * u - 2 * p + 22,
    "2u(p-4)(p-5)": lambda p, u: 2 * u * (p - 4) * (p - 5),
}


def small_subtotal_formula(p: int) -> int:
    u = u_for_prime(p)
    return 12 * (p * p * u - 9 * p * u - 10 * p + 24 * u + 62)


def b5_formula(p: int) -> int:
    u = u_for_prime(p)
    return 12 * (p * p * u + 58 * p * p - 33 * p * u - 1198 * p + 264 * u + 4912)


def main() -> int:
    rows = list(csv.DictReader(CLASS_CSV.open(encoding="utf-8")))
    small_rows = [row for row in rows if int(row["tamanho"]) in (8, 6, 4)]
    reps = [parse_quintic(row["representante"]) for row in small_rows]
    sums_by_prime = {p: quintic_sums_many(reps, p) for p in PRIMES}

    out_rows = []
    family_hist: dict[str, int] = defaultdict(int)
    failures = []
    for row, rep in zip(small_rows, reps):
        values = {p: sums_by_prime[p][rep] for p in PRIMES}
        family = "SEM_AJUSTE"
        for name, formula in FORMULAS.items():
            if all(values[p] == formula(p, u_for_prime(p)) for p in PRIMES):
                family = name
                break
        family_hist[family] += 1
        for p in PRIMES:
            expected = FORMULAS[family](p, u_for_prime(p)) if family in FORMULAS else None
            if values[p] != expected:
                failures.append((row["classe"], p, values[p], expected, family))
        out = {
            "classe": row["classe"],
            "tamanho": row["tamanho"],
            "representante": format_quintic(rep),
            "familia": family,
        }
        out.update({f"valor_p{p}": values[p] for p in PRIMES})
        out_rows.append(out)

    subtotal_failures = []
    subtotal_rows = []
    for p in PRIMES:
        subtotal = sum(int(row["tamanho"]) * sums_by_prime[p][rep] for row, rep in zip(small_rows, reps))
        expected = small_subtotal_formula(p)
        b5 = b5_formula(p)
        subtotal_rows.append((p, u_for_prime(p), t5_value(p), subtotal, expected, subtotal - expected, b5))
        if subtotal != expected:
            subtotal_failures.append((p, subtotal, expected))

    OUTPUT_CSV.parent.mkdir(parents=True, exist_ok=True)
    fieldnames = ["classe", "tamanho", "representante", "familia"] + [f"valor_p{p}" for p in PRIMES]
    with OUTPUT_CSV.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(out_rows)

    expected_hist = {"2u(p-4)(p-5)": 1, "4u-2p+22": 2, "-6(p-5)": 3}
    all_ok = len(small_rows) == 6 and sum(int(row["tamanho"]) for row in small_rows) == 34 and dict(family_hist) == expected_hist and not failures and not subtotal_failures

    print("[VALIDACAO]")
    print("hipotese: as 6 orbitas quinticas pequenas finais fecham em borda e u_p, sem T5")
    print("arquivo_teorico: teorias/orbitas_pequenas_e_bloco_quintico_total_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_orbitas_pequenas_e_bloco_quintico_total_c4_gamma.py")
    print("entrada: 6 representantes de tamanho 8, 6 e 4")
    print("criterio_sucesso: formulas das orbitas e subtotal pequeno conferem em p=13,17,29,37,41,53")
    print("nivel_rigor: R2 computacional local")
    print()
    print(f"histograma_familias={dict(family_hist)}")
    print("coeficiente_T5_observado=0 nas formulas finais")
    print()
    print("[SUBTOTAL_PEQUENO_E_B5]")
    print("S5_small = 12*(p^2*u_p - 9p*u_p - 10p + 24u_p + 62)")
    print("B5 = 12*(p^2*u_p + 58p^2 - 33p*u_p - 1198p + 264u_p + 4912)")
    for p, u, t5, subtotal, expected, diff, b5 in subtotal_rows:
        print(f"p={p:3d} u={u:5d} T5={t5:7d} small={subtotal:9d} formula={expected:9d} diff={diff:4d} B5={b5:10d} ok={diff == 0}")
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print("resultado_obtido: as 6 orbitas finais e o bloco quintico total foram consolidados experimentalmente em p,u_p")
    print("limite_da_validacao: B5 total e composicional a partir de subtotais R2; nao e prova simbolica nem soma direta dos 2002 termos")
    print("proximo_passo: comparar prefixo P5=C0+L+B2+B3+B4+B5 contra M4 bruto")
    if failures:
        print(f"falhas_orbitas={failures}")
    if subtotal_failures:
        print(f"falhas_subtotal={subtotal_failures}")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
