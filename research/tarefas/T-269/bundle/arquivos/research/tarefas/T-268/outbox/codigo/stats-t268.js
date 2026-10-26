// research-meta
// id: research.tarefas.t-268.stats
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
//
// Agrega as saidas de roda-t268.sh e avalia os criterios pre-registrados (tabelas/preregistro.txt).
// Uso: node stats-t268.js agrega <dir-scratch>        imprime controles, f+ por faixa, discordancias, criterio de morte; escreve orac_lista.txt
//      node stats-t268.js orac <dir-scratch>          cruza orac.txt (forca bruta) com as discordancias listadas
// Intervalo de f+ sob Binomial(n,1/2): aproximacao normal, n/2 +- 1,96*sqrt(n)/2 (n >= 1e3 em toda faixa usada; o minimo e impresso).
"use strict";
const fs = require("fs");
const path = require("path");
const NB = 100;
function lerLinhas(f) { return fs.readFileSync(f, "utf8").split(/\r?\n/).filter(Boolean); }
function kv(l) { const o = {}; for (const w of l.split(/\s+/)) { const i = w.indexOf("="); if (i > 0) o[w.slice(0, i)] = w.slice(i + 1); } return o; }
const IC = (n) => [n / 2 - 1.96 * Math.sqrt(n) / 2, n / 2 + 1.96 * Math.sqrt(n) / 2];
function binTail(n, p, k) { // P(X>=k), X~Bin(n,p)
  let lg = [0]; for (let i = 1; i <= n; i++) lg.push(lg[i - 1] + Math.log(i));
  let s = 0; for (let j = k; j <= n; j++) s += Math.exp(lg[n] - lg[j] - lg[n - j] + j * Math.log(p) + (n - j) * Math.log(1 - p)); return s;
}
function agrega(dir) {
  const L = lerLinhas(path.join(dir, "cmp_chunks.txt"));
  const E = { chunks: 0, n: 0, corn_fail: 0, v3usos: 0, cpu: 0, side: {}, bin: {}, disc: {}, mat: Array.from({ length: 8 }, () => Array(8).fill(0)), lista: [], erros: [] };
  for (const nm of ["ORIG", "V2", "REC"]) { E.side[nm] = { pos: 0, neg: 0, zero: 0, zero_p1: 0, zero_p2: 0, p2nz: 0, hasse: 0, cm: 0, sum_a: 0, sum_abs: 0, mu_num: 0, ge_pos: 0, ge_neg: 0, lt_pos: 0, lt_neg: 0 }; E.bin[nm] = Array.from({ length: NB }, () => [0, 0]); }
  for (const l of L) {
    const tag = l.split(/\s+/)[0];
    if (tag === "CMP") { const o = kv(l); E.chunks++; E.n += +o.n; E.corn_fail += +o.corn_fail; E.v3usos += +o.v3usos; E.cpu += +o.cpu_s; }
    else if (tag === "SIDE") { const w = l.split(/\s+/); const nm = w[1]; const o = kv(l); for (const k of Object.keys(E.side[nm])) E.side[nm][k] += +o[k]; }
    else if (tag === "BIN") { const w = l.split(/\s+/); const nm = w[1]; for (let b = 0; b < NB; b++) { const [p, n] = w[2 + b].split(",").map(Number); E.bin[nm][b][0] += p; E.bin[nm][b][1] += n; } }
    else if (tag === "DISC") { const o = kv(l); const k = `${o.t}|${o.pm}|${o.side}`; E.disc[k] = (E.disc[k] || 0) + +o.n; }
    else if (tag === "MAT") { const w = l.split(/\s+/).slice(1).map(Number); for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) E.mat[r][c] += w[r * 8 + c]; }
    else if (tag === "LIST") E.lista.push(kv(l));
    else E.erros.push(l);
  }
  return E;
}
function fmt(x, d = 5) { return Number(x).toFixed(d); }
function agrega_cmd(dir) {
  const E = agrega(dir); const out = [];
  const P = (s) => { out.push(s); };
  P(`PEDACOS cmp=${E.chunks} (esperado 40) linhas_estranhas=${E.erros.length}${E.erros.length ? " : " + E.erros.slice(0, 3).join(" | ") : ""}`);
  const O = E.side.ORIG, V = E.side.V2, R = E.side.REC;
  const nprimos = E.n;
  P(`CTL1 GT primos>=5 lidos=${nprimos} ; +2 = ${nprimos + 2} (tabelado pi(1e8)=5761455): ${nprimos + 2 === 5761455 ? "OK" : "FALHOU"}`);
  const t266 = O.pos === 1440485 && O.neg === 953387 && O.zero === 3367581 && O.sum_a === 4760770089;
  P(`CTL2 ORIG pos=${O.pos} neg=${O.neg} zero=${O.zero} sum_a=${O.sum_a} zero_p1=${O.zero_p1} contra T-266 (1440485/953387/3367581/4760770089): ${t266 ? "OK" : "FALHOU"}`);
  const muO = O.mu_num / 5761455, muV = V.mu_num / 5761455;
  P(`CTL3 mu ORIG=${muO.toFixed(8)} (T-249 0,12655748, tol 5e-8: ${Math.abs(muO - 0.12655748) < 5e-8 ? "OK" : "FALHOU"}) ; mu V2=${muV.toFixed(8)} (T-249 0,00013127, tol 5e-8: ${Math.abs(muV - 0.00013127) < 5e-8 ? "OK" : "FALHOU"})`);
  const t266bins = [[91756, 91593], [92953, 93029], [94474, 94560], [98141, 98318], [102760, 102944], [109980, 22722], [120894, 25270], [139583, 15582], [176950, 66213], [412994, 343156]];
  let okb = true; const dif = [];
  for (let d = 0; d < 10; d++) { let p = 0, n = 0; for (let b = d * 10; b < d * 10 + 10; b++) { p += E.bin.ORIG[b][0]; n += E.bin.ORIG[b][1]; } if (p !== t266bins[d][0] || n !== t266bins[d][1]) { okb = false; dif.push(`${d}:${p},${n}`); } }
  P(`CTL4 ORIG em 10 faixas de 0,1 (soma das 10 de 0,01) contra T-266 out_perm.txt DESC: ${okb ? "OK (10 de 10 identicas)" : "FALHOU " + dif.join(" ")}`);
  const ap = lerLinhas(path.join(dir, "ap_chunks.txt")).filter((l) => l.startsWith("AP ")).map(kv);
  const sp = ap.reduce((a, o) => a + +o.pos, 0), sn = ap.reduce((a, o) => a + +o.neg, 0), sz = ap.reduce((a, o) => a + +o.zeros_p1mod3, 0), nn = ap.reduce((a, o) => a + +o.n, 0);
  P(`CTL5 ap_chunks.txt: pedacos=${ap.length} pos=${sp} neg=${sn} zeros_p1mod3=${sz} n=${nn}; iguais ao lado ORIG de cmp: ${sp === O.pos && sn === O.neg && sz === O.zero_p1 && nn === nprimos ? "OK" : "FALHOU"}`);
  P(`CTL6 V2: Hasse=${V.hasse} violacoes 4p-a^2=3b^2=${V.cm} p=2mod3 com a!=0=${V.p2nz} ; ORIG: Hasse=${O.hasse} cm=${O.cm} p2nz=${O.p2nz} ; cornacchia_v2 falhou=${E.corn_fail} ; usos de v3=${E.v3usos}`);
  P(`CPU_cmp_somada_s=${E.cpu.toFixed(2)}`);
  P("");
  P("AGREGADOS f+ entre a_p!=0, divisao exata x>=1/2 <=> a^2>=p (teste inteiro)");
  const ag = {};
  for (const [nm, S] of [["ORIG", O], ["V2", V], ["REC", R]]) for (const [lado, pp, nnn] of [["x<1/2", S.lt_pos, S.lt_neg], ["x>=1/2", S.ge_pos, S.ge_neg]]) {
    const n = pp + nnn, f = pp / n, [lo, hi] = IC(n); ag[`${nm}|${lado}`] = { n, pos: pp, f, lo: lo / n, hi: hi / n };
    P(`  ${nm} ${lado}: pos=${pp} neg=${nnn} n=${n} f+=${f.toFixed(5)} IC95_Bin(n,1/2)=[${(lo / n).toFixed(5)};${(hi / n).toFixed(5)}] ${f >= lo / n && f <= hi / n ? "dentro" : "FORA"} z=${((pp - n / 2) / (Math.sqrt(n) / 2)).toFixed(2)}`);
  }
  const eqb = (() => { let a = 0, b = 0; for (let i = 50; i < NB; i++) { a += E.bin.ORIG[i][0]; b += E.bin.ORIG[i][1]; } return a === O.ge_pos && b === O.ge_neg; })();
  P(`  conferencia: soma das faixas 50..99 de ORIG == agregado inteiro x>=1/2: ${eqb ? "sim" : "NAO"}`);
  P("");
  P("CRITERIO DE MORTE (tarefa.md, como escrito)");
  const a1 = ag["ORIG|x>=1/2"].f, a2 = ag["V2|x>=1/2"];
  const k1 = a1 < 0.66 || a1 > 0.68, k2 = !(a2.f >= a2.lo && a2.f <= a2.hi), k3 = V.zero_p1 > 1000;
  P(`  (a) f+ ORIG x>=1/2 = ${a1.toFixed(5)} fora de [0,66;0,68]? ${k1 ? "SIM (dispara)" : "nao"}`);
  P(`  (b) f+ V2 x>=1/2 = ${a2.f.toFixed(5)} fora de [${a2.lo.toFixed(5)};${a2.hi.toFixed(5)}]? ${k2 ? "SIM (dispara)" : "nao"}`);
  P(`  (c) zeros V2 com p=1 mod 3 = ${V.zero_p1} > 1000? ${k3 ? "SIM (dispara)" : "nao"}`);
  P(`  CRITERIO DE MORTE ${k1 || k2 || k3 ? "DISPARA" : "NAO DISPARA"}`);
  P("");
  P("FAIXAS DE 0,01: bin n_orig f+_orig z_orig | n_v2 f+_v2 z_v2 | f+_rec | f+_rec-f+_orig");
  let outV = 0, outVlt = 0, outVge = 0, outO_lt = 0, minn = Infinity, maxdiff = 0, maxdiff_b = -1;
  for (let b = 0; b < NB; b++) {
    const [po, no] = E.bin.ORIG[b], [pv, nv] = E.bin.V2[b], [pr, nr] = E.bin.REC[b];
    const n1 = po + no, n2 = pv + nv, n3 = pr + nr; minn = Math.min(minn, n1, n2);
    const zo = (po - n1 / 2) / (Math.sqrt(n1) / 2), zv = (pv - n2 / 2) / (Math.sqrt(n2) / 2);
    if (Math.abs(zv) > 1.96) { outV++; if (b < 50) outVlt++; else outVge++; }
    if (b < 50 && Math.abs(zo) > 1.96) outO_lt++;
    const d = pr / n3 - po / n1; if (Math.abs(d) > Math.abs(maxdiff)) { maxdiff = d; maxdiff_b = b; }
    P(`  ${String(b).padStart(2)} ${n1} ${(po / n1).toFixed(4)} ${zo.toFixed(2)} | ${n2} ${(pv / n2).toFixed(4)} ${zv.toFixed(2)} | ${(pr / n3).toFixed(4)} | ${d.toFixed(5)}`);
  }
  P(`  n minimo por faixa (ORIG ou V2) = ${minn}`);
  const t50 = (k) => binTail(50, 0.05, k);
  P(`  faixas fora do IC95: V2 ${outV}/100 (x<1/2: ${outVlt}/50, x>=1/2: ${outVge}/50; P(X>=k | Bin(50,0,05)) = ${t50(outVlt).toExponential(2)} e ${t50(outVge).toExponential(2)}) ; ORIG x<1/2: ${outO_lt}/50 (P = ${t50(outO_lt).toExponential(2)})`);
  P(`  maior |f+_REC - f+_ORIG| por faixa = ${maxdiff.toFixed(5)} na faixa ${maxdiff_b} ; agregado x>=1/2: f+_REC=${ag["REC|x>=1/2"].f.toFixed(5)} f+_ORIG=${ag["ORIG|x>=1/2"].f.toFixed(5)} dif=${(ag["REC|x>=1/2"].f - ag["ORIG|x>=1/2"].f).toFixed(5)} ; x<1/2: dif=${(ag["REC|x<1/2"].f - ag["ORIG|x<1/2"].f).toFixed(5)}`);
  P("");
  P("DISCORDANCIAS orig x v2, por tipo (0 sinal trocado; 1 zero no lugar de valor; 2 valor diferente; 3 v2 zero onde o original tem valor), pm=0: p=1 mod 3, pm=1: p=2 mod 3; side=1: x>=1/2");
  const tn = ["sinal_trocado", "zero_no_lugar_de_valor", "valor_diferente", "v2_zero_onde_orig_tem_valor"]; const tot = [0, 0, 0, 0];
  for (let T = 0; T < 4; T++) { const parts = []; for (const pm of [0, 1]) for (const sd of [0, 1]) { const c = E.disc[`${T}|${pm}|${sd}`] || 0; tot[T] += c; parts.push(`pm${pm}/x${sd ? ">=" : "<"}1/2=${c}`); } P(`  tipo ${T} ${tn[T]}: total=${tot[T]} (${parts.join(" ")})`); }
  const totd = tot[0] + tot[1] + tot[2] + tot[3];
  P(`  discordancias totais=${totd} ; nao nulas (tipos 0,2,3)=${tot[0] + tot[2] + tot[3]}`);
  P("");
  P("MATRIZ p=1 mod 3: linhas = classe de a_p de V2, colunas = classe de a_p do ORIGINAL; classes 0:+c0 1:-c0 2:+c1 3:-c1 4:+c2 5:-c2 6:zero 7:outro");
  for (let r = 0; r < 8; r++) P("  v2=" + r + ": " + E.mat[r].join(" "));
  const n1m3 = E.mat.flat().reduce((a, b) => a + b, 0);
  const rowsum = E.mat.map((r) => r.reduce((a, b) => a + b, 0));
  P(`  primos p=1 mod 3 (>=5)=${n1m3} ; linha da classe -c0 de V2 = ${rowsum[1]} ; esperado n/6 = ${(n1m3 / 6).toFixed(1)} sd=${Math.sqrt(n1m3 / 6 * 5 / 6).toFixed(1)} z=${((rowsum[1] - n1m3 / 6) / Math.sqrt(n1m3 / 6 * 5 / 6)).toFixed(2)}`);
  P(`  classes de V2 (frac): ${rowsum.map((x, i) => i + ":" + (x / n1m3).toFixed(4)).join(" ")} (uniforme esperado 0,1667 em 0..5)`);
  const z1 = E.mat[1][6], z1tot = tot[1] - (E.disc["1|1|0"] || 0) - (E.disc["1|1|1"] || 0);
  P(`  zero no lugar de valor com p=1 mod 3 = ${z1tot} ; dentre eles v2 na classe -c0 = ${z1} (${(100 * z1 / z1tot).toFixed(3)} por cento) ; fora de -c0 = ${z1tot - z1}`);
  let diagok = 0; for (let c = 0; c < 8; c++) diagok += E.mat[c][c];
  P(`  concordantes na matriz (diagonal)=${diagok} ; discordantes p=1 mod 3 = ${n1m3 - diagok}`);
  P(`  linhas fora da diagonal da matriz fora de [1][6]: ${(() => { const l = []; for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (r !== c && E.mat[r][c] && !(r === 1 && c === 6)) l.push(`[v2=${r}][o=${c}]=${E.mat[r][c]}`); return l.join(" ") || "nenhuma"; })()}`);
  P("");
  P("REGRA DE ATRIBUICAO (pre-registro): causal pelo guarda so se (A1) zero_no_lugar_de_valor/discordancias >= 0,99, (A2) fracao de zero_no_lugar com v2 em -c0 >= 0,98, (A3) |f+_REC - f+_ORIG| (x>=1/2) <= 0,005, (A4) nao nulas <= 1000");
  const A1 = tot[1] / totd >= 0.99, A2 = z1 / z1tot >= 0.98, A3 = Math.abs(ag["REC|x>=1/2"].f - ag["ORIG|x>=1/2"].f) <= 0.005, A4 = tot[0] + tot[2] + tot[3] <= 1000;
  P(`  A1=${(tot[1] / totd).toFixed(6)} ${A1 ? "ok" : "NAO"} ; A2=${(z1 / z1tot).toFixed(6)} ${A2 ? "ok" : "NAO"} ; A3=${Math.abs(ag["REC|x>=1/2"].f - ag["ORIG|x>=1/2"].f).toFixed(5)} ${A3 ? "ok" : "NAO"} ; A4=${tot[0] + tot[2] + tot[3]} ${A4 ? "ok" : "NAO"} => ${A1 && A2 && A3 && A4 ? "ATRIBUICAO PERMITIDA" : "apenas compatibilidade"}`);
  // lista para o oraculo
  const nz = E.lista.filter((o) => o.ty !== "1").sort((a, b) => +a.p - +b.p);
  const z = E.lista.filter((o) => o.ty === "1").sort((a, b) => +a.p - +b.p);
  const sel = []; for (const o of nz.slice(0, 60)) sel.push(+o.p); for (let i = 0; i < z.length && sel.length < 80; i += 10) sel.push(+z[i].p);
  const uniq = [...new Set(sel)];
  fs.writeFileSync(path.join(dir, "orac_lista.txt"), uniq.join("\n") + "\n");
  P("");
  P(`LISTA discordancias nao nulas (tipos 0,2,3) listadas=${nz.length} (teto 300 por tipo por pedaco) ; oraculo recebe ${uniq.length} primos (todas as nao nulas ate 60 + 1 de cada 10 de zero_no_lugar_de_valor ate completar 80)`);
  for (const o of nz.slice(0, 60)) P(`  ty=${o.ty} p=${o.p} orig=${o.ao} v2=${o.av} cls_o=${o.cls_o} cls_v=${o.cls_v} s=${o.s} t=${o.t}`);
  const text = out.join("\n") + "\n";
  fs.writeFileSync(path.join(dir, "stats_t268.txt"), text);
  process.stdout.write(text);
}
function orac_cmd(dir) {
  const E = agrega(dir); const out = [];
  const orac = {}; for (const l of lerLinhas(path.join(dir, "orac.txt"))) { const o = kv(l); if (o.p) orac[o.p] = +o.a; }
  const por = {}; for (const o of E.lista) por[o.p] = o;
  let n = 0, certo_o = 0, certo_v = 0, nenhum = 0; const linhas = [];
  for (const p of Object.keys(orac)) { const o = por[p]; if (!o) continue; n++; const ao = +o.ao, av = +o.av, a = orac[p]; if (ao === a) certo_o++; if (av === a) certo_v++; if (ao !== a && av !== a) nenhum++; linhas.push(`  ty=${o.ty} p=${p} orig=${ao} v2=${av} oraculo=${a} ${ao === a ? "orig_certo" : ""} ${av === a ? "v2_certo" : ""}`); }
  out.push(`ORACULO forca bruta O(p): primos cruzados=${n} de ${Object.keys(orac).length} ; v2 certo=${certo_v} ; original certo=${certo_o} ; nenhum certo=${nenhum}`);
  out.push(...linhas);
  const porTipo = {}; for (const p of Object.keys(orac)) { const o = por[p]; if (!o) continue; const k = o.ty; porTipo[k] = porTipo[k] || { n: 0, v: 0, o: 0 }; porTipo[k].n++; if (+o.av === orac[p]) porTipo[k].v++; if (+o.ao === orac[p]) porTipo[k].o++; }
  for (const k of Object.keys(porTipo)) out.push(`  tipo ${k}: n=${porTipo[k].n} v2_certo=${porTipo[k].v} original_certo=${porTipo[k].o}`);
  const text = out.join("\n") + "\n"; fs.writeFileSync(path.join(dir, "stats_orac_t268.txt"), text); process.stdout.write(text);
}
if (require.main === module) {
  const [cmd, dir] = process.argv.slice(2);
  if (cmd === "agrega") agrega_cmd(dir); else if (cmd === "orac") orac_cmd(dir); else { console.error("uso: stats-t268.js agrega|orac <dir>"); process.exit(1); }
}
module.exports = { agrega };
