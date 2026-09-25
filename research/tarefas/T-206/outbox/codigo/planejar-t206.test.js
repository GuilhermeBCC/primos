// research-meta
// id: research.tarefas.t-206.teste-planejar-objetivo
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-25
// atualizado_em: 2026-09-25
//
// T-206 (OP-754): o objetivo gravado por `criar()` em planejar.js.
//
// Uso:  node --test research/tarefas/T-206/outbox/codigo/planejar-t206.test.js
//       PLANEJAR_ALVO=antes  -> carrega a copia congelada do bundle (deve FALHAR nos casos acima do limite)
//       PLANEJAR_ALVO=depois -> carrega a copia corrigida da outbox (padrao)
//
// A copia da outbox e compilada com o nome de arquivo de research/ferramentas/planejar.js, para
// que `require("./tarefas")` e `PROJECT_ROOT` resolvam como no lugar definitivo. Nenhum teste
// escreve na fila real: `criar()` roda sobre raiz temporaria.
"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const Module = require("node:module");
const test = require("node:test");

const TAREFA = path.resolve(__dirname, "..", "..");
const PROJECT_ROOT = path.resolve(TAREFA, "..", "..", "..");
const DESTINO = path.join(PROJECT_ROOT, "research", "ferramentas", "planejar.js");
const ALVO = process.env.PLANEJAR_ALVO || "depois";
const FONTE = ALVO === "antes"
  ? path.join(TAREFA, "bundle", "arquivos", "research", "ferramentas", "planejar.js")
  : path.join(TAREFA, "outbox", "codigo", "planejar.js");

function carregar() {
  const m = new Module(DESTINO, module);
  m.filename = DESTINO;
  m.paths = Module._nodeModulePaths(path.dirname(DESTINO));
  m._compile(fs.readFileSync(FONTE, "utf8").replace(/^#!.*\n/, ""), DESTINO);
  return m.exports;
}
const planejar = carregar();
// Casos registrados so quando o arquivo e o principal (node --test o executa como principal);
// quem so importa as funcoes auxiliares nao dispara a bateria.
const registros = [];
const caso = (nome, fn) => registros.push([nome, fn]);

// A expressao antiga, verbatim da linha 371 congelada: e o "hoje" contra o qual o abaixo-do-limite se mede.
const antigo = (op) => (op.oportunidade || op.titulo).split(/\r?\n/).join(" ").slice(0, 400);

// Mesma regex de `secao()` em planejar.js (nao exportada), para ler `## Oportunidade` do caso real.
function secao(corpo, titulo) {
  const re = new RegExp(`^##\\s+${titulo}\\s*$([\\s\\S]*?)(?=^##\\s|$(?![\\s\\S]))`, "m");
  const m = corpo.match(re);
  return m ? m[1].replace(/<!--[\s\S]*?-->/g, "").trim() : null;
}

// Gerador deterministico (LCG) — sem Math.random, para que a execucao se repita.
function lcg(seed) { let s = seed >>> 0; return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 2 ** 32; }
function textoAleatorio(rand, n) {
  const alfabeto = "abcdefghijklmnopqrstuvwxyzáéíõç0123456789`*_.,:;()-";
  let t = "";
  for (let i = 0; i < n; i += 1) {
    const r = rand();
    t += r < 0.15 ? " " : r < 0.17 ? "\n" : alfabeto[Math.floor(rand() * alfabeto.length)];
  }
  return t;
}

// Propriedade do criterio de morte: o que ficou do texto termina em fronteira de palavra e ha marca.
function conferirCorte(objetivo, op) {
  const texto = (op.oportunidade || op.titulo).split(/\r?\n/).join(" ");
  const i = objetivo.lastIndexOf(" [… cortado pelo planejador: ");
  assert.notEqual(i, -1, `sem marcador de corte: ${JSON.stringify(objetivo.slice(-80))}`);
  const mantido = objetivo.slice(0, i);
  assert(texto.startsWith(mantido), "o que ficou e prefixo do texto original");
  assert.match(texto[mantido.length] || "", /\s/, `corte no meio da palavra: ...${JSON.stringify(mantido.slice(-15))} | ${JSON.stringify(texto.slice(mantido.length, mantido.length + 15))}`);
  assert.match(objetivo, new RegExp(`cortado pelo planejador: ${mantido.length} de ${texto.length} caracteres`));
  return mantido;
}

caso("abaixo do limite: 3000 textos de 0..400 caracteres (com quebras) saem identicos a expressao antiga", () => {
  const rand = lcg(206);
  let n = 0;
  for (let k = 0; k < 3000; k += 1) {
    const len = k < 401 ? k : Math.floor(rand() * 401);
    const op = { oportunidade: textoAleatorio(rand, len) || null, titulo: "titulo de reserva", caminho: "research/oportunidades/OP-000-x.md" };
    // conta depois do join, que e o que o limite mede (\r\n vira um espaco)
    if ((op.oportunidade || op.titulo).split(/\r?\n/).join(" ").length > 400) continue;
    assert.equal(planejar.objetivoDaOportunidade
      ? planejar.objetivoDaOportunidade(op)
      : antigo(op), antigo(op));
    n += 1;
  }
  assert(n >= 2900, `casos efetivos: ${n}`);
  console.log(`# abaixo-do-limite: ${n} casos identicos`);
});

caso("acima do limite: espaco posto deliberadamente em 395..405 — corte em fronteira de palavra e com marca", () => {
  let n = 0;
  for (let pos = 395; pos <= 405; pos += 1) {
    const palavra = "x".repeat(pos) + " " + "y".repeat(60);
    const op = { id: "OP-999", oportunidade: palavra, titulo: "t", caminho: "research/oportunidades/OP-999-x.md" };
    const objetivo = planejar.objetivoDaOportunidade ? planejar.objetivoDaOportunidade(op) : antigo(op);
    const mantido = conferirCorte(objetivo, op);
    // Espaco ate a posicao 400: corta ali. Depois de 400 (sem espaco antes): avanca ate ele.
    assert.equal(mantido.length, pos);
    n += 1;
  }
  console.log(`# acima-do-limite (espaco em 395..405): ${n} casos com corte em fronteira e marca`);
});

caso("acima do limite: 2000 textos aleatorios de 401..1200 caracteres — todos em fronteira e com marca, prefixo <= 400 quando ha espaco ate 400", () => {
  const rand = lcg(754);
  for (let k = 0; k < 2000; k += 1) {
    const op = { oportunidade: textoAleatorio(rand, 401 + Math.floor(rand() * 800)), titulo: "t", caminho: "research/oportunidades/OP-998-x.md" };
    const texto = op.oportunidade.split(/\r?\n/).join(" ");
    if (texto.length <= 400) continue;
    const objetivo = planejar.objetivoDaOportunidade ? planejar.objetivoDaOportunidade(op) : antigo(op);
    const mantido = conferirCorte(objetivo, op);
    if (/\s/.test(texto.slice(1, 401))) assert(mantido.length <= 400, `prefixo ${mantido.length} > 400`);
    assert(!objetivo.includes("\n"), "objetivo continua em uma linha");
  }
});

caso("sem espaco nenhum depois de 400 nem antes: nao corta (texto inteiro), nunca quebra palavra", () => {
  const op = { oportunidade: "z".repeat(700), titulo: "t" };
  const objetivo = planejar.objetivoDaOportunidade ? planejar.objetivoDaOportunidade(op) : antigo(op);
  assert.equal(objetivo, "z".repeat(700));
});

caso("caso real: OP-694 (congelada no bundle) reproduz o 'a pa' de T-179 pela expressao antiga, e a nova corta em fronteira com marca", () => {
  const arquivos = path.join(TAREFA, "bundle", "arquivos", "research");
  const opArq = fs.readdirSync(path.join(arquivos, "oportunidades")).find((f) => /^OP-694-.*(?<!\.log)\.md$/.test(f));
  const corpo = fs.readFileSync(path.join(arquivos, "oportunidades", opArq), "utf8");
  const op = { id: "OP-694", oportunidade: secao(corpo, "Oportunidade"), titulo: "OP-694", caminho: `research/oportunidades/${opArq}` };
  const t179 = fs.readFileSync(path.join(arquivos, "tarefas", "T-179", "tarefa.md"), "utf8");
  const objetivoT179 = t179.match(/^## Objetivo\r?\n\r?\n([\s\S]*?)\r?\n## Instrucoes/m)[1].trim();
  assert.equal(antigo(op).trim(), objetivoT179, "a expressao antiga reproduz byte a byte o objetivo gravado em T-179");
  assert(objetivoT179.endsWith("a pa"), "e ele termina em 'a pa'");
  const objetivo = planejar.objetivoDaOportunidade ? planejar.objetivoDaOportunidade(op) : antigo(op);
  const mantido = conferirCorte(objetivo, op);
  console.log(`# caso real OP-694: antes termina ${JSON.stringify(objetivoT179.slice(-20))}; depois mantem ${mantido.length} de ${op.oportunidade.split(/\r?\n/).join(" ").length}, termina ${JSON.stringify(objetivo.slice(mantido.length - 20, mantido.length))}`);
});

async function criarEmRaiz(oportunidade, id) {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), `research-planejar-t206-${id}-`));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const arquivoOp = path.join(raiz, `${id}-fixture.md`);
  fs.writeFileSync(arquivoOp, `---\nid: ${id}\nestado: aberta\natualizado_em: 2026-09-25\n---\n\n## Oportunidade\n\n${oportunidade}\n\n## Decisão\n`, "utf8");
  const op = { id, tipo: "defeito", estado: "aberta", titulo: `fixture ${id}`, oportunidade, morte: "se o objetivo sair cortado no meio da palavra",
    caminho: path.relative(PROJECT_ROOT, arquivoOp).split(path.sep).join("/") };
  const r = await planejar.criar(op, { root, prioridade: 3, ator: "agente-teste" });
  const md = fs.readFileSync(path.join(root, r.tarefa, "tarefa.md"), "utf8");
  const objetivo = md.match(/^## Objetivo\r?\n\r?\n([\s\S]*?)\r?\n## Instrucoes/m)[1].trim();
  return { raiz, op, objetivo, md };
}

caso("ponta a ponta: criar() grava em tarefa.md o objetivo com marca acima do limite, e identico ao antigo abaixo", async () => {
  const longo = ("palavra ".repeat(49) + "fronteiraaaa").trim() + " continuacao que o executor precisa saber que existe";
  const curto = "uma frase falseavel\ncom duas linhas";
  const a = await criarEmRaiz(longo, "OP-994");
  const b = await criarEmRaiz(curto, "OP-995");
  try {
    conferirCorte(a.objetivo, a.op);
    assert.match(a.objetivo, /texto integral em .*OP-994-fixture\.md, secao Oportunidade\]$/);
    assert.equal(b.objetivo, antigo(b.op).trim());
  } finally {
    fs.rmSync(a.raiz, { recursive: true, force: true });
    fs.rmSync(b.raiz, { recursive: true, force: true });
  }
});

module.exports = { antigo, carregar, conferirCorte, secao };

if (require.main === module) {
  for (const [nome, fn] of registros) test(nome, fn);
}
