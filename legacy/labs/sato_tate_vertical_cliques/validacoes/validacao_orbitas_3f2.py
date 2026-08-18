#!/usr/bin/env python3
"""Valida orbitas 3F2 de McCarthy-Springfield para X_k.

Compara |X_k| e numero de orbitas para k=2..8 contra a tabela do
artigo "Orbits of finite field hypergeometric functions and complete
subgraphs of generalized Paley graphs".
"""

from __future__ import annotations

from collections import deque


EXPECTED = {
    2: (1, 1),
    3: (12, 1),
    4: (93, 6),
    5: (424, 12),
    6: (1425, 33),
    7: (3876, 63),
    8: (9037, 131),
}


Tuple5 = tuple[int, int, int, int, int]


def mod_tuple(values: tuple[int, ...], k: int) -> Tuple5:
    return tuple(v % k for v in values)  # type: ignore[return-value]


def x_set(k: int) -> set[Tuple5]:
    out: set[Tuple5] = set()
    for t1 in range(1, k):
        for t2 in range(1, k):
            for t3 in range(1, k):
                for t4 in range(k):
                    for t5 in range(k):
                        if t4 in (t1, t2, t3) or t5 in (t1, t2, t3):
                            continue
                        if (t1 + t2 + t3 - t4 - t5) % k != 0:
                            out.add((t1, t2, t3, t4, t5))
    return out


def t1(t: Tuple5, k: int) -> Tuple5:
    a, b, c, d, e = t
    return mod_tuple((b - d, a - d, c - d, -d, e - d), k)


def t2(t: Tuple5, k: int) -> Tuple5:
    a, b, c, d, e = t
    return mod_tuple((a, a - d, a - e, a - b, a - c), k)


def t8(t: Tuple5, k: int) -> Tuple5:
    a, b, c, d, e = t
    return mod_tuple((a, c, b, e, d), k)


def t3(t: Tuple5, k: int) -> Tuple5:
    a, b, c, d, e = t
    return mod_tuple((b - d, b, b - e, b - a, b - c), k)


def t4(t: Tuple5, k: int) -> Tuple5:
    a, b, c, d, e = t
    return mod_tuple((a, b, e - c, a + b - d, e), k)


def t5(t: Tuple5, k: int) -> Tuple5:
    a, b, c, d, e = t
    return mod_tuple((a, d - b, c, d, a + c - e), k)


def t6(t: Tuple5, k: int) -> Tuple5:
    a, b, c, d, e = t
    return mod_tuple((d - a, b, c, d, b + c - e), k)


def t7(t: Tuple5, k: int) -> Tuple5:
    a, b, c, d, e = t
    return mod_tuple((d - a, d - b, c, d, d + e - a - b), k)


def orbit(start: Tuple5, universe: set[Tuple5], k: int) -> set[Tuple5]:
    seen = {start}
    q: deque[Tuple5] = deque([start])
    generators = (t1, t2, t3, t4, t5, t6, t7, t8)
    while q:
        cur = q.popleft()
        for gen in generators:
            nxt = gen(cur, k)
            if nxt not in universe:
                raise AssertionError(f"gerador saiu de X_{k}: {cur} -> {nxt}")
            if nxt not in seen:
                seen.add(nxt)
                q.append(nxt)
    return seen


def orbit_partition(k: int) -> list[set[Tuple5]]:
    universe = x_set(k)
    remaining = set(universe)
    parts: list[set[Tuple5]] = []
    while remaining:
        start = next(iter(remaining))
        part = orbit(start, universe, k)
        parts.append(part)
        remaining -= part
    return parts


def run() -> int:
    print("[VALIDACAO_ORBITAS_3F2]")
    print("hipotese: orbitas calculadas reproduzem tabela de McCarthy-Springfield 2024 para k=2..8")
    print("arquivo_teorico: teorias/orbitas_3f2_mapa_v1_beta.md")
    print("arquivo_teste: validacoes/validacao_orbitas_3f2.py")
    print("nivel_rigor: R1")
    print()

    all_ok = True
    for k, (expected_x, expected_orbits) in EXPECTED.items():
        universe = x_set(k)
        parts = orbit_partition(k)
        sizes = sorted((len(part) for part in parts), reverse=True)
        ok = len(universe) == expected_x and len(parts) == expected_orbits
        all_ok = all_ok and ok
        print(f"[k={k}]")
        print(f"Xk_tamanho_obtido: {len(universe)}")
        print(f"Xk_tamanho_esperado: {expected_x}")
        print(f"orbitas_obtidas: {len(parts)}")
        print(f"orbitas_esperadas: {expected_orbits}")
        print(f"maiores_orbitas: {sizes[:10]}")
        print(f"status: {'PASSOU' if ok else 'FALHOU'}")
        print()

    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print("limite: nao calcula valores 3F2; apenas orbitas de indices")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
