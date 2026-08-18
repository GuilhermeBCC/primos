#!/usr/bin/env python3
"""
Testa residual_corrigido_p2 em granularidade (subbloco, classe Q2310).

Pergunta:
  Ao preservar a classe Q2310, load_Q, dead_Q, collision_Q e carries por
  classe explicam o residual melhor que densidade local?

Metodo:
  - usa Q2310;
  - divide [24.000, 30.000.000) em sub-blocos de 300.000;
  - calcula residual_corrigido_p2 por classe quadratica;
  - usa a media historica da classe no treino como baseline;
  - testa se features por classe explicam o desvio contra esse baseline;
  - valida por holdout temporal 70/30 e k-fold por blocos contiguos.

Uso:
  python3 nova_pesquisa/pesquisas/dominios_primoriais_amplos/codigos/testar_residual_p2_features_por_classe.py
"""

from __future__ import annotations

from collections import Counter, defaultdict
from math import gcd, isqrt, sqrt
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"

LIMIT = 30_000_000
CUTOFF = 24_000
SUBBLOCK = 300_000
MODULE = 2310
Q_CUT = 223
RIDGE = 1e-5

MODEL_DEFS = [
    ("densidade_bloco", ("prime_density_block",)),
    ("densidade_classe", ("prime_density_cell",)),
    ("gaps_classe", ("gap_anterior_cell", "gap_posterior_cell", "gap_medio_cell")),
    ("hiperplanos_classe", ("load_Q_cell", "dead_Q_cell", "collision_Q_cell")),
    ("carry_classe", ("carry_entrada_Q2310", "carry_saida_Q2310", "transicao_mesma_classe")),
    (
        "gaps_hiperplanos_classe",
        (
            "gap_anterior_cell",
            "gap_posterior_cell",
            "gap_medio_cell",
            "load_Q_cell",
            "dead_Q_cell",
            "collision_Q_cell",
        ),
    ),
    (
        "features_completas_classe",
        (
            "prime_density_cell",
            "gap_anterior_cell",
            "gap_posterior_cell",
            "gap_medio_cell",
            "load_Q_cell",
            "dead_Q_cell",
            "collision_Q_cell",
            "carry_entrada_Q2310",
            "carry_saida_Q2310",
            "transicao_mesma_classe",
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


def observed_counts(
    lo: int,
    hi: int,
    lookup: list[int],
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
        cell = lookup[n % MODULE]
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
        if MODULE % p == 0:
            continue
        sq = p * p
        start = ((lo + sq - 1) // sq) * sq
        if start >= hi:
            continue
        hits = Counter()
        for n in range(start, hi, sq):
            cell = lookup[n % MODULE]
            if cell >= 0:
                hits[cell] += 1
        for cell, hit_count in hits.items():
            if base[cell]:
                survival[cell] *= 1 - min(1.0, hit_count / base[cell])
    return Counter({cell: base[cell] * (1 - survival[cell]) for cell in cells})


def build_partial_signature_by_cell(
    primes: list[int],
    lookup: list[int],
    q_cut: int,
    max_giro: int,
) -> tuple[list[Counter], list[dict[int, int]], list[Counter]]:
    spokes = unit_spokes(MODULE)
    load_by_giro = [Counter() for _ in range(max_giro + 1)]
    mask_by_giro: list[dict[int, int]] = [defaultdict(int) for _ in range(max_giro + 1)]
    if q_cut <= 11:
        return load_by_giro, mask_by_giro, [Counter() for _ in range(max_giro + 1)]

    for q in primes:
        if q <= 11:
            continue
        if q > q_cut:
            break
        inv_w = pow(MODULE, -1, q)
        for idx, r in enumerate(spokes):
            cell = lookup[r]
            h = (-r * inv_w) % q
            g_min = max(1, (q * q - r + MODULE - 1) // MODULE)
            g = h
            if g < g_min:
                g += ((g_min - g + q - 1) // q) * q
            bit = 1 << idx
            while g <= max_giro:
                load_by_giro[g][cell] += 1
                mask_by_giro[g][cell] |= bit
                g += q

    collision_by_giro = [Counter() for _ in range(max_giro + 1)]
    for g in range(max_giro + 1):
        for cell, load in load_by_giro[g].items():
            collision_by_giro[g][cell] = load - mask_by_giro[g][cell].bit_count()
    return load_by_giro, mask_by_giro, collision_by_giro


def merge_counts(blocks: list[dict[str, object]]) -> dict[str, Counter]:
    total = {
        "base": Counter(),
        "prime": Counter(),
        "sq_comp": Counter(),
        "non_sq": Counter(),
        "pred_p2": Counter(),
    }
    for block in blocks:
        counts = block["counts"]
        for key in total:
            total[key].update(counts[key])
    return total


def distribution(counter: Counter, cells: tuple[int, ...]) -> dict[int, float]:
    total = sum(counter[cell] for cell in cells)
    if total == 0:
        return {cell: 0.0 for cell in cells}
    return {cell: counter[cell] / total for cell in cells}


def vec_sub(a: dict[int, float], b: dict[int, float]) -> dict[int, float]:
    return {cell: a[cell] - b[cell] for cell in a}


def vec_dot(a: dict[int, float], b: dict[int, float]) -> float:
    return sum(a[cell] * b[cell] for cell in a)


def fit_alpha(blocks: list[dict[str, object]], cells: tuple[int, ...]) -> float:
    total = merge_counts(blocks)
    base_dist = distribution(total["base"], cells)
    prime_raw = vec_sub(distribution(total["prime"], cells), distribution(total["sq_comp"], cells))
    p2_response = vec_sub(distribution(total["pred_p2"], cells), base_dist)
    den = vec_dot(p2_response, p2_response)
    return vec_dot(prime_raw, p2_response) / den if den else 0.0


def targets_for_block(block: dict[str, object], cells: tuple[int, ...], alpha: float) -> dict[int, float]:
    counts = block["counts"]
    base_dist = distribution(counts["base"], cells)
    prime_raw = vec_sub(distribution(counts["prime"], cells), distribution(counts["sq_comp"], cells))
    p2_response = vec_sub(distribution(counts["pred_p2"], cells), base_dist)
    return {cell: prime_raw[cell] - alpha * p2_response[cell] for cell in cells}


def prime_features_by_cell(
    lo: int,
    hi: int,
    primes: list[int],
    lookup: list[int],
    cells: tuple[int, ...],
) -> dict[int, dict[str, float]]:
    buckets = {
        cell: {
            "prev": [],
            "next": [],
            "local": [],
            "carry_in": [],
            "carry_out": [],
            "same_next_cell": [],
        }
        for cell in cells
    }
    left = lower_bound(primes, lo)
    right = lower_bound(primes, hi)
    for idx in range(left, right):
        p = primes[idx]
        cell = lookup[p % MODULE]
        if cell < 0:
            continue
        bucket = buckets[cell]
        if idx > 0:
            prev_p = primes[idx - 1]
            bucket["prev"].append(p - prev_p)
            bucket["carry_in"].append(1.0 if prev_p // MODULE != p // MODULE else 0.0)
        if idx + 1 < len(primes):
            nxt = primes[idx + 1]
            bucket["next"].append(nxt - p)
            bucket["carry_out"].append(1.0 if p // MODULE != nxt // MODULE else 0.0)
            next_cell = lookup[nxt % MODULE]
            bucket["same_next_cell"].append(1.0 if next_cell == cell else 0.0)
            if nxt < hi:
                bucket["local"].append(nxt - p)

    out = {}
    for cell, bucket in buckets.items():
        out[cell] = {
            "gap_anterior_cell": mean(bucket["prev"]),
            "gap_posterior_cell": mean(bucket["next"]),
            "gap_medio_cell": mean(bucket["local"] if bucket["local"] else bucket["next"]),
            "carry_entrada_Q2310": mean(bucket["carry_in"]),
            "carry_saida_Q2310": mean(bucket["carry_out"]),
            "transicao_mesma_classe": mean(bucket["same_next_cell"]),
        }
    return out


def build_blocks(primes: list[int], is_prime: bytearray, is_squarefree: bytearray) -> tuple[list[dict[str, object]], tuple[int, ...]]:
    lookup = q_lookup(MODULE)
    cells = q_cells(lookup)
    max_giro = LIMIT // MODULE + 2
    load_by_giro, mask_by_giro, collision_by_giro = build_partial_signature_by_cell(primes, lookup, Q_CUT, max_giro)

    blocks = []
    for lo, hi, label in subblocks():
        counts = observed_counts(lo, hi, lookup, is_prime, is_squarefree)
        counts["pred_p2"] = predicted_p2_counts(lo, hi, lookup, cells, counts["base"], primes)
        eligible = sum(counts["base"].values())
        block_density = sum(counts["prime"].values()) / eligible if eligible else 0.0
        g0 = lo // MODULE
        g1 = (hi - 1) // MODULE
        giros = range(g0, g1 + 1)
        pfeatures = prime_features_by_cell(lo, hi, primes, lookup, cells)

        features_by_cell = {}
        for cell in cells:
            base_count = counts["base"][cell]
            load_vals = [load_by_giro[g][cell] for g in giros]
            dead_vals = [mask_by_giro[g].get(cell, 0).bit_count() for g in giros]
            collision_vals = [collision_by_giro[g][cell] for g in giros]
            features_by_cell[cell] = {
                "prime_density_block": block_density,
                "prime_density_cell": counts["prime"][cell] / base_count if base_count else 0.0,
                "load_Q_cell": mean(load_vals),
                "dead_Q_cell": mean(dead_vals),
                "collision_Q_cell": mean(collision_vals),
                **pfeatures[cell],
            }

        blocks.append(
            {
                "label": label,
                "lo": lo,
                "hi": hi,
                "counts": counts,
                "features_by_cell": features_by_cell,
            }
        )
    return blocks, cells


def make_rows(blocks: list[dict[str, object]], cells: tuple[int, ...], alpha: float) -> list[dict[str, object]]:
    rows = []
    for block_index, block in enumerate(blocks):
        targets = targets_for_block(block, cells, alpha)
        counts = block["counts"]
        for cell in cells:
            rows.append(
                {
                    "block_index": block_index,
                    "cell": cell,
                    "target": targets[cell],
                    "weight": float(counts["base"][cell]),
                    "features": block["features_by_cell"][cell],
                }
            )
    return rows


def weighted_mean(values: list[float], weights: list[float]) -> float:
    den = sum(weights)
    if den == 0:
        return 0.0
    return sum(v * w for v, w in zip(values, weights)) / den


def cell_baseline(train_rows: list[dict[str, object]]) -> dict[int, float]:
    grouped: dict[int, list[tuple[float, float]]] = defaultdict(list)
    for row in train_rows:
        grouped[row["cell"]].append((row["target"], row["weight"]))
    return {
        cell: weighted_mean([item[0] for item in items], [item[1] for item in items])
        for cell, items in grouped.items()
    }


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


def fit_delta_model(train_rows: list[dict[str, object]], feature_keys: tuple[str, ...], baseline: dict[int, float]) -> dict[str, object]:
    stats = {}
    for key in feature_keys:
        vals = [row["features"][key] for row in train_rows]
        mu = mean(vals)
        var = mean([(v - mu) * (v - mu) for v in vals])
        stats[key] = (mu, sqrt(var) if var > 0 else 1.0)

    cols = len(feature_keys) + 1
    xtx = [[0.0 for _ in range(cols)] for _ in range(cols)]
    xty = [0.0 for _ in range(cols)]
    for row in train_rows:
        features = row["features"]
        x = [1.0] + [(features[key] - stats[key][0]) / stats[key][1] for key in feature_keys]
        y = row["target"] - baseline[row["cell"]]
        w = row["weight"]
        for i in range(cols):
            xty[i] += w * x[i] * y
            for j in range(cols):
                xtx[i][j] += w * x[i] * x[j]
    for i in range(1, cols):
        xtx[i][i] += RIDGE
    weights = solve_linear(xtx, xty)
    return {"feature_keys": feature_keys, "stats": stats, "weights": weights}


def predict_delta(model: dict[str, object], row: dict[str, object]) -> float:
    feature_keys = model["feature_keys"]
    stats = model["stats"]
    features = row["features"]
    x = [1.0] + [(features[key] - stats[key][0]) / stats[key][1] for key in feature_keys]
    return sum(w * v for w, v in zip(model["weights"], x))


def evaluate_split(
    train_blocks: list[dict[str, object]],
    test_blocks: list[dict[str, object]],
    cells: tuple[int, ...],
    feature_keys: tuple[str, ...],
) -> dict[str, float]:
    alpha = fit_alpha(train_blocks, cells)
    train_rows = make_rows(train_blocks, cells, alpha)
    test_rows = make_rows(test_blocks, cells, alpha)
    baseline = cell_baseline(train_rows)
    model = fit_delta_model(train_rows, feature_keys, baseline)

    baseline_abs = []
    model_abs = []
    targets = []
    preds = []
    weights = []
    for row in test_rows:
        base_pred = baseline[row["cell"]]
        pred = base_pred + predict_delta(model, row)
        target = row["target"]
        weight = row["weight"]
        baseline_abs.append(abs(target - base_pred))
        model_abs.append(abs(target - pred))
        targets.append(target)
        preds.append(pred)
        weights.append(weight)

    baseline_mae = weighted_mean(baseline_abs, weights)
    model_mae = weighted_mean(model_abs, weights)
    return {
        "alpha": alpha,
        "baseline_mae": baseline_mae,
        "model_mae": model_mae,
        "improvement_pct": (1 - model_mae / baseline_mae) * 100 if baseline_mae else 0.0,
        "corr": weighted_corr(targets, preds, weights),
        "target_abs_mean": weighted_mean([abs(v) for v in targets], weights),
    }


def weighted_corr(xs: list[float], ys: list[float], weights: list[float]) -> float:
    wx = weighted_mean(xs, weights)
    wy = weighted_mean(ys, weights)
    cov = weighted_mean([(x - wx) * (y - wy) for x, y in zip(xs, ys)], weights)
    vx = weighted_mean([(x - wx) * (x - wx) for x in xs], weights)
    vy = weighted_mean([(y - wy) * (y - wy) for y in ys], weights)
    den = sqrt(vx * vy)
    return cov / den if den else 0.0


def kfold_splits(blocks: list[dict[str, object]], folds: int) -> list[tuple[list[dict[str, object]], list[dict[str, object]]]]:
    n = len(blocks)
    out = []
    for fold in range(folds):
        start = fold * n // folds
        end = (fold + 1) * n // folds
        out.append((blocks[:start] + blocks[end:], blocks[start:end]))
    return out


def summarize(values: list[dict[str, float]]) -> dict[str, float]:
    return {
        "baseline_mae": mean([v["baseline_mae"] for v in values]),
        "model_mae": mean([v["model_mae"] for v in values]),
        "improvement_pct": mean([v["improvement_pct"] for v in values]),
        "corr": mean([v["corr"] for v in values]),
        "target_abs_mean": mean([v["target_abs_mean"] for v in values]),
        "alpha_mean": mean([v["alpha"] for v in values]),
    }


def feature_summary(blocks: list[dict[str, object]], cells: tuple[int, ...]) -> dict[str, dict[str, float]]:
    keys = (
        "prime_density_block",
        "prime_density_cell",
        "gap_anterior_cell",
        "gap_posterior_cell",
        "gap_medio_cell",
        "load_Q_cell",
        "dead_Q_cell",
        "collision_Q_cell",
        "carry_entrada_Q2310",
        "carry_saida_Q2310",
        "transicao_mesma_classe",
    )
    out = {}
    for key in keys:
        vals = []
        for block in blocks:
            vals.extend(block["features_by_cell"][cell][key] for cell in cells)
        out[key] = {"min": min(vals), "mean": mean(vals), "max": max(vals)}
    return out


def build_report(
    blocks: list[dict[str, object]],
    cells: tuple[int, ...],
    holdout: dict[str, dict[str, float]],
    kfold: dict[str, dict[str, float]],
) -> str:
    lines = []
    lines.append("# Residual p2 por Classe Q2310 com Features Locais")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.")
    lines.append("> Assistencia tecnica: Codex, organizando validacao computacional e documentacao.")
    lines.append("> Validacao: `../codigos/testar_residual_p2_features_por_classe.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Protocolo")
    lines.append("")
    lines.append(f"- Dominio: `Q{MODULE}`.")
    lines.append(f"- Limite: `{LIMIT}`.")
    lines.append(f"- Corte: `{CUTOFF}`.")
    lines.append(f"- Sub-bloco: `{SUBBLOCK}`.")
    lines.append(f"- Sub-blocos: `{len(blocks)}`.")
    lines.append(f"- Classes quadraticas: `{len(cells)}`.")
    lines.append(f"- Linhas avaliadas: `{len(blocks) * len(cells)}`.")
    lines.append(f"- Hiperplanos parciais: primos `q` com `11 < q <= {Q_CUT}`.")
    lines.append("- Alvo: `residual_corrigido_p2(subbloco, classe Q2310)`.")
    lines.append("- Baseline: media historica da propria classe no treino.")
    lines.append("- Validacao: holdout temporal 70/30 e k-fold por 5 blocos contiguos.")
    lines.append("")
    lines.append("## Features por classe")
    lines.append("")
    lines.append("| feature | min | media | max |")
    lines.append("|---|---:|---:|---:|")
    for key, stats in feature_summary(blocks, cells).items():
        lines.append(f"| `{key}` | {stats['min']:.6f} | {stats['mean']:.6f} | {stats['max']:.6f} |")
    lines.append("")
    lines.append("## Holdout temporal 70/30")
    lines.append("")
    lines.append("| modelo | features | baseline MAE | modelo MAE | ganho MAE | corr | alvo abs medio | alpha |")
    lines.append("|---|---|---:|---:|---:|---:|---:|---:|")
    for name, keys in MODEL_DEFS:
        result = holdout[name]
        lines.append(
            f"| `{name}` | `{', '.join(keys)}` | {result['baseline_mae']:.8f} | "
            f"{result['model_mae']:.8f} | {result['improvement_pct']:.2f}% | "
            f"{result['corr']:.6f} | {result['target_abs_mean']:.8f} | {result['alpha']:.6f} |"
        )
    lines.append("")
    lines.append("## K-fold por blocos")
    lines.append("")
    lines.append("| modelo | baseline MAE | modelo MAE | ganho MAE medio | corr media | alvo abs medio | alpha medio |")
    lines.append("|---|---:|---:|---:|---:|---:|---:|")
    for name, _keys in MODEL_DEFS:
        result = kfold[name]
        lines.append(
            f"| `{name}` | {result['baseline_mae']:.8f} | {result['model_mae']:.8f} | "
            f"{result['improvement_pct']:.2f}% | {result['corr']:.6f} | "
            f"{result['target_abs_mean']:.8f} | {result['alpha_mean']:.6f} |"
        )
    lines.append("")
    lines.append("## Leitura computacional")
    lines.append("")
    best_name = min(kfold, key=lambda name: kfold[name]["model_mae"])
    density_name = "densidade_classe"
    full_name = "features_completas_classe"
    best = kfold[best_name]
    density = kfold[density_name]
    full = kfold[full_name]
    lines.append(f"- Melhor modelo por k-fold: `{best_name}` com MAE `{best['model_mae']:.8f}` e ganho `{best['improvement_pct']:.2f}%`.")
    lines.append(f"- Densidade por classe teve ganho `{density['improvement_pct']:.2f}%`.")
    lines.append(f"- Features completas por classe tiveram ganho `{full['improvement_pct']:.2f}%`.")
    if best["improvement_pct"] > 0:
        lines.append("- A granularidade por classe preservou sinal preditivo que a media por sub-bloco apagava.")
    else:
        lines.append("- Mesmo por classe, os condicionadores testados ainda nao reduziram o erro contra a media historica da propria classe.")
    if full["improvement_pct"] > density["improvement_pct"] and full["improvement_pct"] > 0:
        lines.append("- O conjunto completo superou a densidade por classe e tambem superou o baseline.")
    elif full["improvement_pct"] > density["improvement_pct"]:
        lines.append("- O conjunto completo ficou acima da densidade por classe, mas ainda perdeu contra o baseline.")
    else:
        lines.append("- O conjunto completo nao superou a densidade por classe.")
    lines.append("")
    lines.append("## Conclusao operacional")
    lines.append("")
    if best["improvement_pct"] > 0 and best_name in {"hiperplanos_classe", "gaps_hiperplanos_classe", "features_completas_classe"}:
        lines.append("O residual restante ganhou explicacao quando a assinatura parcial foi atribuida por classe. A proxima etapa deve descer para giro/classe para separar ainda mais o estado local.")
    elif best["improvement_pct"] > 0:
        lines.append("A granularidade por classe melhorou o teste, mas o melhor sinal nao veio do conjunto completo. A proxima etapa deve isolar a familia vencedora antes de combinar variaveis.")
    else:
        lines.append("A granularidade por classe ainda nao explicou o residual. A proxima etapa deve testar giro Q2310 ou mudar o alvo para transicoes entre classes.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    primes, is_prime, is_squarefree = sieve(LIMIT)
    blocks, cells = build_blocks(primes, is_prime, is_squarefree)
    split = int(len(blocks) * 0.7)
    train = blocks[:split]
    test = blocks[split:]

    holdout = {
        name: evaluate_split(train, test, cells, keys)
        for name, keys in MODEL_DEFS
    }

    folds = kfold_splits(blocks, 5)
    kfold = {}
    for name, keys in MODEL_DEFS:
        kfold[name] = summarize([evaluate_split(fold_train, fold_test, cells, keys) for fold_train, fold_test in folds])

    report = build_report(blocks, cells, holdout, kfold)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / "residual_p2_features_por_classe_2026-05-10.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
