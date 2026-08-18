from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
DOC = ROOT / "referencias/TRANSCRICAO_DICKSON_1935_COMPOSITE_E20.md"


REQUIRED_MARKERS = [
    "Cyclotomy When e Is Composite",
    "e=20 = lcm(4,5)",
    "R(1,j), j = 1..5, 8, 9",
    "R(2,2), R(2,4), R(2,8), R(4,4), R(5,5)",
    "precedencia_direta_para_K5_c3: nao encontrada",
    "precedencia_parcial_ciclotomica_ordem20: sim",
    "nao prova ausencia de precedente em Dickson",
    "Cyclotomy and Trinomial Congruences",
    "Cyclotomy, Higher Congruences, and Waring's Problem",
]


FORBIDDEN_MARKERS = [
    "precedencia_direta_para_K5_c3: sim",
    "Dickson prova K_5",
    "Dickson prova c_3",
    "Formula original",
]


def read_text(path: Path) -> str:
    return path.read_bytes().replace(b"\x00", b"").decode("utf-8", errors="replace")


def main() -> int:
    print("[VALIDACAO]")
    print("hipotese: transcricao parcial Dickson e=20 registra adjacencia ordem composta sem precedencia direta para K5/c3")
    print("arquivo_teorico: referencias/TRANSCRICAO_DICKSON_1935_COMPOSITE_E20.md")
    print("arquivo_teste: validacoes/auditoria_transcricao_dickson_1935_composite_e20.py")
    print("entrada: transcricao seletiva do texto acessivel de Cyclotomy When e Is Composite")

    missing_file = not DOC.exists()
    text = "" if missing_file else read_text(DOC)
    missing_markers = [marker for marker in REQUIRED_MARKERS if marker not in text]
    forbidden_present = [marker for marker in FORBIDDEN_MARKERS if marker in text]

    counts = {
        "e=20": text.count("e=20"),
        "R(": text.count("R("),
        "K_5": text.count("K_5"),
        "c_3": text.count("c_3"),
        "T5": text.count("T5"),
    }

    ok = not missing_file and not missing_markers and not forbidden_present

    print("resultado_esperado: e=20 classificado como risco parcial, T/D ainda pendentes, sem claim direto")
    print(f"arquivo_ausente: {missing_file}")
    print(f"marcadores_ausentes: {missing_markers}")
    print(f"marcadores_proibidos_presentes: {forbidden_present}")
    print(f"contagens_alvo: {counts}")
    print(f"resultado_obtido: {'transcricao parcial auditavel' if ok else 'transcricao parcial incompleta ou superpromovida'}")
    print(f"status: {'PASSOU' if ok else 'FALHOU'}")
    print("nivel_rigor: R1")
    print("observacoes: nao substitui transcricao dos artigos principais T e D de Dickson 1935.")
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
