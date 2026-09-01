# research-meta
# id: research.evidencias.op172-poder-faixa-barata-vs-cara
# tipo_documento: evidencia.codigo
# estado_documental: ativo
# autoria: Guilherme Farias Lima
# criado_em: 2026-08-31
# atualizado_em: 2026-08-31

# OP-172. Retrospectiva sobre o acervo de tarefas de escala da familia Kummer-carries
# (T-063 p in {2,3,5}, T-065 p in {7,11,13}): confirma que o poder discriminante contra as
# quatro familias rivais (B, C, D, E) vive no extremo barato da faixa de `m`, e testa o
# segundo ramo do criterio de morte -- se a faixa barata sozinha ja exclui o que a faixa cara
# exclui. Leis fechadas, nenhuma contagem reexecutada (so os pontos publicados por T-063/T-065,
# reconstruidos pela formula fechada de A, que ambas as tarefas mediram bater exato com o
# medido). Rodar: `python research/evidencias/op172-poder-faixa-barata-vs-cara.py`.

import math


def A(p, m):
    return (p + 1) / ((p - 1) * (p**m + 1))


def fit_intercept_only(logs, m_vals, slope):
    logc = sum(y - slope * m for y, m in zip(logs, m_vals)) / len(logs)
    return logc


def linreg(xs, ys):
    n = len(xs)
    mx = sum(xs) / n
    my = sum(ys) / n
    sxy = sum((x - mx) * (y - my) for x, y in zip(xs, ys))
    sxx = sum((x - mx) ** 2 for x in xs)
    slope = sxy / sxx
    intercept = my - slope * mx
    return slope, intercept


def max_rel_dev(fit_vals, measured):
    return max(abs(f - a) / a for f, a in zip(fit_vals, measured))


def evaluate(p, m_range):
    measured = [A(p, m) for m in m_range]
    logs = [math.log(v) for v in measured]

    # B: c * p^-m  (declive fixo -log p, so intercepto livre)
    slopeB = -math.log(p)
    logcB = fit_intercept_only(logs, m_range, slopeB)
    fitB = [math.exp(logcB + slopeB * m) for m in m_range]

    # C: c * q^-m  (declive e intercepto livres)
    slopeC, interceptC = linreg(m_range, logs)
    fitC = [math.exp(interceptC + slopeC * m) for m in m_range]

    # D: c * m^-a  (regressao contra log m; so definido para m>=1)
    logm = [math.log(m) for m in m_range]
    slopeD, interceptD = linreg(logm, logs)
    fitD = [math.exp(interceptD + slopeD * lm) for lm in logm]

    # E: c * p^-2m  (declive fixo -2 log p, so intercepto livre)
    slopeE = -2 * math.log(p)
    logcE = fit_intercept_only(logs, m_range, slopeE)
    fitE = [math.exp(logcE + slopeE * m) for m in m_range]

    return {
        "B": max_rel_dev(fitB, measured),
        "C": max_rel_dev(fitC, measured),
        "D": max_rel_dev(fitD, measured),
        "E": max_rel_dev(fitE, measured),
    }


ranges = {
    2: range(1, 17),
    3: range(1, 11),
    5: range(1, 8),
    7: range(1, 9),
    11: range(1, 8),
    13: range(1, 7),
}

THRESH = 1e-3


def main():
    print("=== faixa COMPLETA (como T-063/T-065 publicaram) ===")
    full = {}
    for p, r in ranges.items():
        full[p] = evaluate(p, list(r))
        print(f"p={p:2d} faixa completa {list(r)[0]}..{list(r)[-1]}: {full[p]}")

    print("\n=== faixa BARATA apenas (primeiros 3 pontos de m) ===")
    cheap = {}
    for p, r in ranges.items():
        cheap_range = list(r)[:3]
        cheap[p] = evaluate(p, cheap_range)
        print(f"p={p:2d} faixa barata {cheap_range}: {cheap[p]}")

    print("\n=== a faixa barata exclui tao bem quanto a faixa completa? (limiar 1e-3) ===")
    for p in ranges:
        for fam in ["B", "C", "D", "E"]:
            full_dev = full[p][fam]
            cheap_dev = cheap[p][fam]
            full_excludes = full_dev > THRESH
            cheap_excludes = cheap_dev > THRESH
            flag = "OK" if (cheap_excludes or not full_excludes) else "FALHA-BRANCH2"
            print(
                f"p={p:2d} fam={fam}: full={full_dev:.3e} "
                f"({'exclui' if full_excludes else 'nao exclui'})  "
                f"cheap={cheap_dev:.3e} ({'exclui' if cheap_excludes else 'nao exclui'})  [{flag}]"
            )


if __name__ == "__main__":
    main()
