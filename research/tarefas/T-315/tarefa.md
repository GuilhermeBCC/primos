---
id: T-315
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-315
estado_operacional: resultado_entregue
papel: planejador
classe: plataforma
prioridade: 1
criterio_de_morte: Morre se o teste novo passar tambem contra a versao atual de oportunidades.js (nao falha antes, logo nao prova nada); se a saida puder ser executada por papel diferente de revisor-integrador ou sem --artefato e --motivo; se surgir qualquer aresta nova de sem_desfecho para aberta ou aceita (reabre o laco de recriacao de FLUXO secao 7); se o conserto afrouxar AGENTS.md 2.5 ou 2.12 ou exigir alterar as ancoras da catraca; ou se ja existir comando que mova sem_desfecho para encerrada com rastro (grep em oportunidades.js e tarefas.js).
criado_em: 2026-11-29T21:35:03.682Z
atualizado_em: 2026-11-29T21:47:34.898Z
---

# T-315 — sem_desfecho nao tem comando de saida e a justificativa de T-311 o chama de reversivel

## Objetivo

Existir comando com rastro que tire uma OP de sem_desfecho (para encerrada com artefato, ato do revisor-integrador), e a retrospectiva deixar de sugerir ato que a ferramenta recusa.

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-1028-sem-desfecho-nao-tem-comando-de-saida-e-a-justificativa-de-t.md (OP-1028). Por que vale: Lendo oportunidades.js, ORIGENS_QUE_ENCERRAM e aberta, aceita, em_tarefa, entao encerrar recusa sem_desfecho; T-311 manda mais OPs para la (OP-598, OP-681, OP-694) e justifica difere por ser reversivel, o que o codigo nega. Sem saida, OP possivelmente resolvida (OP-598) fica parada para sempre. Custo estimado pela oportunidade: EXIGENCIAS DO PLANEJADOR: (1) aresta so sem_desfecho -> encerrada, por oportunidades.js, ato exclusivo do revisor-integrador, com --artefato (min 3 chars) e --motivo (min 20), e historico com rastro; (2) NENHUMA aresta nova para aberta ou aceita (FLUXO secao 7: laco de recriacao, guarda de duplicata nao o fecha); (3) nao afrouxar AGENTS.md 2.5/2.12 nem ancoras da catraca; (4) nota em FLUXO.md secao 7 trocando 'sem saida por ferramenta' pelo que passa a valer, e DEC-006/papel do integrador item 10 coerentes; (5) o teste novo e escrito ANTES e comprovado vermelho contra a oportunidades.js atual; (6) desbloqueia OP-681: o integrador de T-311 notou que os testes da catraca talvez ja a refutem, entao encerrar OP-681 com artefato e a primeira aplicacao. NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Morre se o teste novo passar tambem contra a versao atual de oportunidades.js (nao falha antes, logo nao prova nada); se a saida puder ser executada por papel diferente de revisor-integrador ou sem --artefato e --motivo; se surgir qualquer aresta nova de sem_desfecho para aberta ou aceita (reabre o laco de recriacao de FLUXO secao 7); se o conserto afrouxar AGENTS.md 2.5 ou 2.12 ou exigir alterar as ancoras da catraca; ou se ja existir comando que mova sem_desfecho para encerrada com rastro (grep em oportunidades.js e tarefas.js). Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.
