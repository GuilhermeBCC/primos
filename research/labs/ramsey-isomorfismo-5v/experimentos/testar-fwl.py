# -*- coding: utf-8 -*-
# research-meta
# id: research.labs.ramsey-isomorfismo-5v.experimentos.testar-fwl
# tipo_documento: evidencia.codigo
# estado_documental: rascunho
# autoria: Guilherme Farias Lima
# criado_em: 2026-11-08
# atualizado_em: 2026-11-08
#
# Testa o FWL (C-089) de research/tarefas/T-144/outbox/codigo/fractal_wl_m8.py: invariancia a renomeacao,
# completude em pares CFI e custo. Rodado em chat (pedido do Guilherme, 2026-11-08), fora do rito de tres atores.
# Comando: py -3.11 -I research/labs/ramsey-isomorfismo-5v/experimentos/testar-fwl.py research/tarefas/T-144/outbox/codigo
"""Testa o FWL de research/tarefas/T-144/outbox/codigo/fractal_wl_m8.py.
Uso: py -3.11 -I testar_fwl.py <pasta-do-codigo>
Teste A (correcao): mesmo grafo com vertices renomeados deve dar a MESMA assinatura.
Teste B (completude): pares NAO isomorfos conhecidos devem dar assinaturas DIFERENTES.
Teste C (custo): tempo por n.
"""
import sys, random, time, itertools
sys.path.insert(0, sys.argv[1])
from fractal_wl_m8 import fractal_weisfeiler_lehman_8 as fwl

def permutar(A, p):
    n = len(A); B = [[0]*n for _ in range(n)]
    for i in range(n):
        for j in range(n):
            B[p[i]][p[j]] = A[i][j]
    return B

def aleatorio(n, prob, rng):
    A = [[0]*n for _ in range(n)]
    for i in range(n):
        for j in range(i+1, n):
            if rng.random() < prob: A[i][j] = A[j][i] = 1
    return A

def de_arestas(n, E):
    A = [[0]*n for _ in range(n)]
    for i, j in E: A[i][j] = A[j][i] = 1
    return A

# ---------- grafos conhecidos ----------
def rook44():  # L2(4) = K4 x K4
    V = [(a, b) for a in range(4) for b in range(4)]
    E = [(i, j) for i in range(16) for j in range(i+1, 16)
         if V[i][0] == V[j][0] or V[i][1] == V[j][1]]
    return de_arestas(16, E)

def shrikhande():  # Cayley em Z4xZ4, geradores +-(0,1),+-(1,0),+-(1,1)
    V = [(a, b) for a in range(4) for b in range(4)]
    S = {(0,1),(0,3),(1,0),(3,0),(1,1),(3,3)}
    E = [(i, j) for i in range(16) for j in range(i+1, 16)
         if ((V[i][0]-V[j][0]) % 4, (V[i][1]-V[j][1]) % 4) in S]
    return de_arestas(16, E)

def cfi(base_E, nb, torcido):
    """Construcao de Cai-Furer-Immerman sobre grafo base 3-regular (versao padrao).
    Para cada vertice v de grau 3: 4 vertices 'meio' (subconjuntos pares de suas arestas)
    e, por aresta incidente e, dois vertices a(v,e,0), a(v,e,1).
    meio S liga a a(v,e,1) se e em S, senao a a(v,e,0).
    Aresta e=(u,v): liga a(u,e,i)-a(v,e,i); se torcida, a(u,e,i)-a(v,e,1-i)."""
    inc = {v: [k for k, e in enumerate(base_E) if v in e] for v in range(nb)}
    idx = {}
    def novo(key):
        if key not in idx: idx[key] = len(idx)
        return idx[key]
    E = []
    for v in range(nb):
        es = inc[v]
        for r in range(0, len(es)+1, 2):
            for S in itertools.combinations(es, r):
                m = novo(('m', v, S))
                for e in es:
                    E.append((m, novo(('a', v, e, 1 if e in S else 0))))
    for k, (u, v) in enumerate(base_E):
        for i in (0, 1):
            j = 1 - i if (torcido and k == 0) else i
            E.append((novo(('a', u, k, i)), novo(('a', v, k, j))))
    return de_arestas(len(idx), E)

def k33():
    return [(i, j) for i in range(3) for j in range(3, 6)]
def prisma():
    return [(0,1),(1,2),(2,0),(3,4),(4,5),(5,3),(0,3),(1,4),(2,5)]
def petersen():
    return [(i,(i+1)%5) for i in range(5)] + [(5+i,5+(i+2)%5) for i in range(5)] + [(i,5+i) for i in range(5)]

def main():
    rng = random.Random(20261108)
    print("=== Teste A: mesmo grafo, nomes trocados (deve dar SEMPRE igual) ===")
    for n in (8, 9, 10, 12, 16, 20):
        falhas = 0; tot = 200
        for _ in range(tot):
            A = aleatorio(n, 0.5, rng)
            p = list(range(n)); rng.shuffle(p)
            if fwl(A) != fwl(permutar(A, p)): falhas += 1
        print(f"A | n={n} | grafos={tot} | assinatura_mudou_so_de_renomear={falhas}")
    for nome, A in (("rook44", rook44()), ("shrikhande", shrikhande())):
        n = len(A); f = 0
        for _ in range(100):
            p = list(range(n)); rng.shuffle(p)
            if fwl(A) != fwl(permutar(A, p)): f += 1
        print(f"A | {nome} | renomeacoes=100 | assinatura_mudou={f}")

    print("=== Teste B: pares NAO isomorfos (deve dar SEMPRE diferente) ===")
    print(f"B | rook44 vs shrikhande (ordem original) | iguais={fwl(rook44()) == fwl(shrikhande())}")
    # versao 'justa': comparar as melhores chances -> conjunto de assinaturas sob renomeacoes
    for nome, (E, nb) in (("K33", (k33(), 6)), ("prisma", (prisma(), 6)), ("petersen", (petersen(), 10))):
        G0, G1 = cfi(E, nb, False), cfi(E, nb, True)
        n = len(G0)
        s0 = {fwl(permutar(G0, rng.sample(range(n), n))) for _ in range(50)}
        s1 = {fwl(permutar(G1, rng.sample(range(n), n))) for _ in range(50)}
        print(f"B | CFI({nome}) | n={n} | assinaturas_distintas_G0={len(s0)} G1={len(s1)} | comuns={len(s0 & s1)}")

    print("=== Teste C: tempo (grafo aleatorio p=0.5) ===")
    for n in (50, 100, 200, 400):
        A = aleatorio(n, 0.5, rng)
        t = time.perf_counter(); fwl(A); dt = time.perf_counter() - t
        print(f"C | n={n} | segundos={dt:.3f}")

main()
