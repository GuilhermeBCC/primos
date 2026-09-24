# -*- coding: utf-8 -*-
# research-meta
# id: research.tarefas.T-149.outbox.codigo.convergencia-dominio
# tipo_documento: evidencia.codigo
# estado_documental: ativo
# autoria: Guilherme Farias Lima
# ator: agente-3
# criado_em: 2026-09-15
#
# EXPLORATORIO, pos-hoc — nao faz parte do criterio de morte pre-registrado de T-149.
# expoente-amplitude.py (mesma outbox) achou uma anomalia que a Secao 7 do papel manda
# nao silenciar: a robustez de POSICAO mostrou k=3 quase sem sinal na metade inicial do
# dominio (a=0,0099, R2=0,03) e muito mais proximo da previsao na metade final
# (a=0,1422, R2=0,73 contra previsto 0,1667). Este script testa se e um efeito de
# regime pre-assintotico: ajusta o expoente em tres janelas de dominio aninhadas
# (completo, metade final, terco final) para k=2, 3 e 4, e reporta se a estimativa
# converge para 1/(2k) a medida que x pequeno (contaminado por termos de ordem mais
# baixa) e excluido. Reaproveita as funcoes ja auditadas de expoente-amplitude.py por
# importacao — mesmo crivo, mesma regressao de janela deslizante, mesmo bootstrap.

import numpy as np
import time
import importlib.util
import pathlib

T0 = time.time()

_here = pathlib.Path(__file__).parent
spec = importlib.util.spec_from_file_location("ea", _here / "expoente-amplitude.py")
ea = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ea)

N = ea.N
X_MIN = ea.X_MIN
ZETA = ea.ZETA
PREVISTO = ea.PREVISTO

print(f"=== T-149: convergencia do expoente por dominio (exploratorio, pos-hoc) ===")
print(f"N={N:.0e}  X_MIN={X_MIN:.0e}\n")

primes = ea.sieve_primes(int(N**0.5) + 1)
x_grid = ea.log_grid(X_MIN, N, ea.NUM_X)
u_full = np.log(x_grid.astype(np.float64))
u_min, u_max = u_full.min(), u_full.max()

recortes = {
    "dominio_completo": (u_min, u_max),
    "metade_final": (u_min + (u_max - u_min) * 0.5, u_max),
    "terco_final": (u_min + (u_max - u_min) * (2 / 3), u_max),
}

resumo = []
for k in (2, 3, 4):
    free = ea.kfree_indicator(N, k, primes)
    Q = np.cumsum(free, dtype=np.int64)
    E_full = Q[x_grid].astype(np.float64) - x_grid.astype(np.float64) / ZETA[k]
    del Q, free
    print(f"--- k={k} (previsao 1/(2k) = {PREVISTO[k]:.4f}) ---")
    for nome, (lo, hi) in recortes.items():
        m = (u_full >= lo) & (u_full <= hi)
        sub_x, sub_E = x_grid[m], E_full[m]
        largura = min(1.5, (hi - lo) / 3)
        out = ea.medir_expoente(sub_E, sub_x, f"k={k} {nome}", [largura], min_count=12)
        r = out.get(largura)
        if r:
            resumo.append((k, nome, hi - lo, r["a"], r["r2"], r["n_janelas"], r["ci"][0] if r["ci"] else None, r["ci"][1] if r["ci"] else None))
    del E_full
    print()

print("--- Tabela-resumo (para o resultado.md) ---")
print(f"{'k':>2}  {'recorte':16s}  {'decadas_u':>9}  {'a':>8}  {'R2':>6}  {'n_jan':>5}  {'IC95_lo':>8}  {'IC95_hi':>8}  {'previsto':>9}")
for k, nome, largura_dominio, a, r2, n, ci_lo, ci_hi in resumo:
    ci_lo_s = f"{ci_lo:.4f}" if ci_lo is not None else "n/d"
    ci_hi_s = f"{ci_hi:.4f}" if ci_hi is not None else "n/d"
    print(f"{k:>2}  {nome:16s}  {largura_dominio:9.3f}  {a:8.4f}  {r2:6.4f}  {n:5d}  {ci_lo_s:>8}  {ci_hi_s:>8}  {PREVISTO[k]:9.4f}")

print(f"\n{time.time()-T0:.1f}s total")
