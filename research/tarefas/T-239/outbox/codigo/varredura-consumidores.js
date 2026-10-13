// research-meta
// id: research.tarefas.t-239.varredura-consumidores
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-12
// atualizado_em: 2026-10-12
//
// Varredura de candidatos a consumidor de a_p de compute_ap_fast (m2_ec_fast.cpp e copia em m2_ec_logdetrend.cpp).
// Motor: git grep -n -F (sem -i). Denominador: git ls-files. Controle positivo: m2_ec_fast.cpp tem de reaparecer.
// Uso: node research/tarefas/T-239/outbox/codigo/varredura-consumidores.js > research/tarefas/T-239/outbox/tabelas/varredura-consumidores.txt   (cwd = raiz do repositorio)
"use strict";
const { execFileSync } = require("child_process");
const fs = require("fs"), crypto = require("crypto");
const git = (a) => { try { return execFileSync("git", a, { encoding: "utf8", maxBuffer: 1 << 28 }); } catch (e) { if (e.status === 1) return ""; throw e; } };
const TOKENS = ["m2_ec_fast", "m2fast", "compute_ap_fast", "m2_ec_logdetrend", "6433402.87", "resultados_m2_ec"];
const EXCL = [/^research\/tarefas\/[^/]+\/bundle\//, /^research\/tarefas\/[^/]+\/eventos\//, /\.log\.md$/, /^research\/projecoes\//, /^research\/rodadas\//, /^research\/migracao\/inventario-bruto\//, /^research\/avaliacoes\//, /^research\/testes\//, /^research\/tarefas\/T-239\//];
function main() {
const tracked = git(["ls-files"]).split("\n").filter(Boolean);
console.log("# varredura-consumidores — T-239");
console.log("motor: " + execFileSync("git", ["--version"], { encoding: "utf8" }).trim() + " ; git grep -n -F (sem -i), HEAD=" + git(["rev-parse", "HEAD"]).trim());
console.log("denominador: " + tracked.length + " arquivos rastreados (git ls-files)");
console.log("tokens: " + JSON.stringify(TOKENS));
const hits = new Map();
for (const tk of TOKENS) {
  for (const line of git(["grep", "-n", "-I", "-F", "-e", tk, "--", "."]).split("\n").filter(Boolean)) {
    const m = line.match(/^(.*?):(\d+):(.*)$/); if (!m) continue;
    const [, f, n, txt] = m; if (!hits.has(f)) hits.set(f, []);
    hits.get(f).push({ tk, n: +n, txt: txt.trim().slice(0, 150) });
  }
}
const ctrl = "fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp";
console.log("controle positivo (" + ctrl + " reencontrado por 'compute_ap_fast'): " + (hits.has(ctrl) && hits.get(ctrl).some((h) => h.tk === "compute_ap_fast")));
const excl = [], kept = [];
for (const f of [...hits.keys()].sort()) (EXCL.some((r) => r.test(f)) ? excl : kept).push(f);
console.log("arquivos com hit: " + hits.size + " ; excluidos por classe: " + excl.length + " ; candidatos: " + kept.length);
const cls = (f) => /^research\/(oportunidades|revisoes)\//.test(f) ? "OP/RC (parecer/registro, nao produz a_p)" : /^research\/tarefas\//.test(f) ? "tarefa" : /^research\/ferramentas|^research\/governanca/.test(f) ? "ferramenta/norma" : "doc/codigo";
console.log("\n## candidatos (caminho | bytes | sha256[0:12] | classe | tokens:contagem)\n");
const nOPRC = kept.filter((x) => cls(x).startsWith("OP/RC")).length;
console.log("(" + nOPRC + " candidatos de classe OP/RC omitidos desta lista: pareceres e registros)");
for (const f of kept.filter((x) => !cls(x).startsWith("OP/RC"))) {
  const b = fs.readFileSync(f); const sha = crypto.createHash("sha256").update(b).digest("hex").slice(0, 12);
  const c = {}; for (const h of hits.get(f)) c[h.tk] = (c[h.tk] || 0) + 1;
  console.log(`${f} | ${b.length} | ${sha} | ${cls(f)} | ${Object.entries(c).map(([k, v]) => k + ":" + v).join(",")}`);
}
console.log("\n## primeiras linhas de hit por candidato (ate 4)\n");
for (const f of kept.filter((x) => cls(x) !== "OP/RC (parecer/registro, nao produz a_p)")) { console.log("### " + f); for (const h of hits.get(f).slice(0, 1)) console.log(`  L${h.n} [${h.tk}] ${h.txt}`); }
console.log("\n## excluidos por classe (apenas contagem por classe)\n");
const byc = {}; for (const f of excl) { const k = EXCL.findIndex((r) => r.test(f)); byc[k] = (byc[k] || 0) + 1; }
for (const [k, v] of Object.entries(byc)) console.log(String(EXCL[k]) + " : " + v);
}
module.exports = { main };
if (require.main === module) main();
