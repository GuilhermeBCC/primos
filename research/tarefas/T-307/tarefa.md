---
id: T-307
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-307
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: Morre se uma norma vigente (DEC, schema ou protocolo, citada por arquivo:linha) ja admitir aberta->encerrada por artefato para qualquer papel; entao o defeito e so de redacao do protocolo secao 5, a ferramenta fica como esta e a entrega vira nota de redacao. Falha se o diff, aplicado numa copia, quebrar algum teste existente de npm test que nao dependa da aresta removida.
criado_em: 2026-11-27T20:31:06.886Z
atualizado_em: 2026-11-27T20:53:05.331Z
---

# T-307 — oportunidades.js encerrar passa a conferir o estado de origem segundo oportunidades.md secao 5, e os quatro encerramentos de 2026-11-27 a partir de aberta sao reconferidos (OP-1018)

## Objetivo

(1) Medir, por teste, de quais estados encerrarOportunidade (research/ferramentas/oportunidades.js:378) aceita encerrar hoje: aberta, aceita, em_tarefa, sem_desfecho, recusada. (2) Buscar em research/governanca/decisoes/ (ou onde as DEC-* vivem), research/schemas/oportunidade.schema.md e research/governanca/protocolos/oportunidades.md se alguma norma vigente admite aberta->encerrada por artefato; citar arquivo:linha. (3) Entregar diff de oportunidades.js que recuse encerrar fora das arestas que a norma admite (aceita->encerrada e em_tarefa->encerrada, mais o que a busca do item 2 achar), com mensagem que nomeie a aresta e a secao da norma, e teste novo em research/testes/ com os cinco estados de origem. (4) Para OP-1000, OP-982, OP-1010 e OP-1012 (encerradas hoje a partir de aberta), propor por OP o desfecho conforme a norma (manter com nota, ou reabrir para aceita/encerrada pelo rito), sem executar.

## Instrucoes

Ordem direta do dono (Guilherme) em chat em 2026-11-27: 'Consertar OP-1018'. Contexto: research/oportunidades/OP-1018-oportunidades-js-encerrar-aceita-qualquer-estado-de-origem-a.md, research/governanca/papeis/revisor-integrador.md (secao 1, aceita->encerrada), os .log.md das quatro OPs. Entregar diffs na outbox (nao editar a ferramenta no lugar); quem instala e o revisor-integrador. Se a norma for ambigua, nao decidir a norma: entregar as duas leituras e o diff para a mais estrita, e marcar a decisao como do planejador ou do dono. oportunidades.js nao e nivel 3 (ARQUIVOS_N3 em catraca-normativa.js:64-71). Nao modificar README, AGENTS, MANIFESTO, OBJETIVOS, validar.js, catraca-normativa.js. Nunca grep com -i e -F juntos; sem commit; Write/Edit, nada de heredoc ou node -e com barras; scripts em arquivo.
