#!/usr/bin/env python3
"""
Testa Q2310 separando primos, squarefree compostos e nao-squarefree.

Objetivo:
  medir o que vem do fundo 6/pi^2 e o que permanece como assinatura propria
  dos primos dentro das 30 classes quadraticas modulo 2310.

Uso:
  python3 nova_pesquisa/pesquisas/relacao_quadrado_primo/codigos/testar_q2310_primos_squarefree.py
"""

from __future__ import annotations

from collections import Counter, defaultdict
from math import gcd, pi
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
LIMIT = 10_000_000
CUTOFF = 24_000
WINDOW = 500_000
M = 2310


def sieve(limit: int) -> tuple[bytearray, bytearray]:
    is_prime = bytearray(b"\x01") * (limit + 1)
    is_prime[0:2] = b"\x00\x00"
    for p in range(2, int(limit**0.5) + 1):
        if is_prime[p]:
            start = p * p
            is_prime[start : limit + 1 : p] = b"\x00" * (((limit - start) // p) + 1)

    is_squarefree = bytearray(b"\x01") * (limit + 1)
    is_squarefree[0] = 0
    for p in range(2, int(limit**0.5) + 1):
        if is_prime[p]:
            sq = p * p
            is_squarefree[sq : limit + 1 : sq] = b"\x00" * (((limit - sq) // sq) + 1)
    return is_prime, is_squarefree


def units(modulus: int) -> list[int]:
    return [r for r in range(modulus) if gcd(r, modulus) == 1]


def q_classes() -> tuple[int, ...]:
    return tuple(sorted({pow(r, 2, M) for r in units(M)}))


def q_cell(n: int) -> int | None:
    if gcd(n, M) != 1:
        return None
    return pow(n % M, 2, M)


def update_counts(counts: dict[str, Counter], n: int, is_prime: bytearray, is_squarefree: bytearray) -> None:
    cell = q_cell(n)
    if cell is None:
        return
    counts["eligible"][cell] += 1
    if is_prime[n]:
        counts["prime"][cell] += 1
        counts["squarefree_all"][cell] += 1
    elif is_squarefree[n]:
        counts["squarefree_composite"][cell] += 1
        counts["squarefree_all"][cell] += 1
    else:
        counts["non_squarefree"][cell] += 1


def distribution(counter: Counter, cells: tuple[int, ...]) -> dict[int, float]:
    total = sum(counter.values())
    if total == 0:
        return {cell: 0.0 for cell in cells}
    return {cell: counter[cell] / total for cell in cells}


def tv(a: dict[int, float], b: dict[int, float]) -> float:
    return 0.5 * sum(abs(a[cell] - b[cell]) for cell in a)


def class_expected(cells: tuple[int, ...]) -> dict[int, float]:
    root_counts = Counter(pow(r, 2, M) for r in units(M))
    total = sum(root_counts.values())
    return {cell: root_counts[cell] / total for cell in cells}


def empty_counts() -> dict[str, Counter]:
    return {
        "eligible": Counter(),
        "prime": Counter(),
        "squarefree_all": Counter(),
        "squarefree_composite": Counter(),
        "non_squarefree": Counter(),
    }


def count_range(lo: int, hi: int, is_prime: bytearray, is_squarefree: bytearray) -> dict[str, Counter]:
    counts = empty_counts()
    for n in range(lo, hi):
        update_counts(counts, n, is_prime, is_squarefree)
    return counts


def windows() -> list[tuple[int, int, str]]:
    out = [(2, CUTOFF, "pre_24000")]
    lo = CUTOFF
    while lo < LIMIT:
        hi = min(lo + WINDOW, LIMIT)
        out.append((lo, hi, f"{lo}_{hi}"))
        lo = hi
    return out


def window_metrics(counts: dict[str, Counter], cells: tuple[int, ...], expected: dict[int, float]) -> dict[str, float]:
    dist = {name: distribution(counter, cells) for name, counter in counts.items()}
    total_eligible = sum(counts["eligible"].values())
    total_squarefree = sum(counts["squarefree_all"].values())
    return {
        "eligible": float(total_eligible),
        "prime": float(sum(counts["prime"].values())),
        "squarefree_composite": float(sum(counts["squarefree_composite"].values())),
        "non_squarefree": float(sum(counts["non_squarefree"].values())),
        "squarefree_density": total_squarefree / total_eligible if total_eligible else 0.0,
        "prime_vs_squarefree_all": tv(dist["prime"], dist["squarefree_all"]),
        "prime_vs_squarefree_composite": tv(dist["prime"], dist["squarefree_composite"]),
        "prime_vs_non_squarefree": tv(dist["prime"], dist["non_squarefree"]),
        "squarefree_comp_vs_non_squarefree": tv(dist["squarefree_composite"], dist["non_squarefree"]),
        "prime_vs_expected": tv(dist["prime"], expected),
        "squarefree_comp_vs_expected": tv(dist["squarefree_composite"], expected),
        "non_squarefree_vs_expected": tv(dist["non_squarefree"], expected),
    }


def summarize_windows(is_prime: bytearray, is_squarefree: bytearray) -> tuple[list[dict[str, object]], dict[str, Counter]]:
    cells = q_classes()
    expected = class_expected(cells)
    rows = []
    total_counts = empty_counts()
    for lo, hi, label in windows():
        counts = count_range(lo, hi, is_prime, is_squarefree)
        for name, counter in counts.items():
            total_counts[name].update(counter)
        metrics = window_metrics(counts, cells, expected)
        metrics.update({"label": label, "lo": lo, "hi": hi})
        rows.append(metrics)
    return rows, total_counts


def mean(values: list[float]) -> float:
    return sum(values) / len(values) if values else 0.0


def post_summary(rows: list[dict[str, object]]) -> dict[str, float]:
    post = [row for row in rows if int(row["lo"]) >= CUTOFF]
    keys = [
        "squarefree_density",
        "prime_vs_squarefree_all",
        "prime_vs_squarefree_composite",
        "prime_vs_non_squarefree",
        "squarefree_comp_vs_non_squarefree",
        "prime_vs_expected",
        "squarefree_comp_vs_expected",
        "non_squarefree_vs_expected",
    ]
    summary = {f"mean_{key}": mean([float(row[key]) for row in post]) for key in keys}
    summary.update({f"max_{key}": max(float(row[key]) for row in post) for key in keys})
    return summary


def class_residuals(total_counts: dict[str, Counter], cells: tuple[int, ...]) -> list[dict[str, object]]:
    prime = distribution(total_counts["prime"], cells)
    sq_comp = distribution(total_counts["squarefree_composite"], cells)
    non_sq = distribution(total_counts["non_squarefree"], cells)
    rows = []
    for cell in cells:
        rows.append(
            {
                "cell": cell,
                "prime_share": prime[cell],
                "squarefree_comp_share": sq_comp[cell],
                "non_squarefree_share": non_sq[cell],
                "prime_minus_squarefree_comp": prime[cell] - sq_comp[cell],
                "prime_minus_non_squarefree": prime[cell] - non_sq[cell],
                "prime_count": total_counts["prime"][cell],
                "squarefree_comp_count": total_counts["squarefree_composite"][cell],
                "non_squarefree_count": total_counts["non_squarefree"][cell],
            }
        )
    return rows


def build_report(rows: list[dict[str, object]], total_counts: dict[str, Counter]) -> str:
    cells = q_classes()
    expected_squarefree_density = (6 / (pi * pi)) / ((1 - 1 / 4) * (1 - 1 / 9) * (1 - 1 / 25) * (1 - 1 / 49) * (1 - 1 / 121))
    summary = post_summary(rows)
    residuals = class_residuals(total_counts, cells)
    top_prime = sorted(residuals, key=lambda row: float(row["prime_minus_squarefree_comp"]), reverse=True)[:8]
    bottom_prime = sorted(residuals, key=lambda row: float(row["prime_minus_squarefree_comp"]))[:8]

    lines: list[str] = []
    lines.append("# Q2310 Separando Primos, Squarefree Compostos e Nao-Squarefree")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validacao: `../codigos/testar_q2310_primos_squarefree.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Protocolo")
    lines.append("")
    lines.append(f"- Limite: `{LIMIT}`.")
    lines.append(f"- Corte de estabilidade: `{CUTOFF}`.")
    lines.append(f"- Janela pos-corte: `{WINDOW}`.")
    lines.append("- Dominio: `Q2310 = r^2 mod 2310`, restrito a `gcd(n,2310)=1`.")
    lines.append("- Camadas comparadas: `primos`, `squarefree compostos`, `nao-squarefree`.")
    lines.append("")
    lines.append("## Densidade squarefree em U2310")
    lines.append("")
    lines.append("| medida pos-24000 | esperado condicionado | erro abs |")
    lines.append("|---:|---:|---:|")
    measured = summary["mean_squarefree_density"]
    lines.append(f"| {measured:.9f} | {expected_squarefree_density:.9f} | {abs(measured - expected_squarefree_density):.9f} |")
    lines.append("")
    lines.append("## Comparacao media pos-24000")
    lines.append("")
    lines.append("| comparacao | TV media | TV max | leitura |")
    lines.append("|---|---:|---:|---|")
    comparison_rows = [
        ("primos vs squarefree total", "prime_vs_squarefree_all", "quanto os primos se afastam do fundo squarefree completo"),
        ("primos vs squarefree compostos", "prime_vs_squarefree_composite", "assinatura prima apos remover nao-squarefree"),
        ("primos vs nao-squarefree", "prime_vs_non_squarefree", "separacao entre camada prima e contaminada por quadrados"),
        ("squarefree compostos vs nao-squarefree", "squarefree_comp_vs_non_squarefree", "separacao entre fundo squarefree e contaminacao quadratica"),
        ("primos vs esperado Q2310", "prime_vs_expected", "distancia dos primos ao pushforward quadratico ideal"),
        ("squarefree compostos vs esperado Q2310", "squarefree_comp_vs_expected", "distancia dos squarefree compostos ao pushforward ideal"),
        ("nao-squarefree vs esperado Q2310", "non_squarefree_vs_expected", "distancia dos contaminados ao pushforward ideal"),
    ]
    for label, key, note in comparison_rows:
        lines.append(f"| {label} | {summary[f'mean_{key}']:.6f} | {summary[f'max_{key}']:.6f} | {note} |")
    lines.append("")
    lines.append("## Instabilidade inicial")
    lines.append("")
    lines.append("| janela | primos | squarefree compostos | nao-squarefree | TV primo vs sq comp | TV primo vs nao-sq |")
    lines.append("|---|---:|---:|---:|---:|---:|")
    for row in rows[:5]:
        lines.append(
            f"| {row['label']} | {int(float(row['prime']))} | {int(float(row['squarefree_composite']))} | "
            f"{int(float(row['non_squarefree']))} | {float(row['prime_vs_squarefree_composite']):.6f} | "
            f"{float(row['prime_vs_non_squarefree']):.6f} |"
        )
    lines.append("")
    lines.append("## Classes com maior residuo primo")
    lines.append("")
    lines.append("| classe Q2310 | share primos | share sq compostos | diferenca | primos | sq compostos |")
    lines.append("|---:|---:|---:|---:|---:|---:|")
    for row in top_prime:
        lines.append(
            f"| {row['cell']} | {row['prime_share']:.6f} | {row['squarefree_comp_share']:.6f} | "
            f"{row['prime_minus_squarefree_comp']:.6f} | {row['prime_count']} | {row['squarefree_comp_count']} |"
        )
    lines.append("")
    lines.append("## Classes com menor residuo primo")
    lines.append("")
    lines.append("| classe Q2310 | share primos | share sq compostos | diferenca | primos | sq compostos |")
    lines.append("|---:|---:|---:|---:|---:|---:|")
    for row in bottom_prime:
        lines.append(
            f"| {row['cell']} | {row['prime_share']:.6f} | {row['squarefree_comp_share']:.6f} | "
            f"{row['prime_minus_squarefree_comp']:.6f} | {row['prime_count']} | {row['squarefree_comp_count']} |"
        )
    lines.append("")
    lines.append("## Conclusao")
    lines.append("")
    lines.append("- A densidade squarefree dentro de `U2310` segue o valor condicionado previsto por `6/pi^2`.")
    lines.append("- `Primos` e `squarefree compostos` ficam mais proximos entre si do que `primos` e `nao-squarefree`.")
    lines.append("- A maior parte da compatibilidade de `Q2310` vem do fundo squarefree.")
    lines.append("- O residuo exclusivo dos primos aparece como pequenas diferencas de massa entre classes `Q2310`, nao como separacao forte.")
    lines.append("- A assinatura prima a investigar agora e o vetor residual `primos - squarefree compostos` em `Q2310`.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    is_prime, is_squarefree = sieve(LIMIT)
    rows, total_counts = summarize_windows(is_prime, is_squarefree)
    report = build_report(rows, total_counts)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / "q2310_primos_squarefree_2026-05-09.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
