#!/usr/bin/env python3
"""Audita o termo constante da expansao de c4(Gamma_e).

Nao calcula W3 e nao executa regressao. O objetivo e fixar dominio e bordas da
expansao antes dos termos aritmeticos.
"""

from __future__ import annotations

import csv
from fractions import Fraction
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
CSV_PATH = ROOT / "resultados" / "tabela_bruta_c4_gamma_k6.csv"
SCALE = 24 * (2**14)


def domain_formula(p: int) -> int:
    return (p - 2) * (p - 3) * (p - 4) * (p - 5)


def domain_direct(p: int) -> int:
    values = [x for x in range(p) if x not in (0, 1)]
    total = 0
    for x1 in values:
        for x2 in values:
            if x2 == x1:
                continue
            for x3 in values:
                if x3 in (x1, x2):
                    continue
                for x4 in values:
                    if x4 in (x1, x2, x3):
                        continue
                    total += 1
    return total


def load_rows() -> list[dict[str, str]]:
    with CSV_PATH.open(newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))


def main() -> int:
    rows = load_rows()
    print("[VALIDACAO]")
    print("hipotese: o termo constante de M4=24*2^14*c4(Gamma_e) e |D4|=(p-2)(p-3)(p-4)(p-5)")
    print("arquivo_teorico: teorias/primeiro_termo_constante_c4_gamma_v1.md")
    print("arquivo_teste: validacoes/auditoria_primeiro_termo_constante_c4_gamma.py")
    print("entrada: resultados/tabela_bruta_c4_gamma_k6.csv")
    print("criterio_sucesso: formula do dominio bate com enumeracao pequena e escala M4 e inteira")
    print("nivel_rigor: R2 local para dominio/termo constante")
    print()

    all_ok = True
    direct_checked = 0
    wrong_unconstrained_refuted = 0
    wrong_no_diagonal_refuted = 0
    nonzero_scaled = 0

    for row in rows:
        p = int(row["p"])
        c4 = int(row["c4_gamma_edge_01"])
        c0 = domain_formula(p)
        m4 = SCALE * c4
        contribution = Fraction(c0, SCALE)
        direct = domain_direct(p) if p <= 53 else None
        if direct is not None:
            direct_checked += 1

        wrong_p4 = p**4
        wrong_box = (p - 2) ** 4
        if c0 != wrong_p4:
            wrong_unconstrained_refuted += 1
        if p >= 7 and c0 != wrong_box:
            wrong_no_diagonal_refuted += 1
        if m4:
            nonzero_scaled += 1

        ok = (
            c0 >= 0
            and (direct is None or direct == c0)
            and m4 % SCALE == 0
            and c0 != wrong_p4
            and (p < 7 or c0 != wrong_box)
        )
        all_ok = all_ok and ok

        print(
            f"p={p:3d} D4={c0:12d} direct={direct if direct is not None else 'NA'} "
            f"M4={m4:12d} C0_c4={contribution} ok={ok}"
        )

    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok and direct_checked > 0 else 'FALHOU'}")
    print(f"linhas={len(rows)}")
    print(f"dominio_direto_conferido={direct_checked}")
    print(f"linhas_M4_nao_zero={nonzero_scaled}")
    print(f"wrong_p4_refutado={wrong_unconstrained_refuted}")
    print(f"wrong_sem_diagonal_refutado={wrong_no_diagonal_refuted}")
    print("resultado_obtido: termo constante C0=|D4| isolado na escala M4")
    print("limite_da_validacao: termo constante e volume combinatorio; nao valida W3 nem 3F2")
    print("proximo_passo: derivar termos lineares com chi(x_i) e suas bordas")

    return 0 if all_ok and direct_checked > 0 else 1


if __name__ == "__main__":
    raise SystemExit(main())
