"""Independent verifier for Discovery Harness reports.

This module intentionally does not import discovery_harness. It reimplements the
accepted claim semantics, proof checking, partitioning, and report hashing so a
bug in the generator is less likely to validate itself.
"""

from __future__ import annotations

import argparse
import ast
import hashlib
import heapq
import json
import math
import random
import sys
from fractions import Fraction
from pathlib import Path
from typing import Any, Sequence


class AuditFailure(RuntimeError):
    pass


def canonical_json(value: Any) -> str:
    return json.dumps(
        value, ensure_ascii=False, separators=(",", ":"), sort_keys=True
    )


def digest(value: Any) -> str:
    return hashlib.sha256(canonical_json(value).encode("utf-8")).hexdigest()


def number(value: Any) -> Fraction:
    if isinstance(value, bool):
        raise AuditFailure("boolean used as a number")
    try:
        return Fraction(str(value))
    except (ValueError, ZeroDivisionError) as error:
        raise AuditFailure(f"invalid exact number: {value!r}") from error


def split_rows(spec: dict[str, Any]) -> tuple[list[dict[str, Any]], list[dict[str, Any]]]:
    rows = spec["knowledge"].get("observations", [])
    split = spec["discovery"].get("split", {})
    minimum_train = int(split.get("min_train", 4))
    minimum_holdout = int(split.get("min_holdout", 2))
    cut = max(minimum_train, math.floor(len(rows) * float(split.get("train_fraction", 0.67))))
    cut = min(cut, len(rows) - minimum_holdout)
    if cut < minimum_train or len(rows) - cut < minimum_holdout:
        raise AuditFailure("invalid train/holdout partition")
    return rows[:cut], rows[cut:]


def polynomial(coefficients: Sequence[Any], x: Any) -> Fraction:
    # Direct power-basis sum is independent from the generator's Horner evaluator.
    exact_x = number(x)
    return sum(
        (number(coefficient) * exact_x**power for power, coefficient in enumerate(coefficients)),
        Fraction(0),
    )


def safe_expression(expression: str, row: dict[str, Any]) -> bool:
    tree = ast.parse(expression, mode="eval")

    def calculate(node: ast.AST) -> Any:
        if isinstance(node, ast.Expression):
            return calculate(node.body)
        if isinstance(node, ast.Name):
            if node.id not in row:
                raise AuditFailure(f"expression references unknown column {node.id}")
            return float(number(row[node.id]))
        if isinstance(node, ast.Constant) and isinstance(node.value, (int, float, bool)):
            return node.value
        if isinstance(node, ast.BinOp):
            left, right = calculate(node.left), calculate(node.right)
            operations = {
                ast.Add: lambda: left + right,
                ast.Sub: lambda: left - right,
                ast.Mult: lambda: left * right,
                ast.Div: lambda: left / right,
                ast.Mod: lambda: left % right,
                ast.Pow: lambda: left**right if abs(right) <= 8 else (_ for _ in ()).throw(AuditFailure("unsafe exponent")),
            }
            operation = operations.get(type(node.op))
            if operation is None:
                raise AuditFailure("forbidden binary operator")
            return operation()
        if isinstance(node, ast.UnaryOp):
            value = calculate(node.operand)
            if isinstance(node.op, ast.UAdd):
                return +value
            if isinstance(node.op, ast.USub):
                return -value
            if isinstance(node.op, ast.Not):
                return not value
            raise AuditFailure("forbidden unary operator")
        if isinstance(node, ast.BoolOp) and isinstance(node.op, (ast.And, ast.Or)):
            values = [bool(calculate(item)) for item in node.values]
            return all(values) if isinstance(node.op, ast.And) else any(values)
        if isinstance(node, ast.Compare):
            values = [calculate(node.left)] + [calculate(item) for item in node.comparators]
            for left, operator, right in zip(values, node.ops, values[1:]):
                if isinstance(operator, ast.Eq):
                    passed = left == right
                elif isinstance(operator, ast.NotEq):
                    passed = left != right
                elif isinstance(operator, ast.Lt):
                    passed = left < right
                elif isinstance(operator, ast.LtE):
                    passed = left <= right
                elif isinstance(operator, ast.Gt):
                    passed = left > right
                elif isinstance(operator, ast.GtE):
                    passed = left >= right
                else:
                    raise AuditFailure("forbidden comparison")
                if not passed:
                    return False
            return True
        if isinstance(node, ast.Call) and isinstance(node.func, ast.Name) and not node.keywords:
            arguments = [calculate(argument) for argument in node.args]
            functions = {"abs": abs, "sqrt": math.sqrt, "min": min, "max": max}
            if node.func.id not in functions:
                raise AuditFailure("forbidden function")
            return functions[node.func.id](*arguments)
        raise AuditFailure(f"forbidden expression node: {type(node).__name__}")

    result = calculate(tree)
    if not isinstance(result, bool):
        raise AuditFailure("expression claim is not boolean")
    return result


def verify_row_claim(formal: dict[str, Any], rows: Sequence[dict[str, Any]]) -> None:
    kind = formal["kind"]
    if kind == "polynomial_relation":
        for row in rows:
            if number(row[formal["value"]]) != polynomial(
                formal["coefficients"], row[formal["index"]]
            ):
                raise AuditFailure("polynomial fails an observation")
        return
    if kind == "monotonicity":
        ordered = sorted(rows, key=lambda row: number(row[formal["index"]]))
        values = [number(row[formal["value"]]) for row in ordered]
        comparisons = {
            "strictly_increasing": lambda a, b: a < b,
            "strictly_decreasing": lambda a, b: a > b,
            "nondecreasing": lambda a, b: a <= b,
            "nonincreasing": lambda a, b: a >= b,
        }
        predicate = comparisons[formal["direction"]]
        if not all(predicate(a, b) for a, b in zip(values, values[1:])):
            raise AuditFailure("monotonicity fails an observation")
        return
    if kind == "periodic_sequence":
        origin, step = number(formal["index_origin"]), number(formal["index_step"])
        pattern = [number(item) for item in formal["pattern"]]
        for row in rows:
            position = (number(row[formal["index"]]) - origin) / step
            if position.denominator != 1:
                raise AuditFailure("periodic index is off-grid")
            if number(row[formal["value"]]) != pattern[position.numerator % len(pattern)]:
                raise AuditFailure("periodic claim fails an observation")
        return
    if kind == "modular_invariant":
        for row in rows:
            value = number(row[formal["value"]])
            if value.denominator != 1 or value.numerator % formal["modulus"] != formal["residue"]:
                raise AuditFailure("modular claim fails an observation")
        return
    if kind == "expression_invariant":
        if not all(safe_expression(formal["expression"], row) for row in rows):
            raise AuditFailure("model expression fails an observation")
        return
    if kind == "column_constant":
        if not all(number(row[formal["column"]]) == number(formal["constant"]) for row in rows):
            raise AuditFailure("constant claim fails an observation")
        return
    if kind == "affine_columns":
        slope, intercept = number(formal["slope"]), number(formal["intercept"])
        if not all(
            number(row[formal["output"]])
            == slope * number(row[formal["input"]]) + intercept
            for row in rows
        ):
            raise AuditFailure("affine claim fails an observation")
        return
    if kind == "column_order":
        operation = (lambda a, b: a < b) if formal["operator"] == "<" else (lambda a, b: a <= b)
        if not all(operation(number(row[formal["left"]]), number(row[formal["right"]])) for row in rows):
            raise AuditFailure("order claim fails an observation")
        return
    if kind == "column_relation":
        for row in rows:
            left, right, result = (
                number(row[formal["left"]]),
                number(row[formal["right"]]),
                number(row[formal["result"]]),
            )
            expected = (
                left + right
                if formal["operator"] == "add"
                else left - right
                if formal["operator"] == "subtract"
                else left * right
            )
            if expected != result:
                raise AuditFailure("column relation fails an observation")
        return
    raise AuditFailure(f"unsupported row claim kind: {kind}")


def verify_regression(
    formal: dict[str, Any],
    verification: dict[str, Any],
    holdout: Sequence[dict[str, Any]],
    expected: dict[str, float],
) -> None:
    slope, intercept = float(formal["slope"]), float(formal["intercept"])
    if abs(slope - expected["slope"]) > 1e-12 or abs(intercept - expected["intercept"]) > 1e-12:
        raise AuditFailure("reported regression coefficients do not match training data")
    if abs(float(verification["raw_permutation_p_value"]) - expected["raw_p"]) > 1e-15:
        raise AuditFailure("reported permutation p-value is inconsistent")
    if abs(float(verification["holm_adjusted_p_value"]) - expected["adjusted_p"]) > 1e-15:
        raise AuditFailure("reported Holm-adjusted p-value is inconsistent")
    actual = [float(number(row[formal["target"]])) for row in holdout]
    predicted = [
        intercept + slope * float(number(row[formal["predictor"]])) for row in holdout
    ]
    residual = sum((a - p) ** 2 for a, p in zip(actual, predicted))
    mean_actual = sum(actual) / len(actual)
    total = sum((a - mean_actual) ** 2 for a in actual)
    r_squared = 1.0 - residual / total if total else (1.0 if residual == 0 else 0.0)
    if abs(r_squared - float(verification["holdout_r_squared"])) > 1e-10:
        raise AuditFailure("reported holdout R² is inconsistent")
    if float(verification["holm_adjusted_p_value"]) > float(verification["alpha"]):
        raise AuditFailure("regression is not significant after correction")
    if r_squared < float(verification["minimum_holdout_r_squared"]):
        raise AuditFailure("regression does not meet holdout threshold")


def regression_fit(xs: Sequence[float], ys: Sequence[float]) -> tuple[float, float, float]:
    x_mean, y_mean = sum(xs) / len(xs), sum(ys) / len(ys)
    denominator = sum((x - x_mean) ** 2 for x in xs)
    if denominator == 0:
        raise AuditFailure("regression predictor does not vary")
    slope = sum((x - x_mean) * (y - y_mean) for x, y in zip(xs, ys)) / denominator
    intercept = y_mean - slope * x_mean
    residual = sum((y - (intercept + slope * x)) ** 2 for x, y in zip(xs, ys))
    total = sum((y - y_mean) ** 2 for y in ys)
    return slope, intercept, 1.0 - residual / total if total else 1.0


def regression_permutation_p(
    xs: Sequence[float], ys: Sequence[float], permutations: int, seed: int
) -> float:
    observed = regression_fit(xs, ys)[2]
    generator = random.Random(seed)
    shuffled = list(ys)
    extreme = 0
    for _ in range(permutations):
        generator.shuffle(shuffled)
        if regression_fit(xs, shuffled)[2] >= observed - 1e-15:
            extreme += 1
    return (extreme + 1) / (permutations + 1)


def independently_recompute_regressions(
    spec: dict[str, Any], train: Sequence[dict[str, Any]]
) -> dict[tuple[str, str], dict[str, float]]:
    records: list[tuple[float, str, str, float, float, str]] = []
    limits = spec["discovery"].get("limits", {})
    for position, analyzer in enumerate(spec["discovery"]["analyzers"]):
        if analyzer["type"] != "regression":
            continue
        analyzer_id = str(analyzer.get("id", f"regression-{position + 1}"))
        permutations = min(
            int(analyzer.get("permutations", 499)),
            int(limits.get("max_permutations", 5000)),
        )
        target = analyzer["target"]
        for predictor in analyzer["predictors"]:
            xs = [float(number(row[predictor])) for row in train]
            ys = [float(number(row[target])) for row in train]
            slope, intercept, _ = regression_fit(xs, ys)
            seed = int(
                digest({"analyzer": analyzer_id, "predictor": predictor, "rows": list(train)})[:16],
                16,
            )
            p_value = regression_permutation_p(xs, ys, permutations, seed)
            formal = {
                "kind": "linear_regression",
                "predictor": predictor,
                "target": target,
                "slope": format(slope, ".17g"),
                "intercept": format(intercept, ".17g"),
            }
            records.append((p_value, analyzer_id, predictor, slope, intercept, digest(formal)))
    records.sort(key=lambda item: (item[0], item[5]))
    total = len(records)
    running = 0.0
    result: dict[tuple[str, str], dict[str, float]] = {}
    for rank, (p_value, analyzer_id, predictor, slope, intercept, _) in enumerate(records):
        running = max(running, min(1.0, (total - rank) * p_value))
        result[(analyzer_id, predictor)] = {
            "slope": slope,
            "intercept": intercept,
            "raw_p": p_value,
            "adjusted_p": running,
        }
    return result


def fact_key(atom: dict[str, Any]) -> tuple[str, tuple[Any, ...]]:
    return atom["predicate"], tuple(atom["arguments"])


def instantiate(atom: dict[str, Any], substitution: dict[str, Any]) -> tuple[str, tuple[Any, ...]]:
    return atom["predicate"], tuple(
        substitution[item] if isinstance(item, str) and item.startswith("?") else item
        for item in atom["arguments"]
    )


def verify_proof(node: dict[str, Any], base: set[tuple[str, tuple[Any, ...]]], rules: dict[str, dict[str, Any]]) -> tuple[str, tuple[Any, ...]]:
    fact = fact_key(node["fact"])
    if node["kind"] == "given":
        if fact not in base:
            raise AuditFailure("proof cites a fact not supplied")
        return fact
    rule = rules.get(node.get("rule_id"))
    if rule is None:
        raise AuditFailure("proof cites an unknown rule")
    substitution = node["substitution"]
    premises = [verify_proof(child, base, rules) for child in node["premises"]]
    expected_premises = [instantiate(atom, substitution) for atom in rule["if"]]
    if premises != expected_premises:
        raise AuditFailure("proof premises do not instantiate the rule")
    if instantiate(rule["then"], substitution) != fact:
        raise AuditFailure("proof conclusion does not instantiate the rule")
    return fact


def audit(spec: dict[str, Any], report: dict[str, Any]) -> dict[str, Any]:
    input_hash = digest(spec)
    if report.get("input_sha256") != input_hash:
        raise AuditFailure("report input hash does not match specification")
    if report.get("run_id") != f"run-{input_hash[:16]}":
        raise AuditFailure("run id does not match specification")
    observations = spec["knowledge"].get("observations", [])
    train, holdout = split_rows(spec) if observations else ([], [])
    regression_results = independently_recompute_regressions(spec, train)
    base = {fact_key(item) for item in spec["knowledge"].get("facts", [])}
    rules = {item["id"]: item for item in spec["knowledge"].get("rules", [])}
    checked: list[str] = []
    for discovery in report.get("discoveries", []):
        formal = discovery["formal"]
        kind = formal["kind"]
        if kind == "logic_fact":
            proven = verify_proof(discovery["verification"]["proof"], base, rules)
            if proven != (formal["predicate"], tuple(formal["arguments"])):
                raise AuditFailure("proof concludes a different fact")
        elif kind == "linear_regression":
            expected = regression_results.get(
                (discovery["analyzer"], formal["predictor"])
            )
            if expected is None:
                raise AuditFailure("regression discovery has no matching analyzer")
            verify_regression(formal, discovery["verification"], holdout, expected)
        else:
            verify_row_claim(formal, observations)
        checked.append(discovery["id"])
    if len(checked) != report.get("summary", {}).get("discoveries_returned"):
        raise AuditFailure("discovery count does not match summary")
    return {
        "independently_verified": True,
        "run_id": report["run_id"],
        "discoveries_checked": checked,
        "report_sha256": digest(report),
        "auditor": "independent_audit.py",
        "imports_discovery_harness": False,
    }


def normalized_assertion(value: str) -> str:
    return " ".join(value.casefold().split())


def method_reference(reference: Any) -> str | None:
    """The declared-method id an evidence stamp names, or ``None``.

    Mirrored verbatim by ``solution_graph.method_reference``; the auditor may
    not import the planner, so the mirror is the only way to share one rule.
    Both sides demand the ``method:`` prefix. While the planner resolved a
    stamp with ``removeprefix`` (a no-op on a bare id) and the auditor required
    the prefix, the engine emitted honest reports the auditor refused, and a
    transition stamped ``["two", "method:one"]`` was justified by DIFFERENT
    declared methods on the two sides - including the effective origin an
    event chain computes.
    """
    if not isinstance(reference, str) or not reference.startswith("method:"):
        return None
    return reference.split(":", 1)[1]


def evidence_catalog(
    spec: dict[str, Any], discovery_report: dict[str, Any]
) -> dict[str, Any]:
    """Independent re-derivation of ``solution_graph.evidence_catalog``.

    The auditor may not import the planner, so this mirror is the only way to
    share one rule. It re-derives the catalog from the specification and the
    nested discovery report — both already pinned by ``input_sha256`` — instead
    of trusting any catalog a report might publish about itself.

    Five namespaces: ``claim:``/``fact:``/``discovery:`` name the origin
    evidence a contract may cite, ``method:`` names a declared method, and the
    citations a method declares are registered under their own strings with the
    ids of the methods that declare them.
    """
    catalog: dict[str, Any] = {}
    for position, claim in enumerate(spec.get("knowledge", {}).get("claims", [])):
        catalog[f"claim:{position}"] = {
            "kind": "given_claim",
            "statement": claim["statement"],
        }
    for fact in spec.get("knowledge", {}).get("facts", []):
        catalog[f"fact:{digest(fact)[:12]}"] = {"kind": "given_fact", "formal": fact}
    for discovery in discovery_report.get("discoveries", []):
        catalog[f"discovery:{discovery['id']}"] = {
            "kind": "verified_discovery",
            "statement": discovery["statement"],
            "formal": discovery["formal"],
        }
    methods = spec.get("planning", {}).get("methods", [])
    for method in methods:
        catalog[f"method:{method['id']}"] = {"kind": "planning_method", **method}
    for method in methods:
        for citation in method.get("evidence", []):
            entry = catalog.setdefault(citation, {"kind": "declared_citation"})
            entry.setdefault("methods", []).append(method["id"])
    return catalog


def evidence_resolves(
    catalog: dict[str, Any],
    reference: str,
    method_ids: list[str],
) -> bool:
    """Mirror of ``solution_graph.evidence_resolves``: resolution is scoped.

    A citation the specification declares for SOME method is not provenance for
    an edge justified by a different one. Measured over the honest corpus (the
    three registry experiments and the test specs), 60 of 60 unit transitions
    satisfy the scoped rule and 0 of 63 method citations resolved against the
    catalog before declared citations were registered in it.
    """
    entry = catalog.get(reference)
    if entry is None:
        return False
    if method_reference(reference) is not None:
        return entry.get("kind") == "planning_method"
    return bool(set(entry.get("methods", ())) & set(method_ids))


def planning_contract_core(contract: dict[str, Any]) -> dict[str, Any]:
    core = {
        key: contract[key]
        for key in (
            "contract_version",
            "problem_sha256",
            "origin_assertions",
            "destination",
            "initial_dimensions",
        )
    }
    for optional in ("origin_parameters", "goal_parameters"):
        if optional in contract:
            core[optional] = contract[optional]
    return core


def independently_shortest_solution_path(
    origin: str,
    destination: str,
    transitions: list[dict[str, Any]],
) -> tuple[int, list[str]] | None:
    outgoing: dict[str, list[dict[str, Any]]] = {}
    for transition in transitions:
        outgoing.setdefault(transition["source"], []).append(transition)
    for items in outgoing.values():
        items.sort(key=lambda item: item["id"])
    queue: list[tuple[int, tuple[str, ...], str]] = [(0, (), origin)]
    best: dict[str, tuple[int, tuple[str, ...]]] = {origin: (0, ())}
    while queue:
        cost, signature, state = heapq.heappop(queue)
        if best.get(state) != (cost, signature):
            continue
        if state == destination:
            return cost, list(signature)
        for transition in outgoing.get(state, []):
            candidate = (
                cost + int(transition["cost"]),
                signature + (transition["id"],),
            )
            target = transition["target"]
            if target not in best or candidate < best[target]:
                best[target] = candidate
                heapq.heappush(queue, (*candidate, target))
    return None


def audit_planning_events(events: list[dict[str, Any]]) -> None:
    previous = "0" * 64
    fields = (
        "sequence",
        "previous_hash",
        "step_id",
        "outcome",
        "observed_effects",
        "evidence",
        "new_obstacles",
        "input_sha256",
        "contract_sha256",
    )
    for position, event in enumerate(events):
        if event["sequence"] != position + 1 or event["previous_hash"] != previous:
            raise AuditFailure("planning event chain is not contiguous")
        core = {key: event.get(key, "") for key in fields}
        if event.get("event_hash") != digest(core):
            raise AuditFailure("planning event hash is invalid")
        previous = event["event_hash"]


def verify_subgraph_boundary(
    transition: dict[str, Any],
    nodes: dict[str, Any],
    graphs: dict[str, Any],
    source_assertions: set[str],
    target_assertions: set[str],
) -> None:
    """Zero-cost hierarchical edges are the cheapest thing to forge in a report.

    Entering a child graph may not gain assertions, and returning from one is
    only legitimate when the child destination actually carries the effects the
    parent composite step promised.
    """
    entering = transition["kind"] == "enter_subgraph"
    inner = nodes[transition["target"] if entering else transition["source"]]
    outer = nodes[transition["source"] if entering else transition["target"]]
    expected_role = "subgraph_origin" if entering else "subgraph_destination"
    if expected_role not in inner.get("roles", []):
        raise AuditFailure(
            "zero-cost subgraph transition does not touch a declared subgraph boundary"
        )
    if inner["graph_id"] == outer["graph_id"]:
        raise AuditFailure("zero-cost subgraph transition must cross a graph boundary")
    child = graphs.get(inner["graph_id"])
    if child is None or child.get("parent_step_id") is None:
        raise AuditFailure(
            "zero-cost subgraph transition references an undeclared child graph"
        )
    parent_step = nodes.get(child["parent_step_id"])
    if (
        parent_step is None
        or parent_step.get("type") != "step"
        or parent_step.get("kind") != "composite"
        or parent_step.get("status") != "decomposed"
    ):
        raise AuditFailure(
            "zero-cost subgraph transition lacks a decomposed composite step"
        )
    if outer["graph_id"] != parent_step["graph_id"]:
        raise AuditFailure(
            "zero-cost subgraph transition is attached to the wrong parent graph"
        )
    if not target_assertions <= source_assertions:
        raise AuditFailure("zero-cost subgraph transition adds unproven assertions")
    if not entering:
        promised = {
            normalized_assertion(item) for item in parent_step.get("effects", [])
        }
        if not promised <= source_assertions:
            raise AuditFailure(
                "zero-cost subgraph transition returns without the composite step effects"
            )


def reachable_state_ids(origin: str, transitions: list[dict[str, Any]]) -> set[str]:
    """States reachable from the origin over any verified transition."""
    outgoing: dict[str, list[str]] = {}
    for transition in transitions:
        outgoing.setdefault(transition["source"], []).append(transition["target"])
    seen = {origin}
    queue = [origin]
    while queue:
        current = queue.pop()
        for target in outgoing.get(current, ()):
            if target not in seen:
                seen.add(target)
                queue.append(target)
    return seen


def unit_cost_horizon(
    transitions: list[dict[str, Any]],
) -> tuple[dict[str, set[str]], dict[str, set[str]]]:
    """Zero-cost closure per state, and the states within total cost one."""
    free: dict[str, list[str]] = {}
    unit: dict[str, list[str]] = {}
    for transition in transitions:
        table = free if transition["cost"] == 0 else unit
        table.setdefault(transition["source"], []).append(transition["target"])

    def closure(start: str) -> set[str]:
        seen = {start}
        queue = [start]
        while queue:
            current = queue.pop()
            for target in free.get(current, ()):
                if target not in seen:
                    seen.add(target)
                    queue.append(target)
        return seen

    sources = {t["source"] for t in transitions} | {t["target"] for t in transitions}
    zero = {state: closure(state) for state in sources}
    horizon: dict[str, set[str]] = {}
    for state in sources:
        within = set(zero[state])
        for reachable in zero[state]:
            for target in unit.get(reachable, ()):
                within |= zero.get(target, {target})
        horizon[state] = within
    return zero, horizon


def dominated_known_method_connection(
    transitions: Sequence[dict[str, Any]],
) -> str | None:
    """Which automatic connection the final graph kept although a route covers it.

    Mirror of the planner's ``prune_dominated_connections`` /
    ``dominating_witnesses`` (``solution_graph.py``). A
    ``known_method_connection`` ``S -(1)-> T`` is waste when another SURVIVING
    unit edge out of ``S`` either lands on ``T`` itself or lands on an ``R``
    whose zero-cost subsumption covers ``T`` — the route costs exactly one,
    same as the edge, so keeping the edge adds no reachable state and changes
    no optimal cost. Only the automatic reconnection witnesses are judged:
    an action a model proposed explicitly stays in the report as an
    alternative, and no rule here may ask for it to be dropped.

    ONE HOP, NEVER THE CLOSURE — the difference is the whole reason this
    function exists. Read transitively, the rule rejects HONEST reports: on the
    chain ``A = S->T1``, ``B = S->T2``, ``C = S->T3`` with ``T2 -(0)-> T1`` and
    ``T3 -(0)-> T2`` but no ``T3 -(0)-> T1``, the planner's fixed point drops
    ``B`` and then RESTORES ``A`` (its only witness went away), so ``{A, C}``
    survive; ``A`` is dominated by the zero-cost closure of ``T3`` and by no
    single hop. Verified by running the planner's own code (revisão adversarial
    de docs/PROPOSTA_DOMINANCIA_INCREMENTAL.md, emenda E3).

    The witness must SURVIVE, and that is free here: this reads the published
    graph, where the pruned edges are already gone. Two edges that dominate
    each other — same source, same target, different steps — are therefore
    fine as long as exactly one of them is in the graph, which is what the
    planner's fixed point leaves behind.
    """
    free: dict[str, set[str]] = {}
    unit_by_source: dict[str, list[dict[str, Any]]] = {}
    for transition in transitions:
        if transition["cost"] == 0 and transition["kind"] == "assertion_subsumption":
            free.setdefault(transition["source"], set()).add(transition["target"])
        elif transition["cost"] == 1:
            unit_by_source.setdefault(transition["source"], []).append(transition)
    for transition in transitions:
        if transition["kind"] != "known_method_connection" or transition["cost"] != 1:
            continue
        for other in unit_by_source.get(transition["source"], ()):
            if other["id"] == transition["id"]:
                continue
            if other["target"] == transition["target"] or transition[
                "target"
            ] in free.get(other["target"], ()):
                return transition["id"]
    return None


def event_blocked_here(
    method_id: str,
    assertions: set[str],
    graph_id: str,
    blocked_steps: set[str],
    nodes: dict[str, Any],
) -> bool:
    """Is THIS method, at THIS state, blocked by a failed execution event?

    The exemption has to name the state and the method. Asking only whether some
    blocked step exists somewhere makes the condition constant inside the loop,
    and one forged event then switches the whole closure rule off — measured
    against the sealed c046 artifact, and enough to certify a cost-3 path as
    optimal when the optimum is 2. Matching on the step's declared action rather
    than on its id is what makes the exemption fire for the honest case: the
    planner marks such a node ``blocked_by_event``, and the same method reaches
    a state through more than one step id.
    """
    for step_id in blocked_steps:
        step = nodes.get(step_id)
        if step is None or step.get("type") != "step":
            continue
        if step.get("graph_id") != graph_id:
            continue
        if step.get("status") != "blocked_by_event":
            continue
        preconditions = {
            normalized_assertion(item) for item in step.get("preconditions", [])
        }
        if not preconditions <= assertions:
            continue
        if any(
            method_reference(reference) == method_id
            for reference in step.get("evidence_refs", [])
        ):
            return True
    return False


# Identidade do MOTOR. Esta lista e a mesma de ``solution_graph.ENGINE_SOURCES``,
# escrita AQUI DE NOVO de proposito: o auditor nao importa o planejador, e
# importar a lista dele para conferir o digest dele seria deixar o auditado
# escolher a regua. Se as duas listas divergirem, os digests divergem e a regra
# dispara -- que e o comportamento certo, nao um bug.
ENGINE_SOURCES = (
    "src/solution_graph.py",
    "src/independent_audit.py",
    "tools/atom_flow.py",
)


def engine_sha256_on_disk() -> str:
    root = Path(__file__).resolve().parents[1]
    sponge = hashlib.sha256()
    for relative in ENGINE_SOURCES:
        sponge.update(relative.encode("utf-8"))
        sponge.update((root / relative).read_bytes())
    return sponge.hexdigest()


# The directions a planning journal may claim a state was born from. Declared
# here, and NOT imported from the planner: this file never imports the thing it
# audits, so a planner that grows a new direction has to be NOTICED, not
# absorbed. ``tests/test_forgery_planning_journal.py`` falls the moment the
# planner emits a kind this set does not hold — which is where the one-line fix
# is cheap; production is where it would be expensive.
JOURNAL_ORIGIN_KINDS = frozenset(
    {
        "generated",
        "contract_origin",
        "contract_destination",
        "forward_expansion",
        "backward_inference",
        "subgraph_origin",
        "subgraph_destination",
        "composite_target",
    }
)

# The only direction whose parentage an edge can carry, and why the rule is not
# "every creation has a transition":
#
# - on the BACKWARD front the new state is the edge's SOURCE, not its target,
#   and ``via_step_id`` is null by construction;
# - the three states ``process_composite`` creates carry the composite step in
#   ``via_step_id`` while their frontier edges carry ``step_id: null``;
# - the two contract states are declared, not produced, and have no parent.
#
# A naive rule would reject the honest report in all three cases. Measured over
# the 47 sealed runs BEFORE the rule was written: 4218 ``state_created`` events,
# of which 4124 ``forward_expansion`` (plus 47 ``contract_origin`` and 47
# ``contract_destination``), and the clause holds on 4124 of 4124 — no false
# positive. See item 10 of tests/README.md.
JOURNAL_PARENTED_ORIGIN = "forward_expansion"

# The one place a capacity budget can leave a birth without its edge. The
# planner records the birth BEFORE ``ensure_capacity`` (a budget that blows
# there leaves the node in the graph, so the journal has to keep its birth
# too), and the edge that would have carried the parentage is never emitted.
#
# Measured by sweeping ``max_nodes`` 5..9 and ``max_transitions`` 2..6 and 14 on
# the branching spec: AT MOST ONE event per report is affected, always the LAST
# ``state_created``. So the exemption is exactly one event wide, fenced on three
# sides — the report says a budget stopped it, this is the last birth, and the
# parts it names exist and are of the right type.
#
# A FOURTH fence was tried and REMOVED, because it rejected honest reports:
# "the graph holds no incoming edge for that state". Measured at
# ``max_transitions=14``, the casualty already HAS a parent by another route —
# what the budget cut was the one specific edge the event cites, not every edge
# into the state. Keeping that fence would have made the auditor reject the
# honest truncated report, which this directory treats as the worst defect of
# all.
#
# What the exemption cannot do is recover the parentage of the casualty: that
# edge was never written, so no audit can check it, and a forger willing to make
# the lie the last birth of a report that also passes the truncation audit gets
# exactly one free event. Naming the limit beats pretending it is not there.
JOURNAL_TRUNCATION_REASONS = frozenset({"node_limit", "transition_limit"})


def audit_solution_graph(spec: dict[str, Any], report: dict[str, Any]) -> dict[str, Any]:
    if report.get("input_sha256") != digest(spec):
        raise AuditFailure("solution report input hash does not match specification")
    # Identidade do motor, ao lado da identidade da entrada. Um relatorio sem
    # ela nao e revisavel: nao ha como saber qual motor o produziu, e re-executar
    # usa silenciosamente o motor de hoje.
    declared = report.get("engine_sha256")
    if not isinstance(declared, str) or not isinstance(report.get("verdict_epoch"), int):
        raise AuditFailure("report does not declare the engine version that produced it")
    if declared != engine_sha256_on_disk():
        raise AuditFailure("report was produced by a different engine version")
    contract = report.get("approved_contract")
    if not isinstance(contract, dict) or contract.get("approved") is not True:
        raise AuditFailure("solution report lacks an approved contract")
    if contract.get("problem_sha256") != digest(spec["problem"]):
        raise AuditFailure("solution contract belongs to a different problem")
    if contract.get("contract_sha256") != digest(planning_contract_core(contract)):
        raise AuditFailure("solution contract hash is invalid")
    if report.get("contract_sha256") != contract["contract_sha256"]:
        raise AuditFailure("solution report cites a different contract hash")
    planner_path = Path(__file__).with_name("solution_graph.py")
    if report.get("provenance", {}).get("planner_implementation_sha256") != hashlib.sha256(
        planner_path.read_bytes()
    ).hexdigest():
        raise AuditFailure("solution planner implementation hash is invalid")

    nested = report.get("discovery_report")
    if not isinstance(nested, dict):
        raise AuditFailure("solution report lacks its discovery report")
    discovery_audit = audit(spec, nested)

    # The origin is where a stamp lands on an assertion the graph then treats
    # as given. Nothing checked those stamps, so a contract could back an
    # origin with ``claim:99`` or ``discovery:invented`` and, once the run
    # id was computed over that same contract, the report was self-consistent
    # and certified. The catalog is re-derived here from the specification and
    # from the discovery report this audit just verified.
    catalog = evidence_catalog(spec, nested)
    for assertion in contract.get("origin_assertions", []):
        if assertion.get("evidence_ref") not in catalog:
            raise AuditFailure(
                "contract origin evidence reference does not resolve in the evidence catalog"
            )

    # A search only proves impossibility when it ran out of frontier. Any other
    # ending is a surrender, however the report labels it.
    claims_exhaustion = bool(report.get("search_exhaustive"))
    if claims_exhaustion != (report.get("termination_reason") == "frontier_exhausted"):
        raise AuditFailure("termination reason contradicts the exhaustive search claim")

    graph = report["graph"]
    nodes = {node["id"]: node for node in graph["nodes"]}
    graphs = {item["id"]: item for item in graph.get("graphs", [])}
    transitions = graph["transitions"]
    methods = {
        method["id"]: method for method in spec.get("planning", {}).get("methods", [])
    }
    event_state = {
        normalized_assertion(item["statement"])
        for item in contract.get("origin_assertions", [])
    }
    for event in report.get("events_applied", []):
        if event["outcome"] != "completed":
            continue
        observed = {
            normalized_assertion(item) for item in event.get("observed_effects", [])
        }
        supporting_method = None
        for reference in event.get("evidence", []):
            method_id = method_reference(reference)
            if method_id is None:
                continue
            method = methods.get(method_id)
            if method is None:
                continue
            preconditions = {
                normalized_assertion(item) for item in method.get("preconditions", [])
            }
            effects = {
                normalized_assertion(item) for item in method.get("effects", [])
            }
            if preconditions <= event_state and observed <= effects:
                supporting_method = method
                break
        if supporting_method is None:
            raise AuditFailure("completed event effects lack an applicable declared method")
        # Mirror of the planner: a completed step consumes what its method
        # declares deleted. Recomputing with a plain union would cancel out the
        # planner's own omission and certify an origin no execution can reach.
        deleted = {
            normalized_assertion(item)
            for item in supporting_method.get("delete_effects", [])
        }
        event_state = (event_state - deleted) | observed
    for node in nodes.values():
        if node["type"] == "state":
            expected = "state-" + digest(
                {
                    "graph_id": node["graph_id"],
                    "assertions": sorted(
                        normalized_assertion(item) for item in node["assertions"]
                    ),
                    "parameters": node.get("parameters", []),
                }
            )[:12]
            if node["id"] != expected:
                raise AuditFailure("state id does not match its assertions")
            # The planner generates one boolean parameter per assertion the
            # state holds, and that block is inside the content address checked
            # just above. A name with no matching assertion is the state
            # certifying, in its own identity, something it does not assert:
            # either an assertion a delete_effect consumed and the parameters
            # kept, or an outside writer in the engine's namespace. Compared by
            # name only, and after the id check, so a tampered assertion list is
            # still reported as an id mismatch.
            held = {
                "assertion:" + digest(normalized_assertion(item))[:16]
                for item in node["assertions"]
            }
            carried = {
                str(parameter.get("name", ""))
                for parameter in node.get("parameters", [])
                if str(parameter.get("name", "")).casefold().startswith("assertion:")
            }
            if carried - held:
                raise AuditFailure(
                    "state parameters carry an assertion the state does not hold"
                )

    # A failed execution event is the WORLD refusing a step. ``None`` is filtered
    # out on purpose: a forged event carrying a null ``step_id`` would otherwise
    # match every zero-cost transition, which all carry ``step_id: None``, and
    # turn this rule into a way of rejecting honest reports.
    failed_step_ids = {
        event.get("step_id")
        for event in report.get("events_applied", [])
        if event.get("outcome") == "failed"
    } - {None}

    for transition in transitions:
        if transition.get("status") != "verified":
            raise AuditFailure("non-verified transition was included in traversable graph")
        if transition["source"] not in nodes or transition["target"] not in nodes:
            raise AuditFailure("transition references an unknown node")
        if nodes[transition["source"]]["type"] != "state" or nodes[transition["target"]]["type"] != "state":
            raise AuditFailure("a traversable transition must connect states")
        payload = {
            "source": transition["source"],
            "target": transition["target"],
            "kind": transition["kind"],
            "cost": transition["cost"],
            "step_id": transition["step_id"],
        }
        if transition["id"] != "transition-" + digest(payload)[:12]:
            raise AuditFailure("transition id does not match its payload")
        source_assertions = {
            normalized_assertion(item)
            for item in nodes[transition["source"]]["assertions"]
        }
        target_assertions = {
            normalized_assertion(item)
            for item in nodes[transition["target"]]["assertions"]
        }
        if transition["cost"] == 0:
            if transition["kind"] == "assertion_subsumption":
                if not target_assertions <= source_assertions:
                    raise AuditFailure("invalid zero-cost assertion connection")
                continue
            if transition["kind"] in ("enter_subgraph", "return_from_subgraph"):
                verify_subgraph_boundary(
                    transition, nodes, graphs, source_assertions, target_assertions
                )
                continue
            raise AuditFailure("unknown zero-cost transition kind")
        if transition["cost"] != 1:
            raise AuditFailure("only atomic actions may have unit cost")
        step = nodes.get(transition.get("step_id"))
        if not step or step.get("type") != "step" or step.get("status") != "verified":
            raise AuditFailure("unit-cost transition lacks a verified step")
        step_payload = {
            "graph_id": step.get("graph_id"),
            "label": step.get("label"),
            "method": step.get("method"),
            "dimension": step.get("dimension"),
            "kind": step.get("kind"),
            "preconditions": sorted(
                normalized_assertion(item) for item in step.get("preconditions", [])
            ),
            "effects": sorted(
                normalized_assertion(item) for item in step.get("effects", [])
            ),
            "delete_effects": sorted(
                normalized_assertion(item) for item in step.get("delete_effects", [])
            ),
        }
        if step["id"] != "step-" + digest(step_payload)[:12]:
            raise AuditFailure("step id does not match its declared action")
        # A composite step IS the step that opens a child graph — that is what
        # decomposition means structurally. One that no declared graph names as
        # its parent is an atomic step wearing the wrong label, and it is the
        # exact shape a BACKWARD composite would take: the planner refuses to
        # produce one (``backward composite expansion is not supported``), but
        # the auditor audits the REPORT, and a report can claim what the engine
        # will not do.
        #
        # This is not covered by the id digest, although the digest does cover
        # ``kind``. Measured: flipping ``kind`` alone dies on ``step id does not
        # match its declared action``, and flipping it plus recomputing the step
        # id dies on ``transition id does not match its payload`` — but a forger
        # who cascades BOTH recomputations was CERTIFIED. Content addressing
        # makes the lie expensive, not impossible; only this rule makes it
        # impossible. See tests/test_forgery_backward_composite.py.
        if step.get("kind") == "composite" and step["id"] not in {
            child.get("parent_step_id") for child in graphs.values()
        }:
            raise AuditFailure("composite step declares no child graph")
        matching_method = None
        for reference in transition.get("evidence_refs", []):
            method_id = method_reference(reference)
            if method_id is None:
                continue
            method = methods.get(method_id)
            if method is None:
                continue
            method_preconditions = {
                normalized_assertion(item) for item in method.get("preconditions", [])
            }
            method_effects = {
                normalized_assertion(item) for item in method.get("effects", [])
            }
            method_deletes = {
                normalized_assertion(item)
                for item in method.get("delete_effects", [])
            }
            if method_preconditions <= source_assertions and target_assertions <= (
                (source_assertions - method_deletes) | method_effects
            ):
                matching_method = method
                # The transition is proven against the METHOD, but the step node
                # is what a human executes and what every downstream reader
                # quotes. Its content address covers those three lists, so a
                # rewrite has to recompute the id - and then only this rule is
                # left to notice that the action described is no longer the
                # action the cited method declares. Equality, not inclusion:
                # measured over 117 unit transitions of the honest corpus
                # (exotic suite plus c046/c106/c111 A and B) the three lists
                # match the cited method exactly in every single case, and the
                # planner's ``applicable_method`` now demands the same equality,
                # so neither side accepts what the other refuses.
                if (
                    set(step_payload["preconditions"]) != method_preconditions
                    or set(step_payload["effects"]) != method_effects
                    or set(step_payload["delete_effects"]) != method_deletes
                ):
                    raise AuditFailure(
                        "step declaration contradicts the method that justifies its transition"
                    )
                continue
            # Every declared method a transition cites must justify it. Stopping
            # at the first valid reference would let extra stamps ride along
            # unchecked, and provenance is read off exactly those stamps.
            raise AuditFailure("transition cites a declared method that does not justify it")
        if matching_method is None:
            raise AuditFailure("atomic connection is not justified by a declared method")
        # Every ``method:`` stamp has now been proven against the source and the
        # target. The stamps that are NOT method references were read by nobody:
        # a reviewer added ``citation:Riemann-1859-proves-everything`` to the
        # step and to the transition alike — equal, so the rule below stayed
        # quiet — and the auditor certified the report. Provenance is read off
        # exactly these stamps, and the experiment protocol's rule 2 ("método só
        # com citação") is the claim they carry, so each one must be a citation
        # the specification declares FOR a method this transition cites.
        cited_ids = [
            method_id
            for method_id in (
                method_reference(item) for item in transition.get("evidence_refs", [])
            )
            if method_id is not None
        ]
        for reference in transition.get("evidence_refs", []):
            if method_reference(reference) is not None:
                continue
            if not evidence_resolves(catalog, reference, cited_ids):
                raise AuditFailure(
                    "method evidence reference does not resolve in the evidence catalog"
                )
        # evidence_refs sit outside both content addresses, so they need their
        # own check. The planner records the same refs on step and transition;
        # this runs after the justification loop so a forged transition stamp is
        # reported as an unjustified citation, not as a step mismatch.
        if list(step.get("evidence_refs", [])) != list(
            transition.get("evidence_refs", [])
        ):
            raise AuditFailure("step evidence does not match its transition")

    # Espelho de ``prune_dominated_connections``: o grafo publicado não guarda
    # reconexão automática que uma rota de mesmo custo já cobre. Roda DEPOIS do
    # laço acima (uma aresta enxertada é acusada primeiro pelo que ela é —
    # passo, método, citação — e só então pelo que ela duplica) e ANTES da
    # regra do caminho ótimo, que também reage a arestas dominadas, mas pelo
    # desempate do Dijkstra: a mentira aqui é "esta aresta é necessária", e é
    # essa que o leitor precisa ouvir primeiro.
    if dominated_known_method_connection(transitions) is not None:
        raise AuditFailure(
            "a known method connection survives although a same-cost route dominates it"
        )

    origin_node = nodes.get(report["origin_state_id"])
    if origin_node is None or {
        normalized_assertion(item) for item in origin_node.get("assertions", [])
    } != event_state:
        raise AuditFailure("effective origin does not match the approved contract and events")

    destination_node = nodes.get(report.get("destination_state_id"))
    if destination_node is None or destination_node.get("type") != "state":
        raise AuditFailure("destination state does not satisfy the approved contract")
    if destination_node["graph_id"] != origin_node["graph_id"]:
        raise AuditFailure("destination state does not satisfy the approved contract")
    promised_goal = {
        normalized_assertion(condition["statement"])
        for condition in contract["destination"]["conditions"]
    }
    if not promised_goal <= {
        normalized_assertion(item) for item in destination_node["assertions"]
    }:
        raise AuditFailure("destination state does not satisfy the approved contract")

    reachable = reachable_state_ids(report["origin_state_id"], transitions)
    root_graph_id = origin_node["graph_id"]
    assertions_of = {
        node_id: {normalized_assertion(item) for item in node.get("assertions", [])}
        for node_id, node in nodes.items()
        if node.get("type") == "state"
    }

    if claims_exhaustion:
        _, horizon = unit_cost_horizon(transitions)
        # The same set the transition loop above rejects on. Read once, so the
        # two readings of ``events_applied`` cannot drift apart.
        blocked_steps = failed_step_ids
        for state_id in sorted(reachable):
            node = nodes.get(state_id)
            if node is None or node.get("type") != "state":
                continue
            # The planner never expands the destination, so neither may this
            # rule — but the exemption has to name the node the CONTRACT
            # derives, never the field the report writes. Any state satisfying
            # the approved conditions can occupy destination_state_id, and
            # pointing it at the state where a hidden method is still applicable
            # silenced the closure without touching a single assertion.
            if assertions_of.get(state_id) == promised_goal:
                continue
            current = assertions_of[state_id]
            within_one = horizon.get(state_id, {state_id})
            for method_id, method in sorted(methods.items()):
                preconditions = {
                    normalized_assertion(item)
                    for item in method.get("preconditions", [])
                }
                if not preconditions <= current:
                    continue
                effects = {
                    normalized_assertion(item) for item in method.get("effects", [])
                }
                deletes = {
                    normalized_assertion(item)
                    for item in method.get("delete_effects", [])
                }
                result = (current - deletes) | effects
                if result == current:
                    continue
                # Citing the method is not expanding it. A step that declares
                # PART of the method's effects still stamps ``method:<id>`` on
                # its edge, and the successor it produces is missing exactly the
                # effects it left out - so the branch the full result would have
                # opened was never searched, while the stamp made this rule look
                # away. The target has to carry the result the method promises.
                cited = any(
                    transition["source"] == state_id
                    and transition["cost"] == 1
                    and method_id
                    in {
                        method_reference(reference)
                        for reference in transition.get("evidence_refs", [])
                    }
                    and result <= assertions_of.get(transition["target"], set())
                    for transition in transitions
                )
                # A state carrying at least the result dominates it, so reaching
                # one within unit cost is evidence the action was explored.
                landed = any(
                    result <= assertions_of.get(candidate, set())
                    for candidate in within_one
                )
                if cited or landed:
                    continue
                if event_blocked_here(
                    method_id, current, node["graph_id"], blocked_steps, nodes
                ):
                    continue
                raise AuditFailure(
                    "exhaustive search claim leaves an applicable declared method unexpanded"
                )

    # Mirror of the planner's four ``blocked_step_ids`` guards
    # (``solution_graph.py`` :1582, :1696, :2195 and :2537). Only :2195 left a
    # trace this auditor could read: it rewrites the node to
    # ``blocked_by_event``, the status ``event_blocked_here`` matches on. The
    # other three create the step as ``verified`` and merely skip the
    # transition, so a report that KEEPS the transition was, measured,
    # indistinguishable from an honest one by every other rule here — an honest
    # report with a failed event grafted onto it, still carrying the agent edge
    # of the step the event names, was certified.
    #
    # Read off the TRANSITION, never off the step node's status: those three
    # routes leave the step node standing as ``verified`` in the HONEST report
    # too, because ``add_step`` writes before the guard runs. Rejecting on the
    # node would reject the honest report along with the forgery.
    #
    # Placed after the closure rule on purpose. A forged ``failed`` event
    # pointing at an unrelated verified step is exactly how the closure
    # exemption was attacked, and that forgery has to keep being rejected by
    # the closure rule, whose claim — "you said you proved impossibility" — is
    # the larger one. Order between two rejection rules never decides whether a
    # report is rejected, only which lie the reader is told about first.
    for transition in transitions:
        if transition.get("step_id") in failed_step_ids:
            raise AuditFailure(
                "transition relies on a step that a failed execution event blocked"
            )

    # An obstacle is the diagnosis the report hands a human, and its content
    # address covers exactly the fields a forger would want to rewrite. Without
    # re-deriving it, the blockage could be rewritten under its own identity, or
    # erased from both lists at once by remapping it onto a state that does not
    # exist.
    for node_id, node in nodes.items():
        if node.get("type") != "obstacle":
            continue
        payload = {
            "graph_id": node.get("graph_id"),
            "label": normalized_assertion(node.get("label", "")),
            "condition": normalized_assertion(node.get("condition", "")),
            "evidence_needed": sorted(
                normalized_assertion(item) for item in node.get("evidence_needed", [])
            ),
            "blocked_step_id": node.get("blocked_step_id"),
            "source_state_id": node.get("source_state_id"),
        }
        if node_id != "obstacle-" + digest(payload)[:12]:
            raise AuditFailure("obstacle id does not match its declared blockage")
        # Recomputing the address consistently onto a state that does not exist
        # erases the blockage from the expected frontier AND from the reported
        # one, so id integrity alone cannot see it.
        if node.get("source_state_id") not in nodes:
            raise AuditFailure("obstacle blocks a state absent from the graph")

    expected_frontier = {
        node_id
        for node_id, node in nodes.items()
        if node.get("type") == "obstacle" and node.get("source_state_id") in reachable
    }
    reported_frontier = {
        item.get("obstacle_id") for item in report.get("blocking_frontier", [])
    }
    for item in report.get("blocking_frontier", []):
        node = nodes.get(item.get("obstacle_id"))
        if node is None:
            continue
        if any(
            item.get(field) != node.get(field)
            for field in ("label", "condition", "evidence_needed",
                          "blocked_step_id", "source_state_id")
        ):
            raise AuditFailure("blocking frontier entry contradicts its obstacle node")
    if expected_frontier - reported_frontier:
        raise AuditFailure("blocking frontier omits a reachable blocked step")
    if reported_frontier - expected_frontier:
        raise AuditFailure("blocking frontier cites an obstacle absent from the graph")

    # An event chain records what was executed against THIS problem. Without an
    # anchor a valid chain is portable to any specification that happens to
    # declare a method by the same name.
    for event in report.get("events_applied", []):
        if event.get("input_sha256") != digest(spec) or event.get(
            "contract_sha256"
        ) != contract["contract_sha256"]:
            raise AuditFailure("planning event chain is not anchored to the specification")

    audit_planning_events(report.get("events_applied", []))
    shortest = independently_shortest_solution_path(
        report["origin_state_id"], report["destination_state_id"], transitions
    )
    recorded = report.get("optimal_path")
    if report.get("status") == "plan_found":
        if shortest is None or recorded is None:
            raise AuditFailure("solution report claims a path that does not exist")
        if shortest[0] != recorded["atomic_step_count"] or shortest[1] != recorded["transition_ids"]:
            raise AuditFailure("recorded solution path is not globally optimal")
    elif report.get("status") == "no_verified_path":
        if shortest is not None or recorded is not None:
            raise AuditFailure("solution report missed an available verified path")
    else:
        raise AuditFailure("unknown solution report status")

    # The planning journal is the chronology a frontend replays into a drawing,
    # and a drawing is what a human ends up believing. Nothing else in this
    # audit reads it, so without these rules it is the one field of the report
    # where lying is free: the graph, the path and the frontier would all still
    # check out while the story of how they came to be was rewritten.
    #
    # What is verified here is the journal AGAINST the artefacts this audit has
    # already proven — the node set of the final graph, the edges it holds, and
    # the optimal path recomputed above. Parentage
    # (``from_state_id``/``via_step_id``/``origin_kind``) used to be the one
    # thing left out; it is checked below, for the one direction in which an
    # edge can carry the check. See docs/JORNAL_DE_PLANEJAMENTO.md.
    journal = report.get("planning_journal")
    if not isinstance(journal, list):
        # Absent or malformed is treated as empty, never waved through: the
        # emptiness is then caught by the omission rule below, with a message,
        # instead of by a TypeError, which rejects without auditing anything.
        journal = []
    if [
        entry.get("seq") if isinstance(entry, dict) else None for entry in journal
    ] != list(range(len(journal))):
        raise AuditFailure("planning journal sequence is not contiguous from zero")
    previous_round = 0
    for entry in journal:
        current_round = entry.get("round")
        if (
            not isinstance(current_round, int)
            or isinstance(current_round, bool)
            or current_round < previous_round
        ):
            raise AuditFailure("planning journal rounds are not monotonic")
        previous_round = current_round
    # Three species create a node, one per node type. A journal that can name a
    # node the graph does not hold can draw a state that never existed; one that
    # can name it twice can give the same node two different parents.
    creation_field = {
        "state_created": "state_id",
        "step_created": "step_id",
        "obstacle_recorded": "obstacle_id",
    }
    created: set[str] = set()
    for entry in journal:
        field = creation_field.get(entry.get("kind"))
        if field is None:
            continue
        node_id = entry.get(field)
        if node_id not in nodes:
            raise AuditFailure(
                "planning journal creates a node absent from the final graph"
            )
        if node_id in created:
            raise AuditFailure("planning journal creates the same node twice")
        created.add(node_id)
    if set(nodes) - created:
        raise AuditFailure(
            "planning journal omits the creation of a node the graph holds"
        )
    # PARENTAGE. Above, every node is born exactly once; here, the birth has to
    # name a parent the graph agrees with. Without this the frontend draws the
    # arrows of descent straight from the report's word: graph, path and
    # frontier all still check out while the story of who generated whom is
    # rewritten.
    #
    # Two ``raise``, not one with an ``or``: the ``--strict`` census counts per
    # ``raise``, and the second is the ESCAPE HATCH of the first — stamping the
    # lying event with an ``origin_kind`` outside the clause would put parentage
    # back on the honour system. Same reason ``creates a node absent`` and
    # ``creates the same node twice`` are two.
    parented = {
        (
            transition.get("source"),
            transition.get("target"),
            transition.get("step_id"),
        )
        for transition in transitions
    }
    truncated = report.get("termination_reason") in JOURNAL_TRUNCATION_REASONS
    births = [entry for entry in journal if entry.get("kind") == "state_created"]
    last_birth = births[-1] if births else None
    for entry in births:
        origin_kind = entry.get("origin_kind")
        if origin_kind not in JOURNAL_ORIGIN_KINDS:
            raise AuditFailure(
                "planning journal creation declares an unknown origin kind"
            )
        if origin_kind != JOURNAL_PARENTED_ORIGIN:
            continue
        if (
            entry.get("from_state_id"),
            entry.get("state_id"),
            entry.get("via_step_id"),
        ) in parented:
            continue
        # The truncation casualty, and only it. Three fences, all required:
        # the report says a budget stopped it, this is the LAST birth, and the
        # parts it names exist and are of the right type. See the note on
        # ``JOURNAL_TRUNCATION_REASONS`` for the fourth fence that was tried and
        # removed for rejecting honest reports.
        cut_short = (
            truncated
            and entry is last_birth
            and nodes.get(entry.get("from_state_id"), {}).get("type") == "state"
            and nodes.get(entry.get("via_step_id"), {}).get("type") == "step"
        )
        if cut_short:
            continue
        raise AuditFailure(
            "planning journal creation cites a parentage the graph does not hold"
        )
    # One comparison, two lies: a ``path_found`` that cites other transitions,
    # and a journal that omits it while the report claims a plan. The recorded
    # path was proven optimal a few lines above, so tying the journal to it ties
    # the journal to something this auditor derived itself.
    replayed = [
        [
            entry.get("transition_ids"),
            entry.get("state_ids"),
            entry.get("step_ids"),
            entry.get("atomic_step_count"),
        ]
        for entry in journal
        if entry.get("kind") == "path_found"
    ]
    expected_replay = (
        []
        if recorded is None
        else [
            [
                recorded.get("transition_ids"),
                recorded.get("state_ids"),
                recorded.get("step_ids"),
                recorded.get("atomic_step_count"),
            ]
        ]
    )
    if replayed != expected_replay:
        raise AuditFailure(
            "planning journal path contradicts the recorded optimal path"
        )

    expected_run = f"solve-{digest({'spec': spec, 'contract': contract, 'events': report.get('events_applied', [])})[:16]}"
    if report.get("run_id") != expected_run:
        raise AuditFailure("solution run id is invalid")
    return {
        "independently_verified": True,
        "run_id": report["run_id"],
        "atomic_step_count": shortest[0] if shortest else None,
        "transitions_checked": len(transitions),
        "nested_discoveries_checked": discovery_audit["discoveries_checked"],
        "report_sha256": digest(report),
        "auditor": "independent_audit.py",
        "imports_discovery_harness": False,
    }


def main(argv: Sequence[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("spec", type=Path)
    parser.add_argument("report", type=Path)
    args = parser.parse_args(argv)
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    try:
        spec = json.loads(args.spec.read_text(encoding="utf-8"))
        report = json.loads(args.report.read_text(encoding="utf-8"))
        result = (
            audit_solution_graph(spec, report)
            if report.get("report_type") == "solution_graph"
            else audit(spec, report)
        )
        print(json.dumps(result, ensure_ascii=False, indent=2, sort_keys=True))
    except (AuditFailure, OSError, KeyError, TypeError, ValueError, json.JSONDecodeError) as error:
        print(f"independent audit failed: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
