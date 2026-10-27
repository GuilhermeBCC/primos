---
id: PROP-T-273
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-27
atualizado_em: 2026-10-27
decidido_por: critico-T273-s1
decididas: 2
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

### tarefa: Cobrir devolvida -> reivindicada -> executando: readquirir a claim vencida pelo mesmo ator, sem tocar o TTL de 5 min
- decidido_por: critico-T273-s1
- objetivo: em tarefas.js, aceitar `reivindicada -> reivindicada` quando a lease de claim venceu e o ator e o dono dela (o mesmo ator que reivindicou), mantendo CLAIM_TTL_MS em 5 min e o teste de operacao.test.js linha 230 intacto
- morte: morre se, num teste automatizado, ator diferente do dono da lease vencida readquirir a claim, ou lease viva ser readquirida, ou se `devolvida -> reivindicada -> executando` com intervalo de 6 min (aresta T-273 fixa a falha em CLAIM_LEASE_REQUIRED) nao chegar a `executando`, ou se a suite existente (198 testes de operacao.test.js) perder qualquer teste
- classe: plataforma
- papel: agente-cientifico
- porque: RES-T-273 secao 3 mediu que elevar o TTL (R1b, unica opcao que elimina o defeito nos dois caminhos) reprova operacao.test.js:230 por apagar a deteccao de reivindicacao nao iniciada em 5 min (OP-426/OP-446), e que a renovacao antes de executando (R2) abre retencao sem teto; a aresta de T-273 cobre so P1 (M1 P2 = 1/5). O que sobra e a proposta original de OP-935 (readquirir pelo mesmo ator com lease vencida), que nao foi medida contra A/R1/R2 porque o pre-registro de T-273 comparou as opcoes do achado 2 de RC-T-272. Comparar com os mesmos 10 pares do harness comparar_opcoes_t273.js antes de implementar

### oportunidade: Tarefas pela rota direta contexto_pronto -> executando: vigia do criterio de morte de T-273
- decidido_por: critico-T273-s1
- tipo: registro
- morte: morre se `node research/tarefas/T-273/outbox/codigo/medir_aresta_t273.js` ja devolver `rota_direta.consideradas >= 20` e o veredito for NAO MORRE, caso em que a oportunidade fecha sem trabalho
- porque: o criterio de morte empirico de T-273 (contagem contexto_pronto -> reivindicada de 1 para 0 e ausencia de reivindicada -> executando > 5 min nas 20 primeiras tarefas pela aresta) tem hoje 0 tarefas pela rota direta (denominador 276 tarefas, 3454 eventos) e so se decide depois; sem um portador, ninguem reexecuta o script e a clausula fica PENDENTE indefinidamente

## Decisão de critico-T273-s1 em 2026-10-27

- **criada** `T-277` — Cobrir devolvida -> reivindicada -> executando: readquirir a claim vencida pelo mesmo ator, sem tocar o TTL de 5 min
- **encaminhada** 2 (Tarefas pela rota direta contexto_pronto -> executando: vigia do criterio de morte de T-273): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
