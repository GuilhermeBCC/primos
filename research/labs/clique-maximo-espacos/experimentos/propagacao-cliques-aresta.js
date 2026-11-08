// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.propagacao-cliques-aresta
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-08
// Pergunta do Guilherme (2026-11-08), depois de propagacao-cliques-vertice.js: e se a lista ficar nas ARESTAS?
// Cada par e = {a,b} guarda c_e[k] = k-cliques que contem a e b. Comeca em C(n-2,k-2) (linha de Pascal).
// Remover uv: a perda E a propria lista c_uv (lida direto, pelo indice da aresta). Depois a perda se propaga:
//   - pares {u,w} e {v,w}, w vizinho comum: perdem os cliques que contem u,v,w;
//   - pares {w,w'} entre comuns ligados: perdem os cliques que contem u,v,w,w'.
// Partes: (1) exemplo; (2) conferencia contra forca bruta; (3) a propagacao e funcao so das listas locais?
//   - delta_{uw} a partir de (c_uv, c_uw, c_vw)  [as tres arestas do triangulo uvw]
//   - delta_{ww'} a partir das 6 listas do K4 {u,v,w,w'}
// Uso: node propagacao-cliques-aresta.js [n=6] [semente=1] [rodadas=300] [amostra=200000 se n>6]
'use strict';
const n = +(process.argv[2] || 6), sem0 = +(process.argv[3] || 1), rodadas = +(process.argv[4] || 300);
const C = (a, b) => { if (b < 0 || b > a) return 0; let r = 1; for (let i = 0; i < b; i++) r = r * (a - i) / (i + 1); return Math.round(r); };
const M = C(n, 2), full = (1 << n) - 1;
function par(i) { let u = 0; while (M - C(n - u - 1, 2) <= i) u++; return [u, u + 1 + (i - (M - C(n - u, 2)))]; }
const idx = (a, b) => { if (a > b) [a, b] = [b, a]; return M - C(n - a, 2) + (b - a - 1); }; // inverso de par()
const bits = m => { const r = []; for (let x = 0; x < n; x++) if (m >> x & 1) r.push(x); return r; };
function cliques(cand, viz, W, t, f) { f(W, t); while (cand) { const b = cand & -cand, x = 31 - Math.clz32(b); cand &= cand - 1; cliques(cand & viz[x], viz, W | b, t + 1, f); } }

// lado = { viz[x], c[e][k] }. Remove uv; devolve { perda (copia de c_uv antes), delta[e][k] }
function remover(lado, u, v) {
  const iuv = idx(u, v), perda = lado.c[iuv].slice(), delta = new Map();
  cliques(lado.viz[u] & lado.viz[v], lado.viz, 0, 0, (W, t) => {
    const S = [u, v, ...bits(W)], k = t + 2;
    for (let a = 0; a < S.length; a++) for (let b = a + 1; b < S.length; b++) { const e = idx(S[a], S[b]);
      lado.c[e][k]--; if (!delta.has(e)) delta.set(e, new Array(n + 1).fill(0)); delta.get(e)[k]++; } });
  lado.viz[u] &= ~(1 << v); lado.viz[v] &= ~(1 << u);
  return { perda, delta };
}
const novoLado = () => ({ viz: Array.from({ length: n }, (_, x) => full & ~(1 << x)),
  c: Array.from({ length: M }, () => Array.from({ length: n + 1 }, (_, k) => C(n - 2, k - 2))) });
const fmt = a => a.slice(2).join(','); // k=2..n
const nome = e => par(e).join('');
function bruta(viz) { const c = Array.from({ length: M }, () => new Array(n + 1).fill(0));
  for (let m = 1; m < 1 << n; m++) { const b = bits(m); if (b.length < 2 || !b.every(x => (viz[x] & m) === (m & ~(1 << x)))) continue;
    for (let a = 0; a < b.length; a++) for (let d = a + 1; d < b.length; d++) c[idx(b[a], b[d])][b.length]++; }
  for (let e = 0; e < M; e++) { const [a, b] = par(e); if (!(viz[a] >> b & 1)) c[e].fill(0); }
  return c; }

function rodar(sem, mostrar) {
  let s = sem >>> 0; const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 2 ** 32; };
  const cor = Array.from({ length: M }, () => (rnd() < 0.5 ? 'V' : 'A'));
  const V = novoLado(), A = novoLado();
  if (mostrar) console.log(`  inicio: todo par c=[${fmt(V.c[0])}] nas duas cores (k=2..${n})`);
  for (let i = 0; i < M; i++) {
    const [u, v] = par(i), lado = cor[i] === 'A' ? V : A;
    const { perda, delta } = remover(lado, u, v);
    if (mostrar) { console.log(`  i=${String(i).padStart(2)} {${u},${v}} ${cor[i]} -> lado ${cor[i] === 'A' ? 'V' : 'A'} | perda = c_${u}${v} = [${fmt(perda)}]`);
      const outros = [...delta.keys()].filter(e => e !== i).map(e => `${nome(e)}:-[${fmt(delta.get(e))}]`);
      if (outros.length) console.log(`      propaga: ${outros.join('  ')}`); }
  }
  // conferencia: so pares que ainda sao aresta no lado (removido fica com lista zerada de proposito? nao: c_uv apos remover = 0)
  return [V, A].every(l => { const b = bruta(l.viz); return l.c.every((ce, e) => ce.every((y, k) => y === b[e][k])); });
}

console.log(`n=${n} EXEMPLO semente=${sem0} (listas por par, k=2..n)`);
rodar(sem0, true);
let ok = 0; for (let r = 0; r < rodadas; r++) if (rodar(sem0 + r, false)) ok++;
console.log(`CONFERENCIA c_e contra forca bruta: ${ok}/${rodadas}`);

// (3) a propagacao e decidida pelas listas locais?
{ const exaust = n <= 6, NA = +(process.argv[5] || 200000); let sa = 12345;
  const rg = () => { let g = 0; for (let i = 0; i < M; i++) { sa = (sa * 1664525 + 1013904223) >>> 0; if (sa >>> 31) g += 2 ** i; } return g; };
  const tem = (g, i) => Math.floor(g / 2 ** i) % 2 === 1;
  let rem = 0, perdaErrada = 0; const mT = new Map(), mK = new Map(); let exT = null, exK = null;
  const add = (mp, ch, val, ex) => { if (!mp.has(ch)) mp.set(ch, new Map()); const e = mp.get(ch); if (!e.has(val)) e.set(val, ex); return e.size > 1; };
  for (let t = 0; t < (exaust ? 2 ** M : NA); t++) { const g = exaust ? t : rg();
    const viz = Array(n).fill(0); for (let i = 0; i < M; i++) if (tem(g, i)) { const [a, b] = par(i); viz[a] |= 1 << b; viz[b] |= 1 << a; }
    const c0 = bruta(viz), L = e => c0[e].join('.');
    for (let i = 0; i < M; i++) { if (!tem(g, i)) continue; const [u, v] = par(i); rem++;
      const lado = { viz: viz.slice(), c: c0.map(r => r.slice()) }, com = bits(viz[u] & viz[v]);
      const { perda, delta } = remover(lado, u, v);
      if (perda.join() !== (delta.get(i) || []).join()) perdaErrada++;
      const D = e => (delta.get(e) || new Array(n + 1).fill(0)).join(',');
      for (const w of com) { // triangulo uvw -> delta de uw
        const ch = L(i) + '|' + L(idx(u, w)) + '|' + L(idx(v, w));
        if (add(mT, ch, D(idx(u, w)), { g, u, v, w }) && !exT) exT = ch; }
      for (let a = 0; a < com.length; a++) for (let b = a + 1; b < com.length; b++) { const w = com[a], x = com[b]; if (!(viz[w] >> x & 1)) continue;
        const lados = [[L(idx(u, w)), L(idx(v, w))].sort().join(','), [L(idx(u, x)), L(idx(v, x))].sort().join(',')].sort().join(';');
        const ch = L(i) + '|' + L(idx(w, x)) + '|' + lados;
        if (add(mK, ch, D(idx(w, x)), { g, u, v, w, x }) && !exK) exK = ch; }
    } }
  const amb = mp => [...mp.values()].filter(s => s.size > 1).length;
  console.log(`${exaust ? 'EXAUSTIVO' : 'AMOSTRA grafos=' + NA} n=${n} remocoes=${rem}`);
  console.log(`  perda != c_uv (lista da propria aresta): ${perdaErrada}`);
  console.log(`  delta_uw decidido por (c_uv, c_uw, c_vw): chaves=${mT.size} ambiguas=${amb(mT)}`);
  console.log(`  delta_ww' decidido pelas 6 listas do K4 uvww': chaves=${mK.size} ambiguas=${amb(mK)}`);
  const mostra = (mp, ch, rot) => { if (!ch) return; console.log(`  CONTRAEXEMPLO ${rot}: chave ${ch}`);
    for (const [val, ex] of mp.get(ch)) { const ar = []; for (let i = 0; i < M; i++) if (tem(ex.g, i)) ar.push(nome(i));
      console.log(`    remove {${ex.u},${ex.v}} olhando ${ex.x === undefined ? 'u' + ex.w : ex.w + '' + ex.x}: delta(k=0..n)=[${val}] | arestas: ${ar.join(' ')}`); } };
  mostra(mT, exT, 'triangulo'); mostra(mK, exK, 'K4');
}
