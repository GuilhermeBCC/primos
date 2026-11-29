// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.pascal-porcentagem-linha-barata
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-29
// atualizado_em: 2026-11-29

// F20: a LINHA INTEIRA L_e de toda aresta (todos os niveis), gerando cada clique uma vez.
// Pedido do Guilherme (2026-11-29): "agora deixe a linha inteira da aresta mais barata que a lista".
//
// L_e[j] = cliques que contem a aresta e e mais j vertices (pascal-porcentagem-2026-11-28.md, §13).
// F18 (§13) calcula L_e aresta por aresta e conta cada k-clique em C(k,2) arestas.
// F20 usa a arvore de F19 (§14): cada clique cai em UMA folha (H presos, Q pivos), e a folha vale
// x^h (1+x)^q. A folha avisa cada aresta dela de uma vez:
//   aresta com os dois pontos em H:      x^(h-2) (1+x)^q
//   um ponto em H e outro em Q:          x^(h-1) (1+x)^(q-1)
//   os dois pontos em Q:                 x^h     (1+x)^(q-2)
// Ou seja: a aresta recebe x^s (1+x)^b, com b = quantos pivos sobram fora dela.
//   b = 0 ou 1: soma direto na linha (custo b+1).
//   b >= 2: soma 1 num contador (s,b) da aresta; no fim, cada aresta converte os contadores
//           (custo: o menor entre expandir cada contador, b+1 cada, e Horner em b).
// A raiz e o vertice u, com H = [u] e S = N+(u) (os vizinhos maiores que u). Clique de 1 vertice nao tem aresta.
//
// Duas arvores:
//   F20      = arvore de F19: pivo = o primeiro de S, so com ate 1 ausente; senao, o passo de LISTA.
//              Com ela vale passos(F20) <= passos(LISTA-linha) em todo grafo (prova no relatorio, §15).
//   F20-grau = arvore SCT de Jain e Seshadhri: pivo = vertice de maior grau em S; cada no le todos os pares de S
//              (como um no de LISTA le os pares dos candidatos). Sem garantia.
//
// Referencias de custo (mesmo modelo do §14: 1 por consulta de adjacencia, 1 por coeficiente escrito ou somado):
//   LISTA       = exato() de pascal-porcentagem-formas.js: 1 por consulta, 1 por clique visitado. Da so o total c_k.
//   LISTA-linha = a LISTA que entrega a linha inteira: cada clique visitado soma 1 na linha de cada uma das suas
//                 C(k,2) arestas. Custo = LISTA + soma dos C(k,2). E o jeito "lista" de ter as mesmas linhas.
//
// Uso: node pascal-porcentagem-linha-barata.js [ns=7,10,15,20,25] [ps=0.3,0.5,0.8] [grafos=100] [seed=1]
//      node pascal-porcentagem-linha-barata.js exaustivo [N=7]
// Mesmos grafos de pascal-porcentagem-formas.js e pascal-porcentagem-barato.js (mesmo gerador, mesma semente por linha).

if (process.argv[2] === 'exaustivo') process.env.EXAUSTIVO = process.argv[3] ?? '7';
const ns = (process.env.EXAUSTIVO ? '' : process.argv[2] ?? '7,10,15,20,25').split(',').map(Number);
const ps = (process.argv[3] ?? '0.3,0.5,0.8').split(',').map(Number);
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

// LISTA (copia de exato() de pascal-porcentagem-formas.js, mesmo custo). Tambem devolve as linhas de referencia,
// montadas FORA do custo, e soma dos C(k,2), que da o custo de LISTA-linha.
function lista(A) {
  const n = A.length; let passos = 0, incid = 0, cons = 0; const L = new Map();
  const rec = (cand, K) => {
    for (let i = 0; i < cand.length; i++) {
      passos++;
      const v = cand[i], novo = [], K2 = [...K, v], k = K2.length;
      for (let a = 0; a < k; a++) for (let b = a + 1; b < k; b++) {
        incid++;
        const key = Math.min(K2[a], K2[b]) * n + Math.max(K2[a], K2[b]);
        let r = L.get(key); if (!r) L.set(key, r = []); while (r.length <= k - 2) r.push(0); r[k - 2]++;
      }
      for (let q = i + 1; q < cand.length; q++) { passos++; cons++; if (A[v][cand[q]]) novo.push(cand[q]); }
      rec(novo, K2);
    }
  };
  rec([...Array(n).keys()], []);
  return { L, passos, cons, linha: passos + incid };
}

// LISTA so com o total (para n > 25, onde montar as linhas de referencia clique a clique e lento demais).
// O custo e o mesmo; LISTA-linha = LISTA + soma de c_k C(k,2), que nao precisa das linhas.
function listaLeve(A) {
  const n = A.length, c = Array(n + 1).fill(0); let passos = 0, cons = 0;
  const rec = (cand, k) => {
    for (let i = 0; i < cand.length; i++) {
      c[k + 1]++; passos++;
      const v = cand[i], novo = [];
      for (let q = i + 1; q < cand.length; q++) { passos++; cons++; if (A[v][cand[q]]) novo.push(cand[q]); }
      rec(novo, k + 1);
    }
  };
  rec([...Array(n).keys()], 0);
  let incid = 0; c.forEach((x, k) => { incid += x * k * (k - 1) / 2; });
  return { c, passos, cons, linha: passos + incid };
}
// confere linhas sem referencia clique a clique: soma das linhas no nivel j = c_{j+2} C(j+2,2)
const confereSoma = (L, c) => {
  const s = []; for (const r of L.values()) r.forEach((x, j) => { s[j] = (s[j] || 0) + x; });
  for (let k = 2; k < c.length; k++) if ((s[k - 2] || 0) !== c[k] * k * (k - 1) / 2) return false;
  return s.length <= Math.max(0, c.length - 2);
};

const PASCAL = [[1]];
for (let k = 1; k <= 64; k++) { const r = [1]; for (let j = 1; j < k; j++) r.push(PASCAL[k - 1][j - 1] + PASCAL[k - 1][j]); r.push(1); PASCAL.push(r); }

function f20(A, arvore = 'f19') {
  const n = A.length; let passos = 0, cons = 0;
  const R = new Map(), Cb = new Map(); // R: a linha; Cb: aresta -> b -> contadores por s (so b >= 2)
  const avisa = (x, y, s, b) => {
    const key = Math.min(x, y) * n + Math.max(x, y);
    if (b <= 1) { // direto: x^s (1+x)^b, b+1 coeficientes
      let r = R.get(key); if (!r) R.set(key, r = []); while (r.length <= s + b) r.push(0);
      r[s]++; if (b === 1) r[s + 1]++; passos += b + 1; return;
    }
    let m = Cb.get(key); if (!m) Cb.set(key, m = new Map()); let a = m.get(b); if (!a) m.set(b, a = []);
    while (a.length <= s) a.push(0); a[s]++; passos++;
  };
  const folha = (H, Q) => {
    const h = H.length, q = Q.length;
    for (let i = 0; i < h; i++) for (let k = i + 1; k < h; k++) avisa(H[i], H[k], h - 2, q);
    for (const y of H) for (const z of Q) avisa(y, z, h - 1, q - 1);
    for (let i = 0; i < q; i++) for (let k = i + 1; k < q; k++) avisa(Q[i], Q[k], h, q - 2);
  };
  const recF19 = (S, H, Q) => {
    if (S.length === 0) { folha(H, Q); return; }
    const p = S[0], Np = [], aus = [];
    for (let i = 1; i < S.length; i++) { passos++; cons++; if (A[p][S[i]]) Np.push(S[i]); else aus.push(S[i]); }
    if (aus.length > 1) { recF19(Np, [...H, p], Q); recF19(S.slice(1), H, Q); return; } // passo LISTA
    recF19(Np, H, [...Q, p]); // passo PIVO
    const fora = new Set([p]);
    for (const v of aus) {
      const C = [];
      for (const x of S) { if (x === v || fora.has(x)) continue; passos++; cons++; if (A[v][x]) C.push(x); }
      recF19(C, [...H, v], Q); fora.add(v);
    }
  };
  const recGrau = (S, H, Q) => {
    if (S.length === 0) { folha(H, Q); return; }
    const s = S.length, adj = Array.from({ length: s }, () => []);
    for (let i = 0; i < s; i++) for (let k = i + 1; k < s; k++) { passos++; cons++; if (A[S[i]][S[k]]) { adj[i].push(k); adj[k].push(i); } }
    let pi = 0; for (let i = 1; i < s; i++) if (adj[i].length > adj[pi].length) pi = i;
    const viz = new Set(adj[pi]);
    recGrau(adj[pi].map(i => S[i]), H, [...Q, S[pi]]);
    const fora = new Set([pi]);
    for (let i = 0; i < s; i++) {
      if (i === pi || viz.has(i)) continue;
      recGrau(adj[i].filter(k => !fora.has(k)).map(k => S[k]), [...H, S[i]], Q); fora.add(i);
    }
  };
  const rec = arvore === 'grau' ? recGrau : recF19;
  // a raiz: as mesmas consultas do 1o nivel de LISTA
  for (let u = 0; u < n; u++) {
    const Nu = []; for (let w = u + 1; w < n; w++) { passos++; cons++; if (A[u][w]) Nu.push(w); }
    rec(Nu, [u], []);
  }
  // fim: cada aresta converte os contadores b >= 2 em coeficientes
  for (const [key, m] of Cb) {
    let r = R.get(key); if (!r) R.set(key, r = []);
    let cExp = 0; for (const [b, a] of m) for (const c of a) if (c) cExp += b + 1;
    // Horner em b: t = cnt_bmax; t = t(1+x) + cnt_b, b = bmax-1 .. 2; t = t(1+x)^2; r += t
    const bmax = Math.max(...m.keys()); let t = [], cH = 0;
    const vezes1x = () => { t.push(0); for (let j = t.length - 1; j > 0; j--) t[j] += t[j - 1]; cH += t.length; };
    for (let b = bmax; b >= 2; b--) {
      if (b < bmax) vezes1x();
      const a = m.get(b); if (a) { while (t.length < a.length) t.push(0); a.forEach((c, j) => { if (c) { t[j] += c; cH++; } }); }
    }
    vezes1x(); vezes1x();
    while (r.length < t.length) r.push(0); t.forEach((c, j) => { r[j] += c; }); cH += t.length;
    passos += Math.min(cExp, cH);
  }
  return { L: R, passos, cons };
}

const igualL = (X, Y) => {
  const corta = r => { const a = r.slice(); while (a.length && !a[a.length - 1]) a.pop(); return a; };
  if (X.size !== Y.size) return false;
  for (const [k, r] of X) { const s = Y.get(k); if (!s) return false; const a = corta(r), b = corta(s); if (a.length !== b.length || a.some((x, i) => x !== b[i])) return false; }
  return true;
};
const tamanho = L => { let t = 0; for (const r of L.values()) { let k = r.length; while (k && !r[k - 1]) k--; t += k; } return t; };

if (process.argv[2] === 'partes') {
  // separa o custo em consultas e escritas: LISTA (consultas, visitas) e F20 (consultas, avisos das folhas + conversao)
  // uso: node pascal-porcentagem-linha-barata.js partes [ns] [ps] [grafos] [seed]
  const ns2 = (process.argv[3] ?? '15,25').split(',').map(Number), ps2 = (process.argv[4] ?? '0.3,0.5,0.8').split(',').map(Number);
  const G2 = +(process.argv[5] ?? 100), seed2 = +(process.argv[6] ?? 1);
  console.log(`custo separado, ${G2} grafos por linha, seed=${seed2} (os mesmos grafos da tabela principal)`);
  console.log('n   p     LISTA:consultas   visitas   F20:consultas   escritas    saida');
  for (const n of ns2) for (const p of ps2) {
    const rand = rng(seed2 * 1000 + n * 10 + Math.round(p * 10)); let lc = 0, lv = 0, fc = 0, fe = 0, ts = 0;
    for (let g = 0; g < G2; g++) {
      const A = randomGraph(n, p, rand), Li = listaLeve(A), F = f20(A, 'f19');
      lc += Li.cons; lv += Li.passos - Li.cons; fc += F.cons; fe += F.passos - F.cons; ts += tamanho(F.L);
    }
    const f = x => String(Math.round(x / G2)).padStart(10);
    console.log(`${String(n).padEnd(3)} ${p.toFixed(2)}  ${f(lc)}${f(lv)}      ${f(fc)} ${f(fe)} ${f(ts)}`);
  }
  process.exit(0);
}

if (process.env.EXAUSTIVO) {
  const N = +process.env.EXAUSTIVO; let tot = 0, errado = 0;
  const conta = {}; // nome -> [acima de LISTA-linha, pior razao contra LISTA-linha, grafo do pior, abaixo de LISTA]
  for (const nome of ['F20', 'F20-grau']) conta[nome] = [0, 0, null, 0];
  for (let n = 1; n <= N; n++) {
    const pares = []; for (let i = 0; i < n; i++) for (let k = i + 1; k < n; k++) pares.push([i, k]);
    for (let mask = 0; mask < 2 ** pares.length; mask++) {
      const A = Array.from({ length: n }, () => Array(n).fill(false));
      pares.forEach(([i, k], b) => { if (mask >> b & 1) A[i][k] = A[k][i] = true; });
      const Li = lista(A); tot++;
      for (const [nome, arv] of [['F20', 'f19'], ['F20-grau', 'grau']]) {
        const F = f20(A, arv); if (!igualL(Li.L, F.L)) errado++;
        const t = conta[nome], r = F.passos / Li.linha;
        if (F.passos > Li.linha) t[0]++;
        if (r > t[1]) { t[1] = r; t[2] = { n, ausentes: pares.filter((_, b) => !(mask >> b & 1)), 'LISTA-linha': Li.linha, F: F.passos }; }
        if (F.passos < Li.passos) t[3]++;
      }
    }
  }
  console.log(`exaustivo: todo grafo rotulado com 1 a ${N} vertices (${tot} grafos), ordem natural dos vertices`);
  console.log(`linhas erradas (F20 e F20-grau juntas): ${errado}`);
  for (const [nome, [ac, pior, g, ab]] of Object.entries(conta)) {
    console.log(`${nome.padEnd(8)} gastou mais que LISTA-linha em ${ac} grafos; pior razao ${nome}/LISTA-linha ${pior.toFixed(4)}; pior grafo ${JSON.stringify(g)}`);
    console.log(`${''.padEnd(8)} gastou menos que LISTA (so o total) em ${ab} de ${tot} grafos`);
  }
  process.exit(0);
}

console.log(`F20 contra LISTA: ${G} grafos G(n,p) por linha, seed=${seed} (mesmos grafos de pascal-porcentagem-formas.js)`);
console.log('LISTA = so o total c_k;  LISTA-linha = LISTA + 1 por (clique, aresta dele): a lista que entrega as mesmas linhas');
console.log('F20 = arvore de F19 (garantia: F20 <= LISTA-linha);  F20-grau = arvore SCT, pivo de maior grau (sem garantia)');
console.log('saida = coeficientes nao nulos das linhas (o que tem de ser escrito);  pior = maior F20/LISTA-linha num grafo');
console.log('acima = grafos com F20 > LISTA-linha;  <LISTA = grafos com F20 < LISTA (a que so da o total)\n');
console.log('n   p        LISTA  LISTA-linha        F20   F20-grau    saida   linha/F20  pior   acima   <LISTA  <LISTA(grau)  exatas');
let todas = true, acimaTot = 0, grafos = 0, piorTot = 0;
for (const n of ns) for (const p of ps) {
  const rand = rng(seed * 1000 + n * 10 + Math.round(p * 10));
  let pl = 0, pll = 0, pf = 0, pg = 0, ts = 0, ok = 0, pior = 0, acima = 0, ab = 0, abg = 0;
  for (let g = 0; g < G; g++) {
    const A = randomGraph(n, p, rand);
    const leve = n > 25, Li = leve ? listaLeve(A) : lista(A), F = f20(A, 'f19'), Fg = f20(A, 'grau');
    pl += Li.passos; pll += Li.linha; pf += F.passos; pg += Fg.passos; ts += tamanho(leve ? F.L : Li.L); grafos++;
    const certo = leve ? igualL(F.L, Fg.L) && confereSoma(F.L, Li.c) : igualL(Li.L, F.L) && igualL(Li.L, Fg.L);
    if (certo) ok++; else todas = false;
    pior = Math.max(pior, F.passos / Li.linha); if (F.passos > Li.linha) acima++;
    if (F.passos < Li.passos) ab++; if (Fg.passos < Li.passos) abg++;
  }
  acimaTot += acima; piorTot = Math.max(piorTot, pior);
  const f = x => String(Math.round(x / G)).padStart(10);
  console.log(`${String(n).padEnd(3)} ${p.toFixed(2)} ${f(pl)}   ${f(pll)} ${f(pf)} ${f(pg)} ${String(Math.round(ts / G)).padStart(8)}  ${(pll / pf).toFixed(2).padStart(9)}  ${pior.toFixed(3)}  ${String(acima).padStart(5)}  ${String(ab).padStart(6)}  ${String(abg).padStart(11)}   ${ok}/${G}`);
}
console.log(`\ntodas as linhas exatas: ${todas ? 'sim' : 'NAO'}`);
console.log('  (n <= 25: F20 e F20-grau iguais as linhas montadas pela LISTA, aresta por aresta;');
console.log('   n > 25: F20 igual a F20-grau, aresta por aresta, e a soma das linhas no nivel j igual a c_{j+2} C(j+2,2) da LISTA)');
console.log(`grafos em que F20 gastou mais que LISTA-linha: ${acimaTot} de ${grafos};  pior razao F20/LISTA-linha num grafo: ${piorTot.toFixed(3)}`);
