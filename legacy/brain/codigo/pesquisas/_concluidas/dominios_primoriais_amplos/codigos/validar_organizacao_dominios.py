#!/usr/bin/env python3
"""
Valida a organizacao da pasta dominios_primoriais_amplos.

Uso:
  python3 validar_organizacao_dominios.py
"""

from __future__ import annotations

from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"

REQUIRED_DIRS = [
    "codigos",
    "resultados",
    "documentos",
    "documentos/00_taxonomia",
    "documentos/10_elevacoes_zeta",
    "documentos/20_comparativos_validacoes",
    "documentos/30_fronteira_cofactor",
    "documentos/40_estrutura_natural",
    "documentos/90_decisoes",
]

REQUIRED_ROOT_FILES = [
    "PESQUISA.md",
    "LOG_PESQUISA.md",
    "INDICE_PESQUISA.md",
]

DOCUMENTS = [
    "documentos/00_taxonomia/taxonomia_primalidade_composicao_v1.md",
    "documentos/10_elevacoes_zeta/topo_cubico_zeta3_v1.md",
    "documentos/10_elevacoes_zeta/reanalise_elevacoes_dominios_zeta_v1.md",
    "documentos/20_comparativos_validacoes/comparativo_cubica_propria_dominios_v1.md",
    "documentos/20_comparativos_validacoes/kfold_bolhas_cubica_propria_v1.md",
    "documentos/20_comparativos_validacoes/kfold_interno_bolha200_cubica_v1.md",
    "documentos/20_comparativos_validacoes/ajuste_suporte_adaptativo_zeta3_v1.md",
    "documentos/20_comparativos_validacoes/extrapolacao_controles_zeta3_v1.md",
    "documentos/30_fronteira_cofactor/porque_quadratico_m2310_zeta3_v1.md",
    "documentos/30_fronteira_cofactor/mapa_classes_quadraticas_cofactor_m2310_v1.md",
    "documentos/30_fronteira_cofactor/fronteira_m30030_cofactor_v1.md",
    "documentos/40_estrutura_natural/compatibilidade_primos_pi2_v1.md",
    "documentos/90_decisoes/prioridades_dominios_v1.md",
    "documentos/90_decisoes/organizacao_dominios_v1.md",
]

KEY_SCRIPTS = [
    "codigos/validar_taxonomia_dominios.py",
    "codigos/validar_taxonomia_primalidade_composicao.py",
    "codigos/definir_prioridades_dominios.py",
    "codigos/validar_organizacao_dominios.py",
]


def require(condition: bool, message: str, failures: list[str]) -> None:
    if not condition:
        failures.append(message)


def validate() -> list[str]:
    failures: list[str] = []
    for rel in REQUIRED_DIRS:
        require((ROOT / rel).is_dir(), f"diretorio ausente: {rel}", failures)
    for rel in REQUIRED_ROOT_FILES:
        require((ROOT / rel).is_file(), f"arquivo raiz ausente: {rel}", failures)
    for rel in DOCUMENTS:
        require((ROOT / rel).is_file(), f"documento ausente: {rel}", failures)
    for rel in KEY_SCRIPTS:
        require((ROOT / rel).is_file(), f"script ausente: {rel}", failures)

    root_version_docs = sorted(
        path.name
        for path in ROOT.glob("*_v*.md")
        if path.is_file()
    )
    require(
        not root_version_docs,
        "documentos versionados ainda na raiz: " + ", ".join(root_version_docs),
        failures,
    )

    index_text = (ROOT / "INDICE_PESQUISA.md").read_text(encoding="utf-8")
    for rel in DOCUMENTS:
        require(rel in index_text, f"indice nao referencia: {rel}", failures)

    pesquisa_text = (ROOT / "PESQUISA.md").read_text(encoding="utf-8")
    log_text = (ROOT / "LOG_PESQUISA.md").read_text(encoding="utf-8")
    for rel in DOCUMENTS[:-1]:
        require(rel in pesquisa_text or rel in log_text, f"sintese/log sem referencia: {rel}", failures)

    return failures


def build_report(failures: list[str]) -> str:
    status = "PASSOU" if not failures else "FALHOU"
    lines = [
        "# Validacao da Organizacao dos Dominios",
        "",
        "> Autoria da pesquisa: Guilherme Farias Lima.",
        "> Validacao: `../codigos/validar_organizacao_dominios.py`",
        "",
        "## Status",
        "",
        f"```text\n{status}\n```",
        "",
        "## Estrutura validada",
        "",
        "| grupo | quantidade |",
        "|---|---:|",
        f"| diretorios obrigatorios | {len(REQUIRED_DIRS)} |",
        f"| arquivos raiz obrigatorios | {len(REQUIRED_ROOT_FILES)} |",
        f"| documentos catalogados | {len(DOCUMENTS)} |",
        f"| scripts-chave | {len(KEY_SCRIPTS)} |",
        "",
    ]
    if failures:
        lines.append("## Falhas")
        lines.append("")
        for failure in failures:
            lines.append(f"- {failure}")
        lines.append("")
    else:
        lines.append("## Resultado")
        lines.append("")
        lines.append("A pasta esta organizada com indice, documentos versionados fora da raiz, codigo e resultados em pastas estaveis.")
        lines.append("")
    return "\n".join(lines)


def main() -> int:
    failures = validate()
    RESULTS.mkdir(parents=True, exist_ok=True)
    out = RESULTS / "organizacao_dominios_2026-05-09.md"
    report = build_report(failures)
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 1 if failures else 0


if __name__ == "__main__":
    raise SystemExit(main())
