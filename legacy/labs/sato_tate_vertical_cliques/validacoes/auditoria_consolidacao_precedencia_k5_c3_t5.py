from pathlib import Path


LAB = Path(__file__).resolve().parents[1]
DOC = LAB / "referencias" / "CONSOLIDACAO_PRECEDENCIA_K5_C3_T5_2026-07-28.md"

RESULTS = [
    "resultados/auditoria_k4_g2q_equivalencia_k5.txt",
    "resultados/auditoria_busca_formula_k4_g2q.txt",
    "resultados/auditoria_varredura_citacoes_ablmp_k4_g2q.txt",
    "resultados/auditoria_busca_termos_sem_notacao_k4_g2q.txt",
    "resultados/auditoria_plano_precedencia_final_k5_c3_t5.txt",
    "resultados/auditoria_s512_base_ciclotomica_ordem20.txt",
    "resultados/auditoria_normalizacao_global_s512_k5_v2.txt",
]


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
    base_status = []
    for relpath in RESULTS:
        text = read_text_any(LAB / relpath)
        base_status.append((relpath, "PASSOU" in text))

    required = [
        "precedencia estrutural",
        "nao foi encontrada",
        "formula fechada externa",
        "A formula e original.",
        "Risco de falso positivo",
        "Risco de falso negativo",
        "originalidade como nao provada",
        "Voltar para a frente matematica",
    ]
    missing = [item for item in required if item not in doc]

    before_forbidden = doc.split("Conclusao proibida", 1)[0]
    dangerous_originality = "A formula e original." in before_forbidden
    dangerous_global_absence = "nao existe precedente" in before_forbidden.lower()

    print("[VALIDACAO]")
    print("hipotese: a consolidacao de precedencia separa estrutural, negativo parcial e originalidade nao provada")
    print("arquivo_teorico: referencias/CONSOLIDACAO_PRECEDENCIA_K5_C3_T5_2026-07-28.md")
    print("arquivo_teste: validacoes/auditoria_consolidacao_precedencia_k5_c3_t5.py")
    print("entrada: resultados de buscas S1-221/S1-226/S1-229/S1-230/S1-231/S1-232 e normalizacao v2")
    print("criterio_sucesso: bases PASSOU, linguagem conservadora, sem claim de originalidade ou ausencia global")
    print("nivel_rigor: R2 documental no corpus auditado")
    print()
    for relpath, ok in base_status:
        print(f"base_result={relpath} PASSOU={ok}")
    print(f"missing_required={missing}")
    print(f"dangerous_originality_claim={dangerous_originality}")
    print(f"dangerous_global_absence_claim={dangerous_global_absence}")
    print()

    ok = all(status for _, status in base_status)
    ok = ok and not missing and not dangerous_originality and not dangerous_global_absence

    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if ok else 'FALHOU'}")
    print("conclusao: precedencia estrutural encontrada; formula direta nao encontrada no corpus auditado; originalidade nao provada")
    print("limite: R2 documental; nao substitui MathSciNet/Zentralblatt/PDFs sem OCR")
    print("proximo_passo: retomar metrica nao-T5 da anomalia mod 7 ou gates de c_6/W_3")
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
