#!/usr/bin/env node
// research-meta
// id: research.ferramentas.zeladoria
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-26
// atualizado_em: 2026-08-26
//
// A fila de ZELADORIA. Existe porque a fila de oportunidades virou caderno.
//
// Medido em 2026-08-26 sobre 458 OPs: 240 abertas, e **238 delas nunca receberam decisao do
// planejador**. A OP foi desenhada para comprar uma decisao de outro papel; estava sendo usada
// como o unico lugar onde um agente podia escrever um achado. Entao tudo virava OP — inclusive
// campo truncado em 54 caracteres e data gravada como `undefined`.
//
// A separacao e por ALVO DO CONSERTO, declarado por quem cria e nao inferido depois. A pergunta
// e uma so: **qual arquivo o conserto muda?**
//
//   research/ferramentas/*.js, lib/*.js, brain.js, server.js, test/*  -> OP (ferramenta)
//   research/linhagens/, research/evidencias/, REGISTRY, claim, veredito -> OP (ciencia)
//   research/governanca/, schemas/, taxonomia/, AGENTS.md, texto de documento -> ZELADORIA
//
// Dois alvos: vence o mais alto. Sem alvo: nao e achado, e suspeita — e suspeita nao entra em
// fila nenhuma.
//
// A REGRA QUE DEFINE ESTA FILA: ela termina toda rodada em zero. Quem a pega nao escolhe
// quantos itens leva; leva todos. Cada item sai por uma de duas portas — `resolver`, quando o
// conserto coube na rodada, ou `promover`, quando a leitura mostrou que precisa de julgamento
// de outro papel e vira OP com motivo escrito. Nao ha terceira porta, e por isso a fila nao
// acumula: ela e triagem, nao estoque.
"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { dataLocal } = require("./metadata");

const LOCK_RETRIES = 50;
const LOCK_WAIT_MS = 20;
const ESTADOS = new Set(["aberta", "resolvida", "promovida"]);

function projectRoot() {
  return path.resolve(__dirname, "..", "..");
}

function dirs() {
  const raiz = path.join(projectRoot(), "research", "zeladoria");
  return { raiz, ledger: path.join(raiz, ".ledger.jsonl"), lock: path.join(raiz, ".lock") };
}

function stripDiacritics(text) {
  return String(text).normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function slugify(text) {
  return stripDiacritics(text).toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
}

// Mesmo idioma de `oportunidades.js`: lockfile exclusivo. Ler o maior ID e somar 1 sem lock ja
// produziu dois `OP-046` distintos em escrita concorrente, e aqui ha tres agentes agendados.
function withLock(action) {
  const { lock } = dirs();
  fs.mkdirSync(path.dirname(lock), { recursive: true });
  let handle = null;
  for (let attempt = 0; attempt < LOCK_RETRIES; attempt += 1) {
    try { handle = fs.openSync(lock, "wx"); break; } catch (error) {
      if (error.code !== "EEXIST") throw error;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, LOCK_WAIT_MS);
    }
  }
  if (handle === null) throw new Error("lock de reserva ocupado; tente novamente");
  try { fs.writeSync(handle, `${process.pid}`); return action(); }
  finally { fs.closeSync(handle); fs.rmSync(lock, { force: true }); }
}

function readLedger() {
  const { ledger } = dirs();
  if (!fs.existsSync(ledger)) return [];
  return fs.readFileSync(ledger, "utf8").split(/\r?\n/).filter(Boolean).map((l) => JSON.parse(l));
}

function reserveId() {
  return withLock(() => {
    const { ledger, raiz } = dirs();
    fs.mkdirSync(raiz, { recursive: true });
    const numero = readLedger().reduce((max, e) => Math.max(max, e.numero), 0) + 1;
    const record = { numero, id: `Z-${String(numero).padStart(3, "0")}`, reservado_em: new Date().toISOString() };
    fs.appendFileSync(ledger, `${JSON.stringify(record)}\n`, "utf8");
    return record;
  });
}

// O roteamento. Devolve `null` quando o alvo pertence a zeladoria, ou o nome da fila que
// deveria receber o item. Recusar aqui e mais barato que descobrir na triagem.
function filaDoAlvo(alvo) {
  const a = String(alvo || "").replace(/\\/g, "/").trim();
  if (!a) return "SEM_ALVO";
  if (/^research\/ferramentas\/.+\.js$|^lib\/.+\.js$|^(brain|server)\.js$|^test\//.test(a)) return "OP-ferramenta";
  if (/^research\/(linhagens|evidencias)\/|REGISTRY|^legacy\/brain\//.test(a)) return "OP-ciencia";
  return null;
}

function listar() {
  const { raiz } = dirs();
  if (!fs.existsSync(raiz)) return [];
  return fs.readdirSync(raiz)
    .filter((f) => /^Z-\d+.*\.md$/.test(f) && !f.endsWith(".log.md"))
    .map((f) => {
      const t = fs.readFileSync(path.join(raiz, f), "utf8");
      const campo = (k) => (t.match(new RegExp(`^${k}:\\s*(.+)$`, "m")) || [, ""])[1].trim();
      return { arquivo: `research/zeladoria/${f}`, id: campo("id"), estado: campo("estado"), alvo: campo("alvo"), titulo: (t.match(/^# .+ . (.+)$/m) || [, ""])[1] };
    });
}

function criar({ titulo, alvo, origem, data }) {
  if (!titulo || titulo.trim().length < 15) throw new Error("--titulo obrigatorio, minimo 15 caracteres");
  const rota = filaDoAlvo(alvo);
  if (rota === "SEM_ALVO") {
    throw new Error("--alvo obrigatorio: o caminho do arquivo que o conserto muda.\n"
      + "Sem saber qual arquivo muda, isto nao e um achado — e uma suspeita, e suspeita nao entra em fila.");
  }
  if (rota) {
    throw new Error(`alvo '${alvo}' pertence a fila de oportunidades (${rota}), nao a zeladoria.\n`
      + "Use: node research/ferramentas/oportunidades.js criar --tipo defeito ...");
  }
  const { id } = reserveId();
  const { raiz } = dirs();
  const arquivo = path.join(raiz, `${id}-${slugify(titulo)}.md`);
  const hoje = data || dataLocal();
  const doc = ["---", `id: ${id}`, "tipo_documento: operacao.fila", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", "estado: aberta", `alvo: ${alvo}`,
    `origem: ${origem || "manual"}`, `criado_em: ${hoje}`, `atualizado_em: ${hoje}`, "---", "",
    `# ${id} — ${titulo}`, "",
    "## O que esta errado", "", "<!-- uma frase, com arquivo:linha -->", "",
    "## O menor conserto", "", "<!-- o ato exato que resolve; se nao couber num ato, promova -->", ""].join("\n");
  fs.writeFileSync(arquivo, doc, "utf8");
  return { id, arquivo: path.relative(projectRoot(), arquivo).replace(/\\/g, "/") };
}

function trocarEstado(id, novo, { ator, motivo }) {
  if (!ESTADOS.has(novo)) throw new Error(`estado invalido '${novo}'`);
  if (!ator || ator === "true") throw new Error("--ator obrigatorio: quem responde pelo ato");
  if (!motivo || String(motivo).trim().length < 20) throw new Error("--motivo obrigatorio, minimo 20 caracteres");
  const alvo = listar().find((z) => z.id === id);
  if (!alvo) throw new Error(`item nao encontrado: ${id}`);
  const abs = path.join(projectRoot(), alvo.arquivo);
  let t = fs.readFileSync(abs, "utf8");
  t = t.replace(/^estado:\s*.+$/m, `estado: ${novo}`)
       .replace(/^atualizado_em:\s*.+$/m, `atualizado_em: ${dataLocal()}`);
  fs.writeFileSync(abs, t, "utf8");
  return { id, estado: novo, arquivo: alvo.arquivo, ator, motivo };
}

function projetar() {
  const itens = listar();
  const abertas = itens.filter((z) => z.estado === "aberta");
  const saida = path.join(projectRoot(), "research", "projecoes", "fila-zeladoria.md");
  fs.mkdirSync(path.dirname(saida), { recursive: true });
  const linhas = ["---", "id: research.projecao.fila-zeladoria", "tipo_documento: operacao.fila",
    "estado_documental: ativo", "autoria: Guilherme Farias Lima",
    `criado_em: ${dataLocal()}`, `atualizado_em: ${dataLocal()}`, "---", "",
    "# Fila de zeladoria", "",
    "> Projecao regeneravel por `node research/ferramentas/zeladoria.js fila`. Nao edite.", "",
    `**Abertas: ${abertas.length}.** Esta fila termina toda rodada em zero — ver`,
    "`research/governanca/papeis/zelador.md`.", "",
    "| item | alvo do conserto | titulo |", "|---|---|---|"];
  for (const z of abertas) linhas.push(`| ${z.id} | \`${z.alvo}\` | ${z.titulo} |`);
  if (!abertas.length) linhas.push("| — | — | *fila zerada* |");
  fs.writeFileSync(saida, `${linhas.join("\n")}\n`, "utf8");
  return { abertas: abertas.length, saida: "research/projecoes/fila-zeladoria.md" };
}

function parseArgs(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (!argv[i].startsWith("--")) continue;
    const k = argv[i].slice(2);
    o[k] = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[(i += 1)] : "true";
  }
  return o;
}

function main(argv) {
  const [cmd, ...rest] = argv;
  const o = parseArgs(rest);
  if (cmd === "criar") {
    const r = criar({ titulo: o.titulo !== "true" ? o.titulo : null, alvo: o.alvo !== "true" ? o.alvo : null, origem: o.origem !== "true" ? o.origem : null });
    console.log(`${r.id} -> ${r.arquivo}`);
    console.log("preencha o corpo antes de a fila ser triada; o historico companheiro e ato seguinte");
    return 0;
  }
  if (cmd === "fila") { const r = projetar(); console.log(`${r.abertas} aberta(s) | projecao: ${r.saida}`); return 0; }
  if (cmd === "listar") { for (const z of listar()) console.log(`${z.id} [${z.estado}] ${z.alvo} — ${z.titulo}`); return 0; }
  if (cmd === "resolver" || cmd === "promover") {
    const r = trocarEstado(o.id, cmd === "resolver" ? "resolvida" : "promovida", { ator: o.ator, motivo: o.motivo });
    console.log(`${r.id} -> ${r.estado} (${r.ator})`);
    if (cmd === "promover") console.log("agora crie a OP correspondente e cite este item na origem dela");
    return 0;
  }
  console.log("uso: zeladoria.js <criar|fila|listar|resolver|promover> [--titulo T] [--alvo caminho] [--id Z-NNN] [--ator A] [--motivo M]");
  return 1;
}

if (require.main === module) {
  try { process.exit(main(process.argv.slice(2))); }
  catch (error) { console.error(String(error.message)); process.exit(1); }
}

module.exports = { criar, filaDoAlvo, listar, projetar, trocarEstado };
