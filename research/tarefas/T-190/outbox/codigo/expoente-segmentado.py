# -*- coding: utf-8 -*-
# research-meta
# id: research.tarefas.T-190.outbox.codigo.expoente-segmentado
# tipo_documento: evidencia.codigo
# estado_documental: ativo
# autoria: Guilherme Farias Lima
# ator: codex-ator-c
# criado_em: 2026-09-23
#
# Contagem exata de k-livres por segmentos e regressao da T-149, para k=3,4.
import importlib.util
import pathlib
import sys
import time

import numpy as np

HERE = pathlib.Path(__file__).resolve().parent
OLD = HERE.parents[1] / "bundle/arquivos/research/tarefas/T-149/outbox/codigo/expoente-amplitude.py"
spec = importlib.util.spec_from_file_location("metodo_t149", OLD)
ea = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ea)

BLOCK = 5_000_000
NUM_X = 1 << 18
NS = (100_000_000, 1_000_000_000, 2_000_000_000)
KS = (3, 4)


def contar(n, k, x_grid):
    powers = []
    for p in ea.sieve_primes(int(n ** (1 / k)) + 2):
        pk = int(p) ** k
        if pk <= n:
            powers.append(pk)
    q_grid = np.empty(len(x_grid), dtype=np.int64)
    running = 0
    for lo in range(1, n + 1, BLOCK):
        hi = min(lo + BLOCK - 1, n)
        free = np.ones(hi - lo + 1, dtype=np.uint8)
        for pk in powers:
            first = (lo + pk - 1) // pk * pk
            if first <= hi:
                free[first - lo::pk] = 0
        idx_lo = np.searchsorted(x_grid, lo, side="left")
        idx_hi = np.searchsorted(x_grid, hi, side="right")
        cs = np.cumsum(free, dtype=np.int64)
        if idx_hi > idx_lo:
            q_grid[idx_lo:idx_hi] = running + cs[x_grid[idx_lo:idx_hi] - lo]
        running += int(cs[-1])
    return q_grid, running


def main():
    t0 = time.perf_counter()
    primes = ea.sieve_primes(10_000)
    assert int(np.count_nonzero(primes <= 10_000)) == 1229
    print("ground truth pi(10000)=1229: OK", flush=True)
    for k in KS:
        direct = ea.kfree_indicator(1_000_000, k, primes)
        xs = np.array([10_000, 100_000, 1_000_000], dtype=np.int64)
        q_seg, total = contar(1_000_000, k, xs)
        q_direct = np.cumsum(direct, dtype=np.int64)[xs]
        assert np.array_equal(q_seg, q_direct) and total == int(direct.sum())
        print(f"ground truth k={k} Q(10^4,10^5,10^6)={q_seg.tolist()}: OK", flush=True)

    for n in NS:
        x = ea.log_grid(ea.X_MIN, n, NUM_X)
        u = np.log(x.astype(float))
        lo = u.min() + (u.max() - u.min()) * (2 / 3)
        m = u >= lo
        print(f"N={n} grid={len(x)} recorte=[{int(x[m][0])},{n}]", flush=True)
        for k in KS:
            t = time.perf_counter()
            q, total = contar(n, k, x)
            e = q.astype(float) - x.astype(float) / ea.ZETA[k]
            widths = [min(w, (u.max() - lo) / 3) for w in (1.0, 1.5, 2.0)]
            for width in sorted(set(widths)):
                out = ea.medir_expoente(e[m], x[m], f"N={n} k={k} terco", [width], min_count=12)[width]
                print(f"RESULT N={n} k={k} width={width:.6f} Q(N)={total} a={out['a']:.8f} r2={out['r2']:.8f} n_janelas={out['n_janelas']} ci={out['ci']} segundos={time.perf_counter()-t:.2f}", flush=True)
    print(f"TOTAL segundos={time.perf_counter()-t0:.2f}", flush=True)


if __name__ == "__main__":
    main()
