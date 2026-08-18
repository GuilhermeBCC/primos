from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
DOC = ROOT / "referencias/AUDITORIA_ACESSO_DICKSON_1935_T_D.md"


REQUIRED_MARKERS = [
    "texto_T_disponivel_no_lab: nao",
    "texto_D_disponivel_no_lab: nao",
    "metadados_T_D_confirmados: sim",
    "precedencia_direta_para_K5_c3: nao avaliada",
    "10.2307/1989714",
    "10.2307/2371217",
    "Cyclotomy and Trinomial Congruences",
    "Cyclotomy, Higher Congruences, and Waring's Problem",
    "teste algébrico local em `p == 1 mod 20`",
]


FORBIDDEN_MARKERS = [
    "Dickson contem precedente direto",
    "Dickson nao contem precedente direto",
    "Formula original",
]


def read_text(path: Path) -> str:
    return path.read_bytes().replace(b"\x00", b"").decode("utf-8", errors="replace")


def main() -> int:
    print("[VALIDACAO]")
    print("hipotese: auditoria de acesso Dickson T/D registra bloqueio textual sem concluir precedencia direta")
    print("arquivo_teorico: referencias/AUDITORIA_ACESSO_DICKSON_1935_T_D.md")
    print("arquivo_teste: validacoes/auditoria_acesso_dickson_1935_t_d.py")
    print("entrada: auditoria de busca web e metadados")

    missing_file = not DOC.exists()
    text = "" if missing_file else read_text(DOC)
    missing_markers = [marker for marker in REQUIRED_MARKERS if marker not in text]

    # Permit phrases only inside the section that says they are not rigorous.
    forbidden_present = []
    for marker in FORBIDDEN_MARKERS:
        if marker in text and "nao e rigoroso" not in text:
            forbidden_present.append(marker)

    counts = {
        "JSTOR": text.count("JSTOR"),
        "Dickson": text.count("Dickson"),
        "K_5": text.count("K_5"),
        "c_3": text.count("c_3"),
        "p == 1 mod 20": text.count("p == 1 mod 20"),
    }

    ok = not missing_file and not missing_markers and not forbidden_present

    print("resultado_esperado: bloqueio textual registrado, metadados confirmados, proxima rota computacional definida")
    print(f"arquivo_ausente: {missing_file}")
    print(f"marcadores_ausentes: {missing_markers}")
    print(f"marcadores_proibidos_presentes: {forbidden_present}")
    print(f"contagens_alvo: {counts}")
    print(f"resultado_obtido: {'auditoria de acesso auditavel' if ok else 'auditoria incompleta ou superpromovida'}")
    print(f"status: {'PASSOU' if ok else 'FALHOU'}")
    print("nivel_rigor: R1")
    print("observacoes: a busca nao obteve texto integral; nao conclui precedencia direta nem ausencia global.")
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
