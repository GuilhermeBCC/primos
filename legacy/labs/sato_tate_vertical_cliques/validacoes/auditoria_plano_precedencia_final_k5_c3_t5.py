from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


REQUIRED_FILES = [
    "referencias/AUDITORIA_PRECEDENCIA_FINAL_K5_C3_T5_PLANO.md",
    "referencias/BUSCA_EXTERNA_PRECEDENCIA_K5_C3_2026-07-23.md",
    "referencias/PRECEDENCIA_C5_T5.md",
    "referencias/FICHAMENTO_EVANS_PULHAM_SHEEHAN_1981_K4.md",
    "referencias/AUDITORIA_EVANS_PULHAM_SHEEHAN_1981.md",
    "referencias/FICHAMENTO_BUCHAEV_TSFASMAN_2026_QR_LENGTH_4_5.md",
    "referencias/BUSCA_CAMADA_ESTRUTURAL_REGULARIDADE_SRG_2026-07-23.md",
    "referencias/FICHAMENTO_KOVACIKOVA_2018_INDUCED_SUBGRAPHS_SRG.md",
    "referencias/AUDITORIA_CAMERON_GOETHALS_SEIDEL_1978_SUBCONSTITUINTES.md",
    "referencias/TRANSCRICAO_CARLITZ_1956_EQUACAO_DIAGONAL.md",
    "referencias/TRANSCRICAO_PARNAMI_AGRAWAL_RAJWADE_1982_AIJ_JACOBI.md",
    "referencias/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus.pdf",
    "referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md",
]


REQUIRED_PLAN_MARKERS = [
    "Nao foi encontrada precedencia direta verificavel",
    "Conclusao Proibida",
    "Ausencia de precedente encontrado nao prova originalidade",
    "Fontes Com Resultado Negativo Direto",
    "Fontes Incompletas Que Ainda Podem Conter Equivalente",
    "Checklist de Busca Final",
    "Katre-Rajwade 1985",
    "Proxima Acao Tecnica",
]


def read_text(path: Path) -> str:
    data = path.read_bytes().replace(b"\x00", b"")
    return data.decode("utf-8", errors="replace")


def main() -> int:
    print("[VALIDACAO]")
    print("hipotese: plano de auditoria final de precedencia K5/c3(Gamma)/T5 tem dependencias minimas e linguagem cautelosa")
    print("arquivo_teorico: referencias/AUDITORIA_PRECEDENCIA_FINAL_K5_C3_T5_PLANO.md")
    print("arquivo_teste: validacoes/auditoria_plano_precedencia_final_k5_c3_t5.py")
    print("entrada: arquivos locais de referencias e plano documental")

    missing = []
    for rel in REQUIRED_FILES:
        if not (ROOT / rel).exists():
            missing.append(rel)

    plan_path = ROOT / "referencias/AUDITORIA_PRECEDENCIA_FINAL_K5_C3_T5_PLANO.md"
    missing_markers = []
    if plan_path.exists():
        plan_text = read_text(plan_path)
        missing_markers = [marker for marker in REQUIRED_PLAN_MARKERS if marker not in plan_text]
    else:
        plan_text = ""

    mentions = {
        "K_5": plan_text.count("K_5"),
        "c_3(Gamma)": plan_text.count("c_3(Gamma)"),
        "S_512": plan_text.count("S_512"),
        "T5": plan_text.count("T5"),
    }

    ok = not missing and not missing_markers and all(value > 0 for value in mentions.values())

    print("resultado_esperado: nenhum arquivo obrigatorio ausente; marcadores de cautela e checklist presentes")
    print(f"arquivos_obrigatorios: {len(REQUIRED_FILES)}")
    print(f"arquivos_ausentes: {missing}")
    print(f"marcadores_ausentes: {missing_markers}")
    print(f"contagens_marcadores_alvo: {mentions}")
    print(f"resultado_obtido: {'plano documental auditavel' if ok else 'plano documental incompleto'}")
    print(f"status: {'PASSOU' if ok else 'FALHOU'}")
    print("nivel_rigor: R1")
    print("observacoes: auditoria documental; nao executa OCR novo, busca externa nova, nem prova originalidade.")
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
