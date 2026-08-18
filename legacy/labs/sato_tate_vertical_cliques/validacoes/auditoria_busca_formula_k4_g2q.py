from pathlib import Path


LAB = Path(__file__).resolve().parents[1]
DOC = LAB / "referencias" / "BUSCA_FORMULA_K4_G2Q_2026-07-27.md"
PREV_RESULT = LAB / "resultados" / "auditoria_k4_g2q_equivalencia_k5.txt"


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
    prev = read_text_any(PREV_RESULT)

    required = [
        "K_5(P_q)=q/5 K_4(G_2(q))",
        "K_3(G_2(q))  <->  K_4(G(q))",
        "K_4(G_2(q))  <->  K_5(G(q))",
        "nao foi localizada nesta sessao uma formula fechada externa",
        "Conclusao proibida",
    ]
    missing = [item for item in required if item not in doc]
    prev_ok = "status_global: PASSOU" in prev
    before_forbidden_section = doc.split("## Conclusao proibida", 1)[0]
    dangerous = "A formula fechada de K_4(G_2(q)) foi encontrada externamente." in before_forbidden_section

    print("[VALIDACAO]")
    print("hipotese: a busca S1-230 separa K3(G2)->K4(G) de K4(G2)->K5(G) e nao promove falso precedente")
    print("arquivo_teorico: referencias/BUSCA_FORMULA_K4_G2Q_2026-07-27.md")
    print("arquivo_teste: validacoes/auditoria_busca_formula_k4_g2q.py")
    print("entrada: nota bibliografica S1-230 e auditoria estrutural S1-229")
    print("criterio_sucesso: equivalencia estrutural preservada, formula K4(G2) externa marcada como nao localizada")
    print("nivel_rigor: R1 documental")
    print()
    print(f"missing_required={missing}")
    print(f"auditoria_estrutural_previa_PASSOU={prev_ok}")
    print(f"dangerous_false_precedence_claim={dangerous}")
    print()
    ok = not missing and prev_ok and not dangerous
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if ok else 'FALHOU'}")
    print("conclusao: S1-230 e uma busca parcial negativa; ha precedencia estrutural, mas nao formula fechada externa para K4(G2)")
    print("limite: busca web parcial; precisa varrer citacoes e fontes primarias adicionais")
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
