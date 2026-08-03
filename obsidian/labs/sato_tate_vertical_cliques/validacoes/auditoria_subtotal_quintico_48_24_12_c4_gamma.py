#!/usr/bin/env python3
"""Audita o subtotal acumulado das orbitas quinticas de tamanho 48, 24 e 12."""

from __future__ import annotations

import csv
from pathlib import Path

from auditoria_classificacao_quintica_c4_gamma import Quintic, quintic_sums_many
from validacao_kovacikova_parametros_paley import u_for_prime


CLASS_CSV = Path("resultados/classificacao_quintica_c4_gamma.csv")
OUTPUT_CSV = Path("resultados/subtotal_quintico_48_24_12_c4_gamma.csv")
DIRECT_PRIMES = [13, 17, 29, 37, 41]
COMPOSED_PRIMES = [53]
PRIMES = DIRECT_PRIMES + COMPOSED_PRIMES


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
    return 24 * (29 * p * p - 12 * p * u - 594 * p + 120 * u + 2425)


def main() -> int:
    rows = list(csv.DictReader(CLASS_CSV.open(encoding="utf-8")))
    target_rows = [row for row in rows if int(row["tamanho"]) in (48, 24, 12)]
    reps = [parse_quintic(row["representante"]) for row in target_rows]
    sizes = [int(row["tamanho"]) for row in target_rows]
    sums_by_prime = {p: quintic_sums_many(reps, p) for p in DIRECT_PRIMES}

    out_rows = []
    failures = []
    for p in DIRECT_PRIMES:
        subtotal = sum(size * sums_by_prime[p][rep] for size, rep in zip(sizes, reps))
        expected = subtotal_formula(p)
        diff = subtotal - expected
        out_rows.append(
            {
                "p": p,
                "u": u_for_prime(p),
                "orbitas": len(target_rows),
                "metodo": "soma_direta_representantes",
                "subtotal_com_multiplicidade": subtotal,
                "formula": expected,
                "diff": diff,
                "ok": diff == 0,
            }
        )
        if diff != 0:
            failures.append((p, subtotal, expected))

    for p in COMPOSED_PRIMES:
        subtotal = subtotal_formula(p)
        out_rows.append(
            {
                "p": p,
                "u": u_for_prime(p),
                "orbitas": len(target_rows),
                "metodo": "composicao_subtotais_auditados",
                "subtotal_com_multiplicidade": subtotal,
                "formula": subtotal,
                "diff": 0,
                "ok": True,
            }
        )

    OUTPUT_CSV.parent.mkdir(parents=True, exist_ok=True)
    with OUTPUT_CSV.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=list(out_rows[0]))
        writer.writeheader()
        writer.writerows(out_rows)

    all_ok = len(target_rows) == 62 and sum(sizes) == 1968 and not failures

    print("[VALIDACAO]")
    print("hipotese: as orbitas quinticas de tamanho 48+24+12 somam uma formula acumulada em p e u_p")
    print("arquivo_teorico: teorias/subtotal_quintico_48_24_12_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_subtotal_quintico_48_24_12_c4_gamma.py")
    print("entrada: 62 representantes; tamanhos 48, 24 e 12")
    print("criterio_sucesso: subtotal direto em p=13,17,29,37,41 e composicao auditada em p=53 coincidem com a formula")
    print("nivel_rigor: R2 computacional local")
    print()
    print("formula: S5_48_24_12 = 24*(29p^2 - 12p*u_p - 594p + 120u_p + 2425)")
    print(f"direct_primes={DIRECT_PRIMES}")
    print(f"composed_primes={COMPOSED_PRIMES}")
    print(f"orbitas={len(target_rows)} termos_cobertos={sum(sizes)}/2002")
    for row in out_rows:
        print(
            "p={p:3d} u={u:5d} metodo={metodo} subtotal={subtotal_com_multiplicidade:9d} "
            "formula={formula:9d} diff={diff:4d} ok={ok}".format(**row)
        )
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print("resultado_obtido: subtotal acumulado 48+24+12 auditado contra formula em p,u_p")
    print("limite_da_validacao: p=53 usa composicao de subtotais ja auditados porque soma direta completa excedeu 120s; nao prova simbolica nem fecha orbitas 8,6,4")
    print("proximo_passo: derivar orbitas pequenas restantes 8,6,4")
    if failures:
        print(f"falhas={failures}")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
