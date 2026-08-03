#!/usr/bin/env python3
"""Audita o subtotal acumulado das orbitas quinticas de tamanho 48 e 24."""

from __future__ import annotations

import csv
from pathlib import Path

from auditoria_classificacao_quintica_c4_gamma import Quintic, quintic_sums_many
from validacao_kovacikova_parametros_paley import u_for_prime


CLASS_CSV = Path("resultados/classificacao_quintica_c4_gamma.csv")
OUTPUT_CSV = Path("resultados/subtotal_quintico_48_24_c4_gamma.csv")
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
    return 96 * (7 * p * p - 145 * p + 592 - 3 * p * u + 29 * u)


def main() -> int:
    rows = list(csv.DictReader(CLASS_CSV.open(encoding="utf-8")))
    target_rows = [row for row in rows if int(row["tamanho"]) in (48, 24)]
    reps = [parse_quintic(row["representante"]) for row in target_rows]
    sizes = [int(row["tamanho"]) for row in target_rows]
    sums_by_prime = {p: quintic_sums_many(reps, p) for p in PRIMES}

    out_rows = []
    failures = []
    for p in PRIMES:
        subtotal = sum(size * sums_by_prime[p][rep] for size, rep in zip(sizes, reps))
        expected = subtotal_formula(p)
        diff = subtotal - expected
        out_rows.append(
            {
                "p": p,
                "u": u_for_prime(p),
                "orbitas": len(target_rows),
                "subtotal_com_multiplicidade": subtotal,
                "formula": expected,
                "diff": diff,
                "ok": diff == 0,
            }
        )
        if diff != 0:
            failures.append((p, subtotal, expected))

    OUTPUT_CSV.parent.mkdir(parents=True, exist_ok=True)
    with OUTPUT_CSV.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=list(out_rows[0]))
        writer.writeheader()
        writer.writerows(out_rows)

    all_ok = len(target_rows) == 58 and sum(sizes) == 1920 and not failures

    print("[VALIDACAO]")
    print("hipotese: as orbitas quinticas de tamanho 48+24 somam uma formula acumulada em p e u_p")
    print("arquivo_teorico: teorias/subtotal_quintico_48_24_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_subtotal_quintico_48_24_c4_gamma.py")
    print("entrada: 58 representantes, 22 de tamanho 48 e 36 de tamanho 24")
    print("criterio_sucesso: subtotal direto coincide com 96(7p^2-145p+592-3p*u_p+29u_p)")
    print("nivel_rigor: R2 computacional local")
    print()
    print("formula: S5_48_24 = 96*(7p^2 - 145p + 592 - 3p*u_p + 29u_p)")
    print(f"orbitas={len(target_rows)} termos_cobertos={sum(sizes)}/2002")
    for row in out_rows:
        print(
            "p={p:3d} u={u:5d} subtotal={subtotal_com_multiplicidade:9d} "
            "formula={formula:9d} diff={diff:4d} ok={ok}".format(**row)
        )
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print("resultado_obtido: subtotal acumulado das orbitas quinticas 48+24 auditado contra formula em p,u_p")
    print("limite_da_validacao: cobre 1920/2002 termos quinticos; nao prova simbolica nem fecha orbitas menores")
    print("proximo_passo: derivar orbitas quinticas de tamanho 12")
    if failures:
        print(f"falhas={failures}")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
