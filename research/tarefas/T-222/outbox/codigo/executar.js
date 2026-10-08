#!/usr/bin/env node
// research-meta
// id: T-222.codigo.executar-js
// tipo_documento: codigo.experimento
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (agente-4), T-222
// /research-meta
//
// T-222 -- orquestrador. Ordem fixa (bundle/instrucoes.md secoes 2-5):
//   [0] conferencias da forma alpha (rotas H e E, multiplicatividade, Hecke, Ramanujan)
//   [1] contagem JS de |S|, c3(Gamma), c4(Gamma), T5 em primos e compostos
//   [2] concordancia com a implementacao C++ (CSV gerado por c4gamma.cpp)
//   [3] ground truth G1..G4 -- se falhar, aborta antes de qualquer ajuste
//   [4] identidade do fator 60 contra c6 direto (CSV de c6direto.cpp)
//   [5] posto da base e colinearidades, depois ajuste exato por d (c4; controle c3)
//   [6] controle nulo (20 seeds de embaralhamento)
//   [7] gate em q composto (Jacobi)
//
// Uso: node executar.js --cpp-primos A.csv --cpp-compostos B.csv --c6 C.csv
//        --t095 dados-contagens.csv --saida <dir-tabelas> [--pmax 1601] [--qmax 1001]

"use strict";
const fs = require("node:fs");
const path = require("node:path");
const K = require("./c4gamma.js");
const AJ = require("./ajuste.js");

function args(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i++) if (argv[i].startsWith("--")) o[argv[i].slice(2)] = argv[i + 1];
  return o;
}

function lerCSV(f) {
  const linhas = fs.readFileSync(f, "utf8").replace(/\r/g, "").split("\n").filter(Boolean);
  const cab = linhas[0].split(",");
  return linhas.slice(1).map((l) => { const v = l.split(","); const r = {}; cab.forEach((c, i) => { r[c] = v[i]; }); return r; });
}

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const GERADORES = ["1", "u", "u2", "T5", "alpha"];
function colunas(d) {
  const c = [];
  for (let i = 0; i <= d; i++) for (const g of GERADORES) c.push({ i, g, nome: `p^${i}*${g}` });
  return c;
}
function linhaBase(cols, n, u, t5, alpha) {
  const N = BigInt(n), U = BigInt(u), T = BigInt(t5), A = BigInt(alpha);
  const val = { "1": 1n, u: U, u2: U * U, T5: T, alpha: A };
  return cols.map((c) => N ** BigInt(c.i) * val[c.g]);
}

function descreverVetor(v, cols) {
  return v.map((f, j) => (f.n === 0n ? null : `${AJ.fracStr(f)}*${cols[j].nome}`)).filter(Boolean).join(" + ");
}

function main() {
  const a = args(process.argv.slice(2));
  const PMAX = Number(a.pmax || 1601), QMAX = Number(a.qmax || 1001);
  const saida = a.saida;
  fs.mkdirSync(saida, { recursive: true });
  const log = [];
  const say = (s) => { console.log(s); log.push(s); };
  const t0 = Date.now();

  const primos = []; for (let n = 5; n <= PMAX; n++) if (n % 4 === 1 && K.ehPrimo(n)) primos.push(n);
  const compostos = []; for (let n = 9; n <= QMAX; n++) if (n % 4 === 1 && !K.ehPrimo(n)) compostos.push(n);
  say(`# T-222 executar.js -- primos p=1 mod 4 em [5,${PMAX}]: ${primos.length}; compostos q=1 mod 4 em [9,${QMAX}]: ${compostos.length}`);

  // [0] alpha
  const NETA = Math.max(PMAX, QMAX);
  const eta = K.coeficientesEta(NETA);
  const primosTodos = []; for (let n = 3; n <= NETA; n++) if (K.ehPrimo(n)) primosTodos.push(n);
  const cf = K.conferirForma(eta, primosTodos);
  say(`\n## [0] alpha: rota H (Hecke) x rota E (eta(4z)^6), N = ${NETA}`);
  say(`H = E em ${cf.HigualE} primos impares <= ${NETA}; divergencias: ${cf.HdifE.length} ${JSON.stringify(cf.HdifE.slice(0, 10))}`);
  say(`a(n) = 0 para n = 3 mod 4: ${cf.zero3mod4} ok, falhas ${cf.zero3mod4Falhas.length}`);
  say(`multiplicatividade a(mn) = a(m)a(n), gcd = 1, m,n <= 200, mn <= ${NETA}: ${cf.mult} ok, falhas ${cf.multFalhas.length}`);
  say(`Hecke a(p^2) = a(p)^2 - chi_{-4}(p) p^2, p impar <= 40: ${cf.hecke} ok, falhas ${cf.heckeFalhas.length}`);
  say(`Ramanujan |a(p)| <= 2p: ${cf.ramanujan} ok, falhas ${cf.ramanujanFalhas.length}`);
  const alphaOK = cf.HdifE.length === 0 && cf.zero3mod4Falhas.length === 0 && cf.multFalhas.length === 0 &&
    cf.heckeFalhas.length === 0 && cf.ramanujanFalhas.length === 0;
  say(`alpha utilizavel no ajuste: ${alphaOK ? "SIM" : "NAO (ajuste roda sem alpha)"}`);

  // [1] contagem JS
  say(`\n## [1] contagem JS`);
  const dados = new Map();
  for (const n of primos.concat(compostos)) {
    const chi = K.tabelaChi(n);
    const r = K.cliquesGamma(n, chi);
    const t5 = K.T5rapido(n, chi);
    const ehP = K.ehPrimo(n);
    const reps = K.representacoes(n);
    dados.set(n, { n, primo: ehP, S: r.S, c3: r.c3, c4: r.c4, T5: t5, reps,
      u: ehP ? K.uPrimo(n) : null, alphaH: ehP ? K.alphaHecke(n) : null, alphaE: eta[n] });
  }
  // T5 lento (BigInt) como conferencia da versao rapida em primos pequenos
  let t5conf = 0;
  for (const p of primos.filter((x) => x <= 200)) { if (K.T5(p) === dados.get(p).T5) t5conf++; else throw new Error(`T5 rapido != lento em ${p}`); }
  say(`T5 rapido = T5 BigInt em ${t5conf} primos <= 200`);
  say(`contados: ${dados.size} valores de n, ${((Date.now() - t0) / 1000).toFixed(1)} s`);

  // [2] C++
  say(`\n## [2] concordancia JS x C++`);
  const cpp = new Map();
  for (const f of [a["cpp-primos"], a["cpp-compostos"]]) for (const r of lerCSV(f)) cpp.set(Number(r.n), r);
  let conc = 0; const disc = []; const faltam = [];
  for (const [n, d] of dados) {
    const c = cpp.get(n);
    if (!c) { faltam.push(n); continue; }
    const ok = Number(c.S) === d.S && Number(c.c3G) === d.c3 && Number(c.c4G) === d.c4 && Number(c.T5) === d.T5 &&
      c.div4 === "1" && c.div3 === "1";
    if (ok) conc++; else disc.push({ n, js: [d.S, d.c3, d.c4, d.T5], cpp: [c.S, c.c3G, c.c4G, c.T5, c.div4, c.div3] });
  }
  say(`concordam (S, c3, c4, T5 e divisibilidades): ${conc}; discordam: ${disc.length}; sem C++: ${faltam.length} ${JSON.stringify(faltam.slice(0, 20))}`);
  for (const x of disc.slice(0, 10)) say(`  DISCORDA ${JSON.stringify(x)}`);
  if (disc.length) throw new Error("JS e C++ discordam: nenhum resultado vale (ramo 1 do criterio de morte)");
  const primosAj = primos.filter((p) => cpp.has(p));   // o ajuste usa so o que as duas contaram
  const compostosGate = compostos.filter((q) => cpp.has(q));
  if (primosAj.length < primos.length) say(`LIMITE: ajuste usa ${primosAj.length} de ${primos.length} primos (C++ incompleto); pmax efetivo ${primosAj[primosAj.length - 1]}`);

  // [3] ground truth
  say(`\n## [3] ground truth`);
  const c6 = new Map(); for (const r of lerCSV(a.c6)) c6.set(Number(r.p), r);
  let g1s = 0, g1c3 = 0, g2 = 0; const falhasGT = [];
  for (const p of primosAj) {
    const d = dados.get(p);
    if (4 * d.S === p - 5) g1s++; else falhasGT.push(`G1 |S| p=${p}`);
    if (c6.has(p)) { if (48n * BigInt(c6.get(p).c3P) === BigInt(p) * BigInt(p - 1) * BigInt(p - 5)) g1c3++; else falhasGT.push(`G1 c3P p=${p}`); }
    const S512 = BigInt(p) ** 3n - 54n * BigInt(p) ** 2n + 866n * BigInt(p) - 3579n + 12n * BigInt(d.u) * BigInt(p) - 228n * BigInt(d.u) + 15n * BigInt(d.T5);
    if (3072n * BigInt(d.c3) === S512) g2++; else falhasGT.push(`G2 p=${p} c3=${d.c3} S512=${S512}`);
  }
  say(`G1 |S_p| = (p-5)/4: ${g1s}/${primosAj.length}; c3(P_p) = p(p-1)(p-5)/48 (contado global por c6direto): ${g1c3}/${primosAj.filter((p) => c6.has(p)).length}`);
  say(`G2 3072*c3(Gamma_p) = S_512 (u, T5 desta tarefa): ${g2}/${primosAj.length}`);
  const zeros = primosAj.filter((p) => p < 97).every((p) => dados.get(p).c4 === 0);
  const g3 = zeros && dados.get(97).c4 === 70;
  if (!g3) falhasGT.push("G3");
  say(`G3 c4(Gamma_p) = 0 para p < 97 (${primosAj.filter((p) => p < 97).length} primos) e c4(Gamma_97) = 70: ${g3 ? "OK" : "FALHOU"} (c4(97) = ${dados.get(97).c4})`);
  const t095 = lerCSV(a.t095);
  let g4 = 0, g4n = 0;
  for (const r of t095) {
    const p = Number(r.p); if (!c6.has(p)) continue; g4n++;
    const v = c6.get(p).c6P;
    if (v === r.c6_M0 && v === r.c6_M1 && v === r.c6_M2) g4++; else falhasGT.push(`G4 p=${p}`);
  }
  say(`G4 c6(P_p) global desta tarefa = c6_M0 = c6_M1 = c6_M2 de T-095: ${g4}/${g4n} primos comuns`);
  if (falhasGT.length) { say(`FALHAS: ${JSON.stringify(falhasGT.slice(0, 20))}`); throw new Error("ground truth falhou: nenhum resultado vale"); }

  // [4] fator 60
  say(`\n## [4] identidade 60*c6(P_p) = p(p-1)*c4(Gamma_p)`);
  const fat = [];
  for (const p of primosAj) {
    if (!c6.has(p)) continue;
    const lhs = 60n * BigInt(c6.get(p).c6P), rhs = BigInt(p) * BigInt(p - 1) * BigInt(dados.get(p).c4);
    fat.push({ p, c6: c6.get(p).c6P, c4: dados.get(p).c4, ok: lhs === rhs, seg: c6.get(p).segundos });
  }
  const fatOK = fat.filter((x) => x.ok).length;
  say(`confere em ${fatOK}/${fat.length} primos (p de ${fat[0].p} a ${fat[fat.length - 1].p}); com c6 > 0: ${fat.filter((x) => x.ok && x.c6 !== "0").length}`);
  for (const x of fat.filter((x) => !x.ok)) say(`  FALHA p=${x.p} c6=${x.c6} c4=${x.c4}`);
  fs.writeFileSync(path.join(saida, "fator60.csv"), "p,c6_direto,c4_gamma,p(p-1)c4/60,confere,segundos_c6\n" +
    fat.map((x) => `${x.p},${x.c6},${x.c4},${(BigInt(x.p) * BigInt(x.p - 1) * BigInt(x.c4)) / 60n},${x.ok ? 1 : 0},${x.seg}`).join("\n") + "\n");

  // tabela principal
  fs.writeFileSync(path.join(saida, "c4_gamma.csv"),
    "n,primo,S,c3G_js,c3G_cpp,c4G_js,c4G_cpp,T5_js,T5_cpp,u,alpha_H,alpha_E,concorda\n" +
    [...dados.values()].filter((d) => cpp.has(d.n)).map((d) => { const c = cpp.get(d.n);
      return `${d.n},${d.primo ? 1 : 0},${d.S},${d.c3},${c.c3G},${d.c4},${c.c4G},${d.T5},${c.T5},${d.u === null ? "" : d.u},${d.alphaH === null ? "" : d.alphaH},${d.alphaE},1`; }).join("\n") + "\n");

  // [5] ajuste
  say(`\n## [5] posto da base e ajuste exato (racionais BigInt)`);
  const usaAlpha = alphaOK;
  const ger = usaAlpha ? GERADORES : GERADORES.filter((g) => g !== "alpha");
  const linhasAj = [];
  const formasFechadas = [];
  const ajustarConj = (rotulo, ps, campo, ds) => {
    for (const d of ds) {
      const cols = colunas(d).filter((c) => ger.includes(c.g));
      const A = ps.map((p) => { const x = dados.get(p); return linhaBase(cols, p, x.u, x.T5, Number(x.alphaE)); });
      const y = ps.map((p) => BigInt(dados.get(p)[campo]));
      const r = AJ.ajustar(A, y);
      const nuc = r.nucleo.map((v) => descreverVetor(v, cols) + " = 0");
      say(`${rotulo} d=${d}: parametros ${r.parametros}, equacoes ${r.equacoes}, excesso ${r.excesso}, posto(A) ${r.postoA}, posto([A|y]) ${r.postoAug}, equacoes-posto ${r.excessoSobrePosto} -> ${r.veredito}`);
      if (nuc.length) say(`   nucleo (${nuc.length}): ${nuc.slice(0, 3).join(" ; ")}${nuc.length > 3 ? " ; ..." : ""}`);
      if (r.veredito === "FECHA") { say(`   solucao (livres = 0): ${descreverVetor(r.solucao, cols)}`); formasFechadas.push({ rotulo, d, campo, cols, r }); }
      linhasAj.push({ rotulo, d, ...r, nucleoTxt: nuc.join(" ; ") });
    }
  };
  const DS = [0, 1, 2, 3, 4, 5];
  ajustarConj("c4 [aceitacao d<=3, extensao d=4,5]", primosAj, "c4", DS);
  ajustarConj("c4 sensibilidade p>=101", primosAj.filter((p) => p >= 101), "c4", DS);
  ajustarConj("c3 controle positivo", primosAj, "c3", [0, 1, 2, 3]);
  // conferencia do controle positivo: solucao de d=3 deve ser S_512/3072
  const c3d3 = formasFechadas.find((f) => f.campo === "c3" && f.d === 3);
  if (c3d3) {
    const esperado = { "p^3*1": "1/3072", "p^2*1": "-9/512", "p^1*1": "433/1536", "p^0*1": "-1193/1024", "p^1*u": "1/256", "p^0*u": "-19/256", "p^0*T5": "5/1024" };
    const obtido = {}; c3d3.cols.forEach((c, j) => { const f = c3d3.r.solucao[j]; if (f.n !== 0n) obtido[c.nome] = AJ.fracStr(f); });
    const igual = JSON.stringify(Object.keys(esperado).sort().map((k) => [k, esperado[k]])) === JSON.stringify(Object.keys(obtido).sort().map((k) => [k, obtido[k]]));
    say(`controle positivo c3 d=3: coeficientes ${igual ? "IGUAIS" : "DIFERENTES"} aos de S_512/3072 ${igual ? "" : JSON.stringify(obtido)}`);
  }
  fs.writeFileSync(path.join(saida, "ajuste.csv"), "conjunto,d,parametros,equacoes,excesso,posto_A,posto_Ay,equacoes_menos_posto,veredito,nucleo\n" +
    linhasAj.map((x) => `"${x.rotulo}",${x.d},${x.parametros},${x.equacoes},${x.excesso},${x.postoA},${x.postoAug},${x.excessoSobrePosto},${x.veredito},"${x.nucleoTxt}"`).join("\n") + "\n");

  // [6] nulo
  say(`\n## [6] controle nulo: c4 embaralhado entre primos, 20 seeds`);
  const nulo = [];
  for (const d of DS) {
    const cols = colunas(d).filter((c) => ger.includes(c.g));
    const A = primosAj.map((p) => { const x = dados.get(p); return linhaBase(cols, p, x.u, x.T5, Number(x.alphaE)); });
    let fecha = 0;
    for (let s = 1; s <= 20; s++) {
      const rnd = mulberry32(s); const y = primosAj.map((p) => BigInt(dados.get(p).c4));
      for (let i = y.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [y[i], y[j]] = [y[j], y[i]]; }
      if (AJ.ajustar(A, y).veredito === "FECHA") fecha++;
    }
    say(`d=${d}: seeds que FECHAM ${fecha}/20`);
    nulo.push({ d, fecha });
  }
  fs.writeFileSync(path.join(saida, "nulo.csv"), "d,seeds,fecham\n" + nulo.map((x) => `${x.d},20,${x.fecha}`).join("\n") + "\n");

  // [7] gate
  say(`\n## [7] gate em q composto, Z/qZ com Jacobi, ${compostosGate.length} valores de q`);
  const gateLinhas = [];
  for (const q of compostosGate) {
    const x = dados.get(q);
    gateLinhas.push(`${q},${x.S},${x.c3},${x.c4},${x.T5},${x.alphaE},"${x.reps.map((r) => `${r.A}^2+${r.B}^2:u=${r.u}`).join(" ")}"`);
  }
  fs.writeFileSync(path.join(saida, "gate_contagens.csv"), "q,S,c3G,c4G,T5,alpha_E,representacoes\n" + gateLinhas.join("\n") + "\n");
  const gateRes = [];
  if (!formasFechadas.length) say(`nenhuma forma fechou: nada a avaliar; contagens em gate_contagens.csv`);
  for (const f of formasFechadas) {
    let avaliaveis = 0, vale = 0; const exemplosFalha = [];
    for (const q of compostosGate) {
      const x = dados.get(q);
      if (!x.reps.length) continue;
      avaliaveis++;
      const alvo = BigInt(x[f.campo]);
      const algum = x.reps.some((rp) => { const v = AJ.avaliar(f.r.solucao, linhaBase(f.cols, q, rp.u, x.T5, Number(x.alphaE))); return v.d === 1n && v.n === alvo; });
      if (algum) vale++; else if (exemplosFalha.length < 5) exemplosFalha.push(q);
    }
    const cls = avaliaveis >= 5 && vale === avaliaveis ? "IDENTIDADE FORMAL VAZIA" : vale === 0 ? "nao vale em nenhum q avaliavel" : "vale em parte";
    say(`${f.rotulo} d=${f.d}: q avaliaveis ${avaliaveis}, vale em ${vale} -> ${cls}; primeiras falhas ${JSON.stringify(exemplosFalha)}`);
    gateRes.push({ rotulo: f.rotulo, d: f.d, avaliaveis, vale, cls });
  }
  fs.writeFileSync(path.join(saida, "gate_formas.csv"), "conjunto,d,q_avaliaveis,vale_em,classificacao\n" +
    gateRes.map((g) => `"${g.rotulo}",${g.d},${g.avaliaveis},${g.vale},${g.cls}`).join("\n") + "\n");

  say(`\ntempo total ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  fs.writeFileSync(path.join(saida, "saida-executar.txt"), log.join("\n") + "\n");
}

module.exports = { colunas, linhaBase, main };
if (require.main === module) main();
