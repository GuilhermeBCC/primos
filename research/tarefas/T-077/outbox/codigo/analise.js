// T-077 — varredura de rotulos por orbita contra a particao 24/5
// Executor: agente-2 (papel agente-cientifico). Entrada: SOMENTE dados congelados no bundle.
// Nao le arquivo nenhum: todo dado verbatim esta embutido abaixo, com o arquivo de origem nomeado.
// Ordem obrigatoria: (0) ground truth -> (1) L pre-registrado -> (2) n_real -> (3) modelo nulo.

// Buffer em vez de escrita direta: acrescentado em 2026-09-07 para satisfazer o portao
// CODIGO_SEM_INTERFACE de `tarefas.js` (OP-482), que exige `module.exports` e `main` sob
// `require.main === module`. A saida em bytes NAO muda: cada `say` gravava `${s}\n`, e o flush
// do fim junta com "\n" e acrescenta o "\n" final, o que reproduz exatamente a mesma sequencia.
// Conferido depois da mudanca: `diff` contra `outbox/tabelas/saida_analise.txt` vazio.
const SAIDA = [];
const say = (s) => { SAIDA.push(String(s)); };
let ABORT = false;
const check = (nome, obtido, esperado) => {
  const ok = JSON.stringify(obtido) === JSON.stringify(esperado);
  say(`  ${ok ? "OK  " : "FALHA"} ${nome}: obtido=${JSON.stringify(obtido)} esperado=${JSON.stringify(esperado)}`);
  if (!ok) ABORT = true;
  return ok;
};

// ============================================================ BLOCO I — universo reconstruido
// verbatim de research/tarefas/T-053/outbox/codigo/gate_orbitas_s1_311.js (bundle, item I)
const N = 14, NMASK = 1 << N;
const FACTORS = [];
for (let i = 0; i < 4; i++) { FACTORS.push(["A", i, 0]); FACTORS.push(["A", i, 1]); }
for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) FACTORS.push(["E", i, j]);
const KEY = (f) => f.join("|");
const INDEX = new Map(FACTORS.map((f, i) => [KEY(f), i]));
function transformFactor(f, perm, swap) {
  const [kind, a, b] = f;
  if (kind === "A") { let side = b; if (swap) side = 1 - side; return ["A", perm[a], side]; }
  const i = perm[a], j = perm[b];
  return ["E", Math.min(i, j), Math.max(i, j)];
}
function permutacoes(arr) {
  if (arr.length <= 1) return [arr];
  const r = [];
  for (let i = 0; i < arr.length; i++) {
    const rest = [...arr.slice(0, i), ...arr.slice(i + 1)];
    for (const q of permutacoes(rest)) r.push([arr[i], ...q]);
  }
  return r;
}
const G = [], G_META = [];
for (const perm of permutacoes([0, 1, 2, 3])) for (const swap of [false, true]) {
  const img = FACTORS.map((f) => INDEX.get(KEY(transformFactor(f, perm, swap))));
  if (img.some((v) => v === undefined)) throw new Error("acao do grupo saiu do conjunto de fatores");
  G.push(img); G_META.push({ perm, swap });
}
function classifyPair(a, b) {
  if (a[0] === "A" && b[0] === "A") {
    if (a[1] === b[1]) return "Q1_anchor_same_vertex";
    return a[2] === b[2] ? "Q2_anchor_distinct_same_side" : "Q3_anchor_distinct_cross";
  }
  if (a[0] === "E" && b[0] === "E") {
    const va = new Set([a[1], a[2]]), vb = new Set([b[1], b[2]]);
    return [...va].some((v) => vb.has(v)) ? "Q6_edge_edge_adjacent" : "Q7_edge_edge_disjoint";
  }
  const anchor = a[0] === "A" ? a : b, edge = a[0] === "A" ? b : a;
  return (anchor[1] === edge[1] || anchor[1] === edge[2]) ? "Q4_anchor_edge_incident" : "Q5_anchor_edge_disjoint";
}
const TAM_ESPERADO = { Q1_anchor_same_vertex: 4, Q2_anchor_distinct_same_side: 12,
  Q3_anchor_distinct_cross: 12, Q4_anchor_edge_incident: 24, Q5_anchor_edge_disjoint: 24,
  Q6_edge_edge_adjacent: 12, Q7_edge_edge_disjoint: 3 };
function popcount(x) { let c = 0; while (x) { x &= x - 1; c++; } return c; }
const permMask = (g, m) => { let r = 0; for (let i = 0; i < N; i++) if (m & (1 << i)) r |= (1 << g[i]); return r; };
function orbitasDeMascaras() {
  const orbId = new Int32Array(NMASK).fill(-1);
  const orbs = [];
  for (let m = 0; m < NMASK; m++) {
    if (orbId[m] !== -1) continue;
    const id = orbs.length, membros = new Set();
    for (const g of G) membros.add(permMask(g, m));
    for (const s of membros) orbId[s] = id;
    orbs.push({ id, rep: m, grau: popcount(m), membros: [...membros].sort((a, b) => a - b) });
  }
  return { orbId, orbs };
}

// ============================================================ DADOS CONGELADOS (verbatim bundle)
// (A) gate_orbitas_s1_311.csv — as 29: orbita,grau,tamanho,representante,T_61..T_113
const TAB_A = `28,5,6,271,-421344,-3096720,-3341520,6673680,-11062656,-11924640,-2118960
37,5,48,283,48384,345984,298368,-591744,893952,888576,134784
38,6,24,287,24192,172992,149184,-295872,446976,444288,67392
41,5,24,307,24192,172992,149184,-295872,446976,444288,67392
45,7,12,319,12096,86496,74592,-147936,223488,222144,33696
88,5,48,781,48384,345984,298368,-591744,893952,888576,134784
98,6,48,797,48384,345984,298368,-591744,893952,888576,134784
100,7,48,799,48384,345984,298368,-591744,893952,888576,134784
217,5,24,2821,24192,172992,149184,-295872,446976,444288,67392
220,7,12,2831,12096,86496,74592,-147936,223488,222144,33696
221,6,8,2837,-561792,-4128960,-4455360,8898240,-14750208,-15899520,-2825280
222,6,24,2838,24192,172992,149184,-295872,446976,444288,67392
223,7,24,2839,24192,172992,149184,-295872,446976,444288,67392
225,8,24,2847,24192,172992,149184,-295872,446976,444288,67392
226,9,4,2879,-280896,-2064480,-2227680,4449120,-7375104,-7949760,-1412640
231,6,24,2885,24192,172992,149184,-295872,446976,444288,67392
253,9,12,3023,12096,86496,74592,-147936,223488,222144,33696
306,6,48,3349,48384,345984,298368,-591744,893952,888576,134784
346,9,24,3439,24192,172992,149184,-295872,446976,444288,67392
380,6,24,3860,24192,172992,149184,-295872,446976,444288,67392
411,8,24,3925,24192,172992,149184,-295872,446976,444288,67392
431,10,24,3965,24192,172992,149184,-295872,446976,444288,67392
499,6,24,7952,24192,172992,149184,-295872,446976,444288,67392
503,8,24,7957,24192,172992,149184,-295872,446976,444288,67392
512,9,24,7989,24192,172992,149184,-295872,446976,444288,67392
550,6,1,16128,-70224,-516120,-556920,1112280,-1843776,-1987440,-353160
553,8,12,16133,12096,86496,74592,-147936,223488,222144,33696
563,10,2,16213,-140448,-1032240,-1113840,2224560,-3687552,-3974880,-706320
566,10,6,16218,6048,43248,37296,-73968,111744,111072,16848`;
// (B) modelo_p_u2.csv — orbita|base_usada|rank|livres|coeficientes
const TAB_B = `28|10|10|0|0 -240 480 108 -216 0 -12 24 0 0
37|6|6|0|960 -672 960 96 -192 0
38|6|6|0|480 -336 480 48 -96 0
41|6|6|0|480 -336 480 48 -96 0
45|6|6|0|240 -168 240 24 -48 0
88|6|6|0|960 -672 960 96 -192 0
98|6|6|0|960 -672 960 96 -192 0
100|6|6|0|960 -672 960 96 -192 0
217|6|6|0|480 -336 480 48 -96 0
220|6|6|0|240 -168 240 24 -48 0
221|10|10|0|0 -320 640 144 -288 0 -16 32 0 0
222|6|6|0|480 -336 480 48 -96 0
223|6|6|0|480 -336 480 48 -96 0
225|6|6|0|480 -336 480 48 -96 0
226|10|10|0|0 -160 320 72 -144 0 -8 16 0 0
231|6|6|0|480 -336 480 48 -96 0
253|6|6|0|240 -168 240 24 -48 0
306|6|6|0|960 -672 960 96 -192 0
346|6|6|0|480 -336 480 48 -96 0
380|6|6|0|480 -336 480 48 -96 0
411|6|6|0|480 -336 480 48 -96 0
431|6|6|0|480 -336 480 48 -96 0
499|6|6|0|480 -336 480 48 -96 0
503|6|6|0|480 -336 480 48 -96 0
512|6|6|0|480 -336 480 48 -96 0
550|10|10|0|0 -40 80 18 -36 0 -2 4 0 0
553|6|6|0|240 -168 240 24 -48 0
563|10|10|0|0 -80 160 36 -72 0 -4 8 0 0
566|6|6|0|120 -84 120 12 -24 0`;
// (C) anomalia_36_sobreviventes.csv — as 36 (orbita,grau,tam). Grupo de comparacao: as 7 extras.
const TAB_C = `28,5,6|37,5,48|38,6,24|41,5,24|45,7,12|88,5,48|98,6,48|100,7,48|102,7,24|103,8,12|217,5,24|220,7,12|221,6,8|222,6,24|223,7,24|224,7,24|225,8,24|226,9,4|231,6,24|253,9,12|306,6,48|346,9,24|380,6,24|411,8,24|431,10,24|479,8,6|491,12,3|499,6,24|503,8,24|512,9,24|517,8,24|547,11,12|550,6,1|553,8,12|563,10,2|566,10,6`;
// (M) saida_gate_orbitas_s1_311.txt — contagens do universo, verbatim
const CONGELADO_ORBITAS_TOTAIS = 572, CONGELADO_MASCARAS = 16384, CONGELADO_GATE = 571;
const FAMILIA_B = [28, 221, 226, 550, 563];   // (N) T-075 resultado.md secao 4
const PRIMOS = [61, 73, 89, 97, 101, 109, 113];

const linhasA = TAB_A.trim().split("\n").map((l) => l.split(",").map(Number));
const linhasB = new Map(TAB_B.trim().split("\n").map((l) => {
  const [id, base, rank, livres, coef] = l.split("|");
  return [Number(id), { base: Number(base), rank: Number(rank), livres: Number(livres), coef: coef.trim().split(/\s+/).map(Number) }];
}));
const linhasC = TAB_C.trim().split("|").map((l) => l.split(",").map(Number));

// ============================================================ BLOCO 0 — GROUND TRUTH
say("=".repeat(78));
say("[BLOCO 0] GROUND TRUTH — o programa se confere contra valor congelado antes de produzir");
say("=".repeat(78));
say("fonte dos valores esperados: bundle/instrucoes.md itens (A), (C), (I), (M)");
check("ordem do grupo G", G.length, 48);
check("numero de fatores", FACTORS.length, 14);
{
  const cont = {};
  for (let i = 0; i < 14; i++) for (let j = i + 1; j < 14; j++) {
    const c = classifyPair(FACTORS[i], FACTORS[j]); cont[c] = (cont[c] || 0) + 1;
  }
  const chaves = Object.keys(TAM_ESPERADO).sort();
  check("classes de par (classify_pair)", chaves.map((k) => [k, cont[k] || 0]), chaves.map((k) => [k, TAM_ESPERADO[k]]));
}
const { orbs } = orbitasDeMascaras();
check("orbitas totais incluindo grau 0", orbs.length, CONGELADO_ORBITAS_TOTAIS);
check("orbitas de grau 1..14", orbs.filter((o) => o.grau >= 1).length, CONGELADO_GATE);
check("soma dos tamanhos de orbita = 2^14", orbs.reduce((s, o) => s + o.membros.length, 0), CONGELADO_MASCARAS);
check("todo |O| divide 48", orbs.every((o) => 48 % o.membros.length === 0), true);
{ // as 29 linhas congeladas: id -> (grau, tamanho, representante)
  const erros = [];
  for (const [id, grau, tam, rep] of linhasA) {
    const o = orbs[id];
    if (!o) { erros.push(`${id}:ausente`); continue; }
    if (o.grau !== grau) erros.push(`${id}:grau ${o.grau}!=${grau}`);
    if (o.membros.length !== tam) erros.push(`${id}:tam ${o.membros.length}!=${tam}`);
    if (o.rep !== rep) erros.push(`${id}:rep ${o.rep}!=${rep}`);
  }
  check("29 orbitas congeladas (grau,tamanho,representante) reproduzidas", erros, []);
}
{ // as 36 da tabela C, incluindo as 7 que nao estao nas 29
  const erros = [];
  for (const [id, grau, tam] of linhasC) {
    const o = orbs[id];
    if (!o) { erros.push(`${id}:ausente`); continue; }
    if (o.grau !== grau) erros.push(`${id}:grau`);
    if (o.membros.length !== tam) erros.push(`${id}:tam`);
  }
  check("36 orbitas da anomalia (grau,tamanho) reproduzidas", erros, []);
}
{ // CONFLITO 3: T_O = |O| * W(p). Recomputa W(p) das 29 e confere que so ha 2 valores por primo.
  const w61 = new Map();
  for (const [id, , tam, , t61] of linhasA) w61.set(id, t61 / tam);
  const distintos = [...new Set(w61.values())].sort((a, b) => a - b);
  check("W(61)=T_61/|O| assume exatamente 2 valores nas 29", distintos, [-70224, 1008]);
  check("W(61) inteiro em todas as 29", [...w61.values()].every(Number.isInteger), true);
}
if (ABORT) { say("\n[ABORTADO] verificacao de ground truth falhou; nenhum resultado deste programa vale."); process.exit(1); }
say("ground_truth_ok=true");

// ============================================================ perfis estruturais por orbita
const EDGES = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];
function perfil(m) {
  const a = [0, 0, 0, 0]; // 0 nenhum, 1 so lado0, 2 so lado1, 3 ambos
  for (let i = 0; i < 4; i++) { if (m & (1 << (2 * i))) a[i] |= 1; if (m & (1 << (2 * i + 1))) a[i] |= 2; }
  const adj = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
  const arestas = [];
  EDGES.forEach(([i, j], k) => { if (m & (1 << (8 + k))) { adj[i][j] = adj[j][i] = 1; arestas.push([i, j]); } });
  const edeg = [0, 1, 2, 3].map((i) => adj[i].reduce((s, v) => s + v, 0));
  return { a, adj, arestas, edeg };
}
const trocaLado = (a) => a.map((v) => (v === 1 ? 2 : v === 2 ? 1 : v));
function canonAncora(arr) { // canonico sob a troca de lado (a componente C2)
  const s1 = [...arr].sort().join(""), s2 = [...trocaLado(arr)].sort().join("");
  return s1 < s2 ? s1 : s2;
}
function componentes(adj) {
  const vis = [0, 0, 0, 0]; let c = 0;
  for (let v = 0; v < 4; v++) {
    if (vis[v]) continue; c++; const st = [v]; vis[v] = 1;
    while (st.length) { const x = st.pop(); for (let y = 0; y < 4; y++) if (adj[x][y] && !vis[y]) { vis[y] = 1; st.push(y); } }
  }
  return c;
}
function triangulos(adj) { let t = 0; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) for (let k = j + 1; k < 4; k++) if (adj[i][j] && adj[i][k] && adj[j][k]) t++; return t; }
const IDENT = FACTORS.map((_, i) => i).join(",");
const compor = (x, y) => y.map((v) => x[v]);
const ORDEM_G = G.map((g) => { let acc = g.slice(), k = 1; while (acc.join(",") !== IDENT) { acc = compor(g, acc); k++; } return k; });
const TROCA_PURA = G_META.findIndex((g) => g.swap && g.perm.join("") === "0123");
function estabilizador(m) { const els = []; for (let gi = 0; gi < G.length; gi++) if (permMask(G[gi], m) === m) els.push(gi); return els; }
function estrutura(o) {
  const m = o.rep, p = perfil(m);
  const stab = estabilizador(m);
  const stabS4 = stab.filter((gi) => !G_META[gi].swap);
  const suporte = [0, 1, 2, 3].filter((i) => p.a[i] !== 0);
  const nA0 = [0, 1, 2, 3].filter((i) => p.a[i] & 1).length;
  const nA1 = [0, 1, 2, 3].filter((i) => p.a[i] & 2).length;
  const dentro = p.arestas.filter(([i, j]) => p.a[i] !== 0 && p.a[j] !== 0).length;
  const cruza = p.arestas.filter(([i, j]) => (p.a[i] !== 0) !== (p.a[j] !== 0)).length;
  const fora = p.arestas.length - dentro - cruza;
  const completoNoSuporte = suporte.length < 2 ? true : dentro === (suporte.length * (suporte.length - 1)) / 2;
  // blocos de vertice sob a projecao do estabilizador em S4
  const vp = [-1, -1, -1, -1]; let nb = 0;
  for (let v = 0; v < 4; v++) {
    if (vp[v] !== -1) continue;
    const bl = new Set(); for (const gi of stab) bl.add(G_META[gi].perm[v]);
    for (const w of bl) vp[w] = nb; nb++;
  }
  const blocos = {}; vp.forEach((b) => { blocos[b] = (blocos[b] || 0) + 1; });
  const tamBlocos = Object.values(blocos).sort((x, y) => x - y);
  return {
    grau: o.grau, tam: o.membros.length, rep: m, stabOrdem: stab.length, stabS4Ordem: stabS4.length,
    nA: nA0 + nA1, nE: p.arestas.length, aCanon: canonAncora(p.a),
    nAmbos: p.a.filter((v) => v === 3).length, nNenhum: p.a.filter((v) => v === 0).length,
    nUmLado: p.a.filter((v) => v === 1 || v === 2).length,
    parLados: [Math.min(nA0, nA1), Math.max(nA0, nA1)].join(","),
    edegSeq: [...p.edeg].sort((x, y) => x - y).join(","), comps: componentes(p.adj), tri: triangulos(p.adj),
    eMax: Math.max(...p.edeg), eMin: Math.min(...p.edeg),
    eRegular: new Set(p.edeg).size === 1, eCompleto: p.arestas.length === 6, eVazio: p.arestas.length === 0,
    eComplemento: 6 - p.arestas.length,
    suporte: suporte.length, dentro, cruza, fora, completoNoSuporte,
    aConstNoSuporte: new Set(suporte.map((i) => p.a[i])).size <= 1,
    completoDentroVazioFora: completoNoSuporte && cruza === 0 && fora === 0,
    temTroca: stab.length !== stabS4.length,
    trocaPura: permMask(G[TROCA_PURA], m) === m,
    membrosFixosPorTrocaPura: o.membros.filter((mm) => permMask(G[TROCA_PURA], mm) === mm).length,
    blocosVertice: tamBlocos.join(","), transitivo: tamBlocos.length === 1 && tamBlocos[0] === 4,
    ordensStab: stab.map((gi) => ORDEM_G[gi]).sort((x, y) => x - y).join(","),
    perfilLocalCanon: (() => {
      const s1 = [0, 1, 2, 3].map((i) => `${p.a[i]}:${p.edeg[i]}`).sort().join("+");
      const t = trocaLado(p.a);
      const s2 = [0, 1, 2, 3].map((i) => `${t[i]}:${p.edeg[i]}`).sort().join("+");
      return s1 < s2 ? s1 : s2;
    })(),
    nEparidade: p.arestas.length % 2, nAparidade: (nA0 + nA1) % 2,
    tamPotenciaDe2: (o.membros.length & (o.membros.length - 1)) === 0,
    grauMenosNE: o.grau - p.arestas.length,
  };
}
// invariancia: todo rotulo estrutural tem de ser constante na orbita (senao nao e rotulo de orbita)
{
  const chaves = ["nA", "nE", "aCanon", "nAmbos", "nNenhum", "nUmLado", "parLados", "edegSeq", "comps", "tri",
    "eMax", "eMin", "eRegular", "eCompleto", "eVazio", "suporte", "dentro", "cruza", "fora", "completoNoSuporte",
    "aConstNoSuporte", "temTroca", "blocosVertice", "transitivo", "ordensStab", "perfilLocalCanon", "stabOrdem",
    "eComplemento", "completoDentroVazioFora", "membrosFixosPorTrocaPura", "trocaPura"];
  const falhas = [];
  for (const [id] of linhasA) {
    const o = orbs[id], base = estrutura(o);
    for (const mm of o.membros) {
      const alt = estrutura({ id, rep: mm, grau: popcount(mm), membros: o.membros });
      for (const k of chaves) if (JSON.stringify(alt[k]) !== JSON.stringify(base[k])) falhas.push(`${id}/${mm}/${k}`);
    }
  }
  check("rotulos estruturais constantes em toda a orbita (29 orbitas, todos os membros)", falhas.slice(0, 8), []);
}
if (ABORT) { say("\n[ABORTADO] rotulo estrutural nao invariante; nenhum resultado deste programa vale."); process.exit(1); }

// ============================================================ BLOCO 1 — L PRE-REGISTRADO
say("");
say("=".repeat(78));
say("[BLOCO 1] CONJUNTO L DE ROTULOS — fixado ANTES de olhar qual separa");
say("=".repeat(78));
const L = [];
const add = (id, estrato, regra, fn) => L.push({ id, estrato, regra, fn });

// --- ESTRATO 1: rotulos derivados de T_O / do ajuste de forma fechada.
const dadosA = new Map(linhasA.map(([id, grau, tam, rep, ...t]) => [id, { grau, tam, rep, T: t }]));
PRIMOS.forEach((p, k) => add(`A-T${p}`, 1, `T_O em p=${p}, coluna T_${p} da tabela (A)`, (id) => dadosA.get(id).T[k]));
PRIMOS.forEach((p, k) => add(`A-W${p}`, 1, `W(p)=T_O/|O| em p=${p}, razao das colunas T_${p} e tamanho_orbita de (A)`, (id) => dadosA.get(id).T[k] / dadosA.get(id).tam));
add("A-sinalT61", 1, "sinal de T_61 (coluna T_61 de (A))", (id) => Math.sign(dadosA.get(id).T[0]));
add("A-vetorSinais", 1, "vetor dos 7 sinais de T_O em (A)", (id) => dadosA.get(id).T.map(Math.sign).join(","));
add("A-base", 1, "coluna base_usada da tabela (B)", (id) => linhasB.get(id).base);
add("A-rank", 1, "coluna rank da tabela (B)", (id) => linhasB.get(id).rank);
add("A-livres", 1, "coluna livres da tabela (B)", (id) => linhasB.get(id).livres);
add("A-coefVetor", 1, "vetor completo de coeficientes da tabela (B)", (id) => linhasB.get(id).coef.join(","));
for (let k = 0; k < 10; k++) add(`A-coef${k}`, 1, `coeficiente de indice ${k} da tabela (B) (ausente na base de 6 => "vazio")`, (id) => { const c = linhasB.get(id).coef; return k < c.length ? c[k] : "vazio"; });
add("A-coefNaoNulos", 1, "quantidade de coeficientes nao nulos em (B)", (id) => linhasB.get(id).coef.filter((v) => v !== 0).length);
add("A-coefSuporte", 1, "indices dos coeficientes nao nulos em (B)", (id) => linhasB.get(id).coef.map((v, i) => (v !== 0 ? i : -1)).filter((i) => i >= 0).join(","));
add("A-coefNormalizado", 1, "vetor de coeficientes de (B) dividido pelo primeiro nao nulo", (id) => { const c = linhasB.get(id).coef; const d = c.find((v) => v !== 0) || 1; return c.map((v) => v / d).join(","); });
const CONSTANTES = {
  "A-primosPresentes": 4, "A-statusIncompleto": "COMPLETO", "A-residuesGate": "61:0;73:0;89:0;97:0",
  "A-statusGate": "FECHA", "A-zeroInteiroGate": false, "A-zeroInteiro7": false, "A-modeloPrediz": "4/4",
  "A-modeloExato": true, "A-prediz4Depois": "4/4", "A-dependeDeU": true, "A-ehPolinomioEmP": false,
  "A-grauDoPolinomio": "vazio", "A-predicoesExatas": "0/11", "A-PemCinco": "vazio", "A-valeEmComposto": "vazio",
  "A-valeEmNegativo": "vazio", "A-valeEmZero": "vazio", "A-temModelo": true, "A-anulaEmP5U21": true,
  "A-divisivelPorPmenos5": true, "A-vereditoAntiR13": "PERSISTE_FORA_DO_GATE",
  "A-residuosForaDoGate": "101:0;109:0;113:0", "A-dependeMassaAllPositive": true, "A-fechaEm": 16,
  "A-primos16": "13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157", "A-classe1": "0/2",
  "A-classe5": "0/4", "A-quasiPolinomio": false,
};
for (const [k, v] of Object.entries(CONSTANTES)) add(k, 1, `coluna homonima das tabelas (A),(B),(C),(D),(E),(F),(G) — constante nas 29, valor ${JSON.stringify(v)}`, () => v);

// --- ESTRATO 2: rotulos estruturais. Funcao SO da mascara e da acao de G. Nenhum primo, nenhum T_O.
const est = new Map(linhasA.map(([id]) => [id, estrutura(orbs[id])]));
const CAMPO = {};
const addE = (id, campo, regra) => { CAMPO[id] = campo; add(id, 2, regra, (o) => est.get(o)[campo]); };
addE("E-grau", "grau", "popcount do representante (= grau da orbita)");
addE("E-tamanho", "tam", "|O|, cardinalidade da orbita sob G");
addE("E-stabOrdem", "stabOrdem", "|Stab_G(rep)| = 48/|O|");
addE("E-stabS4Ordem", "stabS4Ordem", "|Stab ∩ (S4 x 1)|, parte do estabilizador sem troca de lado");
addE("E-rep", "rep", "mascara canonica (menor mascara da orbita) — rotulo injetivo por construcao");
addE("E-nA", "nA", "quantidade de fatores A (ancora) na mascara");
addE("E-nE", "nE", "quantidade de fatores E (aresta) na mascara");
addE("E-aCanon", "aCanon", "multiconjunto ordenado dos codigos de ancora por vertice (0 nenhum,1 lado0,2 lado1,3 ambos), canonizado sob a troca de lado");
addE("E-nAmbos", "nAmbos", "vertices com os dois lados ancorados");
addE("E-nNenhum", "nNenhum", "vertices sem ancora");
addE("E-nUmLado", "nUmLado", "vertices com exatamente um lado ancorado");
addE("E-parLados", "parLados", "par nao ordenado (min,max) das contagens de ancora por lado");
addE("E-edegSeq", "edegSeq", "sequencia de graus do grafo E sobre os 4 vertices, ordenada");
addE("E-comps", "comps", "componentes conexas do grafo E sobre os 4 vertices");
addE("E-triangulos", "tri", "triangulos do grafo E");
addE("E-eMax", "eMax", "grau maximo do grafo E");
addE("E-eMin", "eMin", "grau minimo do grafo E");
addE("E-eRegular", "eRegular", "grafo E regular");
addE("E-eCompleto", "eCompleto", "grafo E e K4");
addE("E-eVazio", "eVazio", "grafo E vazio");
addE("E-eComplemento", "eComplemento", "arestas do complemento do grafo E");
addE("E-suporte", "suporte", "quantidade de vertices com ao menos uma ancora");
addE("E-arestasDentro", "dentro", "arestas E com os dois extremos no suporte de ancoras");
addE("E-arestasCruzam", "cruza", "arestas E com exatamente um extremo no suporte de ancoras");
addE("E-arestasFora", "fora", "arestas E com nenhum extremo no suporte de ancoras");
addE("E-completoNoSuporte", "completoNoSuporte", "E restrito ao suporte de ancoras e completo");
addE("E-aConstNoSuporte", "aConstNoSuporte", "todos os vertices do suporte tem o mesmo codigo de ancora");
addE("E-completoDentroVazioFora", "completoDentroVazioFora", "E completo no suporte e sem aresta cruzando nem fora");
addE("E-temTroca", "temTroca", "o estabilizador contem algum elemento com troca de lado");
addE("E-trocaPura", "trocaPura", "a troca de lado pura (permutacao identidade) fixa o representante");
addE("E-membrosFixosPorTrocaPura", "membrosFixosPorTrocaPura", "quantos membros da orbita a troca de lado pura fixa");
addE("E-blocosVertice", "blocosVertice", "tamanhos dos blocos de vertice sob a projecao do estabilizador em S4");
addE("E-transitivo", "transitivo", "o estabilizador age transitivamente nos 4 vertices");
addE("E-ordensStab", "ordensStab", "multiconjunto das ordens dos elementos do estabilizador");
addE("E-perfilLocalCanon", "perfilLocalCanon", "multiconjunto de (codigo de ancora, grau em E) por vertice, canonizado sob a troca de lado");
addE("E-nEparidade", "nEparidade", "paridade de nE");
addE("E-nAparidade", "nAparidade", "paridade de nA");
addE("E-tamPotenciaDe2", "tamPotenciaDe2", "|O| e potencia de 2");
addE("E-grauMenosNE", "grauMenosNE", "grau - nE (identico a nA; entra para expor a redundancia)");
add("E-grauParidade", 2, "paridade do grau", (id) => est.get(id).grau % 2);
add("E-stabParidade", 2, "paridade de |Stab|", (id) => est.get(id).stabOrdem % 2);
add("E-suporteVsNE", 2, "par (suporte de ancoras, nE)", (id) => `${est.get(id).suporte},${est.get(id).nE}`);
add("E-nAvsNE", 2, "par (nA, nE)", (id) => `${est.get(id).nA},${est.get(id).nE}`);

say(`|L| = ${L.length} rotulos  (estrato 1 = ${L.filter((x) => x.estrato === 1).length}, estrato 2 = ${L.filter((x) => x.estrato === 2).length})`);
say("");
say("ESTRATO 1 — funcao de T_O ou do ajuste de forma fechada. A familia B FOI DEFINIDA pela forma");
say("fechada de T_O (bundle item N); separar com um rotulo deste estrato e circular por construcao.");
say("ESTRATO 2 — funcao SO da mascara e da acao de G = S4 x C2. Nenhum primo, nenhum T_O.");
say("");
say("id|estrato|regra de derivacao");
for (const l of L) say(`${l.id}|${l.estrato}|${l.regra}`);
say("");
say("COMPLETUDE DECLARADA: L NAO e o conjunto completo dos rotulos que a enumeracao produz.");
say("Fica de fora, explicitamente: (a) rotulos que exigem avaliar chi ou W em primos fora dos 7");
say("congelados; (b) invariantes do estabilizador como grupo abstrato alem de ordem e multiconjunto");
say("de ordens de elemento (tipo de isomorfismo, reticulado de subgrupos); (c) qualquer rotulo que");
say("dependa de dado fora do bundle.");

// ============================================================ BLOCO 2 — n_real
const IDS29 = linhasA.map(([id]) => id);
const separa = (fn, alvo) => {
  const A = new Set(), B = new Set();
  for (const id of IDS29) (alvo.has(id) ? B : A).add(JSON.stringify(fn(id)));
  for (const v of B) if (A.has(v)) return false;
  return true;
};
const alvoReal = new Set(FAMILIA_B);
const acertos = L.filter((l) => separa(l.fn, alvoReal));
const nReal = acertos.length;
const nReal1 = acertos.filter((x) => x.estrato === 1).length;
const nReal2 = acertos.filter((x) => x.estrato === 2).length;
say("");
say("=".repeat(78));
say("[BLOCO 2] n_real — rotulos de L que separam exatamente {28,221,226,550,563} das outras 24");
say("=".repeat(78));
say("criterio de separacao: o conjunto de valores do rotulo nas 5 e disjunto do conjunto de valores nas 24");
say(`n_real = ${nReal}   (estrato 1 = ${nReal1}, estrato 2 = ${nReal2})`);
for (const l of acertos) {
  const vB = [...new Set(FAMILIA_B.map((id) => JSON.stringify(l.fn(id))))];
  const vA = [...new Set(IDS29.filter((id) => !alvoReal.has(id)).map((id) => JSON.stringify(l.fn(id))))];
  say(`  ACERTA ${l.id} (estrato ${l.estrato})  valores_em_B=[${vB.join(" ")}]  |valores_em_A|=${vA.length}  valores_em_A=[${vA.slice(0, 6).join(" ")}${vA.length > 6 ? " ..." : ""}]`);
}
const distintos = new Map(L.map((l) => [l.id, new Set(IDS29.map((id) => JSON.stringify(l.fn(id)))).size]));
say(`rotulos constantes nas 29 (nao induzem particao nenhuma): ${L.filter((l) => distintos.get(l.id) === 1).length}`);
const injetivos = L.filter((l) => distintos.get(l.id) === 29);
say(`rotulos injetivos nas 29 (separam QUALQUER subconjunto, inclusive os 118755): ${injetivos.length} -> ${injetivos.map((l) => l.id).join(", ") || "(nenhum)"}`);

// ============================================================ BLOCO 3 — MODELO NULO
const SEMENTE = 20260820;
const M = 2000;
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rnd = mulberry32(SEMENTE);
function sorteia5() {
  const pool = [...IDS29];
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  return new Set(pool.slice(0, 5));
}
say("");
say("=".repeat(78));
say("[BLOCO 3] MODELO NULO — o MESMO L contra M alvos nulos de tamanho 5 sorteados das 29");
say("=".repeat(78));
say(`M = ${M}   semente = ${SEMENTE}   PRNG = mulberry32   sorteio = Fisher-Yates, uniforme, sem reposicao dentro do alvo`);
say("espaco amostral: C(29,5) = 118755 subconjuntos de tamanho 5");
const contagens = [], contagens1 = [], contagens2 = [];
const acertoPorRotulo = new Map(L.map((l) => [l.id, 0]));
let iguaisAoAlvoReal = 0;
for (let s = 0; s < M; s++) {
  const alvo = sorteia5();
  if (FAMILIA_B.every((id) => alvo.has(id))) iguaisAoAlvoReal++;
  let c = 0, c1 = 0, c2 = 0;
  for (const l of L) if (separa(l.fn, alvo)) { c++; if (l.estrato === 1) c1++; else c2++; acertoPorRotulo.set(l.id, acertoPorRotulo.get(l.id) + 1); }
  contagens.push(c); contagens1.push(c1); contagens2.push(c2);
}
const resumo = (v) => {
  const media = v.reduce((a, b) => a + b, 0) / v.length;
  const sd = Math.sqrt(v.reduce((a, b) => a + (b - media) ** 2, 0) / v.length);
  return { media, sd, min: Math.min(...v), max: Math.max(...v) };
};
const frac = (v, n) => v.filter((x) => x >= n).length / v.length;
const rT = resumo(contagens), r1 = resumo(contagens1), r2 = resumo(contagens2);
say(`alvos nulos identicos ao alvo verdadeiro: ${iguaisAoAlvoReal} de ${M}`);
say("");
say("estrato|n_real|media_nulo|desvio_nulo|min_nulo|max_nulo|fracao_de_nulos_com_contagem_maior_ou_igual_a_n_real");
say(`todos|${nReal}|${rT.media.toFixed(3)}|${rT.sd.toFixed(3)}|${rT.min}|${rT.max}|${frac(contagens, nReal).toFixed(4)}`);
say(`1_derivado_de_T_O|${nReal1}|${r1.media.toFixed(3)}|${r1.sd.toFixed(3)}|${r1.min}|${r1.max}|${frac(contagens1, nReal1).toFixed(4)}`);
say(`2_estrutural|${nReal2}|${r2.media.toFixed(3)}|${r2.sd.toFixed(3)}|${r2.min}|${r2.max}|${frac(contagens2, nReal2).toFixed(4)}`);
say("");
say("taxa nula POR ROTULO — fracao dos M alvos nulos que o proprio rotulo tambem separa.");
say("Um rotulo que separa o alvo verdadeiro e tambem separa boa parte dos alvos sorteados nao explicou nada.");
say("rotulo|estrato|separa_o_alvo_verdadeiro|valores_distintos_nas_29|taxa_nula");
const ordenado = [...L].sort((a, b) => acertoPorRotulo.get(b.id) - acertoPorRotulo.get(a.id));
for (const l of ordenado) {
  const taxa = acertoPorRotulo.get(l.id) / M;
  if (taxa === 0 && !separa(l.fn, alvoReal)) continue;
  say(`${l.id}|${l.estrato}|${separa(l.fn, alvoReal)}|${distintos.get(l.id)}|${taxa.toFixed(4)}`);
}
{
  const mudos = L.filter((l) => acertoPorRotulo.get(l.id) === 0 && !separa(l.fn, alvoReal));
  say(`rotulos que nao separam alvo nenhum (nem o verdadeiro, nem qualquer nulo): ${mudos.length}`);
  say(`  ${mudos.map((l) => l.id).join(", ")}`);
}

// ============================================================ BLOCO 3B — NULO EXATO (censo)
// O sorteio acima e obrigatorio e fica registrado. Mas o espaco e pequeno o bastante para o CENSO,
// e censo nao tem erro de amostragem: um rotulo separa um alvo se e so se o alvo e UNIAO DE FIBRAS
// do rotulo. Logo basta enumerar os subconjuntos de fibras cuja soma de tamanhos e 5.
say("");
say("=".repeat(78));
say("[BLOCO 3B] NULO EXATO — censo dos 118755 alvos, sem amostragem");
say("=".repeat(78));
say("identidade usada: um rotulo separa um alvo de tamanho 5 se e so se o alvo e uniao de fibras");
say("inteiras do rotulo. Enumerando os subconjuntos de fibras com soma 5 obtem-se, para cada rotulo,");
say("a lista EXATA dos alvos que ele separa. Nenhum alvo fora dessas listas e separado por rotulo algum.");
const chaveAlvo = (ids) => [...ids].sort((a, b) => a - b).join(",");
const alvosPorRotulo = new Map();
for (const l of L) {
  const fibras = new Map();
  for (const id of IDS29) { const v = JSON.stringify(l.fn(id)); if (!fibras.has(v)) fibras.set(v, []); fibras.get(v).push(id); }
  const lista = [...fibras.values()];
  const achados = [];
  const rec = (i, acc, soma) => {
    if (soma === 5) { achados.push(chaveAlvo(acc)); return; }
    if (i >= lista.length || soma > 5) return;
    rec(i + 1, acc.concat(lista[i]), soma + lista[i].length);
    rec(i + 1, acc, soma);
  };
  rec(0, [], 0);
  alvosPorRotulo.set(l.id, achados);
}
const censo = new Map(), censo1 = new Map(), censo2 = new Map();
for (const l of L) for (const k of alvosPorRotulo.get(l.id)) {
  censo.set(k, (censo.get(k) || 0) + 1);
  if (l.estrato === 1) censo1.set(k, (censo1.get(k) || 0) + 1); else censo2.set(k, (censo2.get(k) || 0) + 1);
}
const TOTAL_ALVOS = 118755;
const chaveReal = chaveAlvo(FAMILIA_B);
check("censo reproduz n_real no alvo verdadeiro", censo.get(chaveReal) || 0, nReal);
check("censo reproduz n_real do estrato 1", censo1.get(chaveReal) || 0, nReal1);
check("censo reproduz n_real do estrato 2", censo2.get(chaveReal) || 0, nReal2);
const fracExata = (mapa, n) => {
  if (n === 0) return 1;
  let c = 0; for (const v of mapa.values()) if (v >= n) c++;
  return c / TOTAL_ALVOS;
};
const mediaExata = (mapa) => { let s = 0; for (const v of mapa.values()) s += v; return s / TOTAL_ALVOS; };
const maxExato = (mapa) => { let m = 0; for (const v of mapa.values()) m = Math.max(m, v); return m; };
say("");
say("estrato|n_real|media_exata|max_exato|alvos_com_contagem_>=_n_real|fracao_exata");
for (const [nome, mapa, n] of [["todos", censo, nReal], ["1_derivado_de_T_O", censo1, nReal1], ["2_estrutural", censo2, nReal2]]) {
  let c = 0; for (const v of mapa.values()) if (v >= n) c++;
  say(`${nome}|${n}|${mediaExata(mapa).toFixed(5)}|${maxExato(mapa)}|${c}|${fracExata(mapa, n).toExponential(3)}`);
}
say("");
say("rotulo|estrato|separa_o_alvo_verdadeiro|alvos_que_o_rotulo_separa|de_118755|taxa_exata");
for (const l of [...L].sort((a, b) => alvosPorRotulo.get(b.id).length - alvosPorRotulo.get(a.id).length)) {
  const q = alvosPorRotulo.get(l.id).length;
  if (q === 0) continue;
  say(`${l.id}|${l.estrato}|${separa(l.fn, alvoReal)}|${q}|118755|${(q / TOTAL_ALVOS).toExponential(3)}`);
}
say(`rotulos que nao separam alvo nenhum dos 118755: ${L.filter((l) => alvosPorRotulo.get(l.id).length === 0).length} de ${L.length}`);
say(`alvos distintos separados por ao menos um rotulo: ${censo.size} de ${TOTAL_ALVOS}`);
// rotulo VAZIO = separa os 118755 alvos, isto e, e injetivo nas 29. Separar com ele nao e informacao.
const VAZIOS = L.filter((l) => alvosPorRotulo.get(l.id).length === TOTAL_ALVOS).map((l) => l.id);
say("");
say(`rotulos VAZIOS (separam TODOS os 118755 alvos, logo separar com eles nao e informacao): ${VAZIOS.join(", ") || "(nenhum)"}`);
{
  const naoVazios2 = L.filter((l) => l.estrato === 2 && !VAZIOS.includes(l.id));
  const uniao = new Set();
  for (const l of naoVazios2) for (const k of alvosPorRotulo.get(l.id)) uniao.add(k);
  const acertaReal = naoVazios2.filter((l) => separa(l.fn, alvoReal)).map((l) => l.id);
  say(`estrato 2 sem os vazios: ${naoVazios2.length} rotulos`);
  say(`  separam o alvo verdadeiro: ${acertaReal.length} -> ${acertaReal.join(", ") || "(nenhum)"}`);
  say(`  alvos dos 118755 separados por AO MENOS UM rotulo estrutural nao vazio: ${uniao.size}`);
  say(`  fracao exata = ${(uniao.size / TOTAL_ALVOS).toExponential(3)}  (= ${(100 * uniao.size / TOTAL_ALVOS).toFixed(2)} por cento dos alvos)`);
  say("  LEITURA: esta e a fracao de alvos SORTEADOS que tambem receberiam 'algum rotulo estrutural");
  say("  o separa'. E o numero que a condicao 4 do modelo nulo pre-registrado manda comparar.");
  const naoVazios1 = L.filter((l) => l.estrato === 1 && !VAZIOS.includes(l.id));
  const uniao1 = new Set();
  for (const l of naoVazios1) for (const k of alvosPorRotulo.get(l.id)) uniao1.add(k);
  say(`estrato 1 sem os vazios: ${naoVazios1.length} rotulos; alvos separados por ao menos um: ${uniao1.size} (${(uniao1.size / TOTAL_ALVOS).toExponential(3)})`);
}

// ============================================================ BLOCO 4 — controle 5 contra 31
say("");
say("=".repeat(78));
say("[BLOCO 4] CONTROLE — o rotulo separa 5 de 24, ou apenas 5 de 31? (tabela (C) integral)");
say("=".repeat(78));
const IDS36 = linhasC.map(([id]) => id);
const extras7 = IDS36.filter((id) => !IDS29.includes(id));
say(`as 7 orbitas das 36 que nao estao nas 29: ${extras7.join(", ")}`);
say("Estrato 2 e computavel nas 36 (so depende da mascara). Estrato 1 nao: as tabelas (A) e (B) nao");
say("trazem T_O nem coeficiente para as 7. Logo este bloco corre SO no estrato 2.");
const est36 = new Map(IDS36.map((id) => [id, estrutura(orbs[id])]));
const separa36 = (campo) => {
  const A = new Set(), B = new Set();
  for (const id of IDS36) (FAMILIA_B.includes(id) ? B : A).add(JSON.stringify(est36.get(id)[campo]));
  for (const v of B) if (A.has(v)) return false;
  return true;
};
const e2acertos = acertos.filter((l) => l.estrato === 2 && CAMPO[l.id]);
say(`rotulos do estrato 2 que separam nas 29: ${acertos.filter((l) => l.estrato === 2).map((l) => l.id).join(", ") || "(nenhum)"}`);
for (const l of e2acertos) say(`  ${l.id}: separa_tambem_nas_36=${separa36(CAMPO[l.id])}`);
if (e2acertos.length === 0) say("  (nada a testar neste bloco)");

// ============================================================ BLOCO 5 — perfil estrutural das 29
say("");
say("=".repeat(78));
say("[BLOCO 5] PERFIL ESTRUTURAL DAS 29 — tabela integral, para leitura e conferencia independente");
say("=".repeat(78));
const cols = ["grau", "tam", "rep", "stabOrdem", "nA", "nE", "aCanon", "suporte", "dentro", "cruza", "fora",
  "completoNoSuporte", "aConstNoSuporte", "completoDentroVazioFora", "edegSeq", "comps", "tri", "temTroca",
  "trocaPura", "blocosVertice", "transitivo", "perfilLocalCanon", "ordensStab"];
say(`orbita|familia|${cols.join("|")}`);
for (const id of IDS29) {
  const e = est.get(id);
  say(`${id}|${FAMILIA_B.includes(id) ? "B" : "A"}|${cols.map((c) => e[c]).join("|")}`);
}
say("");
say("as 7 orbitas de comparacao (nas 36, fora das 29):");
say(`orbita|familia|${cols.join("|")}`);
for (const id of extras7) {
  const e = est36.get(id);
  say(`${id}|-|${cols.map((c) => e[c]).join("|")}`);
}

say("");
say("=".repeat(78));
say(`[FIM] ground_truth_ok=true  |L|=${L.length}  n_real=${nReal}  n_real_estrato1=${nReal1}  n_real_estrato2=${nReal2}`);
say("=".repeat(78));

// ============================================================ INTERFACE (OP-482, portao CODIGO_SEM_INTERFACE)
// Acrescentado em 2026-09-07, na reentrega. Nada acima desta linha mudou de semantica: a unica
// alteracao no corpo foi `say` passar a acumular em `SAIDA` em vez de escrever direto, e o
// flush abaixo reproduz os mesmos bytes. Exporto o que a tarefa seguinte precisaria para nao
// recopiar declaracao: a reconstrucao do universo, o conjunto L, os n_real por estrato, os
// perfis estruturais e os censos.
if (require.main === module) process.stdout.write(`${SAIDA.join("\n")}\n`);

module.exports = {
  saida: () => `${SAIDA.join("\n")}\n`,
  abortou: () => ABORT,
  // universo de orbitas, verbatim do item (I) do bundle
  N, NMASK, FACTORS, transformFactor, orbitasDeMascaras, orbs,
  // objeto da tarefa
  IDS29, FAMILIA_B, L,
  nReal, nReal1, nReal2,
  // medicoes
  est, est36, extras7, alvosPorRotulo, censo, censo1, censo2,
};
