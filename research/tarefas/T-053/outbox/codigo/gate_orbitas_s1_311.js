// T-053 — gate de orbitas de D4 sob G = S4 x C2.
//
// Entrada: histogramas de padrao de sinal produzidos por enumera_padroes_sinais.cpp.
// Familia de candidatos: PRE-REGISTRADA em bundle/instrucoes.md, secao "A familia de
// candidatos". Nada aqui a reescreve.
//
// GROUND TRUTH primeiro (papel secao 3): antes de emitir qualquer resultado novo, o script
//   (a) reconstroi as 3 tabelas de estratos congeladas (61/73/89/97) do histograma;
//   (b) reproduz as 29 linhas do gate congelado mapa_estratos_nao_globais_s1_309.csv;
//   (c) reconfere o grupo contra o congelado: 91 pares -> 7 classes Q1..Q7 nos tamanhos
//       que auditoria_classificacao_quadratica_c4_gamma.py declara.
// Falhou qualquer uma, nenhum resultado abaixo vale.

"use strict";
const fs = require("fs");
const path = require("path");

const RAIZ = path.resolve(__dirname, "..", "..");
const BUNDLE = path.join(RAIZ, "bundle", "arquivos", "legacy", "labs", "sato_tate_vertical_cliques");
const TAB = path.join(RAIZ, "outbox", "tabelas");
const GATE_PRIMES = [61, 73, 89, 97];
const FORA_DO_GATE = [101, 109, 113];
const TODOS = [...GATE_PRIMES, ...FORA_DO_GATE];
const N = 14, NMASK = 1 << N;
const out = [];
const say = (s) => { out.push(s); console.log(s); };

// ---------------------------------------------------------------- os 14 fatores e o grupo
// all_factors() verbatim de auditoria_classificacao_quadratica_c4_gamma.py
const FACTORS = [];
for (let i = 0; i < 4; i++) { FACTORS.push(["A", i, 0]); FACTORS.push(["A", i, 1]); }
for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) FACTORS.push(["E", i, j]);
const KEY = (f) => f.join("|");
const INDEX = new Map(FACTORS.map((f, i) => [KEY(f), i]));

// transform_factor(f, perm, swap_anchor) verbatim do mesmo modulo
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
// G = S4 x C2, ordem 48, como permutacoes dos 14 indices de fator
const G = [];
for (const perm of permutacoes([0, 1, 2, 3])) for (const swap of [false, true]) {
  const img = FACTORS.map((f) => INDEX.get(KEY(transformFactor(f, perm, swap))));
  if (img.some((v) => v === undefined)) throw new Error("acao do grupo saiu do conjunto de fatores");
  G.push(img);
}

// ------------------------------------------------------- (c) conferencia do grupo congelado
function classifyPair(a, b) {                       // classify_pair verbatim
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

// orbitas de mascaras sob G
function orbitasDeMascaras() {
  const orbId = new Int32Array(NMASK).fill(-1);
  const orbs = [];
  const permMask = (g, m) => { let r = 0; for (let i = 0; i < N; i++) if (m & (1 << i)) r |= (1 << g[i]); return r; };
  for (let m = 0; m < NMASK; m++) {
    if (orbId[m] !== -1) continue;
    const id = orbs.length, membros = new Set();
    for (const g of G) membros.add(permMask(g, m));
    for (const s of membros) orbId[s] = id;
    orbs.push({ id, rep: m, grau: popcount(m), membros: [...membros].sort((a, b) => a - b) });
  }
  return { orbId, orbs };
}
function popcount(x) { let c = 0; while (x) { x &= x - 1; c++; } return c; }

// -------------------------------------------------------------------- leitura e transformada
function lerHistograma(p) {
  const f = path.join(TAB, `hist_sinais_p${p}.csv`);
  const h = new Float64Array(NMASK);
  const linhas = fs.readFileSync(f, "utf8").trim().split(/\r?\n/).slice(1);
  let soma = 0;
  for (const l of linhas) { const c = l.split(","); const m = +c[1], n = +c[3]; h[m] = n; soma += n; }
  return { h, soma, linhas: linhas.length };
}
// Walsh-Hadamard: W[S] = sum_m h[m] * (-1)^popcount(S & m) = soma sobre D4 de prod_{f in S} chi(f)
function wht(h) {
  const w = Float64Array.from(h);
  for (let len = 1; len < NMASK; len <<= 1)
    for (let i = 0; i < NMASK; i += len << 1)
      for (let j = i; j < i + len; j++) { const a = w[j], b = w[j + len]; w[j] = a + b; w[j + len] = a - b; }
  return w;
}
const modNorm = (x, m) => { const r = x % m; return r < 0 ? r + m : r; };

// elementary_coeff(n,d): coeficiente de z^d em (1+z)^(14-n)(1-z)^n
function elementaryCoeff(n, d) {
  let poly = new Array(N + 1).fill(0); poly[0] = 1;
  for (let i = 0; i < N; i++) { const s = i < n ? -1 : 1; for (let k = Math.min(i + 1, N); k >= 1; k--) poly[k] += s * poly[k - 1]; }
  return poly[d];
}

// ============================================================================ GROUND TRUTH
say("[GROUND_TRUTH]");
let gtFalhas = 0;

// (c) grupo
{
  const pares = [], classes = {};
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) pares.push([FACTORS[i], FACTORS[j]]);
  for (const [a, b] of pares) { const c = classifyPair(a, b); classes[c] = (classes[c] || 0) + 1; }
  const tamOk = JSON.stringify(Object.keys(classes).sort().map((k) => [k, classes[k]]))
             === JSON.stringify(Object.keys(TAM_ESPERADO).sort().map((k) => [k, TAM_ESPERADO[k]]));
  // orbitas de pares sob G respeitam as classes (orbit_ok do congelado)
  const { orbId } = orbitasDeMascaras();
  let orbitaRespeitaClasse = true;
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
    const alvo = classifyPair(FACTORS[i], FACTORS[j]);
    for (const g of G) { const a = FACTORS[g[i]], b = FACTORS[g[j]];
      if (classifyPair(a, b) !== alvo) orbitaRespeitaClasse = false; }
  }
  const nOrbPares = new Set();
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) nOrbPares.add(orbId[(1 << i) | (1 << j)]);
  say(`grupo_ordem=${G.length}`);
  say(`grupo_ordem_esperada=48 ok=${G.length === 48}`);
  say(`pares=${pares.length} esperado=91 ok=${pares.length === 91}`);
  say(`classes_tamanhos=${JSON.stringify(classes)}`);
  say(`classes_batem_congelado=${tamOk}`);
  say(`orbitas_de_pares=${nOrbPares.size} classes_congeladas=7 ok=${nOrbPares.size === 7}`);
  say(`orbita_respeita_classe=${orbitaRespeitaClasse}`);
  if (!(tamOk && pares.length === 91 && G.length === 48 && nOrbPares.size === 7 && orbitaRespeitaClasse)) gtFalhas++;
}

// (a) tabelas de estratos congeladas
const HIST = {}, W = {}, COUNT_NEGS = {};
for (const p of TODOS) {
  const { h, soma, linhas } = lerHistograma(p);
  const esperado = (p - 2) * (p - 3) * (p - 4) * (p - 5);
  if (soma !== esperado) { say(`FALHA soma do histograma p=${p}: ${soma} != ${esperado}`); gtFalhas++; }
  HIST[p] = h; W[p] = wht(h);
  const cn = new Array(N + 1).fill(0);
  for (let m = 0; m < NMASK; m++) if (h[m]) cn[popcount(m)] += h[m];
  COUNT_NEGS[p] = cn;
  say(`p=${p} |D4|=${soma} esperado=${esperado} ok=${soma === esperado} padroes_ocupados=${linhas}`);
}

function conferirCongelada(arquivo, colContrib, colRes) {
  const txt = fs.readFileSync(path.join(BUNDLE, "resultados", arquivo), "utf8").trim().split(/\r?\n/);
  const head = txt[0].split(","); let cel = 0, bad = 0;
  for (const l of txt.slice(1)) {
    const c = l.split(","), r = {}; head.forEach((k, i) => r[k] = c[i]);
    const p = +r.p, mod = +r.mod, negs = +r.negs;
    const contribEsp = +r[colContrib], resEsp = +r[colRes];
    const cnt = COUNT_NEGS[p][negs];
    const contrib = cnt * (elementaryCoeff(negs, 7) + elementaryCoeff(negs, 8));
    cel += 4;
    if (+r.zeros !== 0) { bad++; say(`  DIVERGENCIA zeros p=${p} negs=${negs}`); }
    if (cnt !== +r.count) { bad++; say(`  DIVERGENCIA count p=${p} negs=${negs} obtido=${cnt} congelado=${r.count}`); }
    if (contrib !== contribEsp) { bad++; say(`  DIVERGENCIA contribuicao p=${p} negs=${negs} obtido=${contrib} congelado=${contribEsp}`); }
    if (modNorm(contrib, mod) !== resEsp) { bad++; say(`  DIVERGENCIA residuo p=${p} negs=${negs} obtido=${modNorm(contrib, mod)} congelado=${resEsp}`); }
  }
  say(`${arquivo}: linhas=${txt.length - 1} celulas=${cel} divergencias=${bad}`);
  if (bad) gtFalhas++;
  return txt.length - 1;
}
let linhasCongeladas = 0;
linhasCongeladas += conferirCongelada("contra_auditoria_p61_e7_e8_padroes.csv", "contribution_e7e8", "residue_e7e8");
linhasCongeladas += conferirCongelada("classificacao_excecoes_agregados_e7_padroes.csv", "contribution_e7e8", "residue_e7e8");
linhasCongeladas += conferirCongelada("granular_p97_estratos_sinais.csv", "coeff_sum_e7e8", "residue_e7e8");

// (b) reproduzir as 29 linhas do gate congelado
function groupKey(name, negs) {                      // group_key verbatim
  if (name === "individual") return `n=${negs}`;
  if (name === "paridade") return negs % 2 === 0 ? "negs_par" : "negs_impar";
  if (name === "metade") return negs <= 7 ? "n<=7" : "n>=8";
  if (name === "complemento") return `pair=${Math.min(negs, 15 - negs)}`;
  if (name === "faixa_central") return (negs >= 6 && negs <= 9) ? "central_6_9" : "borda";
  throw new Error(name);
}
const AGRUPAMENTOS = ["individual", "paridade", "metade", "complemento", "faixa_central"];
{
  const linhas = [];
  for (const g of AGRUPAMENTOS) {
    const acc = new Map();
    for (const p of GATE_PRIMES) for (let n = 0; n <= N; n++) {
      const cnt = COUNT_NEGS[p][n];
      if (!cnt) continue;                            // estrato ausente: o congelado o IGNORA (OP-116)
      const k = `${groupKey(g, n)} ${p}`;
      acc.set(k, (acc.get(k) || 0) + cnt * (elementaryCoeff(n, 7) + elementaryCoeff(n, 8)));
    }
    const porGrupo = new Map();
    for (const [k, v] of acc) { const [key, p] = k.split(" ");
      if (!porGrupo.has(key)) porGrupo.set(key, []); porGrupo.get(key).push([+p, modNorm(v, +p - 5)]); }
    for (const key of [...porGrupo.keys()].sort()) {
      const res = porGrupo.get(key).sort((a, b) => a[0] - b[0]);
      linhas.push({ grouping: g, group: key,
        residues_gate: res.map(([p, r]) => `${p}:${r}`).join(";"),
        status_gate: res.every(([, r]) => r === 0) ? "FECHA" : "FALHA" });
    }
  }
  const congelado = fs.readFileSync(path.join(BUNDLE, "resultados", "mapa_estratos_nao_globais_s1_309.csv"), "utf8")
    .trim().split(/\r?\n/).slice(1).map((l) => { const c = l.split(","); return { grouping: c[0], group: c[1], residues_gate: c[2], status_gate: c[3] }; });
  let bad = 0;
  const chave = (r) => `${r.grouping}|${r.group}`;
  const meu = new Map(linhas.map((r) => [chave(r), r]));
  for (const r of congelado) { const m = meu.get(chave(r));
    if (!m || m.residues_gate !== r.residues_gate || m.status_gate !== r.status_gate) { bad++;
      say(`  DIVERGENCIA gate ${chave(r)} obtido=${m ? m.residues_gate + "/" + m.status_gate : "AUSENTE"} congelado=${r.residues_gate}/${r.status_gate}`); } }
  say(`gate_s1_309_congelado: linhas=${congelado.length} reproduzidas=${congelado.length - bad} divergencias=${bad}`);
  if (bad || congelado.length !== 29) gtFalhas++;
}
say(`status_ground_truth: ${gtFalhas === 0 ? "PASSOU" : "FALHOU"} (falhas=${gtFalhas})`);
if (gtFalhas) { fs.writeFileSync(path.join(TAB, "saida_gate_orbitas_s1_311.txt"), out.join("\n") + "\n"); process.exit(1); }
say("");

// ================================================================ PREDICAO 2 pre-registrada
say("[PREDICAO_2_W_CONSTANTE_NA_ORBITA]");
const { orbId, orbs } = orbitasDeMascaras();
{
  let viola = 0, checados = 0, maxDesvio = 0;
  for (const o of orbs) { for (const p of TODOS) { const v0 = W[p][o.membros[0]];
    for (const s of o.membros) { checados++; const d = Math.abs(W[p][s] - v0); if (d > 0) { viola++; maxDesvio = Math.max(maxDesvio, d); } } } }
  say(`orbitas=${orbs.length} pares_(orbita,primo)_checados=${checados} violacoes=${viola} desvio_max=${maxDesvio}`);
  say(`predicao_2_confirmada=${viola === 0}`);
}
say("");

// ============================================================== MULTIPLICIDADE, antes de ler
say("[MULTIPLICIDADE]");
const orbsGate = orbs.filter((o) => o.grau >= 1);           // grau 0 = conjunto vazio, fora da familia (d = 1..14)
const porGrau = {};
for (const o of orbsGate) porGrau[o.grau] = (porGrau[o.grau] || 0) + 1;
say(`subconjuntos_possiveis=2^14=${NMASK}`);
say(`orbitas_totais_incluindo_grau_0=${orbs.length}`);
say(`orbitas_ao_gate_graus_1_a_14=${orbsGate.length}`);
for (let d = 1; d <= N; d++) say(`  grau_${d}: orbitas=${porGrau[d] || 0} subconjuntos=${binom(N, d)}`);
function binom(n, k) { let r = 1; for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1); return Math.round(r); }
say("");

// ============================================================================== O GATE
// candidato nivel 1 (familia pre-registrada, item 3): uma orbita = um candidato.
// T_O(p) = soma sobre D4 de soma_{S em O} prod_{f em S} chi(f) = soma_{S em O} W_S(p)
function TO(o, p) { let s = 0; const w = W[p]; for (const m of o.membros) s += w[m]; return s; }

say("[GATE_ORBITAS]");
const linhasGate = [];
for (const o of orbsGate) {
  const res = GATE_PRIMES.map((p) => [p, modNorm(TO(o, p), p - 5)]);
  const inteiros = TODOS.map((p) => TO(o, p));
  const primosPresentes = GATE_PRIMES.length;   // T_O e soma sobre TODO D4: definida em todo primo
  const fecha = res.every(([, r]) => r === 0);
  const zeroInteiroNoGate = GATE_PRIMES.every((p, i) => inteiros[i] === 0);
  const zeroInteiroEm7 = inteiros.every((v) => v === 0);
  linhasGate.push({ orbita: o.id, grau: o.grau, tamanho_orbita: o.membros.length,
    representante: o.rep, primos_presentes: primosPresentes,
    status_incompleto: primosPresentes === 4 ? "COMPLETO" : "INCOMPLETO",
    residues_gate: res.map(([p, r]) => `${p}:${r}`).join(";"),
    status_gate: primosPresentes === 4 && fecha ? "FECHA" : "FALHA",
    T_61: inteiros[0], T_73: inteiros[1], T_89: inteiros[2], T_97: inteiros[3],
    T_101: inteiros[4], T_109: inteiros[5], T_113: inteiros[6],
    zero_inteiro_no_gate: zeroInteiroNoGate, zero_inteiro_em_7_primos: zeroInteiroEm7 });
}
const fecham = linhasGate.filter((r) => r.status_gate === "FECHA");
const incompletas = linhasGate.filter((r) => r.status_incompleto === "INCOMPLETO");
say(`candidatos_nivel_1_ao_gate=${linhasGate.length}`);
say(`linhas_INCOMPLETO=${incompletas.length}   (contadas como fechamento: 0, por construcao)`);
say(`fecham_nos_quatro_primos=${fecham.length}`);
const fechamZero = fecham.filter((r) => r.zero_inteiro_no_gate);
say(`  destes, com T_O = 0 como INTEIRO nos quatro primos=${fechamZero.length}`);
say(`  destes, com T_O = 0 como INTEIRO nos sete primos=${fecham.filter((r) => r.zero_inteiro_em_7_primos).length}`);
say(`  destes, com algum T_O != 0 (fechamento nao trivial)=${fecham.filter((r) => !r.zero_inteiro_no_gate).length}`);
say(`fecham_por_grau=${JSON.stringify(fecham.reduce((a, r) => (a[r.grau] = (a[r.grau] || 0) + 1, a), {}))}`);
say("");

// candidato nivel 2 (item 5): os 5 agrupamentos pre-registrados sobre o rotulo de orbita (grau)
say("[GATE_AGRUPAMENTOS_SOBRE_ROTULO_DE_ORBITA]");
const linhasAgr = [];
for (const g of AGRUPAMENTOS) {
  const grupos = new Map();
  for (const o of orbsGate) { const k = groupKey(g, o.grau); if (!grupos.has(k)) grupos.set(k, []); grupos.get(k).push(o); }
  for (const k of [...grupos.keys()].sort()) {
    const membros = grupos.get(k);
    const inteiros = TODOS.map((p) => membros.reduce((s, o) => s + TO(o, p), 0));
    const res = GATE_PRIMES.map((p, i) => [p, modNorm(inteiros[i], p - 5)]);
    linhasAgr.push({ grouping: g, group: k, orbitas_no_grupo: membros.length, primos_presentes: 4,
      status_incompleto: "COMPLETO", residues_gate: res.map(([p, r]) => `${p}:${r}`).join(";"),
      status_gate: res.every(([, r]) => r === 0) ? "FECHA" : "FALHA",
      T_61: inteiros[0], T_73: inteiros[1], T_89: inteiros[2], T_97: inteiros[3],
      T_101: inteiros[4], T_109: inteiros[5], T_113: inteiros[6],
      zero_inteiro_no_gate: GATE_PRIMES.every((p, i) => inteiros[i] === 0) });
  }
}
const fechamAgr = linhasAgr.filter((r) => r.status_gate === "FECHA");
say(`candidatos_nivel_2_ao_gate=${linhasAgr.length}`);
say(`fecham_nos_quatro_primos=${fechamAgr.length}`);
for (const r of fechamAgr) say(`  ${r.grouping}::${r.group} -> ${r.residues_gate} | T inteiros: ${r.T_61},${r.T_73},${r.T_89},${r.T_97} | zero_inteiro=${r.zero_inteiro_no_gate}`);
say(`TOTAL_candidatos_ao_gate=${linhasGate.length + linhasAgr.length}`);
say(`TOTAL_fechamentos=${fecham.length + fechamAgr.length}`);
say("");

// escreve tabelas
const csv = (rows, cols) => [cols.join(",")].concat(rows.map((r) => cols.map((c) => r[c]).join(","))).join("\n") + "\n";
fs.writeFileSync(path.join(TAB, "gate_orbitas_s1_311.csv"), csv(linhasGate,
  ["orbita", "grau", "tamanho_orbita", "representante", "primos_presentes", "status_incompleto",
   "residues_gate", "status_gate", "T_61", "T_73", "T_89", "T_97", "T_101", "T_109", "T_113",
   "zero_inteiro_no_gate", "zero_inteiro_em_7_primos"]));
fs.writeFileSync(path.join(TAB, "gate_agrupamentos_orbitas_s1_311.csv"), csv(linhasAgr,
  ["grouping", "group", "orbitas_no_grupo", "primos_presentes", "status_incompleto", "residues_gate",
   "status_gate", "T_61", "T_73", "T_89", "T_97", "T_101", "T_109", "T_113", "zero_inteiro_no_gate"]));

// ===================================================== CONTROLE 2 (decisivo): anti-R-13
say("[CONTROLE_ANTI_R13]");
const todosFechamentos = [
  ...fecham.map((r) => ({ rotulo: `orbita_${r.orbita}(grau=${r.grau},|O|=${r.tamanho_orbita})`, ...r })),
  ...fechamAgr.map((r) => ({ rotulo: `${r.grouping}::${r.group}`, ...r })),
];
say(`fechamentos_a_testar=${todosFechamentos.length}`);
let colapsam = 0, sobrevivem = 0, ramoSubstituto = 0;
const detalhe = [];
for (const r of todosFechamentos) {
  const fora = FORA_DO_GATE.map((p, i) => [p, modNorm([r.T_101, r.T_109, r.T_113][i], p - 5)]);
  // LEITURA LITERAL do criterio pre-registrado (Instrucoes, controles, item 2):
  // "Se a igualdade persistir ali [fora do gate], o candidato e identidade formal em Z[p]".
  // Persistir fora do gate e o COLAPSO, nao sobrevivencia. A classificacao decisiva entre
  // "identidade formal em Z[p]" e "forma fechada num anel maior" vem do teste de
  // polinomialidade (polinomialidade_anti_r13.js), nao daqui.
  const zeroSempre = r.zero_inteiro_no_gate && [r.T_101, r.T_109, r.T_113].every((v) => v === 0);
  let veredito;
  if (zeroSempre) { veredito = "COLAPSO_TRIVIAL_T_O_IDENTICAMENTE_ZERO"; colapsam++; }
  else if (fora.every(([, x]) => x === 0)) { veredito = "PERSISTE_FORA_DO_GATE"; sobrevivem++; ramoSubstituto++; }
  else { veredito = "REFUTADO_FORA_DO_GATE"; ramoSubstituto++; }
  detalhe.push({ candidato: r.rotulo, ...(r.grau !== undefined ? { grau: r.grau } : {}),
    residuos_fora_do_gate: fora.map(([p, x]) => `${p}:${x}`).join(";"),
    T_101: r.T_101, T_109: r.T_109, T_113: r.T_113, veredito });
}
say(`colapso_trivial (T_O = 0 em todos os 7 primos)=${colapsam}`);
say(`refutados_pelo_ramo_substituto (avaliacao em 101/109/113)=${ramoSubstituto - sobrevivem}`);
say(`PERSISTEM_FORA_DO_GATE=${sobrevivem}   <- pela leitura LITERAL do criterio, isto e identidade formal`);
say("   (a separacao entre identidade formal em Z[p] e forma fechada em Z[p,u] esta em saida_polinomialidade.txt)");
for (const d of detalhe.slice(0, 5)) say(`  ${JSON.stringify(d)}`);
say(`  [... ${detalhe.length} linhas em anti_r13_orbitas.csv]`);
fs.writeFileSync(path.join(TAB, "anti_r13_orbitas.csv"), csv(detalhe,
  ["candidato", "residuos_fora_do_gate", "T_101", "T_109", "T_113", "veredito"]));
say("");

// ============================== CONTROLE 1: nulo de emparelhamento, COM O PODER MEDIDO
// RC-T-050 achado 1: em T-050 este nulo teve poder EXATAMENTE ZERO. Nao herdo nem assumo:
// meco. O analogo para orbitas e permutar o histograma entre os 16384 padroes de sinal,
// dentro de cada primo (preserva |D4| e a marginal do padrao).
say("[CONTROLE_NULO_DE_EMPARELHAMENTO]");
{
  const M = 200;
  let seed = 20260820;
  const rnd = () => { seed ^= seed << 13; seed >>>= 0; seed ^= seed >> 17; seed ^= seed << 5; seed >>>= 0; return seed / 4294967296; };
  const contagens = [];
  const fechaPorCandidato = new Map(todosFechamentos.map((r) => [r.rotulo, 0]));
  const orbsPorRotulo = new Map();
  for (const r of fecham) orbsPorRotulo.set(`orbita_${r.orbita}(grau=${r.grau},|O|=${r.tamanho_orbita})`,
    { tipo: "orbita", orbs: [orbs[r.orbita]] });
  for (const r of fechamAgr) { const g = r.grouping, k = r.group;
    orbsPorRotulo.set(`${g}::${k}`, { tipo: "agrupamento", orbs: orbsGate.filter((o) => groupKey(g, o.grau) === k) }); }

  for (let it = 0; it < M; it++) {
    const Wp = {};
    for (const p of GATE_PRIMES) {
      const h = Float64Array.from(HIST[p]);
      for (let i = NMASK - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); const t = h[i]; h[i] = h[j]; h[j] = t; }
      Wp[p] = wht(h);
    }
    const somaOrb = (lista, p) => { let s = 0; for (const o of lista) for (const m of o.membros) s += Wp[p][m]; return s; };
    let n = 0;
    for (const o of orbsGate) if (GATE_PRIMES.every((p) => modNorm(somaOrb([o], p), p - 5) === 0)) n++;
    for (const g of AGRUPAMENTOS) { const grupos = new Map();
      for (const o of orbsGate) { const k = groupKey(g, o.grau); if (!grupos.has(k)) grupos.set(k, []); grupos.get(k).push(o); }
      for (const [, lista] of grupos) if (GATE_PRIMES.every((p) => modNorm(somaOrb(lista, p), p - 5) === 0)) n++; }
    contagens.push(n);
    for (const [rot, info] of orbsPorRotulo)
      if (GATE_PRIMES.every((p) => modNorm(somaOrb(info.orbs, p), p - 5) === 0)) fechaPorCandidato.set(rot, fechaPorCandidato.get(rot) + 1);
  }
  const media = contagens.reduce((a, b) => a + b, 0) / M;
  const sd = Math.sqrt(contagens.reduce((a, b) => a + (b - media) ** 2, 0) / M);
  say(`permutacoes M=${media !== null ? M : M}  (piso do papel: 20)`);
  say(`fechamentos_por_permutacao: media=${media.toFixed(3)} sigma=${sd.toFixed(3)} min=${Math.min(...contagens)} max=${Math.max(...contagens)}`);
  say(`observado_real=${fecham.length + fechamAgr.length}`);
  say(`percentil_extremo_resolvivel=1-1/${M}=p${(100 * (1 - 1 / M)).toFixed(1)}`);
  say("poder do nulo POR CANDIDATO que fechou no dado real:");
  let semPoder = 0;
  for (const [rot, c] of fechaPorCandidato) {
    const frac = c / M;
    if (c === M) semPoder++;
    say(`  ${rot}: fecha em ${c}/${M} permutacoes (frequencia=${frac.toFixed(3)}) poder=${c === M ? "ZERO" : (1 - frac).toFixed(3)}`);
  }
  say(`candidatos_para_os_quais_o_nulo_tem_poder_ZERO=${semPoder} de ${fechaPorCandidato.size}`);
}
say("");

// ================================================ dependencia de massa all-positive (S1-311)
say("[DEPENDENCIA_DE_MASSA_ALL_POSITIVE]");
{
  // massa all-positive = estrato negs=0, isto e a mascara 0. Um candidato "depende" dela se
  // remove-la do histograma muda T_O em algum primo do gate.
  const dep = [];
  for (const r of todosFechamentos) {
    const info = r.orbita !== undefined ? [orbs[r.orbita]] : orbsGate.filter((o) => groupKey(r.grouping, o.grau) === r.group);
    let muda = false;
    for (const p of GATE_PRIMES) {
      if (!HIST[p][0]) continue;                       // sem massa all-positive nesse primo
      const h = Float64Array.from(HIST[p]); h[0] = 0; const w2 = wht(h);
      let a = 0, b = 0; for (const o of info) for (const m of o.membros) { a += W[p][m]; b += w2[m]; }
      if (a !== b) muda = true;
    }
    dep.push({ candidato: r.rotulo, depende_de_massa_all_positive: muda });
  }
  const nDep = dep.filter((d) => d.depende_de_massa_all_positive).length;
  say(`N_all_positive por primo: ${TODOS.map((p) => `${p}:${HIST[p][0]}`).join(" ")}`);
  say(`fechamentos_que_dependem_de_massa_all_positive=${nDep} de ${dep.length}`);
  for (const d of dep) say(`  ${d.candidato}: depende=${d.depende_de_massa_all_positive}`);
  fs.writeFileSync(path.join(TAB, "dependencia_all_positive.csv"), csv(dep, ["candidato", "depende_de_massa_all_positive"]));
}

fs.writeFileSync(path.join(TAB, "saida_gate_orbitas_s1_311.txt"), out.join("\n") + "\n");
console.log("\n[saida integral gravada em outbox/tabelas/saida_gate_orbitas_s1_311.txt]");
