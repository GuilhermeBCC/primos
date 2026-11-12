// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.aresta-ruins-grande
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-11
// Pedido do Guilherme: medir em grafos grandes quantas arestas "ruins" (vizinhança comum não clique) o caminho
// da aresta-pascal-vizinhanca-2026-11-08.md precisa. Receita:
//   etapa 1: de K_n até G' cordal (G' = G + arestas de preenchimento), por ordem de Pascal: zero ruins
//            [hipotese do §2 daquela nota; conferida aqui só em n ≤ 12];
//   etapa 2: de G' até G, tirando as arestas de preenchimento; contam-se as ruins e o tamanho da vizinhança
//            comum de cada uma (o tamanho do subproblema que o número dela pede).
// G' vem de uma ordem de eliminação (tira o vértice, liga os vizinhos que sobram): regra 'grau' (menor grau) ou
// 'fill' (menor preenchimento). Conjuntos em BigInt.
// Uso: node aresta-ruins-grande.js conferir
//      node aresta-ruins-grande.js medir "n:p;..." [arquivos DIMACS ...]
const fs = require('fs'), path = require('path');
function rng(sem) { let s = sem >>> 0 || 1; return () => ((s = (s ^ (s << 13)) >>> 0, s = (s ^ (s >>> 17)) >>> 0, s = (s ^ (s << 5)) >>> 0) / 4294967296); }
const B1 = 1n, Z = 0n, M32 = 0xffffffffn, bit = i => B1 << BigInt(i);
const pc32 = x => { x -= (x >>> 1) & 0x55555555; x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24; };
const pc = x => { let c = 0; while (x) { c += pc32(Number(x & M32)); x >>= 32n; } return c; };
const baixo = x => { let k = 0; while (!(x & M32)) { x >>= 32n; k += 32; } const w = Number(x & M32); return k + 31 - Math.clz32(w & -w); };
const bits = x => { const r = []; while (x) { const v = baixo(x); r.push(v); x &= ~bit(v); } return r; };
const aleat = (n, p, s) => { const r = rng(s), g = Array(n).fill(Z); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) { g[i] |= bit(j); g[j] |= bit(i); } return g; };
const ehClique = (h, S) => { for (const v of bits(S)) if (S & ~bit(v) & ~h[v]) return false; return true; };
const poe = (h, u, v) => { h[u] |= bit(v); h[v] |= bit(u); };
const tira = (h, u, v) => { h[u] &= ~bit(v); h[v] &= ~bit(u); };
function cordal(h, n) { let vivo = (B1 << BigInt(n)) - B1;
  for (;;) { if (!vivo) return true; let achou = -1; for (const v of bits(vivo)) if (ehClique(h, h[v] & vivo)) { achou = v; break; }
    if (achou < 0) return false; vivo &= ~bit(achou); } }
function elimina(n, g, regra) { const h = g.slice(), fill = []; let vivo = (B1 << BigInt(n)) - B1;
  const falta = S => { let f = 0; for (const a of bits(S)) f += pc(S & ~h[a] & ~bit(a)); return f / 2; };
  while (vivo) { let v = -1, melhor = Infinity;
    for (const w of bits(vivo)) { const S = h[w] & vivo, c = regra === 'fill' ? falta(S) : pc(S); if (c < melhor) { melhor = c; v = w; } }
    const S = bits(h[v] & vivo);
    for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) if (!(h[S[i]] & bit(S[j]))) { poe(h, S[i], S[j]); fill.push([S[i], S[j]]); }
    vivo &= ~bit(v); }
  return { fill, gc: h }; }
// etapa 2: tira as arestas de preenchimento de G' até G; devolve as ruins com a vizinhança comum de cada uma
function etapa2(gc, ordemArestas, guloso, guarda = true) { const h = gc.slice(), pend = ordemArestas.slice(), ruins = [], passos = [];
  while (pend.length) { let k = 0;
    if (guloso) { k = pend.findIndex(([u, v]) => ehClique(h, h[u] & h[v])); if (k < 0) { let m = Infinity; pend.forEach(([u, v], i) => { const c = pc(h[u] & h[v]); if (c < m) { m = c; k = i; } }); } }
    const [u, v] = pend.splice(k, 1)[0], S = h[u] & h[v], boa = ehClique(h, S);
    if (guarda) passos.push({ u, v, S, h: h.slice(), boa }); if (!boa) ruins.push(pc(S)); tira(h, u, v); }
  return { ruins, passos }; }
// etapa 2 gulosa rápida (item 2 do §6, 2026-11-11): mesma escolha que etapa2(gc, ordem, true) — a primeira aresta
// pendente (na ordem dada) com vizinhança comum clique; senão, a primeira de menor |S| —, mas sem varrer todas a
// cada passo. Tirar uv só muda S das arestas pendentes que tocam u ou v (S encolhe; pode virar clique), e só pode
// estragar a clique de S das arestas cuja S contém u e v. Devolve só as ruins (|S| de cada).
function etapa2Rapida(gc, ordemArestas) { const h = gc.slice(), E = ordemArestas, F = E.length, pend = new Uint8Array(F).fill(1), tam = new Int32Array(F), boa = new Uint8Array(F), inc = [], ruins = [];
  const S = i => h[E[i][0]] & h[E[i][1]];
  E.forEach(([u, v], i) => { (inc[u] ??= []).push(i); (inc[v] ??= []).push(i); const x = S(i); tam[i] = pc(x); boa[i] = ehClique(h, x) ? 1 : 0; });
  const boas = new Set(); for (let i = 0; i < F; i++) if (boa[i]) boas.add(i);
  for (let passo = 0; passo < F; passo++) { let k = -1;
    for (const i of boas) if (k < 0 || i < k) k = i;
    if (k < 0) { let m = Infinity; for (let i = 0; i < F; i++) if (pend[i] && tam[i] < m) { m = tam[i]; k = i; } }
    const [u, v] = E[k], x = S(k); if (!ehClique(h, x)) ruins.push(pc(x)); pend[k] = 0; boas.delete(k); tira(h, u, v);
    const bu = bit(u), bv = bit(v);
    for (const i of [...boas]) { const y = S(i); if ((y & bu) && (y & bv)) { boa[i] = 0; boas.delete(i); } }
    for (const w of [u, v]) for (const i of inc[w]) if (pend[i]) { const y = S(i); tam[i] = pc(y); boa[i] = ehClique(h, y) ? 1 : 0; if (boa[i]) boas.add(i); else boas.delete(i); } }
  return ruins; }
// etapa 1 explícita (só para n pequeno): de G' até K_n pondo arestas com vizinhança comum clique e mantendo cordal
function etapa1(gc, n) { const h = gc.slice(), cs = [];
  for (;;) { const pend = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (!(h[i] & bit(j))) pend.push([i, j]); if (!pend.length) return cs;
    const k = pend.find(([u, v]) => { if (!ehClique(h, h[u] & h[v])) return false; const t = h.slice(); poe(t, u, v); return cordal(t, n); });
    if (!k) return null; cs.push(pc(h[k[0]] & h[k[1]])); poe(h, k[0], k[1]); } }
function polC(h, S) { const a = []; const rec = (P, k) => { a[k] = (a[k] || 0) + 1; for (const v of bits(P)) { P &= ~bit(v); rec(P & h[v], k + 1); } }; rec(S, 0); return a; }
const pascal = c => { const r = [1]; for (let j = 1; j <= c; j++) r.push(r[j - 1] * (c - j + 1) / j); return r; };
function lerDimacs(arq) { const buf = fs.readFileSync(arq); let n = 0, g;
  if (arq.endsWith('.b')) { const nl = buf.indexOf(10), L = Number(buf.slice(0, nl).toString()), pre = buf.slice(nl + 1, nl + 1 + L).toString();
    n = Number(/^p\s+\S+\s+(\d+)/m.exec(pre)[1]); g = Array(n).fill(Z); let q = nl + 1 + L;
    for (let i = 0; i < n; i++) { for (let j = 0; j < i; j++) if (buf[q + (j >> 3)] & (128 >> (j & 7))) poe(g, i, j); q += (i >> 3) + 1; } }
  else for (const lin of buf.toString().split(/\r?\n/)) { const t = lin.trim().split(/\s+/); if (t[0] === 'p') { n = Number(t[2]); g = Array(n).fill(Z); } else if (t[0] === 'e' && t[1] !== t[2]) poe(g, t[1] - 1, t[2] - 1); }
  return { n, g }; }
const modo = process.argv[2], SEM = Number(process.env.SEM || 0); // SEM (item 2 do §6, 2026-11-11): desloca a semente dos G(n,p) por 1000·SEM; SEM=0 é a semente do §5b
const TODAS = process.env.TODAS === '1'; // TODAS=1 (item 2, 2026-11-11): as duas regras e a ordem gulosa (rápida) em todo n e todo F; padrão = método do §5b
if (modo === 'conferir') {
  let ok = 0, tot = 0, e1 = 0;
  for (let n = 3; n <= 12; n++) for (const p of [.3, .5, .7, .9]) for (let s = 1; s <= 4; s++) { const g = aleat(n, p, n * 211 + s * 13 + p * 10);
    for (const regra of ['grau', 'fill']) { tot++; const { fill, gc } = elimina(n, g, regra), c1 = etapa1(gc, n); if (!c1) { console.log('etapa 1 travou', n, p, s, regra); continue; } e1++;
      const { passos } = etapa2(gc, fill.slice().reverse(), true);
      let soma = pascal(n).slice(); const sub = t => { soma = soma.map((x, k) => x - (t[k] || 0)); };
      for (const c of c1) sub([0, 0, ...pascal(c)]); for (const st of passos) sub([0, 0, ...polC(st.h, st.S)]);
      const ref = polC(g, (B1 << BigInt(n)) - B1); if (ref.every((x, k) => x === soma[k]) && soma.slice(ref.length).every(x => !x)) ok++; else console.log('ERRO', n, p, s, regra); } }
  let gi = 0, gt = 0; for (let n = 8; n <= 40; n += 4) for (const p of [.1, .3, .5, .7, .9]) for (let s = 1; s <= 3; s++) { const g = aleat(n, p, n * 97 + s * 7 + p * 100);
    for (const regra of ['grau', 'fill']) { const { fill, gc } = elimina(n, g, regra), o = fill.slice().reverse(), a = etapa2(gc, o, true, false).ruins, b = etapa2Rapida(gc, o); gt++; if (a.length === b.length && a.every((x, i) => x === b[i])) gi++; else console.log('GULOSO DIFERE', n, p, s, regra); } }
  console.log('guloso rapido = guloso lento (lista de ruins, mesma ordem) em', gi, 'de', gt, '(n=8..40)');
  console.log('conferencia: etapa 1 sem ruins em', e1, 'de', tot, '| telescopio completo = forca bruta em', ok, 'de', tot, '(n=3..12)');
} else if (modo === 'medir') {
  const casos = [];
  for (const s of (process.argv[3] || '').split(';').filter(Boolean)) { const [n, p] = s.split(':').map(Number); casos.push([`G(${n},${p})`, n, aleat(n, p, n * 31 + 1 + 1000 * SEM)]); }
  for (const arq of process.argv.slice(4)) { const { n, g } = lerDimacs(arq); casos.push([path.basename(arq), n, g]); }
  console.log('grafo | n | nao-arestas M | regra | preenchimento F | ruins | ruins/M | viz. comum das ruins: media | max | ms');
  for (const [nome, n, g] of casos) { let M = 0; for (let i = 0; i < n; i++) M += n - 1 - pc(g[i]); M /= 2;
    for (const regra of n <= 100 || TODAS ? ['grau', 'fill'] : ['grau']) { const t0 = Date.now(), { fill, gc } = elimina(n, g, regra);
      let best = null; for (const [ord, gul] of [[fill.slice().reverse(), false], [fill, false], ...(fill.length <= 3000 || TODAS ? [[fill.slice().reverse(), true]] : [])]) {
        const r = gul && TODAS ? etapa2Rapida(gc, ord) : etapa2(gc, ord, gul, false).ruins; if (!best || r.length < best.length) best = r; }
      const med = best.length ? best.reduce((a, b) => a + b, 0) / best.length : 0;
      console.log(`${nome} | ${n} | ${M} | ${regra} | ${fill.length} | ${best.length} | ${(best.length / M).toFixed(3)} | ${med.toFixed(1)} | ${best.length ? Math.max(...best) : 0} | ${Date.now() - t0}`); } }
} else console.log('uso: conferir | medir "n:p;..." [arquivos DIMACS]');
