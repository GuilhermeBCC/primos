#!/usr/bin/env python3
"""
Testa residual_corrigido_p2 condicionado por gaps, hiperplanos parciais e carry.

Pergunta:
  As features locais explicam o residual corrigido p2 melhor que o controle
  atual por densidade local de primos?

Metodo:
  - usa Q2310 como dominio-base de equilibrio;
  - divide [24.000, 30.000.000) em sub-blocos de 300.000;
  - calcula o mesmo residual corrigido p2 da frente anterior;
  - calcula features locais por sub-bloco:
      gap_anterior, gap_posterior, gap_medio_subbloco,
      load_Q, dead_Q, collision_Q e carry_Q2310;
  - ajusta modelos lineares vetoriais por fold;
  - compara contra baseline sem condicionamento e densidade_local isolada.

Uso:
  python3 nova_pesquisa/pesquisas/dominios_primoriais_amplos/codigos/testar_residual_p2_features_locais.py
"""

from __future__ import annotations

from collections import Counter
from math import gcd, isqrt, sqrt
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"

LIMIT = 30_000_000
CUTOFF = 24_000
SUBBLOCK = 300_000
MODULE = 2310
Q_CUT = 223
RIDGE = 1e-8

MODEL_DEFS = [
    ("densidade_local", ("prime_density",)),
    ("gaps", ("gap_anterior", "gap_posterior", "gap_medio_subbloco")),
    ("hiperplanos", ("load_Q", "dead_Q", "collision_Q")),
    ("carry", ("carry_Q2310",)),
    ("gaps_hiperplanos", ("gap_anterior", "gap_posterior", "gap_medio_subbloco", "load_Q", "dead_Q", "collision_Q")),
    (
        "features_completas",
        (
            "gap_anterior",
            "gap_posterior",
            "gap_medio_subbloco",
            "load_Q",
            "dead_Q",
            "collision_Q",
            "carry_Q2310",
        ),
    ),
]


def sieve(limit: int) -> tuple[list[int], bytearray, bytearray]:
    is_prime = bytearray(b"\x01") * (limit + 1)
    is_prime[0:2] = b"\x00\x00"
    for p in range(2, isqrt(limit) + 1):
        if is_prime[p]:
            start = p * p
            is_prime[start : limit + 1 : p] = b"\x00" * (((limit - start) // p) + 1)

    is_squarefree = bytearray(b"\x01") * (limit + 1)
    is_squarefree[0] = 0
    for p in range(2, isqrt(limit) + 1):
        if is_prime[p]:
            sq = p * p
            is_squarefree[sq : limit + 1 : sq] = b"\x00" * (((limit - sq) // sq) + 1)

    primes = [n for n in range(2, limit + 1) if is_prime[n]]
    return primes, is_prime, is_squarefree


def q_lookup(module: int) -> list[int]:
    lookup = [-1] * module
    for r in range(module):
        if gcd(r, module) == 1:
            lookup[r] = (r * r) % module
    return lookup


def q_cells(lookup: list[int]) -> tuple[int, ...]:
    return tuple(sorted({cell for cell in lookup if cell >= 0}))


def unit_spokes(module: int) -> list[int]:
    return [r for r in range(module) if gcd(r, module) == 1]


def subblocks() -> list[tuple[int, int, str]]:
    out = []
    lo = CUTOFF
    while lo < LIMIT:
        hi = min(lo + SUBBLOCK, LIMIT)
        out.append((lo, hi, f"{lo}_{hi}"))
        lo = hi
    return out


def observed_counts(
    lo: int,
    hi: int,
    lookup: list[int],
    module: int,
    is_prime: bytearray,
    is_squarefree: bytearray,
) -> dict[str, Counter]:
    counts = {
        "base": Counter(),
        "prime": Counter(),
        "sq_comp": Counter(),
        "non_sq": Counter(),
    }
    for n in range(lo, hi):
        cell = lookup[n % module]
        if cell < 0:
            continue
        counts["base"][cell] += 1
        if is_prime[n]:
            counts["prime"][cell] += 1
        elif is_squarefree[n]:
            counts["sq_comp"][cell] += 1
        else:
            counts["non_sq"][cell] += 1
    return counts


def predicted_p2_counts(
    lo: int,
    hi: int,
    module: int,
    lookup: list[int],
    cells: tuple[int, ...],
    base: Counter,
    primes: list[int],
) -> Counter:
    survival = {cell: 1.0 for cell in cells}
    max_p = isqrt(hi - 1)
    for p in primes:
        if p > max_p:
            break
        if module % p == 0:
            continue
        sq = p * p
        start = ((lo + sq - 1) // sq) * sq
        if start >= hi:
            continue
        hits = Counter()
        for n in range(start, hi, sq):
            cell = lookup[n % module]
            if cell >= 0:
                hits[cell] += 1
        for cell, hit_count in hits.items():
            if base[cell]:
                survival[cell] *= 1 - min(1.0, hit_count / base[cell])
    return Counter({cell: base[cell] * (1 - survival[cell]) for cell in cells})


def build_partial_signature(primes: list[int], module: int, q_cut: int, max_giro: int) -> dict[str, list[int]]:
    spokes = unit_spokes(module)
    load = [0] * (max_giro + 1)
    masks = [0] * (max_giro + 1)
    if q_cut <= 11:
        return {"load": load, "dead": load[:], "collision": load[:]}

    for q in primes:
        if q <= 11:
            continue
        if q > q_cut:
            break
        inv_w = pow(module, -1, q)
        for idx, r in enumerate(spokes):
            h = (-r * inv_w) % q
            g_min = max(1, (q * q - r + module - 1) // module)
            g = h
            if g < g_min:
                g += ((g_min - g + q - 1) // q) * q
            while g <= max_giro:
                load[g] += 1
                masks[g] |= 1 << idx
                g += q

    dead = [mask.bit_count() for mask in masks]
    collision = [load[g] - dead[g] for g in range(max_giro + 1)]
    return {"load": load, "dead": dead, "collision": collision}


def prime_gap_features(lo: int, hi: int, primes: list[int]) -> dict[str, float]:
    left = lower_bound(primes, lo)
    right = lower_bound(primes, hi)
    inside = primes[left:right]
    if not inside:
        return {
            "gap_anterior": 0.0,
            "gap_posterior": 0.0,
            "gap_medio_subbloco": 0.0,
            "carry_Q2310": 0.0,
        }

    prev_gaps = []
    next_gaps = []
    local_gaps = []
    carries = []
    for idx in range(left, right):
        p = primes[idx]
        if idx > 0:
            prev_gaps.append(p - primes[idx - 1])
        if idx + 1 < len(primes):
            nxt = primes[idx + 1]
            next_gaps.append(nxt - p)
            if nxt < hi:
                local_gaps.append(nxt - p)
            carries.append(1.0 if p // MODULE != nxt // MODULE else 0.0)

    return {
        "gap_anterior": mean(prev_gaps),
        "gap_posterior": mean(next_gaps),
        "gap_medio_subbloco": mean(local_gaps if local_gaps else next_gaps),
        "carry_Q2310": mean(carries),
    }


def lower_bound(values: list[int], target: int) -> int:
    lo = 0
    hi = len(values)
    while lo < hi:
        mid = (lo + hi) // 2
        if values[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo


def mean(values: list[float] | list[int]) -> float:
    return sum(values) / len(values) if values else 0.0


def distribution(counter: Counter, cells: tuple[int, ...]) -> dict[int, float]:
    total = sum(counter[cell] for cell in cells)
    if total == 0:
        return {cell: 0.0 for cell in cells}
    return {cell: counter[cell] / total for cell in cells}


def vec_sub(a: dict[int, float], b: dict[int, float]) -> dict[int, float]:
    return {cell: a[cell] - b[cell] for cell in a}


def vec_scale(a: dict[int, float], factor: float) -> dict[int, float]:
    return {cell: value * factor for cell, value in a.items()}


def vec_dot(a: dict[int, float], b: dict[int, float]) -> float:
    return sum(a[cell] * b[cell] for cell in a)


def vec_norm(a: dict[int, float]) -> float:
    return sqrt(sum(value * value for value in a.values()))


def vec_l1_half(a: dict[int, float]) -> float:
    return 0.5 * sum(abs(value) for value in a.values())


def cosine(a: dict[int, float], b: dict[int, float]) -> float:
    den = vec_norm(a) * vec_norm(b)
    if den == 0:
        return 0.0
    return vec_dot(a, b) / den


def merge_counts(records: list[dict[str, object]]) -> dict[str, Counter]:
    total = {
        "base": Counter(),
        "prime": Counter(),
        "sq_comp": Counter(),
        "non_sq": Counter(),
        "pred_p2": Counter(),
    }
    for record in records:
        counts = record["counts"]
        for key in total:
            total[key].update(counts[key])
    return total


def fit_alpha(records: list[dict[str, object]], cells: tuple[int, ...]) -> float:
    total_counts = merge_counts(records)
    base_dist = distribution(total_counts["base"], cells)
    prime_raw = vec_sub(distribution(total_counts["prime"], cells), distribution(total_counts["sq_comp"], cells))
    p2_response = vec_sub(distribution(total_counts["pred_p2"], cells), base_dist)
    den = vec_dot(p2_response, p2_response)
    return vec_dot(prime_raw, p2_response) / den if den else 0.0


def corrected_vector(record: dict[str, object], cells: tuple[int, ...], alpha: float) -> dict[int, float]:
    counts = record["counts"]
    base_dist = distribution(counts["base"], cells)
    prime_raw = vec_sub(distribution(counts["prime"], cells), distribution(counts["sq_comp"], cells))
    p2_response = vec_sub(distribution(counts["pred_p2"], cells), base_dist)
    return vec_sub(prime_raw, vec_scale(p2_response, alpha))


def solve_linear(a_in: list[list[float]], b_in: list[float]) -> list[float]:
    n = len(b_in)
    a = [row[:] for row in a_in]
    b = b_in[:]
    for col in range(n):
        pivot = max(range(col, n), key=lambda r: abs(a[r][col]))
        a[col], a[pivot] = a[pivot], a[col]
        b[col], b[pivot] = b[pivot], b[col]
        div = a[col][col]
        if abs(div) < 1e-18:
            div = 1e-18
        for j in range(col, n):
            a[col][j] /= div
        b[col] /= div
        for r in range(n):
            if r == col:
                continue
            factor = a[r][col]
            for j in range(col, n):
                a[r][j] -= factor * a[col][j]
            b[r] -= factor * b[col]
    return b


def fit_model(
    train: list[dict[str, object]],
    cells: tuple[int, ...],
    feature_keys: tuple[str, ...],
    alpha: float,
) -> dict[str, object]:
    stats = {}
    for key in feature_keys:
        vals = [record["features"][key] for record in train]
        mu = mean(vals)
        var = mean([(value - mu) * (value - mu) for value in vals])
        stats[key] = (mu, sqrt(var) if var > 0 else 1.0)

    rows = []
    for record in train:
        features = record["features"]
        rows.append([1.0] + [(features[key] - stats[key][0]) / stats[key][1] for key in feature_keys])

    cols = len(feature_keys) + 1
    xtx = [[0.0 for _ in range(cols)] for _ in range(cols)]
    for row in rows:
        for i in range(cols):
            for j in range(cols):
                xtx[i][j] += row[i] * row[j]
    for i in range(1, cols):
        xtx[i][i] += RIDGE

    weights_by_cell = {}
    targets = [corrected_vector(record, cells, alpha) for record in train]
    for cell in cells:
        xty = [0.0 for _ in range(cols)]
        for row, target in zip(rows, targets):
            y = target[cell]
            for i in range(cols):
                xty[i] += row[i] * y
        weights_by_cell[cell] = solve_linear(xtx, xty)

    return {"feature_keys": feature_keys, "stats": stats, "weights_by_cell": weights_by_cell}


def predict_vector(model: dict[str, object], record: dict[str, object], cells: tuple[int, ...]) -> dict[int, float]:
    feature_keys = model["feature_keys"]
    stats = model["stats"]
    features = record["features"]
    row = [1.0] + [(features[key] - stats[key][0]) / stats[key][1] for key in feature_keys]
    out = {}
    for cell in cells:
        weights = model["weights_by_cell"][cell]
        out[cell] = sum(w * x for w, x in zip(weights, row))
    return out


def mean_vector(records: list[dict[str, object]], cells: tuple[int, ...], alpha: float) -> dict[int, float]:
    vectors = [corrected_vector(record, cells, alpha) for record in records]
    return {cell: mean([vector[cell] for vector in vectors]) for cell in cells}


def evaluate_split(
    train: list[dict[str, object]],
    test: list[dict[str, object]],
    cells: tuple[int, ...],
    feature_keys: tuple[str, ...],
) -> dict[str, float]:
    alpha = fit_alpha(train, cells)
    baseline = mean_vector(train, cells, alpha)
    model = fit_model(train, cells, feature_keys, alpha)

    baseline_distances = []
    model_distances = []
    model_cosines = []
    actual_amplitudes = []
    for record in test:
        actual = corrected_vector(record, cells, alpha)
        pred = predict_vector(model, record, cells)
        baseline_distances.append(vec_l1_half(vec_sub(actual, baseline)))
        model_distances.append(vec_l1_half(vec_sub(actual, pred)))
        model_cosines.append(cosine(actual, pred))
        actual_amplitudes.append(vec_l1_half(actual))

    baseline_distance = mean(baseline_distances)
    model_distance = mean(model_distances)
    return {
        "alpha": alpha,
        "baseline_distance": baseline_distance,
        "model_distance": model_distance,
        "improvement_pct": (1 - model_distance / baseline_distance) * 100 if baseline_distance else 0.0,
        "mean_cosine": mean(model_cosines),
        "mean_actual_amplitude": mean(actual_amplitudes),
    }


def kfold_splits(records: list[dict[str, object]], folds: int) -> list[tuple[list[dict[str, object]], list[dict[str, object]]]]:
    n = len(records)
    out = []
    for fold in range(folds):
        start = fold * n // folds
        end = (fold + 1) * n // folds
        test = records[start:end]
        train = records[:start] + records[end:]
        out.append((train, test))
    return out


def summarize_evaluations(values: list[dict[str, float]]) -> dict[str, float]:
    return {
        "baseline_distance": mean([value["baseline_distance"] for value in values]),
        "model_distance": mean([value["model_distance"] for value in values]),
        "improvement_pct": mean([value["improvement_pct"] for value in values]),
        "mean_cosine": mean([value["mean_cosine"] for value in values]),
        "mean_actual_amplitude": mean([value["mean_actual_amplitude"] for value in values]),
        "alpha_mean": mean([value["alpha"] for value in values]),
    }


def build_records(primes: list[int], is_prime: bytearray, is_squarefree: bytearray) -> tuple[list[dict[str, object]], tuple[int, ...]]:
    lookup = q_lookup(MODULE)
    cells = q_cells(lookup)
    blocks = subblocks()
    max_giro = LIMIT // MODULE + 2
    signature = build_partial_signature(primes, MODULE, Q_CUT, max_giro)

    records = []
    for lo, hi, label in blocks:
        counts = observed_counts(lo, hi, lookup, MODULE, is_prime, is_squarefree)
        counts["pred_p2"] = predicted_p2_counts(lo, hi, MODULE, lookup, cells, counts["base"], primes)
        eligible = sum(counts["base"].values())
        g0 = lo // MODULE
        g1 = (hi - 1) // MODULE
        giros = range(g0, g1 + 1)
        gap_features = prime_gap_features(lo, hi, primes)
        features = {
            "prime_density": sum(counts["prime"].values()) / eligible if eligible else 0.0,
            "gap_anterior": gap_features["gap_anterior"],
            "gap_posterior": gap_features["gap_posterior"],
            "gap_medio_subbloco": gap_features["gap_medio_subbloco"],
            "load_Q": mean([signature["load"][g] for g in giros]),
            "dead_Q": mean([signature["dead"][g] for g in giros]),
            "collision_Q": mean([signature["collision"][g] for g in giros]),
            "carry_Q2310": gap_features["carry_Q2310"],
        }
        records.append(
            {
                "label": label,
                "lo": lo,
                "hi": hi,
                "counts": counts,
                "features": features,
            }
        )
    return records, cells


def feature_summary(records: list[dict[str, object]]) -> dict[str, dict[str, float]]:
    keys = MODEL_DEFS[-1][1] + ("prime_density",)
    out = {}
    for key in keys:
        vals = [record["features"][key] for record in records]
        out[key] = {
            "min": min(vals),
            "mean": mean(vals),
            "max": max(vals),
        }
    return out


def build_report(
    records: list[dict[str, object]],
    cells: tuple[int, ...],
    holdout_results: dict[str, dict[str, float]],
    kfold_results: dict[str, dict[str, float]],
) -> str:
    lines = []
    lines.append("# Residual Corrigido p2 com Features Locais")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.")
    lines.append("> Assistencia tecnica: Codex, organizando validacao computacional e documentacao.")
    lines.append("> Validacao: `../codigos/testar_residual_p2_features_locais.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Protocolo")
    lines.append("")
    lines.append(f"- Dominio: `Q{MODULE}`.")
    lines.append(f"- Limite: `{LIMIT}`.")
    lines.append(f"- Corte: `{CUTOFF}`.")
    lines.append(f"- Sub-bloco: `{SUBBLOCK}`.")
    lines.append(f"- Sub-blocos: `{len(records)}`.")
    lines.append(f"- Classes quadraticas: `{len(cells)}`.")
    lines.append(f"- Hiperplanos parciais: primos `q` com `11 < q <= {Q_CUT}`.")
    lines.append("- Alvo: vetor `residual_corrigido_p2` por sub-bloco.")
    lines.append("- Comparacao: baseline sem condicionamento, `densidade_local` isolada e features locais.")
    lines.append("- Validacao: holdout temporal 70/30 e k-fold por 5 blocos contiguos.")
    lines.append("")
    lines.append("## Features medidas")
    lines.append("")
    lines.append("| feature | min | media | max |")
    lines.append("|---|---:|---:|---:|")
    for key, stats in feature_summary(records).items():
        lines.append(f"| `{key}` | {stats['min']:.6f} | {stats['mean']:.6f} | {stats['max']:.6f} |")
    lines.append("")
    lines.append("## Holdout temporal 70/30")
    lines.append("")
    lines.append("| modelo | features | baseline dist | modelo dist | ganho dist | cos medio | amp alvo | alpha |")
    lines.append("|---|---|---:|---:|---:|---:|---:|---:|")
    for name, keys in MODEL_DEFS:
        result = holdout_results[name]
        lines.append(
            f"| `{name}` | `{', '.join(keys)}` | {result['baseline_distance']:.6f} | "
            f"{result['model_distance']:.6f} | {result['improvement_pct']:.2f}% | "
            f"{result['mean_cosine']:.6f} | {result['mean_actual_amplitude']:.6f} | {result['alpha']:.6f} |"
        )
    lines.append("")
    lines.append("## K-fold por blocos")
    lines.append("")
    lines.append("| modelo | baseline dist | modelo dist | ganho dist medio | cos medio | amp alvo | alpha medio |")
    lines.append("|---|---:|---:|---:|---:|---:|---:|")
    for name, _keys in MODEL_DEFS:
        result = kfold_results[name]
        lines.append(
            f"| `{name}` | {result['baseline_distance']:.6f} | {result['model_distance']:.6f} | "
            f"{result['improvement_pct']:.2f}% | {result['mean_cosine']:.6f} | "
            f"{result['mean_actual_amplitude']:.6f} | {result['alpha_mean']:.6f} |"
        )
    lines.append("")
    lines.append("## Comparacao contra controle anterior")
    lines.append("")
    lines.append("Controle anterior por tercis de densidade local em `Q2310`:")
    lines.append("")
    lines.append("```text")
    lines.append("cos condicionado = 0.107385")
    lines.append("dist condicionada = 0.015560")
    lines.append("```")
    lines.append("")
    density = kfold_results["densidade_local"]
    full = kfold_results["features_completas"]
    lines.append("Nesta validacao, a comparacao principal e feita por reducao de distancia preditiva do vetor residual:")
    lines.append("")
    lines.append("```text")
    lines.append(f"densidade_local:    ganho = {density['improvement_pct']:.2f}% ; cos = {density['mean_cosine']:.6f}")
    lines.append(f"features_completas: ganho = {full['improvement_pct']:.2f}% ; cos = {full['mean_cosine']:.6f}")
    lines.append("```")
    lines.append("")
    lines.append("## Leitura computacional")
    lines.append("")
    best_name = min(kfold_results, key=lambda key: kfold_results[key]["model_distance"])
    best = kfold_results[best_name]
    density_gain = kfold_results["densidade_local"]["improvement_pct"]
    full_gain = kfold_results["features_completas"]["improvement_pct"]
    lines.append(f"- Melhor modelo por k-fold: `{best_name}` com distancia `{best['model_distance']:.6f}` e ganho `{best['improvement_pct']:.2f}%`.")
    lines.append(f"- Densidade local isolada teve ganho `{density_gain:.2f}%`.")
    lines.append(f"- Features completas tiveram ganho `{full_gain:.2f}%`.")
    if full_gain > density_gain:
        lines.append("- As features locais explicam mais residual que a densidade local isolada neste desenho experimental.")
    else:
        lines.append("- As features locais nao superaram a densidade local isolada neste desenho experimental.")
    lines.append("- Se o ganho vier principalmente de `hiperplanos` ou `gaps_hiperplanos`, o residual restante deve ser tratado como geometria local do crivo, nao como efeito escalar de densidade.")
    lines.append("")
    lines.append("## Conclusao operacional")
    lines.append("")
    if full_gain > density_gain and full_gain > 0:
        lines.append("O residual corrigido p2 respondeu melhor a features locais do que ao controle por densidade local. Isso sustenta a linha de que o residual restante combina gaps e assinatura parcial de hiperplanos.")
    elif density_gain > 0:
        lines.append("O controle por densidade local ainda foi mais competitivo. As features locais devem ser refinadas antes de promover a explicacao como mecanismo principal.")
    else:
        lines.append("Nenhum condicionador testado reduziu a distancia de modo consistente. O proximo teste deve mudar a escala ou trocar a representacao do alvo.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    primes, is_prime, is_squarefree = sieve(LIMIT)
    records, cells = build_records(primes, is_prime, is_squarefree)
    split = int(len(records) * 0.7)
    train = records[:split]
    test = records[split:]

    holdout_results = {
        name: evaluate_split(train, test, cells, keys)
        for name, keys in MODEL_DEFS
    }

    folds = kfold_splits(records, 5)
    kfold_results = {}
    for name, keys in MODEL_DEFS:
        values = [evaluate_split(fold_train, fold_test, cells, keys) for fold_train, fold_test in folds]
        kfold_results[name] = summarize_evaluations(values)

    report = build_report(records, cells, holdout_results, kfold_results)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / "residual_p2_features_locais_2026-05-10.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
