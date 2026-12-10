---
id: T-277
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-277
estado_operacional: contexto_pendente
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: morre se, num teste automatizado, ator diferente do dono da lease vencida readquirir a claim, ou lease viva ser readquirida, ou se `devolvida -> reivindicada -> executando` com intervalo de 6 min (aresta T-273 fixa a falha em CLAIM_LEASE_REQUIRED) nao chegar a `executando`, ou se a suite existente (198 testes de operacao.test.js) perder qualquer teste
criado_em: 2026-10-27T22:14:43.271Z
atualizado_em: 2026-12-10T20:10:16.113Z
---

# T-277 — Cobrir devolvida -> reivindicada -> executando: readquirir a claim vencida pelo mesmo ator, sem tocar o TTL de 5 min

## Objetivo

em tarefas.js, aceitar `reivindicada -> reivindicada` quando a lease de claim venceu e o ator e o dono dela (o mesmo ator que reivindicou), mantendo CLAIM_TTL_MS em 5 min e o teste de operacao.test.js linha 230 intacto

## Instrucoes

Proposta pelo executor de T-273, confirmada por critico-T273-s1. Motivo declarado: RES-T-273 secao 3 mediu que elevar o TTL (R1b, unica opcao que elimina o defeito nos dois caminhos) reprova operacao.test.js:230 por apagar a deteccao de reivindicacao nao iniciada em 5 min (OP-426/OP-446), e que a renovacao antes de executando (R2) abre retencao sem teto; a aresta de T-273 cobre so P1 (M1 P2 = 1/5). O que sobra e a proposta original de OP-935 (readquirir pelo mesmo ator com lease vencida), que nao foi medida contra A/R1/R2 porque o pre-registro de T-273 comparou as opcoes do achado 2 de RC-T-272. Comparar com os mesmos 10 pares do harness comparar_opcoes_t273.js antes de implementar CRITERIO DE MORTE: morre se, num teste automatizado, ator diferente do dono da lease vencida readquirir a claim, ou lease viva ser readquirida, ou se `devolvida -> reivindicada -> executando` com intervalo de 6 min (aresta T-273 fixa a falha em CLAIM_LEASE_REQUIRED) nao chegar a `executando`, ou se a suite existente (198 testes de operacao.test.js) perder qualquer teste NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
