// T-327: medicoes sobre a copia da arvore (raiz = argv[2]). Cada numero sai de uma contagem abaixo.
// Uso: node medir-oportunidades.js <raiz-da-copia>
"use strict";
const fs = require("node:fs");
const path = require("node:path");

const COMENTARIO = /<!--[\s\S]*?-->/g;

function secao(corpo, titulo) {
  const m = corpo.match(new RegExp(`^##\\s+${titulo}\\s*$([\\s\\S]*?)(?=^##\\s|$(?![\\s\\S]))`, "m"));
  return m ? m[1].trim() : null;
}
function fm(texto) {
  const m = texto.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) return null;
  const meta = {};
  for (const linha of m[1].split(/\r?\n/)) { const k = linha.match(/^([a-z_]+):\s*(.*)$/); if (k) meta[k[1]] = k[2]; }
  return { meta, corpo: m[2] };
}

function main(arvore = process.argv[2]) {
const raiz = path.resolve(arvore);
const dirOP = path.join(raiz, "research", "oportunidades");
const dirT = path.join(raiz, "research", "tarefas");
const ops = [];
for (const nome of fs.readdirSync(dirOP)) {
  if (!/^OP-\d+-.*\.md$/.test(nome) || nome.endsWith(".log.md")) continue;
  const t = fm(fs.readFileSync(path.join(dirOP, nome), "utf8"));
  if (!t || t.meta.tipo_documento !== "investigacao.oportunidade") continue;
  ops.push({ id: t.meta.id, estado: t.meta.estado, corpo: t.corpo, nome });
}
const porEstado = {};
for (const o of ops) porEstado[o.estado] = (porEstado[o.estado] || 0) + 1;
console.log("denominador: OPs lidas =", ops.length, "| por estado =", JSON.stringify(porEstado));

// (1) a secao `## Decisao` das OPs `recusada`: quantas passam o guarda de 20 caracteres SO por causa do comentario HTML
const util = (s) => (s || "").replace(COMENTARIO, "").trim();
for (const estado of ["recusada", "aceita"]) {
  const lista = ops.filter((o) => o.estado === estado);
  const bruto20 = lista.filter((o) => (secao(o.corpo, "Decis[aã]o") || "").length >= 20).length;
  const util20 = lista.filter((o) => util(secao(o.corpo, "Decis[aã]o")).length >= 20).length;
  const semSecao = lista.filter((o) => secao(o.corpo, "Decis[aã]o") === null).length;
  console.log(`${estado}: n=${lista.length} | secao >=20 contando comentario (guarda de recusada)=${bruto20} | >=20 sem comentario=${util20} | sem a secao=${semSecao} | passam so pelo comentario=${bruto20 - util20}`);
}

// (2) OPs `aceita` citadas em tarefa viva (a lacuna que `arquivar` nao confere)
const vivas = new Set(["criada", "contexto_pendente", "montando_contexto", "contexto_pronto", "reivindicada", "executando", "resultado_entregue", "em_revisao", "em_conformidade", "devolvida", "bloqueada"]);
const tarefas = [];
for (const nome of fs.readdirSync(dirT)) {
  const f = path.join(dirT, nome, "tarefa.md");
  if (!/^T-\d+$/.test(nome) || !fs.existsSync(f)) continue;
  const texto = fs.readFileSync(f, "utf8");
  const estado = (texto.match(/^estado_operacional:\s*(.+)$/m) || [])[1] || "?";
  tarefas.push({ id: nome, estado, texto });
}
const aceitas = ops.filter((o) => o.estado === "aceita");
let comTarefaViva = 0, comTarefaQualquer = 0;
const exemplos = [];
for (const o of aceitas) {
  const cita = tarefas.filter((t) => new RegExp(`\\b${o.id}\\b`).test(t.texto));
  if (cita.length) comTarefaQualquer += 1;
  const viva = cita.filter((t) => vivas.has(t.estado));
  if (viva.length) { comTarefaViva += 1; if (exemplos.length < 5) exemplos.push(`${o.id}<-${viva.map((t) => `${t.id}(${t.estado})`).join(",")}`); }
}
console.log(`tarefas lidas=${tarefas.length}; aceita n=${aceitas.length}; citada em tarefa.md de qualquer estado=${comTarefaQualquer}; citada em tarefa VIVA=${comTarefaViva}; exemplos: ${exemplos.join(" ; ")}`);
}

if (require.main === module) main();

module.exports = { main };
