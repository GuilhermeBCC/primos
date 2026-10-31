---
id: PROP-T-280
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-31
atualizado_em: 2026-10-31
decidido_por: critico-T280-s1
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

### tarefa: separar espera por ator disponivel de espera estrutural nas 23 saidas A de T-280
- decidido_por: critico-T280-s1
- objetivo: para cada uma das 23 saidas A de `classificacao_t280.tsv`, medir se existia, entre a entrada em `bloqueada` e a saida, algum evento de transicao do papel que encerrou a espera (diretor/arquiteto) em outra tarefa do mesmo snapshot, e somar as horas de A nas quais houve esse ator ativo
- morte: falha se, pela definicao pre-registrada de "ator ativo" (evento `tarefa.transicao` com `ator` de papel diretor/arquiteto em qualquer tarefa na janela da espera), menos de 20 das 23 saidas A tiverem janela com leitura sem ambiguidade, ou se as horas de A com ator ativo forem menos de 25% das horas de A
- classe: pesquisa
- papel: agente-cientifico
- porque: T-280 mede quem encerrou a espera (A = 86,6% das horas) mas nao que havia ator ocioso; `T-105#000017` e `T-080#000018` indicam espera estrutural (roteamento circular), nao indisponibilidade; sem separar, A nao e o custo que uma aresta lateral atacaria

### oportunidade: o campo `motivo` de saida de `bloqueada` mistura ato e causa, e a menção ao dono ocorre fora do papel de causa (T-280)
- decidido_por: critico-T280-s1
- tipo: pesquisa
- porque: em 2 das 17 saidas D de T-280 a menção ao dono nao e a causa da saida (`T-080#000026`: "parede sem dono"; `T-133#000011`: decisao do dono sobre outra OP; leitura de `aud.js`, nao versionado). Um campo estruturado `encerrado_por` no evento de saida evitaria a regex sobre texto livre. Nao mede conserto; perde-se, ao nao fazer, a classificacao de espera por regex, cuja precisao so se conhece por leitura manual.

## Decisão de critico-T280-s1 em 2026-10-31

- **encaminhada** 2 (o campo `motivo` de saida de `bloqueada` mistura ato e causa, e a menção ao dono ocorre fora do papel de causa (T-280)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa'
- **recusada** 1 (separar espera por ator disponivel de espera estrutural nas 23 saidas A de T-280): nao selecionada pelo revisor
