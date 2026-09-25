// research-meta
// id: research.tarefas.T-208.outbox.codigo.medir-visitas
// tipo_documento: evidencia.codigo
// estado_documental: final
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico
// criado_em: 2026-09-25
// atualizado_em: 2026-09-25
"use strict";
// Item 4 de T-208: duracao de cada visita de em_revisao no ledger (evento que abre -> evento
// que fecha), contra VEREDITO_TTL_MS = 3600000 (despertar.js:343).
// Uso: node research/tarefas/T-208/outbox/codigo/medir-visitas.js [raiz-das-tarefas]
const fs = require("node:fs");
const path = require("node:path");
const TTL = 3_600_000;
const campo = (txt, nome) => { const m = txt.match(new RegExp(`^${nome}:\s*(.*)$`, "m")); return m ? m[1].trim() : null; };

function medir(raiz) {
  const visitas = [];
  for (const id of fs.readdirSync(raiz).filter((d) => /^T-\d+$/.test(d)).sort()) {
    const dir = path.join(raiz, id, "eventos");
    if (!fs.existsSync(dir)) continue;
    const evs = fs.readdirSync(dir).filter((f) => f.endsWith(".md")).sort().map((f) => {
      const txt = fs.readFileSync(path.join(dir, f), "utf8");
      const fm = txt.slice(0, txt.indexOf("\n---", 3));
      return { arquivo: f, de: campo(fm, "estado_anterior"), para: campo(fm, "estado_destino"), em: campo(fm, "ocorrido_em"), ator: campo(fm, "ator"), motivo: campo(fm, "motivo") || "" };
    }).filter((e) => e.para);
    let aberta = null;
    for (const e of evs) {
      if (e.para === "em_revisao" && e.de !== "em_revisao") aberta = e;
      else if (aberta && e.de === "em_revisao" && e.para !== "em_revisao") {
        visitas.push({ id, abre: aberta.em, fecha: e.em, ms: Date.parse(e.em) - Date.parse(aberta.em), via_despertar: /^despertar de /.test(aberta.motivo), abridor: aberta.ator, fechador: e.ator, destino: e.para });
        aberta = null;
      }
    }
    if (aberta) visitas.push({ id, abre: aberta.em, fecha: null, ms: null, via_despertar: /^despertar de /.test(aberta.motivo), abridor: aberta.ator, fechador: null, destino: null });
  }
  return visitas;
}

function resumir(v) {
  const fechadas = v.filter((x) => x.ms !== null);
  const ms = fechadas.map((x) => x.ms).sort((a, b) => a - b);
  const q = (p) => ms.length ? ms[Math.min(ms.length - 1, Math.floor(p * ms.length))] : null;
  const acima = fechadas.filter((x) => x.ms > TTL);
  return {
    visitas_total: v.length, fechadas: fechadas.length, abertas: v.length - fechadas.length,
    abertas_via_despertar: v.filter((x) => x.via_despertar).length,
    mediana_ms: q(0.5), p90_ms: q(0.9), p95_ms: q(0.95), max_ms: ms.length ? ms[ms.length - 1] : null,
    ttl_ms: TTL, acima_do_ttl: acima.length,
    acima_do_ttl_via_despertar: acima.filter((x) => x.via_despertar).length,
    abridor_diferente_do_fechador_via_despertar: fechadas.filter((x) => x.via_despertar && x.abridor !== x.fechador).length,
  };
}

module.exports = { medir, resumir, TTL };
if (require.main === module) {
  const raiz = path.resolve(process.argv[2] || path.resolve(__dirname, "../../.."));
  const v = medir(raiz);
  process.stdout.write(`${JSON.stringify(resumir(v), null, 2)}\n\n# visitas acima do TTL (id, abre, fecha, horas, via_despertar, abridor, fechador, destino)\n`);
  for (const x of v.filter((y) => y.ms !== null && y.ms > TTL)) process.stdout.write(`${x.id}\t${x.abre}\t${x.fecha}\t${(x.ms / 3.6e6).toFixed(2)}\t${x.via_despertar}\t${x.abridor}\t${x.fechador}\t${x.destino}\n`);
}
