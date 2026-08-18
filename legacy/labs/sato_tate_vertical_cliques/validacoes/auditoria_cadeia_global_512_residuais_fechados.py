from pathlib import Path


LAB = Path(__file__).resolve().parents[1]

REQUIRED_RESULTS = [
    ("01ef_classe", "resultados/validacao_classe_vertical_01ef.txt", ["status: PASSOU"]),
    ("01ef_reducao_afim", "resultados/validacao_reducao_afim_01ef_t5.txt", ["status: PASSOU"]),
    ("01ef_normalizacao", "resultados/auditoria_normalizacao_externa_01ef.txt", ["status: PASSOU"]),
    ("01ef_t5", "resultados/validacao_bordas_diagonais_01ef_t5.txt", ["status: PASSOU"]),
    ("par_pequeno", "resultados/auditoria_fechamento_r5_r4_par_residual.txt", ["status: PASSOU"]),
    ("par_grande", "resultados/auditoria_fechamento_par_residual_grande.txt", ["status: PASSOU"]),
    ("mapa_512", "resultados/auditoria_mapa_complemento_512_final.txt", ["status_global: PASSOU"]),
]

REQUIRED_THEORIES = [
    "teorias/prova_sublema_01ef_t5_v1.md",
    "teorias/prova_r5_r4_via_legendre_lambda_v1.md",
    "teorias/prova_fechamento_par_residual_grande_v1.md",
    "teorias/mapa_complemento_512_masks_final_v1.md",
]


def check_file(path, required_markers):
    full = LAB / path
    if not full.exists():
        return False, f"ausente: {path}"
    raw = full.read_bytes()
    text = raw.replace(b"\x00", b"").decode("utf-8", errors="replace")
    missing = [marker for marker in required_markers if marker not in text]
    if missing:
        return False, f"marcadores ausentes em {path}: {missing}"
    return True, f"ok: {path}"


def main():
    print("[VALIDACAO]")
    print("hipotese: a cadeia global 512 pode citar vertical 01ef, par pequeno, par grande e auditoria final sem arquivo ausente ou status reprovado")
    print("arquivo_teorico: teorias/cadeia_global_512_residuais_fechados_v1.md")
    print("arquivo_teste: validacoes/auditoria_cadeia_global_512_residuais_fechados.py")
    print("entrada: artefatos R3 locais do mapa 512 e resultados salvos no lab")
    print("criterio_sucesso: todos os arquivos exigidos existem e os resultados contem status PASSOU")
    print("nivel_rigor: R1 de integracao documental; nao e nova prova matematica")
    print()

    failures = []

    print("[teorias]")
    for rel in REQUIRED_THEORIES:
        path = LAB / rel
        ok = path.exists()
        print(f"{rel}: {'ok' if ok else 'AUSENTE'}")
        if not ok:
            failures.append(f"teoria ausente: {rel}")
    print()

    print("[resultados]")
    for label, rel, markers in REQUIRED_RESULTS:
        ok, message = check_file(rel, markers)
        print(f"{label}: {message}")
        if not ok:
            failures.append(message)
    print()

    print("[cadeia]")
    print("01ef -> T5: validacao_classe + reducao_afim + normalizacao + sublema T5")
    print("par pequeno 00b7+03ff -> 0: auditoria R5=(p-4)R4")
    print("par grande 00bb+00ff -> 0: auditoria 6*0+8A_x-8A_x")
    print("mapa 512: auditoria final total_unique=512 e status_global PASSOU")
    print()

    if failures:
        print(f"resultado_obtido: falhas={failures}")
        print("status: FALHOU")
        return 1

    print("resultado_obtido: cadeia documental global consistente com os resultados salvos")
    print("status: PASSOU")
    print("observacoes: esta auditoria nao substitui as provas locais; apenas impede consolidacao com dependencias quebradas")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
