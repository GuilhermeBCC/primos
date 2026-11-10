// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.aresta-pascal-ausentes
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-10
// atualizado_em: 2026-11-10
// Pedido do Guilherme (2026-11-10, "usar a forma das ausentes"; item 4 do §6 de aresta-pascal-vizinhanca-2026-11-08.md):
// a recursão R(G) do §5n explode no complemento de um ciclo, onde o grafo A das arestas AUSENTES é simples.
// Base: C(G) (polinômio de cliques de G) = I(A; x) (polinômio de independência de A = complemento de G).
//  F(A): programação dinâmica por eliminação de vértices sobre A (ordem min-fill de A). Ao eliminar v, os fatores que
//     contêm v se juntam; a FRONTEIRA é N = vizinhos de v posteriores na ordem, no grafo preenchido; o estado é o
//     subconjunto de N que está no conjunto independente (só subconjuntos independentes em A são guardados); cada
//     estado guarda um polinômio BigInt. estados = soma dos tamanhos das tabelas criadas (o trabalho de F);
//     largA = maior |N| (largura da ordem min-fill de A).
//  R2(G): híbrido. (a) parte pelos componentes de A (produto; vértices universais viram (1+x)^u), como `comp` do §5n;
//     (b) G cordal → Pascal puro (ordem de eliminação perfeita); (c) senão, se 2^largA · n_pedaço ≤ LIMIAR, usa F
//     no A do pedaço; (d) senão, recursão de Pascal do §5n (completação min-fill, retirada do fill em ordem inversa),
//     com as subchamadas também em R2. trabalho = termos de Pascal + estados de F, somados na árvore toda.
//     LIMIAR = 0 é "nunca F" e reproduz R do §5n com comp (o modo conferir confere polinômio E termos contra uma
//     cópia de R); LIMIAR = inf é "sempre F" nos pedaços não cordais. Padrão: LIMIAR = 1048576 (2^20).
// R do §5n é copiado de aresta-pascal-recursivo.js (não importado: aquele script roda um modo ao ser carregado).
// Uso: node aresta-pascal-ausentes.js conferir
//      node aresta-pascal-ausentes.js todos <n>                    (n = 6, 7)
//      node aresta-pascal-ausentes.js amostra "n:p:Q;..."
//      node aresta-pascal-ausentes.js familias [nomes,separados]
// Ambiente: LIMIAR (padrão 1048576), LIMIARES (lista separada por vírgula para conferir/todos/amostra),
//           TEMPO_MS (prazo por execução e corte por coluna em familias, padrão 20000),
//           LIMITE_TRABALHO (padrão 5e8). F guarda a fronteira em máscara Number (largA ≤ 30) ou BigInt (acima).
// Nota medida: estados de F = subconjuntos INDEPENDENTES (em A) de cada fronteira, muito menos que 2^largA quando A é
// denso; o critério 2^largA·n ≤ LIMIAR é o pedido, e é pessimista.
'use strict';
const Z = 0n, B1 = 1n, M32 = 0xffffffffn, BIT = []; for (let i = 0; i < 512; i++) BIT.push(B1 << BigInt(i));
const pc32 = x => { x -= (x >>> 1) & 0x55555555; x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24; };
const pc = x => { let c = 0; while (x) { c += pc32(Number(x & M32)); x >>= 32n; } return c; };
const baixo = x => { let k = 0; while (!(x & M32)) { x >>= 32n; k += 32; } const w = Number(x & M32); return k + 31 - Math.clz32(w & -w); };
const bits = x => { const r = []; while (x) { const v = baixo(x); r.push(v); x &= ~BIT[v]; } return r; };
const cheio = k => BIT[k] - B1;
function mulberry32(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const aleat = (n, p, sem) => { const r = mulberry32(sem), g = Array(n).fill(Z); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) { g[i] |= BIT[j]; g[j] |= BIT[i]; } return g; };
const mk = (n, E) => { const g = Array(n).fill(Z); for (const [i, j] of E) { g[i] |= BIT[j]; g[j] |= BIT[i]; } return g; };
const compl = g => g.map((m, i) => cheio(g.length) & ~m & ~BIT[i]);
const naoArestas = g => { const r = []; for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) if (!(g[i] & BIT[j])) r.push([i, j]); return r; };
const ehClique = (h, S) => { for (const v of bits(S)) if (S & ~BIT[v] & ~h[v]) return false; return true; };
function cordal(h) { let vivo = cheio(h.length);
  for (;;) { if (!vivo) return true; let a = -1; for (const v of bits(vivo)) if (ehClique(h, h[v] & vivo)) { a = v; break; } if (a < 0) return false; vivo &= ~BIT[a]; } }
const PASC = [[1n]]; const pascal = c => { while (PASC.length <= c) { const a = PASC[PASC.length - 1], b = [1n]; for (let j = 1; j < a.length; j++) b.push(a[j - 1] + a[j]); b.push(1n); PASC.push(b); } return PASC[c]; };
const subX2 = (res, p) => { for (let k = 0; k < p.length; k++) { while (res.length <= k + 2) res.push(0n); res[k + 2] -= p[k]; } };
const mult = (a, b) => { const c = Array(a.length + b.length - 1).fill(0n); for (let i = 0; i < a.length; i++) for (let j = 0; j < b.length; j++) c[i + j] += a[i] * b[j]; return c; };
const somaP = (a, b) => { const c = Array(Math.max(a.length, b.length)).fill(0n); a.forEach((v, i) => c[i] += v); b.forEach((v, i) => c[i] += v); return c; };
const apara = a => { while (a.length > 1 && a[a.length - 1] === 0n) a.pop(); return a; };
const igual = (a, b) => { const L = Math.max(a.length, b.length); for (let i = 0; i < L; i++) if ((a[i] || 0n) !== (b[i] || 0n)) return false; return true; };
function forcaBruta(g) { const a = []; const rec = (P, k) => { a[k] = (a[k] || 0) + 1; while (P) { const v = baixo(P); P &= ~BIT[v]; rec(P & g[v], k + 1); } }; rec(cheio(g.length), 0); return a.map(BigInt); }
function induz(h, S) { const vs = bits(S), idx = new Map(vs.map((v, i) => [v, i]));
  return vs.map(v => { let m = Z; for (const w of bits(h[v] & S)) m |= BIT[idx.get(w)]; return m; }); }
function compsAusentes(g) { const out = []; let R = cheio(g.length);
  while (R) { const v = baixo(R); let C = BIT[v], fr = BIT[v]; R &= ~BIT[v];
    while (fr) { const w = baixo(fr); fr &= ~BIT[w]; const novos = R & ~g[w]; C |= novos; fr |= novos; R &= ~novos; }
    out.push(C); }
  return out; }
// min-fill (copiado de aresta-pascal-recursivo.js), mais a largura: maior número de vizinhos vivos ao eliminar
function minFill(g) { const k = g.length, h = g.slice(), fill = [], ordem = []; let vivo = cheio(k), larg = 0;
  while (vivo) { let v = -1, bf = Infinity, bd = Infinity;
    for (const w of bits(vivo)) { const S = h[w] & vivo; let f = 0; for (const a of bits(S)) f += pc(S & ~h[a] & ~BIT[a]); f /= 2; const d = pc(S);
      if (f < bf || (f === bf && d < bd)) { bf = f; bd = d; v = w; } }
    ordem.push(v); const S = bits(h[v] & vivo); if (S.length > larg) larg = S.length;
    for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) if (!(h[S[i]] & BIT[S[j]])) { h[S[i]] |= BIT[S[j]]; h[S[j]] |= BIT[S[i]]; fill.push([S[i], S[j]]); }
    vivo &= ~BIT[v]; }
  return { H: h, fill, ordem, larg }; }
function pascalPEO(H, ordem) { const cs = []; let depois = Z;
  for (let i = ordem.length - 1; i >= 0; i--) { const v = ordem[i]; let c = pc(H[v] & depois);
    for (const w of bits(depois & ~H[v])) { cs.push(c); c++; void w; } depois |= BIT[v]; }
  return cs; }
// ---------- contadores, prazo ----------
let ST, LIMITE = Number(process.env.LIMITE_TRABALHO || 5e8), PRAZO = Infinity, TEMPO = Number(process.env.TEMPO_MS || 20000);
const novoST = () => ({ termos: 0, estados: 0, prof: 0, chamadasF: 0, chamadas: 0, largMaxF: 0 });
let tick = 0; const confere = () => { if (ST.termos + ST.estados > LIMITE) throw new Error('LIMITE'); if ((++tick & 1023) === 0 && Date.now() > PRAZO) throw new Error('LIMITE'); };
function soma(n) { ST.termos += n; confere(); }
// ---------- F(A): eliminação de vértices sobre A ----------
function F(A, ordemPronta) {
  const k = A.length; if (k === 0) return [1n];
  const { H, ordem, larg } = ordemPronta || minFill(A);
  const G = larg > 30 || !!process.env.F_BIGINT, Z0 = G ? 0n : 0, b_ = G ? (j => BIT[j]) : (j => 1 << j), tem = G ? ((s, j) => (s & BIT[j]) !== 0n) : ((s, j) => (s >> j) & 1); // máscara local: Number até 30 bits, BigInt acima
  if (larg > ST.largMaxF) ST.largMaxF = larg;
  const pos = new Array(k); ordem.forEach((v, i) => pos[v] = i);
  let fatores = []; // {esc: [vértices], tab: Map<mask local, poli>}
  const X1 = [0n, 1n];
  for (const v of ordem) {
    const N = bits(H[v]).filter(w => pos[w] > pos[v]); const L = N.length, idxN = new Map(N.map((w, j) => [w, j]));
    const usa = [], fica = []; for (const f of fatores) (f.esc.includes(v) ? usa : fica).push(f);
    // mapeamento de cada fator: posição local no fator -> posição em N (ou -1 = v)
    const mapas = usa.map(f => f.esc.map(w => w === v ? -1 : idxN.get(w)));
    const adjN = N.map(w => { let m = Z0; N.forEach((u, j) => { if (A[w] & BIT[u]) m |= b_(j); }); return m; });
    let adjV = Z0; N.forEach((u, j) => { if (A[v] & BIT[u]) adjV |= b_(j); });
    const tab = new Map();
    const valor = (s, vb) => { let r = [1n];
      for (let t = 0; t < usa.length; t++) { const mp = mapas[t]; let key = Z0;
        for (let q = 0; q < mp.length; q++) { const j = mp[q]; if (j < 0 ? vb : tem(s, j)) key |= b_(q); }
        const p = usa[t].tab.get(key); if (!p) return null; r = r.length === 1 && r[0] === 1n ? p : mult(r, p); }
      return r; };
    const gera = (j, s) => { if (j === L) { ST.estados++; confere();
        let r = valor(s, 0); const um = (s & adjV) !== Z0 ? null : valor(s, 1);
        if (um) { const xu = mult(X1, um); r = r ? somaP(r, xu) : xu; }
        if (r) tab.set(s, r); return; }
      gera(j + 1, s); if ((s & adjN[j]) === Z0) gera(j + 1, s | b_(j)); };
    gera(0, Z0);
    fica.push({ esc: N, tab }); fatores = fica; }
  let res = [1n]; for (const f of fatores) res = mult(res, f.tab.get(G ? 0n : 0) || [0n]);
  return apara(res); }
// ---------- R2 ----------
let LIMIAR = 0;
function R2(g, nivel) {
  if (nivel > ST.prof) ST.prof = nivel;
  const k = g.length;
  if (k > 1) { const cs = compsAusentes(g);
    if (cs.length > 1) { let u = 0, res = [1n];
      for (const C of cs) { if (pc(C) === 1) { u++; continue; } res = mult(res, R2(induz(g, C), nivel)); }
      if (u) { soma(1); res = mult(res, pascal(u)); }
      return apara(res); } }
  const mf = minFill(g);
  if (mf.fill.length && LIMIAR > 0) { const A = compl(g), mfA = minFill(A);
    if (2 ** mfA.larg * k <= LIMIAR) { ST.chamadasF++; return F(A, mfA); } }
  const { H, fill, ordem } = mf, cs = pascalPEO(H, ordem);
  soma(1 + cs.length);
  const res = pascal(k).slice(); for (const c of cs) subX2(res, pascal(c));
  const h = H.slice();
  for (let t = fill.length - 1; t >= 0; t--) { const [u, v] = fill[t], S = h[u] & h[v];
    if (ehClique(h, S)) { soma(1); subX2(res, pascal(pc(S))); }
    else { ST.chamadas++; subX2(res, R2(induz(h, S), nivel + 1)); }
    h[u] &= ~BIT[v]; h[v] &= ~BIT[u]; }
  return apara(res); }
// cópia literal (sem as contas de topo) de R do §5n com comp, para conferir que LIMIAR = 0 o reproduz
let STo; function Rold(g) { const k = g.length;
  if (k > 1) { const cs = compsAusentes(g);
    if (cs.length > 1) { let u = 0, res = [1n]; for (const C of cs) { if (pc(C) === 1) { u++; continue; } res = mult(res, Rold(induz(g, C))); }
      if (u) { STo.termos++; res = mult(res, pascal(u)); } return apara(res); } }
  const { H, fill, ordem } = minFill(g), cs = pascalPEO(H, ordem); STo.termos += 1 + cs.length;
  const res = pascal(k).slice(); for (const c of cs) subX2(res, pascal(c)); const h = H.slice();
  for (let t = fill.length - 1; t >= 0; t--) { const [u, v] = fill[t], S = h[u] & h[v];
    if (ehClique(h, S)) { STo.termos++; subX2(res, pascal(pc(S))); } else subX2(res, Rold(induz(h, S)));
    h[u] &= ~BIT[v]; h[v] &= ~BIT[u]; }
  return apara(res); }
// execuções com prazo
function rodaR2(g, lim) { LIMIAR = lim; ST = novoST(); PRAZO = Date.now() + TEMPO; const t0 = Date.now(); let pol = null, est = false;
  try { pol = R2(g, 1); } catch (e) { if (e.message !== 'LIMITE') throw e; est = true; }
  return { pol, st: ST, trab: ST.termos + ST.estados, ms: Date.now() - t0, est }; }
function rodaF(g) { ST = novoST(); PRAZO = Date.now() + TEMPO; const t0 = Date.now(), A = compl(g), mf = minFill(A); let pol = null, est = false;
  try { pol = F(A, mf); } catch (e) { if (e.message !== 'LIMITE') throw e; est = true; }
  return { pol, st: ST, trab: ST.estados, ms: Date.now() - t0, est, larg: mf.larg }; }
const somaCoef = p => p.reduce((a, b) => a + b, 0n);
const LIMS = (process.env.LIMIARES || '0,16,64,256,1024,16384,1048576,inf').split(',').map(s => s === 'inf' ? Infinity : Number(s));
const LIM_PADRAO = process.env.LIMIAR ? (process.env.LIMIAR === 'inf' ? Infinity : Number(process.env.LIMIAR)) : 1048576;
const nomeL = l => l === Infinity ? 'inf(sempre F)' : l === 0 ? '0(nunca F = R comp)' : String(l);
// ---------- modos ----------
const modo = process.argv[2];
if (modo === 'conferir') {
  TEMPO = 1e9; let ok = 0, tot = 0;
  const testa = (g, rot) => { const ref = forcaBruta(g);
    const f = rodaF(g); tot++; if (!igual(f.pol, ref)) { console.log('ERRO F', rot, JSON.stringify(naoArestas(g)), f.pol && f.pol.join(','), ref.join(',')); process.exit(1); } ok++;
    STo = { termos: 0 }; const po = Rold(g); if (!igual(po, ref)) { console.log('ERRO Rold', rot); process.exit(1); }
    for (const l of LIMS) { const r = rodaR2(g, l); tot++;
      if (!igual(r.pol, ref)) { console.log('ERRO R2', rot, 'LIMIAR', l, JSON.stringify(naoArestas(g)), r.pol.join(','), ref.join(',')); process.exit(1); }
      if (l === 0 && r.trab !== STo.termos) { console.log('ERRO LIMIAR=0 nao reproduz termos de R', rot, r.trab, STo.termos); process.exit(1); }
      ok++; } };
  for (let n = 1; n <= 6; n++) { const pares = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pares.push([i, j]); let c = 0;
    for (let E = 0; E < 2 ** pares.length; E++) { testa(mk(n, pares.filter((_, k) => E >> k & 1)), `n=${n} E=${E}`); c++; }
    console.log(`n=${n}: ${c} grafos rotulados (todos): F e R2 (${LIMS.length} limiares) = forca bruta`); }
  let am = 0; for (let n = 7; n <= 12; n++) for (const p of [.2, .4, .5, .6, .8, .9]) for (let s = 1; s <= 25; s++) { testa(aleat(n, p, n * 100003 + Math.round(p * 1000) * 101 + s), `n=${n} p=${p} s=${s}`); am++; }
  console.log(`amostra n=7..12 (mulberry32, 6 densidades x 25, mesmas sementes de aresta-pascal-recursivo.js): ${am} grafos`);
  console.log(`limiares: ${LIMS.map(nomeL).join(', ')}`);
  console.log(`conferencia: (F e R2) = forca bruta em ${ok} de ${tot} execucoes; LIMIAR=0 reproduz os termos de R do §5n (comp) em todos`);
} else if (modo === 'todos') {
  TEMPO = 1e9; const n = +process.argv[3], pares = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pares.push([i, j]);
  const cols = [['F sozinho', null], ...LIMS.map(l => ['R2 LIMIAR=' + nomeL(l), l])];
  const est = cols.map(() => ({ soma: 0, max: -1, pior: null })); const t0 = Date.now(); let N = 0;
  for (let E = 0; E < 2 ** pares.length; E++) { const g = mk(n, pares.filter((_, k) => E >> k & 1)); N++;
    cols.forEach(([, l], i) => { const r = l === null ? rodaF(g) : rodaR2(g, l); const s = est[i]; s.soma += r.trab; if (r.trab > s.max) { s.max = r.trab; s.pior = g; } }); }
  console.log(`== todos n=${n}: ${N} grafos rotulados, ${Date.now() - t0} ms | 2^n = ${2 ** n}`);
  console.log('variante | trabalho medio | trabalho max | pior grafo (primeiro achado): cliques, ausentes');
  cols.forEach(([nm], i) => { const s = est[i]; console.log(`${nm} | ${(s.soma / N).toFixed(3)} | ${s.max} | ${somaCoef(forcaBruta(s.pior))} | ${JSON.stringify(naoArestas(s.pior))}`); });
} else if (modo === 'amostra') {
  const ls = process.env.LIMIARES ? LIMS : [0, 1024, LIM_PADRAO, Infinity];
  console.log('n | p | Q | largA medio/max | largG medio/max | cliques medio/max | F estados medio/max (pulados) | ' + ls.map(l => `R2[${nomeL(l)}] medio/max (estouros)`).join(' | ') + ' | ms');
  for (const lin of (process.argv[3] || '').split(';').filter(Boolean)) { const [n, p, Q] = lin.split(':').map(Number); const t0 = Date.now();
    let sLA = 0, mLA = 0, sLG = 0, mLG = 0, sC = 0, mC = 0n; const F_ = { s: 0, m: 0, ok: 0, e: 0 }, Rs = ls.map(() => ({ s: 0, m: 0, ok: 0, e: 0 }));
    for (let q = 1; q <= Q; q++) { const g = aleat(n, p, n * 100003 + Math.round(p * 1000) * 101 + q);
      const lA = minFill(compl(g)).larg, lG = minFill(g).larg; sLA += lA; mLA = Math.max(mLA, lA); sLG += lG; mLG = Math.max(mLG, lG);
      let ref = null; const f = rodaF(g); if (f.est) F_.e++; else { F_.ok++; F_.s += f.trab; F_.m = Math.max(F_.m, f.trab); ref = f.pol; }
      ls.forEach((l, i) => { const r = rodaR2(g, l), o = Rs[i]; if (r.est) { o.e++; return; } o.ok++; o.s += r.trab; o.m = Math.max(o.m, r.trab);
        if (ref && !igual(ref, r.pol)) { console.log('ERRO R2 != F', n, p, q, l); process.exit(1); } ref = ref || r.pol; });
      const cl = ref ? somaCoef(ref) : null; if (cl !== null) { sC += Number(cl); if (cl > mC) mC = cl; } }
    const cel = o => o.ok ? `${(o.s / o.ok).toFixed(1)} / ${o.m}${o.e ? ` (${o.e})` : ''}` : `- (${o.e})`;
    console.log(`${n} | ${p} | ${Q} | ${(sLA / Q).toFixed(1)}/${mLA} | ${(sLG / Q).toFixed(1)}/${mLG} | ${(sC / Q).toFixed(1)} / ${mC} | ${cel(F_)} | ${Rs.map(cel).join(' | ')} | ${Date.now() - t0}`); }
} else if (modo === 'familias') {
  const ciclo = vs => vs.map((v, i) => [v, vs[(i + 1) % vs.length]]);
  const range = (a, b, s = 1) => { const r = []; for (let i = a; i < b; i += s) r.push(i); return r; };
  const ehQR = q => { const s = new Set(); for (let x = 1; x < q; x++) s.add(x * x % q); return s; };
  const cubico = n => { const r = mulberry32(n * 7919 + 13); for (let tent = 0; tent < 100000; tent++) { const pts = range(0, 3 * n).map(i => Math.floor(i / 3));
      for (let i = pts.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [pts[i], pts[j]] = [pts[j], pts[i]]; }
      const E = [], vis = new Set(); let ok = true; for (let i = 0; i < pts.length; i += 2) { const a = Math.min(pts[i], pts[i + 1]), b = Math.max(pts[i], pts[i + 1]);
        if (a === b || vis.has(a * 1000 + b)) { ok = false; break; } vis.add(a * 1000 + b); E.push([a, b]); }
      if (ok) return mk(n, E); } throw new Error('cubico'); };
  const Fs = {
    'K_{2,m} (n=m+2)': { tam: range(2, 61), g: m => mk(m + 2, range(2, m + 2).flatMap(s => [[0, s], [1, s]])) },
    'K_{m,m} (n=2m)': { tam: range(2, 31), g: m => mk(2 * m, range(0, m).flatMap(a => range(m, 2 * m).map(b => [a, b]))) },
    'complemento de emparelhamento perfeito K_{2,...,2} (n=2m)': { tam: range(2, 31), g: m => compl(mk(2 * m, range(0, m).map(i => [2 * i, 2 * i + 1]))) },
    'K_{3,...,3} (n=3m)': { tam: range(2, 21), g: m => compl(mk(3 * m, range(0, m).flatMap(i => [[3 * i, 3 * i + 1], [3 * i + 1, 3 * i + 2], [3 * i, 3 * i + 2]]))) },
    'complemento de C_n': { tam: range(4, 61), g: n => compl(mk(n, ciclo(range(0, n)))) },
    'C_n': { tam: range(4, 61), g: n => mk(n, ciclo(range(0, n))) },
    't C5 disjuntos (n=5t)': { tam: range(1, 13), g: t => mk(5 * t, range(0, t).flatMap(i => ciclo(range(5 * i, 5 * i + 5)))) },
    't C5 em cadeia, 1 vertice comum (n=4t+1)': { tam: range(1, 16), g: t => mk(4 * t + 1, range(0, t).flatMap(i => ciclo(range(4 * i, 4 * i + 5)))) },
    't C5 em cadeia, 1 aresta comum (n=3t+2)': { tam: range(1, 20), g: t => mk(3 * t + 2, range(0, t).flatMap(i => ciclo(range(3 * i, 3 * i + 5)))) },
    'juncao de t C5 (n=5t)': { tam: range(1, 13), g: t => { const E = range(0, t).flatMap(i => ciclo(range(5 * i, 5 * i + 5))); for (let a = 0; a < 5 * t; a++) for (let b = a + 1; b < 5 * t; b++) if (Math.floor(a / 5) !== Math.floor(b / 5)) E.push([a, b]); return mk(5 * t, E); } },
    'Paley P_q (q primo = 1 mod 4)': { tam: [5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97], g: q => { const R = ehQR(q), E = []; for (let a = 0; a < q; a++) for (let b = a + 1; b < q; b++) if (R.has(b - a)) E.push([a, b]); return mk(q, E); } },
    'complemento de grade k x k (n=k^2)': { tam: range(2, 13), g: k => { const E = []; for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) { if (i + 1 < k) E.push([i * k + j, (i + 1) * k + j]); if (j + 1 < k) E.push([i * k + j, i * k + j + 1]); } return compl(mk(k * k, E)); } },
    'complemento de arvore binaria (heap com n vertices)': { tam: range(4, 129, 4), g: n => compl(mk(n, range(1, n).map(i => [i, (i - 1) >> 1]))) },
    'complemento de cubico aleatorio (n par)': { tam: range(8, 81, 4), g: n => compl(cubico(n)) },
    'G(n, 0.5) (semente da amostra, q=1)': { tam: range(6, 61, 2), g: n => aleat(n, .5, n * 100003 + 500 * 101 + 1) },
  };
  const sel = process.argv[3] ? process.argv[3].split(',') : Object.keys(Fs);
  console.log(`LIMIAR de R2 = ${nomeL(LIM_PADRAO)}; TEMPO_MS = ${TEMPO}; razao = trabalho(linha)/trabalho(linha anterior); exp = log(razao)/log(n/n_ant) (expoente local se fosse n^exp)`);
  for (const nome of Object.keys(Fs)) { if (!sel.some(s => nome.startsWith(s))) continue; const f = Fs[nome];
    console.log(`== ${nome}`); console.log('param | n | M | largA | largG | cliques | R(comp) trab, ms, razao, exp | F estados, ms, razao, exp | R2 trab, chamadasF, prof, ms, razao, exp');
    const para = [false, false, false], ant = [null, null, null];
    for (const t of f.tam) { const g = f.g(t), n = g.length, M = naoArestas(g).length;
      const lA = minFill(compl(g)).larg, lG = minFill(g).larg;
      const rs = [para[0] ? null : rodaR2(g, 0), para[1] ? null : rodaF(g), para[2] ? null : rodaR2(g, LIM_PADRAO)];
      const pols = rs.filter(r => r && !r.est).map(r => r.pol); for (const p of pols) if (!igual(p, pols[0])) { console.log('ERRO: variantes discordam'); process.exit(1); }
      const cl = pols.length ? somaCoef(pols[0]) : null;
      const cel = (r, i, extra) => { if (!r) return '-'; if (r.est) { para[i] = true; return `estourou (${r.ms} ms)`; }
        let s = `${r.trab}${extra ? ', ' + extra(r) : ''}, ${r.ms}`; const a = ant[i];
        if (a && a.trab > 0) { const raz = r.trab / a.trab; s += `, ${raz.toFixed(3)}, ${(Math.log(raz) / Math.log(n / a.n)).toFixed(2)}`; }
        ant[i] = { trab: r.trab, n }; if (r.ms > TEMPO) para[i] = true; return s; };
      console.log(`${t} | ${n} | ${M} | ${lA} | ${lG} | ${cl ?? '?'} | ${cel(rs[0], 0)} | ${cel(rs[1], 1)} | ${cel(rs[2], 2, r => `${r.st.chamadasF}, ${r.st.prof}`)}`);
      if (para.every(Boolean)) break; } }
} else console.log('uso: conferir | todos <n> | amostra "n:p:Q;..." | familias [nomes]');
