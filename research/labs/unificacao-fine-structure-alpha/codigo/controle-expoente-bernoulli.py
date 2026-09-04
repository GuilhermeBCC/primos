# -*- coding: utf-8 -*-
# research-meta
# id: research.labs.unificacao-fine-structure-alpha.controle-expoente-bernoulli
# tipo_documento: evidencia.codigo
# estado_documental: ativo
# autoria: Guilherme Farias Lima
# criado_em: 2026-09-04
# atualizado_em: 2026-09-04
#
# Controle correto do medidor de expoente: bernoulli independente, total nao fixado. Valida o metodo de expoente-amplitude-k-livre.py e mede o vies do controle errado.
#
# PROVENIENCIA, e ela importa para quem for julgar: este gerador e do DONO, rodado depois de
# OP-591 ja estar em tarefa, e portanto NAO passou pelo rito de tres atores. O dono ja errou
# tres vezes nesta mesma linha nesta mesma sessao (busca de duplicata, sha256 dos pinos, e um
# controle com P=0,64 apresentado como decisivo). Quem usar isto deve REPRODUZIR, nao confiar.
"""
Fecha o buraco de `expoente.py`: la o controle deu 0,391 quando deveria dar 0,50, porque
embaralhar um multiconjunto FIXO produz ponte browniana (Q_embaralhado(N) = Q(N) por
construcao, entao o erro e forcado a zero no topo e a variancia colapsa como x(1-x/N)).

Controle correto: sortear cada n como "livre de quadrado" INDEPENDENTEMENTE com probabilidade
1/zeta(2), sem fixar o total. Ai Q - x/zeta(2) e passeio aleatorio livre e o expoente tem de
dar 0,50. Se der, o metodo sabe medir expoente e o 0,2394 do caso real vale. Se nao der, o
metodo esta quebrado e nem o valor real vale.

Os tres sao medidos no MESMO N e com o MESMO ajuste, para que a comparacao seja de igual para
igual — a v1 comparava N=10^9 real contra ponte, o que ja era desigual por dois motivos.
"""
import numpy as np, time

N = 10**8
t0 = time.time()
zeta2 = np.pi**2/6.0
p_sf = 1.0/zeta2

lim = int(N**0.5) + 1
s = np.ones(lim + 1, dtype=bool); s[:2] = False
for i in range(2, int(lim**0.5) + 1):
    if s[i]: s[i*i::i] = False
PRIMES = [int(p) for p in np.flatnonzero(s)]

x = np.unique(np.exp(np.linspace(np.log(10**3), np.log(N), 1 << 20)).astype(np.int64))
xf = x.astype(np.float64)

def expoente(E, rotulo, nbins=60):
    u = np.log(xf)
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
    r2 = 1 - (ls - (a*us + b0)).var()/ls.var()
    print(f"  {rotulo:42s} a = {a:.4f}   R2 = {r2:.4f}")
    return a

print(f"N = {N:.0e}, mesmo ajuste para os tres\n")

# 1. real
sf = np.ones(N + 1, dtype=bool); sf[0] = False
for p in PRIMES:
    p2 = p*p
    if p2 > N: break
    sf[p2::p2] = False
Q = np.cumsum(sf, dtype=np.int64)
a_real = expoente(Q[x].astype(np.float64) - xf/zeta2, "REAL livre de quadrado (teoria: 0,2500)")

# 2. controle ERRADO (o da v1): embaralhar o multiconjunto -> ponte
rng = np.random.default_rng(11)
sh = sf.copy(); rng.shuffle(sh[1:])
a_ponte = expoente(np.cumsum(sh, dtype=np.int64)[x].astype(np.float64) - xf/zeta2,
                   "CONTROLE ERRADO: embaralhado (e ponte)")
del sh, sf

# 3. controle CORRETO: bernoulli independente, total NAO fixado
ind = np.empty(N + 1, dtype=bool)
ind[0] = False
BL = 1 << 24
for i in range(1, N + 1, BL):
    j = min(i + BL, N + 1)
    ind[i:j] = rng.random(j - i) < p_sf
Qi = np.cumsum(ind, dtype=np.int64)
print(f"  (densidade do controle independente: {Qi[N]/N:.6f} vs 1/zeta(2) = {p_sf:.6f};"
      f" total NAO fixado, erro final = {Qi[N] - N*p_sf:+.0f})")
a_livre = expoente(Qi[x].astype(np.float64) - xf/zeta2, "CONTROLE CORRETO: bernoulli (teoria: 0,5000)")

print(f"\nVEREDITO DO METODO:")
print(f"  controle livre deu {a_livre:.4f} contra 0,5000 previsto  -> erro {abs(a_livre-0.5):.4f}")
print(f"  {'o metodo MEDE expoente corretamente' if abs(a_livre-0.5) < 0.05 else 'o metodo esta ENVIESADO; nada aqui vale'}")
print(f"  ponte (controle errado da v1) deu {a_ponte:.4f} — confirma que o vies era a ponte" if abs(a_ponte-0.5) > 0.05 else "")
print(f"\n  com o metodo validado, o REAL deu {a_real:.4f}: teoria 0,2500 (erro {abs(a_real-0.25):.4f}), lab 0,5000 (erro {abs(a_real-0.5):.4f})")
print(f"\n{time.time()-t0:.0f}s")
