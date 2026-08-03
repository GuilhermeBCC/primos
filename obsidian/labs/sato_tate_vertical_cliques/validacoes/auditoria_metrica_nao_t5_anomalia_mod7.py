from pathlib import Path


LAB = Path(__file__).resolve().parents[1]
DOC = LAB / "red_team" / "metrica_nao_t5_anomalia_mod7_v1.md"

RESULTS = {
    "red_team_t5": LAB / "resultados" / "red_team_mod7_t5_residual.txt",
    "irregularidade_gamma": LAB / "resultados" / "validacao_irregularidade_gamma_vs_kovacikova.txt",
    "normalizacao_v2": LAB / "resultados" / "auditoria_normalizacao_global_s512_k5_v2.txt",
    "k4_g2": LAB / "resultados" / "auditoria_k4_g2q_equivalencia_k5.txt",
}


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
    texts = {name: read_text_any(path) for name, path in RESULTS.items()}

    required_doc = [
        "nenhuma metrica nao-`T5` admissivel foi fixada",
        "S_512",
        "c_3(Gamma)",
        "K_5(P_p)",
        "K_4(G_2(p))",
        "ser abandonada como motivacao ativa",
        "Conclusao proibida",
        "Nao existe fenomeno mod 7 em nenhuma camada.",
    ]
    missing = [item for item in required_doc if item not in doc]

    t5_failed = "status: FALHOU" in texts["red_team_t5"] and "mod7_acima_shuffle_max: False" in texts["red_team_t5"]
    gamma_inconclusive = "status: INCONCLUSIVO" in texts["irregularidade_gamma"]
    normalizacao_passou = "status_global: PASSOU" in texts["normalizacao_v2"]
    k4_g2_passou = "status_global: PASSOU" in texts["k4_g2"]

    before_forbidden = doc.split("Conclusao proibida", 1)[0]
    dangerous_global_absence = "Nao existe fenomeno mod 7 em nenhuma camada." in before_forbidden

    print("[VALIDACAO]")
    print("hipotese: nao ha metrica nao-T5 admissivel para manter a anomalia mod 7 ativa no estado atual")
    print("arquivo_teorico: red_team/metrica_nao_t5_anomalia_mod7_v1.md")
    print("arquivo_teste: validacoes/auditoria_metrica_nao_t5_anomalia_mod7.py")
    print("entrada: red team T5, irregularidade Gamma, normalizacao v2, equivalencia K4(G2)")
    print("criterio_sucesso: T5 falhou, derivadas sao equivalentes, metricas independentes inconclusivas, sem claim global")
    print("nivel_rigor: R1 documental/metodologico")
    print()
    print(f"missing_required={missing}")
    print(f"red_team_T5_falhou={t5_failed}")
    print(f"irregularidade_gamma_inconclusiva={gamma_inconclusive}")
    print(f"normalizacao_v2_PASSOU={normalizacao_passou}")
    print(f"k4_g2_equivalencia_PASSOU={k4_g2_passou}")
    print(f"dangerous_global_absence_claim={dangerous_global_absence}")
    print()

    ok = (
        not missing
        and t5_failed
        and gamma_inconclusive
        and normalizacao_passou
        and k4_g2_passou
        and not dangerous_global_absence
    )

    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if ok else 'FALHOU'}")
    print("decisao: abandonar anomalia mod 7 como motivacao ativa ate existir metrica independente de T5")
    print("limite: nao prova ausencia global de fenomenos mod 7")
    print("proximo_passo: preparar gates de c_6/W_3")
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
