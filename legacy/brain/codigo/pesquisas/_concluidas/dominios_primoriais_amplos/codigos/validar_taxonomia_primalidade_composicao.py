#!/usr/bin/env python3
"""
Valida a Taxonomia V1 — Dominios de Primalidade e Composicao.

Confere se os relatorios usados pela taxonomia existem e se a diferenca entre
dominios intrinsecos e dominios com SPF permanece grande no estado medido.
"""

from __future__ import annotations

from pathlib import Path
import re


ROOT = Path(__file__).resolve().parents[1]
REPORT_PRIMES = ROOT / "resultados" / "comparativo_natureza_primos_beta_train5000000_test10000000_2026-05-08.md"
REPORT_COMPOSITION = ROOT / "resultados" / "comparativo_dominios_com_cubica_beta_train5000000_test10000000_2026-05-08.md"
DOC = ROOT / "documentos" / "00_taxonomia" / "taxonomia_primalidade_composicao_v1.md"


def parse_spreads(path: Path) -> dict[str, float]:
    text = path.read_text(encoding="utf-8")
    spreads: dict[str, float] = {}
    for line in text.splitlines():
        if not line.startswith("| "):
            continue
        parts = [part.strip() for part in line.strip().strip("|").split("|")]
        if len(parts) < 8:
            continue
        label = parts[0]
        spread_text = parts[-1]
        if not re.fullmatch(r"-?\d+\.\d+", spread_text):
            continue
        spreads[label] = float(spread_text)
    return spreads


def require(condition: bool, message: str, failures: list[str]) -> None:
    if condition:
        print(f"OK   {message}")
    else:
        print(f"FAIL {message}")
        failures.append(message)


def main() -> int:
    failures: list[str] = []

    require(DOC.exists(), "documento da taxonomia existe", failures)
    require(REPORT_PRIMES.exists(), "relatorio de dominios intrinsecos existe", failures)
    require(REPORT_COMPOSITION.exists(), "relatorio de dominios com cubica e SPF existe", failures)

    if failures:
        return 1

    prime_spreads = parse_spreads(REPORT_PRIMES)
    composition_spreads = parse_spreads(REPORT_COMPOSITION)

    intrinsic_control = prime_spreads.get("2adico32")
    composition_control = composition_spreads.get("M210 quadratico_spf")

    require(intrinsic_control is not None, "controle intrinseco 2adico32 encontrado", failures)
    require(composition_control is not None, "controle de composicao M210 quadratico_spf encontrado", failures)

    if intrinsic_control is not None:
        require(0 < intrinsic_control < 0.002, "controle intrinseco tem spread pequeno positivo", failures)
    if composition_control is not None:
        require(composition_control > 0.5, "controle de composicao tem spread forte", failures)

    if intrinsic_control and composition_control:
        ratio = composition_control / intrinsic_control
        require(ratio > 100, f"separacao composicao/intrinseco maior que 100x ({ratio:.2f}x)", failures)

    if failures:
        print("\n== RESULTADO ==")
        print("Taxonomia NÃO validada.")
        for failure in failures:
            print(f"- {failure}")
        return 1

    print("\n== RESULTADO ==")
    print("Taxonomia primalidade/composicao validada.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
