// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.krpan-povh.comparar-struction
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-24
// atualizado_em: 2026-11-24
// Confere struction-contada.saida.txt contra os registros do código de Krpan-Povh (primeira linha "[struction:end] n=
// m= clique_reduced=" de <grafo>_greedy_dsatur_tc_struc.txt, gravados por rodar-70.js) e compara as consultas com a
// descida e o hibrido da tabela da §79 de claims-certas-2026-11-03.md; onde a §79 diz "não termina", usa o d da §80.
// Uso: node comparar-struction.js <struction-contada.saida.txt> <pasta ub_improve_results> <claims-certas>
const fs = require("fs"), path = require("path");
const [ST, RES, CC] = process.argv.slice(2);
if (!ST || !RES || !CC) { console.error("uso: node comparar-struction.js <saida> <ub_improve_results> <claims-certas>"); process.exit(2); }
const nomeDump = t => { let r = t.match(/^`Z:(\d+):(\d+):(\d+)`$/); if (r) return `juncao de ${r[1]} Grotzsch sem 20 arestas, sementes ${r[2]} e ${r[3]}`;
  if (/^juncao de \d+ (G|plantado)\(/.test(t) || /^juncao de \d+ (Grotzsch|H_\d)$/.test(t)) return t + " sem 20 arestas"; return t; };
const arq = nome => nome.replace(/[^A-Za-z0-9.,()=-]+/g, "_");
const cc = fs.readFileSync(CC, "utf8").split(/\r?\n/), i0 = cc.findIndex(l => l.startsWith("## 79.")), lab = new Map();
for (let i = i0; i < cc.length && !cc[i].startsWith("## 80."); i++) { const c = cc[i].split("|").map(x => x.trim());
  if (c.length < 8 || c[1] === "grafo" || c[1].startsWith("---")) continue; lab.set(nomeDump(c[1]), { item: c[1], wd: c[2], wh: c[3], desce: c[4], hib: c[5] }); }
// §80 (referência congelada, M218): onde a §79 diz "não termina", usa o d da tabela da §80 (Z:11:10:5 sem limite)
const i8 = cc.findIndex(l => l.startsWith("## 80."));
for (let i = i8; i < cc.length && !cc[i].startsWith("## Próximo"); i++) { const c = cc[i].split("|").map(x => x.trim());
  if (c.length < 8 || c[1] === "grafo" || c[1].startsWith("---")) continue; const L = lab.get(nomeDump(c[1]));
  if (L && !/^\d+$/.test(L.desce) && /^\d+$/.test(c[3])) { L.desce = c[3]; L.de80 = true; } }
let bate = 0, difere = 0, semReg = 0, cert = 0, wErr = 0, pior = { q: -1 }, piorDesceCert = { q: -1 }; const linhas = [];
let junto1 = { q: -1 }, junto2 = { q: -1 }, desceMax = { q: -1 }; const juntoSem1 = [], juntoSem2 = [];
for (const l of fs.readFileSync(ST, "utf8").split(/\r?\n/)) { const c = l.split(" | "); if (c[0] !== "ST") continue;
  const [, nm0, k, nm1, w, q, , nome] = c, L = lab.get(nome), f = path.join(RES, arq(nome) + "_greedy_dsatur_tc_struc.txt");
  let ref = "sem registro";
  if (fs.existsSync(f)) { const r = fs.readFileSync(f, "utf8").match(/\[struction:end\] n=(\d+) m=(\d+) clique_reduced=(\d+)/);
    if (r) { const eu = `${nm1} ${k}`, eles = `${r[1]} ${r[2]} ${r[3]}`; ref = eu === eles ? "bate" : `DIFERE (eles: n m k = ${eles})`; ref === "bate" ? bate++ : difere++; } else semReg++; } else semReg++;
  const wl = L ? (L.wh !== "-" ? L.wh : L.wd) : "?";
  if (w !== "-") { cert++; if (wl !== "-" && w !== wl) wErr++; if (+q > pior.q) pior = { q: +q, item: L ? L.item : nome };
    if (L && /^\d+$/.test(L.desce) && +L.desce > piorDesceCert.q) piorDesceCert = { q: +L.desce, item: L.item, st: +q }; }
  const razao = w !== "-" && L && /^\d+$/.test(L.desce) ? (+q / +L.desce).toExponential(2) : "-";
  // junto: struction primeiro; se não certificar, a descida (ou a menor de descida e hibrido) no grafo ORIGINAL
  const num = x => /^\d+$/.test(x) ? +x : null, d = L ? num(L.desce) : null, h = L ? num(L.hib) : null;
  const j1 = w !== "-" ? +q : d !== null ? +q + d : null, j2 = w !== "-" ? +q : d !== null || h !== null ? +q + Math.min(d ?? Infinity, h ?? Infinity) : null;
  if (j1 === null) juntoSem1.push(L ? L.item : nome); else if (j1 > junto1.q) junto1 = { q: j1, item: L.item };
  if (j2 === null) juntoSem2.push(L ? L.item : nome); else if (j2 > junto2.q) junto2 = { q: j2, item: L.item };
  if (d !== null && d > desceMax.q) desceMax = { q: d, item: L.item };
  linhas.push(`CS | ${L ? L.item : nome} | ω lab ${wl} | ω struction ${w} | consultas struction ${q} | desce ${L ? L.desce : "?"} | struction/desce ${razao} | ${ref}`); }
console.log(`CS | registro deles: bate ${bate}, difere ${difere}, sem registro ${semReg}`);
linhas.forEach(x => console.log(x));
console.log(`CS | struction sozinha certifica ω em ${cert} | ω diferente do lab: ${wErr} | maior custo entre os certificados: ${pior.q} (${pior.item})`);
console.log(`CS | entre os certificados, o pior da descida: ${piorDesceCert.item} com ${piorDesceCert.q}; struction ${piorDesceCert.st}`);
console.log(`CS | pior da descida sozinha (grafos com número): ${desceMax.q} (${desceMax.item})`);
console.log(`CS | pior de "struction, senão descida no original": ${junto1.q} (${junto1.item}) = ${(junto1.q / desceMax.q).toFixed(4)} do pior da descida | sem número: ${juntoSem1.join(" ; ") || "nenhum"}`);
console.log(`CS | pior de "struction, senão a menor de descida e hibrido": ${junto2.q} (${junto2.item}) = ${(junto2.q / desceMax.q).toFixed(4)} do pior da descida | sem número: ${juntoSem2.join(" ; ") || "nenhum"}`);
