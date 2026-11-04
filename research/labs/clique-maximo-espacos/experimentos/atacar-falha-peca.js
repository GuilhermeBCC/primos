// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.atacar-falha-peca
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-03
// atualizado_em: 2026-11-03
// Pedido do Guilherme (2026-11-03): "encontrar a falha é o primeiro passo, agora o próximo é atacá-la de todos os lados".
// Falha de cl (maior peça P_uv = {u,v} ∪ N(u)∩N(v) que é clique): os rastros de fora cobrem todos os pares de cada
// clique máximo (falhas-sem-gemeos.js). Ataques, todos gerais (nenhum escolhe método por família ou densidade):
//   cl0     a leitura original (piso);
//   tri     peça de triângulo: P_abc = {a,b,c} ∪ N(a)∩N(b)∩N(c); falha só se os rastros cobrirem todos os TRIOS;
//   descasca  dentro de cada P_uv, tira o vértice com menos vizinhos na peça até sobrar clique (piso guloso);
//   prof d  peça dentro da peça: cl_d(S) = max_uv 2 + cl_{d-1}(N(u)∩N(v)∩S); d = ∞ é exato (todo clique com 2+
//           vértices tem uma aresta uv e o resto em N(u)∩N(v)) — é ramificação por aresta;
//   teto    max_uv 2 + cores gulosas de N(u)∩N(v) (teto correto: o resto do clique precisa de cores distintas);
//   cert    exato: piso = max(cl0, descasca); se piso = teto, acabou (certificado); senão roda prof ∞ começando no piso.
// Referência exata: BK com pivô (Tomita), mesma unidade de passo.
// Passo = uma operação de máscara (AND/OR/contagem) sobre uma palavra; conta-se nos laços.
// Mede por n: erro dos pisos (< ω), profundidade d mínima para ficar exato, % certificado, e passos MÉDIO e MÁXIMO
// (o critério do lab é o máximo). n = 7 vai inteiro; 8..11 por amostra (aresta a 1/2, e densidade sorteada).
// Uso: node atacar-falha-peca.js todos 7  |  node atacar-falha-peca.js amostra N Q
'use strict';
const [modo, nArg, qArg] = process.argv.slice(2), n = +nArg, Q = +(qArg || 100000);
let passos = 0, adj = [];
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const bits = m => { const o = []; while (m) { const v = 31 - Math.clz32(m & -m); o.push(v); m &= m - 1; } return o; };
const ehClique = P => { for (const x of bits(P)) { passos++; if (((adj[x] | 1 << x) & P) !== P) return false; } return true; };
function cl0(S) {
  let c = S ? 1 : 0;
  for (const u of bits(S)) for (const v of bits(adj[u] & S)) if (v > u) {
    passos++; const P = (adj[u] & adj[v] & S) | 1 << u | 1 << v, s = pc(P);
    if (s > c && ehClique(P)) c = s;
  }
  return c;
}
function tri(S) {
  let c = cl0(S) >= 2 ? 2 : (S ? 1 : 0);
  for (const a of bits(S)) for (const b of bits(adj[a] & S)) if (b > a) for (const d of bits(adj[a] & adj[b] & S)) if (d > b) {
    passos++; const P = (adj[a] & adj[b] & adj[d] & S) | 1 << a | 1 << b | 1 << d, s = pc(P);
    if (s > c && ehClique(P)) c = s;
  }
  return c;
}
function descasca(S) {
  let c = S ? 1 : 0;
  for (const u of bits(S)) for (const v of bits(adj[u] & S)) if (v > u) {
    passos++; let P = (adj[u] & adj[v] & S) | 1 << u | 1 << v;
    if (pc(P) <= c) continue;
    for (;;) {
      let pior = -1, gp = 99, cheio = true;
      for (const x of bits(P)) { passos++; const g = pc(adj[x] & P); if (g < pc(P) - 1) cheio = false; if (g < gp && x !== u && x !== v) { gp = g; pior = x; } }
      if (cheio || pior < 0) break;
      P &= ~(1 << pior);
      if (pc(P) <= c) break;
    }
    if (ehClique(P)) c = Math.max(c, pc(P));
  }
  return c;
}
function prof(S, d, piso = 0) {
  if (d === 0) return Math.max(piso, cl0(S));
  let best = Math.max(piso, S ? 1 : 0);
  for (const u of bits(S)) for (const v of bits(adj[u] & S)) if (v > u) {
    passos++; const C = adj[u] & adj[v] & S;
    if (2 + pc(C) <= best) continue;
    best = Math.max(best, 2 + (C ? prof(C, d - 1, best - 2) : 0));
  }
  return best;
}
function cores(S) { let k = 0; while (S) { k++; let livre = S, cls = 0; while (livre) { passos++; const v = 31 - Math.clz32(livre & -livre); cls |= 1 << v; livre &= ~(adj[v] | 1 << v); } S &= ~cls; } return k; }
function teto(S) { let t = S ? 1 : 0; for (const u of bits(S)) for (const v of bits(adj[u] & S)) if (v > u) { passos++; const C = adj[u] & adj[v] & S; if (2 + pc(C) > t) t = Math.max(t, 2 + cores(C)); } return t; }
function bk(R, P, X, st) {
  passos++;
  if (!P && !X) { st.b = Math.max(st.b, pc(R)); return; }
  if (pc(R) + pc(P) <= st.b) return;
  let piv = -1, m = -1; for (const u of bits(P | X)) { passos++; const g = pc(P & adj[u]); if (g > m) { m = g; piv = u; } }
  for (const v of bits(P & ~adj[piv])) { bk(R | 1 << v, P & adj[v], X & adj[v], st); P &= ~(1 << v); X |= 1 << v; }
}
const R = { erro: {}, passos: {}, max: {}, profMax: 0, profHist: new Map(), cert: 0, total: 0 };
const ME = ['cl0', 'tri', 'descasca', 'prof1', 'prof2'], MP = ['cl0', 'tri', 'descasca', 'prof1', 'prof2', 'teto', 'cert (exato)', 'prof inf (exato)', 'BK pivo (exato)'];
for (const k of ME) R.erro[k] = 0; for (const k of MP) { R.passos[k] = 0; R.max[k] = 0; }
const medir = (k, f) => { passos = 0; const x = f(); R.passos[k] += passos; R.max[k] = Math.max(R.max[k], passos); return x; };
function analisar(a) {
  adj = a; const T = (1 << n) - 1; R.total++;
  const st = { b: 0 }; medir('BK pivo (exato)', () => bk(0, T, 0, st)); const om = st.b;
  const v = { cl0: medir('cl0', () => cl0(T)), tri: medir('tri', () => tri(T)), descasca: medir('descasca', () => descasca(T)),
    prof1: medir('prof1', () => prof(T, 1)), prof2: medir('prof2', () => prof(T, 2)) };
  for (const k of ME) if (v[k] < om) R.erro[k]++;
  if (v.cl0 > om || v.tri > om || v.descasca > om || v.prof1 > om) throw new Error('piso passou de ω');
  const t = medir('teto', () => teto(T)); if (t < om) throw new Error('teto abaixo de ω');
  let d = 0; while (prof(T, d) < om) d++; R.profMax = Math.max(R.profMax, d); R.profHist.set(d, (R.profHist.get(d) || 0) + 1);
  const ex = medir('cert (exato)', () => { const p = Math.max(cl0(T), descasca(T)); passos += 0; if (p === teto(T)) { R.cert++; return p; } return prof(T, 99, p); });
  if (ex !== om) throw new Error('cert errou');
  if (medir('prof inf (exato)', () => prof(T, 99)) !== om) throw new Error('prof errou');
}
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const adjDe = bit => { const a = new Array(n).fill(0); let e = 0; for (let b = 1; b < n; b++) for (let x = 0; x < b; x++, e++) if (bit(e)) { a[x] |= 1 << b; a[b] |= 1 << x; } return a; };
const t0 = Date.now();
if (modo === 'cacar') { // caça falha de descasca em n maior: densidade sorteada e aresta a 1/2, só descasca contra BK
  const r = rng(777 + n); let falhas = 0, ex = null;
  for (let i = 0; i < Q; i++) {
    const q = i % 2 ? 0.5 : 0.05 + 0.93 * r(), a = adjDe(() => r() < q); adj = a;
    const st = { b: 0 }; bk(0, (1 << n) - 1, 0, st); const d = descasca((1 << n) - 1);
    if (d < st.b) { falhas++; if (!ex) { const aus = []; for (let b = 1; b < n; b++) for (let x = 0; x < b; x++) if (!(a[x] >> b & 1)) aus.push(`${x + 1}-${b + 1}`); ex = `ω=${st.b} descasca=${d} ausentes=[${aus}]`; } }
  }
  console.log(`CACAR | n=${n} | grafos=${Q} | descasca < ω: ${falhas} | ${((Date.now() - t0) / 1000).toFixed(1)} s${ex ? `\n  exemplo: ${ex}` : ''}`);
  process.exit(0);
}
if (modo === 'todos') { const NE = n * (n - 1) / 2; for (let g = 0; g < 2 ** NE; g++) analisar(adjDe(e => (g >>> e) & 1)); }
else { const r = rng(9090 + n); for (let i = 0; i < Q; i++) { const q = modo === 'denso' ? 0.05 + 0.93 * r() : 0.5; analisar(adjDe(() => r() < q)); } }
console.log(`${modo.toUpperCase()} | n=${n} | grafos=${R.total} | ${((Date.now() - t0) / 1000).toFixed(1)} s`);
console.log('  erro dos pisos (valor < ω): ' + ME.map(k => `${k}=${(100 * R.erro[k] / R.total).toFixed(4)}% (${R.erro[k]})`).join(' | '));
console.log(`  profundidade minima para ficar exato: ${[...R.profHist].sort((a, b) => a[0] - b[0]).map(([d, c]) => `d${d}=${c}`).join(' ')} | max=${R.profMax}`);
console.log(`  certificado por piso = teto: ${(100 * R.cert / R.total).toFixed(2)}% (${R.cert})`);
console.log('  passos medio / MAXIMO: ' + MP.map(k => `${k}=${(R.passos[k] / R.total).toFixed(0)}/${R.max[k]}`).join(' | '));
