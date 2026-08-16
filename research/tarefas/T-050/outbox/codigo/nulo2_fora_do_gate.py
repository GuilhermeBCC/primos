#!/usr/bin/env python3
"""Braco fora-do-gate do modelo nulo 2 (anti-R-13), pre-registrado nas Instrucoes.

Aplica-se aos unicos dois fechamentos cujo vetor de coeficientes NAO e
identicamente zero: T_9 sobre o grupo do estrato all-positive (negs=0), que
aparece como `individual::n=0` e `complemento::pair=0` -- o mesmo grupo sob dois
agrupamentos, logo o mesmo objeto contado duas vezes.

O candidato, escrito como expressao em p:
    S(p) = N_all_positive(p) * T9coef,  com  T9coef = sum_{d=9..14} C(14,d)
    fecha sse  S(p) == 0 (mod p-5)

Avaliado em primos p == 1 mod 4 FORA do gate (101, 109, 113), com
N_all_positive(p) vindo da reenumeracao independente
(outbox/tabelas/reenumera_counts_controle.csv).
"""
from __future__ import annotations

from math import comb
from pathlib import Path

OUTBOX = Path(__file__).resolve().parents[1]
CTRL = OUTBOX / "tabelas" / "reenumera_counts_controle.csv"

GATE = [61, 73, 89, 97]
FORA = [101, 109, 113]

T9COEF = sum(comb(14, d) for d in range(9, 15))


def all_positive_por_primo() -> dict[int, int]:
    out: dict[int, int] = {}
    with CTRL.open(encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line or line.startswith("#") or line.startswith("p,zeros"):
                continue
            p, z, n, c = (int(x) for x in line.split(","))
            if z == 0 and n == 0:
                out[p] = c
    for p in GATE + FORA:
        out.setdefault(p, 0)
    return out


def main() -> int:
    napv = all_positive_por_primo()

    print("[NULO_2_FORA_DO_GATE] candidato T_9 sobre o estrato all-positive (negs=0)")
    print(f"  T9coef = sum_{{d=9..14}} C(14,d) = {T9COEF} = 23 * {T9COEF // 23}"
          f"  (divisivel por 23: {T9COEF % 23 == 0})")
    print()
    print("  p     tipo         N_all_positive  S(p)=N*T9coef   mod=p-5   residuo  fecha  massa")
    for p in GATE + FORA:
        n = napv[p]
        s = n * T9COEF
        m = p - 5
        r = s % m
        tipo = "gate" if p in GATE else "fora-do-gate"
        massa = "vazia" if n == 0 else "real"
        print(f"  {p:<5} {tipo:<12} {n:<15} {s:<15} {m:<9} {r:<8} "
              f"{'SIM' if r == 0 else 'nao':<6} {massa}")
    print()

    reais_fora = [p for p in FORA if napv[p] > 0]
    fecham_reais_fora = [p for p in reais_fora if (napv[p] * T9COEF) % (p - 5) == 0]
    print(f"  primos fora do gate com massa all-positive real: {reais_fora}")
    print(f"  desses, quantos fecham: {len(fecham_reais_fora)} -> {fecham_reais_fora}")
    print()
    print("  MECANISMO do fechamento em p=97: mod=92=4*23; T9coef=3473=23*151 e"
          f" N_all_positive(97)=1680=4*420. O 23 vem do coeficiente (constante em p)"
          " e o 4 vem da contagem (especifica de p=97).")
    print("  LEITURA: nao e identidade formal em Z[p] -- e coincidencia aritmetica de um"
          " unico primo, refutada por p=109 e p=113, que tem massa real e NAO fecham.")
    print()

    print("[BRACO_COMPOSTO_E_NEGATIVO] avaliabilidade declarada, nao simulada")
    print("  Para os 11 fechamentos com coeficientes identicamente zero: a soma e 0 para")
    print("  QUALQUER atribuicao de counts e QUALQUER p, inclusive composto e negativo.")
    print("  Isso e o colapso de R-13 na forma mais completa possivel -- identidade em Z[p]")
    print("  que nem depende de p.")
    print("  Para T_9 sobre negs=0: S(p) contem N_all_positive(p), que NAO tem forma fechada")
    print("  no bundle; o candidato nao e expressao polinomial em p, entao o braco composto/")
    print("  negativo nao e formavel. NAO foi avaliado, e nao se afirma nada sobre ele.")
    print()

    print("[ANOMALIA] N_all_positive por primo (todos == 1 mod 4)")
    for p in GATE + FORA:
        d4 = (p - 2) * (p - 3) * (p - 4) * (p - 5)
        print(f"  p={p:<4} p mod 8={p % 8:<2} p mod 32={p % 32:<3} N={napv[p]:<6}"
              f" heuristico |D4|/2^14 = {d4 / 2 ** 14:.1f}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
