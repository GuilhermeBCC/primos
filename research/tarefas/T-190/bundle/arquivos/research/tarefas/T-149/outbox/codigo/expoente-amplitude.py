# -*- coding: utf-8 -*-
# research-meta
# id: research.tarefas.T-149.outbox.codigo.expoente-amplitude
# tipo_documento: evidencia.codigo
# estado_documental: ativo
# autoria: Guilherme Farias Lima
# ator: agente-3
# criado_em: 2026-09-15
#
# Mede o expoente de amplitude do erro k-livre Q_k(x) - x/zeta(k), para k=2 e k=3 (k=4
# exploratorio, fora do criterio de morte). Metodo pedido pela tarefa: regressao de
# log|E(x)| contra log(x) em JANELAS DESLIZANTES (sobrepostas), nao em bins fixos
# disjuntos. Escrito do zero nesta etapa — nao reaproveita bytes de
# research/labs/unificacao-fine-structure-alpha/codigo/expoente-amplitude-k-livre.py
# (excluido do bundle, ver bundle/prova-contexto.md), mas incorpora a licao documentada
# la e em controle-expoente-bernoulli.py: o controle de metodo tem de ser um sorteio
# BERNOULLI INDEPENDENTE por elemento (densidade 1/zeta(k), total NAO fixado), nunca o
# embaralhamento de um multiconjunto de tamanho fixo — este ultimo produz uma PONTE
# browniana (o erro e forcado a 0 no extremo direito), nao um passeio aleatorio livre, e
# teria dado uma leitura de controle enviesada (~0.39 em vez de ~0.50).
#
# O crivo k-livre (marcar nao-livres via p^k, cumsum) segue o MESMO padrao ja auditado e
# com sha256 reconferido em outbox/codigo/espectro-k-livre-gamma-sobre-k.py de T-148
# (congelado neste bundle) — a auditoria daquela tarefa (reproducao exata, 3 placares
# identicos digito a digito) e a razao para confiar na CONSTRUCAO do crivo; a MEDICAO do
# expoente em si e nova e e conferida aqui por conta propria (ground truth + controle).

import numpy as np
import time
import sys

T0 = time.time()

N = 10**8
# ESCOLHA DE N, declarada: T-148/OP-591 usaram N=10^9 nesta mesma linha, mas a maquina
# tem 3 agendas autonomas concorrentes (OP-440) e 10,52 GB livres no momento de
# arrancar (medido por Get-CimInstance, ver resultado.md SS2). cumsum(int64) de N=10^9
# sozinho pesa 8 GB; o pico medido em T-148 foi 10,88 GB so para o crivo. N=10^8 pesa
# ~10x menos (cumsum int64 ~=0,8 GB) e ainda cobre 5 ordens de grandeza em x (10^3 a
# 10^8), amplo o bastante para ajustar uma inclinacao log-log. Nao e o mesmo orcamento
# computacional de T-148; e uma escolha deliberada de nao competir por memoria com as
# outras agendas.
X_MIN = 10**3
NUM_X = 1 << 18  # pontos amostrados no grid log-uniforme (2^18 = 262144)

ZETA = {2: np.pi**2 / 6.0, 3: 1.2020569031595943, 4: np.pi**4 / 90.0}
PREVISTO = {k: 1.0 / (2 * k) for k in ZETA}

SEED_CONTROLE = 20260915  # data desta rodada, para nao colidir com seeds de rodadas anteriores do lab


def sieve_primes(limit):
    s = np.ones(limit + 1, dtype=bool)
    s[:2] = False
    for i in range(2, int(limit**0.5) + 1):
        if s[i]:
            s[i * i :: i] = False
    return np.flatnonzero(s).astype(np.int64)


def kfree_indicator(n, k, primes):
    free = np.ones(n + 1, dtype=bool)
    free[0] = False
    for p in primes:
        pk = int(p) ** k
        if pk > n:
            break
        free[pk::pk] = False
    return free


def bernoulli_indicator(n, prob, rng):
    ind = np.empty(n + 1, dtype=bool)
    ind[0] = False
    block = 1 << 24
    for i in range(1, n + 1, block):
        j = min(i + block, n + 1)
        ind[i:j] = rng.random(j - i) < prob
    return ind


def log_grid(x_min, x_max, num):
    u = np.linspace(np.log(x_min), np.log(x_max), num)
    x = np.unique(np.exp(u).astype(np.int64))
    x = x[(x >= 1) & (x <= x_max)]
    return x


def sliding_windows(u, y, width, step, min_count=30):
    """u, y ja ordenados por u crescente. Retorna (u_centro, log_mediana) por janela,
    varrendo com passo `step` < `width` (sobreposicao). min_count filtra janelas
    esparsas nas extremidades do grid log-uniforme (poucos pontos inteiros perto de
    X_MIN)."""
    u_lo, u_hi = u.min(), u.max()
    starts = np.arange(u_lo, u_hi - width + 1e-12, step)
    if starts.size == 0:
        starts = np.array([u_lo])
    centros, logmed = [], []
    for s in starts:
        m = (u >= s) & (u < s + width)
        if m.sum() < min_count:
            continue
        vals = np.abs(y[m])
        vals = vals[vals > 0]
        if vals.size < min_count // 2:
            continue
        centros.append(u[m].mean())
        logmed.append(np.log(np.median(vals)))
    return np.array(centros), np.array(logmed)


def fit_slope(u_centros, logmed):
    if len(u_centros) < 3:
        return None
    a, b = np.polyfit(u_centros, logmed, 1)
    res = logmed - (a * u_centros + b)
    ss_res = np.sum(res**2)
    ss_tot = np.sum((logmed - logmed.mean()) ** 2)
    r2 = 1 - ss_res / ss_tot if ss_tot > 0 else float("nan")
    return a, b, r2


def block_bootstrap_ci(u_centros, logmed, width, n_boot=2000, seed=0, alpha=0.05):
    """CI da inclinacao por bootstrap em BLOCOS: os pontos (janela deslizante) sao
    autocorrelacionados por construcao (sobreposicao), entao reamostrar ponto a ponto
    subestimaria o erro. Particiona os centros em blocos de largura ~`width` (a mesma
    largura da janela, para que cada bloco contenha ~1 janela "independente"),
    reamostra blocos inteiros com reposicao, e reajusta a reta em cada reamostra."""
    order = np.argsort(u_centros)
    u_s, l_s = u_centros[order], logmed[order]
    u_lo, u_hi = u_s.min(), u_s.max()
    nblocks = max(3, int(round((u_hi - u_lo) / width)))
    edges = np.linspace(u_lo, u_hi + 1e-9, nblocks + 1)
    blocks = []
    for i in range(nblocks):
        m = (u_s >= edges[i]) & (u_s < edges[i + 1])
        if m.sum() >= 2:
            blocks.append((u_s[m], l_s[m]))
    if len(blocks) < 3:
        return None
    rng = np.random.default_rng(seed)
    slopes = []
    for _ in range(n_boot):
        picks = rng.integers(0, len(blocks), size=len(blocks))
        uu = np.concatenate([blocks[p][0] for p in picks])
        ll = np.concatenate([blocks[p][1] for p in picks])
        if len(np.unique(uu)) < 2:
            continue
        a, _ = np.polyfit(uu, ll, 1)
        slopes.append(a)
    slopes = np.array(slopes)
    lo, hi = np.percentile(slopes, [100 * alpha / 2, 100 * (1 - alpha / 2)])
    return lo, hi, slopes.std(), len(blocks), len(slopes)


def medir_expoente(E, x, rotulo, larguras, passos_por_largura=4, min_count=30):
    """Roda a regressao de janela deslizante para varias larguras (resolucao/robustez)
    e devolve um dict por largura com (a, r2, ci, n_janelas)."""
    u = np.log(x.astype(np.float64))
    order = np.argsort(u)
    u = u[order]
    y = E[order]
    out = {}
    for width in larguras:
        step = width / passos_por_largura
        uc, lm = sliding_windows(u, y, width, step, min_count=min_count)
        fit = fit_slope(uc, lm)
        if fit is None:
            out[width] = None
            continue
        a, b, r2 = fit
        ci = block_bootstrap_ci(uc, lm, width, seed=SEED_CONTROLE)
        out[width] = {"a": a, "r2": r2, "n_janelas": len(uc), "ci": ci}
        ci_txt = f"IC95=[{ci[0]:.4f},{ci[1]:.4f}] (SE_boot={ci[2]:.4f}, {ci[3]} blocos, {ci[4]} reamostras)" if ci else "IC95=indisponivel(<3 blocos)"
        print(f"  {rotulo:26s} largura_u={width:5.2f}  a={a:+.4f}  R2={r2:.4f}  n_janelas={len(uc):4d}  {ci_txt}")
    return out


def main():
    print(f"=== T-149: expoente de amplitude do erro k-livre ===")
    print(f"N={N:.0e}  X_MIN={X_MIN:.0e}  NUM_X={NUM_X}  numpy={np.__version__}  python={sys.version.split()[0]}\n")

    print("--- Ground truth (crivo de primos) ---")
    primes = sieve_primes(int(N**0.5) + 1)
    # tabela conhecida, independente do objeto k-livre: contagem de primos ate 10^4
    pi_10000_esperado = 1229
    pi_10000_obtido = int(np.sum(primes <= 10000))
    print(f"pi(10000): esperado {pi_10000_esperado}, obtido {pi_10000_obtido}, {'OK' if pi_10000_obtido == pi_10000_esperado else 'FALHOU'}")
    if pi_10000_obtido != pi_10000_esperado:
        print("GROUND TRUTH FALHOU NO CRIVO DE PRIMOS. Abortando — nenhum resultado abaixo vale.")
        sys.exit(1)

    x_grid = log_grid(X_MIN, N, NUM_X)
    print(f"\ngrid: {len(x_grid)} pontos inteiros unicos entre {x_grid.min()} e {x_grid.max()}\n")

    larguras = [1.0, 1.5, 2.0]  # em unidades de log(x); ~3 resolucoes (robustez/definicao)

    resultados = {}
    for k in (2, 3, 4):
        print(f"--- k={k} (previsao 1/(2k) = {PREVISTO[k]:.4f}) ---")
        free = kfree_indicator(N, k, primes)
        dens_obtida = free[1:].sum() / N
        dens_esperada = 1.0 / ZETA[k]
        print(f"  ground truth densidade k-livre: esperado 1/zeta({k})={dens_esperada:.9f}  obtido={dens_obtida:.9f}  dif={dens_obtida-dens_esperada:+.2e}")
        Q = np.cumsum(free, dtype=np.int64)
        E = Q[x_grid].astype(np.float64) - x_grid.astype(np.float64) / ZETA[k]
        del Q, free
        out = medir_expoente(E, x_grid, f"k={k} real", larguras)
        resultados[k] = out
        del E
        print()

    print("--- Controle do metodo: Bernoulli independente, densidade 1/zeta(2), total NAO fixado (teoria: a=0,5000) ---")
    rng = np.random.default_rng(SEED_CONTROLE)
    ind = bernoulli_indicator(N, 1.0 / ZETA[2], rng)
    dens_ctrl = ind[1:].sum() / N
    print(f"  densidade obtida do controle: {dens_ctrl:.6f} (alvo {1.0/ZETA[2]:.6f}); total NAO fixado, diferenca final Q(N)-N*p = {(ind[1:].sum() - N/ZETA[2]):+.1f}")
    Qc = np.cumsum(ind, dtype=np.int64)
    Ec = Qc[x_grid].astype(np.float64) - x_grid.astype(np.float64) / ZETA[2]
    del Qc, ind
    out_ctrl = medir_expoente(Ec, x_grid, "controle bernoulli", larguras)
    resultados["controle"] = out_ctrl
    del Ec

    print("\n--- Robustez de posicao: metade inicial vs metade final do dominio log(x), k=2 e k=3, largura=1.5 ---")
    u_full = np.log(x_grid.astype(np.float64))
    u_mid = (u_full.min() + u_full.max()) / 2.0
    mask_lo = u_full < u_mid
    mask_hi = ~mask_lo
    for k in (2, 3):
        primes_ = primes  # ja calculado
        free = kfree_indicator(N, k, primes_)
        Q = np.cumsum(free, dtype=np.int64)
        E = Q[x_grid].astype(np.float64) - x_grid.astype(np.float64) / ZETA[k]
        del Q, free
        for nome, m in (("metade_inicial", mask_lo), ("metade_final", mask_hi)):
            sub_x = x_grid[m]
            sub_E = E[m]
            out = medir_expoente(sub_E, sub_x, f"k={k} {nome}", [1.5], min_count=15)
            resultados[f"k={k}_{nome}"] = out
        del E

    print(f"\n{time.time()-T0:.1f}s total")


if __name__ == "__main__":
    main()
