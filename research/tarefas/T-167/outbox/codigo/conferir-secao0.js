#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-167.conferir-secao0
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-07
// atualizado_em: 2026-09-07
"use strict";

// T-167, rodada 2 (conserto de `RC-T-167-r3`). A secao 0 do resultado afirma reproduzir a
// copia congelada do pre-registro. Na rodada 1 essa afirmacao era falsa — a reproducao era
// abreviada. O conserto foi restaurar a integra; esta e a CONFERENCIA por comando, para que a
// afirmacao de identidade deixe de depender de leitura humana.
//
// O que ele compara: a secao 0 de `outbox/resultado.md`, retirado o bloco de citacao
// acrescentado (as linhas que comecam com `> `), contra as linhas 15 a 75 de
// `outbox/tabelas/pre-registro-congelado.txt` — a copia cujo `sha256` bate com o pino do
// evento `000004`.
//
// Rodar: `node research/tarefas/T-167/outbox/codigo/conferir-secao0.js`
// Sai 0 se for verbatim, 1 se divergir. Somente-leitura.

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const T167 = path.resolve(__dirname, "..", "..");
const PINO_DO_EVENTO_4 = "1a78ad0f1bf30a28c7b54f6b1ddfe035053d4a7f7d9aa17b3732f50fdc789e58";

function main() {
  const arquivoRes = path.join(T167, "outbox", "resultado.md");
  const arquivoFrz = path.join(T167, "outbox", "tabelas", "pre-registro-congelado.txt");
  const brutoFrz = fs.readFileSync(arquivoFrz);
  const digest = crypto.createHash("sha256").update(brutoFrz).digest("hex");

  const res = fs.readFileSync(arquivoRes, "utf8").split(/\r?\n/);
  const frz = brutoFrz.toString("utf8").split(/\r?\n/);
  const i0 = res.indexOf("## 0. Pre-registro, congelado antes de medir");
  const i1 = res.indexOf("## 1. Instrumentos e ambiente");
  if (i0 < 0 || i1 < 0) throw new Error("nao achei as ancoras da secao 0 no resultado");

  const secao = res.slice(i0, i1 - 1);
  const semNota = secao.filter((l) => !l.startsWith("> "));
  const compacta = [];
  for (let i = 0; i < semNota.length; i += 1) {
    if (semNota[i] === "" && semNota[i + 1] === "") continue; // a linha em branco que isolava a nota
    compacta.push(semNota[i]);
  }
  const alvo = frz.slice(14, 75);

  const divergencias = [];
  if (compacta.length !== alvo.length) {
    divergencias.push({ tipo: "numero de linhas", reproducao: compacta.length, congelada: alvo.length });
  }
  for (let i = 0; i < Math.max(compacta.length, alvo.length); i += 1) {
    if (compacta[i] !== alvo[i]) divergencias.push({ linha_relativa: i + 1, reproducao: compacta[i], congelada: alvo[i] });
  }

  const saida = {
    conferido_em: new Date().toISOString(),
    conferidor: "research/tarefas/T-167/outbox/codigo/conferir-secao0.js (agente-2, T-167, rodada 2)",
    copia_congelada: {
      arquivo: "research/tarefas/T-167/outbox/tabelas/pre-registro-congelado.txt",
      bytes: brutoFrz.length,
      sha256: digest,
      pino_do_evento_000004: PINO_DO_EVENTO_4,
      selo_confere: digest === PINO_DO_EVENTO_4,
      linhas_totais: frz.length,
      recorte_comparado: "linhas 15 a 75 (a secao 0 inteira)",
    },
    reproducao_no_resultado: {
      primeira_linha: i0 + 1,
      ultima_linha: i1 - 1,
      linhas_totais: secao.length,
      linhas_de_nota_acrescentada: secao.filter((l) => l.startsWith("> ")).length,
      linhas_comparadas: compacta.length,
    },
    verbatim: divergencias.length === 0,
    divergencias,
  };
  console.log(JSON.stringify(saida, null, 2));
  return saida.verbatim && saida.copia_congelada.selo_confere ? 0 : 1;
}

if (require.main === module) process.exitCode = main();
module.exports = { main };
