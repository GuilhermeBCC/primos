// research-meta
// id: research.tarefas.t-269.stats
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-26
// atualizado_em: 2026-10-26
//
// Agrega as saidas de roda-t269.sh e avalia os criterios pre-registrados (tabelas/preregistro.txt).
// Uso: node stats-t269.js agrega <dir-scratch>     imprime controles, contagens, criterio de morte, regra de atribuicao
"use strict";
const fs = require("fs");
const path = require("path");
function lerLinhas(f) { return fs.readFileSync(f, "utf8").split(/\r?\n/).filter(Boolean); }
function kv(l) { const o = {}; for (const w of l.split(/\s+/)) { const i = w.indexOf("="); if (i > 0) o[w.slice(0, i)] = w.slice(i + 1); } return o; }
// MAT de T-268 (tabelas/stats_t268.txt, bloco MATRIZ; linhas = classe de v2, colunas = classe do original), copiada para o controle CTL7
const MAT268 = [
  [480448, 0, 0, 0, 0, 0, 0, 0],
  [2, 63574, 0, 0, 0, 1, 416622, 0],
  [0, 0, 479949, 0, 0, 0, 0, 0],
  [0, 0, 2, 409369, 0, 0, 70022, 0],
  [0, 0, 0, 0, 480084, 0, 0, 0],
  [0, 0, 0, 0, 0, 480443, 0, 0],
  [0, 0, 0, 0, 0, 0, 1, 0],
  [0, 0, 0, 0, 0, 0, 0, 0],
];
function agrega(dir) {
  const L = lerLinhas(path.join(dir, "cmp_chunks.txt"));
  const E = { chunks: 0, n: 0, corn_fail: 0, v3usos: 0, npar: 0, mism: 0, fora_c: 0, cpu: 0, side: {}, disc: {}, mat: Array.from({ length: 8 }, () => Array(8).fill(0)), mat2: [0, 1].map(() => Array.from({ length: 8 }, () => Array(8).fill(0))), K: {}, lista: [], erros: [] };
  for (const nm of ["ORIG", "V2"]) E.side[nm] = { pos: 0, neg: 0, zero: 0, zero_p1: 0, zero_p2: 0, p2nz: 0, hasse: 0, cm: 0, sum_a: 0, sum_abs: 0, mu_num: 0, ge_pos: 0, ge_neg: 0, lt_pos: 0, lt_neg: 0 };
  for (const l of L) {
    const w = l.split(/\s+/); const tag = w[0];
    if (tag === "CMP") { const o = kv(l); E.chunks++; E.n += +o.n; E.corn_fail += +o.corn_fail; E.v3usos += +o.v3usos; E.npar += +o.npar; E.mism += +o.mism; E.fora_c += +o.ao_fora_de_c; E.cpu += +o.cpu_s; }
    else if (tag === "SIDE") { const o = kv(l); for (const k of Object.keys(E.side[w[1]])) E.side[w[1]][k] += +o[k]; }
    else if (tag === "DISC") { const o = kv(l); const k = `${o.t}|${o.pm}|${o.side}`; E.disc[k] = (E.disc[k] || 0) + +o.n; }
    else if (tag === "MAT") { const v = w.slice(1).map(Number); for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) E.mat[r][c] += v[r * 8 + c]; }
    else if (tag === "MAT2") { const g = +w[1].split("=")[1]; const v = w.slice(2).map(Number); for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) E.mat2[g][r][c] += v[r * 8 + c]; }
    else if (tag === "K") { const o = kv(l); const k = `${o.via}|${o.g}`; E.K[k] = E.K[k] || { A: 0, B: 0, C: 0, D: 0 }; for (const c of "ABCD") E.K[k][c] += +o[c]; }
    else if (tag === "LIST") E.lista.push(l);
    else E.erros.push(l);
  }
  return E;
}
function agrega_cmd(dir) {
  const E = agrega(dir); const out = []; const P = (s) => out.push(s);
  const O = E.side.ORIG, V = E.side.V2;
  P(`PEDACOS cmp=${E.chunks} (esperado 40) linhas_estranhas=${E.erros.length}${E.erros.length ? " : " + E.erros.slice(0, 3).join(" | ") : ""}`);
  const ctl = [];
  const C = (nome, ok, txt) => { ctl.push(ok); P(`${nome} ${txt}: ${ok ? "OK" : "FALHOU"}`); };
  C("CTL1", E.n + 2 === 5761455, `primos>=5 lidos=${E.n} ; +2 = ${E.n + 2} (tabelado pi(1e8)=5761455)`);
  C("CTL2", O.pos === 1440485 && O.neg === 953387 && O.zero === 3367581 && O.sum_a === 4760770089 && O.zero_p1 === 486645, `ORIG pos=${O.pos} neg=${O.neg} zero=${O.zero} sum_a=${O.sum_a} zero_p1=${O.zero_p1} contra T-268 stats_t268.txt CTL2 (1440485/953387/3367581/4760770089/486645)`);
  const muO = O.mu_num / 5761455, muV = V.mu_num / 5761455;
  C("CTL3", Math.abs(muO - 0.12655748) < 5e-8 && Math.abs(muV - 0.00013127) < 5e-8, `mu ORIG=${muO.toFixed(8)} (0,12655748) mu V2=${muV.toFixed(8)} (0,00013127), tol 5e-8`);
  C("CTL4", V.hasse === 0 && V.cm === 0 && V.p2nz === 0 && O.hasse === 0 && O.cm === 0 && O.p2nz === 0 && E.corn_fail === 0 && E.v3usos === 2, `V2 Hasse=${V.hasse} cm=${V.cm} p2nz=${V.p2nz}; ORIG Hasse=${O.hasse} cm=${O.cm} p2nz=${O.p2nz}; cornacchia_v2 falhou=${E.corn_fail}; usos de v3=${E.v3usos} (T-268: 0,0,0,0,0,0,0,2)`);
  const d = (t) => (E.disc[`${t}|0|0`] || 0) + (E.disc[`${t}|0|1`] || 0) + (E.disc[`${t}|1|0`] || 0) + (E.disc[`${t}|1|1`] || 0);
  C("CTL5", d(0) === 4 && d(1) === 486644 && d(2) === 1 && d(3) === 0, `DISC tipos 0/1/2/3 = ${d(0)}/${d(1)}/${d(2)}/${d(3)} contra T-268 (4/486644/1/0)`);
  let matok = true; for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (E.mat[r][c] !== MAT268[r][c]) matok = false;
  C("CTL6", matok, `MAT (quadro de v2) identica a MATRIZ de T-268 em 64 de 64 celulas? ${matok}`);
  C("CTL7", E.mism === 0 && E.fora_c === 0, `{s',t'} do original == {s,t} de v2 em todo primo com par (npar=${E.npar}); mism=${E.mism}; ao fora de {0, c'[0..5]} = ${E.fora_c} (os dois devem ser 0: o par gravado e o que compute_ap_fast usou)`);
  const rec = lerLinhas(path.join(dir, "rec_chunks.txt")).filter((l) => l.startsWith("REC ")).map(kv);
  const recn = rec.reduce((a, o) => a + +o.n, 0), recfail = rec.reduce((a, o) => a + +o.fail, 0), v = [0, 1, 2, 3].map((k) => rec.reduce((a, o) => a + +o[`via${k}`], 0));
  C("CTL8", rec.length === 40 && recn === E.n, `rec_chunks.txt: pedacos=${rec.length} n=${recn} (== cmp n=${E.n}) ; g_ap_fail_count somado=${recfail} ; via0/1/2/3=${v.join("/")}`);
  P(`CPU_cmp_somada_s=${E.cpu.toFixed(2)}`);
  P("");
  // contagens da hipotese
  let A = 0, B = 0, Cc = 0, D = 0; const porVia = {};
  for (const [k, o] of Object.entries(E.K)) { A += o.A; B += o.B; Cc += o.C; D += o.D; porVia[k] = o; }
  const Z = A + B;
  P("CONTAGENS DA HIPOTESE (p=1 mod 3; H = [v2 == -(2s'+t')], (s',t') da cornacchia/eisenstein_bf do ORIGINAL; Z = zeros-no-lugar = original==0 e v2!=0)");
  P(`  Z total = ${Z} (T-268/T-248: 486644) ; A (Z e H) = ${A} ; B = E1 (Z e nao-H) = ${B} ; C = E2 (original!=0 e H) = ${Cc} ; D (resto) = ${D}`);
  P("  K via|g -> A B C D (via: 0 sem par, 1 cornacchia, 2 eisenstein_bf, 3 nenhum; g = s'>t')");
  for (const k of Object.keys(porVia).sort()) P(`    ${k} -> ${porVia[k].A} ${porVia[k].B} ${porVia[k].C} ${porVia[k].D}`);
  const M2 = E.mat2;
  P("  MAT2 (quadro do original; linhas = indice de v2 em c', colunas = indice de ao em c'; 0:+c0' 1:-c0' 2:+c1' 3:-c1' 4:+c2' 5:-c2' 6:zero 7:outro)");
  for (let g = 0; g < 2; g++) { P(`   g=${g} (${g ? "s'>t'" : "s'<=t'"}) n=${M2[g].flat().reduce((a, b) => a + b, 0)}`); for (let r = 0; r < 8; r++) P(`    v2=${r}: ${M2[g][r].join(" ")}`); }
  const n1 = M2[1].flat().reduce((a, b) => a + b, 0), n0 = M2[0].flat().reduce((a, b) => a + b, 0);
  P(`  primos com par: g=1 (s'>t') = ${n1} (${(n1 / (n0 + n1)).toFixed(5)}) ; g=0 = ${n0}`);
  const z0 = M2[0][1][6], z1 = M2[1][1][6];
  P(`  PREDICOES: P3a zeros com H e g=0 (= v2 em -c0 de T-268) = ${z0} (esperado 416622) ; P3b zeros com H e g=1 (= v2 em -c1) = ${z1} (esperado 70022) ; P5 acertos M2[g=1][v2 idx 3][ao idx 3] (= v2 -c0 acertado, T-268 [1][1]) = ${M2[1][3][3]} (esperado 63574)`);
  // zeros fora da linha H (qualquer g)
  let zfora = 0; for (let g = 0; g < 2; g++) for (let r = 0; r < 8; r++) if (r !== 1 && r !== 6) zfora += M2[g][r][6];
  P(`  zeros do original em linha de v2 diferente de idx 1 (e nao 6) = ${zfora} (== E1 se via em {1,2})`);
  P("");
  P("CRITERIO DE MORTE (tarefa.md, como escrito): soma de E1 e E2 > 1000?");
  const soma = B + Cc;
  P(`  E1 + E2 = ${B} + ${Cc} = ${soma} ; dispara? ${soma > 1000 ? "SIM" : "nao"}`);
  P(`  CRITERIO DE MORTE ${soma > 1000 ? "DISPARA" : "NAO DISPARA"}`);
  P("");
  P("REGRA DE ATRIBUICAO (pre-registrada): R1 E1+E2 <= 1000 ; R2 E1 <= 486 (0,1 por cento de Z) ; R3 mism = 0 e ao fora de c' = 0 ; R4 CTL1-CTL8 todos OK");
  const r1 = soma <= 1000, r2 = B <= 486, r3 = E.mism === 0 && E.fora_c === 0, r4 = ctl.every(Boolean);
  P(`  R1=${r1} R2=${r2} R3=${r3} R4=${r4} => ${r1 && r2 && r3 && r4 ? "a regra pre-registrada PASSA: a contagem sustenta que o par (s',t') do original determina a classe zerada" : "a regra NAO passa: apenas compatibilidade"}`);
  P("");
  P(`LISTA de excecoes E1/E2 (teto 300 por tipo por pedaco): ${E.lista.length} linhas`);
  const L1 = E.lista.filter((l) => l.includes("ty=E1")).slice(0, 30), L2 = E.lista.filter((l) => l.includes("ty=E2")).slice(0, 60);
  P(`  E1 listadas=${E.lista.filter((l) => l.includes("ty=E1")).length} (primeiras ${L1.length}):`); for (const l of L1) P("   " + l);
  P(`  E2 listadas=${E.lista.filter((l) => l.includes("ty=E2")).length} (primeiras ${L2.length}):`); for (const l of L2) P("   " + l);
  return out.join("\n") + "\n";
}
module.exports = { agrega };
if (require.main === module) {
  const [cmd, dir] = process.argv.slice(2);
  if (cmd === "agrega" && dir) process.stdout.write(agrega_cmd(dir));
  else { process.stderr.write("uso: node stats-t269.js agrega <dir-scratch>\n"); process.exit(2); }
}
