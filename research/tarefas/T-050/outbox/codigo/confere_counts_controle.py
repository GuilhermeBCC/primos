#!/usr/bin/env python3
"""Confere a coluna `count` reenumerada (controle) contra as tres CSVs congeladas.

Distingue bug de fenomeno na ausencia do estrato all-positive em p=61/73/89:
o controle usa FACTORS/chi/factor_value do .cpp congelado, enquanto as tabelas
de p=61/73/89 vieram de um modulo Python que NAO esta no bundle
(auditoria_classificacao_quadratica_c4_gamma). Se as contagens baterem, as duas
definicoes concordam e a ausencia e do objeto, nao da implementacao.
"""
from __future__ import annotations

import csv
from pathlib import Path

OUTBOX = Path(__file__).resolve().parents[1]
ARQ = OUTBOX.parent / "bundle" / "arquivos" / "obsidian" / "labs" / "sato_tate_vertical_cliques"
RES = ARQ / "resultados"
CTRL = OUTBOX / "tabelas" / "reenumera_counts_controle.csv"

SOURCES = [
    RES / "contra_auditoria_p61_e7_e8_padroes.csv",
    RES / "classificacao_excecoes_agregados_e7_padroes.csv",
    RES / "granular_p97_estratos_sinais.csv",
]


def main() -> int:
    congelado: dict[tuple[int, int, int], int] = {}
    for src in SOURCES:
        with src.open(encoding="utf-8", newline="") as f:
            for r in csv.DictReader(f):
                congelado[(int(r["p"]), int(r["zeros"]), int(r["negs"]))] = int(r["count"])

    controle: dict[tuple[int, int, int], int] = {}
    with CTRL.open(encoding="utf-8", newline="") as f:
        for line in f:
            line = line.strip()
            if not line or line.startswith("#") or line.startswith("p,zeros"):
                continue
            p, z, n, c = (int(x) for x in line.split(","))
            # o controle tambem enumera 101/109/113 para o nulo 2; a conferencia
            # contra as tabelas congeladas so cabe nos quatro primos do gate
            if p not in (61, 73, 89, 97):
                continue
            controle[(p, z, n)] = c

    chaves = sorted(set(congelado) | set(controle))
    div = []
    for k in chaves:
        a = congelado.get(k)
        b = controle.get(k)
        if a != b:
            div.append((k, a, b))

    print("[CONTROLE_COUNTS] reenumeracao independente x tabelas congeladas")
    print(f"  estratos_congelados={len(congelado)} estratos_controle={len(controle)}")
    print(f"  estratos_comparados={len(chaves)} divergencias={len(div)}")
    for k, a, b in div:
        print(f"  DIVERGE p={k[0]} zeros={k[1]} negs={k[2]}: congelado={a} controle={b}")
    print(f"  STATUS={'OK' if not div else 'DIVERGENTE'}")
    print()

    print("[ALL_POSITIVE] N_all_positive = count(zeros=0, negs=0), por primo")
    for p in (61, 73, 89, 97):
        cg = congelado.get((p, 0, 0))
        ct = controle.get((p, 0, 0), 0)
        d4 = (p - 2) * (p - 3) * (p - 4) * (p - 5)
        print(f"  p={p}: congelado={'ausente' if cg is None else cg}"
              f" controle={ct}"
              f" |D4|={d4} heuristico_|D4|/2^14={d4 / 2 ** 14:.1f}")
    print()
    print("[ZEROS] a coluna zeros e constante? (o dominio D4 exclui x=0, x=1 e repeticoes)")
    print(f"  valores de zeros no controle: {sorted({k[1] for k in controle})}")
    return 0 if not div else 1


if __name__ == "__main__":
    raise SystemExit(main())
