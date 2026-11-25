// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.krpan-povh.comparar-70
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-24
// atualizado_em: 2026-11-24
// Junta a saída de rodar-70.js com a tabela da §79 de claims-certas-2026-11-03.md (ω e consultas da descida e do
// hibrido). Não compara consultas com tempo: só diz, por grafo, se o código de Krpan-Povh certificou ω, se o ω bate
// com o do lab, e em quantos segundos.
// Uso: node comparar-70.js <rodar-70.saida.txt> <claims-certas-2026-11-03.md>
const fs = require("fs");
const [SAI, CC] = process.argv.slice(2);
if (!SAI || !CC) { console.error("uso: node comparar-70.js <saida> <claims-certas>"); process.exit(2); }
// nome da tabela §79 -> nome que o DUMP grava
const nomeDump = t => { let r = t.match(/^`Z:(\d+):(\d+):(\d+)`$/); if (r) return `juncao de ${r[1]} Grotzsch sem 20 arestas, sementes ${r[2]} e ${r[3]}`;
  if (/^juncao de \d+ (G|plantado)\(/.test(t) || /^juncao de \d+ (Grotzsch|H_\d)$/.test(t)) return t + " sem 20 arestas"; return t; };
const cc = fs.readFileSync(CC, "utf8").split(/\r?\n/), i0 = cc.findIndex(l => l.startsWith("## 79.")), lab = new Map();
for (let i = i0; i < cc.length && !cc[i].startsWith("## 80."); i++) { const c = cc[i].split("|").map(x => x.trim());
  if (c.length < 8 || c[1] === "grafo" || c[1].startsWith("---")) continue;
  lab.set(nomeDump(c[1]), { item: c[1], wd: c[2], wh: c[3], desce: c[4], hib: c[5] }); }
const kp = new Map();
for (const l of fs.readFileSync(SAI, "utf8").split(/\r?\n/)) { const c = l.split(" | "); if (c.length < 11) continue;
  const [, alg, n, m, lb, ub, d, om, conf, s, nome] = c; if (!kp.has(nome)) kp.set(nome, {}); kp.get(nome)[alg] = { n, m, lb, ub, d, om, conf, s }; }
console.log(`CMP | grafos na §79: ${lab.size} | grafos na saída: ${kp.size}`);
const falta = [...lab.keys()].filter(k => !kp.has(k)); if (falta.length) console.log("CMP | sem par na saída: " + falta.join(" ; "));
const cont = { tc: 0, tc_struc: 0, algum: 0, difere: 0, falso: 0 };
console.log("CMP | item | ω lab (desce/hibrido) | consultas desce | tc: resultado, s | tc_struc: resultado, s");
for (const [k, L] of lab) { const K = kp.get(k) || {}, f = a => K[a] ? (K[a].om.startsWith("omega") ? `${K[a].om}, ${K[a].s}` : `${K[a].lb}..${K[a].ub} (${K[a].om}), ${K[a].s}`) : "?";
  const wl = L.wh !== "-" ? L.wh : L.wd;
  for (const a of ["tc", "tc_struc"]) if (K[a]) { if (K[a].om.startsWith("omega")) { cont[a]++; if (wl !== "-" && K[a].om !== "omega " + wl) cont.difere++; } if (K[a].conf === "CLIQUE FALSO") cont.falso++; }
  if ((K.tc && K.tc.om.startsWith("omega")) || (K.tc_struc && K.tc_struc.om.startsWith("omega"))) cont.algum++;
  console.log(`CMP | ${L.item} | ${L.wd}/${L.wh} | ${L.desce} | ${f("tc")} | ${f("tc_struc")}`); }
console.log(`CMP | certificados: tc ${cont.tc}, tc_struc ${cont.tc_struc}, por algum dos dois ${cont.algum} | ω diferente do lab: ${cont.difere} | clique falso: ${cont.falso}`);
