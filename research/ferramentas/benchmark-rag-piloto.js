// research-meta
// id: research.ferramenta.benchmark-rag-piloto.v1
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-27
// atualizado_em: 2026-08-27
"use strict";

// Mede recuperacao de arquivos previamente declarados, latencia e bytes dos ponteiros.
// Nao mede compreensao do agente nem prova que os trechos recuperados bastam para uma tarefa.

const fs = require("node:fs");
const path = require("node:path");
const { performance } = require("node:perf_hooks");
const { buscar } = require("./rag-piloto.js");

const RAIZ = path.resolve(__dirname, "../..");
const SAIDA = path.join(RAIZ, ".rag", "benchmark.json");
const CASOS = [
  {
    id: "dono-ferramenta-fluxo",
    consulta: "qual papel cuida das ferramentas do proprio fluxo e nao julga merito?",
    papel: "zelador",
    esperados: ["research/governanca/papeis/zelador.md"],
  },
  {
    id: "julga-merito",
    consulta: "quem tenta refutar a entrega e decide se a evidencia sustenta a conclusao?",
    papel: "revisor-critico",
    esperados: ["research/governanca/papeis/revisor-critico.md"],
  },
  {
    id: "julga-conformidade",
    consulta: "quem verifica proveniencia hashes e conformidade antes da integracao canonica?",
    papel: "revisor-integrador",
    esperados: ["research/governanca/papeis/revisor-integrador.md"],
  },
  {
    id: "limite-bundle",
    consulta: "depois de congelar o bundle o executor pode procurar novas fontes fora dele?",
    papel: "agente-cientifico",
    esperados: ["research/governanca/papeis/agente-cientifico.md"],
  },
  {
    id: "projecao-nao-e-fonte",
    consulta: "onde esta definido que uma projecao divergente nao vence a fonte canonica?",
    papel: "arquiteto",
    esperados: ["research/MANIFESTO.md"],
  },
  {
    id: "id-exato-dec-005",
    consulta: "onde esta a decisao DEC-005?",
    papel: "arquiteto",
    esperados: ["research/governanca/DEC-005-quorum-e-um-refutador-mais-um-auditor.md"],
  },
  {
    id: "catalogo-papeis-opcional",
    consulta: "onde o planejador local ativa opcionalmente o catalogo de papeis?",
    papel: "zelador",
    esperados: ["research/ferramentas/rag-orquestrador-local.js"],
  },
];

function posicaoPrimeiroEsperado(resultados, esperados) {
  const conjunto = new Set(esperados);
  const indice = resultados.findIndex((resultado) => conjunto.has(resultado.arquivo));
  return indice < 0 ? null : indice + 1;
}

function mediana(valores) {
  const ordem = [...valores].sort((a, b) => a - b);
  return ordem[Math.floor(ordem.length / 2)];
}

async function main() {
  const resultados = [];
  for (const caso of CASOS) {
    const inicio = performance.now();
    const resposta = await buscar({ consulta: caso.consulta, papel: caso.papel, top: 6 });
    const tempo = performance.now() - inicio;
    resultados.push({
      id: caso.id,
      consulta: caso.consulta,
      papel: caso.papel,
      arquivos_esperados: caso.esperados,
      posicao_primeiro_esperado: posicaoPrimeiroEsperado(resposta.resultados, caso.esperados),
      latencia_ms: Number(tempo.toFixed(2)),
      saida_ponteiros_utf8_bytes: Buffer.byteLength(JSON.stringify(resposta), "utf8"),
      arquivos_retornados: resposta.resultados.map((resultado) => resultado.arquivo),
    });
  }
  const posicoes = resultados.map((resultado) => resultado.posicao_primeiro_esperado);
  const hit = (k) => posicoes.filter((posicao) => posicao !== null && posicao <= k).length / resultados.length;
  const relatorio = {
    gerado_em: new Date().toISOString(),
    comando: "npm run research:rag:benchmark",
    quantidade_exata: "posicao do primeiro arquivo previamente declarado entre seis ponteiros por consulta",
    casos: resultados.length,
    metricas: {
      hit_at_1: Number(hit(1).toFixed(6)),
      hit_at_3: Number(hit(3).toFixed(6)),
      hit_at_5: Number(hit(5).toFixed(6)),
      hit_at_6: Number(hit(6).toFixed(6)),
      mrr_at_6: Number((posicoes.reduce((soma, posicao) => soma + (posicao ? 1 / posicao : 0), 0) / resultados.length).toFixed(6)),
      mediana_latencia_ms: Number(mediana(resultados.map((resultado) => resultado.latencia_ms)).toFixed(2)),
      mediana_saida_utf8_bytes: mediana(resultados.map((resultado) => resultado.saida_ponteiros_utf8_bytes)),
    },
    resultados,
    limite: "casos de governanca escolhidos antes da execucao; nao medem recall de bundles cientificos nem suficiencia do contexto",
  };
  fs.mkdirSync(path.dirname(SAIDA), { recursive: true });
  fs.writeFileSync(SAIDA, `${JSON.stringify(relatorio, null, 2)}\n`, "utf8");
  console.log(JSON.stringify(relatorio, null, 2));
  console.error(`[RAG-BENCHMARK] saida regeneravel: ${path.relative(RAIZ, SAIDA)}`);
}

if (require.main === module) {
  main().catch((erro) => {
    console.error(`[RAG-BENCHMARK] ${erro.message}`);
    process.exit(1);
  });
}

module.exports = { main, posicaoPrimeiroEsperado };
