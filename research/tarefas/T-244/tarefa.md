---
id: T-244
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-244
estado_operacional: resultado_entregue
papel: revisor-integrador
classe: pesquisa
prioridade: 3
criterio_de_morte: morre se, ao reconferir `verifica-t240.js` contra os extratos de T-240, qualquer das tres formas (T1/T2, T6/T7, T13/T14) nao reencontrar o trecho, ou se as linhas do draft e dos RESUMO ja tiverem nota datada que cita o corpo lido de Iwaniec (conferir com `busca-literal.js buscar --termo "T-240" --em artigos --em research/linhagens` com controle positivo)
criado_em: 2026-10-12T23:55:42.139Z
atualizado_em: 2026-10-13T15:58:14.561Z
---

# T-244 — aplicar nota datada com o corpo de Iwaniec 1971 e 1978 (draft l.23/76/190, dois RESUMO, notas de T-227 e T-232)

## Objetivo

acrescentar, como nota datada (nunca reescrita) no draft da Frente C, nos overlays dos dois RESUMO e como errata das notas de T-227 e T-232, a forma da cota que o corpo de Iwaniec prova (C_0(r) << r^2 log^2 r em 1971, primos iniciais; C(r) << r^2 log^2 r em 1978, primos arbitrarios; r^2 sem log e a pergunta de Jacobsthal, nao resultado) conforme o resultado.md de T-240

## Instrucoes

Proposta pelo executor de T-240, confirmada por critico-T240-s1. Motivo declarado: o corpo foi lido, as notas de T-227/T-232 ainda dizem "corpo nao lido" e atribuem a divergencia de expoentes a terceiros; o draft continua dizendo "O(n^2) proved by Iwaniec" na l.190 e "Analitico" no RESUMO l.22 CRITERIO DE MORTE: morre se, ao reconferir `verifica-t240.js` contra os extratos de T-240, qualquer das tres formas (T1/T2, T6/T7, T13/T14) nao reencontrar o trecho, ou se as linhas do draft e dos RESUMO ja tiverem nota datada que cita o corpo lido de Iwaniec (conferir com `busca-literal.js buscar --termo "T-240" --em artigos --em research/linhagens` com controle positivo) NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
