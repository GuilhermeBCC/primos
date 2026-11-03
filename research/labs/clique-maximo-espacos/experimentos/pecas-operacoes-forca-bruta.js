// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.pecas-operacoes-forca-bruta
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-03
// atualizado_em: 2026-11-03
// Pedido do Guilherme (2026-11-03): em dúvida sobre qual PEÇA usar (clique, caminho, cliques ligados a uma aresta,
// arestas opostas...) e qual REFERÊNCIA matemática (primos, mod, divisão, mmc, mdc, congruência...), fazer por força
// bruta: listar todas as peças e todas as operações e ver qual combinação dá um resultado consistente.
// Combinação = peça × codificação × agregação × leitura:
//   peça:        as ocorrências da peça no grafo (lista abaixo, PECAS);
//   codificação: cada ocorrência vira um número (V: produto dos primos dos vértices; E: produto dos primos das arestas;
//                B: máscara de bits dos vértices; S: soma dos primos dos vértices);
//   agregação:   junta as ocorrências (contagem, produto, mmc, mdc, soma, máximo, xor, maior Ω de uma ocorrência);
//   leitura:     um número pequeno tirado do agregado (valor, mod m para m = 2..40, Ω, ω distintos, maior expoente,
//                número de bits).
// "Consistente" (definição deste script): a leitura determina ω(G) — nenhum valor da leitura aparece em dois grafos
// com ω diferente — com tabela de no máximo TAB_MAX valores (senão é decorar o grafo, não uma regra). Treina em
// TODOS os 2^15 grafos rotulados de 6 vértices (que contêm os de 5 e 4, com vértices isolados) e confere a mesma
// tabela em grafos sorteados de 7 e 8 vértices: valor visto com outro ω = contradição; valor nunca visto = sem
// resposta (cobertura).
// Controle positivo: (maximais, V, maiorΩ, valor) é ω por definição e TEM de sair consistente.
// Uso: node pecas-operacoes-forca-bruta.js [amostras_por_n]   (padrão 3000)
'use strict';
const TAB_MAX = 64, NMAX = 8, AMOSTRAS = +(process.argv[2] || 3000);
const MODS = Array.from({ length: 39 }, (_, i) => i + 2);
const PRIMOS = (() => { const p = []; for (let x = 2; p.length < 60; x++) if (p.every(q => x % q)) p.push(x); return p; })();
const eIdx = (a, b) => { if (a > b) [a, b] = [b, a]; return b * (b - 1) / 2 + a; }; // ordem global: grafos menores são prefixo
const NE = NMAX * (NMAX - 1) / 2;
const PV = PRIMOS.slice(0, NMAX), PE = PRIMOS.slice(0, NE);
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };

// fatoração de números pequenos (máscaras e somas de primos de vértice)
const SPF_LIM = 1 << 22, spf = new Int32Array(SPF_LIM);
for (let i = 2; i < SPF_LIM; i++) if (!spf[i]) for (let j = i; j < SPF_LIM; j += i) if (!spf[j]) spf[j] = i;
const fatorar = x => { const f = new Map(); while (x > 1) { const p = spf[x]; f.set(p, (f.get(p) || 0) + 1); x /= p; } return f; };

// ---------- peças: cada ocorrência = { vm: máscara de vértices, ed: índices de aresta }
function pecas(n, adj) {
  const tem = (a, b) => (adj[a] >> b) & 1, out = {};
  const ares = [], aus = [];
  for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) (tem(a, b) ? ares : aus).push({ vm: 1 << a | 1 << b, ed: [eIdx(a, b)], a, b });
  out.aresta = ares; out.ausente = aus;
  const p3 = [];
  for (let c = 0; c < n; c++) for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++)
    if (a !== c && b !== c && tem(c, a) && tem(c, b)) p3.push({ vm: 1 << a | 1 << b | 1 << c, ed: [eIdx(c, a), eIdx(c, b)] });
  out.caminho3 = p3;
  const p4 = [];
  for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) if (b !== a && tem(a, b)) for (let c = 0; c < n; c++)
    if (c !== a && c !== b && tem(b, c)) for (let d = a + 1; d < n; d++) if (d !== b && d !== c && tem(c, d))
      p4.push({ vm: 1 << a | 1 << b | 1 << c | 1 << d, ed: [eIdx(a, b), eIdx(b, c), eIdx(c, d)] });
  out.caminho4 = p4;
  const c4 = [], k3 = [], k4 = [];
  for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++) {
    if (tem(a, b) && tem(a, c) && tem(b, c)) k3.push({ vm: 1 << a | 1 << b | 1 << c, ed: [eIdx(a, b), eIdx(a, c), eIdx(b, c)] });
    for (let d = c + 1; d < n; d++) {
      const vm = 1 << a | 1 << b | 1 << c | 1 << d;
      for (const [w, x, y, z] of [[a, b, c, d], [a, b, d, c], [a, c, b, d]])
        if (tem(w, x) && tem(x, y) && tem(y, z) && tem(z, w)) c4.push({ vm, ed: [eIdx(w, x), eIdx(x, y), eIdx(y, z), eIdx(z, w)] });
      if (tem(a, b) && tem(a, c) && tem(a, d) && tem(b, c) && tem(b, d) && tem(c, d))
        k4.push({ vm, ed: [eIdx(a, b), eIdx(a, c), eIdx(a, d), eIdx(b, c), eIdx(b, d), eIdx(c, d)] });
    }
  }
  out.ciclo4 = c4; out.K3 = k3; out.K4 = k4;
  const op = [];
  for (let i = 0; i < ares.length; i++) for (let j = i + 1; j < ares.length; j++)
    if (!(ares[i].vm & ares[j].vm)) op.push({ vm: ares[i].vm | ares[j].vm, ed: [ares[i].ed[0], ares[j].ed[0]] });
  out.opostas = op; // duas arestas presentes sem vértice comum
  const ind = vm => { const ed = []; for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if ((vm >> a & 1) && (vm >> b & 1) && tem(a, b)) ed.push(eIdx(a, b)); return ed; };
  out.ligadaAresta = ares.map(({ a, b }) => { const vm = (adj[a] & adj[b]) | 1 << a | 1 << b; return { vm, ed: ind(vm) }; });
  const viz = [];
  for (let v = 0; v < n; v++) { const ed = []; for (let u = 0; u < n; u++) if (tem(u, v)) ed.push(eIdx(u, v)); viz.push({ vm: adj[v] | 1 << v, ed }); }
  out.vizinhanca = viz; // N[v]
  const max = [];
  (function bk(R, P, X) {
    if (!P && !X) { if (R) max.push({ vm: R, ed: ind(R) }); return; }
    let Pv = P;
    while (Pv) { const v = 31 - Math.clz32(Pv & -Pv); Pv &= Pv - 1; bk(R | 1 << v, P & adj[v], X & adj[v]); P &= ~(1 << v); X |= 1 << v; }
  })(0, (1 << n) - 1, 0);
  out.maximais = max;
  const omega = max.reduce((m, o) => Math.max(m, pc(o.vm)), 0);
  return { out, omega };
}
const NOMES_PECA = ['aresta', 'ausente', 'caminho3', 'caminho4', 'ciclo4', 'opostas', 'K3', 'K4', 'ligadaAresta', 'vizinhanca', 'maximais'];
const CUSTO = { aresta: 'n²', ausente: 'n²', caminho3: 'n³', caminho4: 'n⁴', ciclo4: 'n⁴', opostas: 'n⁴', K3: 'n³', K4: 'n⁴',
  ligadaAresta: 'n³', vizinhanca: 'n²', maximais: 'até 3^(n/3)' }; // custo de listar as ocorrências no pior caso

// ---------- codificação: ocorrência -> fatoração (Map primo->expoente) e valor BigInt
const COD = {
  V: o => { const f = new Map(); for (let v = 0; v < NMAX; v++) if (o.vm >> v & 1) f.set(PV[v], 1); return f; },
  E: o => { const f = new Map(); for (const e of o.ed) f.set(PE[e], 1); return f; },
  B: o => fatorar(o.vm),
  S: o => { let s = 0; for (let v = 0; v < NMAX; v++) if (o.vm >> v & 1) s += PV[v]; return fatorar(s); },
};
const valorDe = f => { let x = 1n; for (const [p, e] of f) x *= BigInt(p) ** BigInt(e); return x; };

// ---------- agregação -> { f: fatoração (se houver), x: BigInt }
function agregar(nomeAg, fs) {
  if (nomeAg === 'contagem') return { x: BigInt(fs.length) };
  if (nomeAg === 'maiorOmega') { let m = 0; for (const f of fs) { let s = 0; for (const e of f.values()) s += e; m = Math.max(m, s); } return { x: BigInt(m) }; }
  if (nomeAg === 'produto' || nomeAg === 'mmc') {
    const g = new Map();
    for (const f of fs) for (const [p, e] of f) g.set(p, nomeAg === 'produto' ? (g.get(p) || 0) + e : Math.max(g.get(p) || 0, e));
    return { f: g };
  }
  if (nomeAg === 'mdc') {
    if (!fs.length) return { x: 0n }; // mdc da lista vazia = 0
    const g = new Map(fs[0]);
    for (let i = 1; i < fs.length; i++) for (const [p, e] of g) { const e2 = fs[i].get(p) || 0; if (e2 < e) { if (e2) g.set(p, e2); else g.delete(p); } }
    return { f: g };
  }
  const xs = fs.map(valorDe);
  if (nomeAg === 'soma') return { x: xs.reduce((a, b) => a + b, 0n) };
  if (nomeAg === 'maximo') return { x: xs.reduce((a, b) => (b > a ? b : a), 0n) };
  if (nomeAg === 'xor') return { x: xs.reduce((a, b) => a ^ b, 0n) };
}
const AGS = ['contagem', 'maiorOmega', 'produto', 'mmc', 'mdc', 'soma', 'maximo', 'xor'];

// ---------- leituras -> array de [nomeLeitura, chave]
function ler(r) {
  let f = r.f;
  if (!f && r.x > 1n && r.x < BigInt(SPF_LIM)) f = fatorar(Number(r.x));
  if (!f && r.x === 1n) f = new Map();
  const x = r.x !== undefined ? r.x : valorDe(f);
  const res = [['valor', x.toString()], ['bits', x.toString(2).length]];
  for (const m of MODS) {
    let v;
    if (r.f) { v = 1; for (const [p, e] of r.f) for (let i = 0; i < e; i++) v = v * p % m; }
    else v = Number(x % BigInt(m));
    res.push(['mod' + m, v]);
  }
  if (f) {
    let O = 0, M = 0; for (const e of f.values()) { O += e; M = Math.max(M, e); }
    res.push(['Omega', O], ['distintos', f.size], ['maiorExp', M]);
  } else res.push(['Omega', 'na'], ['distintos', 'na'], ['maiorExp', 'na']); // sem fatoração: 'na' entra na tabela,
  return res;                                                                  // para a combinação cobrir todo grafo
}

// ---------- combinações
const combos = new Map(); // chave -> { tab: Map(valor->Int32Array ω), morta, contra, semResp, testados }
function* rodarGrafo(n, adj) {
  const { out, omega } = pecas(n, adj);
  for (const pn of NOMES_PECA) {
    const occ = out[pn];
    for (const cn of Object.keys(COD)) {
      const fs = occ.map(COD[cn]);
      for (const ag of AGS) {
        if ((ag === 'contagem') && cn !== 'V') continue; // contagem não depende da codificação
        for (const [ln, chave] of ler(agregar(ag, fs))) yield [`${pn} | ${ag === 'contagem' ? '-' : cn} | ${ag} | ${ln}`, String(chave), omega];
      }
    }
  }
}
// treino: todos os grafos rotulados de 6 vértices
const N_TREINO = 6, NE6 = N_TREINO * (N_TREINO - 1) / 2;
const adjDe = (n, bitsE) => { const adj = new Array(n).fill(0); for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (bitsE(eIdx(a, b))) { adj[a] |= 1 << b; adj[b] |= 1 << a; } return adj; };
const t0 = Date.now();
for (let g = 0; g < 1 << NE6; g++) {
  for (const [k, chave, om] of rodarGrafo(N_TREINO, adjDe(N_TREINO, e => (g >> e) & 1))) {
    let c = combos.get(k); if (!c) combos.set(k, c = { tab: new Map(), morta: false, contra: 0, semResp: 0, testados: 0 });
    if (c.morta) continue;
    let h = c.tab.get(chave); if (!h) { if (c.tab.size >= TAB_MAX) { c.morta = true; c.tab = null; continue; } c.tab.set(chave, h = new Int32Array(NMAX + 1)); }
    h[om]++;
  }
}
const erroDe = tab => { let err = 0, tot = 0; for (const h of tab.values()) { let s = 0, m = 0; for (const v of h) { s += v; m = Math.max(m, v); } err += s - m; tot += s; } return err / tot; };
const vivas = [...combos].filter(([, c]) => !c.morta).map(([k, c]) => ({ k, c, erro: erroDe(c.tab) }));
console.log(`TREINO | n=${N_TREINO} | grafos=${1 << NE6} | combinacoes=${combos.size} | tabela<=${TAB_MAX}: ${vivas.length} | consistentes: ${vivas.filter(v => v.erro === 0).length} | ${((Date.now() - t0) / 1000).toFixed(1)} s`);

// teste: grafos sorteados de 7 e 8 vértices, só nas combinações consistentes no treino
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const cons = new Map(vivas.filter(v => v.erro === 0).map(v => [v.k, v]));
const r = rng(20261103);
for (const n of [7, 8]) for (let i = 0; i < AMOSTRAS; i++) {
  const q = 0.2 + 0.75 * r(); // densidade variada, para ω ir de 2 a n
  const adj = adjDe(n, () => r() < q);
  for (const [k, chave, om] of rodarGrafo(n, adj)) {
    const v = cons.get(k); if (!v) continue;
    v.c.testados++;
    const h = v.c.tab.get(chave);
    if (!h) v.c.semResp++; else if (!h[om]) v.c.contra++;
  }
}
const prev = h => h.findIndex(x => x > 0);
console.log(`\nCONSISTENTES NO TREINO (n=6), conferidas em ${2 * AMOSTRAS} grafos sorteados de 7 e 8 vértices:`);
console.log('(combinações com a mesma tabela valor->ω e o mesmo teste ficam numa linha só, com "+ k iguais")');
console.log('peça | cod | agregação | leitura || valores na tabela | contradições | sem resposta | custo de listar a peça');
const grupos = new Map();
for (const v of cons.values()) {
  const sig = JSON.stringify([...v.c.tab].map(([x, h]) => [x, prev(h)]).sort()) + `|${v.c.contra}|${v.c.semResp}`;
  if (!grupos.has(sig)) grupos.set(sig, []); grupos.get(sig).push(v);
}
for (const g of [...grupos.values()].sort((a, b) => a[0].c.contra - b[0].c.contra || a[0].c.semResp - b[0].c.semResp)) {
  const v = g[0], pn = v.k.split(' | ')[0];
  console.log(`${v.k}${g.length > 1 ? ` + ${g.length - 1} iguais` : ''} || ${v.c.tab.size} | ${v.c.contra}/${v.c.testados} | ${v.c.semResp}/${v.c.testados} | ${CUSTO[pn]}`);
}
console.log('\nMELHORES NÃO CONSISTENTES (menor erro no treino; erro = fração de grafos fora do ω da maioria do seu valor):');
for (const v of vivas.filter(v => v.erro > 0).sort((a, b) => a.erro - b.erro).slice(0, 15))
  console.log(`${v.k} || valores=${v.c.tab.size} | erro=${(100 * v.erro).toFixed(2)}%`);
// melhor por peça, para ver se alguma peça sozinha chega perto
console.log('\nMENOR ERRO POR PEÇA (treino n=6):');
for (const pn of NOMES_PECA) {
  const b = vivas.filter(v => v.k.startsWith(pn + ' |')).sort((a, c) => a.erro - c.erro)[0];
  console.log(`${pn.padEnd(13)} ${b ? `${(100 * b.erro).toFixed(2)}%  (${b.k})` : 'nenhuma com tabela pequena'}`);
}
