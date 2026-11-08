// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.literatura-bbmc-grande
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-08
// Pedido do Guilherme: levar o teste das técnicas da literatura (literatura-bbmc-variantes.js) para grafos
// grandes. Mesmos 6 métodos, agora com conjuntos de várias palavras de 32 bits (Uint32Array), n sem limite.
// Unidade: cada operação sobre UMA palavra de 32 bits conta 1 (um AND de conjunto com W palavras conta W; a busca
// do menor/maior bit conta as palavras lidas). Relógio impresso só como pista (X12).
// Algoritmos de San Segundo, Nikolaev, Batsyn e Pardalos (Informatica, 2016) [LIDO — pp. 463–478, Alg. 1–8]
// [relato: páginas impressas no PDF, lido como imagem]; limiar k_min = |S_max| − |S| + 1 (ver literatura-2026-11-08.md §2).
// Uso: node literatura-bbmc-grande.js conferir
//      CAP=<ops> node literatura-bbmc-grande.js medir "n:p;n:p;..."
//      CAP=<ops> node literatura-bbmc-grande.js dimacs arq1.clq.b arq2.clq ...   (instâncias DIMACS, fora do repo)
function rng(sem) { let s = sem >>> 0 || 1; return () => ((s = (s ^ (s << 13)) >>> 0, s = (s ^ (s >>> 17)) >>> 0, s = (s ^ (s << 5)) >>> 0) / 4294967296); }
const CAP = Number(process.env.CAP || 2e8); class Teto extends Error {}
let ops = 0, W = 1;
const novo = () => new Uint32Array(W);
const copia = a => { ops += W; return a.slice(); };
const tira = (a, v) => { a[v >>> 5] &= ~(1 << (v & 31)); ops++; };
const poe = (a, v) => { a[v >>> 5] |= (1 << (v & 31)); ops++; };
const tem = (a, v) => (a[v >>> 5] >>> (v & 31)) & 1;
const e = (a, b) => { const o = new Uint32Array(W); for (let i = 0; i < W; i++) o[i] = a[i] & b[i]; ops += W; return o; };
const eNao = (a, b) => { for (let i = 0; i < W; i++) a[i] &= ~b[i]; ops += W; };       // a = a − b, no lugar
const vazio = a => { for (let i = 0; i < W; i++) { ops++; if (a[i]) return false; } return true; };
const menor = a => { for (let i = 0; i < W; i++) { ops++; const x = a[i]; if (x) return i * 32 + 31 - Math.clz32(x & -x); } return -1; };
const maior = a => { for (let i = W - 1; i >= 0; i--) { ops++; const x = a[i]; if (x) return i * 32 + 31 - Math.clz32(x); } return -1; };
const unico = a => { let c = 0, w = -1; for (let i = 0; i < W; i++) { ops++; const x = a[i]; if (x) { if (x & (x - 1) || c) return -2; c = 1; w = i * 32 + 31 - Math.clz32(x); } } return w; }; // −1 vazio, −2 ≥2
const eVazio3 = (a, b, c) => { for (let i = 0; i < W; i++) { ops++; if (a[i] & b[i] & c[i]) return false; } return true; };
const cheio = n => { const a = novo(); for (let v = 0; v < n; v++) poe(a, v); return a; };
function prep(n, adj, mdl) {
  let ordem;
  if (mdl) { const vivo = Array(n).fill(true), grau = adj.map(r => r.reduce((s, x) => s + x, 0)), fim = [];
    for (let t = 0; t < n; t++) { let m = -1; for (let v = 0; v < n; v++) if (vivo[v] && (m < 0 || grau[v] < grau[m])) m = v;
      vivo[m] = false; fim.push(m); for (let w = 0; w < n; w++) if (vivo[w] && adj[m][w]) grau[w]--; }
    ordem = fim.reverse(); }
  else ordem = [...Array(n).keys()].sort((a, b) => adj[b].reduce((s, x) => s + x, 0) - adj[a].reduce((s, x) => s + x, 0));
  W = Math.ceil(n / 32); return ordem.map(u => { const m = novo(); ordem.forEach((w, j) => { if (w !== u && adj[u][w]) m[j >>> 5] |= 1 << (j & 31); }); return m; });
}
// ---- nosso BBMC ----
function nosso(n, adj) { const N = prep(n, adj, false); let best = 0;
  const desce = (P, tam) => { if (ops > CAP) throw new Teto(); if (tam > best) best = tam;
    const vs = [], cor = []; const U = copia(P); let k = 0;
    while (!vazio(U)) { k++; const Q = copia(U); let v;
      while ((v = menor(Q)) >= 0) { eNao(Q, N[v]); tira(Q, v); tira(U, v); vs.push(v); cor.push(k); } }
    const R = copia(P);
    for (let i = vs.length - 1; i >= 0; i--) { if (tam + cor[i] <= best) return; const v = vs[i]; desce(e(R, N[v]), tam + 1); tira(R, v); } };
  desce(cheio(n), 0); return best; }
// ---- moldura padrão (Alg. 1–3) ----
function padrao(n, adj, recol) { const N = prep(n, adj, true); let best = 0;
  const doRecol = (v, C, kmin) => {
    for (let k1 = 1; k1 <= kmin - 2; k1++) { const w = unico(e(C[k1], N[v]));
      if (w >= 0) { for (let k2 = k1 + 1; k2 <= kmin - 1; k2++) if (vazio(e(C[k2], N[w]))) { poe(C[k1], v); tira(C[k1], w); poe(C[k2], w); return true; } }
      else if (w === -1) { poe(C[k1], v); return true; } }
    return false; };
  const upper = (Uv, kmin) => { const U = copia(Uv), C = [], L = [], cor = []; let k = 1;
    while (!vazio(U)) { const Q = copia(U), cls = novo(); let v;
      while ((v = menor(Q)) >= 0) { tira(Q, v); tira(U, v); if (k >= kmin && recol && doRecol(v, C, kmin)) continue; poe(cls, v); eNao(Q, N[v]); }
      C[k++] = cls; }
    for (let i = kmin; i < k; i++) { const x = copia(C[i]); let v; while ((v = menor(x)) >= 0) { tira(x, v); L.push(v); cor.push(i); } }
    return { L, cor }; };
  const refclq = (U, S, L, cor) => { if (ops > CAP) throw new Teto();
    for (let i = L.length - 1; i >= 0; i--) { const v = L[i]; if (S + cor[i] <= best) return;
      tira(U, v); const Uv = e(U, N[v]);
      if (!vazio(Uv)) { const r = upper(Uv, Math.max(best - S, 1)); refclq(Uv, S + 1, r.L, r.cor); }   // k_min = |Smax| − (S+1) + 1
      else if (S + 1 > best) best = S + 1; } };
  const D = Math.max(...N.map(m => { let c = 0; for (const x of m) { let y = x; while (y) { y &= y - 1; c++; } } return c; }));
  const L0 = [...Array(n).keys()]; refclq(cheio(n), 0, L0, L0.map(i => Math.min(i + 1, D + 1))); return best; }
// ---- moldura seletiva (Alg. 4–8) ----
function seletiva(n, adj, filtro) { const N = prep(n, adj, true); let best = 0;
  const fX = (v, C, km, F) => { for (let k1 = 1; k1 <= km - 1; k1++) { if (F.has(k1)) continue; const w = unico(e(C[k1], N[v]));
      if (w >= 0) for (let k2 = 1; k2 <= km - 1; k2++) { if (k2 === k1 || F.has(k2)) continue; if (eVazio3(C[k2], N[w], N[v])) { F.add(k1); F.add(k2); return true; } } }
    return false; };
  const fXR = (v, C, km, F) => { for (let k1 = 1; k1 <= km - 1; k1++) { if (F.has(k1)) continue; const w = unico(e(C[k1], N[v]));
      if (w >= 0) { for (let k2 = 1; k2 <= km - 1; k2++) { if (k2 === k1 || F.has(k2)) continue;
          if (!vazio(e(C[k2], N[w]))) { if (eVazio3(C[k2], N[w], N[v])) { F.add(k1); F.add(k2); return true; } }
          else { poe(C[k1], v); tira(C[k1], w); poe(C[k2], w); return true; } } }
      else if (w === -1) { poe(C[k1], v); return true; } }
    return false; };
  const upperS = (Uv, kmin) => { const U = copia(Uv), C = []; let k = 1;
    for (; k < kmin && !vazio(U); k++) { const Q = copia(U), cls = novo(); let v;
      while ((v = menor(Q)) >= 0) { poe(cls, v); eNao(Q, N[v]); tira(Q, v); tira(U, v); } C[k] = cls; }
    if (filtro && !vazio(U)) { const F = new Set(), x = copia(U); let v; const km = Math.min(kmin, k);
      while ((v = menor(x)) >= 0) { tira(x, v); if ((filtro === 'X' ? fX : fXR)(v, C, km, F)) tira(U, v); } }
    return U; };
  const refclqS = (U, S, L) => { if (ops > CAP) throw new Teto(); let v;
    while ((v = maior(L)) >= 0) { tira(L, v); tira(U, v); const Uv = e(U, N[v]);
      if (!vazio(Uv)) { const Lv = upperS(Uv, Math.max(best - S, 1)); if (!vazio(Lv)) refclqS(Uv, S + 1, Lv); }
      else if (S + 1 > best) best = S + 1; } };
  refclqS(cheio(n), 0, cheio(n)); return best; }
const metodos = { 'nosso BBMC': nosso, 'STD': (n, a) => padrao(n, a, false), 'STD+R': (n, a) => padrao(n, a, true),
  'SEL': (n, a) => seletiva(n, a, null), 'SEL+X': (n, a) => seletiva(n, a, 'X'), 'SEL+XR': (n, a) => seletiva(n, a, 'XR') };
const nomes = Object.keys(metodos);
function rodar(m, n, adj) { ops = 0; const t0 = Date.now(); try { const o = metodos[m](n, adj); return { o, ops, ms: Date.now() - t0 }; }
  catch (x) { if (x instanceof Teto) return { o: null, ops: Infinity, ms: Date.now() - t0 }; throw x; } }
const aleat = (n, p, s) => { const r = rng(s), a = [...Array(n)].map(() => Array(n).fill(0)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) a[i][j] = a[j][i] = 1; return a; };
function bruta(n, adj) { let best = 0; for (let S = 1; S < 2 ** n; S++) { const v = []; for (let i = 0; i < n; i++) if (S >> i & 1) v.push(i); if (v.length <= best) continue;
  let ok = true; for (let x = 0; x < v.length && ok; x++) for (let y = x + 1; y < v.length; y++) if (!adj[v[x]][v[y]]) { ok = false; break; } if (ok) best = v.length; } return best; }
if (process.argv[2] === 'conferir') {
  let ok = 0, tot = 0;
  for (let n = 2; n <= 16; n++) for (const p of [.3, .5, .7, .9]) for (let s = 0; s < 3; s++) { const a = aleat(n, p, n * 97 + s + p * 10), o = bruta(n, a); tot++; if (nomes.every(m => rodar(m, n, a).o === o)) ok++; }
  console.log('conferencia 1: os 6 metodos = forca bruta em', ok, 'de', tot, '(n=2..16)');
  let ig = 0, t2 = 0;
  for (const n of [33, 47, 64, 70, 96]) for (const p of [.5, .8]) { const a = aleat(n, p, n * 7 + p * 10); const r = nomes.map(m => rodar(m, n, a).o); t2++; if (new Set(r).size === 1) ig++; else console.log('DIVERGE', n, p, r); }
  console.log('conferencia 2: os 6 metodos concordam em', ig, 'de', t2, '(n=33..96, cruza fronteira de palavra)');
} else if (process.argv[2] === 'dimacs') {
  // Lê .clq (texto: linhas "e u v", vértices de 1 a n) ou .clq.b (binário DIMACS: 1ª linha = tamanho do preâmbulo;
  // preâmbulo com "p col n m"; depois, para cada linha i, (i >> 3) + 1 bytes com a parte j ≤ i da matriz, bit mais
  // alto primeiro). Imprime m lido, para conferir contra a tabela oficial (contents.tex).
  const fs = require('fs');
  const ler = arq => { const buf = fs.readFileSync(arq); let n = 0, m = 0, a;
    const nova = k => [...Array(k)].map(() => Array(k).fill(0));
    if (arq.endsWith('.b')) { const nl = buf.indexOf(10), L = Number(buf.slice(0, nl).toString()), pre = buf.slice(nl + 1, nl + 1 + L).toString();
      n = Number(/^p\s+\S+\s+(\d+)/m.exec(pre)[1]); a = nova(n); let q = nl + 1 + L;
      for (let i = 0; i < n; i++) { for (let j = 0; j <= i; j++) if (buf[q + (j >> 3)] & (128 >> (j & 7)) && i !== j) { if (!a[i][j]) m++; a[i][j] = a[j][i] = 1; } q += (i >> 3) + 1; }
    } else { for (const lin of buf.toString().split(/\r?\n/)) { const t = lin.trim().split(/\s+/);
        if (t[0] === 'p') { n = Number(t[2]); a = nova(n); } else if (t[0] === 'e') { const u = t[1] - 1, v = t[2] - 1; if (u !== v && !a[u][v]) { m++; a[u][v] = a[v][u] = 1; } } } }
    return { n, m, a }; };
  console.log('CAP =', CAP, '| arquivo | n | m lido | omega | ' + nomes.map(m => m + ' ops (ms)').join(' | ') + ' | melhor');
  for (const arq of process.argv.slice(3)) { const { n, m, a } = ler(arq); W = (n + 31) >>> 5; const r = nomes.map(x => rodar(x, n, a));
    const om = r.filter(x => x.o !== null).map(x => x.o); if (new Set(om).size > 1) console.log('DIVERGE', arq, om);
    const b = r.reduce((i, x, j) => x.ops < r[i].ops ? j : i, 0);
    console.log(`${require('path').basename(arq)} | ${n} | ${m} | ${om.length ? om[0] : '?'} | ${r.map(x => (x.ops === Infinity ? '>CAP' : x.ops) + ' (' + x.ms + ')').join(' | ')} | ${r[b].ops === Infinity ? '-' : nomes[b]}`); }
} else {
  const casos = (process.argv[3] || '100:0.9;150:0.7;200:0.5').split(';').map(s => s.split(':').map(Number));
  console.log('CAP =', CAP, '| n | p | omega | ' + nomes.map(m => m + ' ops (ms)').join(' | ') + ' | melhor');
  for (const [n, p] of casos) { const a = aleat(n, p, n * 31 + 1); const r = nomes.map(m => rodar(m, n, a));
    const om = r.filter(x => x.o !== null).map(x => x.o); if (new Set(om).size > 1) console.log('DIVERGE', n, p, om);
    const b = r.reduce((i, x, j) => x.ops < r[i].ops ? j : i, 0);
    console.log(`${n} | ${p} | ${om[0]} | ${r.map(x => (x.ops === Infinity ? '>CAP' : x.ops) + ' (' + x.ms + ')').join(' | ')} | ${nomes[b]}`); }
}
