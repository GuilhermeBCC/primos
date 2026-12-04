// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.pascal-porcentagem-linha-triangulos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30

// F23: a linha inteira de toda aresta, no MODELO ESTRITO, para grafos com MUITOS triangulos.
// Pedido do Guilherme (2026-11-30): "agora deixe mais barata tambem com muitos triangulos".
//
// F22 (pascal-porcentagem-linha-estrito.js) paga cada clique pequeno um por um: 3 por triangulo, 6 por K4; a LISTA paga 2
// mais as consultas.
// F23 troca isso, para os cliques de menor vertice a, pela arvore de F19 (pivo = 1o vertice de S, usado so com ate
// 1 ausente), com folhas de Pascal x^h (1+x)^q que avisam cada aresta delas (como F20, §15), tudo cobrado:
// consulta, vertice guardado (sucessos e o 1o ausente), e cada coeficiente escrito (graus >= 1; o grau 0 vem do 1o nivel).
// O passo da LISTA le S a partir do proximo indice, sem copia.
// JUN e uma variante de F23 em que cada no soma o polinomio das folhas abaixo,
//     G = soma, sobre as folhas abaixo, de x^(h_folha - h_no) (1+x)^(q_folha),
// e cada aresta recebe a soma de uma vez, no no em que o seu vertice mais tardio entra (em H ou em Q):
//   - v entra em H com (H,Q) e filho G_c:  (v,u), u em H, recebe x^(|H|-1) G_c;  (v,u), u em Q, recebe x^|H| G_c/(1+x);
//   - p entra em Q com (H,Q) e filho G_c:  (p,u), u em H, recebe x^(|H|-1) G_c/(1+x);  (p,u), u em Q, recebe x^|H| G_c/(1+x)^2.
// JUN foi o primeiro F23 desta secao e saiu PIOR que a versao por folha em todo caso medido; fica como coluna de comparacao.
//
// Modelo estrito, nas duas (relatorio §17a): 1 por consulta, 1 por vertice guardado, 1 por coeficiente escrito ou somado
// (inclusive somas de polinomios entre nos, divisoes por (1+x) e copia de uma linha da tabela de Pascal antes de alterar),
// e na LISTA 1 por clique visitado. A tabela de Pascal (64 linhas) e constante, nao depende do grafo, e nao e cobrada;
// ler uma linha dela para somar em outro polinomio e cobrado por coeficiente somado.
// As duas rodam na mesma ordem: a natural, e de novo as duas na de grau crescente (ordenacao nao cobrada de nenhuma).
//
// ORAC = para cada vertice a, o menor entre o custo de F22 e o de F23 (por folha) nos cliques de menor vertice a, medido rodando os dois.
// Nao e um metodo (o oraculo precisa rodar os dois); e o teto de qualquer regra que escolha entre os dois por vertice.
//
// Uso: node pascal-porcentagem-linha-triangulos.js [grafos=30] [seed=1]
//      node pascal-porcentagem-linha-triangulos.js exaustivo [N=7]

//      node pascal-porcentagem-linha-triangulos.js geom [ns=100] [rs=0.1,0.15,0.2] [grafos=10] [seed=2]   (so grafos geometricos)
const EXA = process.argv[2] === 'exaustivo' ? +(process.argv[3] ?? 7) : 0;
const GEOM = process.argv[2] === 'geom';
const ESTR = process.argv[2] === 'estruturados';
// F23_COMO_F22=1 (variavel de ambiente): recF cobra como a arvore de F22 (todo ausente guardado e a copia de S sem o pivo),
// para comparar F23 e F22 sob a MESMA cobranca da arvore (revisao de 2026-12-01).
const COMO22 = process.env.F23_COMO_F22 === '1';
//      node pascal-porcentagem-linha-triangulos.js estruturados   (grafos montados: completos, completos menos emparelhamento, unioes de cliques, multipartidos)
const G = EXA ? 0 : GEOM ? +(process.argv[5] ?? 10) : +(process.argv[2] ?? 30);
const seed = EXA ? 0 : GEOM ? +(process.argv[6] ?? 2) : +(process.argv[3] ?? 1);

function rng(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function randomGraph(n, p, rand) {
  const A = Array.from({ length: n }, () => Array(n).fill(false));
  for (let i = 0; i < n; i++) for (let k = i + 1; k < n; k++) if (rand() < p) A[i][k] = A[k][i] = true;
  return A;
}
// grafo geometrico aleatorio: n pontos no quadrado unitario, aresta se a distancia e menor que r (muitos triangulos com poucas arestas)
function rgg(n, r, rand) {
  const P = Array.from({ length: n }, () => [rand(), rand()]);
  const A = Array.from({ length: n }, () => Array(n).fill(false));
  for (let i = 0; i < n; i++) for (let k = i + 1; k < n; k++) { const dx = P[i][0] - P[k][0], dy = P[i][1] - P[k][1]; if (dx * dx + dy * dy < r * r) A[i][k] = A[k][i] = true; }
  return A;
}

// LISTA: copia de exato() de pascal-porcentagem-formas.js, como em pascal-porcentagem-linha-estrito.js.
function lista(A) {
  const n = A.length; let estrito = 0, tri = 0, vis = 0; const L = new Map();
  const rec = (cand, K) => {
    for (let i = 0; i < cand.length; i++) {
      estrito++; vis++;
      const v = cand[i], novo = [], K2 = [...K, v], k = K2.length;
      if (k === 3) tri++;
      for (let a = 0; a < k; a++) for (let b = a + 1; b < k; b++) {
        const key = Math.min(K2[a], K2[b]) * n + Math.max(K2[a], K2[b]);
        let r = L.get(key); if (!r) L.set(key, r = []); while (r.length <= k - 2) r.push(0); r[k - 2]++;
      }
      for (let q = i + 1; q < cand.length; q++) { estrito++; if (A[v][cand[q]]) { novo.push(cand[q]); estrito++; } }
      rec(novo, K2);
    }
  };
  rec([...Array(n).keys()], []);
  return { L, estrito, tri, vis };
}

const PASCAL = [[1]];
for (let k = 1; k <= 64; k++) { const r = [1]; for (let j = 1; j < k; j++) r.push(PASCAL[k - 1][j - 1] + PASCAL[k - 1][j]); r.push(1); PASCAL.push(r); }

// motor comum: 1o nivel (consulta, guarda, L[0]=1) e os dois modos por vertice
function motor(A) {
  const n = A.length; const st = { c: 0 };
  const key = (x, y) => Math.min(x, y) * n + Math.max(x, y);
  const L = new Map(); const Np = [];
  for (let u = 0; u < n; u++) { const r = []; for (let w = u + 1; w < n; w++) { st.c++; if (A[u][w]) { r.push(w); st.c++; L.set(key(u, w), [1]); st.c++; } } Np.push(r); }
  const soma = (x, y, j, v) => { const r = L.get(key(x, y)); while (r.length <= j) r.push(0); r[j] += v; st.c++; };

  // --- F22 (identico ao de pascal-porcentagem-linha-estrito.js): anotacao nos niveis 1-2, arvore de F19 por folhas para 5+
  const avisa = (x, y, s, b) => { const r = L.get(key(x, y)); for (let j = 0; j <= b; j++) { const g = s + j; if (g < 3) continue; while (r.length <= g) r.push(0); r[g] += PASCAL[b][j]; st.c++; } };
  const folha = (H, Q) => {
    const h = H.length, q = Q.length;
    for (let i = 0; i < h; i++) for (let k = i + 1; k < h; k++) avisa(H[i], H[k], h - 2, q);
    for (const y of H) for (const z of Q) avisa(y, z, h - 1, q - 1);
    for (let i = 0; i < q; i++) for (let k = i + 1; k < q; k++) avisa(Q[i], Q[k], h, q - 2);
  };
  const rec19 = (S, H, Q) => {
    if (H.length + Q.length + S.length < 5) return;
    if (S.length === 0) { folha(H, Q); return; }
    const p = S[0], Nq = [], aus = [];
    for (let i = 1; i < S.length; i++) { st.c++; st.c++; if (A[p][S[i]]) Nq.push(S[i]); else aus.push(S[i]); }
    if (aus.length > 1) { st.c += S.length - 1; rec19(Nq, [...H, p], Q); rec19(S.slice(1), H, Q); return; }
    rec19(Nq, H, [...Q, p]);
    const fora = new Set([p]);
    for (const v of aus) { const C = []; for (const x of S) { if (x === v || fora.has(x)) continue; st.c++; if (A[v][x]) { C.push(x); st.c++; } } rec19(C, [...H, v], Q); fora.add(v); }
  };
  const modoF22 = a => {
    const S = Np[a];
    for (let i = 0; i < S.length; i++) {
      const b = S[i], P = [];
      for (let j = i + 1; j < S.length; j++) { st.c++; if (A[b][S[j]]) { const x = S[j]; P.push(x); st.c++; soma(a, x, 1, 1); soma(b, x, 1, 1); } }
      if (P.length) soma(a, b, 1, P.length);
      let k4ab = 0;
      for (let x = 0; x < P.length; x++) {
        const y = P[x], P3 = [];
        for (let z = x + 1; z < P.length; z++) { st.c++; if (A[y][P[z]]) { const d = P[z]; P3.push(d); st.c++; for (const [u, v] of [[a, y], [a, d], [b, y], [b, d], [y, d]]) soma(u, v, 2, 1); } }
        if (P3.length) { k4ab += P3.length; st.c++; }
        if (P3.length >= 2) rec19(P3, [a, b, y], []);
      }
      if (k4ab) soma(a, b, 2, k4ab);
    }
  };

  // --- F23: arvore de F19 com soma por juncao
  const escreve = (x, y, sh, R) => { const r = L.get(key(x, y)); for (let j = 0; j < R.length; j++) { const g = sh + j; if (g < 1 || !R[j]) continue; while (r.length <= g) r.push(0); r[g] += R[j]; st.c++; } };
  const divide1x = R => { const out = Array(R.length - 1); let acc = 0; for (let j = 0; j < R.length - 1; j++) { acc = R[j] - acc; out[j] = acc; st.c++; } return out; };
  const proprio = Gp => (Gp.pascal ? (st.c += Gp.length, Gp.slice()) : Gp); // copia de linha da tabela antes de alterar: cobrada
  const somaEm = (dest, src, sh) => { for (let j = 0; j < src.length; j++) { while (dest.length <= j + sh) dest.push(0); dest[j + sh] += src[j]; st.c++; } };
  const folhaP = q => Object.assign(PASCAL[q].slice(), { pascal: true }); // referencia a tabela (slice so por seguranca do JS, nao cobrado)
  const rec23 = (S, i0, H, Q) => {
    if (i0 >= S.length) return folhaP(Q.length);
    const p = S[i0], Nq = []; let aus = 0, v1 = -1;
    for (let i = i0 + 1; i < S.length; i++) { st.c++; if (A[p][S[i]]) { Nq.push(S[i]); st.c++; } else { aus++; if (aus === 1) { v1 = S[i]; st.c++; } } }
    if (aus > 1) { // passo da LISTA: p entra em H; o resto segue sem p (lido a partir de i0+1, sem copia)
      const G1 = rec23(Nq, 0, [...H, p], Q), hc = H.length + 1;
      for (const u of H) escreve(p, u, hc - 2, G1);
      if (Q.length) { const D = divide1x(G1); for (const u of Q) escreve(p, u, hc - 1, D); }
      const Gn = proprio(rec23(S, i0 + 1, H, Q)); somaEm(Gn, G1, 1); return Gn;
    }
    // pivo: p entra em Q
    const G1 = rec23(Nq, 0, H, [...Q, p]);
    const D = divide1x(G1);
    for (const u of H) escreve(p, u, H.length - 1, D);
    if (Q.length) { const D2 = divide1x(D); for (const u of Q) escreve(p, u, H.length, D2); }
    if (aus === 1) { // o unico ausente v1 entra em H, sem p
      const C = [];
      for (let i = i0 + 1; i < S.length; i++) { const x = S[i]; if (x === v1) continue; st.c++; if (A[v1][x]) { C.push(x); st.c++; } }
      const G2 = rec23(C, 0, [...H, v1], Q), hc = H.length + 1;
      for (const u of H) escreve(v1, u, hc - 2, G2);
      if (Q.length) { const D3 = divide1x(G2); for (const u of Q) escreve(v1, u, hc - 1, D3); }
      const Gn = proprio(G1); somaEm(Gn, G2, 1); return Gn;
    }
    return G1;
  };
  const modoJUN = a => { rec23(Np[a], 0, [a], []); };
  // --- F23: arvore de F19 com folhas que avisam cada aresta (graus >= 1), S lido sem copia, ausente guardado so o 1o
  const avisaF = (x, y, s, b) => { const r = L.get(key(x, y)); for (let j = 0; j <= b; j++) { const g = s + j; if (g < 1) continue; while (r.length <= g) r.push(0); r[g] += PASCAL[b][j]; st.c++; } };
  const folhaF = (H, Q) => {
    const h = H.length, q = Q.length;
    for (let i = 0; i < h; i++) for (let k = i + 1; k < h; k++) avisaF(H[i], H[k], h - 2, q);
    for (const y of H) for (const z of Q) avisaF(y, z, h - 1, q - 1);
    for (let i = 0; i < q; i++) for (let k = i + 1; k < q; k++) avisaF(Q[i], Q[k], h, q - 2);
  };
  const recF = (S, i0, H, Q) => {
    const resto = S.length - i0;
    if (H.length + Q.length + resto < 3) return; // sem triangulo possivel: o grau 0 ja esta escrito
    if (resto === 0) { folhaF(H, Q); return; }
    const p = S[i0], Nq = []; let aus = 0, v1 = -1;
    for (let i = i0 + 1; i < S.length; i++) { st.c++; if (A[p][S[i]]) { Nq.push(S[i]); st.c++; } else { aus++; if (aus === 1 || COMO22) { if (aus === 1) v1 = S[i]; st.c++; } } }
    if (aus > 1) { if (COMO22) st.c += resto - 1; recF(Nq, 0, [...H, p], Q); recF(S, i0 + 1, H, Q); return; }
    recF(Nq, 0, H, [...Q, p]);
    if (aus === 1) {
      const C = [];
      for (let i = i0 + 1; i < S.length; i++) { const x = S[i]; if (x === v1) continue; st.c++; if (A[v1][x]) { C.push(x); st.c++; } }
      recF(C, 0, [...H, v1], Q);
    }
  };
  const modoF23 = a => { recF(Np[a], 0, [a], []); };
  return { n, st, L, modoF22, modoF23, modoJUN };
}
const roda = (A, modo) => { const m = motor(A); for (let a = 0; a < m.n; a++) m[modo](a); return { L: m.L, custo: m.st.c }; };
const oraculo = A => {
  let tot = motor(A).st.c;
  for (let a = 0; a < A.length; a++) {
    const x = []; for (const md of ['modoF22', 'modoF23']) { const m = motor(A), s = m.st.c; m[md](a); x.push(m.st.c - s); }
    tot += Math.min(...x);
  }
  return tot;
};

const igualL = (X, Y) => {
  const corta = r => { const a = r.slice(); while (a.length && !a[a.length - 1]) a.pop(); return a; };
  if (X.size !== Y.size) return false;
  for (const [k, r] of X) { const s = Y.get(k); if (!s) return false; const a = corta(r), b = corta(s); if (a.length !== b.length || a.some((x, i) => x !== b[i])) return false; }
  return true;
};
const ordemGrau = A => { const g = A.map(r => r.filter(Boolean).length); return [...A.keys()].sort((x, y) => g[x] - g[y] || x - y); };
const renumera = (A, ord) => Array.from({ length: A.length }, (_, i) => Array.from({ length: A.length }, (_, k) => A[ord[i]][ord[k]]));

if (ESTR) {
  const mk = (n, f) => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, k) => i !== k && f(i, k)));
  const casosE = [
    ['K12', mk(12, () => true)], ['K16', mk(16, () => true)], ['K20', mk(20, () => true)],
    ['K16 menos emparelhamento (= multipartido 2x8)', mk(16, (i, k) => (i >> 1) !== (k >> 1))],
    ['K20 menos emparelhamento', mk(20, (i, k) => (i >> 1) !== (k >> 1))],
    ['multipartido 4x4', mk(16, (i, k) => (i % 4) !== (k % 4))],
    ['multipartido 3x6', mk(18, (i, k) => (i % 6) !== (k % 6))],
    ['K10 + K10 (disjuntos)', mk(20, (i, k) => (i < 10) === (k < 10))],
    ['K8 + K8 + K8', mk(24, (i, k) => Math.floor(i / 8) === Math.floor(k / 8))],
    ['K5 x 4 (quatro K5 disjuntos)', mk(20, (i, k) => Math.floor(i / 5) === Math.floor(k / 5))],
  ];
  console.log('grafos montados, ordem natural: custo estrito');
  console.log('grafo | LISTA F22 F23 JUN | exatas');
  for (const [nome, A] of casosE) {
    const Li = lista(A), F = roda(A, 'modoF22'), Z = roda(A, 'modoF23'), J = roda(A, 'modoJUN');
    console.log(`${nome} | ${Li.estrito} ${F.custo} ${Z.custo} ${J.custo} | ${[F, Z, J].every(z => igualL(Li.L, z.L)) ? 'sim' : 'NAO'}`);
  }
  process.exit(0);
}

if (EXA) {
  let tot = 0, err22 = 0, err23 = 0, errJ = 0, ab = 0, ig = 0, ac = 0;
  for (let n = 1; n <= EXA; n++) {
    const pares = []; for (let i = 0; i < n; i++) for (let k = i + 1; k < n; k++) pares.push([i, k]);
    for (let mask = 0; mask < 2 ** pares.length; mask++) {
      const A = Array.from({ length: n }, () => Array(n).fill(false));
      pares.forEach(([i, k], b) => { if (mask >> b & 1) A[i][k] = A[k][i] = true; });
      const Li = lista(A), F = roda(A, 'modoF22'), Z = roda(A, 'modoF23'), J = roda(A, 'modoJUN'); tot++;
      if (!igualL(Li.L, J.L)) errJ++;
      if (!igualL(Li.L, F.L)) err22++; if (!igualL(Li.L, Z.L)) err23++;
      if (Z.custo < Li.estrito) ab++; else if (Z.custo === Li.estrito) ig++; else ac++;
    }
  }
  console.log(`exaustivo, ordem natural: todo grafo rotulado com 1 a ${EXA} vertices (${tot} grafos)`);
  console.log(`linhas erradas: F22 ${err22}, F23 ${err23}, JUN ${errJ}`);
  console.log(`F23 abaixo da LISTA estrita em ${ab}, igual em ${ig}, acima em ${ac}`);
  process.exit(0);
}

const casos = [];
if (GEOM) {
  for (const n of (process.argv[3] ?? '100').split(',').map(Number)) for (const rr of (process.argv[4] ?? '0.1,0.15,0.2').split(',').map(Number)) casos.push([`geom.   n=${n} r=${rr}`, n, r => rgg(n, rr, r)]);
} else {
  for (const n of [15, 20, 25]) for (const p of [0.3, 0.5, 0.7, 0.9]) casos.push([`G(n,p)  n=${n} p=${p}`, n, r => randomGraph(n, p, r)]);
  for (const n of [30, 50, 70]) for (const rr of [0.2, 0.3]) casos.push([`geom.   n=${n} r=${rr}`, n, r => rgg(n, rr, r)]);
}
if (COMO22) console.log('F23_COMO_F22=1: recF cobra todo ausente guardado e a copia de S sem o pivo, como a arvore de F22');
console.log(`F22 e F23 contra LISTA no MODELO ESTRITO: ${G} grafos por linha, seed=${seed}; T = triangulos, vis = cliques que a LISTA visita, saida = coeficientes nao nulos das linhas (medias)`);
console.log('nat = as tres na ordem natural; grau = as tres na de grau crescente; ORAC = teto de escolher F22/F23 por vertice (nao e metodo); JUN = variante de F23 com soma por juncao\n');
console.log('caso                  |      T      vis    saida | LISTA-nat  F22-nat  F23-nat  <L |  LISTA-grau F22-grau F23-grau ORAC-grau JUN-grau  <L | exatas');
let todas = true;
for (const [nome, n, gera] of casos) {
  const rand = rng(seed * 1000 + n);
  const s = Array(11).fill(0); let an = 0, ag = 0, ok = 0;
  for (let g = 0; g < G; g++) {
    const A = gera(rand), B = renumera(A, ordemGrau(A));
    const La = lista(A), Fa = roda(A, 'modoF22'), Za = roda(A, 'modoF23');
    const Lb = lista(B), Fb = roda(B, 'modoF22'), Zb = roda(B, 'modoF23'), Ob = oraculo(B), Jb = roda(B, 'modoJUN');
    let saida = 0; for (const r of La.L.values()) saida += r.filter(Boolean).length;
    [La.tri, La.estrito, Fa.custo, Za.custo, Lb.estrito, Fb.custo, Zb.custo, Ob, La.vis, saida, Jb.custo].forEach((v, i) => s[i] += v);
    if (Za.custo < La.estrito) an++; if (Zb.custo < Lb.estrito) ag++;
    if ([Fa, Za].every(z => igualL(La.L, z.L)) && [Fb, Zb, Jb].every(z => igualL(Lb.L, z.L))) ok++; else todas = false;
  }
  const f = (i, w = 9) => String(Math.round(s[i] / G)).padStart(w);
  console.log(`${nome.padEnd(21)} | ${f(0, 6)} ${f(8, 8)} ${f(9, 8)} | ${f(1, 9)}${f(2)}${f(3)} ${String(an).padStart(3)} | ${f(4, 11)}${f(5)}${f(6)}${f(7, 10)}${f(10, 9)} ${String(ag).padStart(3)} | ${ok}/${G}`);
}
console.log(`\ntodas as linhas exatas (F22 e F23 nas duas ordens, JUN na de grau, contra as linhas montadas pela LISTA): ${todas ? 'sim' : 'NAO'}`);
