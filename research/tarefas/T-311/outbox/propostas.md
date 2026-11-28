---
id: PROP-T-311
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-11-28
atualizado_em: 2026-11-28
decidido_por: critico-T311-s1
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

### oportunidade: sem_desfecho nao tem comando de saida, e a retrospectiva sugere atos que a ferramenta recusa
- decidido_por: critico-T311-s1
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: lendo `research/ferramentas/oportunidades.js`, `ORIGENS_QUE_ENCERRAM` e `aberta, aceita, em_tarefa`, entao `encerrar` recusa `sem_desfecho`; `aceitar` so sai de `aberta`; e lendo `research/ferramentas/retrospectiva.js` linhas 1025-1031 a situacao de OP `sem_desfecho` diz "refazer, encerrar apontando o que resolveu, ou recusar com motivo". Com T-311 a faixa falhou/cancelada passa a produzir `sem_desfecho` (3 OPs movidas em 2026-11-28, entre elas OP-681 e OP-694, que carregam trabalho vivo), e a unica saida de la e edicao a mao, que a norma proibe. Sem comando de reabertura (sem_desfecho para aberta, com motivo) ou aresta para encerrada, o estado vira beco. Teste de morte: existe comando que tira uma OP de sem_desfecho com rastro, e a retrospectiva deixa de sugerir ato recusado.

### oportunidade: OP-670 e a terceira peca de Z-111 parte 2 (Decisao de 2026-09-23) ainda dizem que a faixa e do dono
- decidido_por: critico-T311-s1
- tipo: registro
- porque: Z-111 parte 2 pede nota datada nos tres textos que leem norma como do dono (DEC-006, protocolo de oportunidades, OP-670). T-311 fez DEC-006, oportunidades.md e FLUXO.md; OP-670 e a OP de origem desta tarefa e seu ato de encerramento e do integrador (item 10), que pode escrever a nota na Decisao dela ao encerrar.

## Decisão de critico-T311-s1 em 2026-11-28

- **encaminhada** 1 (sem_desfecho nao tem comando de saida, e a retrospectiva sugere atos que a ferramenta recusa): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 2 (OP-670 e a terceira peca de Z-111 parte 2 (Decisao de 2026-09-23) ainda dizem que a faixa e do dono): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
