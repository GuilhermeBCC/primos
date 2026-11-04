// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.parte2-exploratorio
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-04
// atualizado_em: 2026-11-04
// Algoritmo em construção do Guilherme, PARTE 2 (relacionar as ligações que sobraram da passada), exploratório:
// aplica a esta parte as ideias que o lab já testou. Entrada da parte 2 = as ligações vivas = os 5-cliques (L5)
// (dedução registrada em algoritmo-em-construcao.md). Daqui para cima o script só olha L5 e o grafo.
//   EXATOS (dão ω; contam passos):
//     SUBIDA1   sobe a fita a partir de L5, ligando pares do mesmo prefixo e conferindo só o par de fora.
//     BK-G'     (só a busca; ler as ligações, 10 passos por 5-clique, sai em coluna própria) BK com corte por cores no grafo G' = só as arestas que estão em alguma ligação viva (algum 5-clique).
//               Com ω ≥ 5, ω(G') = ω(G): toda aresta de um clique máximo está num 5-clique dele.
//     BK-G      referência: BK com corte por cores no grafo original (mesmo código de subida-fita.js).
//   TETOS e PISOS (sem busca; conferidos contra ω):
//     NUCLEO5   maior t tal que sobra vértice depois de descascar quem está em menos de C(t−1,4) 5-cliques vivos.
//     ARESTA5   igual, por aresta: aresta em menos de C(t−2,3) 5-cliques vivos sai.
//     CORES     coloração gulosa de G' (teto).
//     PISO      clique guloso em G', vértices em ordem de quantos 5-cliques os contêm.
//     RAZAO     palpite 4 + 5·c5/c4 (exato quando o grafo é um K_t sozinho).
//   FECHOU = piso igual ao menor teto (ω provado sem busca).
// Uso: node parte2-exploratorio.js Q
'use strict';
const Q = +process.argv[2];
let passos = 0;
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const bits = m => { const o = []; while (m) { const v = 31 - Math.clz32(m & -m); o.push(v); m &= m - 1; } return o; };
const Cb = (a, b) => { if (b < 0 || b > a) return 0; let x = 1; for (let i = 0; i < b; i++) x = x * (a - i) / (i + 1); return Math.round(x); };
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function cores(adj, S) { let k = 0; while (S) { k++; let livre = S, cls = 0; while (livre) { passos++; const v = 31 - Math.clz32(livre & -livre); cls |= 1 << v; livre &= ~(adj[v] | 1 << v); } S &= ~cls; } return k; }
function bk(adj, V) {
  let best = 0;
  (function rec(r, P, X) {
    passos++;
    if (!P) { if (!X) best = Math.max(best, r); return; }
    if (r + cores(adj, P) <= best) return;
    let piv = -1, m = -1; for (const u of bits(P | X)) { passos++; const g = pc(P & adj[u]); if (g > m) { m = g; piv = u; } }
    for (const v of bits(P & ~adj[piv])) { rec(r + 1, P & adj[v], X & adj[v]); P &= ~(1 << v); X |= 1 << v; }
  })(0, V, 0);
  return best;
}
function cliquesK(adj, n, k) { // lista de k-cliques (máscaras), só para montar a entrada; custo da parte 1 não entra aqui
  const out = [];
  (function rec(m, cand, d) { if (d === k) { out.push(m); return; } for (const v of bits(cand)) rec(m | 1 << v, cand & adj[v] & ~((2 << v) - 1), d + 1); })(0, (1 << n) - 1, 0);
  return out;
}
function subida1(adj, L) {
  let om = 5;
  while (L.length) {
    const grupo = new Map(), prox = [];
    for (const m of L) { const top = 31 - Math.clz32(m), pre = m & ~(1 << top); if (!grupo.has(pre)) grupo.set(pre, []); grupo.get(pre).push(top); }
    for (const [pre, tops] of grupo) for (let i = 0; i < tops.length; i++) for (let j = i + 1; j < tops.length; j++) {
      passos += 2; if (adj[tops[i]] >> tops[j] & 1) prox.push(pre | 1 << tops[i] | 1 << tops[j]);
    }
    if (prox.length) om++; L = prox;
  }
  return om;
}
function nucleoVert(n, L5, tMax) {
  for (let t = tMax; t >= 5; t--) {
    let V = 0; for (const m of L5) V |= m; const lim = Cb(t - 1, 4);
    for (;;) {
      const c = new Array(n).fill(0); let vivos = 0;
      for (const m of L5) { passos++; if ((m & V) === m) { vivos++; for (const v of bits(m)) c[v]++; } }
      let tirou = 0; for (const v of bits(V)) if (c[v] < lim) { V &= ~(1 << v); tirou = 1; }
      if (!tirou) break;
    }
    if (pc(V) >= t) return t;
  }
  return 4;
}
function nucleoAresta(n, L5, tMax) {
  for (let t = tMax; t >= 5; t--) {
    const lim = Cb(t - 2, 3), morta = new Set(); let vivos = L5.slice();
    for (;;) {
      const c = new Map();
      for (const m of vivos) { passos++; const b = bits(m); for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) { const e = b[i] * 32 + b[j]; c.set(e, (c.get(e) || 0) + 1); } }
      let tirou = false; for (const [e, k] of c) if (k < lim && !morta.has(e)) { morta.add(e); tirou = true; }
      if (!tirou) break;
      vivos = vivos.filter(m => { const b = bits(m); for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) if (morta.has(b[i] * 32 + b[j])) return false; return true; });
    }
    if (vivos.length) { let V = 0; for (const m of vivos) V |= m; if (pc(V) >= t) return t; }
  }
  return 4;
}
function analisar(adj, n) {
  const R = {};
  passos = 0; R.om = bk(adj, (1 << n) - 1); R.bkG = passos;
  const L4 = cliquesK(adj, n, 4), L5 = cliquesK(adj, n, 5);
  if (!L5.length) { R.semL5 = true; return R; }
  const adj2 = new Array(n).fill(0), cnt = new Array(n).fill(0);
  passos = 0;
  for (const m of L5) { const b = bits(m); for (const v of b) { cnt[v]++; adj2[v] |= m & ~(1 << v); } passos += 10; }
  const ler = passos; let V2 = 0; for (const m of L5) V2 |= m;
  passos = 0; const s1 = subida1(adj, L5.slice()); R.sub = passos; if (s1 !== R.om) throw new Error(`SUBIDA1 ${s1} ≠ ${R.om}`);
  passos = 0; const b2 = bk(adj2, V2); R.bkG2 = passos; R.ler = ler; if (b2 !== R.om) throw new Error(`BK-G' ${b2} ≠ ${R.om}`);
  passos = 0; R.cores = cores(adj2, V2);
  R.nuc = nucleoVert(n, L5, R.cores); R.are = nucleoAresta(n, L5, R.cores);
  // piso guloso pela contagem de 5-cliques
  const ordem = bits(V2).sort((a, b) => cnt[b] - cnt[a]); let C = 0; for (const v of ordem) { passos++; if ((adj2[v] & C) === C) C |= 1 << v; }
  R.piso = pc(C); R.sembusca = passos;
  R.razao = Math.round(4 + 5 * L5.length / L4.length);
  R.fechou = R.piso === Math.min(R.cores, R.nuc, R.are);
  return R;
}
function gnp(n, q, r) { const adj = new Array(n).fill(0); for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (r() < q) { adj[a] |= 1 << b; adj[b] |= 1 << a; } return adj; }
function emparelhamento(n) { const adj = new Array(n).fill(0).map((_, i) => ((1 << n) - 1) & ~(1 << i)); for (let i = 0; i + 1 < n; i += 2) { adj[i] &= ~(1 << i + 1); adj[i + 1] &= ~(1 << i); } return adj; }
const med = v => { const s = [...v].sort((x, y) => x - y); return s[s.length >> 1]; };
const mx = v => Math.max(...v);
console.log(`Q=${Q} grafos por linha (sorteados); "med/MAX" = mediana / pior caso. Passos da parte 1 (O(n^5)) NÃO entram; ver passada-arestas.js.`);
console.log('família | n | ω med | sem 5-clique | BK-G med/MAX | ler ligações MAX (=10·c5) | BK-G\' só busca med/MAX | SUBIDA1 med/MAX | erro máx teto CORES/NUCLEO5/ARESTA5 | erro máx PISO | RAZAO acerta | FECHOU sem busca | passos sem busca MAX');
const familias = [];
for (const q of [0.5, 0.75, 0.9]) for (const n of [12, 16, 20, 24, 28]) familias.push({ nome: `G(n,${q})`, n, gerar: r => gnp(n, q, r), Q });
for (const n of [10, 14, 18, 22, 26]) familias.push({ nome: 'K_n − emparelhamento', n, gerar: () => emparelhamento(n), Q: 1 });
const linhas = [];
for (const F of familias) {
  const r = rng(2026 + F.n * 7 + Math.round(F.nome.length * 13)), A = [];
  let sem = 0;
  for (let i = 0; i < F.Q; i++) { const x = analisar(F.gerar(r), F.n); if (x.semL5) sem++; else A.push(x); }
  if (!A.length) { console.log(`${F.nome} | ${F.n} | - | ${sem}/${F.Q} | (sem 5-cliques: a parte 2 não se aplica)`); continue; }
  const g = k => A.map(x => x[k]);
  const L = { nome: F.nome, n: F.n, bkG: mx(g('bkG')), bkG2: mx(g('bkG2')), sub: mx(g('sub')), sb: mx(g('sembusca')), ler: mx(g('ler')) };
  linhas.push(L);
  console.log(`${F.nome} | ${F.n} | ${med(g('om'))} | ${sem}/${F.Q} | ${med(g('bkG'))}/${L.bkG} | ${L.ler} | ${med(g('bkG2'))}/${L.bkG2} | ${med(g('sub'))}/${L.sub} | ${mx(A.map(x => x.cores - x.om))}/${mx(A.map(x => x.nuc - x.om))}/${mx(A.map(x => x.are - x.om))} | ${mx(A.map(x => x.om - x.piso))} | ${A.filter(x => x.razao === x.om).length}/${A.length} | ${A.filter(x => x.fechou).length}/${A.length} | ${L.sb}`);
}
console.log('\nexpoente local p do PIOR CASO entre n consecutivos da mesma família: BK-G | ler ligações | BK-G\' só busca | SUBIDA1 | sem busca');
for (let i = 1; i < linhas.length; i++) { const a = linhas[i - 1], b = linhas[i]; if (a.nome !== b.nome) continue; const p = k => (Math.log(b[k] / a[k]) / Math.log(b.n / a.n)).toFixed(1); console.log(`${b.nome} ${a.n}→${b.n} | ${p('bkG')} | ${p('ler')} | ${p('bkG2')} | ${p('sub')} | ${p('sb')}`); }
