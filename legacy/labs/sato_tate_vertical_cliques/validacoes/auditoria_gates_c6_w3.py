from pathlib import Path


LAB = Path(__file__).resolve().parents[1]
DOC = LAB / "teorias" / "gates_c6_w3_v1.md"

BASES = {
    "normalizacao_v2": LAB / "resultados" / "auditoria_normalizacao_global_s512_k5_v2.txt",
    "precedencia_conservadora": LAB / "resultados" / "auditoria_consolidacao_precedencia_k5_c3_t5.txt",
    "mod7_nao_t5": LAB / "resultados" / "auditoria_metrica_nao_t5_anomalia_mod7.txt",
    "tautologia_w3": LAB / "resultados" / "detector_tautologia_w3.txt",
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
    base_texts = {name: read_text_any(path) for name, path in BASES.items()}

    required_doc = [
        "Gate 1: Tautologia",
        "Gate 2: Indices `X_k`",
        "Gate 3: Normalizacao Propria",
        "Gate 4: Contagem Bruta Independente",
        "Gate 5: Baselines Aritmeticos",
        "features >= observacoes  =>  sobreajuste presumido, R0",
        "K_6(P_p) = |E(P_p)| * c_4(Gamma_e) / binom(6,2)",
        "p(p-1)c_4(Gamma_e)/60",
        "provar/auditar a incidencia K_6(P_p)=p(p-1)c_4(Gamma_e)/60",
    ]
    missing = [item for item in required_doc if item not in doc]

    base_ok = {
        "normalizacao_v2": "status_global: PASSOU" in base_texts["normalizacao_v2"],
        "precedencia_conservadora": "status_global: PASSOU" in base_texts["precedencia_conservadora"],
        "mod7_nao_t5": "status_global: PASSOU" in base_texts["mod7_nao_t5"]
        and "abandonar anomalia mod 7 como motivacao ativa" in base_texts["mod7_nao_t5"],
        "tautologia_w3": "status_global: PASSOU" in base_texts["tautologia_w3"]
        or "status_global: PASSOU" in (LAB / "validacoes" / "auditoria_tautologia_c6_resultado.md").read_text(encoding="utf-8", errors="ignore"),
    }

    forbidden_before_allowed = doc.split("Permitido:", 1)[0]
    dangerous_w3_claim = "W_3 confirmado" in forbidden_before_allowed

    print("[VALIDACAO]")
    print("hipotese: os gates c6/W3 impedem regressao/LLL/orbitas antes de normalizacao, tautologia e contagem bruta")
    print("arquivo_teorico: teorias/gates_c6_w3_v1.md")
    print("arquivo_teste: validacoes/auditoria_gates_c6_w3.py")
    print("entrada: normalizacao v2, precedencia consolidada, mod7 nao-T5, detector de tautologia W3")
    print("criterio_sucesso: gates documentados, bases PASSOU, proximo passo limitado a incidencia/contagem bruta")
    print("nivel_rigor: R1 metodologico")
    print()
    print(f"missing_required={missing}")
    for name, ok in base_ok.items():
        print(f"base_{name}_ok={ok}")
    print(f"dangerous_w3_positive_claim={dangerous_w3_claim}")
    print()

    ok = not missing and all(base_ok.values()) and not dangerous_w3_claim

    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if ok else 'FALHOU'}")
    print("decisao: gates c6/W3 preparados; proximo passo permitido e incidencia /60 ou contagem bruta pequena")
    print("limite: nao valida W3 nem formula modular")
    print("proximo_passo: provar/auditar K6=p(p-1)c4(Gamma_e)/60")
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
