#!/usr/bin/env python3
"""Artefato invalidado: enumera colisoes do kernel v1 mal normalizado."""

from __future__ import annotations

from itertools import permutations, product

from validacao_3f2_especial_sublema_U import (
    T_MAIN,
    hypergeom_3f2_numerator,
    quartic_exponents,
)
from validacao_orbitas_3f2 import orbit, x_set


K = 4
PRIMES = [13, 17, 29, 37]


def degenerate_reasons(t: tuple[int, int, int, int, int]) -> list[str]:
    top = t[:3]
    bottom = t[3:]
    reasons = [f"top_trivial[{i}]" for i, value in enumerate(top) if value == 0]
    for j, lower in enumerate(bottom):
        for i, upper in enumerate(top):
            if lower == upper:
                reasons.append(f"lower[{j}]=top[{i}]")
    return reasons


def has_dixon_pattern(t: tuple[int, int, int, int, int]) -> bool:
    for a, b, c in permutations(t[:3]):
        if sorted(t[3:]) == sorted(((c - a) % K, (c - b) % K)):
            return True
    return False


def has_watson_pattern(t: tuple[int, int, int, int, int]) -> bool:
    """Greene 4.38(i): (A^2 C,B,C;AC,B^2)."""
    target_top = sorted(t[:3])
    target_bottom = sorted(t[3:])
    for a, b, c in product(range(K), repeat=3):
        if target_top == sorted(((2 * a + c) % K, b, c)) and target_bottom == sorted(
            ((a + c) % K, (2 * b) % K)
        ):
            return True
    return False


def has_whipple_pattern(t: tuple[int, int, int, int, int]) -> bool:
    """Greene 4.38(ii): (A,B,bar(B);A^2 bar(C),C)."""
    target_top = sorted(t[:3])
    target_bottom = sorted(t[3:])
    for a, b, c in product(range(K), repeat=3):
        if target_top == sorted((a, b, (-b) % K)) and target_bottom == sorted(
            ((2 * a - c) % K, c)
        ):
            return True
    return False


def run() -> int:
    print("[AVISO_RESULTADO_INVALIDADO]")
    print("Este script herda C*bar(E) no lugar de bar(C)*E em (3.6).")
    print("Nao interpretar as colisoes como valores 3F2 de Greene.")
    print()
    tables = {p: quartic_exponents(p) for p in PRIMES}
    target = tuple(hypergeom_3f2_numerator(p, tables[p], T_MAIN) for p in PRIMES)
    matches: list[tuple[int, int, int, int, int]] = []
    for candidate in product(range(K), repeat=5):
        signature = tuple(
            hypergeom_3f2_numerator(p, tables[p], candidate) for p in PRIMES
        )
        if signature == target:
            matches.append(candidate)

    universe = x_set(K)
    main_orbit = orbit(T_MAIN, universe, K)
    print("[VALIDACAO_COLISOES_3F2_U_FRONTEIRA]")
    print("hipotese: as nove colisoes separam uma orbita principal de uma fronteira degenerada")
    print("arquivo_teorico: teorias/auditoria_beta_fronteira_degenerada_3f2_U_v1.md")
    print("arquivo_teste: validacoes/validacao_colisoes_3f2_U_fronteira.py")
    print(f"entrada: todos os {K**5} quintuplos em p={PRIMES}")
    print(f"assinatura_alvo: {target}")
    print(f"colisoes: {len(matches)}")
    in_x4 = 0
    in_main_orbit = 0
    degenerate = 0
    for t in sorted(matches):
        reasons = degenerate_reasons(t)
        x4 = t in universe
        main = t in main_orbit
        in_x4 += int(x4)
        in_main_orbit += int(main)
        degenerate += int(bool(reasons))
        print(
            f"tuple={t} X4={x4} orbita_principal={main} "
            f"degenerada={bool(reasons)} razoes={reasons} "
            f"Dixon={has_dixon_pattern(t)} Watson={has_watson_pattern(t)} "
            f"Whipple={has_whipple_pattern(t)}"
        )

    passed = len(matches) == 9 and T_MAIN in matches and degenerate > 0
    print("[RESUMO]")
    print(f"em_X4: {in_x4}")
    print(f"na_orbita_principal: {in_main_orbit}")
    print(f"degeneradas: {degenerate}")
    print(f"status: {'PASSOU' if passed else 'FALHOU'}")
    print("nivel_rigor: R2-beta")
    print("limite: igualdade em quatro primos identifica candidatos, mas nao prova transformacoes")
    return 1


if __name__ == "__main__":
    raise SystemExit(run())
