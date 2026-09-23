---
id: OP-688
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-176
papel_alvo: agente-cientifico
criado_em: 2026-09-09
atualizado_em: 2026-09-23
---

# OP-688 — a allowlist de bundle/outbox/MANIFESTO.md nao cobre pre-registro.md embora o papel do agente-cientifico 9.1 mande congelar um e preservar os bytes dele, e validateDeliveryReady nao rejeita arquivo extra: medido em T-176

## Oportunidade

O papel do agente-cientifico manda congelar um pre-registro e preservar os bytes dele (9.1), a allowlist de bundle/outbox/MANIFESTO.md nao declara pre-registro.md, e validateDeliveryReady nao rejeita arquivo extra: o executor obedece uma norma violando outra, e a transicao passa mesmo assim.

## Por que vale

Medido em T-176: agente-2 gravou outbox/pre-registro.md e outbox/prova-catraca.js fora da allowlist; agente-1 moveu o segundo para outbox/codigo/ e deixou o primeiro intacto, citando 9.1, e mandou o revisor-critico decidir. RC-T-176 decidiu que agente-1 acertou e que o defeito e da allowlist. Sem conserto, todo pre-registro futuro repete o dilema, e validateDeliveryReady (research/ferramentas/tarefas.js:187) continua deixando passar qualquer arquivo extra na outbox — inclusive os que nao tem justificativa nenhuma.

## Custo estimado

Pequeno: uma linha na allowlist do MANIFESTO da outbox. A parte cara e a segunda metade — fazer validateDeliveryReady rejeitar arquivo fora da allowlist muda uma porta que todas as tarefas atravessam, e precisa de medicao das outboxes existentes antes.

## Critério de morte

Falha se, depois da entrega, gravar um arquivo nao declarado na allowlist da outbox de uma tarefa de teste ainda atravessar a transicao para resultado_entregue sem erro. Comando: criar o arquivo e rodar tarefas.js transition, conferindo o codigo de saida.

## Busca de duplicata

Busquei em research/oportunidades por "allowlist", "outbox" e "pre-registro" em 2026-09-09. Nao achei achado que ligue a allowlist da outbox a regra 9.1 de preservacao de bytes. O achado da metade tecnica (validateDeliveryReady nao rejeita extra) e de agente-1 em T-176 outbox/resultado.md secao 7.3, e nao estava registrado como oportunidade.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. Duas normas em choque (`agente-cientifico` §9.1 manda congelar o pré-registro; a allowlist não o declara) mais uma porta que não recusa arquivo extra. A tarefa derivada decide as duas juntas, porque consertar só a allowlist deixaria a porta frouxa.

Seis perguntas: (1) vivo pela leitura; (2) morte observável com arquivo não declarado; (3) código existe; (4) sem duplicata; (5) conserto nomeado; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
