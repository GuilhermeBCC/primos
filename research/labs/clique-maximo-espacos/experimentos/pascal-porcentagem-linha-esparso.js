// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.pascal-porcentagem-linha-esparso
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-29
// atualizado_em: 2026-11-29

// F21: a linha inteira L_e de toda aresta, para grafo esparso.
// Pedido do Guilherme (2026-11-29): "agora deixe mais barata que a lista tambem no esparso".
//
// Por que F20 (pascal-porcentagem-linha-barata.js, relatorio §15) perde no esparso: as consultas sao as mesmas
// da LISTA, mas cada clique pequeno vira uma escrita em cada aresta dele, e a resposta tem mais numeros do que
// a LISTA escreve (1 por clique). F21 mexe nas duas coisas:
//   (1) os niveis 0, 1 e 2 da linha nao passam por folha: cada consulta que acha um triangulo ou um K4 ANOTA a
//       descoberta nas arestas dele (3 ou 6 anotacoes), e no fim cada aresta escreve L[0]=1, L[1] e L[2] uma vez so.
//       Anotar nao e consulta nem escrita de coeficiente; e o mesmo tipo de passo que a LISTA da ao guardar o
//       vertice achado na lista do filho ("novo.push"), que o modelo do §14 nao cobra.
//   (2) a ordem dos vertices: F21 pode trocar a ordem natural pela ordem de grau crescente. Ela escolhe a ordem com
//       MENOS pares a consultar no 2o nivel (soma de C(d+(u),2)), conta que sai das listas de vizinhos ja lidas.
//       Ordenar tambem nao e consulta nem escrita; a tabela mostra o custo com e sem cobrar n por isso.
// Niveis >= 3 (cliques de 5 ou mais): arvore de F19 sobre os candidatos do triangulo, folhas de Pascal repartidas
// pelas arestas, so os termos de grau >= 3.
//
// Consultas de F21 na ordem escolhida = as da LISTA nessa ordem ate o 3o nivel (mesmos pares).
//
// Modelos de custo:
//   modelo do §14 (o das tabelas anteriores): 1 por consulta de adjacencia, 1 por coeficiente escrito.
//   modelo estrito: alem disso, 1 por anotacao e 1 por vertice guardado em lista, nos DOIS (na LISTA, 1 por "novo.push").
//
// Uso: node pascal-porcentagem-linha-esparso.js [ns=7,10,15,20,25] [ps=0.1,0.2,0.3,0.5,0.8] [grafos=100] [seed=1]
//      node pascal-porcentagem-linha-esparso.js exaustivo [N=7]
// Mesmos grafos dos outros scripts pascal-porcentagem-* (mesmo gerador, mesma semente por linha).

if (process.argv[2] === 'exaustivo') process.env.EXAUSTIVO = process.argv[3] ?? '7';
const ns = (process.env.EXAUSTIVO ? '' : process.argv[2] ?? '7,10,15,20,25').split(',').map(Number);
const ps = (process.argv[3] ?? '0.1,0.2,0.3,0.5,0.8').split(',').map(Number);
const G = +(process.argv[4] ?? 100);
const seed = +(process.argv[5] ?? 1);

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

// LISTA: copia de exato() de pascal-porcentagem-formas.js, mesmo custo. Tambem monta as linhas de referencia
// (fora do custo) e conta os "novo.push" (para o modelo estrito).
function lista(A) {
  const n = A.length; let passos = 0, guarda = 0, visitas = 0; const L = new Map();
  const rec = (cand, K) => {
    for (let i = 0; i < cand.length; i++) {
      passos++; visitas++;
      const v = cand[i], novo = [], K2 = [...K, v], k = K2.length;
      for (let a = 0; a < k; a++) for (let b = a + 1; b < k; b++) {
        const key = Math.min(K2[a], K2[b]) * n + Math.max(K2[a], K2[b]);
        let r = L.get(key); if (!r) L.set(key, r = []); while (r.length <= k - 2) r.push(0); r[k - 2]++;
      }
      for (let q = i + 1; q < cand.length; q++) { passos++; if (A[v][cand[q]]) { novo.push(cand[q]); guarda++; } }
      rec(novo, K2);
    }
  };
  rec([...Array(n).keys()], []);
  return { L, passos, visitas, estrito: passos + guarda };
}

const PASCAL = [[1]];
for (let k = 1; k <= 64; k++) { const r = [1]; for (let j = 1; j < k; j++) r.push(PASCAL[k - 1][j - 1] + PASCAL[k - 1][j]); r.push(1); PASCAL.push(r); }

// o nucleo de F21 numa ordem dada: A ja vem renumerado (vertice i = i-esimo da ordem)
function f21nucleo(A) {
  const n = A.length; let passos = 0, guarda = 0;
  const key = (x, y) => Math.min(x, y) * n + Math.max(x, y);
  const L = new Map(), t1 = new Map(), t2 = new Map();
  const anota = (m, k) => { m.set(k, (m.get(k) || 0) + 1); guarda++; };
  // 1o nivel: as mesmas consultas da LISTA; cada aresta achada escreve L[0] = 1
  const Np = [];
  for (let u = 0; u < n; u++) {
    const r = [];
    for (let w = u + 1; w < n; w++) { passos++; if (A[u][w]) { r.push(w); guarda++; L.set(key(u, w), [1]); passos++; } }
    Np.push(r);
  }
  // niveis >= 3: folha de Pascal, so os termos de grau >= 3
  const avisa = (x, y, s, b) => {
    const r = L.get(key(x, y));
    for (let j = 0; j <= b; j++) { const g = s + j; if (g < 3) continue; while (r.length <= g) r.push(0); r[g] += PASCAL[b][j]; passos++; }
  };
  const folha = (H, Q) => {
    const h = H.length, q = Q.length;
    for (let i = 0; i < h; i++) for (let k = i + 1; k < h; k++) avisa(H[i], H[k], h - 2, q);
    for (const y of H) for (const z of Q) avisa(y, z, h - 1, q - 1);
    for (let i = 0; i < q; i++) for (let k = i + 1; k < q; k++) avisa(Q[i], Q[k], h, q - 2);
  };
  const rec = (S, H, Q) => { // arvore de F19 (pivo com ate 1 ausente)
    if (H.length + Q.length + S.length < 5) return; // aqui nao cabe clique de 5
    if (S.length === 0) { folha(H, Q); return; }
    const p = S[0], Nq = [], aus = [];
    for (let i = 1; i < S.length; i++) { passos++; guarda++; if (A[p][S[i]]) Nq.push(S[i]); else aus.push(S[i]); }
    if (aus.length > 1) { rec(Nq, [...H, p], Q); rec(S.slice(1), H, Q); return; }
    rec(Nq, H, [...Q, p]);
    const fora = new Set([p]);
    for (const v of aus) {
      const C = [];
      for (const x of S) { if (x === v || fora.has(x)) continue; passos++; if (A[v][x]) { C.push(x); guarda++; } }
      rec(C, [...H, v], Q); fora.add(v);
    }
  };
  for (let a = 0; a < n; a++) {
    const S = Np[a];
    for (let i = 0; i < S.length; i++) {
      const b = S[i], P = [];
      // 2o nivel: as mesmas consultas da LISTA; cada sucesso e um triangulo {a,b,c}, anotado nas 3 arestas
      for (let j = i + 1; j < S.length; j++) {
        passos++;
        if (A[b][S[j]]) { const c = S[j]; P.push(c); guarda++; anota(t1, key(a, b)); anota(t1, key(a, c)); anota(t1, key(b, c)); }
      }
      // 3o nivel: as mesmas consultas da LISTA; cada sucesso e um K4, anotado nas 6 arestas
      for (let x = 0; x < P.length; x++) {
        const c = P[x], P3 = [];
        for (let y = x + 1; y < P.length; y++) {
          passos++;
          if (A[c][P[y]]) {
            const d = P[y]; P3.push(d); guarda++;
            for (const [u, v] of [[a, b], [a, c], [a, d], [b, c], [b, d], [c, d]]) anota(t2, key(u, v));
          }
        }
        if (P3.length >= 2) rec(P3, [a, b, c], []); // cliques de 5 ou mais
      }
    }
  }
  // fim: cada aresta escreve L[1] e L[2] uma vez
  for (const [k, t] of t1) { L.get(k)[1] = t; passos++; }
  for (const [k, t] of t2) { const r = L.get(k); while (r.length < 3) r.push(0); r[2] = t; passos++; }
  return { L, passos, estrito: passos + guarda };
}

// F21: escolhe a ordem (natural ou grau crescente) pela soma de C(d+(u),2), e roda o nucleo nela
function f21(A) {
  const n = A.length, grau = A.map(r => r.filter(Boolean).length);
  const ord = [...Array(n).keys()].sort((a, b) => grau[a] - grau[b] || a - b);
  const pos = Array(n); ord.forEach((v, i) => { pos[v] = i; });
  let wNat = 0, wGrau = 0;
  for (let u = 0; u < n; u++) {
    let dn = 0, dg = 0;
    for (let w = 0; w < n; w++) if (A[u][w]) { if (w > u) dn++; if (pos[w] > pos[u]) dg++; }
    wNat += dn * (dn - 1) / 2; wGrau += dg * (dg - 1) / 2;
  }
  if (wGrau >= wNat) { const r = f21nucleo(A); return { ...r, reordenou: false }; }
  const B = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, k) => A[ord[i]][ord[k]]));
  const r = f21nucleo(B), L = new Map();
  for (const [k, row] of r.L) { const x = ord[Math.floor(k / n)], y = ord[k % n]; L.set(Math.min(x, y) * n + Math.max(x, y), row); }
  return { L, passos: r.passos, estrito: r.estrito, reordenou: true, B };
}

const igualL = (X, Y) => {
  const corta = r => { const a = r.slice(); while (a.length && !a[a.length - 1]) a.pop(); return a; };
  if (X.size !== Y.size) return false;
  for (const [k, r] of X) { const s = Y.get(k); if (!s) return false; const a = corta(r), b = corta(s); if (a.length !== b.length || a.some((x, i) => x !== b[i])) return false; }
  return true;
};

if (process.env.EXAUSTIVO) {
  const N = +process.env.EXAUSTIVO; let tot = 0, errado = 0, abaixo = 0, igual = 0, acima = 0, pior = 0, piorG = null, abaixoN = 0, abaixoE = 0, abaixoM = 0;
  for (let n = 1; n <= N; n++) {
    const pares = []; for (let i = 0; i < n; i++) for (let k = i + 1; k < n; k++) pares.push([i, k]);
    for (let mask = 0; mask < 2 ** pares.length; mask++) {
      const A = Array.from({ length: n }, () => Array(n).fill(false));
      pares.forEach(([i, k], b) => { if (mask >> b & 1) A[i][k] = A[k][i] = true; });
      const Li = lista(A), F = f21(A); tot++;
      const LiM = F.reordenou ? lista(F.B) : Li; if (F.passos < LiM.passos) abaixoM++;
      if (!igualL(Li.L, F.L)) errado++;
      if (F.passos < Li.passos) abaixo++; else if (F.passos === Li.passos) igual++; else acima++;
      if (F.passos + (F.reordenou ? n : 0) < Li.passos) abaixoN++;
      if (F.estrito < Li.estrito) abaixoE++;
      const r = F.passos / Li.passos; if (r > pior) { pior = r; piorG = { n, ausentes: pares.filter((_, b) => !(mask >> b & 1)), LISTA: Li.passos, F21: F.passos }; }
    }
  }
  console.log(`exaustivo: todo grafo rotulado com 1 a ${N} vertices (${tot} grafos)`);
  console.log(`linhas erradas: ${errado}`);
  console.log(`modelo do §14: F21 abaixo da LISTA em ${abaixo}, igual em ${igual}, acima em ${acima}; pior razao F21/LISTA ${pior.toFixed(4)}; pior grafo ${JSON.stringify(piorG)}`);
  console.log(`cobrando n pela ordenacao quando reordena: abaixo em ${abaixoN}`);
  console.log(`modelo estrito: F21 abaixo da LISTA em ${abaixoE}`);
  console.log(`LISTA na MESMA ordem que F21 escolheu (modelo do §14): F21 abaixo em ${abaixoM}`);
  process.exit(0);
}

console.log(`F21 contra LISTA: ${G} grafos G(n,p) por linha, seed=${seed} (mesmos grafos dos outros scripts pascal-porcentagem-*)`);
console.log('F21 = niveis 0-2 por anotacao, niveis >= 3 por folhas de Pascal, ordem escolhida pela soma de C(d+,2)');
console.log('F21+n = cobrando n pela ordenacao nos grafos em que reordenou;  estrito = cobrando tambem anotacoes e listas, nos dois');
console.log('<LISTA = grafos com F21 abaixo da LISTA;  reord = grafos em que F21 trocou a ordem');
console.log('LISTA-mesma = a LISTA rodada na MESMA ordem que F21 escolheu (sem cobrar a ordenacao de nenhum dos dois);');
console.log('vis = visitas da LISTA (1 por clique);  saida = coeficientes nao nulos das linhas\n');
console.log('n   p       LISTA      F21    F21+n  LISTA/F21  <LISTA  <LISTA(+n)  reord | LISTA-estr  F21-estr  <LISTA-estr | LISTA-mesma  <LISTA-mesma      vis    saida | exatas');
let todas = true;
for (const n of ns) for (const p of ps) {
  const rand = rng(seed * 1000 + n * 10 + Math.round(p * 10));
  let pl = 0, pf = 0, pfn = 0, pe = 0, pfe = 0, ab = 0, abn = 0, abe = 0, reo = 0, ok = 0, pm = 0, abm = 0, vis = 0, sai = 0;
  for (let g = 0; g < G; g++) {
    const A = randomGraph(n, p, rand), Li = lista(A), F = f21(A), fn = F.passos + (F.reordenou ? n : 0);
    const LiM = F.reordenou ? lista(F.B) : Li; pm += LiM.passos; if (F.passos < LiM.passos) abm++;
    let nc = 0; for (const r of Li.L.values()) for (const x of r) if (x) nc++; sai += nc;
    vis += Li.visitas;
    pl += Li.passos; pf += F.passos; pfn += fn; pe += Li.estrito; pfe += F.estrito;
    if (F.passos < Li.passos) ab++; if (fn < Li.passos) abn++; if (F.estrito < Li.estrito) abe++; if (F.reordenou) reo++;
    if (igualL(Li.L, F.L)) ok++; else todas = false;
  }
  const f = (x, w = 9) => String(Math.round(x / G)).padStart(w);
  console.log(`${String(n).padEnd(3)} ${p.toFixed(2)} ${f(pl, 9)}${f(pf)}${f(pfn)}  ${(pl / pf).toFixed(3).padStart(8)}  ${String(ab).padStart(6)}  ${String(abn).padStart(10)}  ${String(reo).padStart(5)} | ${f(pe, 10)}${f(pfe, 10)}  ${String(abe).padStart(11)} | ${f(pm, 11)}  ${String(abm).padStart(11)} ${f(vis, 8)} ${f(sai, 8)} | ${ok}/${G}`);
}
console.log(`\ntodas as linhas exatas (F21 contra as linhas montadas pela LISTA, aresta por aresta): ${todas ? 'sim' : 'NAO'}`);
