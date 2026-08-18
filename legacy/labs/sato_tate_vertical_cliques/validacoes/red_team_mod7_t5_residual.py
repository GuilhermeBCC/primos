#!/usr/bin/env python3
"""Red team mod 7 usando residuo de T5/p.

Metrica:
    y = T5(p)/p
    residuo = y - OLS(1, 1/p, u/p)

Controles:
- shuffle com 20 seeds;
- congruencias alternativas mod 8, 20, 28, 56;
- tres faixas de p;
- posicao dos primos suspeitos.
"""

from __future__ import annotations

from dataclasses import dataclass
from math import isqrt
import random


LIMIT = 1500
SUSPECTS = {701, 1093, 1289, 1373}
SHUFFLE_SEEDS = 20


@dataclass
class Row:
    p: int
    u: int
    t5: int
    y: float
    residual: float = 0.0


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


def primes_1mod4(limit: int) -> list[int]:
    return [p for p in range(5, limit + 1) if p % 4 == 1 and is_prime(p)]


def legendre_table(p: int) -> list[int]:
    table = [0] * p
    for x in range(1, p):
        table[(x * x) % p] = 1
    for x in range(1, p):
        if table[x] == 0:
            table[x] = -1
    return table


def representation_odd_even(p: int) -> tuple[int, int]:
    for x in range(isqrt(p) + 1):
        y2 = p - x * x
        y = isqrt(y2)
        if y * y != y2:
            continue
        if x % 2 == 1 and y % 2 == 0:
            return x, y
        if y % 2 == 1 and x % 2 == 0:
            return y, x
    raise ValueError(p)


def t5_value(p: int) -> tuple[int, int]:
    chi = legendre_table(p)
    total = 0
    for v in range(p):
        if v in (0, 1):
            continue
        av = 0
        for x in range(p):
            av -= chi[(x * (x - 1) * (x - v)) % p]
        total += chi[v] * av * av
    a, b = representation_odd_even(p)
    u = a * a - b * b
    return total + p - 3, u


def solve_linear_system(a: list[list[float]], b: list[float]) -> list[float]:
    n = len(b)
    aug = [row[:] + [b[i]] for i, row in enumerate(a)]
    for col in range(n):
        pivot = max(range(col, n), key=lambda r: abs(aug[r][col]))
        if abs(aug[pivot][col]) < 1e-12:
            raise ValueError("singular matrix")
        aug[col], aug[pivot] = aug[pivot], aug[col]
        div = aug[col][col]
        aug[col] = [v / div for v in aug[col]]
        for r in range(n):
            if r == col:
                continue
            factor = aug[r][col]
            aug[r] = [aug[r][c] - factor * aug[col][c] for c in range(n + 1)]
    return [aug[i][-1] for i in range(n)]


def fit_residuals(rows: list[Row]) -> None:
    # Features: 1, 1/p, u/p.
    xtx = [[0.0] * 3 for _ in range(3)]
    xty = [0.0] * 3
    for row in rows:
        x = [1.0, 1.0 / row.p, row.u / row.p]
        for i in range(3):
            xty[i] += x[i] * row.y
            for j in range(3):
                xtx[i][j] += x[i] * x[j]
    beta = solve_linear_system(xtx, xty)
    for row in rows:
        x = [1.0, 1.0 / row.p, row.u / row.p]
        pred = sum(beta[i] * x[i] for i in range(3))
        row.residual = row.y - pred


def eta_squared(values: list[float], labels: list[int]) -> float:
    grand = sum(values) / len(values)
    total = sum((v - grand) ** 2 for v in values)
    if total == 0:
        return 0.0
    groups: dict[int, list[float]] = {}
    for v, label in zip(values, labels):
        groups.setdefault(label, []).append(v)
    between = 0.0
    for group in groups.values():
        mean = sum(group) / len(group)
        between += len(group) * (mean - grand) ** 2
    return between / total


def group_means(values: list[float], labels: list[int]) -> dict[int, float]:
    groups: dict[int, list[float]] = {}
    for v, label in zip(values, labels):
        groups.setdefault(label, []).append(v)
    return {k: sum(vs) / len(vs) for k, vs in sorted(groups.items())}


def mean_sigma(values: list[float]) -> tuple[float, float]:
    mean = sum(values) / len(values)
    var = sum((v - mean) ** 2 for v in values) / max(1, len(values) - 1)
    return mean, var**0.5


def percentile_rank(values: list[float], x: float) -> float:
    return sum(1 for v in values if v <= x) / len(values)


def run() -> int:
    rows: list[Row] = []
    for p in primes_1mod4(LIMIT):
        t5, u = t5_value(p)
        rows.append(Row(p=p, u=u, t5=t5, y=t5 / p))
    fit_residuals(rows)

    values = [r.residual for r in rows]
    labels7 = [r.p % 7 for r in rows]
    eta7 = eta_squared(values, labels7)

    shuffle_etas = []
    for seed in range(SHUFFLE_SEEDS):
        rng = random.Random(seed)
        shuffled = values[:]
        rng.shuffle(shuffled)
        shuffle_etas.append(eta_squared(shuffled, labels7))
    sh_mean, sh_sigma = mean_sigma(shuffle_etas)
    sh_min, sh_max = min(shuffle_etas), max(shuffle_etas)

    alt_mods = [8, 20, 28, 56]
    alt = {m: eta_squared(values, [r.p % m for r in rows]) for m in alt_mods}
    best_alt_mod = max(alt, key=lambda m: alt[m])

    suspect_rows = [r for r in rows if r.p in SUSPECTS]
    abs_values = [abs(v) for v in values]

    ranges = [(5, 500), (501, 1000), (1001, LIMIT)]

    print("[RED_TEAM_MOD7]")
    print("metrica: residuo_T5_mod7 = T5/p residualizado por OLS(1, 1/p, u/p)")
    print(f"limite_primos: {LIMIT}")
    print(f"primos_testados: {len(rows)}")
    print(f"seeds_shuffle: {SHUFFLE_SEEDS}")
    print("nivel_rigor: R1")
    print()
    print("[EFEITO_MOD7]")
    print(f"eta2_mod7: {eta7:.8f}")
    print(f"shuffle_eta2_media: {sh_mean:.8f}")
    print(f"shuffle_eta2_sigma: {sh_sigma:.8f}")
    print(f"shuffle_eta2_range: [{sh_min:.8f}, {sh_max:.8f}]")
    print(f"mod7_acima_shuffle_max: {eta7 > sh_max}")
    print("medias_por_mod7:")
    for label, mean in group_means(values, labels7).items():
        print(f"  mod7_{label}: {mean:.8f}")
    print()
    print("[CONGRUENCIAS_ALTERNATIVAS]")
    for m in alt_mods:
        print(f"eta2_mod{m}: {alt[m]:.8f}")
    print(f"congruencia_alternativa_vencedora: mod{best_alt_mod}")
    print(f"eta2_alternativa_vencedora: {alt[best_alt_mod]:.8f}")
    print()
    print("[FAIXAS]")
    for lo, hi in ranges:
        sub = [r for r in rows if lo <= r.p <= hi]
        if not sub:
            continue
        sub_values = [r.residual for r in sub]
        sub_labels = [r.p % 7 for r in sub]
        print(f"faixa_{lo}_{hi}: n={len(sub)} eta2_mod7={eta_squared(sub_values, sub_labels):.8f}")
    print()
    print("[PRIMOS_SUSPEITOS]")
    for p in sorted(SUSPECTS):
        match = [r for r in suspect_rows if r.p == p]
        if not match:
            print(f"p={p}: fora_do_limite")
            continue
        r = match[0]
        rank = percentile_rank(abs_values, abs(r.residual))
        print(f"p={p}: mod7={p % 7} T5={r.t5} u={r.u} residual={r.residual:.8f} abs_percentile={rank:.4f}")

    # Conservative red-team decision.
    if eta7 <= sh_max:
        status = "FALHOU"
        reason = "efeito_mod7_nao_superou_shuffle"
    elif alt[best_alt_mod] >= eta7:
        status = "INCONCLUSIVO"
        reason = "congruencia_alternativa_compete_com_mod7"
    else:
        status = "INCONCLUSIVO"
        reason = "sinal_exploratorio_precisa_escala_maior"
    print()
    print("[RESUMO]")
    print(f"status: {status}")
    print(f"motivo: {reason}")
    print("limite: testa apenas camada T5; nao testa c6/W3")
    return 0


if __name__ == "__main__":
    raise SystemExit(run())
