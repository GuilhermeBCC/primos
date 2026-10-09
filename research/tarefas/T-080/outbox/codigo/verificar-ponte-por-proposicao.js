#!/usr/bin/env node
// research-meta
// id: T-080-verificar-ponte-por-proposicao
// tipo_documento: operacao.codigo
// autoria: Guilherme Farias Lima
// tarefa_id: T-080
// gerado_por: agente-cientifico (agente-6, rodada 4)
// criado_em: 2026-10-08
// /research-meta
//
// Verificacao por PROPOSICAO, nao por grafia (OP-797, RC-T-080-r3 achado 1).
// Le um resultado.md, corta no cabecalho "## 13." (para que as secoes de rodada,
// que citam as frases antigas, nao entrem), junta as linhas (como o `tr` de OP-797,
// tirando o prefixo "> " de citacao), quebra em frases e seleciona as frases que
// falam da autoria/procedencia da ponte omega -> Omega:
//   tema   = ponte | ω → Ω | grandeza `Ω` | passagem de/para Ω
//   agente = Erd | Xylouris | T-059 | projeto
// Para cada frase selecionada, informa se ela traz marcador de profundidade de
// leitura (LIDO | paginas lidas | nao lid | nao foi lid | nao (foi) medid) na MESMA frase.
// Saida: uma linha por frase (MARCADA / SEM_MARCADOR) e o total SEM_MARCADOR.
// Exit 0 sempre que leu; o veredito e o numero impresso, nao o exit.
// A ferramenta SELECIONA; quem decide se uma frase nega autoria e a leitura.
// Uso: node verificar-ponte-por-proposicao.js <resultado.md>
"use strict";
const fs = require("fs");

const TEMA = /(ponte|ω → Ω|grandeza `Ω`|passagem de `ω` para `Ω`|passagem `ω → Ω`)/;
const AGENTE = /(Erd|Xylouris|T-059|projeto)/;
const MARCADOR = /(LIDO|páginas lidas|não lid|não foi lid|não (foi )?medid)/;
const PROTEGIDO = "․";

function verificarPonte(conteudo) {
  const linhas = conteudo.split(/\r?\n/);
  const corte = linhas.findIndex((l) => /^## 13\./.test(l));
  const recorte = (corte >= 0 ? linhas.slice(0, corte) : linhas).map((l) => l.replace(/^>\s?/, ""));
  let texto = recorte.join(" ");
  // protege abreviaturas e numeros com ponto para nao quebrar frase ali
  texto = texto.replace(/\b(pp?|l|cf|Math|Acad|Sci|Hungar|Arch|arXiv|Satz|n)\.(?=\s)/g, "$1" + PROTEGIDO);
  texto = texto.replace(/(\d)\.(\d)/g, "$1" + PROTEGIDO + "$2");
  const frases = texto.split(/(?<=[.!?])\s+/);
  const selecionadas = [];
  for (const f of frases) {
    if (!(TEMA.test(f) && AGENTE.test(f))) continue;
    selecionadas.push({ marcada: MARCADOR.test(f), frase: f.replace(/\s+/g, " ").trim().split(PROTEGIDO).join(".") });
  }
  return { selecionadas, semMarcador: selecionadas.filter((s) => !s.marcada).length, corteEmLinha: corte + 1 };
}

function main(argv) {
  const arq = argv[0];
  if (!arq) { console.error("uso: node verificar-ponte-por-proposicao.js <resultado.md>"); return 2; }
  const r = verificarPonte(fs.readFileSync(arq, "utf8"));
  for (const s of r.selecionadas) {
    const curto = s.frase.length > 240 ? s.frase.slice(0, 240) + "…" : s.frase;
    console.log(`${s.marcada ? "MARCADA     " : "SEM_MARCADOR"} | ${curto}`);
  }
  console.log(`frases_selecionadas=${r.selecionadas.length} sem_marcador=${r.semMarcador} corte_em_linha=${r.corteEmLinha}`);
  return 0;
}

module.exports = { verificarPonte, TEMA, AGENTE, MARCADOR };

if (require.main === module) process.exitCode = main(process.argv.slice(2));
