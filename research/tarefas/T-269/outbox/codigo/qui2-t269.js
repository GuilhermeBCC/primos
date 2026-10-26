// research-meta
// id: research.tarefas.t-269.qui2
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-26
// atualizado_em: 2026-10-26
//
// POS-HOC (nao pre-registrado, nao entra em criterio): independencia entre g = [s'>t'] e a classe de v2 no quadro de v2
// (0:+c0 1:-c0 2:+c1 3:-c1 4:+c2 5:-c2), a partir das linhas "v2=r:" de MAT2 em tabelas/stats_t269.txt.
// Mapa g=1 (s'>t' => (s,t) de v2 = (t',s')): indice do quadro do original -> classe de v2: 0->2 1->3 2->0 3->1 4->5 5->4.
// Uso: node qui2-t269.js <tabelas/stats_t269.txt>
"use strict";
const fs = require("fs");
function main(arq) {
  const L = fs.readFileSync(arq, "utf8").split(/\r?\n/);
  const cnt = [Array(6).fill(0), Array(6).fill(0)];
  let g = -1;
  for (const l of L) {
    const mg = /^\s+g=(\d) \(/.exec(l); if (mg) { g = +mg[1]; continue; }
    const mr = /^\s+v2=(\d): (.*)$/.exec(l);
    if (mr && g >= 0) { const r = +mr[1]; if (r < 6) { const s = mr[2].split(" ").map(Number).reduce((a, b) => a + b, 0); const cls = g === 0 ? r : [2, 3, 0, 1, 5, 4][r]; cnt[g][cls] += s; } }
  }
  const tot = cnt.map((r) => r.reduce((a, b) => a + b, 0)), col = Array.from({ length: 6 }, (_, c) => cnt[0][c] + cnt[1][c]), N = tot[0] + tot[1];
  let chi = 0; for (let gg = 0; gg < 2; gg++) for (let c = 0; c < 6; c++) { const e = tot[gg] * col[c] / N; chi += (cnt[gg][c] - e) ** 2 / e; }
  console.log("contagens por g (linhas) e classe de v2 (colunas 0..5, a_p!=0 ou zero incluidos na linha de av):");
  console.log(" g=0: " + cnt[0].join(" ") + " soma=" + tot[0]); console.log(" g=1: " + cnt[1].join(" ") + " soma=" + tot[1]);
  console.log("fracao por classe em g=1: " + cnt[1].map((x) => (x / tot[1]).toFixed(5)).join(" ") + " ; em g=0: " + cnt[0].map((x) => (x / tot[0]).toFixed(5)).join(" "));
  console.log("qui-quadrado de independencia (5 graus de liberdade; valor critico p=0,001 e 20,515) = " + chi.toFixed(1));
}
module.exports = { main };
if (require.main === module) main(process.argv[2]);
