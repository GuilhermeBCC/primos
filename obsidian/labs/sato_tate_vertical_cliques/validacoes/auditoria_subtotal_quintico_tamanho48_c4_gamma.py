#!/usr/bin/env python3
"""Audita o subtotal das 22 orbitas quinticas de tamanho 48."""

from __future__ import annotations

import csv
from pathlib import Path

from auditoria_classificacao_quintica_c4_gamma import Quintic, format_quintic, quintic_sums_many
from validacao_kovacikova_parametros_paley import u_for_prime


CLASS_CSV = Path("resultados/classificacao_quintica_c4_gamma.csv")
OUTPUT_CSV = Path("resultados/subtotal_quintico_tamanho48_c4_gamma.csv")
PRIMES = [13, 17, 29, 37, 41, 53]


def parse_factor(text: str) -> tuple:
    if text.startswith("A"):
        return ("A", int(text[1]) - 1, int(text[2]))
    if text.startswith("E"):
        return ("E", int(text[1]) - 1, int(text[2]) - 1)
    raise ValueError(f"fator desconhecido: {text}")


def parse_quintic(text: str) -> Quintic:
    return tuple(sorted(parse_factor(part) for part in text.split("*")))  # type: ignore[return-value]


def subtotal_formula(p: int) -> int:
    u = u_for_prime(p)
    return 96 * (3 * p * p - 74 * p + 319 - 2 * u * (p - 9))


def main() -> int:
    rows = list(csv.DictReader(CLASS_CSV.open(encoding="utf-8")))
    size48_rows = [row for row in rows if int(row["tamanho"]) == 48]
    reps = [parse_quintic(row["representante"]) for row in size48_rows]
    sums_by_prime = {p: quintic_sums_many(reps, p) for p in PRIMES}

    out_rows = []
    failures = []
    for p in PRIMES:
        rep_sum = sum(sums_by_prime[p][rep] for rep in reps)
        subtotal = 48 * rep_sum
        expected = subtotal_formula(p)
        ok = subtotal == expected
        out_rows.append(
            {
                "p": p,
                "u": u_for_prime(p),
                "soma_representantes": rep_sum,
                "subtotal_com_multiplicidade": subtotal,
                "formula": expected,
                "diff": subtotal - expected,
                "ok": ok,
            }
        )
        if not ok:
            failures.append((p, subtotal, expected))

    OUTPUT_CSV.parent.mkdir(parents=True, exist_ok=True)
    with OUTPUT_CSV.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=list(out_rows[0]))
        writer.writeheader()
        writer.writerows(out_rows)

    all_ok = len(size48_rows) == 22 and not failures

    print("[VALIDACAO]")
    print("hipotese: as 22 orbitas quinticas de tamanho 48 somam uma formula em p e u_p")
    print("arquivo_teorico: teorias/subtotal_quintico_tamanho48_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_subtotal_quintico_tamanho48_c4_gamma.py")
    print("entrada: representantes das 22 orbitas de tamanho 48")
    print("criterio_sucesso: subtotal direto com multiplicidade 48 coincide com 96(3p^2-74p+319-2u(p-9))")
    print("nivel_rigor: R2 computacional local")
    print()
    print("formula: S5_48 = 96*(3p^2 - 74p + 319 - 2u_p*(p-9))")
    for row in out_rows:
        print(
            "p={p:3d} u={u:5d} reps={soma_representantes:7d} subtotal={subtotal_com_multiplicidade:9d} "
            "formula={formula:9d} diff={diff:4d} ok={ok}".format(**row)
        )
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print("resultado_obtido: subtotal das orbitas quinticas de tamanho 48 auditado contra formula em p,u_p")
    print("limite_da_validacao: R2 por soma direta de representantes; nao prova simbolica e nao fecha orbitas de tamanho 24 ou menores")
    print("proximo_passo: derivar formulas das orbitas quinticas de tamanho 24")
    if failures:
        print(f"falhas={failures}")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
