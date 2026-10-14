// research-meta
// id: research.tarefas.t-253.compara
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
// Compara o p95 tipo 7 de T-245 (LEG, M=40, stats.txt) com o p95 FIX de T-253 (stats_prim_<k>.txt) e o IC95 bootstrap.
// Uso: node compara-t253.js <dir-tabelas-T-253> <stats.txt de T-245>
const fs = require("fs");
function main() {
  const [dir, f245] = process.argv.slice(2);
  const t245 = {};
  for (const l of fs.readFileSync(f245, "utf8").replace(/\r/g, "").split("\n")) {
    const m = l.match(/^(\d) mu n 40 .*p95t7 (\S+) seed0 (\S+)/);
    if (m) t245[m[1]] = { p95: Number(m[2]), seed0: Number(m[3]) };
  }
  const out = [];
  for (const k of ["6", "7", "8"]) {
    const L = fs.readFileSync(`${dir}/stats_prim_${k}.txt`, "utf8").split("\n");
    const l = L.find((x) => x.startsWith("FIX p95_t7"));
    const m = l.match(/FIX p95_t7 (\S+) IC95_boot \[(\S+) ; (\S+)\]/);
    const p = Number(m[1]), lo = Number(m[2]), hi = Number(m[3]);
    const pos = L.find((x) => x.startsWith("FIX mu_v2 posicao"));
    if (!t245[k]) { out.push(`10^${k}: p95 FIX ${p.toExponential(5)} IC [${lo.toExponential(4)} ; ${hi.toExponential(4)}]; T-245 nao tem nulo a 10^${k}; ${pos}`); continue; }
    const q = t245[k].p95;
    out.push(`10^${k}: p95 FIX ${p.toExponential(5)} IC [${lo.toExponential(4)} ; ${hi.toExponential(4)}] ; p95 T-245 ${q.toExponential(5)} ; razao T245/FIX ${(q / p).toFixed(4)} ; T-245 dentro do IC FIX: ${q >= lo && q <= hi} ; mu(v2) T-245 seed0 ${t245[k].seed0}`);
  }
  process.stdout.write(out.join("\n") + "\n");
}
module.exports = { main };
if (require.main === module) main();
