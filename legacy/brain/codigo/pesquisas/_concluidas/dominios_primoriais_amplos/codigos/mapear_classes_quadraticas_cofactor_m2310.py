#!/usr/bin/env python3
"""
Mapeia as 30 classes quadraticas de cofactor em M2310.

Para n=p*q e SPF(n)=p:
  n^2 * p^(-2) = q^2 (mod 2310)

Para n primo herdado:
  n^2 * SPF(n)^(-2) = 1 (mod 2310)

O objetivo e medir quais classes q^2 sustentam a separacao entre:
  - Omega=1 herdado;
  - Omega=2 proprio.

Uso:
  python3 mapear_classes_quadraticas_cofactor_m2310.py
"""

from __future__ import annotations

from collections import Counter, defaultdict
from math import gcd
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
M = 2310
TRAIN_X = 200
SHELLS = (
    (200, 220),
    (220, 240),
    (240, 250),
)
MAX_TOP = SHELLS[-1][1] ** 3


def sieve_spf(limit: int) -> list[int]:
    spf = list(range(limit + 1))
    spf[0] = 0
    if limit >= 1:
        spf[1] = 1
    for i in range(2, int(limit**0.5) + 1):
        if spf[i] == i:
            for j in range(i * i, limit + 1, i):
                if spf[j] == j:
                    spf[j] = i
    return spf


def omega(n: int, spf: list[int]) -> int:
    total = 0
    while n > 1:
        p = spf[n]
        total += 1
        n //= p
    return total


def update(counter: Counter, is_proper: bool) -> None:
    counter["total"] += 1
    if is_proper:
        counter["proper"] += 1
    else:
        counter["inherited"] += 1


def share(counter: Counter) -> float:
    return counter["proper"] / counter["total"] if counter["total"] else 0.0


def units(m: int) -> list[int]:
    return [r for r in range(m) if gcd(r, m) == 1]


def quadratic_classes(m: int) -> list[int]:
    return sorted({pow(r, 2, m) for r in units(m)})


def roots_by_class(m: int) -> dict[int, list[int]]:
    roots: dict[int, list[int]] = defaultdict(list)
    for r in units(m):
        roots[pow(r, 2, m)].append(r)
    return dict(roots)


def records_for_bubble(x: int, spf: list[int]) -> list[tuple[int, bool]]:
    top = x**3
    records: list[tuple[int, bool]] = []
    for n in range(x + 1, top + 1):
        if spf[n] <= x:
            continue
        om = omega(n, spf)
        if om <= 2:
            records.append((n, om == 2))
    return records


def records_for_shell(lo_x: int, hi_x: int, spf: list[int]) -> list[tuple[int, bool]]:
    lo = lo_x**3
    hi = hi_x**3
    records: list[tuple[int, bool]] = []
    for n in range(lo + 1, hi + 1):
        if spf[n] <= hi_x:
            continue
        om = omega(n, spf)
        if om <= 2:
            records.append((n, om == 2))
    return records


def cofactor_square(n: int, spf: list[int]) -> int:
    p_mod = spf[n] % M
    inv_p = pow(p_mod, -1, M)
    return (pow(n % M, 2, M) * pow(inv_p, 2, M)) % M


def count_by_class(records: list[tuple[int, bool]], spf: list[int]) -> dict[int, Counter]:
    counters: dict[int, Counter] = defaultdict(Counter)
    for n, is_proper in records:
        update(counters[cofactor_square(n, spf)], is_proper)
    return dict(counters)


def total_counter(counters: dict[int, Counter]) -> Counter:
    total = Counter()
    for counter in counters.values():
        total["total"] += counter["total"]
        total["proper"] += counter["proper"]
        total["inherited"] += counter["inherited"]
    return total


def class_rows(
    classes: list[int],
    roots: dict[int, list[int]],
    train: dict[int, Counter],
    shells: dict[tuple[int, int], dict[int, Counter]],
) -> list[dict[str, object]]:
    rows = []
    for cls in classes:
        train_counter = train.get(cls, Counter())
        shell_shares = []
        shell_totals = []
        for counters in shells.values():
            counter = counters.get(cls, Counter())
            shell_totals.append(counter["total"])
            shell_shares.append(share(counter))
        rows.append(
            {
                "class": cls,
                "roots": len(roots[cls]),
                "train_total": train_counter["total"],
                "train_proper": train_counter["proper"],
                "train_inherited": train_counter["inherited"],
                "train_share": share(train_counter),
                "shell_total": sum(shell_totals),
                "shell_mean_share": sum(shell_shares) / len(shell_shares),
                "shell_min_share": min(shell_shares),
                "shell_max_share": max(shell_shares),
                "shell_min_total": min(shell_totals),
            }
        )
    return rows


def summarize_dataset(name: str, counters: dict[int, Counter]) -> dict[str, object]:
    total = total_counter(counters)
    anchor = counters.get(1, Counter())
    non_anchor = Counter()
    for cls, counter in counters.items():
        if cls == 1:
            continue
        non_anchor["total"] += counter["total"]
        non_anchor["proper"] += counter["proper"]
        non_anchor["inherited"] += counter["inherited"]

    return {
        "name": name,
        "total": total["total"],
        "proper": total["proper"],
        "inherited": total["inherited"],
        "proper_share": share(total),
        "anchor_total": anchor["total"],
        "anchor_proper": anchor["proper"],
        "anchor_inherited": anchor["inherited"],
        "anchor_share": share(anchor),
        "proper_in_anchor_share": anchor["proper"] / total["proper"] if total["proper"] else 0.0,
        "inherited_in_anchor_share": anchor["inherited"] / total["inherited"] if total["inherited"] else 0.0,
        "non_anchor_total": non_anchor["total"],
        "non_anchor_proper": non_anchor["proper"],
        "non_anchor_inherited": non_anchor["inherited"],
        "non_anchor_share": share(non_anchor),
        "proper_in_non_anchor_share": non_anchor["proper"] / total["proper"] if total["proper"] else 0.0,
    }


def build_report(
    classes: list[int],
    roots: dict[int, list[int]],
    train_counts: dict[int, Counter],
    shell_counts: dict[tuple[int, int], dict[int, Counter]],
) -> str:
    rows = class_rows(classes, roots, train_counts, shell_counts)
    summaries = [summarize_dataset("X=200", train_counts)]
    for shell, counters in shell_counts.items():
        summaries.append(summarize_dataset(f"{shell[0]}^3..{shell[1]}^3", counters))

    pure_proper = [
        row for row in rows
        if row["class"] != 1 and row["train_share"] == 1.0 and row["shell_min_share"] == 1.0
    ]
    anchor = next(row for row in rows if row["class"] == 1)
    top_support = sorted(
        [row for row in rows if row["class"] != 1],
        key=lambda row: int(row["train_total"]),
        reverse=True,
    )[:10]
    low_support = sorted(
        [row for row in rows if row["class"] != 1],
        key=lambda row: int(row["train_total"]),
    )[:10]

    lines: list[str] = []
    lines.append("# Mapa das 30 Classes Quadraticas de Cofactor em M2310")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validacao: `../codigos/mapear_classes_quadraticas_cofactor_m2310.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Identidade testada")
    lines.append("")
    lines.append("Para `n=p*q` e `SPF(n)=p`:")
    lines.append("")
    lines.append("```text")
    lines.append("n^2 * p^(-2) = q^2 mod 2310")
    lines.append("```")
    lines.append("")
    lines.append("Para `n` primo herdado, o cofactor apos remover `SPF(n)` e `1`, entao a classe derivada e `1`.")
    lines.append("")
    lines.append("## Resumo por janela")
    lines.append("")
    lines.append("| janela | registros | Omega=2 | Omega=1 | share Omega=2 | classe 1 total | classe 1 share Omega=2 | Omega=2 na classe 1 | Omega=2 fora da classe 1 | Omega=1 na classe 1 |")
    lines.append("|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|")
    for row in summaries:
        lines.append(
            f"| {row['name']} | {row['total']} | {row['proper']} | {row['inherited']} | "
            f"{row['proper_share']:.6f} | {row['anchor_total']} | {row['anchor_share']:.6f} | "
            f"{row['proper_in_anchor_share']:.6f} | {row['proper_in_non_anchor_share']:.6f} | "
            f"{row['inherited_in_anchor_share']:.6f} |"
        )
    lines.append("")
    lines.append("## Todas as classes")
    lines.append("")
    lines.append("| classe q^2 | raizes em U(2310) | treino total | treino Omega=2 | treino Omega=1 | treino share Omega=2 | externo total | externo media share | externo min share | externo min total |")
    lines.append("|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|")
    for row in rows:
        lines.append(
            f"| {row['class']} | {row['roots']} | {row['train_total']} | {row['train_proper']} | "
            f"{row['train_inherited']} | {row['train_share']:.6f} | {row['shell_total']} | "
            f"{row['shell_mean_share']:.6f} | {row['shell_min_share']:.6f} | {row['shell_min_total']} |"
        )
    lines.append("")
    lines.append("## Classes que sustentam a camada propria")
    lines.append("")
    lines.append(f"Classes proprias puras no treino e nas cascas externas: `{len(pure_proper)}`.")
    lines.append("")
    lines.append("```text")
    lines.append(", ".join(str(row["class"]) for row in pure_proper))
    lines.append("```")
    lines.append("")
    lines.append("## Classe ancora herdada")
    lines.append("")
    lines.append("| classe | treino total | treino Omega=2 | treino Omega=1 | treino share Omega=2 | externo media share | externo min share |")
    lines.append("|---:|---:|---:|---:|---:|---:|---:|")
    lines.append(
        f"| {anchor['class']} | {anchor['train_total']} | {anchor['train_proper']} | "
        f"{anchor['train_inherited']} | {anchor['train_share']:.6f} | "
        f"{anchor['shell_mean_share']:.6f} | {anchor['shell_min_share']:.6f} |"
    )
    lines.append("")
    lines.append("## Maiores suportes proprios")
    lines.append("")
    lines.append("| classe q^2 | treino total | externo total | externo min total |")
    lines.append("|---:|---:|---:|---:|")
    for row in top_support:
        lines.append(f"| {row['class']} | {row['train_total']} | {row['shell_total']} | {row['shell_min_total']} |")
    lines.append("")
    lines.append("## Menores suportes proprios")
    lines.append("")
    lines.append("| classe q^2 | treino total | externo total | externo min total |")
    lines.append("|---:|---:|---:|---:|")
    for row in low_support:
        lines.append(f"| {row['class']} | {row['train_total']} | {row['shell_total']} | {row['shell_min_total']} |")
    lines.append("")
    lines.append("## Conclusao")
    lines.append("")
    lines.append("- A classe `1` e a ancora herdada: todos os `Omega=1` caem nela.")
    lines.append("- As outras `29` classes sao puras para `Omega=2` nas janelas testadas.")
    lines.append("- A separacao das 30 classes e quase binaria: `classe 1` concentra herdados; `classe != 1` identifica camada propria.")
    lines.append("- A impureza restante vem de semiprimos cujo cofactor satisfaz `q^2 = 1 mod 2310`.")
    lines.append("- O controle completo `M2310 quadratico_spf` refina essa fronteira usando tambem a classe de `SPF`.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    spf = sieve_spf(MAX_TOP)
    classes = quadratic_classes(M)
    roots = roots_by_class(M)
    train_records = records_for_bubble(TRAIN_X, spf)
    shell_records = {shell: records_for_shell(shell[0], shell[1], spf) for shell in SHELLS}
    train_counts = count_by_class(train_records, spf)
    shell_counts = {shell: count_by_class(records, spf) for shell, records in shell_records.items()}

    if len(classes) != 30:
        raise RuntimeError(f"esperado 30 classes quadraticas em M2310, obtido {len(classes)}")

    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / "mapa_classes_quadraticas_cofactor_m2310_2026-05-09.md"
    report = build_report(classes, roots, train_counts, shell_counts)
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
