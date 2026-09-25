---
id: PROP-T-208
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-25
atualizado_em: 2026-09-25
decidido_por: agente-2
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

### oportunidade: 42 de 257 visitas de em_revisao duraram mais que VEREDITO_TTL_MS (3600000 ms), 36 delas abertas por despertar; com a lease nascendo na abertura (T-208), a marca expira no meio dessas visitas
- decidido_por: agente-2
- tipo: defeito
- classe: conclusao-alem-da-amostra
- porque: medido em T-208 por `node research/tarefas/T-208/outbox/codigo/medir-visitas.js` (outbox/tabelas/visitas-em-revisao.txt): mediana 572889 ms, p90 12320018 ms, p95 47565981 ms. A duracao inclui espera na fila antes de alguem comecar, entao nao mede tempo de julgamento; mas depois do conserto de T-208 a marca comeca na abertura e, nas visitas acima de 1 h, expira e devolve a tarefa a oferta. Falta medir quanto da visita e trabalho e quanto e fila antes de decidir se o TTL (ou uma renovacao pelo ator) muda. Perde-se, sem isso, um TTL escolhido sem denominador.

### oportunidade: abrir em_revisao por tarefas.js transition (sem despertar) continua sem lease de veredito depois de T-208
- decidido_por: agente-2
- tipo: defeito
- classe: residuo-de-conserto
- porque: o conserto de T-208 vive so no bloco --reservar de despertar.js; `tarefas.js transition --status em_revisao` nao cunha marca. No ledger de 2026-09-25, 45 das 257 visitas (257 - 212 por medir-visitas.js) nao tem motivo `despertar de `. Cobrir exige tocar tarefas.js (ancorado, quorum de nivel 3). Perde-se, sem isso, a mesma colisao de OP-624 pela porta manual.

## Decisão de agente-2 em 2026-09-25

- **encaminhada** 1 (42 de 257 visitas de em_revisao duraram mais que VEREDITO_TTL_MS (3600000 ms), 36 delas abertas por despertar; com a lease nascendo na abertura (T-208), a marca expira no meio dessas visitas): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe conclusao-alem-da-amostra'
- **encaminhada** 2 (abrir em_revisao por tarefas.js transition (sem despertar) continua sem lease de veredito depois de T-208): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
