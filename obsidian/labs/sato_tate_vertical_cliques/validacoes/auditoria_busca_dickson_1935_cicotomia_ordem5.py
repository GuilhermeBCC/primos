from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
DOC = ROOT / "referencias/BUSCA_DICKSON_1935_CICLOTOMIA_ORDEM5.md"


REQUIRED_MARKERS = [
    "Cyclotomy and Trinomial Congruences",
    "Cyclotomy, Higher Congruences, and Waring's Problem",
    "Cyclotomy, Higher Congruences, and Waring's Problem II",
    "Cyclotomy When e Is Composite",
    "10.2307/1989714",
    "10.2307/2371217",
    "10.2307/2371178",
    "precedencia_direta_encontrada: nao",
    "precedencia_parcial_ciclotomica_ordem5: sim",
    "p == 1 mod 5",
    "p == 1 mod 4",
    "Nao ha evidencia, nos metadados",
]


FORBIDDEN_MARKERS = [
    "precedencia_direta_encontrada: sim",
    "Formula original",
    "Dickson prova K_5",
    "Dickson prova c_3",
]


def read_text(path: Path) -> str:
    return path.read_bytes().replace(b"\x00", b"").decode("utf-8", errors="replace")


def main() -> int:
    print("[VALIDACAO]")
    print("hipotese: busca Dickson 1935 identifica fontes primarias de ciclotomia ordem 5 sem promover precedencia direta para K5/c3")
    print("arquivo_teorico: referencias/BUSCA_DICKSON_1935_CICLOTOMIA_ORDEM5.md")
    print("arquivo_teste: validacoes/auditoria_busca_dickson_1935_cicotomia_ordem5.py")
    print("entrada: fichamento de metadados web")

    missing_file = not DOC.exists()
    text = "" if missing_file else read_text(DOC)
    missing_markers = [marker for marker in REQUIRED_MARKERS if marker not in text]
    forbidden_present = [marker for marker in FORBIDDEN_MARKERS if marker in text]

    counts = {
        "Dickson": text.count("Dickson"),
        "K_5": text.count("K_5"),
        "c_3": text.count("c_3"),
        "A_ij": text.count("A_ij"),
        "JSTOR": text.count("JSTOR"),
    }

    ok = not missing_file and not missing_markers and not forbidden_present

    print("resultado_esperado: referencias Dickson localizadas, DOIs registrados, classificacao parcial sem claim direto")
    print(f"arquivo_ausente: {missing_file}")
    print(f"marcadores_ausentes: {missing_markers}")
    print(f"marcadores_proibidos_presentes: {forbidden_present}")
    print(f"contagens_alvo: {counts}")
    print(f"resultado_obtido: {'busca documental auditavel' if ok else 'busca documental incompleta ou superpromovida'}")
    print(f"status: {'PASSOU' if ok else 'FALHOU'}")
    print("nivel_rigor: R1")
    print("observacoes: sem PDF/transcricao local de Dickson; proximo passo e obter texto ou transcrever seletivamente.")
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
