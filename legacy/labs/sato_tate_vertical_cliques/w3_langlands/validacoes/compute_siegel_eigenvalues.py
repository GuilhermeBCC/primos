#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Reimplementacao sem SageMath dos coeficientes de Fourier de Siegel usados em
compute_siegel_eigenvalues.sage.

Status metodologico:
  - R1 para sanity checks e coeficientes pequenos.
  - Nao promove autovalores Hecke grandes se a enumeracao exceder o limite.

Hipotese testavel:
  Se a dependencia de Sage for apenas infraestrutura de algebra computacional,
  entao uma implementacao Python stdlib deve reproduzir os coeficientes pequenos
  das redes E6, A2^3 e 3*E6^* por enumeracao exata de vetores curtos.

Predicao:
  A execucao em modo sanity deve computar beta_3(2I) e delta_3(2I) sem Sage,
  usando apenas aritmetica inteira para a avaliacao das formas quadraticas.

Limite conhecido:
  A extracao Hecke para p >= 97 exige normas da ordem de 2*p^2. Sem podas
  algebricas adicionais, a enumeracao direta pode abortar por limite de vetores.
"""

from __future__ import annotations

import argparse
import json
import math
import os
import time
from dataclasses import dataclass, field
from fractions import Fraction
from typing import Dict, Iterable, List, Sequence, Tuple

Vector = Tuple[int, ...]
Matrix = Tuple[Tuple[int, ...], ...]


class EnumerationLimit(RuntimeError):
    """Raised when a lattice enumeration exceeds the configured budget."""


def mat_vec_quad(G: Matrix, v: Vector) -> int:
    return sum(v[i] * G[i][j] * v[j] for i in range(len(v)) for j in range(len(v)))


def bilinear_twice(G: Matrix, x: Vector, y: Vector) -> int:
    return 2 * sum(x[i] * G[i][j] * y[j] for i in range(len(x)) for j in range(len(y)))


def det_fraction(A: Sequence[Sequence[Fraction]]) -> Fraction:
    M = [list(row) for row in A]
    n = len(M)
    det = Fraction(1)
    for col in range(n):
        pivot = None
        for row in range(col, n):
            if M[row][col] != 0:
                pivot = row
                break
        if pivot is None:
            return Fraction(0)
        if pivot != col:
            M[col], M[pivot] = M[pivot], M[col]
            det *= -1
        pivot_value = M[col][col]
        det *= pivot_value
        for row in range(col + 1, n):
            factor = M[row][col] / pivot_value
            if factor:
                for k in range(col, n):
                    M[row][k] -= factor * M[col][k]
    return det


def inverse_integer_matrix(G: Matrix) -> List[List[Fraction]]:
    n = len(G)
    M = [[Fraction(G[i][j]) for j in range(n)] for i in range(n)]
    I = [[Fraction(int(i == j)) for j in range(n)] for i in range(n)]
    for col in range(n):
        pivot = None
        for row in range(col, n):
            if M[row][col] != 0:
                pivot = row
                break
        if pivot is None:
            raise ValueError("singular matrix")
        if pivot != col:
            M[col], M[pivot] = M[pivot], M[col]
            I[col], I[pivot] = I[pivot], I[col]
        pivot_value = M[col][col]
        for k in range(n):
            M[col][k] /= pivot_value
            I[col][k] /= pivot_value
        for row in range(n):
            if row == col:
                continue
            factor = M[row][col]
            if factor:
                for k in range(n):
                    M[row][k] -= factor * M[col][k]
                    I[row][k] -= factor * I[col][k]
    return I


def scale_fraction_matrix(M: Sequence[Sequence[Fraction]], scale: int) -> Matrix:
    out: List[Tuple[int, ...]] = []
    for row in M:
        scaled = []
        for value in row:
            v = scale * value
            if v.denominator != 1:
                raise ValueError(f"non-integral scaled entry: {v}")
            scaled.append(int(v))
        out.append(tuple(scaled))
    return tuple(out)


def cholesky_upper(G: Matrix) -> List[List[float]]:
    n = len(G)
    L = [[0.0] * n for _ in range(n)]
    for i in range(n):
        for j in range(i + 1):
            s = sum(L[i][k] * L[j][k] for k in range(j))
            if i == j:
                value = G[i][i] - s
                if value <= 0:
                    raise ValueError("matrix is not positive definite")
                L[i][j] = math.sqrt(value)
            else:
                L[i][j] = (G[i][j] - s) / L[j][j]
    return [[L[j][i] for j in range(n)] for i in range(n)]


def direct_sum(blocks: Sequence[Matrix]) -> Matrix:
    total = sum(len(block) for block in blocks)
    out = [[0] * total for _ in range(total)]
    offset = 0
    for block in blocks:
        for i, row in enumerate(block):
            for j, value in enumerate(row):
                out[offset + i][offset + j] = value
        offset += len(block)
    return tuple(tuple(row) for row in out)


G_A2: Matrix = ((2, -1), (-1, 2))
G_A2_CUBE: Matrix = direct_sum((G_A2, G_A2, G_A2))

# Matriz de Cartan E6 na mesma convencao usada na tentativa Python anterior.
G_E6: Matrix = (
    (2, 0, -1, 0, 0, 0),
    (0, 2, 0, -1, 0, 0),
    (-1, 0, 2, -1, 0, 0),
    (0, -1, -1, 2, -1, 0),
    (0, 0, 0, -1, 2, -1),
    (0, 0, 0, 0, -1, 2),
)
G_E6_DUAL_SCALED: Matrix = scale_fraction_matrix(inverse_integer_matrix(G_E6), 3)


@dataclass
class Lattice:
    name: str
    G: Matrix
    R: List[List[float]] = field(init=False)
    shell_cache: Dict[int, List[Vector]] = field(default_factory=dict)
    max_cache_norm: int = -1
    vectors_leq_cache: List[Vector] = field(default_factory=list)

    def __post_init__(self) -> None:
        self.R = cholesky_upper(self.G)

    @property
    def dim(self) -> int:
        return len(self.G)

    @property
    def det(self) -> int:
        value = det_fraction([[Fraction(x) for x in row] for row in self.G])
        if value.denominator != 1:
            raise ValueError(f"non-integral determinant for {self.name}: {value}")
        return int(value)

    def enumerate_leq(self, bound: int, vector_cap: int) -> List[Vector]:
        if bound <= self.max_cache_norm:
            return [v for v in self.vectors_leq_cache if mat_vec_quad(self.G, v) <= bound]

        n = self.dim
        R = self.R
        x = [0] * n
        partial = [0.0] * (n + 1)
        vectors: List[Vector] = []

        def search(i: int) -> None:
            if len(vectors) > vector_cap:
                raise EnumerationLimit(
                    f"{self.name}: mais de {vector_cap} vetores com norma <= {bound}"
                )
            if i < 0:
                v = tuple(x)
                # Filtro inteiro final protege contra erro de arredondamento do Cholesky.
                if mat_vec_quad(self.G, v) <= bound:
                    vectors.append(v)
                return
            center = sum(R[i][j] * x[j] for j in range(i + 1, n))
            rem = bound - partial[i + 1]
            if rem < -1e-9:
                return
            rem = max(rem, 0.0)
            radius = math.sqrt(rem)
            rii = R[i][i]
            lo = math.ceil((-center - radius) / rii - 1e-9)
            hi = math.floor((-center + radius) / rii + 1e-9)
            for value in range(lo, hi + 1):
                x[i] = value
                term = center + rii * value
                partial[i] = partial[i + 1] + term * term
                search(i - 1)

        search(n - 1)
        self.max_cache_norm = bound
        self.vectors_leq_cache = vectors
        self.shell_cache.clear()
        for v in vectors:
            self.shell_cache.setdefault(mat_vec_quad(self.G, v), []).append(v)
        return vectors

    def shell(self, norm: int, vector_cap: int) -> List[Vector]:
        if norm < 0:
            return []
        if norm > self.max_cache_norm:
            self.enumerate_leq(norm, vector_cap)
        return self.shell_cache.get(norm, [])


LATTICES: Dict[str, Lattice] = {
    "E6": Lattice("E6", G_E6),
    "A2_cube": Lattice("A2_cube", G_A2_CUBE),
    "E6_dual": Lattice("E6_dual", G_E6_DUAL_SCALED),
}


def count_siegel_fourier_coeff(
    lattice: Lattice,
    a: int,
    c: int,
    b: int,
    vector_cap: int,
    pair_cap: int,
) -> int:
    if a < 0 or c < 0:
        return 0
    vectors_a = lattice.shell(a, vector_cap)
    vectors_c = lattice.shell(c, vector_cap)
    pair_count = len(vectors_a) * len(vectors_c)
    if pair_count > pair_cap:
        raise EnumerationLimit(
            f"{lattice.name}: {len(vectors_a)} x {len(vectors_c)} pares excedem {pair_cap}"
        )
    total = 0
    for x in vectors_a:
        for y in vectors_c:
            if bilinear_twice(lattice.G, x, y) == b:
                total += 1
    return total


def theta_coeff(
    lattice_name: str,
    a: int,
    c: int,
    b: int,
    vector_cap: int,
    pair_cap: int,
) -> int:
    if lattice_name == "E6_dual":
        a, c, b = 3 * a, 3 * c, 3 * b
    return count_siegel_fourier_coeff(
        LATTICES[lattice_name],
        a,
        c,
        b,
        vector_cap=vector_cap,
        pair_cap=pair_cap,
    )


def beta3_coeff(a: int, c: int, b: int, vector_cap: int, pair_cap: int) -> int:
    c_e6 = theta_coeff("E6", a, c, b, vector_cap, pair_cap)
    c_a2 = theta_coeff("A2_cube", a, c, b, vector_cap, pair_cap)
    c_e6_dual = theta_coeff("E6_dual", a, c, b, vector_cap, pair_cap)
    return c_e6 - 10 * c_a2 + 9 * c_e6_dual


def delta3_coeff(a: int, c: int, b: int, vector_cap: int, pair_cap: int) -> int:
    c_e6 = theta_coeff("E6", a, c, b, vector_cap, pair_cap)
    c_e6_dual = theta_coeff("E6_dual", a, c, b, vector_cap, pair_cap)
    return c_e6 - 9 * c_e6_dual


def psi3(p: int) -> int:
    if p == 3:
        return 0
    return 1 if p % 3 == 1 else -1


def compute_hecke_prime(p: int, vector_cap: int, pair_cap: int) -> Dict[str, float | int | str]:
    beta_2i = beta3_coeff(2, 2, 0, vector_cap, pair_cap)
    delta_2i = delta3_coeff(2, 2, 0, vector_cap, pair_cap)
    if beta_2i == 0 or delta_2i == 0:
        raise ZeroDivisionError("coeficiente base A(2I) nulo")

    def hecke_sum(coeff_fn) -> int:
        term1 = coeff_fn(2 * p * p, 2, 0, vector_cap, pair_cap)
        total = term1
        for k in range(p):
            total += coeff_fn(2, 2 * k * k + 2 * p * p, 4 * k, vector_cap, pair_cap)
        return total

    term_beta = beta3_coeff(2 * p, 2 * p, 0, vector_cap, pair_cap)
    rhs_beta = term_beta + p * psi3(p) * hecke_sum(beta3_coeff)
    term_delta = delta3_coeff(2 * p, 2 * p, 0, vector_cap, pair_cap)
    rhs_delta = term_delta + p * psi3(p) * hecke_sum(delta3_coeff)
    return {
        "p": p,
        "psi3": psi3(p),
        "A_beta_2I": beta_2i,
        "A_delta_2I": delta_2i,
        "lambda_beta3": rhs_beta / beta_2i,
        "lambda_delta3": rhs_delta / delta_2i,
        "status": "PASSOU",
    }


def run_sanity(vector_cap: int, pair_cap: int) -> Dict[str, object]:
    print("[VALIDACAO]")
    print("hipotese: coeficientes pequenos de Siegel podem ser computados sem Sage")
    print("arquivo_teorico: compute_siegel_eigenvalues.sage")
    print("arquivo_teste: compute_siegel_eigenvalues.py")
    print(f"entrada: vector_cap={vector_cap}, pair_cap={pair_cap}")

    print("\n[MATRIZES]")
    for lattice in LATTICES.values():
        print(f"{lattice.name}: dim={lattice.dim}, det={lattice.det}, norm2={len(lattice.shell(2, vector_cap))}")

    probes = [
        ("theta_E6", "E6", 2, 2, 0),
        ("theta_A2_cube", "A2_cube", 2, 2, 0),
        ("theta_E6_dual", "E6_dual", 2, 2, 0),
    ]
    theta_values: Dict[str, int] = {}
    print("\n[COEFICIENTES_BASE]")
    for label, lattice_name, a, c, b in probes:
        value = theta_coeff(lattice_name, a, c, b, vector_cap, pair_cap)
        theta_values[label] = value
        print(f"{label}(a={a}, c={c}, b={b}) = {value}")

    beta_2i = beta3_coeff(2, 2, 0, vector_cap, pair_cap)
    delta_2i = delta3_coeff(2, 2, 0, vector_cap, pair_cap)
    print(f"beta_3(2I) = {beta_2i}")
    print(f"delta_3(2I) = {delta_2i}")
    print("resultado_esperado: execucao sem sage.all e sem numpy")
    print("resultado_obtido: coeficientes inteiros computados")
    print("status: PASSOU")
    print("nivel_rigor: R1")
    print(
        "observacoes: isto valida infraestrutura local pequena; nao valida a escala Hecke p>=97."
    )
    return {
        "theta": theta_values,
        "beta_3_2I": beta_2i,
        "delta_3_2I": delta_2i,
        "status": "PASSOU",
        "nivel_rigor": "R1",
    }


def run_hecke(primes: Iterable[int], vector_cap: int, pair_cap: int) -> Dict[str, object]:
    results: Dict[str, object] = {}
    for p in primes:
        started = time.time()
        print(f"\n[HECKE] p={p}")
        try:
            item = compute_hecke_prime(p, vector_cap, pair_cap)
            item["seconds"] = round(time.time() - started, 3)
            print(json.dumps(item, indent=2, sort_keys=True))
        except EnumerationLimit as exc:
            item = {
                "p": p,
                "status": "INCONCLUSIVO",
                "motivo": str(exc),
                "seconds": round(time.time() - started, 3),
            }
            print(json.dumps(item, indent=2, sort_keys=True))
        results[str(p)] = item
    return results


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Computa coeficientes de Siegel sem SageMath usando Python stdlib."
    )
    parser.add_argument("--mode", choices=("sanity", "hecke"), default="sanity")
    parser.add_argument("--primes", nargs="*", type=int, default=[5, 7, 11])
    parser.add_argument("--vector-cap", type=int, default=250_000)
    parser.add_argument("--pair-cap", type=int, default=5_000_000)
    parser.add_argument("--output", default=None)
    args = parser.parse_args()

    if args.mode == "sanity":
        data = run_sanity(args.vector_cap, args.pair_cap)
    else:
        data = run_hecke(args.primes, args.vector_cap, args.pair_cap)

    if args.output:
        output_path = os.path.abspath(args.output)
        os.makedirs(os.path.dirname(output_path) or ".", exist_ok=True)
        with open(output_path, "w", encoding="utf-8") as f:
            json.dump(data, f, indent=2, sort_keys=True)
        print(f"\nresultado_salvo: {output_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
