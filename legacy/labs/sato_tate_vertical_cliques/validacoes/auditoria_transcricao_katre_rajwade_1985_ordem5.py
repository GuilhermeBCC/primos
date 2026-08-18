from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
DOC = ROOT / "referencias/TRANSCRICAO_KATRE_RAJWADE_1985_ORDEM5.md"


REQUIRED_MARKERS = [
    "precedencia_direta: nao encontrada",
    "precedencia_parcial: sim",
    "ordem multiplicativa de classes de quinta potencia",
    "numero de vertices da clique",
    "p == 1 mod 5",
    "p == 1 mod 4",
    "A_00 = (q - 14 + 3X)/25",
    "J(1,1)=",
    "Dickson 1935",
]


FORBIDDEN_MARKERS = [
    "Formula original",
    "precedencia direta encontrada",
    "prova originalidade",
]


def read_text(path: Path) -> str:
    return path.read_bytes().replace(b"\x00", b"").decode("utf-8", errors="replace")


def main() -> int:
    print("[VALIDACAO]")
    print("hipotese: transcricao seletiva Katre-Rajwade 1985 separa ciclotomia de ordem 5 de 5-cliques em Paley")
    print("arquivo_teorico: referencias/TRANSCRICAO_KATRE_RAJWADE_1985_ORDEM5.md")
    print("arquivo_teste: validacoes/auditoria_transcricao_katre_rajwade_1985_ordem5.py")
    print("entrada: transcricao seletiva local")

    missing_file = not DOC.exists()
    text = "" if missing_file else read_text(DOC)
    missing_markers = [marker for marker in REQUIRED_MARKERS if marker not in text]
    forbidden_present = [marker for marker in FORBIDDEN_MARKERS if marker in text]

    target_counts = {
        "K_5": text.count("K_5"),
        "c_3(Gamma)": text.count("c_3(Gamma)"),
        "A_ij": text.count("A_ij"),
        "J(i,j)": text.count("J(i,j)"),
    }

    ok = not missing_file and not missing_markers and not forbidden_present

    print("resultado_esperado: marcadores de formula ordem 5 presentes, conclusao direta negativa e risco parcial separados")
    print(f"arquivo_ausente: {missing_file}")
    print(f"marcadores_ausentes: {missing_markers}")
    print(f"marcadores_proibidos_presentes: {forbidden_present}")
    print(f"contagens_alvo: {target_counts}")
    print(f"resultado_obtido: {'distincao documental auditada' if ok else 'transcricao incompleta ou linguagem indevida'}")
    print(f"status: {'PASSOU' if ok else 'FALHOU'}")
    print("nivel_rigor: R1")
    print("observacoes: nao prova ausencia global de precedente; apenas classifica Katre-Rajwade 1985 como adjacencia ciclotomica, nao formula direta de K5.")
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
