// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.aresta-pascal-recursivo
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-10
// atualizado_em: 2026-11-10
// Pedido do Guilherme (2026-11-10, "polinômio por aresta"; item 3 do §6 de aresta-pascal-vizinhanca-2026-11-08.md,
// "número de dois níveis"): a RECURSÃO completa do telescópio C(G) = (1+x)^n − Σ_t x²·C(h_t[S_t]).
// Algoritmo R(G):
//  1. (flag comp) se o grafo das arestas AUSENTES de G tem mais de uma componente, C(G) = Π C(G_i) (§5h); as
//     componentes de 1 vértice (vértices universais) entram juntas como uma linha de Pascal (1+x)^u.
//  2. H ⊇ G cordal pela ordem de eliminação MIN-FILL (a cada passo, o vértice vivo cuja vizinhança viva tem menos
//     pares não adjacentes; empate: menor grau vivo, depois menor rótulo). Se G é cordal, a ordem não cria fill e
//     só há Pascal. De K_n até H por ordem de Pascal: PASCAL=peo (padrão) usa a ordem de eliminação v_1..v_n
//     (perfeita em H): de i = n−1 até 1, liga v_i aos posteriores que faltam, um a um; a vizinhança comum é a
//     vizinhança posterior atual de v_i, uma clique (nenhum anterior está nela: se v_j, j < i, visse v_i e w, os
//     dois estariam na vizinhança posterior de v_j, que é clique em H, e v_i w já seria aresta). PASCAL=guloso usa
//     o guloso do §2 (qualquer aresta com vizinhança comum clique que mantém o grafo cordal). O modo conferir roda
//     as duas e confere, aresta a aresta, que a vizinhança comum é clique do tamanho declarado.
//     Depois tira as arestas de H − G na ordem INVERSA à de criação do fill; aresta com vizinhança comum S clique
//     dá x²(1+x)^|S|; senão chama R(h[S]) (h = grafo daquele momento).
//  3. Contas: termos = nº de linhas de Pascal somadas em toda a árvore (inclui (1+x)^k de cada chamada e as
//     linhas (1+x)^u dos universais); prof = profundidade máxima (chamada do topo = 1; só aresta ruim aprofunda,
//     as peças do comp ficam no mesmo nível); chamadas = nº de chamadas por aresta ruim (= arestas ruins na árvore);
//     pecas = nº de chamadas para componentes (só com comp).
// Coeficientes em BigInt sempre; conjuntos em BigInt.
// Uso: node aresta-pascal-recursivo.js conferir
//      node aresta-pascal-recursivo.js todos <n>                    (n = 5, 6, 7)
//      node aresta-pascal-recursivo.js amostra "n:p:Q;..."          (sem e com comp)
//      node aresta-pascal-recursivo.js familias [nomes,separados]  (LIMITE_TERMOS, TEMPO_MS por família)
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
const naoArestas = g => { const r = []; for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) if (!(g[i] & BIT[j])) r.push([i, j]); return r; };
const ehClique = (h, S) => { for (const v of bits(S)) if (S & ~BIT[v] & ~h[v]) return false; return true; };
function cordal(h) { let vivo = cheio(h.length);
  for (;;) { if (!vivo) return true; let a = -1; for (const v of bits(vivo)) if (ehClique(h, h[v] & vivo)) { a = v; break; } if (a < 0) return false; vivo &= ~BIT[a]; } }
// polinômios BigInt
const PASC = [[1n]]; const pascal = c => { while (PASC.length <= c) { const a = PASC[PASC.length - 1], b = [1n]; for (let j = 1; j < a.length; j++) b.push(a[j - 1] + a[j]); b.push(1n); PASC.push(b); } return PASC[c]; };
const subX2 = (res, p) => { for (let k = 0; k < p.length; k++) { while (res.length <= k + 2) res.push(0n); res[k + 2] -= p[k]; } };
const mult = (a, b) => { const c = Array(a.length + b.length - 1).fill(0n); for (let i = 0; i < a.length; i++) for (let j = 0; j < b.length; j++) c[i + j] += a[i] * b[j]; return c; };
const apara = a => { while (a.length > 1 && a[a.length - 1] === 0n) a.pop(); return a; };
const igual = (a, b) => { const L = Math.max(a.length, b.length); for (let i = 0; i < L; i++) if ((a[i] || 0n) !== (b[i] || 0n)) return false; return true; };
function forcaBruta(g) { const a = []; const rec = (P, k) => { a[k] = (a[k] || 0) + 1; while (P) { const v = baixo(P); P &= ~BIT[v]; rec(P & g[v], k + 1); } }; rec(cheio(g.length), 0); return a.map(BigInt); }
// subgrafo induzido, rótulos locais 0..k−1
function induz(h, S) { const vs = bits(S), idx = new Map(vs.map((v, i) => [v, i]));
  return vs.map(v => { let m = Z; for (const w of bits(h[v] & S)) m |= BIT[idx.get(w)]; return m; }); }
// componentes do complemento (arestas ausentes)
function compsAusentes(g) { const out = []; let R = cheio(g.length);
  while (R) { const v = baixo(R); let C = BIT[v], fr = BIT[v]; R &= ~BIT[v];
    while (fr) { const w = baixo(fr); fr &= ~BIT[w]; const novos = R & ~g[w]; C |= novos; fr |= novos; R &= ~novos; }
    out.push(C); }
  return out; }
function minFill(g) { const k = g.length, h = g.slice(), fill = [], ordem = []; let vivo = cheio(k);
  while (vivo) { let v = -1, bf = Infinity, bd = Infinity;
    for (const w of bits(vivo)) { const S = h[w] & vivo; let f = 0; for (const a of bits(S)) f += pc(S & ~h[a] & ~BIT[a]); f /= 2; const d = pc(S);
      if (f < bf || (f === bf && d < bd)) { bf = f; bd = d; v = w; } }
    ordem.push(v); const S = bits(h[v] & vivo);
    for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) if (!(h[S[i]] & BIT[S[j]])) { h[S[i]] |= BIT[S[j]]; h[S[j]] |= BIT[S[i]]; fill.push([S[i], S[j]]); }
    vivo &= ~BIT[v]; }
  return { H: h, fill, ordem }; }
// ordem de Pascal de H até K_k: devolve os c (tamanho da vizinhança comum, clique) de cada aresta
let CHECAR = false;
function pascalPEO(H, ordem) { const cs = [], pares = []; let depois = Z;
  for (let i = ordem.length - 1; i >= 0; i--) { const v = ordem[i]; let c = pc(H[v] & depois);
    for (const w of bits(depois & ~H[v])) { cs.push(c); pares.push([v, w]); c++; } depois |= BIT[v]; }
  if (CHECAR) { const h = H.slice(); pares.forEach(([v, w], t) => { const S = h[v] & h[w];
      if (!ehClique(h, S) || pc(S) !== cs[t]) throw new Error('ordem PEO nao e de Pascal'); h[v] |= BIT[w]; h[w] |= BIT[v]; });
    if (!h.every((m, i) => m === (cheio(h.length) & ~BIT[i]))) throw new Error('PEO nao chegou a K_k'); }
  return cs; }
function pascalGuloso(H) { const h = H.slice(), k = h.length, cs = [];
  for (;;) { const pend = naoArestas(h); if (!pend.length) return cs;
    const e = pend.find(([u, v]) => { if (!ehClique(h, h[u] & h[v])) return false; const t = h.slice(); t[u] |= BIT[v]; t[v] |= BIT[u]; return cordal(t); });
    if (!e) throw new Error('guloso de Pascal travou'); cs.push(pc(h[e[0]] & h[e[1]])); h[e[0]] |= BIT[e[1]]; h[e[1]] |= BIT[e[0]]; } }
// ---------- a recursão ----------
let ST, COMP = false, PASCAL = process.env.PASCAL || 'peo', LIMITE = Number(process.env.LIMITE_TERMOS || 5e8);
const novoST = () => ({ termos: 0, prof: 0, chamadas: 0, pecas: 0, topoRuins: 0, topoDois: 0, topoMais: 0, ruinsCordal: 0 });
function soma(n) { ST.termos += n; if (ST.termos > LIMITE) throw new Error('LIMITE'); }
function R(g, nivel) {
  if (nivel > ST.prof) ST.prof = nivel;
  const k = g.length;
  if (COMP && k > 1) { const cs = compsAusentes(g);
    if (cs.length > 1) { let u = 0, res = [1n];
      for (const C of cs) { if (pc(C) === 1) { u++; continue; } ST.pecas++; res = mult(res, R(induz(g, C), nivel)); }
      if (u) { soma(1); res = mult(res, pascal(u)); }
      return apara(res); } }
  const { H, fill, ordem } = minFill(g);
  const cs = PASCAL === 'guloso' ? pascalGuloso(H) : pascalPEO(H, ordem);
  soma(1 + cs.length);
  const res = pascal(k).slice(); for (const c of cs) subX2(res, pascal(c));
  const h = H.slice();
  for (let t = fill.length - 1; t >= 0; t--) { const [u, v] = fill[t], S = h[u] & h[v];
    if (ehClique(h, S)) { soma(1); subX2(res, pascal(pc(S))); }
    else { ST.chamadas++; const sub = induz(h, S), cor = cordal(sub); if (cor) ST.ruinsCordal++;
      const antes = ST.chamadas; subX2(res, R(sub, nivel + 1));
      if (nivel === 1) { ST.topoRuins++; if (ST.chamadas === antes) ST.topoDois++; else ST.topoMais++; } }
    h[u] &= ~BIT[v]; h[v] &= ~BIT[u]; }
  return apara(res); }
function roda(g, comp) { COMP = comp; ST = novoST(); const t0 = Date.now(); let pol = null, estourou = false;
  try { pol = R(g, 1); } catch (e) { if (e.message !== 'LIMITE') throw e; estourou = true; }
  return { pol, st: ST, ms: Date.now() - t0, estourou }; }
const somaCoef = p => p.reduce((a, b) => a + b, 0n);
const M_ = g => naoArestas(g).length;
const fmt = x => typeof x === 'number' && !Number.isInteger(x) ? x.toFixed(1) : String(x);
// ---------- modos ----------
const modo = process.argv[2];
if (modo === 'conferir') {
  CHECAR = true; let ok = 0, tot = 0;
  const testa = (g, rot) => { const ref = forcaBruta(g);
    for (const comp of [false, true]) for (const pm of ['peo', 'guloso']) { PASCAL = pm; const { pol } = roda(g, comp); tot++;
      if (!igual(pol, ref)) { console.log('ERRO', rot, 'comp', comp, 'pascal', pm, 'naoArestas', JSON.stringify(naoArestas(g)), 'R', pol.join(','), 'ref', ref.join(',')); process.exit(1); } ok++; } };
  for (let n = 1; n <= 6; n++) { const pares = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pares.push([i, j]); let c = 0;
    for (let E = 0; E < 2 ** pares.length; E++) { testa(mk(n, pares.filter((_, k) => E >> k & 1)), `n=${n} E=${E}`); c++; }
    console.log(`n=${n}: ${c} grafos rotulados (todos) x 4 variantes (comp nao/sim, pascal peo/guloso): R = forca bruta`); }
  let am = 0; for (let n = 7; n <= 12; n++) for (const p of [.2, .4, .5, .6, .8, .9]) for (let s = 1; s <= 25; s++) { testa(aleat(n, p, n * 100003 + Math.round(p * 1000) * 101 + s), `n=${n} p=${p} s=${s}`); am++; }
  PASCAL = 'peo';
  console.log(`amostra n=7..12 (mulberry32, 6 densidades x 25): ${am} grafos x 4 variantes`);
  console.log(`conferencia: R(G) = forca bruta em ${ok} de ${tot} execucoes; checagem aresta a aresta da ordem PEO de Pascal ligada`);
} else if (modo === 'todos') {
  const n = +process.argv[3], pares = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pares.push([i, j]);
  for (const comp of [false, true]) { const dist = {}, distCh = {}; let pior = null, piorP = null, piorX = null, tR = 0, tD = 0, tM = 0, totCh = 0, totRC = 0, somaT = 0, N = 0; const t0 = Date.now();
    for (let E = 0; E < 2 ** pares.length; E++) { const g = mk(n, pares.filter((_, k) => E >> k & 1)), { st } = roda(g, comp); N++;
      dist[st.prof] = (dist[st.prof] || 0) + 1; distCh[st.chamadas] = (distCh[st.chamadas] || 0) + 1; somaT += st.termos;
      tR += st.topoRuins; tD += st.topoDois; tM += st.topoMais; totCh += st.chamadas; totRC += st.ruinsCordal;
      if (!pior || st.termos > pior.st.termos) pior = { E, g, st: { ...st } }; if (!piorP || st.prof > piorP.st.prof) piorP = { E, g, st: { ...st } };
      const x = st.termos - pares.length + E.toString(2).split('1').length - 2; if (!piorX || x > piorX.x) piorX = { E, g, x, st: { ...st } }; }
    console.log(`== n=${n}, comp=${comp ? 'sim' : 'nao'}: ${N} grafos rotulados, ${Date.now() - t0} ms`);
    console.log('distribuicao de prof:', JSON.stringify(dist), '| distribuicao de chamadas:', JSON.stringify(distCh));
    console.log(`termos: media ${(somaT / N).toFixed(2)}, max ${pior.st.termos} | 2^n = ${2 ** n}`);
    const desc = p => `M=${M_(p.g)} cliques=${somaCoef(forcaBruta(p.g))} termos=${p.st.termos} prof=${p.st.prof} chamadas=${p.st.chamadas} pecas=${p.st.pecas} | ausentes ${JSON.stringify(naoArestas(p.g))}`;
    console.log('pior em termos (primeiro achado):', desc(pior));
    console.log('pior em prof (primeiro achado):', desc(piorP));
    console.log('pior em excesso = termos - (M+1), M+1 = termos de Pascal puro se G fosse cordal (primeiro achado): excesso', piorX.x, '|', desc(piorX));
    console.log(`arestas ruins do topo: ${tR}; fecham em dois niveis (subchamada sem ruins) ${tD}; precisam de mais ${tM}`);
    console.log(`todas as arestas ruins da arvore: ${totCh}; com h[S] cordal ${totRC}`); }
} else if (modo === 'amostra') {
  console.log('n | p | Q | comp | M medio | cliques: media / max | 2^n | termos: media / max | prof: media / max | chamadas: media / max | pecas media | max termos/cliques | max termos/M | estouros | ms total');
  for (const lin of (process.argv[3] || '').split(';').filter(Boolean)) { const [n, p, Q] = lin.split(':').map(Number);
    for (const comp of [false, true]) { let sM = 0, sC = 0n, mC = 0n, sT = 0, mT = 0, sP = 0, mP = 0, sCh = 0, mCh = 0, sPe = 0, rTC = 0, rTM = 0, est = 0, ok = 0; const t0 = Date.now();
      for (let q = 1; q <= Q; q++) { const g = aleat(n, p, n * 100003 + Math.round(p * 1000) * 101 + q), M = M_(g), { pol, st, estourou } = roda(g, comp);
        if (estourou) { est++; continue; } ok++; const cl = somaCoef(pol);
        sM += M; sC += cl; if (cl > mC) mC = cl; sT += st.termos; mT = Math.max(mT, st.termos); sP += st.prof; mP = Math.max(mP, st.prof); sCh += st.chamadas; mCh = Math.max(mCh, st.chamadas); sPe += st.pecas;
        rTC = Math.max(rTC, st.termos / Number(cl)); rTM = Math.max(rTM, st.termos / Math.max(M, 1)); }
      console.log(`${n} | ${p} | ${Q} | ${comp ? 'sim' : 'nao'} | ${(sM / ok).toFixed(1)} | ${(Number(sC) / ok).toFixed(1)} / ${mC} | ${2 ** n} | ${(sT / ok).toFixed(1)} / ${mT} | ${(sP / ok).toFixed(2)} / ${mP} | ${(sCh / ok).toFixed(1)} / ${mCh} | ${(sPe / ok).toFixed(1)} | ${rTC.toFixed(3)} | ${rTM.toFixed(2)} | ${est} | ${Date.now() - t0}`); } }
} else if (modo === 'familias') {
  const ciclo = vs => vs.map((v, i) => [v, vs[(i + 1) % vs.length]]);
  const comp = g => g.map((m, i) => cheio(g.length) & ~m & ~BIT[i]);
  const range = (a, b) => Array.from({ length: b - a }, (_, i) => a + i);
  const F = {
    'K_{2,m} (n=m+2)': { tam: range(2, 61), g: m => mk(m + 2, range(2, m + 2).flatMap(s => [[0, s], [1, s]])) },
    'K_{m,m} (n=2m)': { tam: range(2, 31), g: m => mk(2 * m, range(0, m).flatMap(a => range(m, 2 * m).map(b => [a, b]))) },
    'complemento de emparelhamento perfeito K_{2,...,2} (n=2m)': { tam: range(2, 31), g: m => comp(mk(2 * m, range(0, m).map(i => [2 * i, 2 * i + 1]))) },
    'K_{3,...,3} (n=3m)': { tam: range(2, 21), g: m => comp(mk(3 * m, range(0, m).flatMap(i => [[3 * i, 3 * i + 1], [3 * i + 1, 3 * i + 2], [3 * i, 3 * i + 2]]))) },
    'complemento de C_n': { tam: range(4, 61), g: n => comp(mk(n, ciclo(range(0, n)))) },
    'C_n': { tam: range(4, 61), g: n => mk(n, ciclo(range(0, n))) },
    't C5 disjuntos (n=5t)': { tam: range(1, 13), g: t => mk(5 * t, range(0, t).flatMap(i => ciclo(range(5 * i, 5 * i + 5)))) },
    't C5 em cadeia, 1 vertice comum (n=4t+1)': { tam: range(1, 16), g: t => mk(4 * t + 1, range(0, t).flatMap(i => ciclo(range(4 * i, 4 * i + 5)))) },
    't C5 em cadeia, 1 aresta comum (n=3t+2)': { tam: range(1, 20), g: t => mk(3 * t + 2, range(0, t).flatMap(i => ciclo(range(3 * i, 3 * i + 5)))) },
    'juncao de t C5 (n=5t)': { tam: range(1, 13), g: t => { const E = range(0, t).flatMap(i => ciclo(range(5 * i, 5 * i + 5))); for (let a = 0; a < 5 * t; a++) for (let b = a + 1; b < 5 * t; b++) if (Math.floor(a / 5) !== Math.floor(b / 5)) E.push([a, b]); return mk(5 * t, E); } },
  };
  const TEMPO = Number(process.env.TEMPO_MS || 60000), sel = process.argv[3] ? process.argv[3].split(',') : Object.keys(F);
  for (const nome of Object.keys(F)) { if (!sel.some(s => nome.startsWith(s))) continue; const f = F[nome];
    console.log(`== ${nome}`); console.log('param | n | M | cliques (C(G)(1)) | log2 cliques | termos sem comp | prof | chamadas | ms | termos com comp | prof | chamadas | pecas | ms');
    let paraSem = false, paraCom = false;
    for (const t of f.tam) { const g = f.g(t), n = g.length, M = M_(g);
      const a = paraSem ? null : roda(g, false), b = paraCom ? null : roda(g, true);
      const ref = (a && !a.estourou ? a.pol : (b && !b.estourou ? b.pol : null)); if (a && b && !a.estourou && !b.estourou && !igual(a.pol, b.pol)) { console.log('ERRO comp != sem comp'); process.exit(1); }
      const cl = ref ? somaCoef(ref) : null;
      const cel = r => !r ? '- | - | - | -' : r.estourou ? `> ${LIMITE} (estourou) | - | - | ${r.ms}` : `${r.st.termos} | ${r.st.prof} | ${r.st.chamadas} | ${r.ms}`;
      const celB = r => !r ? '- | - | - | - | -' : r.estourou ? `> ${LIMITE} (estourou) | - | - | - | ${r.ms}` : `${r.st.termos} | ${r.st.prof} | ${r.st.chamadas} | ${r.st.pecas} | ${r.ms}`;
      console.log(`${t} | ${n} | ${M} | ${cl ?? '?'} | ${cl ? Math.log2(Number(cl)).toFixed(2) : '?'} | ${cel(a)} | ${celB(b)}`);
      if (a && (a.estourou || a.ms > TEMPO)) paraSem = true; if (b && (b.estourou || b.ms > TEMPO)) paraCom = true; if (paraSem && paraCom) break; } }
} else console.log('uso: conferir | todos <n> | amostra "n:p:Q;..." | familias [nomes]');
