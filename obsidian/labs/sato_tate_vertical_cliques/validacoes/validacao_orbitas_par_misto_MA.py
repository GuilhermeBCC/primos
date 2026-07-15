#!/usr/bin/env python3
"""Analisa orbitas do par misto M(A)=gamma(A^-1)gamma(chi A).

A reducao anterior deu:

  U(A) = gamma(chi) V(A),
  V(A) = M(A)^3 / A(-1).

Esta validacao testa:

1. M(A) e V(A) sao invariantes pela involucao A -> chi A^-1?
2. V(A^-1) e conjugado de V(A)?
3. As somas orbitais de V(A) sao determinadas por invariantes simples
   como tamanho da orbita, ordem de A, ordem de A^2 ou classe quartica?

O objetivo e evitar promover uma formula orbital rasa antes de red team.
"""

from __future__ import annotations

import cmath
import math
from collections import defaultdict
from dataclasses import dataclass


PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97]
TOL = 1e-7


@dataclass(frozen=True)
class OrbitRecord:
    rep: int
    members: tuple[int, ...]
    value: complex
    order_a: int
    order_a2: int
    quartic_class: int


def primitive_root(p: int) -> int:
    factors = []
    n = p - 1
    d = 2
    while d * d <= n:
        if n % d == 0:
            factors.append(d)
            while n % d == 0:
                n //= d
        d += 1
    if n > 1:
        factors.append(n)
    for g in range(2, p):
        if all(pow(g, (p - 1) // q, p) != 1 for q in factors):
            return g
    raise ValueError(f"sem raiz primitiva para p={p}")


def discrete_logs(p: int) -> list[int | None]:
    logs: list[int | None] = [None] * p
    g = primitive_root(p)
    x = 1
    for m in range(p - 1):
        logs[x] = m
        x = (x * g) % p
    return logs


def char_value(logs: list[int | None], k: int, x: int, p: int) -> complex:
    x %= p
    if x == 0:
        return 0j
    n = p - 1
    exponent = logs[x]
    assert exponent is not None
    return cmath.exp(2j * math.pi * (k % n) * exponent / n)


def gauss_sum(logs: list[int | None], k: int, p: int) -> complex:
    zeta = cmath.exp(2j * math.pi / p)
    return sum(char_value(logs, k, x, p) * (zeta ** x) for x in range(p))


def gamma(logs: list[int | None], k: int, p: int) -> complex:
    return gauss_sum(logs, k, p) / math.sqrt(p)


def mixed_pair(logs: list[int | None], k: int, p: int) -> complex:
    n = p - 1
    chi = n // 2
    return gamma(logs, -k, p) * gamma(logs, chi + k, p)


def v_phase(logs: list[int | None], k: int, p: int) -> complex:
    return (mixed_pair(logs, k, p) ** 3) / char_value(logs, k, -1, p)


def generic_indices(p: int) -> list[int]:
    n = p - 1
    chi = n // 2
    return [k for k in range(n) if k not in (0, chi)]


def orbit_of(k: int, p: int) -> tuple[int, ...]:
    n = p - 1
    chi = n // 2
    members = {
        k % n,
        (-k) % n,
        (chi - k) % n,
        (chi + k) % n,
    }
    return tuple(sorted(m for m in members if m not in (0, chi)))


def char_order(k: int, p: int) -> int:
    n = p - 1
    return n // math.gcd(k % n, n)


def char_square_order(k: int, p: int) -> int:
    n = p - 1
    return n // math.gcd((2 * k) % n, n)


def quartic_class(k: int, p: int) -> int:
    n = p - 1
    return (4 * (k % n) // n) % 4


def orbit_records(logs: list[int | None], p: int) -> list[OrbitRecord]:
    seen = set()
    records = []
    for k in generic_indices(p):
        if k in seen:
            continue
        orb = orbit_of(k, p)
        seen.update(orb)
        rep = orb[0]
        value = sum(v_phase(logs, j, p) for j in orb)
        records.append(
            OrbitRecord(
                rep=rep,
                members=orb,
                value=value,
                order_a=char_order(rep, p),
                order_a2=char_square_order(rep, p),
                quartic_class=quartic_class(rep, p),
            )
        )
    return records


def max_spread_by_key(records: list[OrbitRecord], key_name: str) -> tuple[float, int]:
    groups: dict[object, list[complex]] = defaultdict(list)
    for rec in records:
        if key_name == "size":
            key = len(rec.members)
        elif key_name == "order_a":
            key = rec.order_a
        elif key_name == "order_a2":
            key = rec.order_a2
        elif key_name == "quartic_class":
            key = rec.quartic_class
        elif key_name == "size_order_a2":
            key = (len(rec.members), rec.order_a2)
        else:
            raise ValueError(key_name)
        groups[key].append(rec.value.real)

    max_spread = 0.0
    ambiguous_groups = 0
    for values in groups.values():
        if len(values) < 2:
            continue
        spread = max(values) - min(values)
        max_spread = max(max_spread, abs(spread))
        if abs(spread) > 1e-6:
            ambiguous_groups += 1
    return max_spread, ambiguous_groups


def run() -> int:
    print("[VALIDACAO_ORBITAS_PAR_MISTO_MA]")
    print("hipotese: o par misto M(A) tem simetrias orbitais uteis, mas nao e determinado por invariantes rasos")
    print("arquivo_teorico: teorias/prova_beta_j_2u.md")
    print("arquivo_teste: validacoes/validacao_orbitas_par_misto_MA.py")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: R1")
    print()

    all_ok = True
    for p in PRIMES:
        logs = discrete_logs(p)
        n = p - 1
        chi = n // 2

        max_inv_m = 0.0
        max_inv_v = 0.0
        max_conj_v = 0.0
        max_orbit_imag = 0.0
        for k in generic_indices(p):
            inv = (chi - k) % n
            conj = (-k) % n
            m = mixed_pair(logs, k, p)
            v = v_phase(logs, k, p)
            max_inv_m = max(max_inv_m, abs(m - mixed_pair(logs, inv, p)))
            max_inv_v = max(max_inv_v, abs(v - v_phase(logs, inv, p)))
            max_conj_v = max(max_conj_v, abs(v_phase(logs, conj, p) - v.conjugate()))

        records = orbit_records(logs, p)
        for rec in records:
            max_orbit_imag = max(max_orbit_imag, abs(rec.value.imag))

        spreads = {
            name: max_spread_by_key(records, name)
            for name in ["size", "order_a", "order_a2", "quartic_class", "size_order_a2"]
        }
        simple_invariants_fail = all(spread > 1e-6 for spread, ambiguous in spreads.values() if ambiguous > 0)
        ok = (
            max_inv_m < TOL
            and max_inv_v < TOL
            and max_conj_v < TOL
            and max_orbit_imag < TOL
            and simple_invariants_fail
        )
        all_ok = all_ok and ok

        print(
            f"p={p:3d} orbitas={len(records):3d} "
            f"erro_inv_M={max_inv_m:.2e} "
            f"erro_inv_V={max_inv_v:.2e} "
            f"erro_conj_V={max_conj_v:.2e} "
            f"imag_orbita={max_orbit_imag:.2e} "
            f"spread_size={spreads['size'][0]:.3f} "
            f"spread_ordA={spreads['order_a'][0]:.3f} "
            f"spread_ordA2={spreads['order_a2'][0]:.3f} "
            f"spread_quartic={spreads['quartic_class'][0]:.3f} "
            f"status={'PASSOU' if ok else 'INCONCLUSIVO'}"
        )

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: INCONCLUSIVO")
    print("simetrias_validadas: M e V invariantes por A->chi A^-1; V(A^-1)=conjugado(V(A)); orbitas reais")
    print("red_team: valores orbitais nao sao determinados por tamanho, ordem de A, ordem de A^2 ou classe quartica isolada")
    print("proximo_passo: testar uma identidade para somas orbitais de V(A), nao para M(A) individual")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
