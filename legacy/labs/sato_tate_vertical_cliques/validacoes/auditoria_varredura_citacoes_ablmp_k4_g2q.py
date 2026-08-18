from pathlib import Path


LAB = Path(__file__).resolve().parents[1]
DOC = LAB / "referencias" / "VARREDURA_CITACOES_ABLMP_K4_G2Q_2026-07-28.md"
PREV = LAB / "resultados" / "auditoria_busca_formula_k4_g2q.txt"


def read_text_any(path):
    raw = path.read_bytes()
    for encoding in ("utf-8", "utf-16", "latin-1"):
        try:
            return raw.decode(encoding)
        except UnicodeDecodeError:
            continue
    return raw.decode("utf-8", errors="replace")


def main():
    doc = read_text_any(DOC)
    prev = read_text_any(PREV)

    required = [
        "ABLMP:       G_2(q) = subgrafo induzido nos quadrados nao nulos.",
        "Dawsey-McCarthy/Gallo-Videla: Γ(2,q) ou G_2(q) = grafo de Paley completo em F_q.",
        "nao localizou uma formula fechada externa para K_4(G_2(q)) no sentido ABLMP",
        "Conclusao proibida",
        "4-cliques in the subgraph induced by nonzero squares",
    ]
    missing = [item for item in required if item not in doc]
    prev_ok = "status_global: PASSOU" in prev

    before_forbidden = doc.split("## Conclusao proibida", 1)[0]
    dangerous = (
        "Dawsey-McCarthy ou Gallo-Videla resolvem diretamente K_4(G_2(q)) no sentido\nABLMP."
        in before_forbidden
    )

    print("[VALIDACAO]")
    print("hipotese: a varredura S1-231 registra fontes derivadas sem confundir notacoes de G_2(q)")
    print("arquivo_teorico: referencias/VARREDURA_CITACOES_ABLMP_K4_G2Q_2026-07-28.md")
    print("arquivo_teste: validacoes/auditoria_varredura_citacoes_ablmp_k4_g2q.py")
    print("entrada: nota de varredura, busca negativa S1-230 e fontes web consultadas")
    print("criterio_sucesso: colisao de notacao explicitada e nenhum falso claim de formula externa")
    print("nivel_rigor: R1 documental")
    print()
    print(f"missing_required={missing}")
    print(f"busca_S1_230_PASSOU={prev_ok}")
    print(f"dangerous_notation_false_positive={dangerous}")
    print()

    ok = not missing and prev_ok and not dangerous
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if ok else 'FALHOU'}")
    print("conclusao: S1-231 nao encontrou formula fechada externa; encontrou colisao critica de notacao G_2(q)")
    print("limite: varredura web parcial; falta base formal de citacoes e PDFs completos")
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
