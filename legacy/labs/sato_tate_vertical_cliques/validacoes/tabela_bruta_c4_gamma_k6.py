#!/usr/bin/env python3
"""Gera tabela bruta de c4(Gamma_e) e K6(P_p) por incidencia /60.

Nao calcula W3, nao executa regressao e nao compara com newforms.
"""

from __future__ import annotations

import csv
from pathlib import Path

from auditoria_incidencia_k6_fator_60 import (
    count_c4_gamma,
    count_k6_direct,
    edges,
    k6_factor60,
    paley_adjacency_masks,
)


ROOT = Path(__file__).resolve().parents[1]
CSV_PATH = ROOT / "resultados" / "tabela_bruta_c4_gamma_k6.csv"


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


def primes_1mod4_until(limit: int) -> list[int]:
    return [p for p in range(5, limit + 1) if p % 4 == 1 and is_prime(p)]


def main() -> int:
    primes = primes_1mod4_until(401)
    direct_primes = {p for p in primes if p <= 97}
    uniformity_primes = {p for p in primes if p <= 53}

    print("[VALIDACAO]")
    print("hipotese: tabela bruta c4(Gamma_e) e K6 por /60 e reproduzivel sem W3")
    print("arquivo_teorico: teorias/tabela_bruta_c4_gamma_k6_v1.md")
    print("arquivo_teste: validacoes/tabela_bruta_c4_gamma_k6.py")
    print("saida_csv: resultados/tabela_bruta_c4_gamma_k6.csv")
    print("entrada: primos p==1 mod4 ate 401")
    print("criterio_sucesso: divisibilidade por /60, checks diretos pequenos e uniformidade pequena")
    print("nivel_rigor: R1/R2 computacional")
    print()

    rows = []
    all_ok = True
    direct_checked = 0
    direct_nonzero_checked = 0
    nonzero_rows = 0
    first_nonzero = None
    max_c4 = 0

    for p in primes:
        adj = paley_adjacency_masks(p)
        edge_list = edges(p)
        expected_edges = p * (p - 1) // 4
        c4 = count_c4_gamma(0, 1, p, adj)
        k6 = k6_factor60(p, c4)
        k6_direct = count_k6_direct(p, adj) if p in direct_primes else None
        if k6_direct is not None:
            direct_checked += 1
            if k6_direct > 0:
                direct_nonzero_checked += 1

        uniformity_status = "NAO_EXECUTADO"
        uniformity_min = ""
        uniformity_max = ""
        if p in uniformity_primes:
            vals = [count_c4_gamma(a, b, p, adj) for a, b in edge_list]
            uniformity_min = min(vals)
            uniformity_max = max(vals)
            uniformity_status = "PASSOU" if uniformity_min == uniformity_max == c4 else "FALHOU"

        if c4 > 0 and first_nonzero is None:
            first_nonzero = p
        if c4 > 0:
            nonzero_rows += 1
        max_c4 = max(max_c4, c4)

        ok = (
            len(edge_list) == expected_edges
            and (p * (p - 1) * c4) % 60 == 0
            and (k6_direct is None or k6_direct == k6)
            and uniformity_status != "FALHOU"
        )
        all_ok = all_ok and ok

        row = {
            "p": p,
            "edges": len(edge_list),
            "expected_edges": expected_edges,
            "gamma_vertices": len([v for v in range(p) if v not in (0, 1) and (adj[0] >> v) & 1 and (adj[1] >> v) & 1]),
            "c4_gamma_edge_01": c4,
            "K6_by_factor60": k6,
            "K6_direct": "" if k6_direct is None else k6_direct,
            "uniformity_status": uniformity_status,
            "uniformity_min": uniformity_min,
            "uniformity_max": uniformity_max,
            "ok": ok,
        }
        rows.append(row)

        print(
            f"p={p:3d} c4={c4:8d} K6_60={k6:12d} "
            f"direct={k6_direct if k6_direct is not None else 'NA'} "
            f"uniformity={uniformity_status} ok={ok}"
        )

    with CSV_PATH.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        writer.writeheader()
        writer.writerows(rows)

    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok and direct_nonzero_checked > 0 else 'FALHOU'}")
    print(f"primos_testados={len(primes)}")
    print(f"diretos_conferidos={direct_checked}")
    print(f"diretos_nao_zero_conferidos={direct_nonzero_checked}")
    print(f"linhas_c4_nao_zero={nonzero_rows}")
    print(f"primeiro_c4_nao_zero={first_nonzero}")
    print(f"max_c4={max_c4}")
    print(f"csv={CSV_PATH.relative_to(ROOT)}")
    print("resultado_obtido: tabela bruta gerada; nenhuma interpretacao de W3 realizada")
    print("anomalia_detectada: faixa inicial com c4=0 ate p=89; tratar como dado bruto, nao como modulo")
    print("limite_da_validacao: nao separa parte polinomial, nao deriva 3F2, nao valida W3")
    print("proximo_passo: escolher um termo bruto de c4(Gamma_e) e derivar soma de caracteres")

    return 0 if all_ok and direct_nonzero_checked > 0 else 1


if __name__ == "__main__":
    raise SystemExit(main())
