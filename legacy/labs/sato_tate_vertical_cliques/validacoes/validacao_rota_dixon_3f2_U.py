#!/usr/bin/env python3
"""Audita se a orbita quartica de U contem um caso de Greene 4.37."""

from __future__ import annotations

from itertools import permutations

from validacao_orbitas_3f2 import orbit, x_set


K = 4
T_MAIN = (2, 2, 2, 0, 3)
T_DEGENERATE = (0, 3, 0, 2, 1)


def dixon_parameterizations(
    t: tuple[int, int, int, int, int],
) -> set[tuple[int, int, int, int, int]]:
    """Retorna ordenacoes (A,B,C;C-A,C-B) compativeis com t."""
    top = t[:3]
    bottom = t[3:]
    matches: set[tuple[int, int, int, int, int]] = set()
    for a, b, c in permutations(top):
        expected = ((c - a) % K, (c - b) % K)
        for d, e in permutations(bottom):
            if (d, e) == expected:
                matches.add((a, b, c, d, e))
    return matches


def run() -> int:
    universe = x_set(K)
    main_orbit = orbit(T_MAIN, universe, K)
    matches: list[tuple[tuple[int, int, int, int, int], tuple[int, int, int, int, int]]] = []
    for representative in sorted(main_orbit):
        for parametrization in sorted(dixon_parameterizations(representative)):
            matches.append((representative, parametrization))

    main_direct = dixon_parameterizations(T_MAIN)
    degenerate_direct = dixon_parameterizations(T_DEGENERATE)
    expected_no_match = len(matches) == 0
    domain_ok = T_MAIN in universe and T_DEGENERATE not in universe
    passed = expected_no_match and domain_ok and len(main_orbit) == 30

    print("[VALIDACAO_ROTA_DIXON_3F2_U]")
    print("hipotese: a orbita T1..T8 de U contem um representante de Greene 4.37")
    print("arquivo_teorico: teorias/auditoria_beta_rota_dixon_greene_v1.md")
    print("arquivo_teste: validacoes/validacao_rota_dixon_3f2_U.py")
    print("entrada: expoentes quarticos modulo 4")
    print("resultado_esperado_da_hipotese: pelo menos 1 parametrizacao Dixon")
    print(f"orbita_tamanho: {len(main_orbit)}")
    print(f"principal_em_X4: {T_MAIN in universe}")
    print(f"degenerado_em_X4: {T_DEGENERATE in universe}")
    print(f"principal_dixon_direto: {sorted(main_direct)}")
    print(f"degenerado_dixon_direto: {sorted(degenerate_direct)}")
    print(f"parametrizacoes_dixon_na_orbita: {len(matches)}")
    for representative, parametrization in matches:
        print(f"match: representante={representative} parametrizacao={parametrization}")
    print("resultado_obtido: nenhum representante Dixon" if not matches else "resultado_obtido: representante Dixon encontrado")
    print(f"status: {'PASSOU' if passed else 'FALHOU'}")
    print("nivel_rigor: R2-beta")
    print(
        "observacoes: PASSOU significa que a auditoria exaustiva sustentou a refutacao "
        "da rota direta por Greene 4.37 dentro da orbita T1..T8."
    )
    return 0 if passed else 1


if __name__ == "__main__":
    raise SystemExit(run())
