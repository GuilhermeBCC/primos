# -*- coding: utf-8 -*-
# research-meta
# id: research.labs.unificacao-fine-structure-alpha.expoente-amplitude-k-livre
# tipo_documento: evidencia.codigo
# estado_documental: ativo
# autoria: Guilherme Farias Lima
# criado_em: 2026-09-04
# atualizado_em: 2026-09-04
#
# Mede o expoente de amplitude do erro k-livre. E o objeto de T-149. ATENCAO: o controle DESTE arquivo esta errado (ponte browniana); o conserto esta em controle-expoente-bernoulli.py.
#
# PROVENIENCIA, e ela importa para quem for julgar: este gerador e do DONO, rodado depois de
# OP-591 ja estar em tarefa, e portanto NAO passou pelo rito de tres atores. O dono ja errou
# tres vezes nesta mesma linha nesta mesma sessao (busca de duplicata, sha256 dos pinos, e um
# controle com P=0,64 apresentado como decisivo). Quem usar isto deve REPRODUZIR, nao confiar.
"""
Fecha a fraqueza que OP-591 declarou: "a normalizacao x^{1/(2k)} foi ASSUMIDA, nao medida".

E relevante agora por um motivo novo: `lab.md` do LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA
normaliza por `E(e^u).e^{-u/2}`, isto e x^{1/2}. A teoria zeta(s)/zeta(2s) preve x^{1/4}.
Sao expoentes diferentes, e um dos dois esta errado.

METODO: |E(x)| tipicamente cresce como x^a. Mede-se `a` por regressao de log|E| contra log x,
em bins logaritmicos, usando a MEDIANA de |E| dentro de cada bin (robusta aos zeros de E, que
sao onde log|E| explode para -infinito). Feito para k=2,3,4 — a previsao muda com k
(a = 1/(2k) da 0,250 / 0,167 / 0,125), entao o teste e discriminante e nao so confirmatorio.

CONTROLE: o mesmo ajuste sobre um passeio aleatorio de mesma densidade tem de dar a = 0,5.
Se der, o metodo sabe medir expoente; se nao, o metodo esta quebrado e nada aqui vale.
"""
import numpy as np

N = 10**9
t = __import__("time").time()
lim = int(N**0.5) + 1
s = np.ones(lim + 1, dtype=bool); s[:2] = False
for i in range(2, int(lim**0.5) + 1):
    if s[i]: s[i*i::i] = False
PRIMES = [int(p) for p in np.flatnonzero(s)]
zeta = {2: np.pi**2/6.0, 3: 1.2020569031595943, 4: np.pi**4/90.0}


def expoente(E, x, nbins=60, rotulo=""):
    u = np.log(x)
    bins = np.linspace(u.min(), u.max(), nbins + 1)
    idx = np.digitize(u, bins) - 1
    us, ls = [], []
    for b in range(nbins):
        m = idx == b
        if m.sum() < 50: continue
        med = np.median(np.abs(E[m]))
        if med <= 0: continue
        us.append(u[m].mean()); ls.append(np.log(med))
    us, ls = np.array(us), np.array(ls)
    a, b0 = np.polyfit(us, ls, 1)
    res = ls - (a*us + b0)
    r2 = 1 - res.var()/ls.var()
    print(f"    {rotulo:28s} expoente medido a = {a:.4f}   R2 = {r2:.4f}   ({len(us)} bins)")
    return a


for k in (2, 3, 4):
    free = np.ones(N + 1, dtype=bool); free[0] = False
    for p in PRIMES:
        pk = p**k
        if pk > N: break
        free[pk::pk] = False
    Q = np.cumsum(free, dtype=np.int64)
    x = np.unique(np.exp(np.linspace(np.log(10**3), np.log(N), 1 << 20)).astype(np.int64))
    E = Q[x].astype(np.float64) - x/zeta[k]
    prev = 1.0/(2*k)
    print(f"\nk={k}  previsao da teoria: a = {prev:.4f}   (o lab usa a = 0.5000)")
    a = expoente(E, x.astype(np.float64), rotulo="k-livre real")
    print(f"    {'':28s} dist. da teoria {abs(a-prev):.4f}   dist. de 0.5 (o lab) {abs(a-0.5):.4f}"
          f"   -> {'TEORIA' if abs(a-prev)<abs(a-0.5) else 'LAB'} esta mais perto")
    if k == 2:
        rng = np.random.default_rng(11)
        fs = free.copy(); rng.shuffle(fs[1:])
        Qs = np.cumsum(fs, dtype=np.int64)
        Es = Qs[x].astype(np.float64) - x/zeta[k]
        print("    CONTROLE do metodo (passeio aleatorio de mesma densidade; tem de dar ~0.50):")
        expoente(Es, x.astype(np.float64), rotulo="embaralhado")
        del fs, Qs, Es
    del free, Q, E
print(f"\n{__import__('time').time()-t:.0f}s")
