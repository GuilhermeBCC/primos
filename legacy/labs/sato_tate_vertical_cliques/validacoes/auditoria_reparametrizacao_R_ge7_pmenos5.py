import csv
from fractions import Fraction
from pathlib import Path


BASE = Path(__file__).resolve().parents[1]
INPUT = BASE / "resultados" / "fatores_finos_R_ge7.csv"
OUT_TXT = BASE / "resultados" / "auditoria_reparametrizacao_R_ge7_pmenos5.txt"
OUT_CSV = BASE / "resultados" / "reparametrizacao_R_ge7_pmenos5.csv"


def gcd_many(values):
    import math

    g = 0
    for value in values:
        g = math.gcd(g, abs(value))
    return g


def solve_exact(matrix, vector):
    n = len(matrix)
    if n == 0 or len(matrix[0]) != n:
        return None
    aug = [[Fraction(x) for x in row] + [Fraction(vector[i])] for i, row in enumerate(matrix)]
    for col in range(n):
        pivot = None
        for r in range(col, n):
            if aug[r][col] != 0:
                pivot = r
                break
        if pivot is None:
            return None
        if pivot != col:
            aug[col], aug[pivot] = aug[pivot], aug[col]
        pv = aug[col][col]
        aug[col] = [x / pv for x in aug[col]]
        for r in range(n):
            if r == col:
                continue
            factor = aug[r][col]
            if factor:
                aug[r] = [aug[r][c] - factor * aug[col][c] for c in range(n + 1)]
    return [aug[i][-1] for i in range(n)]


def eval_basis(name, p, u):
    values = {
        "1": 1,
        "p": p,
        "u": u,
        "p2": p * p,
        "pu": p * u,
        "u2": u * u,
        "p3": p * p * p,
        "p2u": p * p * u,
        "pu2": p * u * u,
        "u3": u * u * u,
    }
    return values[name]


def fit_and_check(rows, basis):
    matrix = [[eval_basis(b, r["p"], r["u"]) for b in basis] for r in rows]
    vector = [r["E7"] for r in rows]
    if len(rows) != len(basis):
        return None
    coeffs = solve_exact(matrix, vector)
    if coeffs is None:
        return None
    predictions = []
    for r in rows:
        pred = sum(coeffs[i] * eval_basis(basis[i], r["p"], r["u"]) for i in range(len(basis)))
        predictions.append(pred)
    return coeffs, predictions


def loo_score(rows, basis):
    if len(basis) != len(rows) - 1:
        return None
    failures = []
    for i, held in enumerate(rows):
        train = rows[:i] + rows[i + 1 :]
        fitted = fit_and_check(train, basis)
        if fitted is None:
            failures.append((held["p"], "singular", None, held["E7"]))
            continue
        coeffs, _ = fitted
        pred = sum(coeffs[j] * eval_basis(basis[j], held["p"], held["u"]) for j in range(len(basis)))
        if pred != held["E7"]:
            failures.append((held["p"], "diff", pred, held["E7"]))
    return failures


def fmt_frac(x):
    if x.denominator == 1:
        return str(x.numerator)
    return f"{x.numerator}/{x.denominator}"


def main():
    rows = []
    with INPUT.open(newline="", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            p = int(row["p"])
            u = int(row["u"])
            r = int(row["R_ge7"])
            assert r % (p - 5) == 0
            e7_num = r // (p - 5)
            assert e7_num % 8 == 0
            rows.append({
                "p": p,
                "u": u,
                "R_ge7": r,
                "R_over_p_minus_5": e7_num,
                "E7": e7_num // 8,
                "div_p_minus_5_squared": r % ((p - 5) * (p - 5)) == 0,
            })

    bases = [
        ("constante", ["1"]),
        ("linear_p_u", ["1", "p", "u"]),
        ("quadratica_sem_u2", ["1", "p", "u", "p2", "pu"]),
        ("quadratica_total", ["1", "p", "u", "p2", "pu", "u2"]),
    ]

    basis_reports = []
    for label, basis in bases:
        full = fit_and_check(rows, basis) if len(basis) == len(rows) else None
        loo = loo_score(rows, basis)
        basis_reports.append((label, basis, full, loo))

    with OUT_CSV.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(
            f,
            fieldnames=[
                "p",
                "u",
                "R_ge7",
                "R_over_p_minus_5",
                "E7",
                "div_p_minus_5_squared",
            ],
        )
        writer.writeheader()
        writer.writerows(rows)

    lines = [
        "[VALIDACAO]",
        "hipotese: R_ge7/(8(p-5)) deve revelar se p-5 e borda simples ou apenas fator parcial",
        "arquivo_teorico: teorias/reparametrizacao_R_ge7_pmenos5_v1.md",
        "arquivo_teste: validacoes/auditoria_reparametrizacao_R_ge7_pmenos5.py",
        "entrada: resultados/fatores_finos_R_ge7.csv",
        "criterio_sucesso: testar p-5, (p-5)^2, gcd residual e LOO em bases pequenas",
        "nivel_rigor: R2 computacional local; amostra curta",
        "",
        f"linhas={len(rows)}",
        f"gcd_R_over_p_minus_5={gcd_many([r['R_over_p_minus_5'] for r in rows])}",
        f"gcd_E7={gcd_many([r['E7'] for r in rows])}",
        f"p_minus_5_squared_all={all(r['div_p_minus_5_squared'] for r in rows)}",
        f"p_minus_5_squared_flags={[r['div_p_minus_5_squared'] for r in rows]}",
        "",
        "[TABELA]",
    ]
    for r in rows:
        lines.append(
            f"p={r['p']:3d} u={r['u']:5d} R={r['R_ge7']:10d} "
            f"R/(p-5)={r['R_over_p_minus_5']:8d} E7={r['E7']:7d} "
            f"div_(p-5)^2={r['div_p_minus_5_squared']}"
        )

    lines.extend(["", "[AJUSTES_EXATOS]"])
    robust_formula = False
    for label, basis, full, loo in basis_reports:
        lines.append(f"base={label} termos={basis}")
        if full is None:
            lines.append("  full_fit=nao_aplicavel_ou_singular")
        else:
            coeffs, predictions = full
            ok = all(predictions[i] == rows[i]["E7"] for i in range(len(rows)))
            lines.append(f"  full_fit_ok={ok}")
            lines.append("  coeffs=" + ", ".join(f"{basis[i]}:{fmt_frac(coeffs[i])}" for i in range(len(basis))))
        if loo is None:
            lines.append("  loo=nao_aplicavel_por_dimensao")
        else:
            lines.append(f"  loo_failures={len(loo)}")
            for failure in loo[:6]:
                lines.append(f"    holdout_p={failure[0]} motivo={failure[1]} pred={failure[2]} esperado={failure[3]}")
            if len(loo) == 0:
                robust_formula = True

    status = "PASSOU" if not robust_formula else "REVIEW"
    conclusion = (
        "borda_parcial: p-5 divide R_ge7 e normaliza para E7 inteiro, mas nenhuma base pequena com LOO passou"
        if not robust_formula
        else "possivel_formula: alguma base pequena passou em LOO; exige red team antes de promover"
    )
    lines.extend([
        "",
        "[RED_TEAM]",
        "risco_amostra_curta=alto",
        "quadratica_total_com_6_coeficientes=interpolacao_nao_promovida",
        "xk_w3_validado=False",
        "",
        "[RESUMO]",
        f"status_global={status}",
        f"resultado_obtido: {conclusion}",
        "limite_da_validacao: seis primos; nao prova borda assintotica e nao fecha grau 7",
        "proximo_passo: classificar grau 7 por orbitas ou ampliar amostra se a classificacao exigir holdout",
    ])

    OUT_TXT.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("\n".join(lines))


if __name__ == "__main__":
    main()
