// T-053 — as 36 orbitas que fecham e NAO sao polinomio em p: o que sao?
//
// Hipotese estrutural, registrada aqui antes do teste cego: T_O nao e polinomio em p, mas e
// polinomio em (p, u^2), onde p = u^2 + v^2 com u impar (decomposicao gaussiana, unica).
// Isso e falseavel: ajusto em 16 primos e PREDIGO 4 primos que nao entraram no ajuste —
// e os 4 (173,181,193,197) foram enumerados DEPOIS de a hipotese ser formada, entao a
// predicao e cega no sentido forte, nao apenas em held-out.
//
// AVISO que nao se omite: R-13 morreu por erro semantico DEPOIS de 5 predicoes cegas
// out-of-sample com erro zero. Predicao exata fora da amostra NAO estabelece conteudo
// aritmetico. Aqui ela serve so para separar "nao e polinomio em p" de "nao tem forma
// fechada nenhuma" — e nada mais.
//
// Aritmetica exata (BigInt racional) do inicio ao fim.

"use strict";
const fs = require("fs");
const path = require("path");
const RAIZ = path.resolve(__dirname, "..", "..");
const TAB = path.join(RAIZ, "outbox", "tabelas");
const N = 14, NMASK = 1 << N;
const out = [];
const say = (s) => { out.push(s); console.log(s); };

const AJUSTE = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149, 157];
const CEGOS = [173, 181, 193, 197];
const TODOS = [...AJUSTE, ...CEGOS];
const ENUMERADOS_DEPOIS = [173, 181, 193, 197];

// u^2 com p = u^2 + v^2, u impar — derivado, nao tabelado
function uQuadrado(p) {
  for (let u = 1; u * u <= p; u += 2) { const r = p - u * u; const s = Math.round(Math.sqrt(r)); if (s * s === r) return u * u; }
  throw new Error(`p=${p} nao e soma de dois quadrados`);
}
const U2 = {}; for (const p of TODOS) U2[p] = uQuadrado(p);

// ------------------------------------------------------------------- racionais exatos
const abs = (a) => (a < 0n ? -a : a);
function gcd(a, b) { a = abs(a); b = abs(b); while (b) { const t = a % b; a = b; b = t; } return a; }
function R(n, d = 1n) { n = BigInt(n); d = BigInt(d); if (d === 0n) throw new Error("den 0");
  if (d < 0n) { n = -n; d = -d; } const g = gcd(n, d) || 1n; return { n: n / g, d: d / g }; }
const rAdd = (a, b) => R(a.n * b.d + b.n * a.d, a.d * b.d);
const rSub = (a, b) => R(a.n * b.d - b.n * a.d, a.d * b.d);
const rMul = (a, b) => R(a.n * b.n, a.d * b.d);
const rDiv = (a, b) => R(a.n * b.d, a.d * b.n);
const rZero = (a) => a.n === 0n;
const rStr = (a) => (a.d === 1n ? `${a.n}` : `${a.n}/${a.d}`);

// Eliminacao de Gauss exata sobre sistema possivelmente sobredeterminado / deficiente.
// Retorna {x, rank, livres} com variaveis livres em zero, ou null se INCONSISTENTE
// (isto e: o modelo nao cabe nos dados de ajuste — rejeicao, nao ajuste forcado).
function resolver(A, b) {
  const m = A.length, n = A[0].length;
  const M = A.map((row, i) => [...row, b[i]]);
  const pivotDe = [];
  let row = 0;
  for (let col = 0; col < n && row < m; col++) {
    let piv = -1; for (let r = row; r < m; r++) if (!rZero(M[r][col])) { piv = r; break; }
    if (piv < 0) continue;
    [M[row], M[piv]] = [M[piv], M[row]];
    const d = M[row][col];
    for (let c = col; c <= n; c++) M[row][c] = rDiv(M[row][c], d);
    for (let r = 0; r < m; r++) if (r !== row && !rZero(M[r][col])) {
      const f = M[r][col]; for (let c = col; c <= n; c++) M[r][c] = rSub(M[r][c], rMul(f, M[row][c])); }
    pivotDe.push(col); row++;
  }
  for (let r = row; r < m; r++) if (!rZero(M[r][n])) return null;   // 0 = nao-zero: inconsistente
  const x = new Array(n).fill(null).map(() => R(0));
  pivotDe.forEach((col, i) => { x[col] = M[i][n]; });
  return { x, rank: pivotDe.length, livres: n - pivotDe.length };
}

// bases de monomios p^i (u^2)^j, em ordem crescente de complexidade
const BASES = [
  [[0,0],[1,0],[0,1],[2,0],[1,1],[0,2]],                                              // grau total 2
  [[0,0],[1,0],[0,1],[2,0],[1,1],[0,2],[3,0],[2,1],[1,2],[0,3]],                      // grau total 3
  [[0,0],[1,0],[0,1],[2,0],[1,1],[0,2],[3,0],[2,1],[1,2],[0,3],
   [4,0],[3,1],[2,2],[1,3],[0,4]],                                                    // grau total 4
];
const nomeBase = (B) => B.map(([i,j]) => (i===0&&j===0)?"1":`${i?("p"+(i>1?"^"+i:"")):""}${i&&j?"*":""}${j?("u2"+(j>1?"^"+j:"")):""}`);
const monomio = ([i, j], p) => R(BigInt(p) ** BigInt(i) * BigInt(U2[p]) ** BigInt(j));

// ------------------------------------------------------------------- orbitas e W
const FACTORS = [];
for (let i = 0; i < 4; i++) { FACTORS.push(["A", i, 0]); FACTORS.push(["A", i, 1]); }
for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) FACTORS.push(["E", i, j]);
const KEY = (f) => f.join("|");
const INDEX = new Map(FACTORS.map((f, i) => [KEY(f), i]));
function tf(f, perm, swap) { const [k, a, b] = f;
  if (k === "A") { let s = b; if (swap) s = 1 - s; return ["A", perm[a], s]; }
  const i = perm[a], j = perm[b]; return ["E", Math.min(i, j), Math.max(i, j)]; }
function perms(arr) { if (arr.length <= 1) return [arr]; const r = [];
  for (let i = 0; i < arr.length; i++) { const rest = [...arr.slice(0, i), ...arr.slice(i + 1)];
    for (const q of perms(rest)) r.push([arr[i], ...q]); } return r; }
const G = [];
for (const p of perms([0, 1, 2, 3])) for (const s of [false, true]) G.push(FACTORS.map((f) => INDEX.get(KEY(tf(f, p, s)))));
function popcount(x) { let c = 0; while (x) { x &= x - 1; c++; } return c; }
const orbId = new Int32Array(NMASK).fill(-1), orbs = [];
{ const pm = (g, m) => { let r = 0; for (let i = 0; i < N; i++) if (m & (1 << i)) r |= (1 << g[i]); return r; };
  for (let m = 0; m < NMASK; m++) { if (orbId[m] !== -1) continue; const id = orbs.length, mem = new Set();
    for (const g of G) mem.add(pm(g, m)); for (const s of mem) orbId[s] = id;
    orbs.push({ id, rep: m, grau: popcount(m), membros: [...mem] }); } }
function wht(h) { const w = Float64Array.from(h);
  for (let len = 1; len < NMASK; len <<= 1) for (let i = 0; i < NMASK; i += len << 1)
    for (let j = i; j < i + len; j++) { const a = w[j], b = w[j + len]; w[j] = a + b; w[j + len] = a - b; } return w; }
const W = {};
for (const p of TODOS) { const h = new Float64Array(NMASK); let soma = 0;
  for (const l of fs.readFileSync(path.join(TAB, `hist_sinais_p${p}.csv`), "utf8").trim().split(/\r?\n/).slice(1)) {
    const c = l.split(","); h[+c[1]] = +c[3]; soma += +c[3]; }
  const esp = (p-2)*(p-3)*(p-4)*(p-5);
  if (soma !== esp) throw new Error(`histograma p=${p}: ${soma} != ${esp}`);
  W[p] = wht(h); }
const TO = (o, p) => { let s = 0; const w = W[p]; for (const m of o.membros) s += w[m]; return s; };
const modNorm = (x, m) => { const r = x % m; return r < 0 ? r + m : r; };

// ================================================= GROUND TRUTH do proprio ajustador
say("[GROUND_TRUTH_DO_AJUSTADOR]");
{
  // alvo conhecido: |D4| = (p-2)(p-3)(p-4)(p-5), grau 4 em p, SEM dependencia de u.
  const alvo = (p) => R(BigInt((p-2)*(p-3)*(p-4)*(p-5)));
  const tenta = (B) => resolver(AJUSTE.map((p) => B.map((bb) => monomio(bb, p))), AJUSTE.map(alvo));
  const rej2 = tenta(BASES[0]) === null, rej3 = tenta(BASES[1]) === null;
  const B = BASES[2], sol = tenta(B);
  say(`base grau<=2 REJEITA o alvo de grau 4: ${rej2}   (esperado true)`);
  say(`base grau<=3 REJEITA o alvo de grau 4: ${rej3}   (esperado true)`);
  if (!sol) { say("base grau<=4 tambem rejeitou: FALHOU"); fs.writeFileSync(path.join(TAB, "saida_modelo_p_u.txt"), out.join("\n") + "\n"); process.exit(1); }
  const prever = (p) => B.reduce((s2, bb, k) => rAdd(s2, rMul(sol.x[k], monomio(bb, p))), R(0));
  const acertos = CEGOS.filter((p) => { const v = prever(p); return v.d === 1n && v.n === alvo(p).n; }).length;
  const coefU2Zero = B.every((bb, k) => bb[1] === 0 || rZero(sol.x[k]));
  say(`base grau<=4 ACEITA: rank=${sol.rank} livres=${sol.livres}`);
  say(`predicoes_cegas_exatas=${acertos}/${CEGOS.length}`);
  say(`coeficientes_de_u2_sao_zero=${coefU2Zero}  (esperado: true, |D4| nao depende de u)`);
  const ok = rej2 && rej3 && acertos === CEGOS.length && coefU2Zero;
  say(`status_ground_truth: ${ok ? "PASSOU" : "FALHOU"}`);
  if (!ok) { fs.writeFileSync(path.join(TAB, "saida_modelo_p_u.txt"), out.join("\n") + "\n"); process.exit(1); }
}
say("");

// ================================================= o teste cego sobre TODAS as 571 orbitas
say(`[MODELO_p_u2_AJUSTADO_EM_${AJUSTE.length}_PRIMOS_PREDIZENDO_${CEGOS.length}_CEGOS]`);
say(`ajuste:  ${AJUSTE.join(",")}`);
say(`cegos:   ${CEGOS.join(",")}   (destes, ${ENUMERADOS_DEPOIS.join(",")} foram enumerados DEPOIS da hipotese)`);
say(`u^2 por primo: ${TODOS.map((p) => `${p}:${U2[p]}`).join(" ")}`);
say("");

const poli = fs.readFileSync(path.join(TAB, "polinomialidade_orbitas.csv"), "utf8").trim().split(/\r?\n/);
const head = poli[0].split(",");
const rowsPoli = poli.slice(1).map((l) => { const c = l.split(","), r = {}; head.forEach((k, i) => r[k] = c[i]); return r; });
const classePoli = new Map(rowsPoli.map((r) => [+r.orbita, r.eh_polinomio_em_p === "true"]));
const fechaGate = new Map(rowsPoli.map((r) => [+r.orbita, r.fecha_no_gate === "FECHA"]));

const linhas = [];
for (const o of orbs.filter((x) => x.grau >= 1)) {
  const val = new Map([...AJUSTE, ...CEGOS].map((p) => [p, BigInt(TO(o, p))]));
  let escolhido = null;
  for (let bi = 0; bi < BASES.length; bi++) {   // 6, 10, 15 monomios — todos <= |AJUSTE|=16
    const B = BASES[bi];
    const sol = resolver(AJUSTE.map((p) => B.map((bb) => monomio(bb, p))), AJUSTE.map((p) => R(val.get(p))));
    if (!sol) continue;                        // modelo REJEITADO no ajuste: nao cabe nos dados
    const prever = (p) => B.reduce((s2, bb, k) => rAdd(s2, rMul(sol.x[k], monomio(bb, p))), R(0));
    let acertos = 0, acertosDepois = 0;
    for (const p of CEGOS) { const v = prever(p);
      if (v.d === 1n && v.n === val.get(p)) { acertos++; if (ENUMERADOS_DEPOIS.includes(p)) acertosDepois++; } }
    escolhido = { B, sol, acertos, acertosDepois, tamanho: B.length };
    if (acertos === CEGOS.length) break;
  }
  const dependeDeU = escolhido ? !escolhido.B.every((bb, k) => bb[1] === 0 || rZero(escolhido.sol.x[k])) : null;
  linhas.push({ orbita: o.id, grau: o.grau, tamanho: o.membros.length,
    fecha_no_gate: fechaGate.get(o.id) ? "FECHA" : "FALHA",
    polinomio_so_em_p: classePoli.get(o.id),
    base_usada: escolhido ? escolhido.tamanho : "REJEITADO",
    rank: escolhido ? escolhido.sol.rank : "",
    livres: escolhido ? escolhido.sol.livres : "",
    modelo_p_u2_prediz: escolhido ? `${escolhido.acertos}/${CEGOS.length}` : `0/${CEGOS.length}`,
    modelo_exato: !!escolhido && escolhido.acertos === CEGOS.length,
    prediz_os_4_enumerados_depois: escolhido ? `${escolhido.acertosDepois}/4` : "0/4",
    depende_de_u: dependeDeU,
    coeficientes: escolhido ? escolhido.sol.x.map(rStr).join(" ") : "" });
}
const exatos = linhas.filter((r) => r.modelo_exato);
const os36 = linhas.filter((r) => r.fecha_no_gate === "FECHA" && r.polinomio_so_em_p === false);
say(`orbitas=${linhas.length}`);
say(`modelo (p,u2) exato em ${CEGOS.length}/${CEGOS.length} cegos = ${exatos.length}`);
say(`  destes, dependem de u (algum coeficiente de u2 nao nulo) = ${exatos.filter((r) => r.depende_de_u).length}`);
say("");
say("[AS_36_QUE_SOBREVIVERAM_AO_ANTI_R13]");
say(`total=${os36.length}`);
say(`  modelo (p,u2) exato em ${CEGOS.length}/${CEGOS.length} cegos = ${os36.filter((r) => r.modelo_exato).length}`);
say(`  predizem os 4 primos enumerados DEPOIS da hipotese = ${os36.filter((r) => r.prediz_os_4_enumerados_depois === "4/4").length}`);
say(`  dependem de u = ${os36.filter((r) => r.depende_de_u).length}`);
say("");
say("[TABELA_2x2  fecha_no_gate x modelo_(p,u2)_exato]");
const t = { FF: 0, FN: 0, NF: 0, NN: 0 };
for (const r of linhas) {
  if (r.fecha_no_gate === "FECHA" && r.modelo_exato) t.FF++;
  else if (r.fecha_no_gate === "FECHA" && !r.modelo_exato) t.FN++;
  else if (r.fecha_no_gate === "FALHA" && r.modelo_exato) t.NF++;
  else t.NN++; }
say(`FECHA & modelo exato = ${t.FF}`);
say(`FECHA & modelo falha = ${t.FN}`);
say(`FALHA & modelo exato = ${t.NF}`);
say(`FALHA & modelo falha = ${t.NN}`);
say("");
say("[EXEMPLO_LEGIVEL]");
for (const r of os36.filter((x) => x.modelo_exato).slice(0, 3)) {
  const o = orbs[r.orbita];
  say(`orbita_${r.orbita} grau=${r.grau} |O|=${r.tamanho}`);
  say(`  base usada (tamanho ${r.base_usada}, rank ${r.rank}, livres ${r.livres}):`);
  say(`    [${nomeBase(BASES[r.base_usada === 6 ? 0 : (r.base_usada === 10 ? 1 : 2)]).join(", ")}]`);
  say(`    ${r.coeficientes}`);
  say(`  T_O medido nos 4 primos enumerados depois: ${ENUMERADOS_DEPOIS.map((p) => `${p}:${TO(o, p)}`).join("  ")}`);
  say(`  residuo mod (p-5) nesses 4: ${ENUMERADOS_DEPOIS.map((p) => `${p}:${modNorm(TO(o, p), p - 5)}`).join("  ")}`);
}
say("");
say("[LIMITE_DECLARADO]");
say("R-13 sobreviveu a 5 predicoes cegas out-of-sample com erro zero e mesmo assim era erro");
say("semantico. Predicao exata NAO estabelece conteudo aritmetico. O que estas linhas medem e");
say("apenas: as 36 nao sao polinomio em p (o modo de falha de R-13 na letra), e tem forma");
say("fechada em (p,u2). Se isso e conteudo aritmetico ou outra identidade formal num anel");
say("maior, esta tarefa NAO decide, e quem julga merito e o revisor-critico.");

const csv = (rows, cols) => [cols.join(",")].concat(rows.map((r) => cols.map((c) => `"${r[c]}"`).join(","))).join("\n") + "\n";
fs.writeFileSync(path.join(TAB, "modelo_p_u2.csv"), csv(linhas,
  ["orbita", "grau", "tamanho", "fecha_no_gate", "polinomio_so_em_p", "base_usada", "rank", "livres",
   "modelo_p_u2_prediz", "modelo_exato", "prediz_os_4_enumerados_depois", "depende_de_u", "coeficientes"]));
fs.writeFileSync(path.join(TAB, "saida_modelo_p_u.txt"), out.join("\n") + "\n");
console.log("[saida integral em outbox/tabelas/saida_modelo_p_u.txt]");
