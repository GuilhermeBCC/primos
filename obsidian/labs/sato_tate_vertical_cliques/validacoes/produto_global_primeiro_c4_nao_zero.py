#!/usr/bin/env python3
"""Testa produto global na primeira escala c4(Gamma_e)>0."""

from __future__ import annotations

import csv
from pathlib import Path


BASE = Path(__file__).resolve().parents[1]
RESULTS = BASE / "resultados"
TABLE = RESULTS / "tabela_bruta_c4_gamma_k6.csv"
OUT_TXT = RESULTS / "produto_global_primeiro_c4_nao_zero.txt"
OUT_CSV = RESULTS / "produto_global_primeiro_c4_nao_zero.csv"
P = 97
NFACTORS = 14


def expected_d4_count(p: int) -> int:
    return (p - 2) * (p - 3) * (p - 4) * (p - 5)


def read_c4(p: int) -> int:
    with TABLE.open(encoding="utf-8", newline="") as f:
        for row in csv.DictReader(f):
            if int(row["p"]) == p:
                return int(row["c4_gamma_edge_01"])
    raise ValueError(f"p={p} nao encontrado em {TABLE}")


def main() -> int:
    p = P
    mod = p - 5
    c4_gamma = read_c4(p)
    n_all_positive = 24 * c4_gamma
    d4 = expected_d4_count(p)
    product_total = (2 ** NFACTORS) * n_all_positive - d4
    product_res = product_total % mod
    domain_res = (-d4) % mod
    all_positive_term_res = ((2 ** NFACTORS) * n_all_positive) % mod
    closes = product_res == 0
    row = {
        "p": p,
        "mod": mod,
        "c4_gamma_edge_01": c4_gamma,
        "n_all_positive_ordered": n_all_positive,
        "d4": d4,
        "domain_res": domain_res,
        "all_positive_term_res": all_positive_term_res,
        "product_total": product_total,
        "product_res": product_res,
        "closes_mod_p_minus_5": closes,
    }
    with OUT_CSV.open("w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=list(row.keys()))
        writer.writeheader()
        writer.writerow(row)

    lines = [
        "[VALIDACAO]",
        "hipotese: produto global pode continuar fechando quando c4(Gamma_e)>0",
        "arquivo_teorico: teorias/produto_global_primeiro_c4_nao_zero_v1.md",
        "arquivo_teste: validacoes/produto_global_primeiro_c4_nao_zero.py",
        "entrada: tabela_bruta_c4_gamma_k6.csv, p=97",
        "criterio_sucesso: calcular 2^14*N_all_positive-|D4| e verificar modulo p-5",
        "nivel_rigor: R2 computacional local",
        "",
        f"p={p}",
        f"mod={mod}",
        f"c4_gamma_edge_01={c4_gamma}",
        f"n_all_positive_ordered=24*c4={n_all_positive}",
        f"d4={d4}",
        f"domain_res={domain_res}",
        f"all_positive_term_res={all_positive_term_res}",
        f"product_total={product_total}",
        f"product_res={product_res}",
        f"closes_mod_p_minus_5={closes}",
        "",
        "[RESUMO]",
        f"status_global: {'PASSOU' if c4_gamma > 0 else 'FALHOU'}",
        f"resultado_obtido: {'produto_global_falha_quando_c4_nao_zero' if not closes else 'produto_global_fecha_com_c4_nao_zero'}",
        "limite_da_validacao: usa tabela c4 ja auditada e relacao ordered=24*c4; nao reenumera D4; nao valida X_k/W_3",
        "proximo_passo: registrar pivot; produto global e e7+e8 nao sao alvos estaveis, voltar a decomposicoes estruturais apenas com novo criterio",
    ]
    OUT_TXT.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("\n".join(lines))
    return 0 if c4_gamma > 0 else 1


if __name__ == "__main__":
    raise SystemExit(main())
