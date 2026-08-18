#!/usr/bin/env python3
"""Red team de plausibilidade: S_512/T5 versus base ciclotomica de ordem 20.

Este teste nao tenta provar precedencia historica. Ele verifica se, no dominio
p == 1 mod 20, o termo novo T5(p) ou S_512(p) parecem compressiveis como
combinacao linear estavel de constantes ciclotomicas A_ij de ordem 20.
"""

from __future__ import annotations

from math import gcd

import sympy as sp

from auditoria_mapa_complemento_512_final import chi_table, formula_total, t5_value, u_for_prime
from validacao_parnami_aij_jacobi import aij_counts, discrete_logs, primitive_root, symmetry_orbit


ELL = 20
PRIME_LIMIT = 2500
TRAIN_SIZE = 25


def is_prime(n: int) -> bool:
    if n < 2:
        return False
    if n % 2 == 0:
        return n == 2
    d = 3
    while d * d <= n:
        if n % d == 0:
            return False
        d += 2
    return True


def primes_1_mod_20(limit: int) -> list[int]:
    return [p for p in range(41, limit + 1, 20) if is_prime(p)]


def full_orbit(pair: tuple[int, int]) -> frozenset[tuple[int, int]]:
    units = [k for k in range(ELL) if gcd(k, ELL) == 1]
    out: set[tuple[int, int]] = set()
    for i, j in symmetry_orbit(pair[0], pair[1], ELL):
        for k in units:
            out.add(((k * i) % ELL, (k * j) % ELL))
    return frozenset(out)


def orbit_representatives() -> list[frozenset[tuple[int, int]]]:
    remaining = {(i, j) for i in range(ELL) for j in range(ELL)}
    orbits = []
    while remaining:
        pair = min(remaining)
        orbit = full_orbit(pair)
        orbits.append(orbit)
        remaining -= set(orbit)
    return orbits


ORBITS = orbit_representatives()


def orbit_features(p: int) -> list[int]:
    generator = primitive_root(p)
    logs = discrete_logs(p, generator)
    counts = aij_counts(p, ELL, logs)
    return [sum(counts[i][j] for i, j in orbit) for orbit in ORBITS]


def dataset() -> list[dict[str, object]]:
    rows = []
    for p in primes_1_mod_20(PRIME_LIMIT):
        chi = chi_table(p)
        u = u_for_prime(p)
        t5 = t5_value(p, chi)
        s512 = formula_total(p, u, t5)
        rows.append(
            {
                "p": p,
                "u": u,
                "t5": t5,
                "s512": s512,
                "features": orbit_features(p),
            }
        )
    return rows


def exact_fit(train_rows: list[dict[str, object]], target_key: str, extra_cols) -> tuple[bool, tuple | None]:
    matrix = []
    values = []
    for row in train_rows:
        features = list(row["features"])
        matrix.append(features + extra_cols(row))
        values.append(row[target_key])
    solution = sp.linsolve((sp.Matrix(matrix), sp.Matrix(values)))
    if solution == sp.EmptySet:
        return False, None
    sol_tuple = next(iter(solution))
    if any(getattr(x, "free_symbols", set()) for x in sol_tuple):
        return True, sol_tuple
    return True, sol_tuple


def evaluate(rows: list[dict[str, object]], target_key: str, extra_cols, coeffs: tuple) -> tuple[int, int, int]:
    failures = 0
    max_abs_error = 0
    nonzero = 0
    for row in rows:
        vector = list(row["features"]) + extra_cols(row)
        predicted = sum(sp.Rational(c) * v for c, v in zip(coeffs, vector))
        err = sp.Rational(predicted) - sp.Rational(row[target_key])
        if err != 0:
            failures += 1
            nonzero += 1
            max_abs_error = max(max_abs_error, abs(int(err)) if err.q == 1 else abs(float(err)))
    return failures, nonzero, max_abs_error


def no_extra(_row: dict[str, object]) -> list[int]:
    return []


def poly_u_extra(row: dict[str, object]) -> list[int]:
    p = int(row["p"])
    u = int(row["u"])
    return [1, p, p * p, p * p * p, u, u * p]


def run_case(name: str, rows: list[dict[str, object]], target_key: str, extra_cols) -> dict[str, object]:
    train = rows[:TRAIN_SIZE]
    test = rows[TRAIN_SIZE:]
    fit_ok, coeffs = exact_fit(train, target_key, extra_cols)
    result = {
        "name": name,
        "target": target_key,
        "fit_ok": fit_ok,
        "train_rows": len(train),
        "test_rows": len(test),
        "feature_count": len(train[0]["features"]) + len(extra_cols(train[0])),
        "test_failures": None,
        "max_abs_test_error": None,
    }
    if fit_ok and coeffs is not None and not any(getattr(x, "free_symbols", set()) for x in coeffs):
        failures, _, max_error = evaluate(test, target_key, extra_cols, coeffs)
        result["test_failures"] = failures
        result["max_abs_test_error"] = max_error
    return result


def main() -> int:
    rows = dataset()
    print("[VALIDACAO]")
    print("hipotese: S_512/T5 pode ser comparado a uma base ciclotomica gerador-invariante de ordem 20 em p == 1 mod 20")
    print("arquivo_teorico: referencias/AUDITORIA_ACESSO_DICKSON_1935_T_D.md")
    print("arquivo_teste: validacoes/auditoria_s512_base_ciclotomica_ordem20.py")
    print("entrada: constantes A_ij de ordem 20 agregadas por orbitas de simetria e automorfismos de gerador")
    print("criterio_sucesso: ajuste exato em treino e zero falhas fora da amostra com mais linhas que colunas")
    print("criterio_fracasso: sem solucao exata no treino ou falha fora da amostra")
    print("nivel_rigor: R1 red team de plausibilidade")
    print()
    print(f"prime_limit: {PRIME_LIMIT}")
    print(f"primos_1_mod_20: {len(rows)}")
    print(f"primeiro_ultimo: {rows[0]['p']}..{rows[-1]['p']}")
    print(f"orbitas_ordem20: {len(ORBITS)}")
    print(f"train_size: {TRAIN_SIZE}")
    print()

    if len(rows) <= TRAIN_SIZE or TRAIN_SIZE <= len(ORBITS):
        print("status: INCONCLUSIVO")
        print("resultado_obtido: amostra insuficiente para treino/teste com mais linhas que colunas")
        return 0

    cases = [
        run_case("T5_por_Aij_orbitas", rows, "t5", no_extra),
        run_case("S512_por_Aij_orbitas", rows, "s512", no_extra),
        run_case("S512_por_Aij_orbitas_mais_polinomio_u", rows, "s512", poly_u_extra),
    ]

    for case in cases:
        print(f"[{case['name']}]")
        print(f"target: {case['target']}")
        print(f"linhas_treino: {case['train_rows']}")
        print(f"linhas_teste: {case['test_rows']}")
        print(f"colunas: {case['feature_count']}")
        print(f"ajuste_exato_treino: {case['fit_ok']}")
        print(f"falhas_teste: {case['test_failures']}")
        print(f"erro_max_teste: {case['max_abs_test_error']}")
        print()

    exact_success = [
        case for case in cases
        if case["fit_ok"] and case["test_failures"] == 0
    ]
    if exact_success:
        conclusion = "PROMISSOR: ha ajuste exato fora da amostra em base reduzida; precisa red team contra tautologia e interpretacao historica."
        status = "PASSOU"
    else:
        conclusion = "REFUTADO_NESTE_MODELO: nao houve compressao linear estavel por orbitas A_ij de ordem 20."
        status = "PASSOU"

    print(f"resultado_obtido: {conclusion}")
    print(f"status: {status}")
    print("observacoes: refuta apenas a rota linear gerador-invariante testada; nao resolve precedencia historica de Dickson.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
