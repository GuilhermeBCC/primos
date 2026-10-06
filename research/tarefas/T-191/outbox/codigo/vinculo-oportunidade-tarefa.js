#!/usr/bin/env node
// research-meta
// id: research.ferramentas.vinculo-oportunidade-tarefa
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-06
// atualizado_em: 2026-10-06
"use strict";

// CANDIDATO (T-191, agente-4). Mora em research/tarefas/T-191/outbox/codigo/ ate que quem tem
// autoridade sobre research/ferramentas/ decida instala-lo; o caminho de destino sugerido e
// research/ferramentas/vinculo-oportunidade-tarefa.js. So usa modulos nativos do Node, entao
// copiar o arquivo e a instalacao inteira.
//
// O que ele e: o UNICO lugar onde mora a regex que le o carimbo de encaminhamento escrito numa
// oportunidade ("Encaminhada para `T-NNN`", com ou sem grifo, ou "Tarefa derivada: T-NNN").
// Antes dele, cada consumidor reimplementava a regex: research/evidencias/oportunidade-em-
// tarefa-sem-desfecho.js (congelado por decisao, RES-T-170 secao 12.2), T-167/medir-orfas-v2.js
// e T-172/medir-vinculo-b2-full-acervo.js.
//
// Dois modos:
//   - "decisao" (PADRAO): casa RE_B2 so na secao `## Decisão` (ou `## Decisao`) da oportunidade
//     e no `.log.md` companheiro. E o conserto que OP-752 exige: OP-751 cita
//     "Tarefa derivada: `T-050`" como EXEMPLO na secao `## Oportunidade`, e RE_B2 sobre o texto
//     inteiro le isso como vinculo real.
//   - "texto": RE_B2 sobre o corpo inteiro + `.log.md`. E a formula de RES-T-172 secao 2,
//     mantida para reproducao e comparacao; nao use em consumidor novo.
//
// O vinculo que este modulo le vai no sentido OPORTUNIDADE -> TAREFA (o carimbo esta na OP).
// research/ferramentas/retrospectiva.js (medirNaoAplicado) le hoje o sentido inverso, TAREFA ->
// OP (`tarefa.md` cita `OP-NNN` no corpo); ligar o consumidor a este modulo e passo separado.

const fs = require("node:fs");
const path = require("node:path");

// Mesma fonte e mesmas flags de RE_B2 em T-167/medir-orfas-v2.js e T-172/medir-vinculo-b2-
// full-acervo.js. O teste deste candidato confere source e flags contra o script de T-172.
const RE_B2 = /(?:[Ee]ncaminhad[ao]s? para|[Tt]arefas? derivadas?:?)\s*[*_`\s]{0,6}(T-\d{3,})/g;

const MODOS = new Set(["decisao", "texto"]);

// Secao `## Decisão`: da linha de titulo ate a proxima linha que comeca com "## " (titulo de
// mesmo nivel) ou o fim. Titulo comparado em NFC e sem caixa, aceitando "Decisão" e "Decisao".
// Mais de uma secao com esse titulo: todas entram, concatenadas.
function secaoDecisao(texto) {
  const linhas = String(texto || "").replace(/\r\n?/g, "\n").split("\n");
  const partes = [];
  let dentro = false;
  for (const linha of linhas) {
    const titulo = /^##\s+(.*?)\s*$/.exec(linha);
    if (titulo && !linha.startsWith("###")) {
      const nome = titulo[1].normalize("NFC").toLowerCase();
      dentro = nome === "decisão" || nome === "decisao";
      continue;
    }
    if (dentro) partes.push(linha);
  }
  return partes.join("\n");
}

function casar(texto) {
  const out = new Set();
  for (const m of String(texto || "").matchAll(new RegExp(RE_B2.source, RE_B2.flags))) out.add(m[1]);
  return out;
}

// op: { texto, log }. Devolve os T-NNN carimbados, ordenados.
function vinculosDaOportunidade(op, { modo = "decisao" } = {}) {
  if (!MODOS.has(modo)) throw new Error(`modo invalido: ${modo}`);
  const corpo = modo === "decisao" ? secaoDecisao(op.texto) : String(op.texto || "");
  return [...new Set([...casar(corpo), ...casar(op.log)])].sort();
}

function campo(texto, chave) {
  const m = String(texto).match(new RegExp(`^${chave}:[ \\t]*(.*)$`, "m"));
  return m ? m[1].trim() : null;
}

// Le o acervo de oportunidades da raiz dada (somente leitura).
function lerOportunidades(raiz) {
  const dir = path.join(raiz, "research", "oportunidades");
  const ops = [];
  if (!fs.existsSync(dir)) return ops;
  for (const nome of fs.readdirSync(dir)) {
    if (!/^OP-\d+-.*\.md$/.test(nome) || nome.endsWith(".log.md")) continue;
    const arquivo = path.join(dir, nome);
    const texto = fs.readFileSync(arquivo, "utf8");
    const logArquivo = arquivo.replace(/\.md$/, ".log.md");
    ops.push({
      id: campo(texto, "id"),
      estado: campo(texto, "estado"),
      arquivo: path.relative(raiz, arquivo).split(path.sep).join("/"),
      texto,
      log: fs.existsSync(logArquivo) ? fs.readFileSync(logArquivo, "utf8") : "",
    });
  }
  return ops.sort((a, b) => String(a.id).localeCompare(String(b.id)));
}

function tarefasExistentes(raiz) {
  const dir = path.join(raiz, "research", "tarefas");
  const set = new Set();
  if (!fs.existsSync(dir)) return set;
  for (const nome of fs.readdirSync(dir)) if (/^T-\d{3,}$/.test(nome)) set.add(nome);
  return set;
}

// Mapa OP -> [T-NNN] para todo o acervo, com os T-NNN sem pasta separados.
function vinculosDoAcervo(raiz, { modo = "decisao" } = {}) {
  const tarefas = tarefasExistentes(raiz);
  const vinculos = new Map();
  const inexistentes = [];
  for (const op of lerOportunidades(raiz)) {
    const ts = vinculosDaOportunidade(op, { modo });
    if (!ts.length) continue;
    vinculos.set(op.id, ts);
    for (const t of ts) if (!tarefas.has(t)) inexistentes.push({ id: op.id, tarefa: t });
  }
  return { vinculos, inexistentes };
}

function main(argv = process.argv.slice(2)) {
  const raiz = path.resolve(argv.find((a) => a.startsWith("--raiz="))?.slice(7) || process.cwd());
  const modo = argv.find((a) => a.startsWith("--modo="))?.slice(7) || "decisao";
  const { vinculos, inexistentes } = vinculosDoAcervo(raiz, { modo });
  const saida = { raiz, modo, oportunidades_com_vinculo: vinculos.size, inexistentes, vinculos: Object.fromEntries(vinculos) };
  process.stdout.write(`${JSON.stringify(saida, null, 2)}\n`);
  return inexistentes.length ? 1 : 0;
}

if (require.main === module) process.exitCode = main();
module.exports = { RE_B2, MODOS, secaoDecisao, vinculosDaOportunidade, lerOportunidades, tarefasExistentes, vinculosDoAcervo, main };
