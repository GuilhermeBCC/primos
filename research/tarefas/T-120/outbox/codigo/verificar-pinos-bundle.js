#!/usr/bin/env node
"use strict";
// T-120 — VERIFICADOR DOS 51 PINOS DO BUNDLE, e o gerador da errata de proveniencia da
// secao 0.2 de RES-T-120.
//
// POR QUE ESTE ARQUIVO EXISTE. A devolucao do evento 000028 (sub-agente-2-f) mediu que a
// secao 0 do resultado afirmava de forma chapada "Digest confere", e que isso e FALSO para
// 2 dos 51 pinos declarados em `bundle/prova-contexto.md`. Os tres ritos anteriores
// conferiram o pino da ENTRADA (cadeia_congelada.csv) e generalizaram a partir dele; ninguem
// tinha recomputado os 51. Este arquivo publica a conferencia que faltava, para que o numero
// "49 de 51" tenha gerador, comando, entrada e saida — e nao fique em prosa (papel, sec. 6:
// numero sem fonte regeneravel e nao-verificado).
//
// O QUE ELE MEDE, e sao tres coisas separadas:
//   1. para cada uma das 51 fontes, o `sha256` dos bytes que o bundle DE FATO armazena em
//      `bundle/arquivos/<path>`, contra o `sha256` DECLARADO na tabela de `prova-contexto.md`;
//   2. para cada divergencia, o `sha256` da MESMA copia reconvertida para CRLF (um `\r` antes
//      de cada `\n`), que e a hipotese de causa: o pino foi tomado sobre os bytes da arvore de
//      trabalho em CRLF e a copia foi guardada em LF. A hipotese so passa se o digest CRLF
//      reproduzir o pino declarado BIT A BIT — se nao reproduzir, o conteudo divergiu de
//      verdade e a leitura de "artefato de fim de linha" cai;
//   3. se alguma das fontes divergentes alimenta numero desta entrega: varre os `.js` da
//      propria `outbox/codigo/` procurando o caminho de cada divergente. Isto e medicao, nao
//      declaracao — "nenhum numero muda" precisa de lastro como qualquer outro numero.
//
// O QUE ELE NAO FAZ: nao reescreve pino nenhum (o pino historico se preserva; papel, sec. 9.1),
// nao toca `bundle/`, nao le o repositorio vivo fora da pasta da tarefa, nao usa rede e nao
// escreve arquivo nenhum — so `stdout`.
//
// POR QUE E ARQUIVO NOVO, e nao uma edicao dos outros dois. `medir-resolucao-horas.js`
// reproduz `outbox/tabelas/medicao.txt` byte a byte, e essa reproducao autentica o veredito;
// `controle-reconstrucao.js` reproduz `outbox/tabelas/controle-reconstrucao.txt`. Esta
// conferencia nao tem nada a ver com o objeto cientifico — e proveniencia — e entra ao lado,
// como a outbox autoriza (`codigo/*.js`).
//
// COMANDO (a partir de research/tarefas/T-120):
//   node outbox/codigo/verificar-pinos-bundle.js
//   node outbox/codigo/verificar-pinos-bundle.js | diff -u outbox/tabelas/verificacao-pinos.txt -

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

// Data da medicao, fixa de proposito: a saida tem de reproduzir byte a byte em qualquer
// rerodada. Relogio dentro do gerador quebraria o `diff` que o autentica.
const DATA_DA_MEDICAO = "2026-09-04";

const RAIZ = path.resolve(__dirname, "..", "..");
const BUNDLE = path.join(RAIZ, "bundle");
const ARQUIVOS = path.join(BUNDLE, "arquivos");
const PROVA = path.join(BUNDLE, "prova-contexto.md");
const CODIGO = path.join(RAIZ, "outbox", "codigo");

const sha256 = (buf) => crypto.createHash("sha256").update(buf).digest("hex");
// Latin-1 preserva byte a byte na ida e na volta, entao a reconversao de fim de linha nao
// depende de o arquivo ser UTF-8 valido.
const paraCRLF = (buf) => Buffer.from(buf.toString("latin1").replace(/\r?\n/g, "\r\n"), "latin1");
const conta = (buf, re) => (buf.toString("latin1").match(re) || []).length;

/* --------------------------------------------------------------------------
 * 1. As 51 linhas de `## Fontes incorporadas`, lidas da tabela, nao digitadas.
 * ------------------------------------------------------------------------ */
function lerFontesIncorporadas(caminhoProva) {
  const texto = fs.readFileSync(caminhoProva, "utf8");
  const fontes = [];
  let dentro = false;
  for (const linha of texto.split(/\r?\n/)) {
    if (linha.startsWith("## Fontes incorporadas")) { dentro = true; continue; }
    if (dentro && linha.startsWith("## ")) break;
    if (!dentro || !linha.startsWith("|")) continue;
    const c = linha.split("|").map((s) => s.trim());
    if (c.length < 7) continue;
    if (c[1] === "entidade" || /^:?-+:?$/.test(c[1])) continue;
    fontes.push({ entidade: c[1], caminho: c[2], origem: c[3], sha: c[5], bytes: Number(c[6]) });
  }
  return fontes;
}

/* --------------------------------------------------------------------------
 * 2. Conferencia de um pino contra a copia armazenada.
 * ------------------------------------------------------------------------ */
function conferir(fonte) {
  const alvo = path.join(ARQUIVOS, fonte.caminho);
  if (!fs.existsSync(alvo)) return { ...fonte, veredito: "AUSENTE" };
  const buf = fs.readFileSync(alvo);
  const digestArmazenado = sha256(buf);
  if (digestArmazenado === fonte.sha && buf.length === fonte.bytes) {
    return { ...fonte, veredito: "CONFERE", digestArmazenado, bytesArmazenados: buf.length };
  }
  const crlf = paraCRLF(buf);
  return {
    ...fonte,
    veredito: "DIVERGE",
    digestArmazenado,
    bytesArmazenados: buf.length,
    crArmazenados: conta(buf, /\r/g),
    lf: conta(buf, /\n/g),
    digestCRLF: sha256(crlf),
    bytesCRLF: crlf.length,
    crlfReproduzOPino: sha256(crlf) === fonte.sha && crlf.length === fonte.bytes,
  };
}

/* --------------------------------------------------------------------------
 * 3. A fonte divergente alimenta algum numero? Varre os .js da outbox.
 * ------------------------------------------------------------------------ */
function quemLe(caminhoFonte) {
  const base = path.basename(caminhoFonte);
  const lidos = [];
  for (const nome of fs.readdirSync(CODIGO).filter((n) => n.endsWith(".js")).sort()) {
    const src = fs.readFileSync(path.join(CODIGO, nome), "utf8");
    if (src.includes(caminhoFonte) || src.includes(base)) lidos.push(nome);
  }
  return lidos;
}

function main() {
  const out = [];
  const p = (s) => out.push(s);

  const fontes = lerFontesIncorporadas(PROVA);
  const linhas = fontes.map(conferir);
  const conferem = linhas.filter((l) => l.veredito === "CONFERE");
  const divergem = linhas.filter((l) => l.veredito !== "CONFERE");

  p("# T-120 — conferencia dos pinos de bundle/prova-contexto.md contra bundle/arquivos/");
  p("");
  p(`medicao de ${DATA_DA_MEDICAO} | gerador: outbox/codigo/verificar-pinos-bundle.js`);
  p("entrada: bundle/prova-contexto.md (tabela `## Fontes incorporadas`) e as copias congeladas");
  p("");
  p(`## 1. Placar: **${conferem.length} de ${fontes.length}** conferem, **${divergem.length}** divergem`);
  p("");
  p("O digest cobrado de cada copia e o dos BYTES ARMAZENADOS, sem normalizacao nenhuma.");
  p("");

  p("## 2. As divergencias, com os dois digests");
  p("");
  if (!divergem.length) {
    p("nenhuma.");
  } else {
    for (const d of divergem) {
      p(`### ${d.entidade} — ${d.caminho}`);
      p("");
      if (d.veredito === "AUSENTE") { p("copia AUSENTE em bundle/arquivos/."); p(""); continue; }
      p(`pino declarado em prova-contexto.md : ${d.sha}  (${d.bytes} B)`);
      p(`copia armazenada no bundle (LF)     : ${d.digestArmazenado}  (${d.bytesArmazenados} B, CR = ${d.crArmazenados})`);
      p(`a mesma copia reconvertida a CRLF   : ${d.digestCRLF}  (${d.bytesCRLF} B)`);
      p(`CRLF reproduz o pino declarado      : ${d.crlfReproduzOPino ? "SIM, bit a bit" : "NAO"}`);
      p(`delta de bytes = numero de linhas   : ${d.bytes} - ${d.bytesArmazenados} = ${d.bytes - d.bytesArmazenados} | LF na copia = ${d.lf}` +
        ` | igual: ${d.bytes - d.bytesArmazenados === d.lf ? "SIM" : "NAO"}`);
      p(`alimenta numero desta entrega?      : lido por ${quemLe(d.caminho).length ? quemLe(d.caminho).join(", ") : "NENHUM .js de outbox/codigo/"}`);
      p("");
    }
    p("Leitura: quando o digest CRLF reproduz o pino BIT A BIT e o delta de bytes iguala o");
    p("numero de linhas, a divergencia e de FIM DE LINHA e o conteudo esta integro. O pino foi");
    p("tomado sobre os bytes da arvore de trabalho (CRLF); a copia guardada esta em LF, que e a");
    p("forma que um checkout limpo entrega sob `* text=auto eol=lf`. O par LF/CRLF acima e a");
    p("errata: o LF e o reproduzivel por checkout, o CRLF e o que o pino historico registrou.");
    p("");
  }

  p("## 3. As 51 linhas, uma a uma");
  p("");
  p("| # | entidade | veredito | bytes declarados | bytes armazenados |");
  p("|--:|---|---|--:|--:|");
  linhas.forEach((l, i) => {
    p(`| ${i + 1} | ${l.entidade} | ${l.veredito} | ${l.bytes} | ${l.bytesArmazenados === undefined ? "-" : l.bytesArmazenados} |`);
  });
  p("");

  p("## 4. Controle negativo do proprio verificador");
  p("");
  // Se a receita de CRLF fosse aplicada a uma copia que JA confere, ela teria de QUEBRAR o
  // pino. Um verificador que aceita as duas formas nao mede nada.
  const amostra = conferem.filter((l) => l.bytes > 0).slice(0, 3);
  for (const a of amostra) {
    const buf = fs.readFileSync(path.join(ARQUIVOS, a.caminho));
    const dCRLF = sha256(paraCRLF(buf));
    p(`${a.entidade}: LF ${a.digestArmazenado.slice(0, 12)}… == pino (CONFERE) | CRLF ${dCRLF.slice(0, 12)}… ${dCRLF === a.sha ? "TAMBEM bate — o teste nao discrimina" : "NAO bate, como tem de ser"}`);
  }
  p("");
  p("Leitura: a reconversao a CRLF quebra o digest de quem confere. Ela so reproduz o pino");
  p("onde a divergencia E de fim de linha, entao a secao 2 nao esta aceitando qualquer coisa.");

  process.stdout.write(`${out.join("\n")}\n`);
}

module.exports = { lerFontesIncorporadas, conferir, main };

if (require.main === module) main();
