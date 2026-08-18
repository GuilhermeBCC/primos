#!/usr/bin/env python3
"""
Validacao inicial da pesquisa Dominios Primoriais Amplos.

O objetivo e testar invariantes pequenos e relacoes entre dominios:
- roda fixa;
- base primorial;
- elevacao quadratica;
- dominios de potencia.
"""

from __future__ import annotations

from collections import Counter, defaultdict
from math import gcd
from pathlib import Path
import sys


ROOT = Path(__file__).resolve().parents[1]


def require(condition: bool, message: str, failures: list[str]) -> None:
    if condition:
        print(f"OK   {message}")
    else:
        print(f"FAIL {message}")
        failures.append(message)


def is_prime(n: int) -> bool:
    if n < 2:
        return False
    if n == 2:
        return True
    if n % 2 == 0:
        return False
    d = 3
    while d * d <= n:
        if n % d == 0:
            return False
        d += 2
    return True


def primes_upto(n: int) -> list[int]:
    return [x for x in range(2, n + 1) if is_prime(x)]


def primorial(primes: list[int]) -> int:
    value = 1
    for p in primes:
        value *= p
    return value


def phi_by_gcd(m: int) -> int:
    return sum(1 for r in range(m) if gcd(r, m) == 1)


def units(m: int) -> list[int]:
    return [r for r in range(m) if gcd(r, m) == 1]


def fixed_wheel_block(m: int, block: int) -> list[int]:
    start = block * m
    return [n for n in range(start, start + m) if gcd(n, m) == 1]


def quadratic_domain(m: int) -> dict[int, list[int]]:
    fibers: dict[int, list[int]] = defaultdict(list)
    for r in units(m):
        fibers[(r * r) % m].append(r)
    return dict(fibers)


def power_domain(m: int, exponent: int) -> dict[int, list[int]]:
    fibers: dict[int, list[int]] = defaultdict(list)
    for r in units(m):
        fibers[pow(r, exponent, m)].append(r)
    return dict(fibers)


def validate_fixed_wheels(failures: list[str]) -> dict[str, object]:
    summary: dict[str, object] = {}
    for m in [30, 210]:
        u = units(m)
        phi = phi_by_gcd(m)
        require(len(u) == phi, f"roda fixa M={m}: |U_M| = phi(M)", failures)

        residues_by_block = []
        for block in range(5):
            residues = sorted(n % m for n in fixed_wheel_block(m, block))
            residues_by_block.append(residues)
        require(all(res == u for res in residues_by_block), f"roda fixa M={m}: blocos adjacentes preservam residues", failures)

        products_closed = all(((a * b) % m) in u for a in u for b in u)
        require(products_closed, f"roda fixa M={m}: units fechados por produto", failures)

        summary[f"fixed_{m}"] = {
            "phi": phi,
            "density": phi / m,
            "sample_units": u[: min(12, len(u))],
        }
    return summary


def validate_primorial_lifts(failures: list[str]) -> dict[str, object]:
    summary: dict[str, object] = {}
    prime_list = [2, 3, 5, 7, 11]
    for k in range(2, len(prime_list)):
        old_m = primorial(prime_list[:k])
        new_prime = prime_list[k]
        new_m = old_m * new_prime
        old_units = units(old_m)
        new_units = units(new_m)

        fibers = Counter(r % old_m for r in new_units)
        expected_fiber = new_prime - 1
        require(
            all(fibers[r] == expected_fiber for r in old_units),
            f"primorial lift {old_m}->{new_m}: cada residue antigo tem {expected_fiber} filhos",
            failures,
        )
        require(
            len(new_units) == len(old_units) * expected_fiber,
            f"primorial lift {old_m}->{new_m}: phi multiplica por p-1",
            failures,
        )

        summary[f"lift_{old_m}_{new_m}"] = {
            "old_phi": len(old_units),
            "new_phi": len(new_units),
            "fiber": expected_fiber,
        }
    return summary


def validate_quadratic_domains(failures: list[str]) -> dict[str, object]:
    summary: dict[str, object] = {}
    for m in [30, 210, 2310]:
        q = quadratic_domain(m)
        qset = set(q)
        prime_samples = [p for p in primes_upto(200) if gcd(p, m) == 1]
        require(all((p * p) % m in qset for p in prime_samples), f"quadratico M={m}: p^2 cai em Q_M", failures)
        fiber_sizes = sorted(Counter(len(v) for v in q.values()).items())
        summary[f"quadratic_{m}"] = {
            "units": len(units(m)),
            "quadratic_residues": len(qset),
            "fiber_size_histogram": fiber_sizes,
        }

    for old_m, new_m in [(30, 210), (210, 2310)]:
        old_q = set(quadratic_domain(old_m))
        new_q = set(quadratic_domain(new_m))
        require(
            all((q % old_m) in old_q for q in new_q),
            f"quadratico {new_m}->{old_m}: projecao preserva quadrados",
            failures,
        )
    return summary


def validate_power_domains(failures: list[str]) -> dict[str, object]:
    summary: dict[str, object] = {}
    for m in [30, 210]:
        sizes = {}
        for exponent in [2, 3, 4, 5]:
            domain = power_domain(m, exponent)
            sizes[exponent] = len(domain)
            require(len(domain) <= len(units(m)), f"potencia M={m}, a={exponent}: dominio nao expande", failures)
        require(sizes[2] <= len(units(m)), f"potencia M={m}: elevacao quadratica colapsa ou preserva", failures)
        summary[f"power_{m}"] = sizes
    return summary


def validate_product_portals(failures: list[str]) -> dict[str, object]:
    summary: dict[str, object] = {}
    for m, target in [(30, 1), (210, 1)]:
        u = units(m)
        pairs = [(a, b) for i, a in enumerate(u) for b in u[i:] if (a * b) % m == target]
        require(len(pairs) > 0, f"produto M={m}: existem portais para target={target}", failures)
        require(all((a * b) % m == target for a, b in pairs), f"produto M={m}: portais validos", failures)
        summary[f"product_{m}_{target}"] = {
            "unordered_pairs": len(pairs),
            "first_pairs": pairs[:12],
        }
    return summary


def main() -> int:
    failures: list[str] = []
    summary: dict[str, object] = {}

    summary.update(validate_fixed_wheels(failures))
    summary.update(validate_primorial_lifts(failures))
    summary.update(validate_quadratic_domains(failures))
    summary.update(validate_power_domains(failures))
    summary.update(validate_product_portals(failures))

    print("\n== RESUMO NUMERICO ==")
    for key, value in summary.items():
        print(f"{key}: {value}")

    print("\n== RESULTADO ==")
    if failures:
        print(f"{len(failures)} falha(s) encontrada(s).")
        return 1
    print("Taxonomia inicial de dominios validada sem falhas.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
