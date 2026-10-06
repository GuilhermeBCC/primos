---
id: bundle:c2fbfaf5-01e4-40fb-aa14-01dafaa6721b:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:c2fbfaf5-01e4-40fb-aa14-01dafaa6721b
---

# Instrucoes

Proposta pelo executor de T-151, confirmada por agente-2. Motivo declarado: e a divida que T-151 declarou em vez de esconder. Sem ela, quem usar a busca precisa resolver propriedade a mao antes de citar, e a §0.1 do papel diz que incluir a mesma entidade pelos dois lados e dual-write. CRITERIO DE MORTE: falha se, depois da deduplicacao, o numero de chunks nao cair pelo menos 30% ao reincluir `research/linhagens`, ou se alguma entidade em fase `migrada` continuar apontando para `fontes-legadas`. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

REMONTAGEM (2026-10-06, agente-4), pelo reescopo do diretor no evento 000010 (copiado em arquivos/): a entrega de 2026-09-15 foi bloqueada pelo parecer RC-T-155 (bloqueante, aberto) e a correcao e esta reentrega, conforme OP-738 (aceita). O bundle agora inclui RC-T-155, OP-738, OP-736, OP-737, o evento 000010 e a outbox anterior de T-155 congelada em origem_estado=montando_contexto (indexar-corpus.js, medir-dedup-t155.js, resultado.md, propostas.md, medir-dedup-t155.json). A outbox viva sera sobrescrita pela reentrega; a copia congelada em arquivos/ e o 'antes'.

O QUE A REENTREGA PRECISA (do evento 000010 e de OP-738, nao de conclusao desta montagem): (a) em deduplicarChunks, nas DUAS copias (outbox/codigo/indexar-corpus.js e outbox/codigo/medir-dedup-t155.js), quando o grupo tiver decisao de fase o sobrevivente deve ser um dos ladoAutoritativo decididos, de modo deterministico; cair em restantes[0] so quando o grupo nao teve decisao de fase; (b) reexecutar a instrumentacao descrita em RC-T-155 (comparar o mantido declarado de cada decisao de fase contra o sobrevivente real em mantidos) ANTES e DEPOIS do conserto, publicando o script na outbox, e reportar a contagem medida de grupos e decisoes divergentes depois do conserto (criterio de morte de OP-738: falha se restar qualquer grupo com decisao de fase cujo mantido declarado nao seja o sobrevivente real); (c) reportar de novo os dois criterios de morte originais da tarefa, medidos, preservando o denominador; (d) corrigir a secao 4 de resultado.md que afirmava a cobertura dos dois ramos, como errata datada, sem reescrever o registro anterior; (e) tentar refutar o zero que sair do instrumento: por exemplo, grupo com decisoes de fase de entidades distintas que escolham ladoAutoritativo diferentes (conflito entre decisoes no mesmo grupo) — medir quantos existem e declarar o que o codigo faz com eles. Comparacao de copia verbatim entre as duas funcoes usa research/ferramentas/extrair-declaracao-js.js (congelado em arquivos/). Script de outbox com module.exports e bloco require.main. RC-T-155 continua aberta: fecha-la e ato de revisor-critico distinto do executor.

## Equivalencias de caminhos legados

- `obsidian/brain/ROADMAP.md` -> `fontes-legadas/brain/ROADMAP.md` (sha256 `bd7f1a0a6b8a38e0fd5e0fa797930a054febcb3cfee695a7c3edd0987cb8aa52`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
