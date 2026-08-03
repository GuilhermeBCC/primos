from pathlib import Path

from auditoria_mapa_complemento_512_final import chi_table, formula_total, t5_value, u_for_prime
from red_team_normalizacao_c5 import count_k5_direct, k5_factor20, k5_factor40
from validacao_c3_gamma_ciclotomica import c3_gamma_direct, c3_gamma_indicator_ordered


LAB = Path(__file__).resolve().parents[1]

PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]
DIRECT_K5_PRIMES = {29, 37, 41, 53}

BASE_RESULTS = [
    "resultados/auditoria_mapa_complemento_512_final.txt",
    "resultados/red_team_normalizacao_s512_c3_gamma.txt",
    "resultados/auditoria_incidencia_k5_fator_40.txt",
]

DOC = LAB / "teorias" / "normalizacao_global_s512_c3_gamma_k5_v2.md"


def has_passed(relpath):
    raw = (LAB / relpath).read_bytes()
    for encoding in ("utf-8", "utf-16", "latin-1"):
        try:
            text = raw.decode(encoding)
            break
        except UnicodeDecodeError:
            continue
    else:
        text = raw.decode("utf-8", errors="replace")
    return "PASSOU" in text


def k5_from_s512(p, s512):
    numerator = p * (p - 1) * s512
    denominator = 122880
    if numerator % denominator != 0:
        return None
    return numerator // denominator


def doc_checks():
    text = DOC.read_text(encoding="utf-8")
    required = [
        "R3 local",
        "c_3(Gamma)=S_512/3072",
        "K_5(P_p)=p(p-1)S_512/122880",
        "Nao foi encontrado precedente direto no corpus auditado do lab.",
        "Formula original.",
    ]
    missing = [item for item in required if item not in text]
    dangerous = "Formula original" in text.replace("Formula original.", "")
    return missing, dangerous


def main():
    print("[VALIDACAO]")
    print("hipotese: a normalizacao v2 promove localmente S_512 -> c3(Gamma) -> K5 sem promover precedencia historica")
    print("arquivo_teorico: teorias/normalizacao_global_s512_c3_gamma_k5_v2.md")
    print("arquivo_teste: validacoes/auditoria_normalizacao_global_s512_k5_v2.py")
    print("entrada: resultados-base PASSOU, formula S_512, c3 direto, soma ordenada e K5 direto parcial")
    print("criterio_sucesso: todos os elos passam, fatores errados sao refutados, e a nota v2 limita originalidade")
    print("nivel_rigor: R3 local de normalizacao/composicao; precedencia historica fora do escopo")
    print()

    base_ok = []
    for relpath in BASE_RESULTS:
        ok = has_passed(relpath)
        base_ok.append(ok)
        print(f"base_result={relpath} PASSOU={ok}")

    missing_doc, dangerous_originality = doc_checks()
    print(f"doc_missing_required={missing_doc}")
    print(f"doc_dangerous_originality_claim={dangerous_originality}")
    print()

    all_ok = all(base_ok) and not missing_doc and not dangerous_originality
    refuted_div512 = 0
    refuted_factor20 = 0
    refuted_ordered_as_c3 = 0

    for p in PRIMES:
        chi = chi_table(p)
        u = u_for_prime(p)
        t5 = t5_value(p, chi)
        s512 = formula_total(p, u, t5)
        c3 = c3_gamma_direct(p)
        ordered = c3_gamma_indicator_ordered(p)

        ok_ordered = ordered == 6 * c3
        ok_s512_512 = s512 == 512 * ordered
        ok_s512_3072 = s512 == 3072 * c3
        k5 = k5_from_s512(p, s512)
        k5_c3 = k5_factor40(p, c3)
        k5_direct = count_k5_direct(p) if p in DIRECT_K5_PRIMES else None
        ok_k5 = k5 == k5_c3 and (k5_direct is None or k5 == k5_direct)

        wrong_div512 = (s512 % 512 == 0 and s512 // 512 == c3)
        wrong_factor20 = k5_factor20(p, c3)
        wrong_ordered_as_c3 = k5_factor40(p, ordered)

        if c3 > 0 and not wrong_div512:
            refuted_div512 += 1
        if c3 > 0 and wrong_factor20 != k5:
            refuted_factor20 += 1
        if c3 > 0 and wrong_ordered_as_c3 != k5:
            refuted_ordered_as_c3 += 1

        ok = ok_ordered and ok_s512_512 and ok_s512_3072 and ok_k5
        all_ok = all_ok and ok

        print(
            f"p={p:3d} u={u:5d} T5={t5:6d} S512={s512:8d} "
            f"c3={c3:5d} ordered={ordered:5d} K5={k5:8d} "
            f"direct={k5_direct if k5_direct is not None else 'NA'} ok={ok}"
        )
        print(
            f"  checks ordered=6c3:{ok_ordered} S512=512ordered:{ok_s512_512} "
            f"S512=3072c3:{ok_s512_3072} K5:{ok_k5}"
        )
        print(
            f"  wrong S512_div_512_as_c3={wrong_div512} "
            f"K5_factor20={wrong_factor20} K5_ordered_as_c3={wrong_ordered_as_c3}"
        )

    enough_red_team = refuted_div512 > 0 and refuted_factor20 > 0 and refuted_ordered_as_c3 > 0
    all_ok = all_ok and enough_red_team

    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU' if all_ok else 'FALHOU'}")
    print(f"bases_PASSOU={sum(base_ok)}/{len(base_ok)}")
    print(f"alternativa_S512_div_512_como_c3_refutada={refuted_div512}")
    print(f"alternativa_K5_fator20_refutada={refuted_factor20}")
    print(f"alternativa_soma_ordenada_como_c3_refutada={refuted_ordered_as_c3}")
    print("decisao: R3 local para normalizacao/composicao; precedencia historica permanece aberta")
    print("limite: nao prova originalidade; nao desbloqueia c_6/W_3")

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
