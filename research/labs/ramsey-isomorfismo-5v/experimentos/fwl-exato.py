# -*- coding: utf-8 -*-
# research-meta
# id: research.labs.ramsey-isomorfismo-5v.experimentos.fwl-exato
# tipo_documento: evidencia.codigo
# estado_documental: rascunho
# autoria: Guilherme Farias Lima
# criado_em: 2026-11-09
# atualizado_em: 2026-11-09
#
# Correcao do FWL (C-089) pedida pelo Guilherme em 2026-11-09, em chat, fora do rito de tres atores.
# Duas camadas:
#  1. FWL invariante: o rotulo inicial do vertice v usa a bola fechada N[v] INTEIRA (nao 8 vertices escolhidos
#     por indice) - multiconjunto dos descritores Local(e)=(c,d1,d2,n11,n00) calculados dentro da bola - e depois
#     refinamento de cores (1-WL) ate estabilizar. Polinomial. Responde certo quando diz "diferentes";
#     quando diz "iguais" pode errar (pares CFI).
#  2. Busca exata (individualizacao-refinamento com retrocesso): fixa um vertice de G, tenta cada candidato de H
#     da mesma cor, refina, repete. Sempre certa. Custo: pode crescer exponencialmente no pior caso.
# Comando: py -3.11 -I research/labs/ramsey-isomorfismo-5v/experimentos/fwl-exato.py
import sys, random, time, itertools
from collections import Counter

# ---------------- camada 1: FWL invariante ----------------
def rotulo_bola(A, v):
    bola = [v] + [u for u in range(len(A)) if A[v][u]]
    k = len(bola)
    grau = [sum(A[bola[i]][bola[j]] for j in range(k) if j != i) for i in range(k)]
    desc = Counter()
    for i in range(k):
        for j in range(i + 1, k):
            a, b = bola[i], bola[j]
            n11 = n00 = 0
            for t in range(k):
                if t == i or t == j: continue
                w = bola[t]
                if A[a][w] and A[b][w]: n11 += 1
                elif not A[a][w] and not A[b][w]: n00 += 1
            d1, d2 = sorted((grau[i], grau[j]))
            # o centro e marcado: descritor de aresta que toca o centro e diferente
            desc[(i == 0, A[a][b], d1, d2, n11, n00)] += 1
    return (k, tuple(sorted(desc.items())))

def refinar(grafos, cores):
    """1-WL conjunto sobre varios grafos: mesma tabela de cores para todos (comparavel entre eles)."""
    viz = [[[u for u in range(len(A)) if A[v][u]] for v in range(len(A))] for A in grafos]
    while True:
        sigs = [[(c[v], tuple(sorted(c[u] for u in viz[g][v]))) for v in range(len(c))] for g, c in enumerate(cores)]
        tabela = {s: i for i, s in enumerate(sorted({s for sg in sigs for s in sg}))}
        novas = [[tabela[s] for s in sg] for sg in sigs]
        if len(tabela) == len(set(x for c in cores for x in c)):
            return novas
        cores = novas

def cores_iniciais(grafos):
    rot = [[rotulo_bola(A, v) for v in range(len(A))] for A in grafos]
    tabela = {r: i for i, r in enumerate(sorted({r for rg in rot for r in rg}))}
    return [[tabela[r] for r in rg] for rg in rot]

def fwl_invariante(A, B):
    """True = 'podem ser isomorfos' ; False = 'certamente NAO isomorfos'."""
    if len(A) != len(B): return False
    cA, cB = refinar([A, B], cores_iniciais([A, B]))
    return Counter(cA) == Counter(cB)

# ---------------- camada 2: busca exata ----------------
NOS = 0
def isomorfos(A, B, limite_nos=10**7):
    """Devolve (resposta, nos_da_busca). resposta: True/False exato, ou None se passou do limite."""
    global NOS
    NOS = 0
    if len(A) != len(B) or sum(map(sum, A)) != sum(map(sum, B)): return False, 0
    cA, cB = refinar([A, B], cores_iniciais([A, B]))
    r = _busca(A, B, cA, cB, limite_nos)
    return r, NOS

def _busca(A, B, cA, cB, limite):
    global NOS
    NOS += 1
    if NOS > limite: return None
    if Counter(cA) != Counter(cB): return False
    n = len(A)
    if len(set(cA)) == n:  # discreta: so ha um mapa possivel; conferir arestas
        mapa = {v: cB.index(cA[v]) for v in range(n)}
        return all(A[i][j] == B[mapa[i]][mapa[j]] for i in range(n) for j in range(i + 1, n))
    cnt = Counter(cA)
    alvo = min((c for c in cnt if cnt[c] > 1), key=lambda c: (cnt[c], c))
    v = cA.index(alvo)
    nova = max(max(cA), max(cB)) + 1
    viu_limite = False
    for w in [u for u in range(n) if cB[u] == alvo]:
        a, b = cA[:], cB[:]
        a[v] = nova; b[w] = nova
        a, b = refinar([A, B], [a, b])
        r = _busca(A, B, a, b, limite)
        if r: return True
        if r is None: viu_limite = True
    return None if viu_limite else False

# ---------------- grafos de teste ----------------
def permutar(A, p):
    n = len(A); B = [[0] * n for _ in range(n)]
    for i in range(n):
        for j in range(n): B[p[i]][p[j]] = A[i][j]
    return B

def aleatorio(n, prob, rng):
    A = [[0] * n for _ in range(n)]
    for i in range(n):
        for j in range(i + 1, n):
            if rng.random() < prob: A[i][j] = A[j][i] = 1
    return A

def de_arestas(n, E):
    A = [[0] * n for _ in range(n)]
    for i, j in E: A[i][j] = A[j][i] = 1
    return A

def rook44():
    V = [(a, b) for a in range(4) for b in range(4)]
    return de_arestas(16, [(i, j) for i in range(16) for j in range(i + 1, 16) if V[i][0] == V[j][0] or V[i][1] == V[j][1]])

def shrikhande():
    V = [(a, b) for a in range(4) for b in range(4)]
    S = {(0, 1), (0, 3), (1, 0), (3, 0), (1, 1), (3, 3)}
    return de_arestas(16, [(i, j) for i in range(16) for j in range(i + 1, 16) if ((V[i][0] - V[j][0]) % 4, (V[i][1] - V[j][1]) % 4) in S])

def cfi(base_E, nb, torcido):
    inc = {v: [k for k, e in enumerate(base_E) if v in e] for v in range(nb)}
    idx = {}
    def novo(key):
        if key not in idx: idx[key] = len(idx)
        return idx[key]
    E = []
    for v in range(nb):
        es = inc[v]
        for r in range(0, len(es) + 1, 2):
            for S in itertools.combinations(es, r):
                m = novo(('m', v, S))
                for e in es: E.append((m, novo(('a', v, e, 1 if e in S else 0))))
    for k, (u, v) in enumerate(base_E):
        for i in (0, 1):
            j = 1 - i if (torcido and k == 0) else i
            E.append((novo(('a', u, k, i)), novo(('a', v, k, j))))
    return de_arestas(len(idx), E)

BASES = {
    "K33": ([(i, j) for i in range(3) for j in range(3, 6)], 6),
    "prisma": ([(0, 1), (1, 2), (2, 0), (3, 4), (4, 5), (5, 3), (0, 3), (1, 4), (2, 5)], 6),
    "petersen": ([(i, (i + 1) % 5) for i in range(5)] + [(5 + i, 5 + (i + 2) % 5) for i in range(5)] + [(i, 5 + i) for i in range(5)], 10),
    "cubo": ([(a, a ^ (1 << b)) for a in range(8) for b in range(3) if a < a ^ (1 << b)], 8),
}

def forca_bruta(A, B):
    n = len(A)
    return any(all(A[i][j] == B[p[i]][p[j]] for i in range(n) for j in range(i + 1, n)) for p in itertools.permutations(range(n)))

def main():
    rng = random.Random(20261109)
    print("=== 1. renomear (camada 1 deve dizer 'podem ser iguais'; camada 2 deve achar o isomorfismo) ===")
    for n in (9, 12, 16, 20, 30):
        f1 = f2 = 0
        for _ in range(100):
            A = aleatorio(n, 0.5, rng); B = permutar(A, rng.sample(range(n), n))
            if not fwl_invariante(A, B): f1 += 1
            if isomorfos(A, B)[0] is not True: f2 += 1
        print(f"1 | n={n} | pares=100 | erro_camada1={f1} | erro_camada2={f2}")
    for nome, G in (("rook44", rook44()), ("shrikhande", shrikhande())):
        n = len(G); f1 = f2 = 0
        for _ in range(50):
            B = permutar(G, rng.sample(range(n), n))
            if not fwl_invariante(G, B): f1 += 1
            if isomorfos(G, B)[0] is not True: f2 += 1
        print(f"1 | {nome} | renomeacoes=50 | erro_camada1={f1} | erro_camada2={f2}")

    print("=== 2. contra forca bruta (n=7, pares aleatorios com mesmo numero de arestas) ===")
    tot = err = iso = 0
    while tot < 300:
        A = aleatorio(7, 0.5, rng)
        # metade dos pares: B = A renomeado e com UMA aresta trocada de lugar (quase igual, mesma contagem)
        B = permutar(A, rng.sample(range(7), 7))
        if rng.random() < 0.5:
            sim = [(i, j) for i in range(7) for j in range(i + 1, 7) if B[i][j]]
            nao = [(i, j) for i in range(7) for j in range(i + 1, 7) if not B[i][j]]
            if not sim or not nao: continue
            (a, b), (c, d) = rng.choice(sim), rng.choice(nao)
            B[a][b] = B[b][a] = 0; B[c][d] = B[d][c] = 1
        tot += 1; fb = forca_bruta(A, B); iso += fb
        if isomorfos(A, B)[0] != fb: err += 1
        if (not fwl_invariante(A, B)) and fb: err += 1  # camada 1 nunca pode dizer 'diferentes' de iguais
    print(f"2 | pares=300 | isomorfos_pela_forca_bruta={iso} | discordancias={err}")

    print(f"=== 3. rook44 vs shrikhande === camada1_podem_ser_iguais={fwl_invariante(rook44(), shrikhande())} | camada2={isomorfos(rook44(), shrikhande())}")

    print("=== 4. pares CFI (G0 x G1 nao isomorfos; G0 x G0 renomeado isomorfos) ===")
    for nome, (E, nb) in BASES.items():
        G0, G1 = cfi(E, nb, False), cfi(E, nb, True); n = len(G0)
        P = permutar(G1, rng.sample(range(n), n))
        t = time.perf_counter(); r01 = isomorfos(G0, P); t01 = time.perf_counter() - t
        t = time.perf_counter(); r00 = isomorfos(G0, permutar(G0, rng.sample(range(n), n))); t00 = time.perf_counter() - t
        print(f"4 | CFI({nome}) | n={n} | camada1_G0xG1={fwl_invariante(G0, P)} | camada2_G0xG1={r01[0]} nos={r01[1]} s={t01:.2f} | camada2_G0xG0={r00[0]} nos={r00[1]} s={t00:.2f}")

    print("=== 5. crescimento: CFI sobre prisma C_k x K2 (pares NAO isomorfos), nos da busca ===")
    for k in range(3, 9):
        E = [(i, (i + 1) % k) for i in range(k)] + [(k + i, k + (i + 1) % k) for i in range(k)] + [(i, k + i) for i in range(k)]
        G0, G1 = cfi(E, 2 * k, False), cfi(E, 2 * k, True); n = len(G0)
        t = time.perf_counter(); r = isomorfos(G0, permutar(G1, rng.sample(range(n), n)), limite_nos=200000); dt = time.perf_counter() - t
        print(f"5 | k={k} | n={n} | resposta={r[0]} | nos={r[1]} | s={dt:.2f}")

main()
