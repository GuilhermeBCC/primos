#!/usr/bin/env python3
"""
Classificador experimental por ranking de portais.

Treina scores em uma janela inicial e testa em uma janela posterior:
  treino: [2, TRAIN_END]
  teste:  [TRAIN_END + 1, LIMIT]

Para cada composto coprimo ao modulo M, o score de uma regiao e a fracao de
semiprimos observada no treino para a chave escolhida:
  ordered   -> (q, (SPF mod M, cofactor mod M))
  unordered -> (q, sorted(SPF mod M, cofactor mod M))
  spf       -> (q, SPF mod M)

Uso:
  python3 classificador_portais_holdout.py [LIMIT] [TRAIN_END]

Padrao:
  LIMIT=10000000, TRAIN_END=5000000.
"""

from __future__ import annotations

from collections import Counter, defaultdict
from dataclasses import dataclass
from pathlib import Path
import sys

from analise_cruzada_quadratico_produto import (
    MODULES,
    omega_with_multiplicity,
    sieve_spf,
    sorted_pair,
    units,
)


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
DEFAULT_LIMIT = 10_000_000
DEFAULT_TRAIN_END = 5_000_000
FEATURES = ("ordered", "unordered", "spf")
MIN_TOTAL = {
    30: {"ordered": 2_000, "unordered": 2_000, "spf": 5_000},
    210: {"ordered": 500, "unordered": 500, "spf": 2_000},
    2310: {"ordered": 100, "unordered": 100, "spf": 500},
}


@dataclass(frozen=True)
class EvalRow:
    m: int
    feature: str
    min_total: int
    train_cells: int
    train_baseline: float
    test_total: int
    covered_total: int
    coverage: float
    covered_baseline: float
    top_share: float
    bottom_share: float
    top_lift: float
    bottom_lift: float
    spread: float
    best_key: object
    worst_key: object


def update(counter: Counter, is_semiprime: bool) -> None:
    counter["total"] += 1
    if is_semiprime:
        counter["semiprime"] += 1
    else:
        counter["composite_3plus"] += 1


def feature_key(kind: str, q: int, p_mod: int, cofactor_mod: int) -> object:
    if kind == "ordered":
        return (q, (p_mod, cofactor_mod))
    if kind == "unordered":
        return (q, sorted_pair(p_mod, cofactor_mod))
    if kind == "spf":
        return (q, p_mod)
    raise ValueError(f"Feature desconhecida: {kind}")


def iter_records(start: int, end: int, m: int, spf: list[int], is_prime: list[bool]):
    unit_set = set(units(m))
    for n in range(start, end + 1):
        target = n % m
        if target not in unit_set or is_prime[n]:
            continue
        p = spf[n]
        cofactor = n // p
        q = (target * target) % m
        is_semiprime = omega_with_multiplicity(n, spf) == 2
        yield q, p % m, cofactor % m, is_semiprime


def share(counter: Counter) -> float:
    total = counter["total"]
    return counter["semiprime"] / total if total else 0.0


def weighted_bucket(rows: list[tuple[float, Counter]], fraction: float, reverse: bool) -> float:
    ordered = sorted(rows, key=lambda row: row[0], reverse=reverse)
    total = sum(counter["total"] for _, counter in ordered)
    if total == 0:
        return 0.0
    target = max(1.0, total * fraction)
    used = 0.0
    semiprimes = 0.0
    for _, counter in ordered:
        if used >= target:
            break
        take = min(counter["total"], target - used)
        semiprimes += take * share(counter)
        used += take
    return semiprimes / used if used else 0.0


def analyze_feature(
    m: int,
    feature: str,
    train_end: int,
    limit: int,
    spf: list[int],
    is_prime: list[bool],
) -> EvalRow:
    min_total = MIN_TOTAL[m][feature]
    train_global: Counter = Counter()
    train: dict[object, Counter] = defaultdict(Counter)

    for q, p_mod, cofactor_mod, is_semiprime in iter_records(2, train_end, m, spf, is_prime):
        key = feature_key(feature, q, p_mod, cofactor_mod)
        update(train_global, is_semiprime)
        update(train[key], is_semiprime)

    scores = {
        key: share(counter)
        for key, counter in train.items()
        if counter["total"] >= min_total
    }

    test_global: Counter = Counter()
    test_covered: Counter = Counter()
    by_score: dict[object, Counter] = defaultdict(Counter)
    for q, p_mod, cofactor_mod, is_semiprime in iter_records(train_end + 1, limit, m, spf, is_prime):
        key = feature_key(feature, q, p_mod, cofactor_mod)
        update(test_global, is_semiprime)
        if key in scores:
            update(test_covered, is_semiprime)
            update(by_score[key], is_semiprime)

    scored_rows = [(scores[key], counter) for key, counter in by_score.items()]
    covered_baseline = share(test_covered)
    top_share = weighted_bucket(scored_rows, 0.10, reverse=True)
    bottom_share = weighted_bucket(scored_rows, 0.10, reverse=False)
    best_key = max(scores, key=scores.get) if scores else "-"
    worst_key = min(scores, key=scores.get) if scores else "-"

    return EvalRow(
        m=m,
        feature=feature,
        min_total=min_total,
        train_cells=len(scores),
        train_baseline=share(train_global),
        test_total=test_global["total"],
        covered_total=test_covered["total"],
        coverage=test_covered["total"] / test_global["total"] if test_global["total"] else 0.0,
        covered_baseline=covered_baseline,
        top_share=top_share,
        bottom_share=bottom_share,
        top_lift=top_share - covered_baseline,
        bottom_lift=bottom_share - covered_baseline,
        spread=top_share - bottom_share,
        best_key=best_key,
        worst_key=worst_key,
    )


def fmt_key(key: object) -> str:
    return str(key).replace("|", "/")


def markdown(limit: int, train_end: int, rows: list[EvalRow]) -> str:
    lines: list[str] = []
    lines.append("# Classificador Holdout por Portais")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validação: `../codigos/classificador_portais_holdout.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Escopo")
    lines.append("")
    lines.append(f"- Treino: `[2, {train_end}]`")
    lines.append(f"- Teste: `[{train_end + 1}, {limit}]`")
    lines.append("- O score de cada chave é a fração de semiprimos observada no treino.")
    lines.append("- A avaliação compara o topo 10% e o fundo 10% dos compostos cobertos no teste.")
    lines.append("- O classificador usa SPF calculado por validação; portanto mede poder de separação do domínio, não substitui fatoração.")
    lines.append("")
    lines.append("## Resultado")
    lines.append("")
    lines.append("| M | feature | min total | células treino | cobertura teste | baseline coberta | top 10% | lift top | bottom 10% | lift bottom | spread |")
    lines.append("|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|")
    for row in rows:
        lines.append(
            f"| {row.m} | {row.feature} | {row.min_total} | {row.train_cells} | "
            f"{row.coverage:.6f} | {row.covered_baseline:.6f} | {row.top_share:.6f} | "
            f"{row.top_lift:.6f} | {row.bottom_share:.6f} | {row.bottom_lift:.6f} | {row.spread:.6f} |"
        )
    lines.append("")
    lines.append("## Melhores e piores chaves no treino")
    lines.append("")
    lines.append("| M | feature | melhor chave treino | pior chave treino |")
    lines.append("|---:|---|---|---|")
    for row in rows:
        lines.append(f"| {row.m} | {row.feature} | `{fmt_key(row.best_key)}` | `{fmt_key(row.worst_key)}` |")
    lines.append("")
    lines.append("## Leitura")
    lines.append("")
    lines.append("- O teste em janela posterior mede se o ranking aprendido no treino continua útil fora da própria janela de ajuste.")
    lines.append("- Spreads positivos indicam que o topo do ranking contém mais semiprimos que o fundo dentro dos compostos cobertos.")
    lines.append("- Cobertura baixa significa que o threshold de suporte do treino está excluindo muitas chaves no teste; esse caso deve ser tratado como filtro parcial.")
    lines.append("")
    lines.append("## Próxima ação")
    lines.append("")
    lines.append("Criar versão `beta` de score composto combinando `M=30 ordered`, `M=210 spf` e `M=2310 spf`, mantendo pesos derivados apenas do treino.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    limit = int(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_LIMIT
    train_end = int(sys.argv[2]) if len(sys.argv) > 2 else DEFAULT_TRAIN_END
    if not 2 <= train_end < limit:
        raise ValueError("TRAIN_END deve ser maior ou igual a 2 e menor que LIMIT")

    spf, is_prime = sieve_spf(limit)
    rows = [
        analyze_feature(m, feature, train_end, limit, spf, is_prime)
        for m in MODULES
        for feature in FEATURES
    ]
    out = RESULTS / f"classificador_portais_holdout_train{train_end}_test{limit}_2026-05-08.md"
    out.write_text(markdown(limit, train_end, rows), encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(out.read_text(encoding="utf-8"))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
