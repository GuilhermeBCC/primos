#!/usr/bin/env python3
"""
Valida a leitura:
  - o topo geometrico da lente zeta(3) e a Elevacao Cubica X -> X^3;
  - os fundos proprios dessa lente sao os semiprimos, Omega(n)=2;
  - os primos ainda aparecem como camada herdada de zeta(2), nao como
    objeto caracteristico de zeta(3).

Para uma elevacao X -> X^k, crivamos todos os fatores primos p <= X.
Se um sobrevivente n <= X^k tivesse Omega(n) >= k, entao teria pelo
menos k fatores primos, todos maiores que X, e portanto n > X^k.
Logo, isso nao pode ocorrer dentro da bolha observacional.

Uso:
  python3 validar_topo_cubico_zeta3.py [MAX_TOP]

Padrao:
  MAX_TOP=10000000
"""

from __future__ import annotations

from collections import Counter
from pathlib import Path
import sys


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
DEFAULT_MAX_TOP = 10_000_000
BASE_XS = (7, 11, 20, 47, 100, 200)
EXPONENTS = (2, 3, 4)


def sieve_spf(limit: int) -> list[int]:
    spf = list(range(limit + 1))
    if limit >= 0:
        spf[0] = 0
    if limit >= 1:
        spf[1] = 1
    for i in range(2, int(limit**0.5) + 1):
        if spf[i] == i:
            start = i * i
            for j in range(start, limit + 1, i):
                if spf[j] == j:
                    spf[j] = i
    return spf


def omega(n: int, spf: list[int]) -> int:
    count = 0
    while n > 1:
        p = spf[n]
        count += 1
        n //= p
    return count


def analyze_bubble(x: int, exponent: int, spf: list[int]) -> dict[str, object]:
    top = x**exponent
    counts: Counter[int] = Counter()
    examples: dict[int, list[int]] = {}

    for n in range(x + 1, top + 1):
        if spf[n] <= x:
            continue
        om = omega(n, spf)
        counts[om] += 1
        if om not in examples:
            examples[om] = []
        if len(examples[om]) < 5:
            examples[om].append(n)

    total = sum(counts.values())
    proper_layer = exponent - 1
    inherited = sum(v for k, v in counts.items() if k < proper_layer)
    proper = counts[proper_layer]
    forbidden = sum(v for k, v in counts.items() if k >= exponent)

    return {
        "x": x,
        "exponent": exponent,
        "top": top,
        "total": total,
        "counts": dict(sorted(counts.items())),
        "examples": examples,
        "proper_layer": proper_layer,
        "inherited": inherited,
        "proper": proper,
        "forbidden": forbidden,
        "proper_share": proper / total if total else 0.0,
        "inherited_share": inherited / total if total else 0.0,
    }


def fmt_counts(counts: dict[int, int]) -> str:
    return ", ".join(f"Omega={k}: {v}" for k, v in counts.items()) or "-"


def build_report(rows: list[dict[str, object]], max_top: int) -> str:
    lines: list[str] = []
    lines.append("# Topo Cubico e Fundos Semiprimos em zeta(3)")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validacao: `../codigos/validar_topo_cubico_zeta3.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Hipotese operacional")
    lines.append("")
    lines.append("A leitura corrigida e:")
    lines.append("")
    lines.append("> Em `zeta(3)`, o topo geometrico e `X^3`; os semiprimos sao os fundos proprios da lente cubica, isto e, a camada `Omega=2`.")
    lines.append("")
    lines.append("A validacao separa:")
    lines.append("")
    lines.append("- `topo`: limite geometrico `X^k` da bolha observacional;")
    lines.append("- `camadas herdadas`: sobreviventes com `Omega < k-1`;")
    lines.append("- `fundo proprio`: sobreviventes com `Omega = k-1`;")
    lines.append("- `camadas impossiveis`: sobreviventes com `Omega >= k`.")
    lines.append("")
    lines.append(f"- Limite computacional de topo: `{max_top}`")
    lines.append("")
    lines.append("## Resultado numerico")
    lines.append("")
    lines.append("| X | k | topo X^k | camada propria | herdados | proprios | proibidos Omega>=k | distribuicao Omega |")
    lines.append("|---:|---:|---:|---:|---:|---:|---:|---|")
    for row in rows:
        lines.append(
            f"| {row['x']} | {row['exponent']} | {row['top']} | "
            f"Omega={row['proper_layer']} | {row['inherited']} | {row['proper']} | "
            f"{row['forbidden']} | {fmt_counts(row['counts'])} |"
        )

    cubic_rows = [r for r in rows if r["exponent"] == 3]
    lines.append("")
    lines.append("## Leitura de zeta(3)")
    lines.append("")
    lines.append("Nos casos cubicos medidos:")
    lines.append("")
    lines.append("| X | primos herdados Omega=1 | semiprimos proprios Omega=2 | Omega>=3 | fracao semiprima entre sobreviventes |")
    lines.append("|---:|---:|---:|---:|---:|")
    for row in cubic_rows:
        counts = row["counts"]
        lines.append(
            f"| {row['x']} | {counts.get(1, 0)} | {counts.get(2, 0)} | "
            f"{row['forbidden']} | {row['proper_share']:.6f} |"
        )

    lines.append("")
    lines.append("## Demonstracao curta")
    lines.append("")
    lines.append("Na bolha `X -> X^k`, todos os primos `p <= X` ja foram usados como crivo.")
    lines.append("Se um sobrevivente `n` ainda tivesse `Omega(n) >= k`, seus `k` menores fatores primos seriam todos maiores que `X`.")
    lines.append("Assim, o produto desses fatores seria maior que `X^k`, contradizendo `n <= X^k`.")
    lines.append("Portanto, dentro da bolha elevada, so podem existir camadas `Omega <= k-1`.")
    lines.append("")
    lines.append("Para `k=3`, isso implica:")
    lines.append("")
    lines.append("```text")
    lines.append("sobreviventes em (X, X^3] depois de crivar p <= X")
    lines.append("= primos herdados (Omega=1) + semiprimos proprios (Omega=2)")
    lines.append("```")
    lines.append("")
    lines.append("## Conclusao")
    lines.append("")
    lines.append("- O topo da lente `zeta(3)` e a Elevacao Cubica `X^3`.")
    lines.append("- Os semiprimos nao sao o topo; eles sao os fundos proprios da lente cubica.")
    lines.append("- Os primos ainda existem na bolha cubica como camada herdada de `zeta(2)`.")
    lines.append("- Ao isolar a camada caracteristica `Omega=2`, os primos desaparecem por definicao.")
    lines.append("- A proxima pesquisa deve decompor a bolha cubica em `heranca zeta(2)` versus `camada propria zeta(3)` dentro dos dominios primoriais.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    max_top = int(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_MAX_TOP
    spf = sieve_spf(max_top)
    rows: list[dict[str, object]] = []

    for x in BASE_XS:
        for exponent in EXPONENTS:
            top = x**exponent
            if top <= max_top:
                rows.append(analyze_bubble(x, exponent, spf))

    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / f"topo_cubico_zeta3_MAX{max_top}_2026-05-08.md"
    out.write_text(build_report(rows, max_top), encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(out.read_text(encoding="utf-8"))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
