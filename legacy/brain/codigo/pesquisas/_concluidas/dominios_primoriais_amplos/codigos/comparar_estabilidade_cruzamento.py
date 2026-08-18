#!/usr/bin/env python3
"""
Compara estabilidade entre dois relatorios de cruzamento quadratico x produto.

Entrada padrao:
  resultados/cruzamento_quadratico_produto_N1000000_2026-05-08.md
  resultados/cruzamento_quadratico_produto_N10000000_2026-05-08.md

Saida:
  resultados/estabilidade_cruzamento_1M_10M_2026-05-08.md
"""

from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path
import re


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
REPORT_A = RESULTS / "cruzamento_quadratico_produto_N1000000_2026-05-08.md"
REPORT_B = RESULTS / "cruzamento_quadratico_produto_N10000000_2026-05-08.md"
OUT = RESULTS / "estabilidade_cruzamento_1M_10M_2026-05-08.md"


@dataclass(frozen=True)
class Cell:
    q: int
    pair: str
    total: int
    share: float
    lift: float | None = None

    @property
    def key(self) -> tuple[int, str]:
        return (self.q, self.pair)


def parse_limit(text: str) -> int:
    match = re.search(r"- Limite analisado: `(\d+)`", text)
    if not match:
        raise ValueError("Limite nao encontrado no relatorio")
    return int(match.group(1))


def parse_global(text: str) -> dict[int, dict[str, float]]:
    rows: dict[int, dict[str, float]] = {}
    for line in text.splitlines():
        match = re.match(r"\| (\d+) \| (\d+) \| (\d+) \| (\d+) \| ([0-9.]+) \|", line)
        if not match:
            continue
        m, q_classes, composites, semiprimes, share = match.groups()
        rows[int(m)] = {
            "q_classes": float(q_classes),
            "composites": float(composites),
            "semiprimes": float(semiprimes),
            "share": float(share),
        }
    return rows


def parse_sections(text: str) -> dict[int, str]:
    matches = list(re.finditer(r"^## M = (\d+)$", text, flags=re.MULTILINE))
    sections: dict[int, str] = {}
    for idx, match in enumerate(matches):
        start = match.end()
        end = matches[idx + 1].start() if idx + 1 < len(matches) else len(text)
        sections[int(match.group(1))] = text[start:end]
    return sections


def table_after(section: str, title: str) -> list[str]:
    start = section.find(title)
    if start < 0:
        raise ValueError(f"Secao nao encontrada: {title}")
    chunk = section[start:].splitlines()
    rows: list[str] = []
    in_table = False
    for line in chunk:
        if line.startswith("|"):
            in_table = True
            rows.append(line)
        elif in_table:
            break
    return rows


def parse_cells(section: str, title: str) -> list[Cell]:
    cells: list[Cell] = []
    for line in table_after(section, title):
        if line.startswith("| q |") or line.startswith("|---"):
            continue
        parts = [part.strip() for part in line.strip().strip("|").split("|")]
        if len(parts) < 4:
            continue
        q = int(parts[0])
        pair = parts[1]
        total = int(parts[2])
        share = float(parts[3])
        lift = None
        if len(parts) >= 5 and re.match(r"^-?[0-9.]+$", parts[4]):
            lift = float(parts[4])
        cells.append(Cell(q=q, pair=pair, total=total, share=share, lift=lift))
    return cells


def parse_q_rows(section: str) -> dict[int, float]:
    shares: dict[int, float] = {}
    for line in table_after(section, "### Por fibra quadr"):
        if line.startswith("| q |") or line.startswith("|---"):
            continue
        parts = [part.strip() for part in line.strip().strip("|").split("|")]
        if len(parts) < 3:
            continue
        shares[int(parts[0])] = float(parts[2])
    return shares


def parse_report(path: Path) -> dict[str, object]:
    text = path.read_text(encoding="utf-8")
    sections = parse_sections(text)
    modules: dict[int, dict[str, object]] = {}
    for m, section in sections.items():
        modules[m] = {
            "q_shares": parse_q_rows(section),
            "high": parse_cells(section, "### Células com maior share"),
            "low": parse_cells(section, "### Células com menor share"),
            "dominant": parse_cells(section, "### Células dominantes"),
        }
    return {"limit": parse_limit(text), "global": parse_global(text), "modules": modules}


def intersection_count(a: list[Cell], b: list[Cell]) -> int:
    return len({cell.key for cell in a} & {cell.key for cell in b})


def stable_rows(a: list[Cell], b: list[Cell]) -> list[tuple[Cell, Cell, float]]:
    by_b = {cell.key: cell for cell in b}
    rows: list[tuple[Cell, Cell, float]] = []
    for cell_a in a:
        cell_b = by_b.get(cell_a.key)
        if cell_b:
            rows.append((cell_a, cell_b, cell_b.share - cell_a.share))
    return rows


def mean_abs_delta_q(a: dict[int, float], b: dict[int, float]) -> float:
    keys = set(a) & set(b)
    if not keys:
        return 0.0
    return sum(abs(b[key] - a[key]) for key in keys) / len(keys)


def markdown(a: dict[str, object], b: dict[str, object]) -> str:
    limit_a = int(a["limit"])
    limit_b = int(b["limit"])
    global_a = a["global"]  # type: ignore[assignment]
    global_b = b["global"]  # type: ignore[assignment]
    modules_a = a["modules"]  # type: ignore[assignment]
    modules_b = b["modules"]  # type: ignore[assignment]

    lines: list[str] = []
    lines.append("# Estabilidade do Cruzamento Quadrático × Produto")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validação: `../codigos/comparar_estabilidade_cruzamento.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Escopo")
    lines.append("")
    lines.append(f"- Relatório A: `N={limit_a}`")
    lines.append(f"- Relatório B: `N={limit_b}`")
    lines.append("- A comparação usa as 12 células de maior share, as 12 de menor share e as 12 dominantes por volume em cada módulo.")
    lines.append("- A chave de uma célula é `(q, par_produto)`; se a mesma chave aparece nos dois limites, ela é tratada como persistente.")
    lines.append("")
    lines.append("## Resumo")
    lines.append("")
    lines.append("| M | share base N menor | share base N maior | delta base | high estáveis | low estáveis | dominantes estáveis | delta médio q-share |")
    lines.append("|---:|---:|---:|---:|---:|---:|---:|---:|")
    for m in sorted(modules_a):
        ma = modules_a[m]
        mb = modules_b[m]
        share_a = global_a[m]["share"]
        share_b = global_b[m]["share"]
        high_i = intersection_count(ma["high"], mb["high"])
        low_i = intersection_count(ma["low"], mb["low"])
        dom_i = intersection_count(ma["dominant"], mb["dominant"])
        q_delta = mean_abs_delta_q(ma["q_shares"], mb["q_shares"])
        lines.append(
            f"| {m} | {share_a:.6f} | {share_b:.6f} | {share_b - share_a:.6f} | "
            f"{high_i}/12 | {low_i}/12 | {dom_i}/12 | {q_delta:.6f} |"
        )
    lines.append("")

    for m in sorted(modules_a):
        ma = modules_a[m]
        mb = modules_b[m]
        lines.append(f"## M = {m}")
        lines.append("")
        lines.append("### Células persistentes de alto share")
        lines.append("")
        lines.append("| q | par | total N menor | share N menor | total N maior | share N maior | delta share |")
        lines.append("|---:|---|---:|---:|---:|---:|---:|")
        for cell_a, cell_b, delta in stable_rows(ma["high"], mb["high"]):
            lines.append(
                f"| {cell_a.q} | {cell_a.pair} | {cell_a.total} | {cell_a.share:.6f} | "
                f"{cell_b.total} | {cell_b.share:.6f} | {delta:.6f} |"
            )
        if not stable_rows(ma["high"], mb["high"]):
            lines.append("| - | - | - | - | - | - | - |")
        lines.append("")

        lines.append("### Células persistentes de baixo share")
        lines.append("")
        lines.append("| q | par | total N menor | share N menor | total N maior | share N maior | delta share |")
        lines.append("|---:|---|---:|---:|---:|---:|---:|")
        for cell_a, cell_b, delta in stable_rows(ma["low"], mb["low"]):
            lines.append(
                f"| {cell_a.q} | {cell_a.pair} | {cell_a.total} | {cell_a.share:.6f} | "
                f"{cell_b.total} | {cell_b.share:.6f} | {delta:.6f} |"
            )
        if not stable_rows(ma["low"], mb["low"]):
            lines.append("| - | - | - | - | - | - | - |")
        lines.append("")

        lines.append("### Células persistentes por volume")
        lines.append("")
        lines.append("| q | par | total N menor | share N menor | total N maior | share N maior | delta share |")
        lines.append("|---:|---|---:|---:|---:|---:|---:|")
        for cell_a, cell_b, delta in stable_rows(ma["dominant"], mb["dominant"]):
            lines.append(
                f"| {cell_a.q} | {cell_a.pair} | {cell_a.total} | {cell_a.share:.6f} | "
                f"{cell_b.total} | {cell_b.share:.6f} | {delta:.6f} |"
            )
        if not stable_rows(ma["dominant"], mb["dominant"]):
            lines.append("| - | - | - | - | - | - | - |")
        lines.append("")

    lines.append("## Leitura")
    lines.append("")
    lines.append("- `M=30` mostrou estabilidade completa nas células extremas e dominantes; os shares mudam porque a composição semiprimo/3+ fatores muda com N, mas a ordenação estrutural se preserva.")
    lines.append("- `M=210` preservou as células ruins e dominantes com força; as células boas de share `1.000000` mudaram, então ainda devem ser tratadas como fenômeno de baixa densidade.")
    lines.append("- `M=2310` manteve baixo volume por célula mesmo em `10M`; as células ruins com SPF residue `13` aparecem como melhor pista operacional que as células boas.")
    lines.append("")
    lines.append("## Próxima ação")
    lines.append("")
    lines.append("Criar um ranking de portais condicionados por módulo e usar threshold mínimo maior para `M=2310`, separando células de baixo share como filtros negativos.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    if not REPORT_A.exists():
        raise FileNotFoundError(REPORT_A)
    if not REPORT_B.exists():
        raise FileNotFoundError(REPORT_B)

    parsed_a = parse_report(REPORT_A)
    parsed_b = parse_report(REPORT_B)
    OUT.write_text(markdown(parsed_a, parsed_b), encoding="utf-8")
    print(f"Relatorio gerado: {OUT}")
    print(OUT.read_text(encoding="utf-8"))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
