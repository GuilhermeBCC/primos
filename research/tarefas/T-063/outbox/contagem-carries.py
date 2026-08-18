#!/usr/bin/env python3
# T-063 - contagem exaustiva de carries no Triangulo de Pascal
#
# Papel: agente-cientifico. Escreve apenas nesta outbox.
#
# METODO PRIMARIO (secao 4 das instrucoes do bundle): enumeracao dos pares (n,k)
#   com n < p^m, contando os carries de k + (n-k) na base p por simulacao literal
#   da propagacao de carry, vetorizada sobre k. Nenhuma forma fechada da Rota 20
#   entra no lado medido.
#
# METODO SECUNDARIO (declarado como tal, secao 4): recorrencia sobre digitos via
#   Legendre -- carries(x,y) = (s_p(x) + s_p(y) - s_p(x+y)) / (p-1), somada em O(1)
#   por linha a partir de um prefixo de somas de digitos. NAO e enumeracao e NAO
#   substitui o primario; entra so como concordancia e como extensao de faixa.
#
# GROUND TRUTH (papel secao 3): cinco portoes conferidos no OUTPUT antes de
#   qualquer resultado valer.

import argparse
import csv
import math
import os
import platform
import sys
import time
from fractions import Fraction

import numpy as np

PRIMES = (2, 3, 5)


# ----------------------------------------------------------------------------
# METODO PRIMARIO: enumeracao dos pares (n,k) + simulacao de carry
# ----------------------------------------------------------------------------

def carries_scalar(x, y, p):
    """Referencia escalar: simula a adicao x+y na base p e conta os carries."""
    carries = 0
    carry = 0
    while x > 0 or y > 0 or carry > 0:
        val = (x % p) + (y % p) + carry
        if val >= p:
            carries += 1
            carry = 1
        else:
            carry = 0
        x //= p
        y //= p
    return carries


def row_sum_scalar(n, p):
    """Soma de carries da linha n, par a par, sem numpy."""
    return sum(carries_scalar(k, n - k, p) for k in range(n + 1))


def row_sums_enumerated(n_max, p, batch_target=4_000_000):
    """row_sums[n] = soma dos carries de k+(n-k) sobre k=0..n, para n < n_max.

    Enumera TODOS os pares (n,k). A vetorizacao e sobre k dentro de lotes de
    linhas; nenhum par e pulado, nenhuma recorrencia substitui a enumeracao.
    """
    row_sums = np.zeros(n_max, dtype=np.int64)
    pairs_done = 0
    n0 = 0
    t0 = time.perf_counter()
    while n0 < n_max:
        # maior lote de linhas cujo total de pares ainda cabe em batch_target
        n1 = n0 + 1
        acc = n0 + 1
        while n1 < n_max and acc + (n1 + 1) <= batch_target:
            acc += n1 + 1
            n1 += 1

        ns = np.arange(n0, n1, dtype=np.int64)
        sizes = ns + 1
        offs = np.zeros(len(ns) + 1, dtype=np.int64)
        np.cumsum(sizes, out=offs[1:])
        total = int(offs[-1])

        idx = np.arange(total, dtype=np.int64)
        base = np.repeat(offs[:-1], sizes)
        k_all = idx - base
        x = k_all.astype(np.int32)                       # k
        y = (np.repeat(ns, sizes) - k_all).astype(np.int32)  # n - k
        del idx, base, k_all

        carry = np.zeros(total, dtype=np.int32)
        cnt = np.zeros(total, dtype=np.int8)
        rx = np.empty(total, dtype=np.int32)
        ry = np.empty(total, dtype=np.int32)
        ge = np.empty(total, dtype=bool)
        digits = max(1, int(math.floor(math.log(max(n1 - 1, 1), p) + 1e-9)) + 1)
        for _ in range(digits):
            np.mod(x, p, out=rx)
            np.mod(y, p, out=ry)
            rx += ry
            rx += carry
            np.greater_equal(rx, p, out=ge)
            cnt += ge
            np.copyto(carry, ge, casting="unsafe")
            np.floor_divide(x, p, out=x)
            np.floor_divide(y, p, out=y)
        del rx, ry, ge

        row_sums[n0:n1] = np.add.reduceat(cnt, offs[:-1], dtype=np.int64)
        pairs_done += total
        del x, y, carry, cnt, ns, sizes, offs
        n0 = n1
    return row_sums, pairs_done, time.perf_counter() - t0


# ----------------------------------------------------------------------------
# METODO SECUNDARIO: recorrencia sobre digitos (Legendre). NAO e enumeracao.
# ----------------------------------------------------------------------------

def digit_sums(n_max, p):
    """s_p(i) para i < n_max, por recorrencia s[i] = s[i//p] + i%p."""
    s = np.zeros(n_max, dtype=np.int64)
    i = np.arange(n_max, dtype=np.int64)
    if n_max > 1:
        s[1:] = 0
        # preenche em blocos crescentes: s[i] so depende de s[i//p] < i
        start = 1
        while start < n_max:
            end = min(start * p, n_max) if start > 0 else min(p, n_max)
            idx = i[start:end]
            s[start:end] = s[idx // p] + (idx % p)
            if end == n_max:
                break
            start = end
    return s


def row_sums_legendre(n_max, p):
    """row_sums[n] = (2*sum_{k<=n} s_p(k) - (n+1)*s_p(n)) / (p-1).

    Vem de carries(k, n-k) = (s_p(k) + s_p(n-k) - s_p(n))/(p-1) somado em k, e de
    sum_{k<=n} s_p(k) = sum_{k<=n} s_p(n-k). Substitui a enumeracao por
    recorrencia: por isso e SECUNDARIO (instrucoes do bundle, secao 4).
    """
    t0 = time.perf_counter()
    s = digit_sums(n_max, p)
    prefix = np.cumsum(s, dtype=np.int64)
    n = np.arange(n_max, dtype=np.int64)
    num = 2 * prefix - (n + 1) * s
    if np.any(num % (p - 1) != 0):
        raise ValueError("divisao nao exata na identidade de Legendre")
    return num // (p - 1), time.perf_counter() - t0


# ----------------------------------------------------------------------------
# GROUND TRUTH -- roda antes de qualquer resultado valer (papel secao 3)
# ----------------------------------------------------------------------------

# kummer_cumulative_valuation.csv, congelado no bundle
# (sha256 256c17cac9be1bc59b910b6c4f976382e19e63d809537daafeee458b2dc0c3a8)
CSV_16_FROZEN = [
    (2, 0, 1, 0), (2, 1, 2, 0), (2, 2, 4, 1), (2, 3, 8, 12), (2, 4, 16, 92),
    (2, 5, 32, 576), (2, 6, 64, 3216), (2, 7, 128, 16704), (2, 8, 256, 82624),
    (2, 9, 512, 394752),
    (3, 0, 1, 0), (3, 1, 3, 0), (3, 2, 9, 9), (3, 3, 27, 216), (3, 4, 81, 3402),
    (3, 5, 243, 44712), (3, 6, 729, 532899),
    (5, 0, 1, 0), (5, 1, 5, 0), (5, 2, 25, 100), (5, 3, 125, 6000),
    (5, 4, 625, 245000), (5, 5, 3125, 8550000),
]

# Rota 21 linhas 69 a 73, os quatro mu publicados
ROTA21_PUBLICADOS = [
    (2, 3, Fraction(1, 3)),
    (2, 4, Fraction(23, 34)),
    (3, 3, Fraction(4, 7)),
    (3, 4, Fraction(42, 41)),
]


def gate_kummer_vs_binomial(out, n_top=60):
    """PORTAO 1, o mais forte: valida a contagem de carries contra o expoente
    p-adico de C(n,k) de fato fatorado. E o Teorema de Kummer (1852) usado como
    tabela conhecida; nao depende de Rota nenhuma nem de CSV nenhum."""
    bad = 0
    tested = 0
    for p in PRIMES:
        for n in range(0, n_top + 1):
            for k in range(0, n + 1):
                c = math.comb(n, k)
                v = 0
                while c % p == 0:
                    c //= p
                    v += 1
                if v != carries_scalar(k, n - k, p):
                    bad += 1
                tested += 1
    out("[PORTAO 1] carries contra fatoracao de C(n,k), p em %s, n<=%d: "
        "%d coeficientes, %d divergencias" % (list(PRIMES), n_top, tested, bad))
    return bad == 0


def gate_vetorizado_vs_escalar(out, n_check=400):
    """PORTAO 2: o lado vetorizado reproduz o lado escalar par a par."""
    bad = 0
    for p in PRIMES:
        rows, _, _ = row_sums_enumerated(n_check, p, batch_target=200_000)
        for n in range(n_check):
            if int(rows[n]) != row_sum_scalar(n, p):
                bad += 1
    out("[PORTAO 2] enumeracao vetorizada contra escalar, p em %s, n<%d: "
        "%d linhas, %d divergencias" % (list(PRIMES), n_check,
                                        n_check * len(PRIMES), bad))
    return bad == 0


def gate_legendre_vs_enumeracao(out, n_check=2000):
    """PORTAO 3: o metodo secundario concorda com o primario na faixa comum."""
    bad = 0
    for p in PRIMES:
        a, _, _ = row_sums_enumerated(n_check, p, batch_target=1_000_000)
        b, _ = row_sums_legendre(n_check, p)
        bad += int(np.count_nonzero(a != b))
    out("[PORTAO 3] Legendre (secundario) contra enumeracao (primario), "
        "p em %s, n<%d: %d divergencias" % (list(PRIMES), n_check, bad))
    return bad == 0


def gate_csv_congelado(out, cum):
    """PORTAO 4, proveniencia: coluna Observed_Cumulative do CSV congelado do
    script 16. Corroboracao independente, NAO substituto (instrucoes 3.2)."""
    bad, comparados, fora = 0, 0, 0
    for p, m, limit, obs in CSV_16_FROZEN:
        if p not in cum or limit >= len(cum[p]):
            fora += 1
            continue
        mine = int(cum[p][limit])
        comparados += 1
        if mine != obs:
            bad += 1
            out("    DIVERGE p=%d m=%d: meu=%d csv16=%d" % (p, m, mine, obs))
    out("[PORTAO 4] CSV congelado do script 16 (Observed_Cumulative): %d linhas "
        "comparadas, %d divergencias, %d fora da faixa medida"
        % (comparados, bad, fora))
    return bad == 0


def gate_rota21_publicados(out, cum):
    """PORTAO 5: os quatro mu publicados na Rota 21 linhas 69 a 73."""
    bad, comparados = 0, 0
    for p, m, esperado in ROTA21_PUBLICADOS:
        limit = p ** m
        if p not in cum or limit >= len(cum[p]):
            continue
        T = int(cum[p][limit])
        mu = Fraction(2 * T, limit * (limit + 1))
        comparados += 1
        if mu != esperado:
            bad += 1
            out("    DIVERGE p=%d m=%d: meu=%s rota21=%s" % (p, m, mu, esperado))
    out("[PORTAO 5] mu publicados na Rota 21 linhas 69-73: %d valores "
        "comparados, %d divergencias" % (comparados, bad))
    return bad == 0


# ----------------------------------------------------------------------------
# lei de erro e modelos nulos
# ----------------------------------------------------------------------------

def termo_linear(p, m):
    return Fraction(m, 2) - Fraction(1, 2) - Fraction(1, p - 1)


def epsilon_rota21(p, m):
    return Fraction(p + 1, (p - 1) * (p ** m + 1))


def modelos_nulos(p, ms, err):
    """Familias de decaimento alternativas avaliadas nos MESMOS pontos medidos.

    Cada familia recebe o melhor ajuste que ela consegue (log-linear por minimos
    quadrados). Reporta o maior desvio relativo contra o erro medido.
    """
    msf = np.array(ms, dtype=float)
    e = np.array([float(x) for x in err], dtype=float)
    loge = np.log(e)
    saida = {}

    # A: a lei declarada na Rota 21 linha 28. ZERO parametros livres.
    a = np.array([float(epsilon_rota21(p, int(m))) for m in ms])
    saida["A lei declarada (p+1)/((p-1)(p^m+1))"] = {
        "params": "nenhum (0 livres)",
        "desvio_rel_max": float(np.max(np.abs(a - e) / e)),
    }

    # B: c * p^-m, 1 parametro livre, base do decaimento fixada em p
    c_b = float(np.exp(np.mean(loge + msf * np.log(p))))
    b = c_b * p ** (-msf)
    saida["B  c*p^-m"] = {
        "params": "c=%.10g" % c_b,
        "desvio_rel_max": float(np.max(np.abs(b - e) / e)),
    }

    # C: c * q^-m, 2 parametros livres, a base do decaimento e ajustada
    A = np.vstack([np.ones_like(msf), -msf]).T
    coef = np.linalg.lstsq(A, loge, rcond=None)[0]
    c_c, lq = float(np.exp(coef[0])), float(coef[1])
    q_hat = float(np.exp(lq))
    c = c_c * np.exp(-lq * msf)
    saida["C  c*q^-m (q ajustado)"] = {
        "params": "c=%.8g q=%.8g (p=%d, |q-p|/p=%.3e)"
                  % (c_c, q_hat, p, abs(q_hat - p) / p),
        "desvio_rel_max": float(np.max(np.abs(c - e) / e)),
    }

    # D: c * m^-a, lei de potencia, 2 parametros livres
    A2 = np.vstack([np.ones_like(msf), -np.log(msf)]).T
    coef2 = np.linalg.lstsq(A2, loge, rcond=None)[0]
    c_d, a_d = float(np.exp(coef2[0])), float(coef2[1])
    d = c_d * msf ** (-a_d)
    saida["D  c*m^-a"] = {
        "params": "c=%.8g a=%.8g" % (c_d, a_d),
        "desvio_rel_max": float(np.max(np.abs(d - e) / e)),
    }

    # E: c * p^-2m, decaimento mais rapido, 1 parametro livre
    c_e = float(np.exp(np.mean(loge + 2 * msf * np.log(p))))
    ee = c_e * p ** (-2 * msf)
    saida["E  c*p^-2m"] = {
        "params": "c=%.10g" % c_e,
        "desvio_rel_max": float(np.max(np.abs(ee - e) / e)),
    }
    return saida


def poder_da_faixa(p, ms):
    """OP-118: nulo entra como controle sem que ninguem meca o poder dele.

    Poder aqui = separacao relativa, em cada m, entre a lei declarada A e a rival
    mais proxima B = ((p+1)/(p-1)) * p^-m, que e o limite assintotico de A. Se a
    separacao cair ate o ruido de float, aquele ponto nao tem poder de distinguir.
    """
    linhas = []
    c_b = Fraction(p + 1, p - 1)
    for m in ms:
        a = epsilon_rota21(p, m)
        b = c_b / Fraction(p ** m)
        linhas.append((m, float(a), float(b), float(abs((a - b) / a))))
    return linhas


# ----------------------------------------------------------------------------

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--max-m", default="2:13,3:8,5:6",
                    help="teto de m por primo no metodo PRIMARIO (enumeracao)")
    ap.add_argument("--max-m-legendre", default="2:22,3:14,5:10",
                    help="teto de m por primo no metodo SECUNDARIO (Legendre)")
    ap.add_argument("--out", default=None, help="caminho do CSV de saida")
    ap.add_argument("--log", default=None, help="caminho do log de saida")
    ap.add_argument("--skip-gates", action="store_true",
                    help="APENAS para orcamento de tempo; invalida os resultados")
    args = ap.parse_args()

    def parse(spec):
        d = {}
        for part in spec.split(","):
            if not part.strip():
                continue
            k, v = part.split(":")
            d[int(k)] = int(v)
        return d

    max_m = parse(args.max_m)
    max_m_leg = parse(args.max_m_legendre)
    here = os.path.dirname(os.path.abspath(__file__))
    out_csv = args.out or os.path.join(here, "contagem-carries.csv")

    linhas_saida = []

    def out(msg=""):
        print(msg, flush=True)
        linhas_saida.append(str(msg))

    out("=== T-063: CONTAGEM EXAUSTIVA DE CARRIES vs LEI DE ERRO DA ROTA 21 ===")
    out("python %s | numpy %s | %s | %s %s"
        % (platform.python_version(), np.__version__, platform.processor(),
           platform.system(), platform.release()))
    out("cpu_count=%s | threads: default do numpy, nenhuma flag setada"
        % os.cpu_count())
    out("max_m PRIMARIO   (enumeracao): %s" % max_m)
    out("max_m SECUNDARIO (Legendre) : %s" % max_m_leg)
    out()

    out("--- GROUND TRUTH (papel secao 3: nenhum resultado vale se algum falhar) ---")
    ok = True
    if args.skip_gates:
        out("[AVISO] portoes pulados por --skip-gates: NENHUM RESULTADO DESTE RUN VALE")
        ok = False
    else:
        ok = gate_kummer_vs_binomial(out) and ok
        ok = gate_vetorizado_vs_escalar(out) and ok
        ok = gate_legendre_vs_enumeracao(out) and ok
    out()

    out("--- METODO PRIMARIO: enumeracao dos pares (n,k) ---")
    cum, tempos, pares = {}, {}, {}
    for p in PRIMES:
        M = max_m.get(p)
        if M is None:
            continue
        n_max = p ** M
        rows, npairs, dt = row_sums_enumerated(n_max, p)
        c = np.zeros(n_max + 1, dtype=np.int64)
        np.cumsum(rows, out=c[1:])
        cum[p], tempos[p], pares[p] = c, dt, npairs
        out("p=%d: enumerados %s pares (n,k) com n<%s (m<=%d) em %.1f s"
            % (p, format(npairs, ","), format(n_max, ","), M, dt))
    out()

    out("--- GROUND TRUTH de proveniencia (depois da contagem) ---")
    ok = gate_csv_congelado(out, cum) and ok
    ok = gate_rota21_publicados(out, cum) and ok
    out()
    out("PORTOES: %s" % ("TODOS PASSARAM" if ok
                         else "ALGUM FALHOU -- resultados invalidos"))
    out()

    out("--- METODO SECUNDARIO: recorrencia de digitos (Legendre), NAO e enumeracao ---")
    cum_leg = {}
    for p in PRIMES:
        M = max_m_leg.get(p)
        if M is None:
            continue
        n_max = p ** M
        rows, dt = row_sums_legendre(n_max, p)
        c = np.zeros(n_max + 1, dtype=np.int64)
        np.cumsum(rows, out=c[1:])
        cum_leg[p] = c
        out("p=%d: linhas n<%s (m<=%d) por recorrencia em %.1f s"
            % (p, format(n_max, ","), M, dt))
    out()

    registros = []
    erros_por_primo = {}
    out("--- DECISAO POR PAR (p,m): erro observado contra a lei da Rota 21 linha 28 ---")
    for p in PRIMES:
        erros_por_primo[p] = []
        for metodo, fonte, teto in (("enumeracao", cum, max_m.get(p)),
                                    ("legendre_secundario", cum_leg,
                                     max_m_leg.get(p))):
            if teto is None or p not in fonte:
                continue
            for m in range(1, teto + 1):
                limit = p ** m
                T = int(fonte[p][limit])
                npares = limit * (limit + 1) // 2
                mu = Fraction(2 * T, limit * (limit + 1))
                lin = termo_linear(p, m)
                erro = mu - lin
                eps = epsilon_rota21(p, m)
                dif = erro - eps
                if metodo == "enumeracao":
                    erros_por_primo[p].append((m, erro))
                registros.append({
                    "metodo": metodo,
                    "Prime": p,
                    "Power_m": m,
                    "Limit_pm": limit,
                    "N_pares": npares,
                    "T_contado": T,
                    "mu_contada": str(mu),
                    "mu_contada_float": "%.17g" % float(mu),
                    "termo_linear": str(lin),
                    "termo_linear_float": "%.17g" % float(lin),
                    "erro_observado": str(erro),
                    "erro_observado_float": "%.17g" % float(erro),
                    "epsilon_rota21": str(eps),
                    "epsilon_rota21_float": "%.17g" % float(eps),
                    "diferenca_exata": str(dif),
                    "diferenca_float": "%.17g" % (float(erro) - float(eps)),
                    "identidade_exata": "SIM" if dif == 0 else "NAO",
                })
        prim = [r for r in registros
                if r["Prime"] == p and r["metodo"] == "enumeracao"]
        seg = [r for r in registros
               if r["Prime"] == p and r["metodo"] == "legendre_secundario"]
        nz_p = sum(1 for r in prim if r["identidade_exata"] == "NAO")
        nz_s = sum(1 for r in seg if r["identidade_exata"] == "NAO")
        out("p=%d: enumeracao m=1..%s -> %d pontos, %d com diferenca exata != 0"
            % (p, max_m.get(p), len(prim), nz_p))
        out("p=%d: legendre    m=1..%s -> %d pontos, %d com diferenca exata != 0"
            % (p, max_m_leg.get(p), len(seg), nz_s))
        maxfl = max((abs(float(r["diferenca_float"])) for r in prim), default=0.0)
        maxerr = max((abs(float(r["erro_observado_float"])) for r in prim),
                     default=0.0)
        out("p=%d: maior |diferenca| em float na faixa enumerada: %.3e "
            "(tolerancia declarada 4*eps_maquina*max|erro| = %.3e)"
            % (p, maxfl, 4 * sys.float_info.epsilon * maxerr))
    out()

    out("--- CONCORDANCIA primario x secundario, na faixa comum ---")
    for p in PRIMES:
        M = min(max_m.get(p, 0), max_m_leg.get(p, 0))
        bad = sum(1 for m in range(1, M + 1)
                  if int(cum[p][p ** m]) != int(cum_leg[p][p ** m]))
        out("p=%d: m=1..%d -> %d divergencias em T_p(p^m)" % (p, M, bad))
    out()

    out("--- MODELO NULO: familias de decaimento alternativas nos MESMOS pontos ---")
    out("    (secao 5 do bundle. Cada familia recebe o melhor ajuste que consegue.)")
    for p in PRIMES:
        pontos = erros_por_primo[p]
        ms = [m for m, _ in pontos]
        err = [e for _, e in pontos]
        out("  p=%d, faixa enumerada m=%d..%d (%d pontos):"
            % (p, ms[0], ms[-1], len(ms)))
        for nome, info in modelos_nulos(p, ms, err).items():
            veredito = ("NAO EXCLUIDA" if info["desvio_rel_max"] < 1e-12
                        else "EXCLUIDA (desvio rel. max %.3e)"
                             % info["desvio_rel_max"])
            out("    %-40s %-46s -> %s" % (nome, info["params"], veredito))
    out()

    out("--- PODER DA FAIXA (OP-118): a lei A contra a rival B mais proxima ---")
    out("    B = ((p+1)/(p-1)) * p^-m e o limite assintotico exato de A. A")
    out("    separacao relativa |A-B|/A e o quanto o ponto pode distinguir as duas.")
    for p in PRIMES:
        ms = [m for m, _ in erros_por_primo[p]]
        linhas = poder_da_faixa(p, ms)
        prim, ult = linhas[0], linhas[-1]
        out("  p=%d: m=%d -> separacao %.3e | m=%d -> separacao %.3e"
            % (p, prim[0], prim[3], ult[0], ult[3]))
        out("        (separacao no topo da faixa = %.3e; ruido de float relativo "
            "~ %.1e)" % (ult[3], sys.float_info.epsilon))
    out()

    campos = ["metodo", "Prime", "Power_m", "Limit_pm", "N_pares", "T_contado",
              "mu_contada", "mu_contada_float", "termo_linear",
              "termo_linear_float", "erro_observado", "erro_observado_float",
              "epsilon_rota21", "epsilon_rota21_float", "diferenca_exata",
              "diferenca_float", "identidade_exata"]
    with open(out_csv, "w", newline="", encoding="utf-8") as fh:
        w = csv.DictWriter(fh, fieldnames=campos)
        w.writeheader()
        for r in registros:
            w.writerow(r)
    out("CSV escrito em %s (%d linhas)" % (out_csv, len(registros)))
    out("tempo total de enumeracao: %.1f s | pares enumerados: %s"
        % (sum(tempos.values()), format(sum(pares.values()), ",")))

    if args.log:
        with open(args.log, "w", encoding="utf-8") as fh:
            fh.write("\n".join(linhas_saida) + "\n")

    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
