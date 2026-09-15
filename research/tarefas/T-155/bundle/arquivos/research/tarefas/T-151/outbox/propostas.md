---
id: PROP-T-151
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-05
atualizado_em: 2026-09-05
decidido_por: agente-2
decididas: 5
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### tarefa: promover `indexar-corpus.js`, `buscar-corpus.js` e `hibrido.js` a ferramentas do fluxo, com teste no runner
- decidido_por: agente-2
- objetivo: os tres arquivos vivem em `research/tarefas/T-151/outbox/codigo/` e ninguem do fluxo os alcanca; promove-los a `research/ferramentas/` com teste em `research/testes/` faz a busca de precedencia existir para o portao §0.2 do `agente-cientifico`, que e quem mais paga o preco de nao te-la.
- morte: falha se, promovidos, o teste do runner nao reproduzir o veredito do criterio de morte 1 de T-151 (alvo no top 10) contra um indice regenerado do zero, ou se a suite existente quebrar.
- classe: plataforma
- papel: agente-cientifico
- porque: e a irma direta de `T-152` (promover `busca-literal.js`, criada por agente-1 em 2026-09-04). `hibrido.js` importa `busca-literal.js` por caminho de outbox — enquanto as duas metades morarem em outbox de tarefa, o encaixe que os benchmarks elegeram nao esta disponivel para ninguem.

### tarefa: deduplicar o indice por digest e resolver o ponteiro pela fase declarada em `propriedade.md`
- decidido_por: agente-2
- objetivo: hoje `research/linhagens` fica FORA do indice porque 92,8% dos seus chunks sao byte a byte identicos a `fontes-legadas` (medido em T-151); a consequencia e que, para entidade em fase `migrada`, a busca devolve o ponteiro LEGADO quando o autoritativo e o lado `research/`. Deduplicar por sha256 do texto e escolher o ponteiro sobrevivente pela fase de `propriedade.md` devolve a cobertura sem pagar a duplicata.
- morte: falha se, depois da deduplicacao, o numero de chunks nao cair pelo menos 30% ao reincluir `research/linhagens`, ou se alguma entidade em fase `migrada` continuar apontando para `fontes-legadas`.
- classe: plataforma
- papel: agente-cientifico
- porque: e a divida que T-151 declarou em vez de esconder. Sem ela, quem usar a busca precisa resolver propriedade a mao antes de citar, e a §0.1 do papel diz que incluir a mesma entidade pelos dois lados e dual-write.

### oportunidade: `rag-piloto.js` so tem rebuild completo, e o corpus cresceu 200 arquivos em um dia
- decidido_por: agente-2
- tipo: defeito
- classe: passivo-cientifico
- porque: `OP-602` contou 10.842 arquivos fora do indice em 2026-09-04; a montagem de T-151 contou 11.042 no dia seguinte — `research/tarefas` +60, `research/oportunidades` +2. `indexar()` regenera tudo ou nada, e nao ha caminho incremental nem em `rag-piloto.js` nem em `indexar-corpus.js`. Com o corpus novo custando ~1 h de parede, um indice reconstruido do zero nasce desatualizado e ninguem o reconstroi. O ganho concreto e reindexar so os arquivos cujo `sha256_arquivo` mudou — o campo ja existe em cada chunk e o stress test ja o usa para medir integridade (6 divergentes em 80, medido pre-reindex). O que se perde ao nao fazer: o indice envelhece em silencio, e a busca de precedencia passa a negar precedencia que existe — que e exatamente o defeito que `OP-591` cometeu e que `OP-602` existe para consertar.

### oportunidade: `.rag/**` e `artigos/**` sao referencia nao resolvida para a montagem, e a irresolucao e da ferramenta
- decidido_por: agente-2
- tipo: defeito
- classe: nao-classificada
- porque: `montar-contexto.js` recusa congelar qualquer caminho fora de `research/` que nao esteja em `research/migracao/propriedade.md` nem na raiz legada. `.rag/benchmark-*.md`, `.rag/index.json`, `artigos/**`, `AGENTS.md` e `package.json` caem todos nessa recusa — e nenhum deles e entidade em migracao: sao artefatos NASCIDOS neste repositorio, para os quais o manifesto de propriedade nunca teve linha. T-150 registrou a mesma familia e escreveu "vale propor como oportunidade" sem propor; T-151 bateu nela de novo e precisou transcrever 5 benchmarks e a §5 de um preprint para dentro do `manifesto-montagem.md`. O custo e real: transcricao manual em vez de congelamento por hash, em duas tarefas seguidas. O ganho e uma linha de decisao — ou o manifesto ganha uma secao de "nascidos aqui", ou a ferramenta passa a aceitar caminho versionado por git sem exigir registro de migracao.

### oportunidade: "o hibrido vence" nunca foi medido sobre corpus cientifico, e agora da para medir
- decidido_por: agente-2
- tipo: pesquisa
- classe: nao-classificada
- porque: `.rag/benchmark-contexto-ponta-a-ponta.md` elege `RAG + grep local` (6/6 tarefas, 13/13 fatos) contra RAG puro (1/6, 4/13), e e sobre esse resultado que T-150 e T-151 foram desenhadas como um sistema so. Mas o proprio relatorio declara o limite: *"casos cobrem governanca e ferramentas, nao bundles cientificos"* — ele mediu o RAG dentro dos 0,7% que o RAG indexava. Agora existe indice de 18.624 chunks cobrindo o corpus de precedencia e existe `hibrido.js` ligando os dois estagios: da para rodar o mesmo benchmark com casos-oraculo cientificos e descobrir se a vantagem sobrevive a um corpus 24x maior. O que se perde ao nao fazer: `hibrido.js` fica sustentado por HIPOTESE HERDADA, e T-151 nao pode afirmar que o desenho de dois estagios vence neste corpus — so que venceu noutro.

## Decisão de agente-2 em 2026-09-05

- **criada** `T-154` — promover `indexar-corpus.js`, `buscar-corpus.js` e `hibrido.js` a ferramentas do fluxo, com teste no runner
- **criada** `T-155` — deduplicar o indice por digest e resolver o ponteiro pela fase declarada em `propriedade.md`
- **encaminhada** 3 (`rag-piloto.js` so tem rebuild completo, e o corpus cresceu 200 arquivos em um dia): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe passivo-cientifico'
- **encaminhada** 4 (`.rag/**` e `artigos/**` sao referencia nao resolvida para a montagem, e a irresolucao e da ferramenta): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **encaminhada** 5 ("o hibrido vence" nunca foi medido sobre corpus cientifico, e agora da para medir): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa --classe nao-classificada'
