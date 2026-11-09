// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.aresta-ruins-misturada
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-08
// Pedido do Guilherme: testar a ordem que mistura as duas etapas de aresta-ruins-grande.js. Aqui não há G′
// cordal: tiram-se de K_n só as arestas que G não tem, uma por vez, e a escolha é gulosa — primeiro uma aresta
// boa (vizinhança comum clique, número = um inteiro c); se não há, a ruim de menor vizinhança comum.
// Conta ruins e o tamanho da vizinhança comum de cada uma. Em n ≤ 8 compara com o mínimo exato (busca 0-1).
// Uso: node aresta-ruins-misturada.js conferir
//      node aresta-ruins-misturada.js medir "n:p;..." [arquivos DIMACS ...]
const fs = require('fs'), path = require('path');
function rng(sem) { let s = sem >>> 0 || 1; return () => ((s = (s ^ (s << 13)) >>> 0, s = (s ^ (s >>> 17)) >>> 0, s = (s ^ (s << 5)) >>> 0) / 4294967296); }
const B1 = 1n, Z = 0n, M32 = 0xffffffffn, bit = i => B1 << BigInt(i);
const pc32 = x => { x -= (x >>> 1) & 0x55555555; x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24; };
const pc = x => { let c = 0; while (x) { c += pc32(Number(x & M32)); x >>= 32n; } return c; };
const baixo = x => { let k = 0; while (!(x & M32)) { x >>= 32n; k += 32; } const w = Number(x & M32); return k + 31 - Math.clz32(w & -w); };
const ehClique = (h, S) => { let x = S; while (x) { const v = baixo(x); x &= ~bit(v); if (x & ~h[v]) return false; } return true; };
const aleat = (n, p, s) => { const r = rng(s), g = Array(n).fill(Z); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) { g[i] |= bit(j); g[j] |= bit(i); } return g; };
const completo = n => Array(n).fill(0).map((_, i) => ((B1 << BigInt(n)) - B1) & ~bit(i));
const naoArestas = g => { const r = []; for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) if (!(g[i] & bit(j))) r.push([i, j]); return r; };
function misturada(n, g) { const h = completo(n), pend = naoArestas(g), ruins = [], cs = [];
  while (pend.length) { let k = -1, kr = -1, m = Infinity;
    for (let i = 0; i < pend.length; i++) { const [u, v] = pend[i], S = h[u] & h[v]; if (ehClique(h, S)) { k = i; break; } const c = pc(S); if (c < m) { m = c; kr = i; } }
    const j = k >= 0 ? k : kr, [u, v] = pend[j]; pend[j] = pend[pend.length - 1]; pend.pop();
    const c = pc(h[u] & h[v]); if (k >= 0) cs.push(c); else ruins.push(c);
    h[u] &= ~bit(v); h[v] &= ~bit(u); }
  return { ruins, cs }; }
function minRuins(g) { const n = g.length, ne = naoArestas(g), m = ne.length, alvo = (1 << m) - 1, dist = new Map([[0, 0]]), dq = [0];
  const grafo = S => { const h = completo(n); for (let k = 0; k < m; k++) if (S >> k & 1) { const [u, v] = ne[k]; h[u] &= ~bit(v); h[v] &= ~bit(u); } return h; };
  while (dq.length) { const S = dq.shift(), d = dist.get(S); if (S === alvo) return d; const h = grafo(S);
    for (let k = 0; k < m; k++) if (!(S >> k & 1)) { const [u, v] = ne[k], c = ehClique(h, h[u] & h[v]) ? 0 : 1, T = S | 1 << k, dt = dist.get(T);
      if (dt === undefined || d + c < dt) { dist.set(T, d + c); c ? dq.push(T) : dq.unshift(T); } } }
  return null; }
// Piso de ruins para QUALQUER ordem. Se u–a–v–b é um C4 induzido de G (uv e ab não são arestas), a diagonal que
// sai por último tem na vizinhança comum as duas pontas da outra, já separadas: é ruim. Então o conjunto de ruins
// cobre todo par conflitante {uv, ab}, e um emparelhamento de pares conflitantes disjuntos é um piso.
// Emparelhamento guloso, melhor de 'voltas' ordens aleatórias.
function piso(n, g, voltas = 3) { const ne = naoArestas(g), chave = (a, b) => a < b ? a * n + b : b * n + a; let melhor = 0;
  for (let t = 0; t < voltas; t++) { const r = rng(t * 7919 + n), ord = ne.slice().sort(() => r() - .5), usado = new Set(); let m = 0;
    for (const [u, v] of ord) { if (usado.has(chave(u, v))) continue; const CN = g[u] & g[v]; let x = CN, achou = false;
      while (x && !achou) { const a = baixo(x); x &= ~bit(a); let y = CN & ~g[a] & ~bit(a) & ~((bit(a + 1)) - B1);
        while (y) { const b = baixo(y); y &= ~bit(b); if (!usado.has(chave(a, b))) { usado.add(chave(a, b)); usado.add(chave(u, v)); m++; achou = true; break; } } } }
    if (m > melhor) melhor = m; }
  return melhor; }
function lerDimacs(arq) { const buf = fs.readFileSync(arq); let n = 0, g; const poe = (i, j) => { g[i] |= bit(j); g[j] |= bit(i); };
  if (arq.endsWith('.b')) { const nl = buf.indexOf(10), L = Number(buf.slice(0, nl).toString()), pre = buf.slice(nl + 1, nl + 1 + L).toString();
    n = Number(/^p\s+\S+\s+(\d+)/m.exec(pre)[1]); g = Array(n).fill(Z); let q = nl + 1 + L;
    for (let i = 0; i < n; i++) { for (let j = 0; j < i; j++) if (buf[q + (j >> 3)] & (128 >> (j & 7))) poe(i, j); q += (i >> 3) + 1; } }
  else for (const lin of buf.toString().split(/\r?\n/)) { const t = lin.trim().split(/\s+/); if (t[0] === 'p') { n = Number(t[2]); g = Array(n).fill(Z); } else if (t[0] === 'e' && t[1] !== t[2]) poe(t[1] - 1, t[2] - 1); }
  return { n, g }; }
const modo = process.argv[2];
if (modo === 'conferir') {
  let tot = 0, igual = 0, acima = 0, abaixo = 0, sg = 0, se = 0, spiso = 0;
  for (const n of [5, 6, 7, 8]) for (const p of [.4, .6, .8]) for (let s = 1; s <= 30; s++) { const g = aleat(n, p, n * 389 + s * 17 + p * 10); if (naoArestas(g).length > 16) continue;
    const r = misturada(n, g).ruins.length, e = minRuins(g), lb = piso(n, g); tot++; if (lb > e) console.log('ERRO piso', n, p, s, lb, e); spiso += lb; sg += r; se += e; if (r === e) igual++; else if (r > e) acima++; else abaixo++; }
  console.log('conferencia n=5..8: guloso misturado = minimo exato em', igual, 'de', tot, '| acima', acima, '| abaixo (impossivel)', abaixo, '| soma guloso', sg, '| soma exato', se, '| soma piso', spiso, '(piso nunca acima do exato se nao houve ERRO piso)');
} else if (modo === 'medir') {
  const casos = [];
  for (const s of (process.argv[3] || '').split(';').filter(Boolean)) { const [n, p] = s.split(':').map(Number); casos.push([`G(${n},${p})`, n, aleat(n, p, n * 31 + 1)]); }
  for (const arq of process.argv.slice(4)) { const { n, g } = lerDimacs(arq); casos.push([path.basename(arq), n, g]); }
  const soPiso = !!process.env.SO_PISO;
  console.log('grafo | n | nao-arestas M | piso (qualquer ordem) | piso/M | ruins guloso | ruins/M | viz. comum das ruins: media | max | ms');
  for (const [nome, n, g] of casos) { const t0 = Date.now(), M = naoArestas(g).length, lb = piso(n, g);
    if (soPiso) { console.log(`${nome} | ${n} | ${M} | ${lb} | ${(lb / M).toFixed(3)} | - | - | - | - | ${Date.now() - t0}`); continue; }
    const { ruins } = misturada(n, g), med = a => a.length ? (a.reduce((x, y) => x + y, 0) / a.length).toFixed(1) : '-';
    console.log(`${nome} | ${n} | ${M} | ${lb} | ${(lb / M).toFixed(3)} | ${ruins.length} | ${(ruins.length / M).toFixed(3)} | ${med(ruins)} | ${ruins.length ? Math.max(...ruins) : 0} | ${Date.now() - t0}`); }
} else console.log('uso: conferir | medir "n:p;..." [arquivos DIMACS]');
