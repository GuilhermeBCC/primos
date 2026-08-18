#!/usr/bin/env python3
"""
T-065 — a lei de escala da Rota 21 fora de p em {2,3,5}.

Mede, por CONTAGEM DE CARRIES e em racionais exatos, a diferenca

    mu_p(p^m) - (m/2 - 1/2 - 1/(p-1)) - (p+1)/((p-1)(p^m+1))

para p em {7, 11, 13}, e roda o gate de base composta da instrucao secao 7.1.

Lado medido: NAO importa e NAO reimplementa a forma fechada da Rota 20.
As rotinas do lado medido sao carries_escalar, T_enumerado (primario) e
T_por_recorrencia_digital (secundario). A forma fechada da Rota 20 aparece
apenas em T_forma_fechada_rota20, usada exclusivamente no gate de base
composta da secao 7.1 da instrucao, que pede explicitamente essa avaliacao
literal em base b; ela nunca entra no lado medido de mu.

Saidas:
    outbox/contagem-carries.csv
    outbox/gate-base-composta.csv
Portoes de ground truth: no stdout, antes de qualquer resultado.

Uso:
    python contagem-carries.py            # portoes + medicao + gate
    python contagem-carries.py --bench    # so o benchmark de taxa
"""

from __future__ import annotations

import csv
import os
import platform
import sys
import time
from fractions import Fraction as F
from math import comb

import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__))
CSV_MEDICAO = os.path.join(AQUI, "contagem-carries.csv")
CSV_GATE = os.path.join(AQUI, "gate-base-composta.csv")

# fontes congeladas no bundle, usadas como tabela conhecida nos portoes 4 e 5
BUNDLE = os.path.join(
    os.path.dirname(AQUI), "bundle", "arquivos", "legacy", "labs_archive",
    "relacao_primo_quadrado_avancado", "outputs", "csv",
)
CSV_SCRIPT_12 = os.path.join(BUNDLE, "kummer_single_carry.csv")
CSV_SCRIPT_16 = os.path.join(BUNDLE, "kummer_cumulative_valuation.csv")


# ---------------------------------------------------------------------------
# LADO MEDIDO — contagem de carries. Nenhuma forma fechada aqui.
# ---------------------------------------------------------------------------

def carries_escalar(x: int, y: int, b: int) -> int:
    """Numero de carries ao somar x + y na base b. Referencia escalar."""
    c = 0
    carry = 0
    while x or y or carry:
        d = x % b + y % b + carry
        if d >= b:
            c += 1
            carry = 1
        else:
            carry = 0
        x //= b
        y //= b
    return c


def _blocos_de_pares(N: int, alvo: int = 4_000_000):
    """Enumera TODOS os pares (x, y) >= 0 com x + y < N, em blocos numpy.

    Equivale a percorrer (n, k) com 0 <= k <= n < N via x = k, y = n - k.
    Nao ha formula: cada par existe individualmente no bloco.
    """
    x0 = 0
    while x0 < N:
        x1 = x0
        total = 0
        while x1 < N and total < alvo:
            total += N - x1
            x1 += 1
        comprimentos = (N - np.arange(x0, x1)).astype(np.int64)
        xs = np.repeat(np.arange(x0, x1, dtype=np.int64), comprimentos)
        deslocamentos = np.concatenate(
            ([0], np.cumsum(comprimentos)[:-1])).astype(np.int64)
        ys = np.arange(total, dtype=np.int64) - np.repeat(deslocamentos, comprimentos)
        yield xs, ys
        x0 = x1


def _carries_bloco(x: np.ndarray, y: np.ndarray, b: int, passos: int) -> np.ndarray:
    """Ripple de carry vetorizado, par a par. Conta carries, nao usa formula."""
    x = x.copy()
    y = y.copy()
    carry = np.zeros_like(x)
    total = np.zeros_like(x)
    for _ in range(passos):
        d = (x % b) + (y % b) + carry
        carry = (d >= b).astype(np.int64)
        total += carry
        x //= b
        y //= b
    return total


def T_enumerado(b: int, m: int) -> int:
    """METODO PRIMARIO: T = soma dos carries sobre todos os pares (n,k), n < b^m.

    Enumeracao exaustiva vetorizada: cada par (x, y) com x + y < b^m aparece
    exatamente uma vez em algum bloco.
    """
    N = b ** m
    passos = m + 2
    total = 0
    for xs, ys in _blocos_de_pares(N):
        total += int(_carries_bloco(xs, ys, b, passos).sum(dtype=np.int64))
    return total


def _soma_digitos(N: int, b: int) -> np.ndarray:
    """s_b(k) para k em [0, N). Recorrencia sobre digitos."""
    s = np.zeros(N, dtype=np.int64)
    k = np.arange(N, dtype=np.int64)
    while k.any():
        s += k % b
        k //= b
    return s


def T_por_recorrencia_digital(p: int, m: int) -> int:
    """METODO SECUNDARIO, O(p^m): via Legendre, sem enumerar os pares.

    v_p(C(n,k)) = (s(k) + s(n-k) - s(n)) / (p-1)  [Legendre]
    logo  S_p(n) = sum_k v_p(C(n,k)) = (2*A(n) - (n+1)*s(n)) / (p-1),
    com A(n) = sum_{j<=n} s(j).

    NAO e contagem exaustiva para efeito desta tarefa (instrucao secao 5):
    entra como metodo secundario declarado, com concordancia medida contra a
    faixa enumerada. Rota independente: mede v_p (aritmetica), nao carries.
    """
    N = p ** m
    s = _soma_digitos(N, p)
    A = np.cumsum(s, dtype=np.int64)
    n = np.arange(N, dtype=np.int64)
    linhas = (2 * A - (n + 1) * s)
    assert (linhas % (p - 1) == 0).all(), "Legendre nao inteiro: bug"
    return int((linhas // (p - 1)).sum(dtype=np.int64))


def v_b_por_fatoracao(n: int, k: int, b: int) -> int:
    """v_b(C(n,k)) por fatoracao de fato do inteiro C(n,k). Caro; so em portao."""
    c = comb(n, k)
    e = 0
    while c % b == 0:
        c //= b
        e += 1
    return e


def _fatorar(b: int) -> list[tuple[int, int]]:
    f = []
    d = 2
    while d * d <= b:
        if b % d == 0:
            e = 0
            while b % d == 0:
                b //= d
                e += 1
            f.append((d, e))
        d += 1
    if b > 1:
        f.append((b, 1))
    return f


def T_valuacao(b: int, m: int) -> int:
    """T por soma de v_b(C(n,k)) — o objeto ARITMETICO, sem big-int.

    Para b = prod q^e:  v_b(C) = min_q floor(v_q(C) / e),
    e v_q(C(n,k)) = carries de k + (n-k) na base q (Kummer, q primo).
    Conferido contra fatoracao direta no portao 6.
    """
    N = b ** m
    fatores = _fatorar(b)
    total = 0
    for xs, ys in _blocos_de_pares(N):
        acc = None
        for q, e in fatores:
            passos = 1
            while q ** passos <= 2 * N:
                passos += 1
            v = _carries_bloco(xs, ys, q, passos + 1) // e
            acc = v if acc is None else np.minimum(acc, v)
        total += int(acc.sum(dtype=np.int64))
    return total


# ---------------------------------------------------------------------------
# LADO ESPERADO — usado so no gate de base composta (instrucao secao 7.1)
# ---------------------------------------------------------------------------

def T_forma_fechada_rota20(b: int, m: int) -> F:
    """Forma fechada da Rota 20 linha 25, avaliada literalmente em b."""
    if m == 0:
        return F(0)
    return F(b ** m, 4) * (F(m - 1) * (b ** m + 1) - F(2 * (b ** m - b), b - 1))


def termo_linear(p: int, m: int) -> F:
    """m/2 - 1/2 - 1/(p-1) — o termo linear da Rota 21."""
    return F(m, 2) - F(1, 2) - F(1, p - 1)


def epsilon_rota21(p: int, m: int) -> F:
    """(p+1)/((p-1)(p^m+1)) — a lei de erro declarada pela Rota 21."""
    return F(p + 1, (p - 1) * (p ** m + 1))


# ---------------------------------------------------------------------------
# PORTOES DE GROUND TRUTH — no output, antes de qualquer resultado
# ---------------------------------------------------------------------------

def portoes() -> bool:
    ok = True

    # PORTAO 1 — carries contra fatoracao de fato de C(n,k). Kummer como
    # tabela conhecida. Unico portao que nao depende de nenhuma Rota.
    n_max = 80
    coef = 0
    div = 0
    for p in (7, 11, 13):
        for n in range(n_max + 1):
            for k in range(n + 1):
                coef += 1
                if carries_escalar(k, n - k, p) != v_b_por_fatoracao(n, k, p):
                    div += 1
    print(f"[PORTAO 1] carries contra fatoracao de C(n,k), p em [7, 11, 13], "
          f"n<={n_max}: {coef} coeficientes, {div} divergencias")
    ok &= div == 0

    # PORTAO 2 — enumeracao vetorizada contra soma escalar linha a linha.
    div = 0
    linhas = 0
    for b, N in ((7, 343), (11, 300), (13, 300), (14, 200)):
        alvo = sum(carries_escalar(k, n - k, b) for n in range(N) for k in range(n + 1))
        obtido = 0
        for xs, ys in _blocos_de_pares(N):
            obtido += int(_carries_bloco(xs, ys, b, 8).sum(dtype=np.int64))
        linhas += N
        div += int(alvo != obtido)
    print(f"[PORTAO 2] enumeracao vetorizada contra escalar, b em [7, 11, 13, 14]: "
          f"{linhas} linhas, {div} divergencias")
    ok &= div == 0

    # PORTAO 3 — secundario (recorrencia digital / Legendre) contra primario.
    div = 0
    pontos = 0
    for p in (7, 11, 13):
        for m in (1, 2, 3):
            pontos += 1
            div += int(T_enumerado(p, m) != T_por_recorrencia_digital(p, m))
    print(f"[PORTAO 3] recorrencia digital (secundario) contra enumeracao "
          f"(primario), p em [7, 11, 13], m<=3: {pontos} pontos, {div} divergencias")
    ok &= div == 0

    # PORTAO 4 — CSV congelado do script 12 (bundle), colunas c1_Lucas e
    # c2_Kummer, que EXISTEM para p=7. Contagem de val==0 e val<=1.
    alvo = {}
    with open(CSV_SCRIPT_12, newline="", encoding="utf-8") as fh:
        for lin in csv.DictReader(fh):
            alvo[(int(lin["Prime"]), int(lin["Power_m"]))] = (
                int(lin["c1_Lucas"]), int(lin["c2_Kummer"]))
    div = 0
    comparadas = 0
    for (p, m), (c1_alvo, c2_alvo) in sorted(alvo.items()):
        if p ** m > 400:
            continue
        c1 = c2 = 0
        for xs, ys in _blocos_de_pares(p ** m):
            v = _carries_bloco(xs, ys, p, m + 2)
            c1 += int((v == 0).sum())
            c2 += int((v <= 1).sum())
        comparadas += 1
        div += int((c1, c2) != (c1_alvo, c2_alvo))
    print(f"[PORTAO 4] CSV congelado do script 12 (c1_Lucas, c2_Kummer), inclui "
          f"p=7 m<=3: {comparadas} linhas comparadas, {div} divergencias")
    ok &= div == 0

    # PORTAO 5 — CSV congelado do script 16 (bundle), Observed_Cumulative,
    # que e T_p(p^m) para p em {2,3,5}.
    div = 0
    comparadas = 0
    with open(CSV_SCRIPT_16, newline="", encoding="utf-8") as fh:
        for lin in csv.DictReader(fh):
            p, m = int(lin["Prime"]), int(lin["Power_m"])
            if p ** m > 800:
                continue
            comparadas += 1
            div += int(T_enumerado(p, m) != int(lin["Observed_Cumulative"]))
    print(f"[PORTAO 5] CSV congelado do script 16 (Observed_Cumulative = T_p(p^m)): "
          f"{comparadas} linhas comparadas, {div} divergencias")
    ok &= div == 0

    # PORTAO 6 — T_valuacao sem big-int contra fatoracao de fato de C(n,k),
    # em base composta (onde as duas colunas divergem).
    div = 0
    pontos = 0
    for b in (4, 6, 9, 10, 12, 14, 49):
        N = b * b if b * b <= 200 else b
        alvo = sum(v_b_por_fatoracao(n, k, b) for n in range(N) for k in range(n + 1))
        # mesma faixa pela rota sem big-int
        obtido = 0
        fat = _fatorar(b)
        for n in range(N):
            for k in range(n + 1):
                obtido += min(carries_escalar(k, n - k, q) // e for q, e in fat)
        pontos += 1
        div += int(alvo != obtido)
    print(f"[PORTAO 6] v_b sem big-int (min sobre fatores) contra fatoracao direta "
          f"de C(n,k), b em [4, 6, 9, 10, 12, 14, 49]: {pontos} pontos, {div} divergencias")
    ok &= div == 0

    print("PORTOES: TODOS PASSARAM" if ok else "PORTOES: FALHOU — nenhum resultado vale")
    return ok


# ---------------------------------------------------------------------------
# MEDICAO
# ---------------------------------------------------------------------------

FAIXA_PRIMARIA = {7: 5, 11: 4, 13: 4}
FAIXA_SECUNDARIA = {7: 8, 11: 7, 13: 6}


def medir() -> tuple[list[dict], list[tuple]]:
    linhas = []
    concordancia = []
    for p in (7, 11, 13):
        for m in range(0, FAIXA_SECUNDARIA[p] + 1):
            primario = m <= FAIXA_PRIMARIA[p]
            t0 = time.perf_counter()
            if primario:
                T = T_enumerado(p, m)
                metodo = "primario_enumeracao"
                # concordancia do secundario contra a faixa enumerada
                # (instrucao secao 5), medida no mesmo ponto e sem recontar
                T_sec = T_por_recorrencia_digital(p, m)
                concordancia.append((p, m, T, T_sec, T == T_sec))
            else:
                T = T_por_recorrencia_digital(p, m)
                metodo = "secundario_recorrencia_digital"
            dt = time.perf_counter() - t0

            N = p ** m
            n_pares = N * (N + 1) // 2
            mu = F(2 * T, N * (N + 1))
            lin = termo_linear(p, m)
            erro = mu - lin
            eps = epsilon_rota21(p, m)
            dif = erro - eps

            linhas.append({
                "p": p, "m": m, "metodo": metodo,
                "linhas_pm": N, "pares_nk": n_pares,
                "T_contado": T,
                "mu_contada": str(mu),
                "termo_linear": str(lin),
                "erro_observado": str(erro),
                "epsilon_rota21": str(eps),
                "diferenca_exata": str(dif),
                "diferenca_e_zero": dif == 0,
                "erro_float": repr(float(erro)),
                "epsilon_float": repr(float(eps)),
                "diferenca_float": f"{float(erro) - float(eps):.3e}",
                "segundos": f"{dt:.3f}",
            })
            print(f"  p={p:2d} m={m}  N={N:7d}  pares={n_pares:>14,}  T={T:>18,}  "
                  f"dif={dif}  [{metodo.split('_')[0]}, {dt:.2f}s]")
    return linhas, concordancia


def gate_base_composta() -> list[dict]:
    """Instrucao secao 7.1 — as duas colunas contra a forma fechada em base b."""
    plano = [
        (2, 3), (3, 3), (4, 3), (5, 3), (6, 3), (7, 4), (8, 2), (9, 2),
        (10, 2), (12, 2), (11, 3), (13, 3), (14, 3), (21, 2), (22, 2),
        (26, 2), (49, 2), (121, 2), (169, 2),
    ]
    linhas = []
    for b, m_max in plano:
        primo = len(_fatorar(b)) == 1 and _fatorar(b)[0][1] == 1
        for m in range(1, m_max + 1):
            tc = T_enumerado(b, m)
            tv = T_valuacao(b, m)
            tf = T_forma_fechada_rota20(b, m)
            linhas.append({
                "base_b": b,
                "b_e_primo": primo,
                "fatoracao": "*".join(f"{q}^{e}" if e > 1 else str(q)
                                      for q, e in _fatorar(b)),
                "m": m,
                "linhas_bm": b ** m,
                "T_contado_carries": tc,
                "T_soma_v_b": tv,
                "T_forma_fechada_rota20": str(tf),
                "contado_bate": F(tc) == tf,
                "valuacao_bate": F(tv) == tf,
            })
            print(f"  b={b:4d} {'primo ' if primo else 'comp. '} m={m}  "
                  f"contado={tc:>12,} {'OK ' if F(tc)==tf else 'NAO'}  "
                  f"v_b={tv:>12,} {'OK ' if F(tv)==tf else 'NAO'}")
    return linhas


def familias_rivais(linhas: list[dict]) -> None:
    """Instrucao secao 7.2 — familias de decaimento rivais nos MESMOS pontos.

    Cada familia recebe o melhor ajuste que consegue (minimos quadrados em log),
    e o veredito e o desvio relativo maximo contra o erro medido. m=0 fica fora
    porque `c*m^-a` nao esta definida ali.
    """
    print("\n--- familias rivais (instrucao secao 7.2) ---")
    print("  familia            livres |  p=7        p=11       p=13      | veredito")
    resultados = {}
    for p in (7, 11, 13):
        pts = [(l["m"], float(F(l["erro_observado"])))
               for l in linhas if l["p"] == p and l["m"] >= 1]
        m = np.array([q[0] for q in pts], dtype=float)
        e = np.array([q[1] for q in pts], dtype=float)
        le = np.log(e)

        def desvio(pred):
            return float(np.max(np.abs(pred - e) / e))

        # A — a lei declarada, zero parametros livres
        A = np.array([float(epsilon_rota21(p, int(mm))) for mm in m])
        # B — c*p^-m, 1 livre
        cB = np.exp(np.mean(le + m * np.log(p)))
        B = cB * p ** (-m)
        # C — c*q^-m, 2 livres
        a1, a0 = np.polyfit(m, le, 1)
        C = np.exp(a0) * np.exp(a1 * m)
        qC = np.exp(-a1)
        # D — c*m^-a, 2 livres
        b1, b0 = np.polyfit(np.log(m), le, 1)
        D = np.exp(b0) * m ** b1
        # E — c*p^-2m, 1 livre
        cE = np.exp(np.mean(le + 2 * m * np.log(p)))
        E = cE * p ** (-2 * m)

        resultados[p] = {
            "A": desvio(A), "B": desvio(B), "C": desvio(C),
            "D": desvio(D), "E": desvio(E), "q_ajustado": qC,
            "m_max": int(m.max()), "n_pontos": len(m),
        }

    rot = {
        "A": "(p+1)/((p-1)(p^m+1))",
        "B": "c*p^-m",
        "C": "c*q^-m (q ajustado)",
        "D": "c*m^-a",
        "E": "c*p^-2m",
    }
    livres = {"A": 0, "B": 1, "C": 2, "D": 2, "E": 1}
    for fam in "ABCDE":
        v = [resultados[p][fam] for p in (7, 11, 13)]
        vered = "nao excluida" if max(v) == 0 else "excluida"
        print(f"  {fam} {rot[fam]:<24} {livres[fam]} | "
              + "  ".join(f"{x:.3e}" for x in v) + f" | {vered}")
    for p in (7, 11, 13):
        r = resultados[p]
        print(f"  p={p}: {r['n_pontos']} pontos (m=1..{r['m_max']}), "
              f"q ajustado da familia C = {r['q_ajustado']:.6f} "
              f"(|q-p|/p = {abs(r['q_ajustado']-p)/p:.3e})")

    # poder do teste, por ponto (OP-118, OP-172). A rival mais proxima de A e
    # B com c = (p+1)/(p-1), o limite assintotico exato de A. A separacao
    # relativa |A-B|/A vale exatamente p^-m — derivada, nao ajustada.
    print("\n  separacao relativa |A-B|/A com c = (p+1)/(p-1), por ponto:")
    for p in (7, 11, 13):
        ms = [l["m"] for l in linhas if l["p"] == p and l["m"] >= 1]
        cel = []
        for mm in ms:
            A = epsilon_rota21(p, mm)
            B = F(p + 1, (p - 1) * p ** mm)
            cel.append(f"m={mm}:{float(abs(A-B)/A):.3e}")
        print(f"    p={p:2d}  " + "  ".join(cel))


def anomalia_potencia_de_primo() -> None:
    """Papel secao 7 — reportar a anomalia antes de interpreta-la.

    Observado no gate 7.1: a coluna aritmetica `T por soma de v_b` NAO falha em
    toda base composta. Ela BATE com a forma fechada em m=1 para b em
    {4, 8, 9, 49, 121, 169} — todas potencias de um unico primo — enquanto ja
    falha em m=1 para {6, 10, 12, 14, 21, 22, 26}, que tem dois primos distintos.

    O teste que distingue bug de fenomeno: se a causa for `v_b = 0` identicamente,
    entao (i) o maximo de v_q(C(n,k)) sobre n < q^e vale e-1, nunca e, logo
    floor(v_q/e) = 0 para TODO coeficiente; e (ii) isso vale para qualquer
    potencia de primo, inclusive as que o gate nao rodou.
    """
    print("\n--- anomalia: base potencia de primo em m=1 (papel secao 7) ---")
    print("  b=q^e | e | max v_q(C(n,k)), n<q^e | e-1 | T soma v_b | T fechada")
    for q, e in ((2, 2), (2, 3), (2, 5), (3, 2), (3, 3), (5, 2), (7, 2),
                 (7, 3), (11, 2), (13, 2)):
        b = q ** e
        mx = max(carries_escalar(k, n - k, q)
                 for n in range(b) for k in range(n + 1))
        tv = T_valuacao(b, 1)
        tf = T_forma_fechada_rota20(b, 1)
        print(f"  {b:5d}={q}^{e} | {e} | {mx:2d} | {e-1:2d} | {tv:5d} | {tf}"
              f"  {'(bate)' if F(tv) == tf else '(NAO bate)'}")


def T_por_fatoracao_real(p: int, m: int) -> int:
    """COLUNA ARITMETICA GENUINA: T = soma de v_p(C(n,k)) fatorando C(n,k) de fato.

    Nao usa Kummer, nao usa Legendre, nao usa carries. Gera cada linha de Pascal
    por recorrencia exata em inteiros (C(n,k+1) = C(n,k)*(n-k)/(k+1)) e extrai o
    expoente p-adico por divisao sucessiva. E a unica rotina deste programa em que
    a primalidade de p carrega peso: se Kummer falhasse em p, esta coluna divergiria
    da contada.

    Custo: O(p^2m) operacoes sobre inteiros de ate ~p^m/2 digitos. E o teto de
    faixa mais baixo do programa, e o motivo esta declarado no resultado.
    """
    N = p ** m
    total = 0
    for n in range(N):
        c = 1
        for k in range(n + 1):
            x = c
            e = 0
            while x % p == 0:
                x //= p
                e += 1
            total += e
            c = c * (n - k) // (k + 1)
    return total


# teto por CUSTO, nao por escolha: p=11 m=4 rodou fora deste default (secao 5.3
# do resultado) e p=13 m=4 nao foi tentado. Ver "o que eu nao medi".
TETO_ARITMETICO = {7: 4, 11: 3, 13: 3}


def coluna_aritmetica_real() -> list[tuple]:
    """A coluna com conteudo aritmetico, contra a contada e contra a forma fechada.

    Existe porque o gate 7.1 deste programa NAO e um controle positivo valido em
    base prima: ali `T_valuacao` computa v_b como min sobre os fatores primos via
    contagem de carries, entao para b primo as duas colunas sao a MESMA conta e
    concordar e tautologia. Aqui a fatoracao e real.
    """
    print("\n--- coluna aritmetica por fatoracao real de C(n,k) (nao tautologica) ---")
    print("  p  m | coeficientes | T por fatoracao | T contado | forma fechada | bate")
    out = []
    for p in (7, 11, 13):
        for m in range(1, TETO_ARITMETICO[p] + 1):
            N = p ** m
            n_coef = N * (N + 1) // 2
            t0 = time.perf_counter()
            t_fat = T_por_fatoracao_real(p, m)
            dt = time.perf_counter() - t0
            t_cont = T_enumerado(p, m)
            t_fech = T_forma_fechada_rota20(p, m)
            bate = (t_fat == t_cont) and (F(t_fat) == t_fech)
            out.append((p, m, n_coef, t_fat, t_cont, t_fech, bate, dt))
            print(f"  {p:2d}  {m} | {n_coef:12,} | {t_fat:15,} | {t_cont:9,} | "
                  f"{str(t_fech):13} | {'SIM' if bate else 'NAO'}  [{dt:.1f}s]")
    tot = sum(o[2] for o in out)
    ruins = [o for o in out if not o[6]]
    print(f"  total: {tot:,} coeficientes de fato fatorados, {len(ruins)} divergencias")
    return out


def precedencia_script_12() -> None:
    """Criterio de aceitacao 5 — o p=7 do script 12 (Rota 16) e precedente?

    O script 12 publica c1 = #{v = 0} e c2 = #{v <= 1}, nao T. Mas
    T = sum_j>=1 #{v >= j}, e quando o maximo de carries e <= 2 a soma tem so
    dois termos, ambos deriváveis de c1 e c2:

        T = (N_pares - c1) + (N_pares - c2),   valido enquanto max v <= 2

    e o maximo de carries com n < p^m e exatamente m-1. Logo o CSV congelado
    DETERMINA T para m <= 3 e NAO determina para m >= 4. Medido, nao suposto.
    """
    print("\n--- precedencia do script 12 / Rota 16 (criterio de aceitacao 5) ---")
    print("  p  m | max v | c1 (CSV) | c2 (CSV) | T recuperado de c1,c2 | T contado | bate")
    with open(CSV_SCRIPT_12, newline="", encoding="utf-8") as fh:
        for lin in csv.DictReader(fh):
            p, m = int(lin["Prime"]), int(lin["Power_m"])
            if p != 7:
                continue
            c1, c2 = int(lin["c1_Lucas"]), int(lin["c2_Kummer"])
            N = p ** m
            n_pares = N * (N + 1) // 2
            mx = max(carries_escalar(k, n - k, p)
                     for n in range(N) for k in range(n + 1))
            rec = (n_pares - c1) + (n_pares - c2)
            T = T_enumerado(p, m)
            print(f"  {p}  {m} | {mx:5d} | {c1:8d} | {c2:8d} | {rec:21d} | "
                  f"{T:9d} | {'SIM' if rec == T else 'NAO'}")
    # onde a recuperacao quebra: m=4, onde o maximo de carries chega a 3
    for m in (4, 5):
        N = 7 ** m
        mx = 0
        n3 = 0
        for xs, ys in _blocos_de_pares(N):
            v = _carries_bloco(xs, ys, 7, m + 2)
            mx = max(mx, int(v.max()))
            n3 += int((v >= 3).sum())
        print(f"  7  {m} | max v sobre n < 7^{m} = {mx} (= m-1), pares com v>=3: "
              f"{n3:,} -> c1,c2 NAO determinam T; o CSV do script 12 nem tem "
              f"a linha p=7 m={m}")


def bench() -> None:
    for b, m in ((7, 4), (11, 4), (13, 4), (7, 5)):
        N = b ** m
        t0 = time.perf_counter()
        T_enumerado(b, m)
        dt = time.perf_counter() - t0
        pares = N * (N + 1) // 2
        print(f"  b={b} m={m}: {pares:,} pares em {dt:.2f}s = {pares/dt:.2e} pares/s")


def main() -> int:
    print("=== T-065 — contagem de carries fora de p em {2,3,5} ===")
    print(f"ambiente: {platform.platform()} | CPython {sys.version.split()[0]} | "
          f"numpy {np.__version__} | cpu_count={os.cpu_count()}")

    if "--bench" in sys.argv:
        print("\n--- benchmark de taxa (papel secao 5) ---")
        bench()
        return 0

    if "--anomalia" in sys.argv:
        anomalia_potencia_de_primo()
        return 0

    print("\n--- ground truth (papel secao 3) ---")
    if not portoes():
        print("ABORTADO: portao falhou, nenhum resultado deste programa vale.")
        return 1

    precedencia_script_12()

    print("\n--- medicao (p em 7, 11, 13) ---")
    linhas, conc = medir()
    ruins = [c for c in conc if not c[4]]
    print(f"  concordancia primario x secundario na faixa enumerada: "
          f"{len(conc)} pontos (p,m), {len(ruins)} divergencias")
    with open(CSV_MEDICAO, "w", newline="", encoding="utf-8") as fh:
        w = csv.DictWriter(fh, fieldnames=list(linhas[0].keys()))
        w.writeheader()
        w.writerows(linhas)
    print(f"  -> {CSV_MEDICAO} ({len(linhas)} linhas)")

    nao_nulas = [l for l in linhas if not l["diferenca_e_zero"]]
    print(f"  diferencas exatas nao nulas: {len(nao_nulas)} de {len(linhas)}")
    for l in nao_nulas:
        print(f"    DIVERGENCIA p={l['p']} m={l['m']}: {l['diferenca_exata']}")

    familias_rivais(linhas)

    print("\n--- gate de base composta (instrucao secao 7.1) ---")
    g = gate_base_composta()
    with open(CSV_GATE, "w", newline="", encoding="utf-8") as fh:
        w = csv.DictWriter(fh, fieldnames=list(g[0].keys()))
        w.writeheader()
        w.writerows(g)
    print(f"  -> {CSV_GATE} ({len(g)} linhas)")
    cont_falha = [l for l in g if not l["contado_bate"]]
    val_falha_primo = [l for l in g if l["b_e_primo"] and not l["valuacao_bate"]]
    val_ok_composto = [l for l in g if not l["b_e_primo"] and l["valuacao_bate"]]
    print(f"  coluna contada falha em: {len(cont_falha)} de {len(g)} linhas")
    print(f"  coluna v_b falha em base PRIMA: {len(val_falha_primo)} linhas")
    print(f"  coluna v_b BATE em base COMPOSTA: {len(val_ok_composto)} linhas")
    for l in val_ok_composto:
        print(f"    b={l['base_b']} m={l['m']}: v_b bate em base composta")

    anomalia_potencia_de_primo()
    coluna_aritmetica_real()

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
