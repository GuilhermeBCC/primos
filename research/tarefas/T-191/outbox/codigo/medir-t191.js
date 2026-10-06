#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-191.medir-t191
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-06
// atualizado_em: 2026-10-06
"use strict";

// T-191, medicao (agente-4, etapa 1), pre-registrada em outbox/resultado.md secao 0 antes de
// rodar. Somente leitura sobre o acervo vivo. Mede, no mesmo processo e com o acervo
// fotografado antes e depois:
//   (A) a formula de RES-T-172 secao 2, executando os BYTES CONGELADOS do script de T-172
//       (bundle/arquivos/..., sha256 conferido abaixo) contra a raiz viva;
//   (B) o candidato vinculo-oportunidade-tarefa.js no modo "texto" (deve igualar A par a par);
//   (C) o candidato no modo "decisao" (recorte de OP-752), e os pares que B tem e C nao tem,
//       com o trecho casado e a secao onde ele esta, para classificacao manual.
//
// Rodar: node research/tarefas/T-191/outbox/codigo/medir-t191.js [--gravar]
//   --gravar escreve outbox/tabelas/medicao-t191.json

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const Module = require("node:module");

const RAIZ = path.resolve(__dirname, "..", "..", "..", "..", "..");
const PASTA = path.resolve(__dirname, "..", "..");
const CONGELADO = path.join(PASTA, "bundle", "arquivos", "research", "tarefas", "T-172", "outbox", "codigo", "medir-vinculo-b2-full-acervo.js");
const CONGELADO_SHA256 = "d1d4c4701a16662512e6aa5027594b0660ca1737b62e37197568a57d13d1a264";
const candidato = require("./vinculo-oportunidade-tarefa.js");

const sha256 = (b) => crypto.createHash("sha256").update(b).digest("hex");

// Fotografia do acervo: nome, tamanho e mtime de cada arquivo de oportunidades e de cada pasta
// de tarefa. Igual antes e depois => as tres medicoes leram o mesmo acervo.
function fotografia() {
  const linhas = [];
  const dirOps = path.join(RAIZ, "research", "oportunidades");
  for (const n of fs.readdirSync(dirOps).sort()) {
    const st = fs.statSync(path.join(dirOps, n));
    linhas.push(`op ${n} ${st.size} ${st.mtimeMs}`);
  }
  for (const n of fs.readdirSync(path.join(RAIZ, "research", "tarefas")).sort()) if (/^T-\d{3,}$/.test(n)) linhas.push(`t ${n}`);
  return { arquivos_oportunidades: fs.readdirSync(dirOps).length, digest: sha256(linhas.join("\n")) };
}

// Executa os bytes congelados como se morassem no caminho vivo de T-172, para que o
// PROJECT_ROOT calculado por __dirname dentro deles seja a raiz viva. Nada e escrito.
function formulaCongelada() {
  const fonte = fs.readFileSync(CONGELADO);
  const digest = sha256(fonte);
  if (digest !== CONGELADO_SHA256) throw new Error(`script congelado divergiu: ${digest}`);
  const falso = path.join(RAIZ, "research", "tarefas", "T-172", "outbox", "codigo", "medir-vinculo-b2-full-acervo.js");
  const m = new Module(falso, module);
  m.filename = falso;
  m.paths = Module._nodeModulePaths(path.dirname(falso));
  m._compile(fonte.toString("utf8"), falso);
  let impresso = "";
  const original = console.log;
  console.log = (s) => { impresso += s; };
  let codigo;
  try { codigo = m.exports.main(["--verboso"]); } finally { console.log = original; }
  return { saida: JSON.parse(impresso), exit: codigo, exports: m.exports, digest };
}

const par = (id, t) => `${id} -> ${t}`;

function secaoDaLinha(texto, indice) {
  let secao = "(antes do primeiro ##)";
  const linhas = texto.replace(/\r\n?/g, "\n").split("\n");
  for (let i = 0; i <= indice && i < linhas.length; i += 1) {
    const t = /^##\s+(.*?)\s*$/.exec(linhas[i]);
    if (t) secao = t[1];
  }
  return secao;
}

function trechos(op, tarefa) {
  const out = [];
  for (const [onde, texto] of [["corpo", op.texto], ["log", op.log]]) {
    const linhas = String(texto || "").replace(/\r\n?/g, "\n").split("\n");
    linhas.forEach((linha, i) => {
      for (const m of linha.matchAll(new RegExp(candidato.RE_B2.source, "g"))) {
        if (m[1] === tarefa) out.push({ onde, linha: i + 1, secao: onde === "corpo" ? secaoDaLinha(texto, i) : "(log)", texto: linha.trim().slice(0, 300) });
      }
    });
  }
  return out;
}

function medir() {
  const antes = fotografia();
  const congelada = formulaCongelada();
  const ops = candidato.lerOportunidades(RAIZ);
  const tarefas = candidato.tarefasExistentes(RAIZ);
  const depois = fotografia();

  const paresCongelada = new Set();
  for (const l of congelada.saida.detalhe) for (const t of l.nova) paresCongelada.add(par(l.id, t));

  const paresTexto = new Set();
  const paresDecisao = new Set();
  const porId = new Map(ops.map((o) => [o.id, o]));
  for (const op of ops) {
    for (const t of candidato.vinculosDaOportunidade(op, { modo: "texto" })) paresTexto.add(par(op.id, t));
    for (const t of candidato.vinculosDaOportunidade(op, { modo: "decisao" })) paresDecisao.add(par(op.id, t));
  }
  const dif = (a, b) => [...a].filter((x) => !b.has(x)).sort();
  const opsDe = (s) => new Set([...s].map((p) => p.split(" -> ")[0]));
  const inexistentes = (s) => [...s].filter((p) => !tarefas.has(p.split(" -> ")[1])).sort();

  const perdidos = dif(paresTexto, paresDecisao).map((p) => {
    const [id, t] = p.split(" -> ");
    const op = porId.get(id);
    return { par: p, estado: op.estado, arquivo: op.arquivo, tem_secao_decisao: candidato.secaoDecisao(op.texto).length > 0, trechos: trechos(op, t) };
  });

  return {
    medido_em: new Date().toISOString(),
    medidor: "research/tarefas/T-191/outbox/codigo/medir-t191.js (agente-4, T-191, etapa 1)",
    acervo: { antes, depois, estavel: antes.digest === depois.digest, oportunidades_md_lidas: ops.length, pastas_de_tarefa: tarefas.size },
    congelada: {
      script: path.relative(RAIZ, CONGELADO).split(path.sep).join("/"),
      sha256: congelada.digest,
      exit: congelada.exit,
      total_oportunidades_no_acervo: congelada.saida.total_oportunidades_no_acervo,
      com_carimbo_reconhecido_por_alguma_regex: congelada.saida.com_carimbo_reconhecido_por_alguma_regex,
      alcance: congelada.saida.alcance,
      falsos_positivos_re_b2: congelada.saida.falsos_positivos_re_b2,
      pares_re_b2: paresCongelada.size,
      re_b2_igual_ao_candidato: congelada.exports.RE_B2.source === candidato.RE_B2.source && congelada.exports.RE_B2.flags === candidato.RE_B2.flags,
    },
    candidato_texto: {
      pares: paresTexto.size,
      oportunidades: opsDe(paresTexto).size,
      inexistentes: inexistentes(paresTexto),
      so_na_congelada: dif(paresCongelada, paresTexto),
      so_no_candidato: dif(paresTexto, paresCongelada),
    },
    candidato_decisao: {
      pares: paresDecisao.size,
      oportunidades: opsDe(paresDecisao).size,
      inexistentes: inexistentes(paresDecisao),
      controle_negativo_OP_751_T_050: paresDecisao.has("OP-751 -> T-050") ? "PRESENTE (ramo 3 dispara)" : "ausente",
      controle_negativo_no_modo_texto: paresTexto.has("OP-751 -> T-050") ? "presente" : "ausente",
      controles_positivos: Object.fromEntries(["OP-003 -> T-012", "OP-105 -> T-052"].map((p) => [p, { texto: paresTexto.has(p), decisao: paresDecisao.has(p) }])),
      so_na_decisao: dif(paresDecisao, paresTexto),
    },
    perdidos_pelo_recorte: perdidos,
  };
}

function main(argv = process.argv.slice(2)) {
  const r = medir();
  const json = `${JSON.stringify(r, null, 2)}\n`;
  if (argv.includes("--gravar")) {
    const destino = path.join(PASTA, "outbox", "tabelas", "medicao-t191.json");
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    fs.writeFileSync(destino, json, "utf8");
  }
  process.stdout.write(json);
  return r.acervo.estavel ? 0 : 3;
}

if (require.main === module) process.exitCode = main();
module.exports = { medir, formulaCongelada, fotografia, main };
