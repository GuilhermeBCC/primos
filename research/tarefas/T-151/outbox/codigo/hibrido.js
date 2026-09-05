#!/usr/bin/env node
// research-meta
// id: research.ferramentas.busca-hibrida
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-05
// atualizado_em: 2026-09-05
"use strict";

// O ENCAIXE ENTRE T-150 E T-151, e ele nao e enfeite de arquitetura: e o metodo que os
// benchmarks ja elegeram.
//
// `.rag/benchmark-contexto-ponta-a-ponta.md` compara nove metodos sobre 6 tarefas e 13
// fatos-oraculo. Resultado (ANEXO B2 do bundle de T-151):
//
//     metodo            tarefas respondiveis   fatos-oraculo   bytes medianos
//     grep guiado       6/6                    13/13           798
//     RAG local         1/6                     4/13 (30,8%)  8.845
//     RAG + grep local  6/6                    13/13          3.877
//
// O RAG e melhor em LOCALIZAR (que arquivo?) e pior em EXTRAIR (qual o fato?). Entao o
// desenho certo tem dois estagios, e nao dois produtos:
//
//   1. ESTAGIO SEMANTICO (`buscar-corpus.js`): responde "onde pode estar", sobre o corpus de
//      precedencia inteiro, tolerando parafrase e notacao diferente. Devolve CAMINHOS.
//      Sabe se abster quando nao ha candidato — o que o `rag-piloto` nunca fez (0/3).
//   2. ESTAGIO LITERAL (`busca-literal.js` de T-150): responde "esta escrito ali, nesta
//      linha", so nos arquivos que o estagio 1 apontou, com o atestado de zero que impede o
//      falso negativo silencioso que OP-598 mediu.
//
// `busca-literal.js` ja nasceu com o parametro `arquivos` para isto — o proprio comentario
// dela chama de "o modo usado pelo estagio semantico". Este arquivo e a ponte, e nada mais:
// nao reimplementa nenhum dos dois lados.
//
// LIMITE DECLARADO: os numeros do benchmark acima foram medidos sobre o corpus de 0,7% (a
// norma), e o proprio relatorio declara *"casos cobrem governanca e ferramentas, nao bundles
// cientificos"*. Que o hibrido continue vencendo sobre o corpus de precedencia e HIPOTESE
// HERDADA, nao medicao desta tarefa. Rodar o benchmark de ponta a ponta contra o indice novo
// e trabalho proposto, nao feito aqui.

const path = require("node:path");
const RAIZ = path.resolve(__dirname, "../../../../..");
const { buscar: buscarSemantico } = require("./buscar-corpus.js");
const { buscar: buscarLiteral } = require(path.join(RAIZ, "research/tarefas/T-150/outbox/codigo/busca-literal.js"));

async function hibrido({ consulta, termos = [], top = 10, prefixo = "corpus", ignorarCaso = true, fixo = true }) {
  const semantico = await buscarSemantico({ consulta, top, prefixo });

  // ABSTENCAO PROPAGA. Se o estagio 1 nao tem candidato, o estagio 2 nao roda: varrer o
  // repositorio inteiro com os termos seria justamente o que o hibrido existe para evitar, e
  // devolver "zero" de uma varredura que nao aconteceu e o defeito de OP-598 com outra
  // roupa. A saida diz ABSTEVE, e isso e uma resposta, nao uma falha.
  if (semantico.absteve) {
    return {
      consulta,
      estagio_1_semantico: { absteve: true, abstencao: semantico.abstencao, corpus: semantico.corpus },
      estagio_2_literal: null,
      veredito: "ABSTENCAO",
      // O texto do estagio 1 e a fonte unica do que a busca NAO cobre: duplicar a lista aqui
      // foi o defeito F3 da devolucao formal de T-151 — esta string dizia que as exclusoes
      // eram "research/tarefas e research/linhagens" e omitia os ~990 arquivos *.log.md
      // descartados por nome DENTRO dos diretorios indexados. Duas copias da mesma lista
      // divergem; uma so, nao.
      limite: `nenhum trecho do corpus indexado se destaca para esta consulta. ${semantico.limite} `
        + "Para afirmar ausencia, rode busca-literal.js com --em sobre a raiz e leia o atestado de zero.",
    };
  }

  const arquivos = [...new Set(semantico.resultados.map((r) => r.arquivo))];
  // Sem termos explicitos, usa as palavras de conteudo da propria consulta. E um padrao
  // fraco de proposito: o estagio literal e para CONFIRMAR um termo que quem pergunta ja
  // sabe escrever, e adivinhar por ele produziria zero enganoso.
  const termosEfetivos = termos.length ? termos : [];
  if (!termosEfetivos.length) {
    return {
      consulta,
      estagio_1_semantico: { absteve: false, abstencao: semantico.abstencao, corpus: semantico.corpus, arquivos },
      estagio_2_literal: null,
      veredito: "SO_LOCALIZACAO",
      limite: "sem --termo nao ha estagio literal: estes sao PONTEIROS candidatos, e o fato ainda precisa ser lido na fonte. "
        + "Passe --termo para confirmar uma cadeia exata dentro destes arquivos.",
    };
  }

  const literal = buscarLiteral({
    termos: termosEfetivos,
    arquivos,
    fixo,
    ignorarCaso,
    projectRoot: RAIZ,
  });

  return {
    consulta,
    estagio_1_semantico: { absteve: false, abstencao: semantico.abstencao, corpus: semantico.corpus, arquivos },
    estagio_2_literal: literal,
    veredito: (literal.hits && literal.hits.length) ? "CONFIRMADO_NA_FONTE" : "LOCALIZADO_SEM_CADEIA_EXATA",
    limite: "o estagio literal so varreu os arquivos que o estagio semantico apontou. Zero aqui significa "
      + "'a cadeia nao esta NESTES arquivos', nunca 'a cadeia nao existe no repositorio'.",
  };
}

async function main() {
  const argv = process.argv.slice(2);
  const termos = [];
  let consulta = "", top = 10, prefixo = "corpus";
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === "--consulta") { consulta = argv[i + 1]; i += 1; }
    else if (argv[i] === "--termo") { termos.push(argv[i + 1]); i += 1; }
    else if (argv[i] === "--top") { top = Number(argv[i + 1]); i += 1; }
    else if (argv[i] === "--prefixo") { prefixo = argv[i + 1]; i += 1; }
  }
  if (!consulta) throw new Error("uso: hibrido.js --consulta <texto> [--termo <cadeia>]... [--top N]");
  console.log(JSON.stringify(await hibrido({ consulta, termos, top, prefixo }), null, 2));
}

if (require.main === module) {
  main().catch((e) => { process.stderr.write(`[HIBRIDO] ${e.message}\n`); process.exit(1); });
}

module.exports = { hibrido };
