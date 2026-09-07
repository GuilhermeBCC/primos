// research-meta
// id: research.avaliacoes.fluxo-ciencia-2026-09-07.contar-rondas
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-07
// atualizado_em: 2026-09-07
"use strict";
// Le o snapshot preservado (medidas.json); nao consulta a fila viva nem modifica arquivos.
// Estima "rondas de ator": eventos consecutivos do MESMO `payload.ator` a menos de 45 min
// contam como uma ronda. E uma aproximacao declarada do que a proposta chama "atendimento";
// serve para comparar o orcamento proposto com o custo observado, nao como medida exata.
const fs = require("node:fs"), path = require("node:path");
const a = JSON.parse(fs.readFileSync(path.join(__dirname, "medidas.json"), "utf8").replace(/^﻿/, ""));
const JANELA_MS = 45 * 60e3;
const ator = (e) => e.payload?.ator || "?";
const ehSub = (x) => /^sub-/.test(x);
function rondas(evs) {
  const ev = evs.filter((e) => e.type !== "tarefa.criada").sort((x, y) => Date.parse(x.at) - Date.parse(y.at));
  let n = 0; const ultimo = {};
  for (const e of ev) { const k = ator(e), ts = Date.parse(e.at); if (!ultimo[k] || ts - ultimo[k] > JANELA_MS) n++; ultimo[k] = ts; }
  return n;
}
const casos = ["T-108", "T-109", "T-148"].map((id) => {
  const t = a.tarefas.find((t) => t.id === id);
  return {
    id, status: t.status,
    rondas_total: rondas(t.events),
    rondas_sem_subagente: rondas(t.events.filter((e) => !ehSub(ator(e)))),
    subagentes_distintos: new Set(t.events.map(ator).filter(ehSub)).size,
    dias_corridos: +(((Date.parse(t.atualizado_em) - Date.parse(t.created)) / 864e5).toFixed(1)),
    devolucoes: t.events.filter((e) => e.payload?.estado_destino === "devolvida").length,
  };
});
const fim = Date.parse(a.capturado_em);
const janela = (ini) => a.tarefas.flatMap((t) => t.events).filter((e) => Date.parse(e.at) >= ini && Date.parse(e.at) < fim && e.type !== "tarefa.criada");
const ult7 = janela(fim - 7 * 864e5);
const t149 = a.tarefas.find((t) => t.id === "T-149");
const desdeT149 = janela(Date.parse(t149.created));
const vivas = a.tarefas.filter((t) => !["concluida", "falhou", "cancelada"].includes(t.status));
const porEstado = {}; for (const t of vivas) porEstado[t.status] = (porEstado[t.status] || 0) + 1;
console.log(JSON.stringify({
  snapshot: a.capturado_em,
  heuristica: "ronda = eventos consecutivos do mesmo payload.ator a menos de 45 min",
  casos,
  ultimos_7_dias: { eventos: ult7.length, rondas: rondas(ult7), rondas_por_dia: +(rondas(ult7) / 7).toFixed(1), subagentes_distintos: new Set(ult7.map(ator).filter(ehSub)).size },
  desde_criacao_T149: { criada_em: t149.created, eventos_T149: t149.events.length, rondas_no_sistema: rondas(desdeT149), prioridade_T149: t149.prioridade ?? null },
  vivas_por_estado: porEstado,
}, null, 2));
