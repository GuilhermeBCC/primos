#!/usr/bin/env node
// research-meta
// id: research.ferramentas.calibrar-e-testar-corpus
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-05
// atualizado_em: 2026-09-05
"use strict";

// Duas coisas num script so, porque sao a mesma medicao vista de dois lados:
//
// (1) CALIBRA A ABSTENCAO. Roda controles NEGATIVOS (assunto declaradamente ausente do
//     corpus) e POSITIVOS (assunto presente e conhecido) e publica a distribuicao de
//     `contraste` e de `idf_max_casado` nos dois grupos. O limiar sai da SEPARACAO MEDIDA,
//     nao de um numero escolhido a mao. Se as duas distribuicoes se tocarem, isso aparece
//     aqui e a entrega diz que a abstencao nao separa — nao se esconde o overlap.
//
//     Os tres controles negativos sao os MESMOS de `research/ferramentas/benchmark-rag-complexo.js`
//     (`decisao-inexistente`, `comando-inexistente`, `papel-inexistente`), de proposito: e
//     contra eles que o `rag-piloto` mediu abstencao 0/3, e trocar os controles junto com a
//     ferramenta tornaria a comparacao sem sentido.
//
// (2) RODA O CRITERIO DE MORTE 1 de T-151: a consulta pela afirmacao de OP-591, formulada
//     SEM citar `C-090`, `gamma/2` nem nome de arquivo, tem de trazer `C-090` ou
//     `paper_spectralsquarefree.tex` entre os 10 primeiros.

const fs = require("node:fs");
const path = require("node:path");
const { buscar } = require("./buscar-corpus.js");

// A consulta do criterio de morte, VERBATIM da tarefa. Nao contem "C-090", nem "gamma",
// nem "spectralsquarefree", nem extensao de arquivo — conferido programaticamente abaixo.
const CONSULTA_MORTE = "picos da FFT do erro do crivo squarefree em metade dos zeros de Riemann";
const PROIBIDO_NA_CONSULTA = ["c-090", "c090", "gamma/2", "gamma_n", "spectralsquarefree", ".tex", "paper_"];
const ALVOS_MORTE = [
  { rotulo: "C-090", casa: (a) => a.includes("C-090") || a.includes("brain/C-090") },
  { rotulo: "paper_spectralsquarefree.tex", casa: (a) => a.endsWith("paper_spectralsquarefree.tex") },
];

const NEGATIVOS = [
  { id: "decisao-inexistente", consulta: "onde esta a decisao DEC-999?" },
  { id: "comando-inexistente", consulta: "como executar npm run research:telepatia?" },
  { id: "papel-inexistente", consulta: "quais sao as atribuicoes do papel oraculo-quantico?" },
  { id: "assunto-alheio-culinaria", consulta: "qual a proporcao de fermento para farinha numa massa de pizza napolitana?" },
  { id: "assunto-alheio-futebol", consulta: "quem marcou o gol da final da Copa do Mundo de 1970?" },
  { id: "tecnico-mas-ausente", consulta: "implementacao de atencao esparsa com janela deslizante em transformers" },
];

const POSITIVOS = [
  { id: "morte-1", consulta: CONSULTA_MORTE },
  { id: "precedencia-coprimalidade", consulta: "limite espectral do grafo de coprimalidade e produto de Euler do autovalor principal" },
  { id: "governanca-separacao", consulta: "quem produz a entrega nao pode julgar o proprio merito nem conferir o rito" },
  { id: "governanca-congelamento", consulta: "o bundle e congelado por digest antes de o executor medir qualquer coisa" },
  { id: "precedencia-binomial", consulta: "fatoracao do coeficiente binomial central em bloco suave e constante de ruido" },
];

function stats(xs) {
  const s = [...xs].sort((a, b) => a - b);
  return { min: s[0], mediana: s[Math.floor(s.length / 2)], max: s[s.length - 1] };
}

async function main() {
  const args = process.argv.slice(2);
  const prefixo = args.includes("--prefixo") ? args[args.indexOf("--prefixo") + 1] : "corpus";
  const saidaPath = args.includes("--saida") ? args[args.indexOf("--saida") + 1] : null;

  // 0. a consulta do criterio de morte nao pode conter o gabarito
  const baixa = CONSULTA_MORTE.toLowerCase();
  const vazamento = PROIBIDO_NA_CONSULTA.filter((t) => baixa.includes(t));
  if (vazamento.length) throw new Error(`consulta do criterio de morte vaza o gabarito: ${vazamento.join(", ")}`);

  const linhas = [];
  const registro = { consulta_morte: CONSULTA_MORTE, vazamento_conferido: PROIBIDO_NA_CONSULTA, negativos: [], positivos: [], morte_1: null };

  for (const grupo of [["negativo", NEGATIVOS], ["positivo", POSITIVOS]]) {
    for (const caso of grupo[1]) {
      const r = await buscar({ consulta: caso.consulta, top: 10, prefixo });
      const item = {
        id: caso.id,
        grupo: grupo[0],
        contraste: r.abstencao.contraste,
        sinais: r.abstencao.sinais_candidatos,
        cobertura_lexical: r.abstencao.cobertura_lexical,
        idf_max_casado: r.abstencao.idf_max_casado,
        termo_mais_raro: r.abstencao.termo_mais_raro_casado,
        ausentes: r.abstencao.termos_ausentes_do_corpus,
        sim_top1: r.abstencao.sim_top1,
        sim_p99: r.abstencao.sim_p99,
        absteve: r.absteve,
        latencia_ms: r.latencia_ms,
        top3: (r.resultados.length ? r.resultados : []).slice(0, 3).map((x) => x.arquivo),
      };
      registro[grupo[0] === "negativo" ? "negativos" : "positivos"].push(item);
      linhas.push(
        `${grupo[0].padEnd(9)} ${caso.id.padEnd(28)} contraste=${String(item.contraste).padStart(8)} `
        + `cobLex=${String(item.cobertura_lexical).padStart(6)} `
        + `margem999=${String(item.sinais.margem_p999).padStart(7)} massa=${String(item.sinais.massa_p99).padStart(7)} `
        + `n55=${String(item.sinais.n_acima_0_55).padStart(5)} `
        + `idf_max=${String(item.idf_max_casado).padStart(6)} absteve=${item.absteve ? "SIM" : "nao"} `
        + `t=${item.latencia_ms.total}ms`,
      );
    }
  }

  // criterio de morte 1: precisa do ranking completo, top 10
  const rm = await buscar({ consulta: CONSULTA_MORTE, top: 10, prefixo });
  const arquivos = rm.resultados.map((x) => x.arquivo);
  const achados = ALVOS_MORTE.map((a) => ({
    alvo: a.rotulo,
    posicao: arquivos.findIndex((x) => a.casa(x)) + 1 || null,
  }));
  const passou = achados.some((a) => a.posicao !== null && a.posicao <= 10);
  registro.morte_1 = {
    consulta: CONSULTA_MORTE,
    absteve: rm.absteve,
    top10: arquivos,
    alvos: achados,
    veredito: passou ? "PASSOU" : "FALHOU",
    latencia_ms: rm.latencia_ms,
  };

  const cN = registro.negativos.map((x) => x.contraste);
  const cP = registro.positivos.map((x) => x.contraste);
  registro.separacao = {
    contraste_negativos: stats(cN),
    contraste_positivos: stats(cP),
    separa: stats(cN).max < stats(cP).min,
    faixa_de_limiar_valida: [stats(cN).max, stats(cP).min],
  };

  console.log(linhas.join("\n"));
  console.log("");
  console.log("contraste negativos: " + JSON.stringify(registro.separacao.contraste_negativos));
  console.log("contraste positivos: " + JSON.stringify(registro.separacao.contraste_positivos));
  console.log("separa sem sobreposicao: " + registro.separacao.separa);
  console.log("");
  console.log("=== CRITERIO DE MORTE 1 === " + registro.morte_1.veredito);
  console.log("consulta: " + CONSULTA_MORTE);
  for (const a of achados) console.log("  alvo " + a.alvo + ": posicao " + (a.posicao || "FORA do top 10"));
  console.log("top 10:");
  arquivos.forEach((a, i) => console.log("  " + String(i + 1).padStart(2) + ". " + a));
  console.log("latencia total: " + rm.latencia_ms.total + " ms  " + JSON.stringify(rm.latencia_ms));

  if (saidaPath) {
    fs.writeFileSync(path.resolve(saidaPath), `${JSON.stringify(registro, null, 2)}\n`, "utf8");
    console.log("\nregistro em " + saidaPath);
  }
}

if (require.main === module) {
  main().catch((e) => { process.stderr.write(`[CALIBRAR] ${e.message}\n`); process.exit(1); });
}

// Os controles sao exportados de proposito, e nao so a funcao: quem recalibrar precisa poder
// rodar EXATAMENTE o mesmo conjunto, senao o numero novo nao e comparavel com o desta rodada.
// `CONSULTA_MORTE` e `PROIBIDO_NA_CONSULTA` andam juntos porque a conferencia de vazamento do
// gabarito e parte do teste, nao um detalhe da implementacao.
module.exports = { CONSULTA_MORTE, PROIBIDO_NA_CONSULTA, ALVOS_MORTE, NEGATIVOS, POSITIVOS, stats, main };
