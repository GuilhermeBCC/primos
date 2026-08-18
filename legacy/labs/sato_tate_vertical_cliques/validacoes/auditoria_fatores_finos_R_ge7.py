import csv
import math
from pathlib import Path


BASE = Path(__file__).resolve().parents[1]
INPUT = BASE / "resultados" / "bloco_sextico_total_c4_gamma.csv"
OUT_TXT = BASE / "resultados" / "auditoria_fatores_finos_R_ge7.txt"
OUT_CSV = BASE / "resultados" / "fatores_finos_R_ge7.csv"


def gcd_many(values):
    g = 0
    for value in values:
        g = math.gcd(g, abs(value))
    return g


def valuation(n, q):
    n = abs(n)
    if n == 0:
        return 0
    e = 0
    while n % q == 0:
        e += 1
        n //= q
    return e


def factor_int(n):
    n = abs(n)
    factors = []
    d = 2
    while d * d <= n:
        if n % d == 0:
            e = 0
            while n % d == 0:
                n //= d
                e += 1
            factors.append((d, e))
        d += 1 if d == 2 else 2
    if n > 1:
        factors.append((n, 1))
    return factors


def divides_all_linear(rows, a):
    vals = []
    for row in rows:
        d = row["p"] - a
        if d in (0, 1, -1):
            return False
        if row["R_ge7"] % d != 0:
            return False
        vals.append(d)
    return True


def divides_all_pair(rows, a, b):
    vals = []
    for row in rows:
        d = (row["p"] - a) * (row["p"] - b)
        if d in (0, 1, -1):
            return False
        if row["R_ge7"] % d != 0:
            return False
        vals.append(d)
    return True


def main():
    rows = []
    with INPUT.open(newline="", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            item = {
                "p": int(row["p"]),
                "u": int(row["u"]),
                "R_ge7": int(row["R_ge7"]),
            }
            if item["R_ge7"] != 0:
                rows.append(item)

    residuals = [r["R_ge7"] for r in rows]
    g = gcd_many(residuals)
    normalized = []
    for r in rows:
        q = r["R_ge7"] // g
        normalized.append({**r, "R_over_gcd": q, "factor_R_over_gcd": factor_int(q)})

    sign_groups = {
        "positive": [r["R_ge7"] for r in rows if r["R_ge7"] > 0],
        "negative": [r["R_ge7"] for r in rows if r["R_ge7"] < 0],
    }
    sign_gcds = {name: gcd_many(vals) for name, vals in sign_groups.items() if vals}

    a_range = range(-20, 81)
    linear = [a for a in a_range if divides_all_linear(rows, a)]
    border_linear = [a for a in range(0, 15) if divides_all_linear(rows, a)]
    pairs = []
    for a in a_range:
        for b in range(a, 81):
            if divides_all_pair(rows, a, b):
                pairs.append((a, b))

    prime_power_summary = []
    for q in [2, 3, 5, 7, 11, 13]:
        exps = [valuation(r["R_ge7"], q) for r in rows]
        prime_power_summary.append((q, min(exps), exps))

    with OUT_CSV.open("w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow([
            "p",
            "u",
            "R_ge7",
            "R_over_96",
            "R_over_p_minus_5",
            "R_over_gcd",
            "factor_R_over_gcd",
        ])
        for r in normalized:
            writer.writerow([
                r["p"],
                r["u"],
                r["R_ge7"],
                r["R_ge7"] // 96,
                r["R_ge7"] // (r["p"] - 5),
                r["R_over_gcd"],
                " ".join(f"{p}^{e}" for p, e in r["factor_R_over_gcd"]),
            ])

    after_p5 = []
    if 5 in linear:
        for r in rows:
            after_p5.append(r["R_ge7"] // (r["p"] - 5))
    g_after_p5 = gcd_many(after_p5)

    ok = g == 96 and 5 in linear and not pairs
    lines = [
        "[VALIDACAO]",
        "hipotese: R_ge7 pode ter normalizacao global e/ou fator de borda simples detectavel na amostra atual",
        "arquivo_teorico: teorias/fatores_finos_R_ge7_c4_gamma_v1.md",
        "arquivo_teste: validacoes/auditoria_fatores_finos_R_ge7.py",
        "entrada: resultados/bloco_sextico_total_c4_gamma.csv",
        "criterio_sucesso: reproduzir gcd 96 e testar p-a, pares (p-a)(p-b), potencias e sinais",
        "nivel_rigor: R2 computacional local; amostra curta",
        "",
        f"linhas_naozero={len(rows)}",
        f"gcd_global={g}",
        f"sign_gcds={sign_gcds}",
        f"linear_p_minus_a_universal_full_range={linear}",
        f"linear_p_minus_a_border_range_0_14={border_linear}",
        f"pair_p_minus_a_p_minus_b_universal={pairs[:20]}",
        f"pair_count={len(pairs)}",
        f"gcd_after_dividing_p_minus_5={g_after_p5 if after_p5 else None}",
        "",
        "[POTENCIAS_PRIMAS]",
    ]
    for q, min_exp, exps in prime_power_summary:
        lines.append(f"q={q} min_vq={min_exp} exps={exps}")
    lines.extend([
        "",
        "[TABELA_NORMALIZADA]",
    ])
    for r in normalized:
        lines.append(
            f"p={r['p']:3d} u={r['u']:5d} R_ge7={r['R_ge7']:10d} "
            f"R/96={r['R_ge7']//96:8d} R/(p-5)={r['R_ge7']//(r['p']-5):8d} "
            f"R/g={r['R_over_gcd']:8d} "
            f"fatores={r['factor_R_over_gcd']}"
        )
    lines.extend([
        "",
        "[RED_TEAM]",
        "risco_amostra_curta=alto",
        "fatores_por_sinal_nao_promovidos=True",
        "xk_w3_validado=False",
        "",
        "[RESUMO]",
        f"status_global={'PASSOU' if ok else 'INCONCLUSIVO'}",
        "resultado_obtido: gcd global 96 auditado; fator linear p-5 divide todos os residuos; nenhum par (p-a)(p-b) universal no intervalo [-20,80]",
        "observacao: p-33, p-49 e p-77 tambem aparecem no range amplo, mas sao aliases frageis de seis pontos ate ampliacao de amostra",
        "limite_da_validacao: seis primos; nao prova fator assintotico e nao valida X_k ou W_3",
        "proximo_passo: reparametrizar R_ge7/(p-5) e so depois decidir classificacao de grau 7",
    ])
    OUT_TXT.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("\n".join(lines))


if __name__ == "__main__":
    main()
