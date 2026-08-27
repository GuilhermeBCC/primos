"""Generic, deterministic harness for generating verifiable discoveries.

Input is a JSON problem specification containing a problem statement, what is
already known, and one or more analyzers. The harness proposes hypotheses from
one part of the information, tries to falsify them using held-out information or
proof checking, filters already-known claims, and emits an auditable report.

Only Python's standard library is required.
"""

from __future__ import annotations

import argparse
import ast
import difflib
import hashlib
import importlib.util
import itertools
import json
import math
import os
import platform
import random
import re
import ssl
import sys
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
from dataclasses import dataclass
from fractions import Fraction
from pathlib import Path
from typing import Any, Callable, Iterable, Protocol, Sequence

try:
    from .solution_graph import (
        PlanningError,
        approve_contract as approve_planning_contract,
        planning_config,
        propose_contract as propose_planning_contract,
        solve as solve_with_graph,
        validate_contract as validate_planning_contract,
    )
except ImportError:  # Allow direct execution as python src/discovery_harness.py.
    from solution_graph import (  # type: ignore[no-redef]
        PlanningError,
        approve_contract as approve_planning_contract,
        planning_config,
        propose_contract as propose_planning_contract,
        solve as solve_with_graph,
        validate_contract as validate_planning_contract,
    )


HARNESS_VERSION = "2.1.0"
INDEPENDENT_AUDIT_KINDS = {
    "polynomial_relation",
    "monotonicity",
    "periodic_sequence",
    "modular_invariant",
    "column_constant",
    "affine_columns",
    "column_relation",
    "column_order",
    "linear_regression",
    "expression_invariant",
    "logic_fact",
}


class HarnessError(RuntimeError):
    """Raised when a specification or evidence invariant is invalid."""


@dataclass(frozen=True)
class Candidate:
    analyzer: str
    statement: str
    formal: dict[str, Any]
    complexity: int
    generation_evidence: dict[str, Any]
    verification_mode: str = "holdout"

    @property
    def fingerprint(self) -> str:
        payload = canonical_json(self.formal, pretty=False).encode("utf-8")
        return hashlib.sha256(payload).hexdigest()

    @property
    def discovery_id(self) -> str:
        return f"discovery-{self.fingerprint[:12]}"


@dataclass
class AnalyzerResult:
    candidates: list[Candidate]
    proof_certificates: dict[str, dict[str, Any]] | None = None
    model_calls: list[dict[str, Any]] | None = None


@dataclass(frozen=True)
class AnalyzerContext:
    spec: dict[str, Any]
    analyzer_id: str
    analyzer: dict[str, Any]
    train_rows: list[dict[str, Any]]
    holdout_rows: list[dict[str, Any]]
    model_client: "ModelClient | None"


class ModelClient(Protocol):
    def structured(
        self,
        *,
        model: str,
        instructions: str,
        input_text: str,
        schema_name: str,
        schema: dict[str, Any],
        reasoning_effort: str,
    ) -> tuple[dict[str, Any], dict[str, Any]]: ...


AnalyzerGenerator = Callable[[AnalyzerContext], AnalyzerResult]
AnalyzerValidator = Callable[[dict[str, Any], str, dict[str, Any]], None]


@dataclass(frozen=True)
class AnalyzerPlugin:
    name: str
    generate: AnalyzerGenerator
    validate: AnalyzerValidator
    description: str


ANALYZER_REGISTRY: dict[str, AnalyzerPlugin] = {}


@dataclass(frozen=True)
class VerificationContext:
    candidate: Candidate
    observations: list[dict[str, Any]]
    train_rows: list[dict[str, Any]]
    holdout_rows: list[dict[str, Any]]
    adjusted_p_value: float | None
    proof_certificate: dict[str, Any] | None
    base_facts: set[tuple[str, tuple[Any, ...]]]
    rules_by_id: dict[str, dict[str, Any]]


Verifier = Callable[[VerificationContext], dict[str, Any]]


@dataclass(frozen=True)
class VerifierPlugin:
    name: str
    verify: Verifier
    description: str


VERIFIER_REGISTRY: dict[str, VerifierPlugin] = {}


def register_analyzer(
    name: str,
    generate: AnalyzerGenerator,
    validate: AnalyzerValidator,
    description: str,
) -> None:
    if not re.fullmatch(r"[a-z][a-z0-9_-]*", name):
        raise HarnessError(f"invalid analyzer plugin name: {name!r}")
    if name in ANALYZER_REGISTRY:
        raise HarnessError(f"analyzer plugin already registered: {name}")
    ANALYZER_REGISTRY[name] = AnalyzerPlugin(name, generate, validate, description)


def unregister_analyzer(name: str) -> None:
    ANALYZER_REGISTRY.pop(name, None)


def register_verifier(name: str, verify: Verifier, description: str) -> None:
    if not re.fullmatch(r"[a-z][a-z0-9_-]*", name):
        raise HarnessError(f"invalid verifier plugin name: {name!r}")
    if name in VERIFIER_REGISTRY:
        raise HarnessError(f"verifier plugin already registered: {name}")
    VERIFIER_REGISTRY[name] = VerifierPlugin(name, verify, description)


def unregister_verifier(name: str) -> None:
    VERIFIER_REGISTRY.pop(name, None)


def load_plugin(path: Path) -> None:
    """Load a trusted local plugin that calls register_analyzer at import time."""
    resolved = path.resolve()
    if not resolved.is_file() or resolved.suffix != ".py":
        raise HarnessError(f"plugin must be an existing .py file: {path}")
    module_name = f"discovery_plugin_{hashlib.sha256(str(resolved).encode()).hexdigest()[:12]}"
    module_spec = importlib.util.spec_from_file_location(module_name, resolved)
    if module_spec is None or module_spec.loader is None:
        raise HarnessError(f"cannot load plugin: {resolved}")
    module = importlib.util.module_from_spec(module_spec)
    module_spec.loader.exec_module(module)


def canonical_json(data: Any, *, pretty: bool = True) -> str:
    separators = None if pretty else (",", ":")
    indent = 2 if pretty else None
    return (
        json.dumps(
            data,
            ensure_ascii=False,
            indent=indent,
            separators=separators,
            sort_keys=True,
        )
        + ("\n" if pretty else "")
    )


def canonical_hash(data: Any) -> str:
    return hashlib.sha256(canonical_json(data, pretty=False).encode("utf-8")).hexdigest()


DEFAULT_MODEL_API_BASE_URL = "http://localhost:11434/v1"


def truthy_environment(name: str, default: bool = False) -> bool:
    raw = os.environ.get(name)
    if raw is None or not raw.strip():
        return default
    return raw.strip().lower() in {"1", "true", "yes", "on"}


class ChatCompletionsClient:
    """Structured-output client for any server speaking the chat/completions
    dialect.

    The dialect is the portable one: a POST to ``<base>/chat/completions``
    carrying ``messages`` and a strict ``response_format`` of type
    ``json_schema``. Local runtimes serve it without an account, so the harness
    needs no hosted service to exercise a real model.

    Configuration is neutral and comes from the environment:

    ``MODEL_API_BASE_URL``
        Base URL of the server, default ``http://localhost:11434/v1`` — a
        loopback address, never a paid endpoint.
    ``MODEL_API_KEY``
        Optional. A local server needs no credential, so an absent key is not
        an error and no ``Authorization`` header is sent.
    ``MODEL_API_MINIMAL_REQUEST``
        Send only the portable core (``model``, ``messages``,
        ``response_format``) for servers that reject unknown request fields.

    There is no third-party dependency. The trace records only non-secret
    metadata and the parsed output, so a run can be replayed. The key is never
    written to the trace, and it is redacted from error text.
    """

    def __init__(
        self,
        base_url: str | None = None,
        api_key: str | None = None,
        timeout_seconds: int = 120,
        minimal_request: bool | None = None,
    ):
        configured = (
            base_url
            or os.environ.get("MODEL_API_BASE_URL")
            or DEFAULT_MODEL_API_BASE_URL
        ).strip().rstrip("/")
        scheme = urllib.parse.urlsplit(configured).scheme
        if scheme not in {"http", "https"}:
            raise HarnessError(
                "MODEL_API_BASE_URL must be an http or https URL, "
                f"received {configured!r}"
            )
        self.base_url = configured
        self.endpoint = (
            configured
            if configured.endswith("/chat/completions")
            else f"{configured}/chat/completions"
        )
        self.api_key = api_key if api_key is not None else os.environ.get("MODEL_API_KEY")
        self.timeout_seconds = timeout_seconds
        self.minimal_request = (
            truthy_environment("MODEL_API_MINIMAL_REQUEST")
            if minimal_request is None
            else minimal_request
        )

    def redacted(self, text: str) -> str:
        """Never let a configured credential reach a message, log or report."""
        return text.replace(self.api_key, "***") if self.api_key else text

    def structured(
        self,
        *,
        model: str,
        instructions: str,
        input_text: str,
        schema_name: str,
        schema: dict[str, Any],
        reasoning_effort: str,
    ) -> tuple[dict[str, Any], dict[str, Any]]:
        request_body: dict[str, Any] = {
            "model": model,
            "messages": [
                {"role": "system", "content": instructions},
                {"role": "user", "content": input_text},
            ],
            "response_format": {
                "type": "json_schema",
                "json_schema": {
                    "name": schema_name,
                    "strict": True,
                    "schema": schema,
                },
            },
        }
        if not self.minimal_request:
            request_body["store"] = False
            if reasoning_effort:
                request_body["reasoning_effort"] = reasoning_effort
        encoded = canonical_json(request_body, pretty=False).encode("utf-8")
        headers = {"Content-Type": "application/json"}
        if self.api_key:
            headers["Authorization"] = f"Bearer {self.api_key}"
        request = urllib.request.Request(
            self.endpoint,
            data=encoded,
            method="POST",
            headers=headers,
        )
        try:
            with urllib.request.urlopen(
                request,
                timeout=self.timeout_seconds,
                context=(
                    ssl.create_default_context()
                    if self.endpoint.startswith("https://")
                    else None
                ),
            ) as response:
                raw = json.loads(response.read().decode("utf-8"))
        except urllib.error.HTTPError as error:
            detail = error.read().decode("utf-8", errors="replace")[:1000]
            raise HarnessError(
                self.redacted(f"model server returned HTTP {error.code}: {detail}")
            ) from error
        except urllib.error.URLError as error:
            raise HarnessError(
                self.redacted(f"model server request failed: {error.reason}")
            ) from error

        choices = raw.get("choices") or []
        first = choices[0] if choices and isinstance(choices[0], dict) else {}
        message = first.get("message") or {}
        refusal = message.get("refusal")
        if refusal:
            raise HarnessError(f"model refused discovery generation: {refusal}")
        output_text = message.get("content")
        if isinstance(output_text, list):
            output_text = "".join(
                part.get("text", "")
                for part in output_text
                if isinstance(part, dict)
            )
        if not output_text:
            raise HarnessError("model server did not return structured output text")
        try:
            parsed = json.loads(output_text)
        except json.JSONDecodeError as error:
            raise HarnessError("model server returned invalid structured JSON") from error
        trace = {
            "provider": "chat_completions",
            "response_id": raw.get("id"),
            "model": raw.get("model", model),
            "requested_model": model,
            "request_sha256": canonical_hash(request_body),
            "schema_sha256": canonical_hash(schema),
            "parsed_output": parsed,
            "usage": raw.get("usage", {}),
        }
        return parsed, trace


class ReplayModelClient:
    """Replay previously recorded structured model outputs deterministically."""

    def __init__(self, traces: Sequence[dict[str, Any]]):
        self.traces = list(traces)
        self.position = 0

    def structured(
        self,
        *,
        model: str,
        instructions: str,
        input_text: str,
        schema_name: str,
        schema: dict[str, Any],
        reasoning_effort: str,
    ) -> tuple[dict[str, Any], dict[str, Any]]:
        if self.position >= len(self.traces):
            raise HarnessError("model replay trace is exhausted")
        trace = self.traces[self.position]
        self.position += 1
        if trace.get("schema_sha256") != canonical_hash(schema):
            raise HarnessError("model replay schema does not match current analyzer")
        if trace.get("requested_model", trace.get("model")) != model:
            raise HarnessError(
                f"model replay expected "
                f"{trace.get('requested_model', trace.get('model'))!r}, received {model!r}"
            )
        return trace["parsed_output"], dict(trace)


def normalized_text(value: str) -> str:
    return " ".join(value.casefold().split())


SEMANTIC_REWRITES = {
    "strictly increasing": "monotonic increase",
    "estritamente crescente": "monotonic increase",
    "always increases": "monotonic increase",
    "is increasing": "monotonic increase",
    "strictly decreasing": "monotonic decrease",
    "estritamente decrescente": "monotonic decrease",
    "is decreasing": "monotonic decrease",
    "for every supplied observation": "",
    "in every supplied row": "",
    "para toda observação": "",
}


def semantic_normalize(value: str) -> str:
    text = unicodedata.normalize("NFKD", value.casefold())
    text = "".join(character for character in text if not unicodedata.combining(character))
    for source, target in SEMANTIC_REWRITES.items():
        text = text.replace(source, target)
    text = re.sub(r"[^a-z0-9_+*=/<>.-]+", " ", text)
    return " ".join(text.split())


def semantic_similarity(left: str, right: str) -> float:
    left_normalized = semantic_normalize(left)
    right_normalized = semantic_normalize(right)
    if left_normalized == right_normalized:
        return 1.0
    left_tokens = set(left_normalized.split())
    right_tokens = set(right_normalized.split())
    union = left_tokens | right_tokens
    jaccard = len(left_tokens & right_tokens) / len(union) if union else 1.0
    sequence = difflib.SequenceMatcher(
        None, left_normalized, right_normalized, autojunk=False
    ).ratio()
    return max(jaccard, sequence)


def as_fraction(value: Any, label: str = "value") -> Fraction:
    if isinstance(value, bool):
        raise HarnessError(f"{label} must be numeric, not boolean")
    if isinstance(value, (int, float, str)):
        try:
            return Fraction(str(value))
        except (ValueError, ZeroDivisionError) as error:
            raise HarnessError(f"{label} is not an exact number: {value!r}") from error
    raise HarnessError(f"{label} is not numeric: {value!r}")


def fraction_text(value: Fraction) -> str:
    if value.denominator == 1:
        return str(value.numerator)
    return f"{value.numerator}/{value.denominator}"


def row_id(row: dict[str, Any], position: int) -> str:
    return str(row.get("id", f"row-{position}"))


def require_mapping(value: Any, label: str) -> dict[str, Any]:
    if not isinstance(value, dict):
        raise HarnessError(f"{label} must be an object")
    return value


def require_list(value: Any, label: str) -> list[Any]:
    if not isinstance(value, list):
        raise HarnessError(f"{label} must be an array")
    return value


def validate_atom(atom: Any, label: str, *, allow_variables: bool) -> None:
    atom = require_mapping(atom, label)
    predicate = atom.get("predicate")
    arguments = atom.get("arguments")
    if not isinstance(predicate, str) or not predicate.strip():
        raise HarnessError(f"{label}.predicate must be a non-empty string")
    require_list(arguments, f"{label}.arguments")
    for position, argument in enumerate(arguments):
        if isinstance(argument, (dict, list)) or argument is None:
            raise HarnessError(f"{label}.arguments[{position}] must be a scalar")
        if (
            not allow_variables
            and isinstance(argument, str)
            and argument.startswith("?")
        ):
            raise HarnessError(f"{label} facts cannot contain variables")


def validate_spec(spec: Any) -> dict[str, Any]:
    spec = require_mapping(spec, "specification")
    if spec.get("schema_version") not in ("1.0", "1.1"):
        raise HarnessError("schema_version must be '1.0' or '1.1'")

    for required in ("problem", "knowledge", "discovery"):
        if required not in spec:
            raise HarnessError(f"specification requires {required!r}")

    problem = require_mapping(spec.get("problem"), "problem")
    if not isinstance(problem.get("statement"), str) or not problem["statement"].strip():
        raise HarnessError("problem.statement must be a non-empty string")

    knowledge = require_mapping(spec.get("knowledge", {}), "knowledge")
    claims = require_list(knowledge.get("claims", []), "knowledge.claims")
    for position, claim in enumerate(claims):
        claim = require_mapping(claim, f"knowledge.claims[{position}]")
        if not isinstance(claim.get("statement"), str):
            raise HarnessError(
                f"knowledge.claims[{position}].statement must be a string"
            )
        if "formal" in claim:
            require_mapping(claim["formal"], f"knowledge.claims[{position}].formal")

    observations = require_list(
        knowledge.get("observations", []), "knowledge.observations"
    )
    observed_ids: set[str] = set()
    for position, row in enumerate(observations):
        row = require_mapping(row, f"knowledge.observations[{position}]")
        identifier = row_id(row, position)
        if identifier in observed_ids:
            raise HarnessError(f"duplicate observation id: {identifier!r}")
        observed_ids.add(identifier)

    facts = require_list(knowledge.get("facts", []), "knowledge.facts")
    for position, fact in enumerate(facts):
        validate_atom(fact, f"knowledge.facts[{position}]", allow_variables=False)

    rules = require_list(knowledge.get("rules", []), "knowledge.rules")
    rule_ids: set[str] = set()
    for position, rule in enumerate(rules):
        rule = require_mapping(rule, f"knowledge.rules[{position}]")
        rule_identifier = rule.get("id")
        if not isinstance(rule_identifier, str) or not rule_identifier:
            raise HarnessError(f"knowledge.rules[{position}].id must be a string")
        if rule_identifier in rule_ids:
            raise HarnessError(f"duplicate rule id: {rule_identifier!r}")
        rule_ids.add(rule_identifier)
        premises = require_list(rule.get("if"), f"knowledge.rules[{position}].if")
        if not premises:
            raise HarnessError(f"knowledge.rules[{position}].if cannot be empty")
        for premise_position, premise in enumerate(premises):
            validate_atom(
                premise,
                f"knowledge.rules[{position}].if[{premise_position}]",
                allow_variables=True,
            )
        validate_atom(
            rule.get("then"),
            f"knowledge.rules[{position}].then",
            allow_variables=True,
        )
        premise_variables = {
            argument
            for premise in premises
            for argument in premise["arguments"]
            if is_variable(argument)
        }
        conclusion_variables = {
            argument
            for argument in rule["then"]["arguments"]
            if is_variable(argument)
        }
        unbound = conclusion_variables - premise_variables
        if unbound:
            raise HarnessError(
                f"knowledge.rules[{position}] has conclusion variables not bound "
                f"by its premises: {sorted(unbound)}"
            )

    discovery = require_mapping(spec.get("discovery"), "discovery")
    analyzers = require_list(discovery.get("analyzers"), "discovery.analyzers")
    if not analyzers:
        raise HarnessError("discovery.analyzers cannot be empty")
    analyzer_ids: set[str] = set()
    for position, analyzer in enumerate(analyzers):
        analyzer = require_mapping(analyzer, f"discovery.analyzers[{position}]")
        analyzer_type = analyzer.get("type")
        if analyzer_type not in ANALYZER_REGISTRY:
            raise HarnessError(
                f"unsupported analyzer {analyzer_type!r}; "
                f"choose one of {', '.join(sorted(ANALYZER_REGISTRY))}"
            )
        analyzer_id = str(analyzer.get("id", f"{analyzer_type}-{position + 1}"))
        if analyzer_id in analyzer_ids:
            raise HarnessError(f"duplicate analyzer id: {analyzer_id!r}")
        analyzer_ids.add(analyzer_id)
        ANALYZER_REGISTRY[analyzer_type].validate(analyzer, analyzer_id, spec)

    split = discovery.get("split", {})
    split = require_mapping(split, "discovery.split")
    try:
        fraction = float(split.get("train_fraction", 0.67))
    except (TypeError, ValueError) as error:
        raise HarnessError(
            "discovery.split.train_fraction must be numeric"
        ) from error
    if not 0.0 < fraction < 1.0:
        raise HarnessError("discovery.split.train_fraction must be between 0 and 1")
    for field, default in (("min_train", 4), ("min_holdout", 2)):
        number = split.get(field, default)
        if not isinstance(number, int) or isinstance(number, bool) or number < 1:
            raise HarnessError(f"discovery.split.{field} must be a positive integer")

    max_discoveries = discovery.get("max_discoveries", 20)
    if not isinstance(max_discoveries, int) or max_discoveries < 1:
        raise HarnessError("discovery.max_discoveries must be a positive integer")
    limits = require_mapping(discovery.get("limits", {}), "discovery.limits")
    for field, default in (
        ("max_candidates", 500),
        ("max_logic_facts", 5000),
        ("max_rule_matches", 50000),
        ("max_model_calls", 4),
        ("max_permutations", 5000),
        ("max_bootstrap_samples", 5000),
    ):
        value = limits.get(field, default)
        if not isinstance(value, int) or isinstance(value, bool) or value < 1:
            raise HarnessError(f"discovery.limits.{field} must be a positive integer")
    threshold = discovery.get("semantic_novelty_threshold", 0.84)
    if not isinstance(threshold, (int, float)) or not 0.0 <= float(threshold) <= 1.0:
        raise HarnessError("semantic_novelty_threshold must be between 0 and 1")
    if "planning" in spec:
        if spec["schema_version"] != "1.1":
            raise HarnessError("planning requires schema_version '1.1'")
        try:
            planning_config(spec)
        except PlanningError as error:
            raise HarnessError(str(error)) from error
    return spec


def partition_rows(
    rows: list[dict[str, Any]], discovery: dict[str, Any]
) -> tuple[list[dict[str, Any]], list[dict[str, Any]]]:
    split = discovery.get("split", {})
    train_fraction = float(split.get("train_fraction", 0.67))
    min_train = int(split.get("min_train", 4))
    min_holdout = int(split.get("min_holdout", 2))
    if len(rows) < min_train + min_holdout:
        raise HarnessError(
            f"need at least {min_train + min_holdout} observations for the requested "
            f"split, received {len(rows)}"
        )
    cut = max(min_train, math.floor(len(rows) * train_fraction))
    cut = min(cut, len(rows) - min_holdout)
    return rows[:cut], rows[cut:]


def polynomial_value(coefficients: Sequence[Fraction], x: Fraction) -> Fraction:
    result = Fraction(0)
    for coefficient in reversed(coefficients):
        result = result * x + coefficient
    return result


def interpolate_polynomial(points: Sequence[tuple[Fraction, Fraction]]) -> list[Fraction]:
    """Return power-basis coefficients for the unique polynomial through points."""
    size = len(points)
    matrix: list[list[Fraction]] = []
    for x, y in points:
        matrix.append([x**power for power in range(size)] + [y])

    for column in range(size):
        pivot = next(
            (row for row in range(column, size) if matrix[row][column] != 0),
            None,
        )
        if pivot is None:
            raise HarnessError("sequence indices must be distinct")
        matrix[column], matrix[pivot] = matrix[pivot], matrix[column]
        scale = matrix[column][column]
        matrix[column] = [entry / scale for entry in matrix[column]]
        for row in range(size):
            if row == column:
                continue
            factor = matrix[row][column]
            if factor != 0:
                matrix[row] = [
                    entry - factor * pivot_entry
                    for entry, pivot_entry in zip(matrix[row], matrix[column])
                ]
    coefficients = [matrix[row][-1] for row in range(size)]
    while len(coefficients) > 1 and coefficients[-1] == 0:
        coefficients.pop()
    return coefficients


def format_polynomial(coefficients: Sequence[Fraction], variable: str) -> str:
    terms: list[tuple[str, str]] = []
    for power, coefficient in enumerate(coefficients):
        if coefficient == 0:
            continue
        sign = "-" if coefficient < 0 else "+"
        magnitude = abs(coefficient)
        if power == 0:
            body = fraction_text(magnitude)
        else:
            factor = "" if magnitude == 1 else f"{fraction_text(magnitude)}*"
            body = f"{factor}{variable}" if power == 1 else f"{factor}{variable}^{power}"
        terms.append((sign, body))
    if not terms:
        return "0"
    first_sign, first_body = terms[0]
    expression = ("-" if first_sign == "-" else "") + first_body
    for sign, body in terms[1:]:
        expression += f" {sign} {body}"
    return expression


def sequence_rows(
    rows: Sequence[dict[str, Any]], index: str, value: str
) -> list[tuple[Fraction, Fraction, dict[str, Any]]]:
    converted: list[tuple[Fraction, Fraction, dict[str, Any]]] = []
    for position, row in enumerate(rows):
        if index not in row or value not in row:
            raise HarnessError(
                f"observation {row_id(row, position)!r} needs columns {index!r} and {value!r}"
            )
        converted.append(
            (
                as_fraction(row[index], f"{row_id(row, position)}.{index}"),
                as_fraction(row[value], f"{row_id(row, position)}.{value}"),
                row,
            )
        )
    converted.sort(key=lambda item: item[0])
    indices = [item[0] for item in converted]
    if len(indices) != len(set(indices)):
        raise HarnessError(f"sequence index column {index!r} must contain unique values")
    return converted


def generate_sequence_candidates(
    analyzer_id: str,
    analyzer: dict[str, Any],
    train_rows: list[dict[str, Any]],
) -> list[Candidate]:
    index = analyzer["index"]
    value = analyzer["value"]
    converted = sequence_rows(train_rows, index, value)
    points = [(x, y) for x, y, _ in converted]
    identifiers_by_identity = {
        id(row): row_id(row, position) for position, row in enumerate(train_rows)
    }
    row_ids = [identifiers_by_identity[id(row)] for _, _, row in converted]
    candidates: list[Candidate] = []

    max_degree = int(analyzer.get("max_degree", 4))
    max_degree = min(max_degree, len(points) - 2)
    for degree in range(max_degree + 1):
        if len(points) < max(3, 2 * (degree + 1)):
            continue
        coefficients = interpolate_polynomial(points[: degree + 1])
        if len(coefficients) - 1 > degree:
            continue
        if all(polynomial_value(coefficients, x) == y for x, y in points):
            formal = {
                "kind": "polynomial_relation",
                "index": index,
                "value": value,
                "coefficients": [fraction_text(item) for item in coefficients],
            }
            candidates.append(
                Candidate(
                    analyzer=analyzer_id,
                    statement=(
                        f"{value} = {format_polynomial(coefficients, index)} "
                        "for every supplied observation"
                    ),
                    formal=formal,
                    complexity=2 + 2 * degree,
                    generation_evidence={
                        "generated_from_rows": row_ids,
                        "fit_method": "exact rational polynomial interpolation",
                        "degree": len(coefficients) - 1,
                    },
                )
            )
            break

    y_values = [y for _, y, _ in converted]
    if len(y_values) >= 2:
        if all(left < right for left, right in zip(y_values, y_values[1:])):
            direction = "strictly_increasing"
            phrase = "strictly increasing"
        elif all(left > right for left, right in zip(y_values, y_values[1:])):
            direction = "strictly_decreasing"
            phrase = "strictly decreasing"
        elif all(left <= right for left, right in zip(y_values, y_values[1:])):
            direction = "nondecreasing"
            phrase = "nondecreasing"
        elif all(left >= right for left, right in zip(y_values, y_values[1:])):
            direction = "nonincreasing"
            phrase = "nonincreasing"
        else:
            direction = ""
            phrase = ""
        if direction:
            candidates.append(
                Candidate(
                    analyzer=analyzer_id,
                    statement=f"{value} is {phrase} as {index} increases",
                    formal={
                        "kind": "monotonicity",
                        "index": index,
                        "value": value,
                        "direction": direction,
                    },
                    complexity=1,
                    generation_evidence={
                        "generated_from_rows": row_ids,
                        "comparison_count": len(y_values) - 1,
                    },
                )
            )

    if len(points) >= 3:
        steps = [right[0] - left[0] for left, right in zip(points, points[1:])]
        equally_spaced = bool(steps) and all(step == steps[0] for step in steps)
        if equally_spaced and steps[0] != 0:
            max_period = min(int(analyzer.get("max_period", 12)), len(points) // 2)
            for period in range(1, max_period + 1):
                if len(points) < 2 * period + 1:
                    continue
                if all(y_values[position] == y_values[position % period] for position in range(len(y_values))):
                    pattern = y_values[:period]
                    candidates.append(
                        Candidate(
                            analyzer=analyzer_id,
                            statement=(
                                f"{value} repeats with period {period} over equally spaced {index}"
                            ),
                            formal={
                                "kind": "periodic_sequence",
                                "index": index,
                                "value": value,
                                "index_origin": fraction_text(points[0][0]),
                                "index_step": fraction_text(steps[0]),
                                "period": period,
                                "pattern": [fraction_text(item) for item in pattern],
                            },
                            complexity=2 + period,
                            generation_evidence={
                                "generated_from_rows": row_ids,
                                "complete_cycles_in_training": len(points) // period,
                            },
                        )
                    )
                    break

    if y_values and all(value_item.denominator == 1 for value_item in y_values):
        valid_moduli: list[tuple[int, int]] = []
        for modulus in analyzer.get("moduli", [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]):
            if not isinstance(modulus, int) or modulus < 2:
                raise HarnessError("sequence moduli must be integers >= 2")
            residues = {item.numerator % modulus for item in y_values}
            if len(residues) == 1:
                valid_moduli.append((modulus, next(iter(residues))))
        if valid_moduli:
            modulus, residue = max(valid_moduli)
            candidates.append(
                Candidate(
                    analyzer=analyzer_id,
                    statement=f"{value} ≡ {residue} (mod {modulus})",
                    formal={
                        "kind": "modular_invariant",
                        "value": value,
                        "modulus": modulus,
                        "residue": residue,
                    },
                    complexity=2,
                    generation_evidence={"generated_from_rows": row_ids},
                )
            )
    return candidates


def infer_numeric_columns(
    analyzer: dict[str, Any], rows: Sequence[dict[str, Any]]
) -> list[str]:
    configured = analyzer.get("columns")
    if configured is not None:
        columns = require_list(configured, "table analyzer columns")
        if len(columns) < 2 or not all(isinstance(item, str) for item in columns):
            raise HarnessError("table analyzer columns must contain at least two names")
        return list(columns)
    common = set(rows[0])
    for row in rows[1:]:
        common &= set(row)
    common.discard("id")
    numeric: list[str] = []
    for column in sorted(common):
        try:
            for row in rows:
                as_fraction(row[column], column)
        except HarnessError:
            continue
        numeric.append(column)
    if len(numeric) < 2:
        raise HarnessError("table analyzer could not infer at least two numeric columns")
    return numeric


def table_relation_holds(formal: dict[str, Any], row: dict[str, Any]) -> bool:
    kind = formal["kind"]
    if kind == "column_constant":
        return as_fraction(row[formal["column"]]) == as_fraction(formal["constant"])
    if kind == "affine_columns":
        left = as_fraction(row[formal["input"]])
        right = as_fraction(row[formal["output"]])
        return right == as_fraction(formal["slope"]) * left + as_fraction(
            formal["intercept"]
        )
    if kind == "column_relation":
        left = as_fraction(row[formal["left"]])
        right = as_fraction(row[formal["right"]])
        result = as_fraction(row[formal["result"]])
        if formal["operator"] == "add":
            return left + right == result
        if formal["operator"] == "subtract":
            return left - right == result
        if formal["operator"] == "multiply":
            return left * right == result
        raise HarnessError(f"unknown column relation operator {formal['operator']!r}")
    if kind == "column_order":
        left = as_fraction(row[formal["left"]])
        right = as_fraction(row[formal["right"]])
        return left < right if formal["operator"] == "<" else left <= right
    raise HarnessError(f"cannot evaluate table candidate kind {kind!r}")


def generate_table_candidates(
    analyzer_id: str,
    analyzer: dict[str, Any],
    train_rows: list[dict[str, Any]],
) -> list[Candidate]:
    columns = infer_numeric_columns(analyzer, train_rows)
    max_columns = int(analyzer.get("max_columns", 20))
    if len(columns) > max_columns:
        raise HarnessError(
            f"table analyzer received {len(columns)} columns; max_columns={max_columns}"
        )
    max_candidates = int(analyzer.get("max_candidates", 500))
    for position, row in enumerate(train_rows):
        for column in columns:
            if column not in row:
                raise HarnessError(
                    f"observation {row_id(row, position)!r} lacks column {column!r}"
                )
            as_fraction(row[column], f"{row_id(row, position)}.{column}")
    evidence_rows = [row_id(row, position) for position, row in enumerate(train_rows)]
    candidates: list[Candidate] = []

    def add_candidate(statement: str, formal: dict[str, Any], complexity: int) -> None:
        if all(table_relation_holds(formal, row) for row in train_rows):
            if len(candidates) >= max_candidates:
                raise HarnessError(
                    f"table analyzer exceeded max_candidates={max_candidates}"
                )
            candidates.append(
                Candidate(
                    analyzer=analyzer_id,
                    statement=statement,
                    formal=formal,
                    complexity=complexity,
                    generation_evidence={
                        "generated_from_rows": evidence_rows,
                        "exact_checks": len(train_rows),
                    },
                )
            )

    for column in columns:
        first = as_fraction(train_rows[0][column])
        formal = {
            "kind": "column_constant",
            "column": column,
            "constant": fraction_text(first),
        }
        add_candidate(f"{column} is always {fraction_text(first)}", formal, 1)

    for left, right in itertools.combinations(columns, 2):
        pairs = [
            (as_fraction(row[left]), as_fraction(row[right])) for row in train_rows
        ]
        distinct = next(
            ((x2, y2) for x2, y2 in pairs[1:] if x2 != pairs[0][0]), None
        )
        if distinct is not None:
            x1, y1 = pairs[0]
            x2, y2 = distinct
            slope = (y2 - y1) / (x2 - x1)
            intercept = y1 - slope * x1
            formal = {
                "kind": "affine_columns",
                "input": left,
                "output": right,
                "slope": fraction_text(slope),
                "intercept": fraction_text(intercept),
            }
            add_candidate(
                f"{right} = {fraction_text(slope)}*{left} + {fraction_text(intercept)}",
                formal,
                3,
            )

        less = {
            "kind": "column_order",
            "left": left,
            "operator": "<",
            "right": right,
        }
        add_candidate(f"{left} < {right} in every supplied row", less, 1)
        reverse_less = {
            "kind": "column_order",
            "left": right,
            "operator": "<",
            "right": left,
        }
        add_candidate(f"{right} < {left} in every supplied row", reverse_less, 1)

    for result in columns:
        operands = [column for column in columns if column != result]
        for left, right in itertools.combinations(operands, 2):
            ordered_left, ordered_right = sorted((left, right))
            for operator, symbol, complexity in (
                ("add", "+", 2),
                ("multiply", "*", 3),
            ):
                formal = {
                    "kind": "column_relation",
                    "operator": operator,
                    "left": ordered_left,
                    "right": ordered_right,
                    "result": result,
                }
                add_candidate(
                    f"{ordered_left} {symbol} {ordered_right} = {result}",
                    formal,
                    complexity,
                )
        for left, right in itertools.permutations(operands, 2):
            formal = {
                "kind": "column_relation",
                "operator": "subtract",
                "left": left,
                "right": right,
                "result": result,
            }
            add_candidate(f"{left} - {right} = {result}", formal, 2)
    return candidates


ALLOWED_EXPRESSION_FUNCTIONS = {"abs", "sqrt", "min", "max"}


def expression_names(expression: str) -> set[str]:
    try:
        tree = ast.parse(expression, mode="eval")
    except SyntaxError as error:
        raise HarnessError(f"invalid candidate expression: {expression!r}") from error
    if sum(1 for _ in ast.walk(tree)) > 256:
        raise HarnessError("candidate expression exceeds the 256-node safety limit")
    names: set[str] = set()

    def inspect(node: ast.AST) -> None:
        if isinstance(node, ast.Expression):
            inspect(node.body)
        elif isinstance(node, ast.Name):
            names.add(node.id)
        elif isinstance(node, ast.Constant):
            if not isinstance(node.value, (int, float, bool)):
                raise HarnessError("expressions may contain only numeric constants")
            if isinstance(node.value, float) and not math.isfinite(node.value):
                raise HarnessError("expressions may not contain non-finite constants")
        elif isinstance(node, ast.BinOp) and isinstance(
            node.op, (ast.Add, ast.Sub, ast.Mult, ast.Div, ast.Pow, ast.Mod)
        ):
            inspect(node.left)
            inspect(node.right)
        elif isinstance(node, ast.UnaryOp) and isinstance(
            node.op, (ast.UAdd, ast.USub, ast.Not)
        ):
            inspect(node.operand)
        elif isinstance(node, ast.BoolOp) and isinstance(node.op, (ast.And, ast.Or)):
            for value in node.values:
                inspect(value)
        elif isinstance(node, ast.Compare) and all(
            isinstance(operator, (ast.Eq, ast.NotEq, ast.Lt, ast.LtE, ast.Gt, ast.GtE))
            for operator in node.ops
        ):
            inspect(node.left)
            for comparator in node.comparators:
                inspect(comparator)
        elif (
            isinstance(node, ast.Call)
            and isinstance(node.func, ast.Name)
            and node.func.id in ALLOWED_EXPRESSION_FUNCTIONS
            and not node.keywords
        ):
            for argument in node.args:
                inspect(argument)
        else:
            raise HarnessError(
                f"expression contains forbidden syntax: {type(node).__name__}"
            )

    inspect(tree)
    return names - ALLOWED_EXPRESSION_FUNCTIONS


def evaluate_expression(expression: str, row: dict[str, Any]) -> bool:
    tree = ast.parse(expression, mode="eval")

    def evaluate(node: ast.AST) -> Any:
        if isinstance(node, ast.Expression):
            return evaluate(node.body)
        if isinstance(node, ast.Name):
            if node.id not in row:
                raise HarnessError(f"expression references missing column {node.id!r}")
            return float(as_fraction(row[node.id], node.id))
        if isinstance(node, ast.Constant) and isinstance(node.value, (int, float, bool)):
            return node.value
        if isinstance(node, ast.BinOp):
            left, right = evaluate(node.left), evaluate(node.right)
            if isinstance(node.op, ast.Add):
                return left + right
            if isinstance(node.op, ast.Sub):
                return left - right
            if isinstance(node.op, ast.Mult):
                return left * right
            if isinstance(node.op, ast.Div):
                return left / right
            if isinstance(node.op, ast.Pow):
                if abs(right) > 8:
                    raise HarnessError("expression exponent exceeds safety limit 8")
                return left**right
            if isinstance(node.op, ast.Mod):
                return left % right
        if isinstance(node, ast.UnaryOp):
            operand = evaluate(node.operand)
            if isinstance(node.op, ast.UAdd):
                return +operand
            if isinstance(node.op, ast.USub):
                return -operand
            if isinstance(node.op, ast.Not):
                return not operand
        if isinstance(node, ast.BoolOp):
            values = [bool(evaluate(item)) for item in node.values]
            return all(values) if isinstance(node.op, ast.And) else any(values)
        if isinstance(node, ast.Compare):
            values = [evaluate(node.left)] + [evaluate(item) for item in node.comparators]
            for left, operator, right in zip(values, node.ops, values[1:]):
                passed = (
                    left == right
                    if isinstance(operator, ast.Eq)
                    else left != right
                    if isinstance(operator, ast.NotEq)
                    else left < right
                    if isinstance(operator, ast.Lt)
                    else left <= right
                    if isinstance(operator, ast.LtE)
                    else left > right
                    if isinstance(operator, ast.Gt)
                    else left >= right
                )
                if not passed:
                    return False
            return True
        if isinstance(node, ast.Call) and isinstance(node.func, ast.Name):
            arguments = [evaluate(item) for item in node.args]
            if node.func.id == "abs":
                return abs(*arguments)
            if node.func.id == "sqrt":
                return math.sqrt(*arguments)
            if node.func.id == "min":
                return min(arguments)
            if node.func.id == "max":
                return max(arguments)
        raise HarnessError(f"cannot evaluate expression node {type(node).__name__}")

    expression_names(expression)  # validate the complete tree before evaluation
    result = evaluate(tree)
    if not isinstance(result, bool):
        raise HarnessError("candidate expression must evaluate to a boolean")
    return result


MODEL_CANDIDATE_SCHEMA = {
    "type": "object",
    "properties": {
        "candidates": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "statement": {"type": "string"},
                    "rationale": {"type": "string"},
                    "importance": {"type": "number", "minimum": 0, "maximum": 1},
                    "expression": {"type": ["string", "null"]},
                    "falsification_test": {"type": "string"},
                    "evidence_needed": {"type": "array", "items": {"type": "string"}},
                },
                "required": [
                    "statement",
                    "rationale",
                    "importance",
                    "expression",
                    "falsification_test",
                    "evidence_needed",
                ],
                "additionalProperties": False,
            },
        }
    },
    "required": ["candidates"],
    "additionalProperties": False,
}


def generate_model_candidates(context: AnalyzerContext) -> AnalyzerResult:
    if context.model_client is None:
        raise HarnessError("model analyzer requires a model client")
    analyzer = context.analyzer
    max_candidates = int(analyzer.get("max_candidates", 8))
    columns = sorted(
        set.intersection(*(set(row) for row in context.train_rows)) - {"id"}
    ) if context.train_rows else []
    problem = context.spec["problem"]
    knowledge = context.spec["knowledge"]
    instructions = (
        "You generate falsifiable research hypotheses. Use the problem statement and "
        "known information operationally. Do not restate known claims. When a hypothesis "
        "can be tested row-by-row, provide a safe Python-like boolean expression using "
        "only listed numeric columns, constants, + - * / ** %, comparisons, boolean "
        "operators, and abs/sqrt/min/max. Include uncertainty through explicit tolerances. "
        "If it cannot be tested from the supplied observations, set expression to null and "
        "give a concrete falsification test. Never claim that an untested hypothesis is a discovery."
    )
    payload = {
        "problem": problem,
        "known_claims": knowledge.get("claims", []),
        "known_facts": knowledge.get("facts", []),
        "available_numeric_columns": columns,
        "training_observations_only": context.train_rows,
        "requested_candidate_count_max": max_candidates,
    }
    parsed, trace = context.model_client.structured(
        model=analyzer["model"],
        instructions=instructions,
        input_text=canonical_json(payload),
        schema_name="discovery_candidates",
        schema=MODEL_CANDIDATE_SCHEMA,
        reasoning_effort=analyzer.get("reasoning_effort", "high"),
    )
    raw_candidates = require_list(parsed.get("candidates"), "model candidates")
    if len(raw_candidates) > max_candidates:
        raise HarnessError(
            f"model returned {len(raw_candidates)} candidates, limit is {max_candidates}"
        )
    candidates: list[Candidate] = []
    available_columns = set(columns)
    for position, raw in enumerate(raw_candidates):
        raw = require_mapping(raw, f"model candidate {position}")
        expression = raw.get("expression")
        if expression is not None:
            if not isinstance(expression, str) or not expression.strip():
                raise HarnessError("model expression must be a non-empty string or null")
            referenced = expression_names(expression)
            unknown = referenced - available_columns
            if unknown:
                raise HarnessError(
                    f"model expression references unavailable columns: {sorted(unknown)}"
                )
            normalized_expression = ast.unparse(ast.parse(expression, mode="eval")).strip()
            formal = {
                "kind": "expression_invariant",
                "expression": normalized_expression,
                "columns": sorted(referenced),
            }
            mode = "expression_holdout"
        else:
            formal = {
                "kind": "research_proposal",
                "statement_sha256": hashlib.sha256(
                    raw["statement"].encode("utf-8")
                ).hexdigest(),
            }
            mode = "proposal"
        complexity = (
            sum(1 for _ in ast.walk(ast.parse(expression, mode="eval")))
            if expression
            else 50
        )
        candidates.append(
            Candidate(
                analyzer=context.analyzer_id,
                statement=raw["statement"],
                formal=formal,
                complexity=complexity,
                verification_mode=mode,
                generation_evidence={
                    "generator": "structured_output_model",
                    "rationale": raw["rationale"],
                    "importance": float(raw["importance"]),
                    "falsification_test": raw["falsification_test"],
                    "evidence_needed": raw["evidence_needed"],
                    "training_rows": [
                        row_id(row, index) for index, row in enumerate(context.train_rows)
                    ],
                },
            )
        )
    return AnalyzerResult(candidates, model_calls=[trace])


def linear_fit(xs: Sequence[float], ys: Sequence[float]) -> tuple[float, float, float]:
    x_mean = sum(xs) / len(xs)
    y_mean = sum(ys) / len(ys)
    denominator = sum((x - x_mean) ** 2 for x in xs)
    if denominator == 0:
        raise HarnessError("regression predictor must vary")
    slope = sum((x - x_mean) * (y - y_mean) for x, y in zip(xs, ys)) / denominator
    intercept = y_mean - slope * x_mean
    predictions = [intercept + slope * x for x in xs]
    residual = sum((y - predicted) ** 2 for y, predicted in zip(ys, predictions))
    total = sum((y - y_mean) ** 2 for y in ys)
    r_squared = 1.0 - residual / total if total else 1.0
    return slope, intercept, r_squared


def permutation_p_value(
    xs: Sequence[float], ys: Sequence[float], permutations: int, seed: int
) -> float:
    _, _, observed_r2 = linear_fit(xs, ys)
    generator = random.Random(seed)
    extreme = 0
    shuffled = list(ys)
    for _ in range(permutations):
        generator.shuffle(shuffled)
        try:
            _, _, shuffled_r2 = linear_fit(xs, shuffled)
        except HarnessError:
            shuffled_r2 = 0.0
        if shuffled_r2 >= observed_r2 - 1e-15:
            extreme += 1
    return (extreme + 1) / (permutations + 1)


def bootstrap_slope_interval(
    xs: Sequence[float], ys: Sequence[float], samples: int, seed: int
) -> tuple[float, float]:
    generator = random.Random(seed)
    slopes: list[float] = []
    for _ in range(samples):
        positions = [generator.randrange(len(xs)) for _ in xs]
        sampled_x = [xs[position] for position in positions]
        sampled_y = [ys[position] for position in positions]
        if len(set(sampled_x)) < 2:
            continue
        slopes.append(linear_fit(sampled_x, sampled_y)[0])
    if len(slopes) < max(20, samples // 4):
        raise HarnessError("not enough non-degenerate bootstrap samples")
    slopes.sort()
    lower = slopes[max(0, math.floor(0.025 * len(slopes)))]
    upper = slopes[min(len(slopes) - 1, math.floor(0.975 * len(slopes)))]
    return lower, upper


def generate_regression_candidates(context: AnalyzerContext) -> AnalyzerResult:
    analyzer = context.analyzer
    target = analyzer["target"]
    predictors = analyzer["predictors"]
    limits = context.spec["discovery"].get("limits", {})
    requested_permutations = int(analyzer.get("permutations", 499))
    permutations = min(requested_permutations, int(limits.get("max_permutations", 5000)))
    bootstrap_samples = min(
        int(analyzer.get("bootstrap_samples", 300)),
        int(limits.get("max_bootstrap_samples", 5000)),
    )
    if permutations < 19 or bootstrap_samples < 40:
        raise HarnessError(
            "regression requires at least 19 permutations and 40 bootstrap samples"
        )
    candidates: list[Candidate] = []
    for predictor in predictors:
        for position, row in enumerate(context.train_rows + context.holdout_rows):
            for column in (predictor, target):
                if column not in row:
                    raise HarnessError(
                        f"regression row {row_id(row, position)!r} lacks {column!r}"
                    )
        xs = [float(as_fraction(row[predictor], predictor)) for row in context.train_rows]
        ys = [float(as_fraction(row[target], target)) for row in context.train_rows]
        slope, intercept, train_r2 = linear_fit(xs, ys)
        seed_material = canonical_hash(
            {"analyzer": context.analyzer_id, "predictor": predictor, "rows": context.train_rows}
        )
        seed = int(seed_material[:16], 16)
        p_value = permutation_p_value(xs, ys, permutations, seed)
        ci_low, ci_high = bootstrap_slope_interval(
            xs, ys, bootstrap_samples, seed ^ 0xA5A5A5A5
        )
        formal = {
            "kind": "linear_regression",
            "predictor": predictor,
            "target": target,
            "slope": format(slope, ".17g"),
            "intercept": format(intercept, ".17g"),
        }
        candidates.append(
            Candidate(
                analyzer=context.analyzer_id,
                statement=(
                    f"{target} ≈ {format(intercept, '.6g')} + "
                    f"{format(slope, '.6g')}*{predictor}"
                ),
                formal=formal,
                complexity=3,
                verification_mode="statistical_holdout",
                generation_evidence={
                    "training_rows": [
                        row_id(row, index) for index, row in enumerate(context.train_rows)
                    ],
                    "train_r_squared": train_r2,
                    "permutation_p_value": p_value,
                    "permutations": permutations,
                    "slope_bootstrap_95_percent": [ci_low, ci_high],
                    "bootstrap_samples": bootstrap_samples,
                    "alpha": float(analyzer.get("alpha", 0.05)),
                    "minimum_holdout_r_squared": float(
                        analyzer.get("minimum_holdout_r_squared", 0.5)
                    ),
                },
            )
        )
    return AnalyzerResult(candidates)


def fact_key(atom: dict[str, Any]) -> tuple[str, tuple[Any, ...]]:
    return atom["predicate"], tuple(atom["arguments"])


def fact_dict(fact: tuple[str, tuple[Any, ...]]) -> dict[str, Any]:
    return {"predicate": fact[0], "arguments": list(fact[1])}


def fact_text(fact: tuple[str, tuple[Any, ...]]) -> str:
    return f"{fact[0]}({', '.join(str(item) for item in fact[1])})"


def is_variable(term: Any) -> bool:
    return isinstance(term, str) and term.startswith("?")


def unify(
    pattern: dict[str, Any],
    fact: tuple[str, tuple[Any, ...]],
    environment: dict[str, Any],
) -> dict[str, Any] | None:
    if pattern["predicate"] != fact[0] or len(pattern["arguments"]) != len(fact[1]):
        return None
    result = dict(environment)
    for term, value in zip(pattern["arguments"], fact[1]):
        if is_variable(term):
            if term in result and result[term] != value:
                return None
            result[term] = value
        elif term != value:
            return None
    return result


def instantiate(atom: dict[str, Any], environment: dict[str, Any]) -> tuple[str, tuple[Any, ...]]:
    arguments: list[Any] = []
    for term in atom["arguments"]:
        if is_variable(term):
            if term not in environment:
                raise HarnessError(f"unbound variable {term!r} in rule conclusion")
            arguments.append(environment[term])
        else:
            arguments.append(term)
    return atom["predicate"], tuple(arguments)


def matching_rule_environments(
    rule: dict[str, Any],
    facts: set[tuple[str, tuple[Any, ...]]],
    max_matches: int = 50000,
) -> list[tuple[dict[str, Any], list[tuple[str, tuple[Any, ...]]]]]:
    matches: list[tuple[dict[str, Any], list[tuple[str, tuple[Any, ...]]]]] = [({}, [])]
    ordered_facts = sorted(facts, key=lambda item: canonical_json(fact_dict(item), pretty=False))
    for premise in rule["if"]:
        next_matches: list[
            tuple[dict[str, Any], list[tuple[str, tuple[Any, ...]]]]
        ] = []
        for environment, used in matches:
            for fact in ordered_facts:
                extended = unify(premise, fact, environment)
                if extended is not None:
                    next_matches.append((extended, used + [fact]))
                    if len(next_matches) > max_matches:
                        raise HarnessError(
                            f"rule {rule.get('id')!r} exceeded "
                            f"max_rule_matches={max_matches}"
                        )
        matches = next_matches
    return matches


def generate_logic_candidates(
    analyzer_id: str,
    analyzer: dict[str, Any],
    knowledge: dict[str, Any],
) -> tuple[list[Candidate], dict[str, dict[str, Any]]]:
    base_facts = {fact_key(item) for item in knowledge.get("facts", [])}
    facts = set(base_facts)
    rules = knowledge.get("rules", [])
    proof_steps: dict[tuple[str, tuple[Any, ...]], dict[str, Any]] = {}
    max_rounds = int(analyzer.get("max_rounds", 50))
    max_facts = int(analyzer.get("max_facts", 5000))
    max_candidates = int(analyzer.get("max_candidates", 500))
    max_rule_matches = int(analyzer.get("max_rule_matches", 50000))
    if max_rounds < 1:
        raise HarnessError("logic max_rounds must be positive")

    for round_number in range(1, max_rounds + 1):
        additions: dict[tuple[str, tuple[Any, ...]], dict[str, Any]] = {}
        for rule in rules:
            for environment, premises in matching_rule_environments(
                rule, facts, max_matches=max_rule_matches
            ):
                conclusion = instantiate(rule["then"], environment)
                if conclusion in facts or conclusion in additions:
                    continue
                additions[conclusion] = {
                    "rule_id": rule["id"],
                    "substitution": {
                        key: environment[key] for key in sorted(environment)
                    },
                    "premises": [fact_dict(item) for item in premises],
                    "round": round_number,
                }
        if not additions:
            break
        if len(facts) + len(additions) > max_facts:
            raise HarnessError(
                f"logic inference exceeded max_facts={max_facts}; refine the rules"
            )
        for fact in sorted(
            additions, key=lambda item: canonical_json(fact_dict(item), pretty=False)
        ):
            facts.add(fact)
            proof_steps[fact] = additions[fact]
    else:
        raise HarnessError(
            f"logic inference did not reach a fixed point within {max_rounds} rounds"
        )

    def proof_tree(
        fact: tuple[str, tuple[Any, ...]], visiting: set[tuple[str, tuple[Any, ...]]]
    ) -> dict[str, Any]:
        if fact in base_facts:
            return {"kind": "given", "fact": fact_dict(fact)}
        if fact in visiting or fact not in proof_steps:
            raise HarnessError(f"cannot construct an acyclic proof for {fact_text(fact)}")
        step = proof_steps[fact]
        next_visiting = visiting | {fact}
        premise_facts = [fact_key(item) for item in step["premises"]]
        return {
            "kind": "rule_application",
            "fact": fact_dict(fact),
            "rule_id": step["rule_id"],
            "substitution": step["substitution"],
            "premises": [proof_tree(item, next_visiting) for item in premise_facts],
        }

    candidates: list[Candidate] = []
    proof_by_fingerprint: dict[str, dict[str, Any]] = {}
    for fact in sorted(
        proof_steps, key=lambda item: canonical_json(fact_dict(item), pretty=False)
    ):
        formal = {"kind": "logic_fact", **fact_dict(fact)}
        candidate = Candidate(
            analyzer=analyzer_id,
            statement=fact_text(fact),
            formal=formal,
            complexity=1 + int(proof_steps[fact]["round"]),
            generation_evidence={
                "inference_round": proof_steps[fact]["round"],
                "rule_id": proof_steps[fact]["rule_id"],
            },
            verification_mode="proof",
        )
        candidates.append(candidate)
        proof_by_fingerprint[candidate.fingerprint] = proof_tree(fact, set())
        if len(candidates) > max_candidates:
            raise HarnessError(
                f"logic inference exceeded max_candidates={max_candidates}"
            )
    return candidates, proof_by_fingerprint


def verify_proof_tree(
    tree: dict[str, Any],
    base_facts: set[tuple[str, tuple[Any, ...]]],
    rules: dict[str, dict[str, Any]],
) -> tuple[str, tuple[Any, ...]]:
    fact = fact_key(tree["fact"])
    if tree.get("kind") == "given":
        if fact not in base_facts:
            raise HarnessError(f"proof cites a non-given fact: {fact_text(fact)}")
        return fact
    if tree.get("kind") != "rule_application":
        raise HarnessError("proof node has an unknown kind")
    rule_id = tree.get("rule_id")
    if rule_id not in rules:
        raise HarnessError(f"proof cites unknown rule {rule_id!r}")
    rule = rules[rule_id]
    substitution = require_mapping(tree.get("substitution"), "proof substitution")
    children = require_list(tree.get("premises"), "proof premises")
    if len(children) != len(rule["if"]):
        raise HarnessError(f"proof for {fact_text(fact)} has wrong premise count")
    child_facts = [verify_proof_tree(child, base_facts, rules) for child in children]
    for pattern, child_fact in zip(rule["if"], child_facts):
        expected = instantiate(pattern, substitution)
        if expected != child_fact:
            raise HarnessError(
                f"proof premise mismatch: expected {fact_text(expected)}, "
                f"received {fact_text(child_fact)}"
            )
    expected_conclusion = instantiate(rule["then"], substitution)
    if expected_conclusion != fact:
        raise HarnessError(
            f"proof conclusion mismatch: expected {fact_text(expected_conclusion)}, "
            f"received {fact_text(fact)}"
        )
    return fact


def evaluate_candidate_on_rows(
    candidate: Candidate,
    all_rows: list[dict[str, Any]],
    train_rows: list[dict[str, Any]],
    holdout_rows: list[dict[str, Any]],
    adjusted_p_value: float | None = None,
) -> dict[str, Any]:
    formal = candidate.formal
    kind = formal["kind"]

    if kind == "research_proposal":
        return {
            "method": "not yet tested; retained in the research agenda",
            "passed": False,
            "verification_state": "awaiting_external_evidence",
        }

    if kind == "linear_regression":
        predictor = formal["predictor"]
        target = formal["target"]
        slope = float(formal["slope"])
        intercept = float(formal["intercept"])
        holdout_actual = [float(as_fraction(row[target], target)) for row in holdout_rows]
        holdout_predicted = [
            intercept + slope * float(as_fraction(row[predictor], predictor))
            for row in holdout_rows
        ]
        errors = [
            actual - predicted
            for actual, predicted in zip(holdout_actual, holdout_predicted)
        ]
        rmse = math.sqrt(sum(error * error for error in errors) / len(errors))
        mae = sum(abs(error) for error in errors) / len(errors)
        mean_actual = sum(holdout_actual) / len(holdout_actual)
        total = sum((actual - mean_actual) ** 2 for actual in holdout_actual)
        residual = sum(error * error for error in errors)
        holdout_r2 = 1.0 - residual / total if total else (1.0 if residual == 0 else 0.0)
        raw_p = float(candidate.generation_evidence["permutation_p_value"])
        adjusted = raw_p if adjusted_p_value is None else adjusted_p_value
        alpha = float(candidate.generation_evidence["alpha"])
        minimum_r2 = float(
            candidate.generation_evidence["minimum_holdout_r_squared"]
        )
        return {
            "method": (
                "held-out prediction plus deterministic permutation test, "
                "Holm multiple-hypothesis correction, and bootstrap interval"
            ),
            "training_checks": len(train_rows),
            "holdout_checks": len(holdout_rows),
            "holdout_rmse": rmse,
            "holdout_mae": mae,
            "holdout_r_squared": holdout_r2,
            "raw_permutation_p_value": raw_p,
            "holm_adjusted_p_value": adjusted,
            "alpha": alpha,
            "minimum_holdout_r_squared": minimum_r2,
            "slope_bootstrap_95_percent": candidate.generation_evidence[
                "slope_bootstrap_95_percent"
            ],
            "passed": adjusted <= alpha and holdout_r2 >= minimum_r2,
        }

    if kind == "monotonicity":
        ordered = sequence_rows(all_rows, formal["index"], formal["value"])
        holdout_identity = {id(row) for row in holdout_rows}
        checks: list[tuple[str, bool, bool]] = []
        for position in range(1, len(ordered)):
            left = ordered[position - 1][1]
            right = ordered[position][1]
            direction = formal["direction"]
            passed = {
                "strictly_increasing": left < right,
                "strictly_decreasing": left > right,
                "nondecreasing": left <= right,
                "nonincreasing": left >= right,
            }[direction]
            row = ordered[position][2]
            checks.append((row_id(row, position), passed, id(row) in holdout_identity))
        train_checks = [item for item in checks if not item[2]]
        holdout_checks = [item for item in checks if item[2]]
    else:
        def holds(row: dict[str, Any]) -> bool:
            if kind == "polynomial_relation":
                coefficients = [as_fraction(item) for item in formal["coefficients"]]
                return as_fraction(row[formal["value"]]) == polynomial_value(
                    coefficients, as_fraction(row[formal["index"]])
                )
            if kind == "periodic_sequence":
                x = as_fraction(row[formal["index"]])
                origin = as_fraction(formal["index_origin"])
                step = as_fraction(formal["index_step"])
                position = (x - origin) / step
                if position.denominator != 1 or position < 0:
                    return False
                pattern = [as_fraction(item) for item in formal["pattern"]]
                expected = pattern[position.numerator % int(formal["period"])]
                return as_fraction(row[formal["value"]]) == expected
            if kind == "modular_invariant":
                value = as_fraction(row[formal["value"]])
                return (
                    value.denominator == 1
                    and value.numerator % int(formal["modulus"])
                    == int(formal["residue"])
                )
            if kind == "expression_invariant":
                return evaluate_expression(formal["expression"], row)
            return table_relation_holds(formal, row)

        train_checks = [
            (row_id(row, position), holds(row), False)
            for position, row in enumerate(train_rows)
        ]
        holdout_checks = [
            (row_id(row, position + len(train_rows)), holds(row), True)
            for position, row in enumerate(holdout_rows)
        ]

    failed_train = [identifier for identifier, passed, _ in train_checks if not passed]
    failed_holdout = [
        identifier for identifier, passed, _ in holdout_checks if not passed
    ]
    return {
        "method": "exact evaluation on rows excluded from hypothesis generation",
        "training_checks": len(train_checks),
        "holdout_checks": len(holdout_checks),
        "failed_training_rows": failed_train,
        "failed_holdout_rows": failed_holdout,
        "passed": not failed_train and not failed_holdout and bool(holdout_checks),
    }


def known_claim_index(
    knowledge: dict[str, Any]
) -> tuple[set[str], set[str], list[str]]:
    formal_hashes: set[str] = set()
    statements: set[str] = set()
    for claim in knowledge.get("claims", []):
        statements.add(normalized_text(claim["statement"]))
        if "formal" in claim:
            formal_hashes.add(canonical_hash(claim["formal"]))
    for fact in knowledge.get("facts", []):
        formal_hashes.add(canonical_hash({"kind": "logic_fact", **fact}))
        statements.add(normalized_text(fact_text(fact_key(fact))))
    return formal_hashes, statements, sorted(statements)


def novelty_evaluation(
    candidate: Candidate,
    formal_hashes: set[str],
    statements: set[str],
    known_statement_list: Sequence[str],
    semantic_threshold: float,
) -> dict[str, Any]:
    formal_known = candidate.fingerprint in formal_hashes
    statement_known = normalized_text(candidate.statement) in statements
    similarities = [
        (semantic_similarity(candidate.statement, known), known)
        for known in known_statement_list
    ]
    best_similarity, best_match = max(similarities, default=(0.0, None))
    semantically_known = best_similarity >= semantic_threshold
    return {
        "novel_relative_to_supplied_knowledge": (
            not formal_known and not statement_known and not semantically_known
        ),
        "formal_claim_was_known": formal_known,
        "normalized_statement_was_known": statement_known,
        "semantic_equivalent_was_known": semantically_known,
        "closest_known_statement": best_match,
        "semantic_similarity": round(best_similarity, 6),
        "semantic_threshold": semantic_threshold,
        "scope": (
            "absent from the supplied formal claims and deterministic semantic "
            "comparison; no claim of global or historical novelty"
        ),
    }


def row_verifier(context: VerificationContext) -> dict[str, Any]:
    return evaluate_candidate_on_rows(
        context.candidate,
        context.observations,
        context.train_rows,
        context.holdout_rows,
        context.adjusted_p_value,
    )


def proof_verifier(context: VerificationContext) -> dict[str, Any]:
    if context.proof_certificate is None:
        raise HarnessError(f"missing proof certificate for {context.candidate.statement}")
    verified_fact = verify_proof_tree(
        context.proof_certificate, context.base_facts, context.rules_by_id
    )
    proof_valid = fact_dict(verified_fact) == {
        "predicate": context.candidate.formal["predicate"],
        "arguments": context.candidate.formal["arguments"],
    }
    if not proof_valid:
        raise HarnessError(
            f"proof verified a different fact than {context.candidate.statement}"
        )
    return {
        "method": "recursive proof-certificate checking",
        "proof_valid": True,
        "passed": True,
        "proof": context.proof_certificate,
    }


def validate_sequence_plugin(
    analyzer: dict[str, Any], analyzer_id: str, spec: dict[str, Any]
) -> None:
    if not spec["knowledge"].get("observations"):
        raise HarnessError("sequence analyzer requires observations")
    for field in ("index", "value"):
        if not isinstance(analyzer.get(field), str):
            raise HarnessError(f"sequence analyzer {analyzer_id!r} needs {field}")


def validate_table_plugin(
    analyzer: dict[str, Any], analyzer_id: str, spec: dict[str, Any]
) -> None:
    if not spec["knowledge"].get("observations"):
        raise HarnessError("table analyzer requires observations")


def validate_logic_plugin(
    analyzer: dict[str, Any], analyzer_id: str, spec: dict[str, Any]
) -> None:
    knowledge = spec["knowledge"]
    if not knowledge.get("facts") or not knowledge.get("rules"):
        raise HarnessError("logic analyzer requires both facts and rules")


def validate_model_plugin(
    analyzer: dict[str, Any], analyzer_id: str, spec: dict[str, Any]
) -> None:
    if not isinstance(analyzer.get("model"), str) or not analyzer["model"].strip():
        raise HarnessError(
            f"model analyzer {analyzer_id!r} requires an explicit model or snapshot"
        )
    max_candidates = analyzer.get("max_candidates", 8)
    if not isinstance(max_candidates, int) or not 1 <= max_candidates <= 50:
        raise HarnessError("model max_candidates must be between 1 and 50")


def validate_regression_plugin(
    analyzer: dict[str, Any], analyzer_id: str, spec: dict[str, Any]
) -> None:
    if not spec["knowledge"].get("observations"):
        raise HarnessError("regression analyzer requires observations")
    if not isinstance(analyzer.get("target"), str):
        raise HarnessError(f"regression analyzer {analyzer_id!r} needs target")
    predictors = analyzer.get("predictors")
    if not isinstance(predictors, list) or not predictors or not all(
        isinstance(item, str) for item in predictors
    ):
        raise HarnessError(
            f"regression analyzer {analyzer_id!r} needs predictor names"
        )


def sequence_plugin(context: AnalyzerContext) -> AnalyzerResult:
    return AnalyzerResult(
        generate_sequence_candidates(
            context.analyzer_id, context.analyzer, context.train_rows
        )
    )


def table_plugin(context: AnalyzerContext) -> AnalyzerResult:
    analyzer = dict(context.analyzer)
    limits = context.spec["discovery"].get("limits", {})
    analyzer["max_candidates"] = min(
        int(analyzer.get("max_candidates", 500)),
        int(limits.get("max_candidates", 500)),
    )
    return AnalyzerResult(
        generate_table_candidates(
            context.analyzer_id, analyzer, context.train_rows
        )
    )


def logic_plugin(context: AnalyzerContext) -> AnalyzerResult:
    analyzer = dict(context.analyzer)
    limits = context.spec["discovery"].get("limits", {})
    analyzer["max_facts"] = min(
        int(analyzer.get("max_facts", 5000)), int(limits.get("max_logic_facts", 5000))
    )
    analyzer["max_candidates"] = min(
        int(analyzer.get("max_candidates", 500)), int(limits.get("max_candidates", 500))
    )
    analyzer["max_rule_matches"] = min(
        int(analyzer.get("max_rule_matches", 50000)),
        int(limits.get("max_rule_matches", 50000)),
    )
    candidates, proofs = generate_logic_candidates(
        context.analyzer_id, analyzer, context.spec["knowledge"]
    )
    return AnalyzerResult(candidates, proof_certificates=proofs)


def holm_adjusted_p_values(candidates: Sequence[Candidate]) -> dict[str, float]:
    pairs = sorted(
        (
            float(candidate.generation_evidence["permutation_p_value"]),
            candidate.fingerprint,
        )
        for candidate in candidates
        if candidate.verification_mode == "statistical_holdout"
    )
    adjusted: dict[str, float] = {}
    running = 0.0
    total = len(pairs)
    for rank, (p_value, fingerprint) in enumerate(pairs):
        running = max(running, min(1.0, (total - rank) * p_value))
        adjusted[fingerprint] = running
    return adjusted


def explanatory_power(candidate: Candidate, verification: dict[str, Any]) -> float:
    kind = candidate.formal.get("kind")
    if kind == "polynomial_relation":
        return 0.95
    if kind == "column_relation":
        return 0.92 if candidate.formal.get("operator") == "multiply" else 0.82
    if kind == "affine_columns":
        return 0.82
    if kind == "linear_regression":
        return max(0.0, min(1.0, float(verification.get("holdout_r_squared", 0))))
    if kind == "expression_invariant":
        return 0.75
    if kind == "logic_fact":
        return 0.72
    if kind in ("periodic_sequence", "modular_invariant"):
        return 0.65
    if kind == "monotonicity":
        return 0.35
    if kind == "column_order":
        return 0.2
    return 0.1


def problem_relevance(candidate: Candidate, problem: dict[str, Any]) -> float:
    problem_text = " ".join(
        str(problem.get(field, ""))
        for field in ("statement", "question", "objectives", "success_criteria")
    )
    candidate_tokens = set(semantic_normalize(candidate.statement).split())
    problem_tokens = set(semantic_normalize(problem_text).split())
    lexical = (
        len(candidate_tokens & problem_tokens) / len(candidate_tokens)
        if candidate_tokens
        else 0.0
    )
    target_columns = set(problem.get("target_columns", []))
    formal_values = {
        value for value in candidate.formal.values() if isinstance(value, str)
    }
    target_match = (
        len(target_columns & formal_values) / len(target_columns) if target_columns else 0.5
    )
    importance = float(candidate.generation_evidence.get("importance", 0.5))
    return max(0.0, min(1.0, 0.35 * lexical + 0.35 * target_match + 0.3 * importance))


def evidence_strength(candidate: Candidate, verification: dict[str, Any]) -> float:
    if candidate.verification_mode == "proof":
        return 0.9 if verification.get("proof_valid") else 0.0
    if not verification.get("passed"):
        return 0.0
    checks = int(verification.get("holdout_checks", 0))
    base = min(1.0, math.log2(checks + 1) / 4.0)
    if candidate.verification_mode == "statistical_holdout":
        p_value = float(verification.get("holm_adjusted_p_value", 1.0))
        base = 0.55 * base + 0.45 * max(0.0, 1.0 - p_value)
    return base


def rank_candidate(
    candidate: Candidate,
    verification: dict[str, Any],
    problem: dict[str, Any],
) -> dict[str, Any]:
    explanatory = explanatory_power(candidate, verification)
    relevance = problem_relevance(candidate, problem)
    evidence = evidence_strength(candidate, verification)
    complexity_penalty = min(0.2, candidate.complexity / 250.0)
    score = 0.45 * explanatory + 0.3 * evidence + 0.2 * relevance - complexity_penalty
    return {
        "score": round(score, 6),
        "explanatory_power": round(explanatory, 6),
        "evidence_strength": round(evidence, 6),
        "problem_relevance": round(relevance, 6),
        "complexity": candidate.complexity,
        "method": (
            "0.45*explanatory_power + 0.30*evidence_strength + "
            "0.20*problem_relevance - complexity_penalty"
        ),
    }


register_analyzer(
    "sequence", sequence_plugin, validate_sequence_plugin, "exact sequence structure"
)
register_analyzer("table", table_plugin, validate_table_plugin, "exact table relations")
register_analyzer("logic", logic_plugin, validate_logic_plugin, "symbolic deduction")
register_analyzer(
    "regression",
    generate_regression_candidates,
    validate_regression_plugin,
    "noise-aware regression with holdout and corrected significance",
)
register_analyzer(
    "model",
    generate_model_candidates,
    validate_model_plugin,
    "open hypothesis generation through chat/completions structured outputs",
)
register_verifier(
    "holdout", row_verifier, "exact evaluation on untouched observations"
)
register_verifier(
    "expression_holdout",
    row_verifier,
    "safe expression evaluation on untouched observations",
)
register_verifier(
    "statistical_holdout",
    row_verifier,
    "corrected statistical test plus held-out prediction",
)
register_verifier(
    "proposal",
    row_verifier,
    "keeps an unverified hypothesis in the research agenda",
)
register_verifier(
    "proof", proof_verifier, "recursive proof-certificate verification"
)


def run_harness(
    spec: dict[str, Any], model_client: ModelClient | None = None
) -> dict[str, Any]:
    spec = validate_spec(spec)
    knowledge = spec["knowledge"]
    discovery_config = spec["discovery"]
    observations = knowledge.get("observations", [])
    needs_partition = any(
        analyzer["type"] in ("sequence", "table", "regression")
        or (analyzer["type"] == "model" and observations)
        for analyzer in discovery_config["analyzers"]
    )
    if needs_partition:
        train_rows, holdout_rows = partition_rows(observations, discovery_config)
    else:
        train_rows, holdout_rows = [], []

    all_candidates: list[Candidate] = []
    logic_proofs: dict[str, dict[str, Any]] = {}
    model_calls: list[dict[str, Any]] = []
    analyzer_manifest: list[dict[str, Any]] = []
    limits = discovery_config.get("limits", {})
    for position, analyzer in enumerate(discovery_config["analyzers"]):
        analyzer_type = analyzer["type"]
        analyzer_id = str(analyzer.get("id", f"{analyzer_type}-{position + 1}"))
        if analyzer_type == "model" and len(model_calls) >= int(
            limits.get("max_model_calls", 4)
        ):
            raise HarnessError("model calls would exceed configured max_model_calls")
        context = AnalyzerContext(
            spec=spec,
            analyzer_id=analyzer_id,
            analyzer=analyzer,
            train_rows=train_rows,
            holdout_rows=holdout_rows,
            model_client=model_client,
        )
        result = ANALYZER_REGISTRY[analyzer_type].generate(context)
        generated = result.candidates
        logic_proofs.update(result.proof_certificates or {})
        model_calls.extend(result.model_calls or [])
        all_candidates.extend(generated)
        analyzer_manifest.append(
            {
                "id": analyzer_id,
                "type": analyzer_type,
                "candidates_generated": len(generated),
                "plugin_description": ANALYZER_REGISTRY[analyzer_type].description,
            }
        )

    if len(all_candidates) > int(limits.get("max_candidates", 500)):
        raise HarnessError(
            f"generated {len(all_candidates)} candidates, exceeding max_candidates"
        )
    if len(model_calls) > int(limits.get("max_model_calls", 4)):
        raise HarnessError("model calls exceeded configured max_model_calls")

    unique_candidates: dict[str, Candidate] = {}
    for candidate in sorted(all_candidates, key=lambda item: (item.complexity, item.statement)):
        unique_candidates.setdefault(candidate.fingerprint, candidate)

    known_formal, known_statements, known_statement_list = known_claim_index(knowledge)
    semantic_threshold = float(
        discovery_config.get("semantic_novelty_threshold", 0.84)
    )
    adjusted_p_values = holm_adjusted_p_values(list(unique_candidates.values()))
    rules_by_id = {rule["id"]: rule for rule in knowledge.get("rules", [])}
    base_facts = {fact_key(item) for item in knowledge.get("facts", [])}
    ledger: list[dict[str, Any]] = []
    accepted: list[dict[str, Any]] = []
    research_agenda: list[dict[str, Any]] = []

    for candidate in unique_candidates.values():
        novelty = novelty_evaluation(
            candidate,
            known_formal,
            known_statements,
            known_statement_list,
            semantic_threshold,
        )
        verifier = VERIFIER_REGISTRY.get(candidate.verification_mode)
        if verifier is None:
            raise HarnessError(
                f"candidate {candidate.statement!r} requests unregistered verifier "
                f"{candidate.verification_mode!r}"
            )
        verification = verifier.verify(
            VerificationContext(
                candidate=candidate,
                observations=observations,
                train_rows=train_rows,
                holdout_rows=holdout_rows,
                adjusted_p_value=adjusted_p_values.get(candidate.fingerprint),
                proof_certificate=logic_proofs.get(candidate.fingerprint),
                base_facts=base_facts,
                rules_by_id=rules_by_id,
            )
        )

        if candidate.verification_mode == "proposal":
            status = "research_proposal_awaiting_evidence"
        elif not novelty["novel_relative_to_supplied_knowledge"]:
            status = "rejected_already_known"
        elif not verification["passed"]:
            status = "rejected_by_verification"
        else:
            status = "accepted_discovery"

        ledger_entry = {
            "candidate_id": candidate.discovery_id,
            "analyzer": candidate.analyzer,
            "statement": candidate.statement,
            "formal": candidate.formal,
            "verification_mode": candidate.verification_mode,
            "verifier_description": verifier.description,
            "status": status,
            "novelty": novelty,
            "verification": verification,
        }
        ledger.append(ledger_entry)
        if status == "research_proposal_awaiting_evidence":
            research_agenda.append(
                {
                    "id": candidate.discovery_id,
                    "statement": candidate.statement,
                    "analyzer": candidate.analyzer,
                    "falsification_test": candidate.generation_evidence.get(
                        "falsification_test"
                    ),
                    "evidence_needed": candidate.generation_evidence.get(
                        "evidence_needed", []
                    ),
                    "rationale": candidate.generation_evidence.get("rationale"),
                    "importance": candidate.generation_evidence.get("importance"),
                    "status": status,
                }
            )
        if status == "accepted_discovery":
            ranking = rank_candidate(candidate, verification, spec["problem"])
            accepted.append(
                {
                    "id": candidate.discovery_id,
                    "statement": candidate.statement,
                    "formal": candidate.formal,
                    "analyzer": candidate.analyzer,
                    "generation_evidence": candidate.generation_evidence,
                    "verification": verification,
                    "novelty": novelty,
                    "ranking": ranking,
                    "independent_audit_supported": (
                        candidate.formal.get("kind") in INDEPENDENT_AUDIT_KINDS
                    ),
                }
            )

    accepted.sort(
        key=lambda item: (
            -item["ranking"]["score"],
            item["statement"],
        )
    )
    accepted = accepted[: int(discovery_config.get("max_discoveries", 20))]
    accepted_ids = {item["id"] for item in accepted}
    for entry in ledger:
        if entry["status"] == "accepted_discovery" and entry["candidate_id"] not in accepted_ids:
            entry["status"] = "accepted_but_omitted_by_output_limit"

    report = {
        "harness_version": HARNESS_VERSION,
        "run_id": f"run-{canonical_hash(spec)[:16]}",
        "input_sha256": canonical_hash(spec),
        "problem": spec["problem"],
        "knowledge_summary": {
            "claims": len(knowledge.get("claims", [])),
            "observations": len(observations),
            "facts": len(knowledge.get("facts", [])),
            "rules": len(knowledge.get("rules", [])),
        },
        "data_partition": {
            "strategy": (
                "ordered prefix for generation; untouched suffix for verification"
                if needs_partition
                else "not applicable; logical candidates use proof certificates"
            ),
            "training_rows": [
                row_id(row, position) for position, row in enumerate(train_rows)
            ],
            "holdout_rows": [
                row_id(row, position + len(train_rows))
                for position, row in enumerate(holdout_rows)
            ],
        },
        "analyzers": analyzer_manifest,
        "discoveries": accepted,
        "research_agenda": research_agenda,
        "candidate_ledger": ledger,
        "summary": {
            "candidates_generated": len(all_candidates),
            "unique_candidates": len(unique_candidates),
            "discoveries_returned": len(accepted),
            "rejected_as_known": sum(
                entry["status"] == "rejected_already_known" for entry in ledger
            ),
            "rejected_by_verification": sum(
                entry["status"] == "rejected_by_verification" for entry in ledger
            ),
            "research_proposals_awaiting_evidence": len(research_agenda),
        },
        "resource_usage": {
            "model_calls": len(model_calls),
            "candidate_limit": int(limits.get("max_candidates", 500)),
            "model_call_limit": int(limits.get("max_model_calls", 4)),
        },
        "provenance": {
            "model_calls": model_calls,
            "replayable": True,
            "harness_version": HARNESS_VERSION,
            "python": sys.version.split()[0],
            "platform": platform.platform(),
            "implementation_sha256": hashlib.sha256(
                Path(__file__).read_bytes()
            ).hexdigest(),
        },
        "interpretation_limits": [
            "Observational discoveries survived untouched holdout data; they are hypotheses about unseen reality, not universal laws.",
            "Novelty means absent from supplied formal claims and deterministic semantic comparison, not globally or historically unprecedented.",
            "Deductive discoveries are logical consequences of supplied facts and rules; their truth is conditional on those inputs.",
            "Model-generated proposals without independently testable evidence remain in research_agenda and are never promoted to discoveries.",
        ],
    }
    return report


def load_json(path: Path) -> Any:
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as error:
        raise HarnessError(f"invalid JSON in {path}: {error}") from error


def write_new_file(path: Path, content: str) -> None:
    if path.exists():
        raise HarnessError(f"refusing to overwrite existing output: {path}")
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding="utf-8", newline="\n")


def verify_saved_report(spec: dict[str, Any], recorded: dict[str, Any]) -> dict[str, Any]:
    traces = recorded.get("provenance", {}).get("model_calls", [])
    replay = ReplayModelClient(traces) if traces else None
    replay_client: ModelClient | None = replay
    reproduced = run_harness(spec, model_client=replay_client)
    if replay is not None and replay.position != len(traces):
        raise HarnessError("saved report contains unused model replay traces")
    if recorded != reproduced:
        raise HarnessError("saved report differs from a fresh deterministic run")
    return {
        "verified": True,
        "run_id": recorded["run_id"],
        "input_sha256": recorded["input_sha256"],
        "report_sha256": canonical_hash(recorded),
        "discoveries": len(recorded["discoveries"]),
    }


def verify_solution_report(spec: dict[str, Any], recorded: dict[str, Any]) -> dict[str, Any]:
    discovery_traces = (
        recorded.get("discovery_report", {})
        .get("provenance", {})
        .get("model_calls", [])
    )
    planning_traces = recorded.get("provenance", {}).get("model_calls", [])
    replay = ReplayModelClient([*discovery_traces, *planning_traces])
    discovery_report = run_harness(spec, model_client=replay)
    reproduced = solve_with_graph(
        spec,
        discovery_report,
        recorded["approved_contract"],
        recorded.get("events_applied", []),
        replay,
    )
    reproduced["harness_version"] = HARNESS_VERSION
    if replay.position != len(replay.traces):
        raise HarnessError("saved solution report contains unused model replay traces")
    if recorded != reproduced:
        raise HarnessError("saved solution report differs from a fresh deterministic run")
    return {
        "verified": True,
        "report_type": "solution_graph",
        "run_id": recorded["run_id"],
        "report_sha256": canonical_hash(recorded),
        "atomic_step_count": (
            recorded["optimal_path"]["atomic_step_count"]
            if recorded.get("optimal_path")
            else None
        ),
    }


def concise_report(report: dict[str, Any]) -> dict[str, Any]:
    return {
        "run_id": report["run_id"],
        "problem": report["problem"].get("statement"),
        "discoveries": [
            {
                "id": item["id"],
                "statement": item["statement"],
                "score": item["ranking"]["score"],
                "verification": item["verification"]["method"],
            }
            for item in report["discoveries"]
        ],
        "research_agenda": [
            {"id": item["id"], "statement": item["statement"]}
            for item in report.get("research_agenda", [])
        ],
        "summary": report["summary"],
        "input_sha256": report["input_sha256"],
    }


def concise_solution_report(report: dict[str, Any]) -> dict[str, Any]:
    if report["status"] == "needs_goal_approval":
        return {
            "run_id": report["run_id"],
            "status": report["status"],
            "destination": report["proposed_contract"]["destination"],
            "contract_sha256": report["proposed_contract"]["contract_sha256"],
            "next_action": "review and approve the proposed planning contract",
        }
    path = report.get("optimal_path")
    return {
        "run_id": report["run_id"],
        "status": report["status"],
        "problem": report["problem"].get("statement"),
        "atomic_steps": path["atomic_step_count"] if path else None,
        "step_ids": path["step_ids"] if path else [],
        "immediate_options": report["immediate_options"],
        "blocking_frontier": report["blocking_frontier"],
        "connections_found": report["summary"]["connections_found"],
        "summary": report["summary"],
    }


def parse_args(argv: Sequence[str]) -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--plugin",
        action="append",
        default=[],
        type=Path,
        help="load a trusted local analyzer plugin (.py); may be repeated",
    )
    subparsers = parser.add_subparsers(dest="command", required=True)

    discover = subparsers.add_parser("discover", help="generate discoveries")
    discover.add_argument("spec", type=Path, help="problem specification JSON")
    discover.add_argument("--output", "-o", type=Path, help="save report (new file only)")
    discover.add_argument(
        "--summary", action="store_true", help="print a concise result instead of the ledger"
    )
    discover.add_argument(
        "--replay-trace",
        type=Path,
        help="use recorded model call traces instead of making network requests",
    )

    verify = subparsers.add_parser("verify", help="reproduce and verify a saved report")
    verify.add_argument("spec", type=Path)
    verify.add_argument("report", type=Path)

    solve = subparsers.add_parser(
        "solve", help="build and search a hierarchical verified solution graph"
    )
    solve.add_argument("spec", type=Path, help="problem specification JSON")
    solve.add_argument("--contract", type=Path, help="approved planning contract JSON")
    solve.add_argument("--events", type=Path, help="append-only planning event log JSON")
    solve.add_argument("--output", "-o", type=Path, help="save the solution report")
    solve.add_argument(
        "--contract-output",
        type=Path,
        help="save a newly proposed unapproved contract",
    )
    solve.add_argument("--mermaid", type=Path, help="save the graph as Mermaid text")
    solve.add_argument("--summary", action="store_true", help="print a concise solution")
    solve.add_argument(
        "--replay-trace",
        type=Path,
        help="use recorded model traces instead of making network requests",
    )

    approve = subparsers.add_parser(
        "approve-contract", help="explicitly approve a reviewed planning contract"
    )
    approve.add_argument("proposal", type=Path)
    approve.add_argument("--output", "-o", type=Path, required=True)

    subparsers.add_parser("analyzers", help="list built-in analyzer types")
    return parser.parse_args(argv)


def main(argv: Sequence[str] | None = None) -> int:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    if hasattr(sys.stderr, "reconfigure"):
        sys.stderr.reconfigure(encoding="utf-8")
    args = parse_args(sys.argv[1:] if argv is None else argv)
    try:
        for plugin_path in args.plugin:
            load_plugin(plugin_path)
        if args.command == "discover":
            spec = load_json(args.spec)
            uses_model = any(
                analyzer.get("type") == "model"
                for analyzer in spec.get("discovery", {}).get("analyzers", [])
            )
            if args.replay_trace:
                replay_data = load_json(args.replay_trace)
                traces = (
                    replay_data
                    if isinstance(replay_data, list)
                    else replay_data.get("model_calls", [])
                )
                client = ReplayModelClient(traces)
            else:
                client = ChatCompletionsClient() if uses_model else None
            report = run_harness(spec, model_client=client)
            if isinstance(client, ReplayModelClient) and client.position != len(client.traces):
                raise HarnessError("replay trace contains unused model calls")
            rendered = canonical_json(report)
            if args.output:
                write_new_file(args.output, rendered)
            print(
                canonical_json(concise_report(report)) if args.summary else rendered,
                end="",
            )
        elif args.command == "solve":
            spec = load_json(args.spec)
            validate_spec(spec)
            if "planning" not in spec:
                raise HarnessError("solve requires a planning section")
            if args.replay_trace:
                replay_data = load_json(args.replay_trace)
                traces = (
                    replay_data
                    if isinstance(replay_data, list)
                    else replay_data.get("model_calls", [])
                )
                client = ReplayModelClient(traces)
            else:
                client = ChatCompletionsClient()
            discovery_report = run_harness(spec, model_client=client)
            if args.contract is None:
                proposal, planning_traces = propose_planning_contract(
                    spec, discovery_report, client
                )
                report = {
                    "report_type": "solution_contract_proposal",
                    "harness_version": HARNESS_VERSION,
                    "status": "needs_goal_approval",
                    "run_id": f"solve-proposal-{canonical_hash({'spec': spec, 'contract': proposal})[:16]}",
                    "input_sha256": canonical_hash(spec),
                    "proposed_contract": proposal,
                    "discovery_report": discovery_report,
                    "provenance": {"model_calls": planning_traces},
                }
                if args.contract_output:
                    write_new_file(args.contract_output, canonical_json(proposal))
            else:
                contract = load_json(args.contract)
                try:
                    validate_planning_contract(contract, spec, approved=True)
                except PlanningError as error:
                    raise HarnessError(str(error)) from error
                events = load_json(args.events) if args.events else []
                report = solve_with_graph(
                    spec, discovery_report, contract, events, client
                )
                report["harness_version"] = HARNESS_VERSION
            if isinstance(client, ReplayModelClient) and client.position != len(client.traces):
                raise HarnessError("replay trace contains unused model calls")
            rendered = canonical_json(report)
            if args.output:
                write_new_file(args.output, rendered)
            if args.mermaid:
                if "mermaid" not in report:
                    raise HarnessError("Mermaid output requires an approved contract")
                write_new_file(args.mermaid, report["mermaid"])
            print(
                canonical_json(concise_solution_report(report))
                if args.summary
                else rendered,
                end="",
            )
        elif args.command == "approve-contract":
            proposal_data = load_json(args.proposal)
            if (
                isinstance(proposal_data, dict)
                and "proposed_contract" in proposal_data
            ):
                proposal_data = proposal_data["proposed_contract"]
            try:
                approved = approve_planning_contract(proposal_data)
            except PlanningError as error:
                raise HarnessError(str(error)) from error
            write_new_file(args.output, canonical_json(approved))
            print(canonical_json(approved), end="")
        elif args.command == "verify":
            spec = load_json(args.spec)
            recorded = load_json(args.report)
            result = (
                verify_solution_report(spec, recorded)
                if recorded.get("report_type") == "solution_graph"
                else verify_saved_report(spec, recorded)
            )
            print(canonical_json(result), end="")
        elif args.command == "analyzers":
            print(
                canonical_json(
                    {
                        "analyzers": [
                            {"type": name, "description": plugin.description}
                            for name, plugin in sorted(ANALYZER_REGISTRY.items())
                        ],
                        "verifiers": [
                            {"mode": name, "description": plugin.description}
                            for name, plugin in sorted(VERIFIER_REGISTRY.items())
                        ],
                    }
                ),
                end="",
            )
        else:  # pragma: no cover
            raise HarnessError(f"unknown command: {args.command}")
    except (HarnessError, PlanningError, OSError, KeyError, TypeError, ValueError) as error:
        print(f"discovery harness failed: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
