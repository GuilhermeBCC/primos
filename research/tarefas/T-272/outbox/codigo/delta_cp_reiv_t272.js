// research-meta
// id: research.tarefas.t-272.delta-cp-reiv-t272
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-26
// atualizado_em: 2026-10-26
//
// Distribuicao do intervalo contexto_pronto -> reivindicada (pos 2026-08-25) em segundos. Somente leitura.
// Serve para dizer se o passo e feito na mesma sessao (segundos) ou por outra invocacao (horas).
// Uso: node research/tarefas/T-272/outbox/codigo/delta_cp_reiv_t272.js > research/tarefas/T-272/outbox/tabelas/saida_delta_cp_reiv.txt
"use strict";
function main() {
  const fs = require("fs"), path = require("path");
  const R = "research/tarefas";
  const CORTE = Date.parse("2026-08-25T00:00:00.000Z");
  const d = [];
  for (const t of fs.readdirSync(R).filter((x) => /^T-\d+$/.test(x) && x !== "T-272")) {
    let cp = null;
    for (const f of fs.readdirSync(path.join(R, t, "eventos")).sort()) {
      const s = fs.readFileSync(path.join(R, t, "eventos", f), "utf8");
      const para = (s.match(/^estado_destino: (.+)$/m) || [])[1], de = (s.match(/^estado_anterior: (.+)$/m) || [])[1];
      const em = Date.parse((s.match(/^ocorrido_em: (.+)$/m) || [])[1]);
      if (para === "contexto_pronto") cp = em;
      if (para === "reivindicada" && de === "contexto_pronto" && em >= CORTE && cp !== null) d.push((em - cp) / 1000);
    }
  }
  d.sort((a, b) => a - b);
  const f = (x) => d.filter((v) => v <= x).length;
  console.log(JSON.stringify({ n: d.length, ate_60s: f(60), ate_300s: f(300), ate_3600s: f(3600), acima_3600s: d.length - f(3600), mediana_s: d[Math.floor(d.length / 2)], p90_s: d[Math.floor(d.length * 0.9)], max_h: Math.round(d[d.length - 1] / 36) / 100 }));
}

if (require.main === module) main();
module.exports = { main };
