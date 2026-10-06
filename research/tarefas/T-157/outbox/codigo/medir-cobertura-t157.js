#!/usr/bin/env node
// research-meta
// id: research.tarefas.t-157.medir-cobertura
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-06
// atualizado_em: 2026-10-06
"use strict";

// GERADOR DA TABELA caminho x secao x condicao QUE O RAMO 3 DO CRITERIO DE MORTE DE T-157 EXIGE.
//
// Le SOMENTE dois arquivos congelados no bundle de T-157:
//   arquivos/research/tarefas/T-152/manifesto-montagem.md  (o manifesto real de T-152)
//   arquivos/research/tarefas/T-152/tarefa.md              (o objetivo de T-152)
// e aplica, literalmente, duas redacoes da condicao de congelamento aos quatro caminhos que
// T-152 escreveu:
//   v1  (entrega de 2026-09-15): caminho em `## Arquivos` com sha256; nao vale em Exclusoes
//       nem em Referencias nao resolvidas.
//   v2  (esta reentrega, resultado.md secao 2): o caminho esta na LISTA FECHADA de escrita
//       ampliada declarada em `## Instrucoes` E
//         (a) existe na montagem: linha em `## Arquivos` com sha256, OU linha em
//             `## Referencias nao resolvidas` com bytes transcritos no proprio manifesto sob
//             sha256 declarado, e a transcricao reconstruida confere com esse sha256; OU
//         (b) nao existe na montagem: ausente de `## Arquivos`, `## Exclusoes` e
//             `## Referencias nao resolvidas` (nao ha bytes a congelar).
//       A existencia na montagem NAO e medida aqui: o bundle nao tem o disco de 2026-09-05.
//       O script toma o modo pela secao em que o caminho aparece e o declara na coluna `modo`.
// Tambem mede a condicao 1 (caminho nomeado, literal, na secao `## Objetivo` de T-152).
//
// Uso: node medir-cobertura-t157.js <dir-do-bundle>   (saida TSV em stdout)
// Sem rede, sem escrita: so leitura e stdout.

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

// CONTROLES (impressos com prefixo "controle:"): um positivo para o modo (a)-Arquivos, que o
// instrumento tem de reconhecer; e tres negativos para o ramo 4 do criterio de morte, que a v2
// tem de REPROVAR: AGENTS.md (referencia nao resolvida sem anexo, fora da lista fechada), o .tex
// (referencia nao resolvida cujo sha256 esta pinado em OUTRO bundle, nao neste manifesto) e
// research/testes/nucleo.test.js (citado so como assunto, dentro de uma exclusao em bloco).
const CONTROLES = [
  "research/revisoes/RC-T-150-busca-literal-js-devolve-zero-com-controle-positivo-aprovado.md",
  "AGENTS.md",
  "artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_spectralsquarefree.tex",
  "research/testes/nucleo.test.js",
];

const CAMINHOS = [
  "research/ferramentas/busca-literal.js",
  "research/testes/busca-literal.test.js",
  "test/run.js",
  "package.json",
];

function secoes(texto) {
  // mesmo corte que montar-contexto.js usa (body.split(/^## /m)), descrito no proprio manifesto
  const out = {};
  for (const bloco of texto.split(/^## /m).slice(1)) {
    const nl = bloco.indexOf("\n");
    out[bloco.slice(0, nl).trim()] = bloco.slice(nl + 1);
  }
  return out;
}

function ocorrencias(texto, termo) {
  let n = 0, i = 0;
  while ((i = texto.indexOf(termo, i)) !== -1) { n++; i += termo.length; }
  return n;
}

// linhas de tabela cuja PRIMEIRA ou SEGUNDA celula e exatamente o caminho (com ou sem crases)
function linhasDeTabela(secao, caminho) {
  return secao.split("\n").filter((l) => {
    if (!l.startsWith("|")) return false;
    const cel = l.split("|").map((c) => c.trim().replace(/^`|`$/g, ""));
    return cel[1] === caminho || cel[2] === caminho;
  });
}

// lista fechada: paragrafo (bloco separado por linha vazia) de Instrucoes que contem
// "autorizad" E "somente" (sem caixa) e o caminho literal
function listaFechada(instrucoes, caminho) {
  const blocos = instrucoes.split(/\n\s*\n/);
  const idx = blocos.findIndex((b) => /autorizad/i.test(b) && /somente/i.test(b) && b.includes(caminho));
  return idx;
}

// anexo transcrito: heading "#### ANEXO X — `caminho`", declaracao "sha256 (...) = `hex`",
// e linhas com prefixo "> " ate o proximo heading "####" ou "### "
function anexo(instrucoes, caminho) {
  const linhas = instrucoes.split("\n");
  const ini = linhas.findIndex((l) => /^#### ANEXO /.test(l) && l.includes("`" + caminho + "`"));
  if (ini === -1) return null;
  let fim = linhas.length;
  for (let j = ini + 1; j < linhas.length; j++) if (/^#{3,4} /.test(linhas[j])) { fim = j; break; }
  const corpo = linhas.slice(ini + 1, fim);
  const decl = corpo.map((l) => l.match(/sha256[^=]*=\s*`([0-9a-f]{64})`/)).find(Boolean);
  const trans = corpo.filter((l) => l === ">" || l.startsWith("> ")).map((l) => (l === ">" ? "" : l.slice(2)));
  return { heading: linhas[ini].trim(), declarado: decl ? decl[1] : null, linhas: trans.length, trans };
}

function confere(a) {
  if (!a || !a.declarado) return { ok: false, achado: null };
  // a transcricao pode (ou nao) terminar com newline final; testa as duas e diz qual bateu
  const base = a.trans.join("\n");
  for (const [nome, txt] of [["sem-nl-final", base], ["com-nl-final", base + "\n"]]) {
    const h = crypto.createHash("sha256").update(txt, "utf8").digest("hex");
    if (h === a.declarado) return { ok: true, achado: h, variante: nome };
  }
  const h = crypto.createHash("sha256").update(base + "\n", "utf8").digest("hex");
  return { ok: false, achado: h, variante: "nenhuma" };
}

function main() {
  const bundle = process.argv[2];
  if (!bundle) { process.stderr.write("uso: medir-cobertura-t157.js <dir-do-bundle>\n"); process.exit(2); }
  const base = path.join(bundle, "arquivos", "research", "tarefas", "T-152");
  const man = fs.readFileSync(path.join(base, "manifesto-montagem.md"), "utf8").replace(/\r\n/g, "\n");
  const tar = fs.readFileSync(path.join(base, "tarefa.md"), "utf8").replace(/\r\n/g, "\n");
  const S = secoes(man);
  const objetivo = secoes(tar)["Objetivo"] || "";
  const need = ["Instrucoes", "Arquivos", "Exclusoes", "Referencias nao resolvidas"];
  for (const n of need) if (!(n in S)) { process.stderr.write(`secao ausente: ${n}\n`); process.exit(1); }
  process.stdout.write(`# secoes do manifesto de T-152: ${Object.keys(S).join(" | ")}\n`);
  process.stdout.write(`# sha256 do manifesto lido (LF): ${crypto.createHash("sha256").update(man, "utf8").digest("hex")}\n`);
  const cab = [
    "caminho", "obj_ocorr", "c1_objetivo",
    "instr_ocorr", "lista_fechada_bloco", "arquivos_linhas", "arquivos_sha256", "exclusoes_ocorr",
    "refs_linhas", "anexo", "anexo_sha_declarado", "anexo_linhas", "anexo_confere",
    "c2_v1", "modo_v2", "c2_v2",
  ];
  process.stdout.write(cab.join("\t") + "\n");
  for (const c of [...CAMINHOS, ...CONTROLES]) {
    const objN = ocorrencias(objetivo, c);
    const instrN = ocorrencias(S["Instrucoes"], c);
    const lf = listaFechada(S["Instrucoes"], c);
    const arqL = linhasDeTabela(S["Arquivos"], c);
    const arqSha = arqL.some((l) => /\|\s*[0-9a-f]{64}\s*\|/.test(l));
    const excN = ocorrencias(S["Exclusoes"], c);
    const refL = linhasDeTabela(S["Referencias nao resolvidas"], c);
    const ax = anexo(S["Instrucoes"], c);
    const cf = confere(ax);
    const c2v1 = arqSha && excN === 0 && refL.length === 0;
    let modo, c2v2;
    if (arqL.length) { modo = "a-arquivos"; c2v2 = lf >= 0 && arqSha; }
    else if (refL.length) { modo = "a-refs+anexo"; c2v2 = lf >= 0 && cf.ok; }
    else { modo = "b-novo"; c2v2 = lf >= 0 && excN === 0; }
    const row = [
      (CONTROLES.includes(c) ? "controle:" : "") + c, objN, objN > 0 ? "SIM" : "NAO",
      instrN, lf >= 0 ? `bloco#${lf}` : "nenhum", arqL.length, arqSha ? "SIM" : "NAO", excN,
      refL.length, ax ? ax.heading.replace(/\t/g, " ") : "-", ax && ax.declarado ? ax.declarado : "-",
      ax ? ax.linhas : 0, ax ? (cf.ok ? `SIM(${cf.variante})` : `NAO(${cf.achado})`) : "-",
      c2v1 ? "SIM" : "NAO", modo, c2v2 ? "SIM" : "NAO",
    ];
    process.stdout.write(row.join("\t") + "\n");
  }
}

module.exports = { CAMINHOS, CONTROLES, secoes, ocorrencias, linhasDeTabela, listaFechada, anexo, confere };

if (require.main === module) main();
