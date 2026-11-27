// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.c85.juntar
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-26
// atualizado_em: 2026-11-26
// §85: junta as saídas c85/n<nivel>_*.txt (consultas por grafo, na ordem das linhas FINAL) com as consultas da struction
// (krpan-povh/struction-contada.saida.txt) e com o "desce" da §79. Dá, por nível, o pior caso de "struction, senão
// descida no original" nos 27 grafos que a struction não certifica, e o máximo dos 43 que ela certifica.
// Uso, da pasta experimentos/: node c85/juntar.js
const fs = require("fs"), path = require("path");
const st = new Map(); let maxCert = 0;
for (const l of fs.readFileSync(path.join(__dirname, "../krpan-povh/struction-contada.saida.txt"), "utf8").split(/\r?\n/)) {
  const c = l.split(" | "); if (c[0] !== "ST") continue; st.set(c[7], { w: c[4], q: +c[5] }); if (c[4] !== "-") maxCert = Math.max(maxCert, +c[5]); }
const porNivel = {};
for (const f of fs.readdirSync(__dirname).filter(x => /^n\d_.*\.txt$/.test(x)).sort()) { const N = f[1], s = fs.readFileSync(path.join(__dirname, f), "utf8");
  const nomes = [...s.matchAll(/^FINAL \| ([^|]+?) \| \d+ \| [^|]+ \| (\d+)/gm)].map(m => [m[1], m[2]]), qs = [...s.matchAll(/consultas (\d+), na busca/g)].map(m => +m[1]);
  if (nomes.length !== qs.length) throw new Error(`${f}: ${nomes.length} grafos e ${qs.length} contagens`);
  nomes.forEach(([nome, w], i) => { (porNivel[N] = porNivel[N] || new Map()).set(nome, { w, q: qs[i] }); }); }
const n1 = porNivel["1"] || new Map();
for (const N of Object.keys(porNivel).sort()) { const M = porNivel[N]; let pior = { q: -1 }, muda = [], semSt = [];
  for (const [nome, r] of M) { const s = st.get(nome); if (!s) { semSt.push(nome); continue; } if (s.w !== "-") continue; const tot = s.q + r.q; if (tot > pior.q) pior = { q: tot, nome };
    if (n1.has(nome) && n1.get(nome).q !== r.q) muda.push(`${nome}: ${n1.get(nome).q} -> ${r.q} (${(r.q / n1.get(nome).q).toFixed(3)})`); }
  console.log(`C85 | nível ${N} | grafos ${M.size} | sem struction: ${semSt.join(" ; ") || "nenhum"} | pior de struction + descida nos não certificados: ${pior.q} (${pior.nome}) | máximo dos certificados pela struction: ${maxCert}`);
  if (N !== "1") console.log(`C85 | nível ${N} | diferente do nível 1 (onde o nível 1 foi rodado): ${muda.join(" ; ") || "nenhum"}`); }
// níveis 2 e 3 grafo a grafo
const n2 = porNivel["2"], n3 = porNivel["3"]; if (n2 && n3) { const dif = [...n2].filter(([k, r]) => !n3.has(k) || n3.get(k).q !== r.q || n3.get(k).w !== r.w).map(([k]) => k);
  console.log(`C85 | nível 3 contra nível 2: ${n2.size} grafos, consultas ou ω diferentes em ${dif.length}${dif.length ? ": " + dif.join(" ; ") : ""}`); }
