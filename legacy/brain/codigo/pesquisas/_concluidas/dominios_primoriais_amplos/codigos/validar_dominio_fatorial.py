#!/usr/bin/env python3
"""
Valida o registro do dominio fatorial.

O dominio fatorial tem duas camadas:
  1. fatorial cru: F_M(n) = n! mod M;
  2. fatorial de unidades: UFact_M(n) = produto dos k <= n com gcd(k,M)=1, mod M.

Uso:
  python3 nova_pesquisa/pesquisas/dominios_primoriais_amplos/codigos/validar_dominio_fatorial.py
"""

from __future__ import annotations

from math import gcd
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"

MODULES = (30, 210, 2310, 30030)
CUTOFF = 24_000


def prime_factors(n: int) -> list[int]:
    out = []
    d = 2
    x = n
    while d * d <= x:
        if x % d == 0:
            out.append(d)
            while x % d == 0:
                x //= d
        d += 1 if d == 2 else 2
    if x > 1:
        out.append(x)
    return out


def raw_factorial_first_zero(module: int) -> int:
    acc = 1 % module
    for n in range(1, module + 1):
        acc = (acc * n) % module
        if acc == 0:
            return n
    return -1


def unit_factorial_values(module: int) -> list[int]:
    acc = 1 % module
    values = [acc]
    for n in range(1, module + 1):
        if gcd(n, module) == 1:
            acc = (acc * (n % module)) % module
        values.append(acc)
    return values


def validate_module(module: int) -> dict[str, object]:
    factors = prime_factors(module)
    largest_factor = max(factors)
    first_zero = raw_factorial_first_zero(module)
    values = unit_factorial_values(module)
    cycle_product = values[-1]
    phase_values = set(values[:-1])
    all_unit = all(gcd(value, module) == 1 for value in phase_values)
    period = module
    collapse_ok = first_zero == largest_factor
    cutoff_zero = CUTOFF >= first_zero
    cycle_ok = cycle_product == 1
    return {
        "module": module,
        "factors": factors,
        "largest_factor": largest_factor,
        "first_zero": first_zero,
        "collapse_ok": collapse_ok,
        "cutoff_zero": cutoff_zero,
        "phi": sum(1 for r in range(module) if gcd(r, module) == 1),
        "cycle_product": cycle_product,
        "cycle_ok": cycle_ok,
        "period": period,
        "phase_cells": len(phase_values),
        "all_unit": all_unit,
    }


def build_report(rows: list[dict[str, object]]) -> str:
    lines = []
    lines.append("# Validacao do Dominio Fatorial")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.")
    lines.append("> Assistencia tecnica: Codex, organizando validacao computacional e documentacao.")
    lines.append("> Validacao: `../codigos/validar_dominio_fatorial.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Definicoes testadas")
    lines.append("")
    lines.append("```text")
    lines.append("F_M(n)     = n! mod M")
    lines.append("UFact_M(n) = produto dos k <= n com gcd(k,M)=1, mod M")
    lines.append("```")
    lines.append("")
    lines.append("## Resultados")
    lines.append("")
    lines.append("| M | fatores | maior fator | primeiro n com n! = 0 mod M | cru colapsa? | cru zerado apos corte? | phi(M) | ciclo UFact | periodo | celulas UFact | UFact sempre unidade? |")
    lines.append("|---:|---|---:|---:|---|---|---:|---:|---:|---:|---|")
    for row in rows:
        lines.append(
            f"| {row['module']} | `{row['factors']}` | {row['largest_factor']} | {row['first_zero']} | "
            f"{'sim' if row['collapse_ok'] else 'nao'} | {'sim' if row['cutoff_zero'] else 'nao'} | "
            f"{row['phi']} | {row['cycle_product']} | {row['period']} | {row['phase_cells']} | "
            f"{'sim' if row['all_unit'] else 'nao'} |"
        )
    lines.append("")
    lines.append("## Checks")
    lines.append("")
    checks = {
        "fatorial_cru_colapsa_no_maior_fator": all(row["collapse_ok"] for row in rows),
        "fatorial_cru_inutil_apos_corte": all(row["cutoff_zero"] for row in rows),
        "ufact_ciclo_fecha_em_1": all(row["cycle_ok"] for row in rows),
        "ufact_permanece_em_unidades": all(row["all_unit"] for row in rows),
        "ufact_tem_celulas_nao_degeneradas": all(row["phase_cells"] > 1 for row in rows),
    }
    lines.append("| check | status |")
    lines.append("|---|---|")
    for name, ok in checks.items():
        lines.append(f"| `{name}` | {'OK' if ok else 'FALHA'} |")
    lines.append("")
    lines.append("## Conclusao operacional")
    lines.append("")
    if all(checks.values()):
        lines.append("O dominio fatorial cru deve ser tratado como diagnostico degenerado em modulos primoriais. O dominio fatorial util e a fase fatorial restrita as unidades da roda.")
    else:
        lines.append("A validacao encontrou falha em pelo menos uma propriedade estrutural. O dominio fatorial deve permanecer bloqueado ate revisao.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    rows = [validate_module(module) for module in MODULES]
    report = build_report(rows)
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / "dominio_fatorial_2026-05-11.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    failed = [row for row in rows if not (row["collapse_ok"] and row["cutoff_zero"] and row["cycle_ok"] and row["all_unit"])]
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
