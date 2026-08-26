"""Static atom-flow pre-flight for a planning spec. THIS IS NOT VERIFICATION.

What it is
----------
A pure function over the *declared* spec (and, optionally, the approved
contract). It reads ``planning.methods``, the origin assertions and the goal
conditions, matches atoms with the engine's own normalisation
(:func:`src.solution_graph.normalized`), and answers four questions that need
no search and no model call:

* which method preconditions no origin assertion and no method effect supplies
  (*orphan atoms* - the name of the missing link);
* which methods are statically dead because of them, propagated to a fixed
  point (a dead method produces nothing, so its effects cannot revive anyone);
* which goal conditions nothing can produce, either because no method declares
  them or because every method that does is dead;
* which effects nobody ever consumes and that are not goal conditions
  (*inert effects*).

The reachability model is the delete-free relaxation: every atom of every state
the engine can reach from the origin comes from the origin or from the effects
of a declared method whose preconditions were already satisfied
(``solution_graph.applicable_method`` matches effects by equality, and forward
expansions are rejected when ``target.assertions`` exceeds
``(source - delete_effects) | effects``). The closure computed here therefore
*over-approximates* what the engine can reach. Two consequences, and they point
in opposite directions:

* an atom outside the closure is unreachable for real - no proposer, no model,
  no number of rounds can produce it from the declared corpus;
* an atom inside the closure may still be unreachable in the run
  (``delete_effects`` spend atoms, goals are conjunctive, limits truncate the
  search). Being producible is not being reachable.

What it is NOT
--------------
It is not verification, and it never reports a defect. Only
``src/independent_audit.py`` decides whether a report is sound, and only
``search_exhaustive`` separates a proof of impossibility from giving up.

A finding is not a bug. The protocol in ``experiments/registry_claims/README.md``
requires declaring a missing link **as an absence**: in ``claim_c046`` the
orphan precondition of ``von_koch`` is the point of the experiment, not a
mistake in it. Nothing here sets a failing exit code, and no finding should be
"fixed" by deleting a method or by inventing an undeclared one.

Usage
-----
::

    python tools/atom_flow.py <spec.json>
    python tools/atom_flow.py <spec.json> --contract <contract.json> --json

As a module (this is how the experiments use it, since their specs are built in
Python and never touch disk)::

    import sys
    from pathlib import Path
    sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "tools"))
    import atom_flow

    flow = atom_flow.analyze(spec(), contract(spec()))
    print(atom_flow.format_report(flow, source="claim_c046"))
"""

from __future__ import annotations

import argparse
from dataclasses import asdict, dataclass
import json
from pathlib import Path
import sys
from typing import Any, Mapping, Sequence

ROOT = Path(__file__).resolve().parents[1]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from src.solution_graph import normalized  # noqa: E402

ANALYSIS_KIND = "static pre-flight over the declared spec - NOT verification"

DISCLAIMER = (
    "WHAT THIS PRE-FLIGHT CAN CONCLUDE",
    "  * An atom outside the closure of the declared corpus is unreachable for real:",
    "    no proposer and no model can produce it, so a search for it will exhaust the",
    "    frontier. When that atom is a goal condition, the goal is unreachable by",
    "    construction - strictly stronger than 'the frontier was exhausted'.",
    "  * It names the missing atom, which the blocking frontier of a report does not.",
    "",
    "WHAT IT CANNOT CONCLUDE",
    "  * It is NOT verification and it certifies no plan. Producible is not reachable:",
    "    delete_effects spend atoms, goal conditions must hold together, and search",
    "    limits truncate runs. None of that is modelled here.",
    "  * A finding is NOT a defect. Declaring a missing link as an absence is the",
    "    protocol of experiments/registry_claims/README.md - an orphan atom is often",
    "    exactly the result the spec was written to obtain.",
    "  * A statically dead method may be alive in a run: planning events and discovery",
    "    analyzers add origin assertions that this analysis never sees unless they are",
    "    already in the approved contract. Do not delete a method because it is listed",
    "    here.",
    "  * Atoms are matched textually, with the engine's normalisation (casefold plus",
    "    whitespace collapse). A paraphrase does not match here and does not match in",
    "    the engine either - a finding may be a wording slip rather than a real gap.",
    "  * Only src/independent_audit.py decides whether a report is sound, and only",
    "    search_exhaustive separates a proof of impossibility from giving up.",
    "",
    "No finding sets a failing exit code.",
)

NO_PRODUCER = "no declared method produces this atom"
PRODUCERS_ALL_DEAD = "every declared method that produces this atom is statically dead"


@dataclass(frozen=True)
class OrphanPrecondition:
    """A precondition that neither the origin nor any method effect supplies."""

    atom: str
    required_by: tuple[str, ...]


@dataclass(frozen=True)
class DeadMethod:
    """A method at least one of whose preconditions is not producible."""

    method_id: str
    label: str
    orphan_preconditions: tuple[str, ...]
    preconditions_from_dead_methods: tuple[str, ...]


@dataclass(frozen=True)
class UnproducibleGoal:
    atom: str
    reason: str
    producers: tuple[str, ...]


@dataclass(frozen=True)
class InertEffect:
    """An effect no method consumes as a precondition and no goal condition asks for."""

    atom: str
    produced_by: tuple[str, ...]
    deleted_by: tuple[str, ...]


@dataclass(frozen=True)
class GoalAssertedWithoutPremises:
    """A goal condition produced by a method that has no preconditions at all.

    Such a method does not derive the goal from anything: it asserts it. This is
    the shape rule 2 of the experiment protocol calls theatre. The check is
    deliberately narrow — a goal being SOME method's effect is normal and is how
    a STRIPS path closes, so only the premise-free case is reported. And it is
    reported, never blocked: whether a cited theorem is real or a disguised
    petitio principii needs a human reading the citation.
    """

    atom: str
    asserted_by: tuple[str, ...]


@dataclass(frozen=True)
class AtomFlow:
    origin_atoms: tuple[str, ...]
    goal_conditions: tuple[str, ...]
    producible_atoms: tuple[str, ...]
    unproducible_preconditions: tuple[OrphanPrecondition, ...]
    unproducible_goal_conditions: tuple[UnproducibleGoal, ...]
    inert_effects: tuple[InertEffect, ...]
    dead_methods: tuple[DeadMethod, ...]
    live_methods: tuple[str, ...]
    goals_asserted_without_premises: tuple[GoalAssertedWithoutPremises, ...]
    goal_statically_unreachable: bool

    def as_dict(self) -> dict[str, Any]:
        payload = asdict(self)
        payload["analysis_kind"] = ANALYSIS_KIND
        payload["disclaimer"] = list(DISCLAIMER)
        return payload


def _mapping(value: Any) -> Mapping[str, Any]:
    return value if isinstance(value, Mapping) else {}


def _sequence(value: Any) -> Sequence[Any]:
    return value if isinstance(value, (list, tuple)) else ()


def _texts(value: Any) -> list[str]:
    return [item for item in _sequence(value) if isinstance(item, str)]


def origin_texts(
    spec: Mapping[str, Any], contract: Mapping[str, Any] | None = None
) -> list[str]:
    """Origin atoms, mirroring ``solution_graph.origin_assertions``.

    The contract wins when given: the engine builds its origin state from
    ``contract['origin_assertions']``, which already folds in the discovery
    report. Without a contract only ``knowledge.claims`` and ``knowledge.facts``
    are visible, and assertions injected by a discovery analyzer are not.
    """

    if contract is not None:
        statements = [
            item["statement"]
            for item in _sequence(_mapping(contract).get("origin_assertions"))
            if isinstance(item, Mapping) and isinstance(item.get("statement"), str)
        ]
        if statements:
            return statements
    knowledge = _mapping(spec.get("knowledge"))
    statements = [
        item["statement"]
        for item in _sequence(knowledge.get("claims"))
        if isinstance(item, Mapping) and isinstance(item.get("statement"), str)
    ]
    for fact in _sequence(knowledge.get("facts")):
        if isinstance(fact, Mapping) and "predicate" in fact:
            arguments = ", ".join(str(item) for item in _sequence(fact.get("arguments")))
            statements.append(f"{fact['predicate']}({arguments})")
    return statements


def goal_texts(
    spec: Mapping[str, Any], contract: Mapping[str, Any] | None = None
) -> list[str]:
    """Goal atoms: ``problem.success_criteria`` plus the contract destination."""

    statements = _texts(_mapping(spec.get("problem")).get("success_criteria"))
    if contract is not None:
        destination = _mapping(_mapping(contract).get("destination"))
        statements += [
            item["statement"]
            for item in _sequence(destination.get("conditions"))
            if isinstance(item, Mapping) and isinstance(item.get("statement"), str)
        ]
    return statements


def analyze(
    spec: Mapping[str, Any], contract: Mapping[str, Any] | None = None
) -> AtomFlow:
    """Compute the atom flow of a spec. Pure: no I/O, no model call, no mutation."""

    display: dict[str, str] = {}

    def atom(text: str) -> str:
        key = normalized(text)
        display.setdefault(key, text)
        return key

    origin = {atom(text) for text in origin_texts(spec, contract)}
    goals = {atom(text) for text in goal_texts(spec, contract)}

    methods = [
        item
        for item in _sequence(_mapping(spec.get("planning")).get("methods"))
        if isinstance(item, Mapping)
    ]
    # Indexed, never keyed by id: two methods may share an id, and losing one
    # would silently drop a producer and manufacture a false finding.
    preconditions: list[set[str]] = []
    effects: list[set[str]] = []
    deletes: list[set[str]] = []
    identifiers: list[str] = []
    labels: list[str] = []
    for position, method in enumerate(methods):
        identifiers.append(
            method["id"] if isinstance(method.get("id"), str) else f"method[{position}]"
        )
        labels.append(method["label"] if isinstance(method.get("label"), str) else "")
        preconditions.append({atom(text) for text in _texts(method.get("preconditions"))})
        effects.append({atom(text) for text in _texts(method.get("effects"))})
        deletes.append({atom(text) for text in _texts(method.get("delete_effects"))})

    producers: dict[str, list[int]] = {}
    consumers: dict[str, list[int]] = {}
    deleters: dict[str, list[int]] = {}
    for index in range(len(methods)):
        for key in sorted(effects[index]):
            producers.setdefault(key, []).append(index)
        for key in sorted(preconditions[index]):
            consumers.setdefault(key, []).append(index)
        for key in sorted(deletes[index]):
            deleters.setdefault(key, []).append(index)

    # Least fixed point of the delete-free relaxation. A method joins the live
    # set only once every precondition is producible, so a dead method never
    # contributes its effects and deadness propagates until nothing changes.
    producible = set(origin)
    live: set[int] = set()
    changed = True
    while changed:
        changed = False
        for index in range(len(methods)):
            if index in live or not preconditions[index] <= producible:
                continue
            live.add(index)
            producible |= effects[index]
            changed = True

    def names(indexes: Sequence[int]) -> tuple[str, ...]:
        return tuple(sorted({identifiers[index] for index in indexes}))

    orphans = tuple(
        OrphanPrecondition(atom=display[key], required_by=names(consumers[key]))
        for key in sorted(consumers)
        if key not in origin and key not in producers
    )

    dead: list[DeadMethod] = []
    for index in sorted(range(len(methods)), key=lambda item: (identifiers[item], item)):
        if index in live:
            continue
        missing = sorted(preconditions[index] - producible)
        dead.append(
            DeadMethod(
                method_id=identifiers[index],
                label=labels[index],
                orphan_preconditions=tuple(
                    display[key] for key in missing if key not in producers
                ),
                preconditions_from_dead_methods=tuple(
                    display[key] for key in missing if key in producers
                ),
            )
        )

    unproducible_goals = tuple(
        UnproducibleGoal(
            atom=display[key],
            reason=PRODUCERS_ALL_DEAD if key in producers else NO_PRODUCER,
            producers=names(producers.get(key, ())),
        )
        for key in sorted(goals - producible)
    )

    inert = tuple(
        InertEffect(
            atom=display[key],
            produced_by=names(producers[key]),
            deleted_by=names(deleters.get(key, ())),
        )
        for key in sorted(producers)
        if key not in consumers and key not in goals
    )

    # Meta afirmada sem premissa: metodo com preconditions vazias cujo efeito e
    # uma condicao de meta. Nao entra em goal_statically_unreachable — e sinal
    # para leitura humana, nao veredito.
    asserted = tuple(
        GoalAssertedWithoutPremises(
            atom=display[key],
            asserted_by=names(
                [index for index in producers[key] if not preconditions[index]]
            ),
        )
        for key in sorted(goals)
        if key in producers
        and any(not preconditions[index] for index in producers[key])
    )

    return AtomFlow(
        origin_atoms=tuple(display[key] for key in sorted(origin)),
        goal_conditions=tuple(display[key] for key in sorted(goals)),
        producible_atoms=tuple(display[key] for key in sorted(producible)),
        unproducible_preconditions=orphans,
        unproducible_goal_conditions=unproducible_goals,
        inert_effects=inert,
        dead_methods=tuple(dead),
        live_methods=tuple(sorted(identifiers[index] for index in live)),
        goals_asserted_without_premises=asserted,
        goal_statically_unreachable=bool(unproducible_goals),
    )


def format_report(flow: AtomFlow, *, source: str | None = None) -> str:
    """Human-readable pre-flight report. Says what it is; says what it is not."""

    rule = "=" * 78
    lines = [rule, "ATOM FLOW PRE-FLIGHT", ANALYSIS_KIND, rule]
    if source:
        lines.append(f"spec           {source}")
    total = len(flow.live_methods) + len(flow.dead_methods)
    lines += [
        f"methods        {total} declared | {len(flow.live_methods)} statically live"
        f" | {len(flow.dead_methods)} statically dead",
        f"atoms          {len(flow.producible_atoms)} producible from"
        f" {len(flow.origin_atoms)} origin assertions",
        f"goal           {len(flow.goal_conditions)} conditions | "
        f"goal_statically_unreachable = {flow.goal_statically_unreachable}",
        "",
    ]

    lines.append("UNPRODUCIBLE GOAL CONDITIONS (nothing in the corpus produces them)")
    if not flow.unproducible_goal_conditions:
        lines.append("  none - every goal condition is producible in the relaxation")
    for goal in flow.unproducible_goal_conditions:
        lines.append(f'  - "{goal.atom}"')
        lines.append(f"      {goal.reason}")
        if goal.producers:
            lines.append(f"      declared producers: {', '.join(goal.producers)}")
    lines.append("")

    lines.append(
        "GOALS ASSERTED WITHOUT PREMISES (a precondition-free method states them)"
    )
    if not flow.goals_asserted_without_premises:
        lines.append("  none - every goal condition is derived from something")
    for signal in flow.goals_asserted_without_premises:
        lines.append(f'  - "{signal.atom}"')
        lines.append(f"      asserted by: {', '.join(signal.asserted_by)}")
        lines.append(
            "      SIGNAL, not a verdict: read the citation of these methods."
            " Rule 2 of the experiment protocol calls this theatre when the"
            " asserted atom is the link the claim exists to prove."
        )
    lines.append("")

    lines.append(
        "ORPHAN PRECONDITIONS (no origin assertion and no method effect supplies them)"
    )
    if not flow.unproducible_preconditions:
        lines.append("  none")
    for orphan in flow.unproducible_preconditions:
        lines.append(f'  - "{orphan.atom}"')
        lines.append(f"      required by: {', '.join(orphan.required_by)}")
    lines.append("")

    lines.append("STATICALLY DEAD METHODS (a precondition of theirs is not producible)")
    if not flow.dead_methods:
        lines.append("  none")
    for method in flow.dead_methods:
        label = f' "{method.label}"' if method.label else ""
        lines.append(f"  - {method.method_id}{label}")
        for atom in method.orphan_preconditions:
            lines.append(f'      orphan precondition:  "{atom}"')
        for atom in method.preconditions_from_dead_methods:
            lines.append(f'      declared, but only produced by dead methods:  "{atom}"')
    lines.append("")

    lines.append(
        "INERT EFFECTS (never consumed as a precondition, never a goal condition)"
    )
    if not flow.inert_effects:
        lines.append("  none")
    for effect in flow.inert_effects:
        lines.append(f'  - "{effect.atom}"')
        lines.append(f"      produced by: {', '.join(effect.produced_by)}")
        if effect.deleted_by:
            lines.append(f"      deleted by:  {', '.join(effect.deleted_by)}")
    lines.append("")

    lines.append("-" * 78)
    lines += list(DISCLAIMER)
    lines.append(rule)
    return "\n".join(lines)


def load_json(path: str) -> Any:
    return json.loads(Path(path).read_text(encoding="utf-8"))


def main(argv: Sequence[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description=(
            "Static atom-flow pre-flight over a declared spec. Not verification: "
            "no finding sets a failing exit code."
        )
    )
    parser.add_argument("spec", help="path to a spec JSON file")
    parser.add_argument(
        "--contract", help="path to the approved contract JSON (optional but sharper)"
    )
    parser.add_argument("--json", action="store_true", help="machine-readable output")
    args = parser.parse_args(argv)

    try:
        spec = load_json(args.spec)
        contract = load_json(args.contract) if args.contract else None
    except (OSError, ValueError) as failure:  # unreadable input, not a finding
        print(f"cannot read input: {failure}", file=sys.stderr)
        return 2

    flow = analyze(spec, contract)
    if args.json:
        print(json.dumps(flow.as_dict(), ensure_ascii=False, indent=2))
    else:
        print(format_report(flow, source=args.spec))
    return 0


if __name__ == "__main__":
    sys.exit(main())
