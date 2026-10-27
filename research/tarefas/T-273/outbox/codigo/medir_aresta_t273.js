#!/usr/bin/env node
// research-meta
// id: research.tarefas.t-273.medir-aresta
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-27
// atualizado_em: 2026-10-27
"use strict";
// T-273 — vigia do criterio de morte "empirico": sobre as primeiras N tarefas (padrao 20) que
// entraram em `executando` por `contexto_pronto -> executando`, conta por tarefa
//   (a) transicoes `contexto_pronto -> reivindicada` (esperado: 0; a rota longa tem 1),
//   (b) transicoes `reivindicada -> executando` acima de 300 s (esperado: 0).
// Le research/tarefas/T-*/eventos/*.md direto do disco. Controle positivo: a mesma contagem sobre
// as tarefas da rota longa deve devolver 1 por tarefa em (a) — se nao devolver, o leitor nao le.
// Uso: node medir_aresta_t273.js [--n 20] [--raiz <research/tarefas>]
const fs = require("node:fs");
const path = require("node:path");

const argv = process.argv.slice(2);
const flag = (nome, padrao) => { const i = argv.indexOf(`--${nome}`); return i >= 0 ? argv[i + 1] : padrao; };
const N = Number(flag("n", 20));
const RAIZ = path.resolve(flag("raiz", path.resolve(__dirname, "..", "..", "..")));

function eventos(dir) {
  const pasta = path.join(dir, "eventos");
  if (!fs.existsSync(pasta)) return [];
  return fs.readdirSync(pasta).filter((f) => f.endsWith(".md")).sort().map((f) => {
    const cab = fs.readFileSync(path.join(pasta, f), "utf8").split("\n---")[0];
    const g = (k) => (cab.match(new RegExp(`^${k}: (.+)$`, "m")) || [])[1];
    return { tipo: g("tipo_evento"), de: g("estado_anterior"), para: g("estado_destino"), em: Date.parse(g("ocorrido_em")), ator: g("ator") };
  }).filter((e) => e.tipo === "tarefa.transicao");
}
const tarefas = fs.readdirSync(RAIZ).filter((n) => /^T-\d+$/.test(n)).sort((a, b) => Number(a.slice(2)) - Number(b.slice(2)));
const direta = [], longa = [];
let lidas = 0, eventosLidos = 0;
for (const t of tarefas) {
  const ev = eventos(path.join(RAIZ, t));
  lidas += 1; eventosLidos += ev.length;
  const viaDireta = ev.findIndex((e) => e.de === "contexto_pronto" && e.para === "executando");
  const reivindicacoes = ev.filter((e) => e.de === "contexto_pronto" && e.para === "reivindicada").length;
  const lentas = ev.filter((e, i) => e.de === "reivindicada" && e.para === "executando" && i > 0 && ev[i - 1].para === "reivindicada" && (e.em - ev[i - 1].em) / 1000 > 300).length;
  const linha = { tarefa: t, contexto_pronto_para_reivindicada: reivindicacoes, reivindicada_para_executando_acima_de_300s: lentas };
  if (viaDireta >= 0) direta.push(linha); else if (reivindicacoes > 0) longa.push(linha);
}
const primeiras = direta.slice(0, N);
const soma = (l, k) => l.reduce((s, x) => s + x[k], 0);
const saida = {
  instante: new Date().toISOString(),
  motor: `node ${process.version}`,
  denominador: { tarefas_lidas: lidas, eventos_de_transicao_lidos: eventosLidos, raiz: RAIZ },
  rota_direta: { tarefas: direta.length, consideradas: primeiras.length, N, contexto_pronto_para_reivindicada: soma(primeiras, "contexto_pronto_para_reivindicada"), reivindicada_para_executando_acima_de_300s: soma(primeiras, "reivindicada_para_executando_acima_de_300s"), por_tarefa: primeiras },
  controle_positivo_rota_longa: { tarefas: longa.length, contexto_pronto_para_reivindicada_por_tarefa_min_max: longa.length ? [Math.min(...longa.map((x) => x.contexto_pronto_para_reivindicada)), Math.max(...longa.map((x) => x.contexto_pronto_para_reivindicada))] : null },
  veredito: primeiras.length < N ? `PENDENTE: ${primeiras.length} de ${N} tarefas pela rota direta; o criterio so se decide com ${N}` : (soma(primeiras, "contexto_pronto_para_reivindicada") === 0 && soma(primeiras, "reivindicada_para_executando_acima_de_300s") === 0 ? "NAO MORRE" : "MORRE"),
};
module.exports = { saida };
if (require.main === module) process.stdout.write(`${JSON.stringify(saida, null, 2)}\n`);
