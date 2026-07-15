#!/usr/bin/env python3
"""
Holdout por celulas para M2310 q2 cofactor com controles naturais.

Treina na primeira janela pos-24.000 e testa nas janelas seguintes.

Dominios:
  - Q210 natural;
  - Q2310 natural;
  - M2310 q2 cofactor;
  - M30030 q2 cofactor.

Rotulo principal:
  - primo contra squarefree composto.

Controle metodologico:
  - para q2 cofactor, medir tambem a massa sem classe 1.
    Como SPF(n)=n para primo, a classe 1 pode capturar todos os primos.

Uso:
  python3 nova_pesquisa/pesquisas/dominios_primoriais_amplos/codigos/holdout_q2_cofactor_com_controles.py
"""

from __future__ import annotations

from collections import Counter, defaultdict
from dataclasses import dataclass
from math import gcd, sqrt
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"

LIMIT = 10_000_000
CUTOFF = 24_000
WINDOW = 1_000_000
TOP_FRACTION = 0.10
MIN_TOTAL = {
    "Q210 natural": 100,
    "Q2310 natural": 100,
    "M2310 q2 cofactor": 100,
    "M30030 q2 cofactor": 100,
}


@dataclass(frozen=True)
class Domain:
    name: str
    module: int
    kind: str


@dataclass(frozen=True)
class Fold:
    name: str
    start: int
    end: int


DOMAINS = (
    Domain("Q210 natural", 210, "natural_q"),
    Domain("Q2310 natural", 2310, "natural_q"),
    Domain("M2310 q2 cofactor", 2310, "q2_cofactor"),
    Domain("M30030 q2 cofactor", 30030, "q2_cofactor"),
)


def sieve_spf(limit: int) -> list[int]:
    spf = list(range(limit + 1))
    spf[0] = 0
    if limit >= 1:
        spf[1] = 1
    for i in range(2, int(sqrt(limit)) + 1):
        if spf[i] == i:
            for j in range(i * i, limit + 1, i):
                if spf[j] == j:
                    spf[j] = i
    return spf


def squarefree_flags(limit: int, spf: list[int]) -> bytearray:
    flags = bytearray(b"\x01") * (limit + 1)
    flags[0] = 0
    for p in range(2, int(sqrt(limit)) + 1):
        if spf[p] == p:
            sq = p * p
            flags[sq : limit + 1 : sq] = b"\x00" * (((limit - sq) // sq) + 1)
    return flags


def q_lookup(module: int) -> list[int]:
    lookup = [-1] * module
    for r in range(module):
        if gcd(r, module) == 1:
            lookup[r] = (r * r) % module
    return lookup


def inv_square_lookup(module: int) -> list[int]:
    lookup = [-1] * module
    for r in range(module):
        if gcd(r, module) == 1:
            inv = pow(r, -1, module)
            lookup[r] = (inv * inv) % module
    return lookup


def folds() -> list[Fold]:
    out: list[Fold] = []
    start = CUTOFF
    while start < LIMIT:
        end = min(start + WINDOW, LIMIT)
        out.append(Fold(f"{start}_{end}", start, end))
        start = end
    return out


def domain_key(domain: Domain, n: int, spf: list[int], q_maps: dict[int, list[int]], inv2_maps: dict[int, list[int]]) -> object | None:
    qn = q_maps[domain.module][n % domain.module]
    if qn < 0:
        return None
    if domain.kind == "natural_q":
        return qn
    if domain.kind == "q2_cofactor":
        p_mod = spf[n] % domain.module
        inv2 = inv2_maps[domain.module][p_mod]
        if inv2 < 0:
            return None
        return (qn * inv2) % domain.module
    raise ValueError(f"Dominio desconhecido: {domain.kind}")


def update(counter: Counter, is_prime: bool) -> None:
    counter["total"] += 1
    if is_prime:
        counter["prime"] += 1
    else:
        counter["squarefree_composite"] += 1


def share(counter: Counter) -> float:
    return counter["prime"] / counter["total"] if counter["total"] else 0.0


def collect_window(
    fold: Fold,
    spf: list[int],
    is_squarefree: bytearray,
    q_maps: dict[int, list[int]],
    inv2_maps: dict[int, list[int]],
) -> dict[str, dict[object, Counter]]:
    counts: dict[str, dict[object, Counter]] = {domain.name: defaultdict(Counter) for domain in DOMAINS}
    for n in range(fold.start, fold.end):
        is_prime = spf[n] == n
        if not is_prime and not is_squarefree[n]:
            continue
        for domain in DOMAINS:
            key = domain_key(domain, n, spf, q_maps, inv2_maps)
            if key is None:
                continue
            update(counts[domain.name][key], is_prime)
    return counts


def train_scores(counts: dict[object, Counter], min_total: int) -> tuple[dict[object, float], float]:
    global_counter = Counter()
    for counter in counts.values():
        global_counter.update(counter)
    baseline = share(global_counter)
    scores = {
        key: share(counter) - baseline
        for key, counter in counts.items()
        if counter["total"] >= min_total
    }
    return scores, baseline


def weighted_bucket(rows: list[tuple[float, Counter]], fraction: float, reverse: bool) -> float:
    ordered = sorted(rows, key=lambda item: item[0], reverse=reverse)
    total = sum(counter["total"] for _, counter in ordered)
    if total == 0:
        return 0.0
    target = max(1.0, total * fraction)
    used = 0.0
    positives = 0.0
    for _, counter in ordered:
        if used >= target:
            break
        take = min(counter["total"], target - used)
        positives += take * share(counter)
        used += take
    return positives / used if used else 0.0


def evaluate(counts: dict[object, Counter], scores: dict[object, float]) -> dict[str, float]:
    covered = Counter()
    by_score: dict[float, Counter] = defaultdict(Counter)
    total = Counter()
    for key, counter in counts.items():
        total.update(counter)
        if key not in scores:
            continue
        covered.update(counter)
        by_score[scores[key]].update(counter)
    rows = list(by_score.items())
    baseline = share(covered)
    top = weighted_bucket(rows, TOP_FRACTION, True)
    bottom = weighted_bucket(rows, TOP_FRACTION, False)
    return {
        "total": float(total["total"]),
        "covered": float(covered["total"]),
        "coverage": covered["total"] / total["total"] if total["total"] else 0.0,
        "prime_total": float(total["prime"]),
        "sq_comp_total": float(total["squarefree_composite"]),
        "covered_baseline": baseline,
        "top": top,
        "bottom": bottom,
        "spread": top - bottom,
    }


def non_anchor_summary(counts: dict[object, Counter]) -> dict[str, float]:
    anchor = counts.get(1, Counter())
    outside = Counter()
    for key, counter in counts.items():
        if key == 1:
            continue
        outside.update(counter)
    total = Counter()
    total.update(anchor)
    total.update(outside)
    return {
        "anchor_prime": float(anchor["prime"]),
        "anchor_sq_comp": float(anchor["squarefree_composite"]),
        "outside_prime": float(outside["prime"]),
        "outside_sq_comp": float(outside["squarefree_composite"]),
        "anchor_prime_share": anchor["prime"] / total["prime"] if total["prime"] else 0.0,
        "outside_prime_share": outside["prime"] / total["prime"] if total["prime"] else 0.0,
        "anchor_sq_comp_share": anchor["squarefree_composite"] / total["squarefree_composite"] if total["squarefree_composite"] else 0.0,
    }


def mean(values: list[float]) -> float:
    return sum(values) / len(values) if values else 0.0


def aggregate(rows: list[dict[str, float]]) -> dict[str, float]:
    return {
        "mean_coverage": mean([row["coverage"] for row in rows]),
        "mean_baseline": mean([row["covered_baseline"] for row in rows]),
        "mean_top": mean([row["top"] for row in rows]),
        "mean_bottom": mean([row["bottom"] for row in rows]),
        "mean_spread": mean([row["spread"] for row in rows]),
        "min_spread": min([row["spread"] for row in rows]) if rows else 0.0,
        "max_spread": max([row["spread"] for row in rows]) if rows else 0.0,
        "inversions": float(sum(1 for row in rows if row["spread"] < 0)),
    }


def build_report(
    all_folds: list[Fold],
    train: Fold,
    test_folds: list[Fold],
    scores: dict[str, dict[object, float]],
    train_baselines: dict[str, float],
    fold_rows: dict[str, list[dict[str, float]]],
    non_anchor_rows: dict[str, list[dict[str, float]]],
) -> str:
    summary = {domain.name: aggregate(fold_rows[domain.name]) for domain in DOMAINS}
    best = max(summary, key=lambda name: summary[name]["mean_spread"])

    lines: list[str] = []
    lines.append("# Holdout M2310 q2 Cofactor com Controles Naturais")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.")
    lines.append("> Assistencia tecnica: Codex, organizando validacao computacional e documentacao.")
    lines.append("> Validacao: `../codigos/holdout_q2_cofactor_com_controles.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Protocolo")
    lines.append("")
    lines.append(f"- Limite: `{LIMIT}`.")
    lines.append(f"- Corte: `{CUTOFF}`.")
    lines.append(f"- Janela: `{WINDOW}`.")
    lines.append(f"- Treino: `{train.name}`.")
    lines.append(f"- Testes externos: `{len(test_folds)}` janelas seguintes.")
    lines.append("- Rotulo: `primo` contra `squarefree composto`.")
    lines.append("- Avaliacao: topo 10% contra fundo 10% pelo score aprendido no treino.")
    lines.append("")
    lines.append("## Resumo")
    lines.append("")
    lines.append("| dominio | celulas treino | baseline treino | cobertura media | baseline teste | top 10% | bottom 10% | spread medio | min spread | max spread | inversoes |")
    lines.append("|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|")
    for domain in DOMAINS:
        s = summary[domain.name]
        lines.append(
            f"| {domain.name} | {len(scores[domain.name])} | {train_baselines[domain.name]:.6f} | "
            f"{s['mean_coverage']:.6f} | {s['mean_baseline']:.6f} | {s['mean_top']:.6f} | "
            f"{s['mean_bottom']:.6f} | {s['mean_spread']:.6f} | {s['min_spread']:.6f} | "
            f"{s['max_spread']:.6f} | {int(s['inversions'])} |"
        )
    lines.append("")
    lines.append("## Classe 1 em q2 cofactor nos testes")
    lines.append("")
    lines.append("| dominio | primos na classe 1 | sq comps na classe 1 | primos fora da classe 1 | sq comps fora da classe 1 | share primos classe 1 | share sq classe 1 |")
    lines.append("|---|---:|---:|---:|---:|---:|---:|")
    for domain in DOMAINS:
        if domain.kind != "q2_cofactor":
            continue
        rows = non_anchor_rows[domain.name]
        lines.append(
            f"| {domain.name} | {sum(row['anchor_prime'] for row in rows):.0f} | "
            f"{sum(row['anchor_sq_comp'] for row in rows):.0f} | {sum(row['outside_prime'] for row in rows):.0f} | "
            f"{sum(row['outside_sq_comp'] for row in rows):.0f} | "
            f"{mean([row['anchor_prime_share'] for row in rows]):.6f} | "
            f"{mean([row['anchor_sq_comp_share'] for row in rows]):.6f} |"
        )
    lines.append("")
    lines.append("## Detalhe por janela")
    lines.append("")
    for idx, fold in enumerate(test_folds, start=1):
        lines.append(f"### Teste {idx}: {fold.name}")
        lines.append("")
        lines.append("| dominio | cobertura | baseline | top 10% | bottom 10% | spread |")
        lines.append("|---|---:|---:|---:|---:|---:|")
        for domain in DOMAINS:
            row = fold_rows[domain.name][idx - 1]
            lines.append(
                f"| {domain.name} | {row['coverage']:.6f} | {row['covered_baseline']:.6f} | "
                f"{row['top']:.6f} | {row['bottom']:.6f} | {row['spread']:.6f} |"
            )
        lines.append("")
    lines.append("## Leitura computacional")
    lines.append("")
    lines.append(f"- Melhor spread medio: `{best}`.")
    lines.append("- `q2 cofactor` deve ser lido como classificador composicional porque a classe `1` captura os primos via `SPF(n)=n`.")
    lines.append("- Nos testes externos, a massa de primos fora da classe `1` em `q2 cofactor` deve ser zero; se for, o ganho nao e uma micro-assinatura distribuida.")
    lines.append("- `Q210` e `Q2310` continuam como controles naturais porque nao usam `SPF`.")
    lines.append("")
    lines.append("## Conclusao")
    lines.append("")
    lines.append("O holdout testa se o sinal aprendido em uma janela transfere para janelas externas. Se `q2 cofactor` permanece alto, isso confirma estabilidade operacional do detector composicional; se a classe `1` concentra todos os primos, a interpretacao correta continua sendo fatoracao/composicao, nao dominio natural puro.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    spf = sieve_spf(LIMIT)
    is_squarefree = squarefree_flags(LIMIT, spf)
    modules = {domain.module for domain in DOMAINS}
    q_maps = {module: q_lookup(module) for module in modules}
    inv2_maps = {module: inv_square_lookup(module) for module in modules}

    all_folds = folds()
    train = all_folds[0]
    test_folds = all_folds[1:]

    train_counts = collect_window(train, spf, is_squarefree, q_maps, inv2_maps)
    scores: dict[str, dict[object, float]] = {}
    train_baselines: dict[str, float] = {}
    for domain in DOMAINS:
        domain_scores, baseline = train_scores(train_counts[domain.name], MIN_TOTAL[domain.name])
        scores[domain.name] = domain_scores
        train_baselines[domain.name] = baseline

    fold_rows: dict[str, list[dict[str, float]]] = {domain.name: [] for domain in DOMAINS}
    non_anchor_rows: dict[str, list[dict[str, float]]] = {domain.name: [] for domain in DOMAINS}
    for fold in test_folds:
        counts = collect_window(fold, spf, is_squarefree, q_maps, inv2_maps)
        for domain in DOMAINS:
            fold_rows[domain.name].append(evaluate(counts[domain.name], scores[domain.name]))
            if domain.kind == "q2_cofactor":
                non_anchor_rows[domain.name].append(non_anchor_summary(counts[domain.name]))

    report = build_report(all_folds, train, test_folds, scores, train_baselines, fold_rows, non_anchor_rows)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / "holdout_q2_cofactor_com_controles_2026-05-10.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
