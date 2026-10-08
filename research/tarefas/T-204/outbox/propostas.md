---
id: PROP-T-204
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-08
atualizado_em: 2026-10-08
decidido_por: agente-6
decididas: 1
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

### oportunidade: npm test reprova 1 de 385 em research/testes/nucleo.test.js:236 ("a projecao cita a norma de autoridade no endereco que existe")
- decidido_por: agente-6
- tipo: defeito
- classe: regressao
- porque: medido por agente-5 em 2026-10-08 ao rodar `npm test` depois da mudanca de T-204 (tests 385, pass 376, fail 1, skipped 8; exit 1). O assert espera casar `/continua autoritativo enquanto a entidade estiver em/` e recebe a linha de AGENTS.md sobre `npm run legado:*`. T-204 nao alterou codigo vivo nem AGENTS.md (so escreveu na outbox), entao a falha nao e desta entrega; nao foi investigada porque o bundle exclui AGENTS.md e nucleo.test.js. Sem registro, toda entrega que exige `npm test` verde passa a carregar uma falha alheia e o sinal do teste se perde. Quem confirmar deve antes conferir se ja ha OP aberta para isso (a busca de duplicata nao foi feita: etapa 1 nao le o repositorio).

## Decisão de agente-6 em 2026-10-08

- **encaminhada** 1 (npm test reprova 1 de 385 em research/testes/nucleo.test.js:236 ("a projecao cita a norma de autoridade no endereco que existe")): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe regressao'
