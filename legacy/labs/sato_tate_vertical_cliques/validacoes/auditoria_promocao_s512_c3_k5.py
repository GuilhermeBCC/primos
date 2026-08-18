from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


CHECKS = [
    ("teorias/auditoria_promocao_s512_c3_k5_v1.md", ["S_512 bruto: R3 local", "c_3(Gamma)=S_512/3072: R2/R3 mista", "nao promover a cadeia normalizada inteira"]),
    ("resultados/auditoria_mapa_complemento_512_final.txt", ["nivel_rigor: R3", "status_global: PASSOU"]),
    ("resultados/auditoria_cadeia_global_512_residuais_fechados.txt", ["status: PASSOU"]),
    ("resultados/auditoria_normalizacao_global_s512_k5.txt", ["status_global: PASSOU", "formula_c3: S_512/3072"]),
    ("resultados/red_team_normalizacao_s512_c3_gamma.txt", ["status_global: PASSOU"]),
    ("resultados/auditoria_incidencia_k5_fator_40.txt", ["nivel_rigor: R3", "status: PASSOU"]),
    ("resultados/auditoria_s512_base_ciclotomica_ordem20.txt", ["REFUTADO_NESTE_MODELO", "status: PASSOU"]),
]


def read_text(path: Path) -> str:
    return path.read_bytes().replace(b"\x00", b"").decode("utf-8", errors="replace")


def main() -> int:
    print("[VALIDACAO]")
    print("hipotese: pacote atual sustenta S_512 bruto R3 e incidencia K5 R3, mas nao promocao homogenea da cadeia normalizada")
    print("arquivo_teorico: teorias/auditoria_promocao_s512_c3_k5_v1.md")
    print("arquivo_teste: validacoes/auditoria_promocao_s512_c3_k5.py")
    print("entrada: artefatos centrais de mapa 512, normalizacao, incidencia e red teams")
    print("resultado_esperado: marcadores centrais presentes e decisao conservadora registrada")
    print("nivel_rigor: R1 auditoria documental de promocao")
    print()

    failures = []
    for rel, markers in CHECKS:
        path = ROOT / rel
        if not path.exists():
            failures.append(f"arquivo ausente: {rel}")
            continue
        text = read_text(path)
        missing = [marker for marker in markers if marker not in text]
        if missing:
            failures.append(f"{rel}: marcadores ausentes {missing}")

    doc = read_text(ROOT / "teorias/auditoria_promocao_s512_c3_k5_v1.md")
    forbidden_bad = []
    if "Formula original." not in doc:
        forbidden_bad.append("formula original nao marcada como proibida")
    if "precedencia historica: aberta" not in doc:
        forbidden_bad.append("precedencia historica nao marcada como aberta")
    if "R3 local homogenea" not in doc:
        forbidden_bad.append("proximo passo de normalizacao v2 nao registrado")
    failures.extend(forbidden_bad)

    print(f"arquivos_auditados: {len(CHECKS)}")
    print(f"falhas: {failures}")
    print("resultado_obtido: " + ("decisao conservadora auditavel: R3 bruto + R2/R3 normalizacao + R3 incidencia" if not failures else "pacote incompleto"))
    print("status: " + ("PASSOU" if not failures else "FALHOU"))
    print("observacoes: nao promove a cadeia normalizada como R3 homogenea; nao resolve precedencia historica.")
    return 0 if not failures else 1


if __name__ == "__main__":
    raise SystemExit(main())
