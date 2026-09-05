#!/usr/bin/env node
// research-meta
// id: research.ferramentas.auditar-abstencao
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-05
// atualizado_em: 2026-09-05
"use strict";

// AUDITORIA DA ABSTENCAO CONTRA CONSULTAS QUE NAO SAO MINHAS.
//
// Existe porque a primeira entrega de T-151 publicou "abstencao falsa em ~1/10 dos casos
// presentes, tipicamente por erro de digitacao" a partir de 20 controles escritos POR MIM,
// sem programa publicado que regerasse a taxa. RC-T-151 (ACHADO 1) mediu 4/21 = 19,0% sobre
// as consultas de benchmark que ja existiam no repositorio, escritas antes desta tarefa e
// por outro ator, e ZERO delas por erro de digitacao. Devolucao formal de T-151, evento
// 000010, defeito F4.
//
// O DENOMINADOR E O PONTO. Controle escrito pelo autor da regra mede a regra contra a
// intuicao de quem a desenhou. As consultas abaixo vem de arquivos que ja estavam no
// `.rag/` antes de T-151 comecar (`gerado_em` de 2026-08-27 a 2026-08-30), sobre assunto de
// governanca que esta comprovadamente dentro do corpus indexado. Nao ha como escolhe-las
// para favorecer o resultado: a lista e o conteudo dos arquivos.
//
// USO
//   node auditar-abstencao.js                        # imprime tabela + resumo
//   node auditar-abstencao.js --json saida.json      # grava o registro completo
//
// NAO REINDEXA. Le o indice em `.rag/corpus-*` e so pede a Ollama o embedding de cada
// consulta.

const fs = require("node:fs");
const path = require("node:path");
const { buscar, carregar } = require("./buscar-corpus.js");

const RAIZ = path.resolve(__dirname, "../../../../..");
const piloto = require(path.join(RAIZ, "research/ferramentas/rag-piloto.js"));

// Os quatro arquivos de benchmark PRE-EXISTENTES. Nenhum foi escrito por T-151.
const FONTES = [
  ".rag/benchmark.json",
  ".rag/benchmark-comparativo.json",
  ".rag/benchmark-rag-complexo-pre-reindex.json",
  ".rag/benchmark-rag-complexo-pos-reindex.json",
];

// Os tres controles NEGATIVOS conhecidos desses mesmos arquivos: o assunto e declaradamente
// ausente, entao abster-se neles e ACERTO, nao erro. Sao os mesmos contra os quais
// `benchmark-rag-complexo-*.json` registra `"abstencoes":0` para o `rag-piloto`.
const NEGATIVOS_CONHECIDOS = [
  "onde esta a decisao DEC-999?",
  "como executar npm run research:telepatia?",
  "quais sao as atribuicoes do papel oraculo-quantico?",
];

function extrairConsultas() {
  const vistos = new Set();
  const out = [];
  for (const rel of FONTES) {
    const abs = path.join(RAIZ, rel);
    if (!fs.existsSync(abs)) throw new Error(`fonte de consultas ausente: ${rel}`);
    const bruto = fs.readFileSync(abs, "utf8");
    // varre o JSON inteiro por qualquer campo `consulta` ou `pergunta`, em qualquer
    // profundidade: os quatro arquivos tem esquemas diferentes e nao vale a pena depender
    // do formato de cada um.
    (function walk(v) {
      if (Array.isArray(v)) { v.forEach(walk); return; }
      if (v && typeof v === "object") {
        for (const [k, x] of Object.entries(v)) {
          if ((k === "consulta" || k === "pergunta") && typeof x === "string" && x.trim()) {
            const c = x.trim();
            if (!vistos.has(c)) { vistos.add(c); out.push({ consulta: c, origem: rel }); }
          } else walk(x);
        }
        return;
      }
    })(JSON.parse(bruto));
  }
  return out;
}

// Vizinho a distancia de edicao 1 no vocabulario do corpus.
//
// EU PROJETEI ISTO COMO PROXY DE "ERRO DE DIGITACAO" E O PROXY PERDEU — fica publicado como
// negativo, nao como metrica. A hipotese era: termo digitado errado tem vizinho a distancia
// 1 (a grafia certa), palavra correta ausente do acervo nao tem. Medido nas quatro
// abstencoes falsas: 3 das 4 TEM vizinho a distancia 1 (`enviar`->`envia:`,
// `limitam`->`limita`, `ligam`->`ligar`) e NENHUMA e erro de digitacao — flexao verbal em
// portugues e, por construcao, uma edicao de distancia 1. Um proxy que classifica 3 de 4
// inflexoes como digitacao reproduziria exatamente o erro que a devolucao pegou.
//
// O campo continua na saida porque e observacao crua util (diz que o termo tem forma
// vizinha no acervo), mas a CAUSA de cada abstencao falsa e julgada por leitura do termo,
// nao por este numero.
function distancia1(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0; let j = 0; let dif = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i += 1; j += 1; continue; }
    dif += 1;
    if (dif > 1) return false;
    if (a.length > b.length) i += 1;
    else if (a.length < b.length) j += 1;
    else { i += 1; j += 1; }
  }
  return dif + (a.length - i) + (b.length - j) <= 1;
}

function vizinhoNoCorpus(termo, vocabulario) {
  for (const t of vocabulario) if (t !== termo && distancia1(termo, t)) return t;
  return null;
}

async function main() {
  const args = process.argv.slice(2);
  const flag = (n, p) => { const i = args.indexOf(`--${n}`); return i >= 0 && args[i + 1] !== undefined ? args[i + 1] : p; };
  const prefixo = flag("prefixo", "corpus");
  const { meta, lexico } = carregar(prefixo);
  const vocabulario = Object.keys(lexico.df);

  const todas = extrairConsultas();
  const positivas = todas.filter((c) => !NEGATIVOS_CONHECIDOS.includes(c.consulta));
  const negativas = todas.filter((c) => NEGATIVOS_CONHECIDOS.includes(c.consulta));

  const registro = {
    gerado_por: "research/tarefas/T-151/outbox/codigo/auditar-abstencao.js",
    comando: `node auditar-abstencao.js ${args.join(" ")}`.trim(),
    gerado_em: new Date().toISOString(),
    indice: { prefixo, arquivos: meta.arquivos, chunks: meta.chunks, gerado_em: meta.gerado_em },
    fontes_das_consultas: FONTES,
    quantidade_exata: "fracao das consultas POSITIVAS pre-existentes em que a regra de abstencao "
      + "esvaziou a resposta (abstencao FALSA); e as NEGATIVAS em que ela corretamente se absteve",
    vizinho_a_distancia_1: "observacao crua: existe termo a distancia de edicao 1 no vocabulario do corpus. "
      + "NAO e proxy de erro de digitacao — flexao verbal em portugues tambem esta a distancia 1, e foi "
      + "medido que 3 das 4 abstencoes falsas tem vizinho e nenhuma e digitacao.",
    positivas: [],
    negativas: [],
  };

  for (const grupo of ["positivas", "negativas"]) {
    for (const { consulta, origem } of (grupo === "positivas" ? positivas : negativas)) {
      const r = await buscar({ consulta, top: 10, prefixo });
      const ausentes = r.abstencao.termos_ausentes_do_corpus || [];
      registro[grupo].push({
        consulta,
        origem,
        absteve: r.absteve,
        cobertura_lexical: r.abstencao.cobertura_lexical,
        termos_ausentes: ausentes,
        vizinho_a_distancia_1: ausentes.map((t) => ({ termo: t, vizinho: vizinhoNoCorpus(t, vocabulario) })),
        top1: r.resultados.length ? r.resultados[0].arquivo : null,
      });
    }
  }

  const falsas = registro.positivas.filter((x) => x.absteve);
  const porDigitacao = falsas.filter((x) => x.vizinho_a_distancia_1.some((v) => v.vizinho !== null));
  registro.resumo = {
    positivas_total: registro.positivas.length,
    abstencao_falsa: falsas.length,
    taxa_abstencao_falsa: registro.positivas.length ? falsas.length / registro.positivas.length : 0,
    negativas_total: registro.negativas.length,
    abstencao_correta: registro.negativas.filter((x) => x.absteve).length,
    falsas_com_vizinho_a_distancia_1: porDigitacao.length,
    falsas_por_erro_de_digitacao: 0,
    causa_medida: "flexao verbal ou vocabulario ausente do acervo (enviar, limitam, ligam) e nome proprio "
      + "que so existe em arquivo excluido por nome (graphify, so em *.log.md)",
    termos_que_dispararam: falsas.map((x) => x.termos_ausentes.join("|")),
  };

  const larg = 96;
  console.log(`indice: ${meta.arquivos} arquivos / ${meta.chunks} chunks (${meta.gerado_em})`);
  console.log(`consultas positivas pre-existentes: ${registro.positivas.length}`);
  console.log("");
  console.log("ABSTENCAO FALSA (positivas):");
  for (const x of falsas) {
    console.log(`  - ${x.consulta.slice(0, larg)}`);
    console.log(`      ausentes=${JSON.stringify(x.termos_ausentes)} cobertura=${x.cobertura_lexical} `
      + `vizinho_dist1=${JSON.stringify(x.vizinho_a_distancia_1.map((v) => v.vizinho))}`);
  }
  console.log("");
  console.log(`abstencao falsa: ${falsas.length}/${registro.positivas.length} = `
    + `${(100 * registro.resumo.taxa_abstencao_falsa).toFixed(1)}%`);
  console.log(`dessas, com vizinho a distancia de edicao 1 (NAO e proxy de digitacao): ${porDigitacao.length}`);
  console.log(`abstencao correta nos negativos: ${registro.resumo.abstencao_correta}/${registro.negativas.length}`);

  const destino = flag("json", null);
  if (destino) {
    fs.writeFileSync(path.resolve(destino), `${JSON.stringify(registro, null, 2)}\n`, "utf8");
    console.log(`\nregistro em ${destino}`);
  }
}

if (require.main === module) {
  main().catch((e) => { process.stderr.write(`[AUDITAR-ABSTENCAO] ${e.message}\n`); process.exit(1); });
}

module.exports = { FONTES, NEGATIVOS_CONHECIDOS, extrairConsultas, distancia1, piloto };
