from pathlib import Path


LAB = Path(__file__).resolve().parents[1]
DOC = LAB / "referencias" / "BUSCA_TERMOS_SEM_NOTACAO_K4_G2Q_2026-07-28.md"
PREV = LAB / "resultados" / "auditoria_varredura_citacoes_ablmp_k4_g2q.txt"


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
        "4-cliques in the subgraph induced by nonzero squares",
        "K_4(G_2(q) induzido nos quadrados nao nulos)",
        "Nao foi localizada nesta busca textual uma formula fechada externa",
        "No corpus web auditado ate esta sessao, nao foi encontrado precedente direto",
        "Conclusao proibida",
        "nao promover originalidade",
    ]
    missing = [item for item in required if item not in doc]
    prev_ok = "status_global: PASSOU" in prev

    before_forbidden = doc.split("## Conclusao proibida", 1)[0]
    dangerous = "Nao existe precedente historico para K_4(G_2(q))." in before_forbidden

    print("[VALIDACAO]")
    print("hipotese: a busca S1-232 usa termos sem notacao ambigua e nao transforma ausencia parcial em originalidade")
    print("arquivo_teorico: referencias/BUSCA_TERMOS_SEM_NOTACAO_K4_G2Q_2026-07-28.md")
    print("arquivo_teste: validacoes/auditoria_busca_termos_sem_notacao_k4_g2q.py")
    print("entrada: nota bibliografica S1-232 e red team de notacao S1-231")
    print("criterio_sucesso: alvo textual esta claro, busca negativa e limitada, falso claim historico ausente")
    print("nivel_rigor: R1 documental")
    print()
    print(f"missing_required={missing}")
    print(f"red_team_notacao_S1_231_PASSOU={prev_ok}")
    print(f"dangerous_global_absence_claim={dangerous}")
    print()

    ok = not missing and prev_ok and not dangerous
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if ok else 'FALHOU'}")
    print("conclusao: S1-232 nao encontrou formula fechada externa por termos sem notacao ambigua")
    print("limite: busca textual web parcial; nao prova ausencia historica global")
    print("proximo_passo: consolidar precedencia conservadora ou buscar em bases bibliograficas com acesso autorizado")
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
