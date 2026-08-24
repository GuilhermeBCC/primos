---
id: bundle:c1a17c5d-f767-443c-851f-f46131f1ea9e:prova-contexto
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:c1a17c5d-f767-443c-851f-f46131f1ea9e
tarefa_sha256: 8893ed7eb65839bab99b38403b6c6c1f0d50bef8d0ea961d53b9766e05deeba7
manifesto_propriedade_sha256: 130ccb3ac16d3025155666d66e90ea13584025ae2aa6de26c5328db6f8c730ce
contexto_sha256: 1a474b17f340e5b413b5e92fd6a723e63e75d454eb41510d3e07c1a646772b05
---

# Prova de contexto

## Fontes incorporadas

| entidade | path | origin | sha256 | bytes |
|---|---|---|---|---|
| RES-T-047 | research/tarefas/T-047/outbox/resultado.md | research | 80399416c8c55347f70d5fd7ced6811af276c1385d3b370ec1f8e5b411921155 | 17016 |
| RES-T-073 | research/tarefas/T-073/outbox/resultado.md | research | 68891eea1bd88d2a1da128150856343c9720bbc2aee15f13b1f229fab8e3bfbf | 14953 |
| research.ferramentas.retrospectiva | research/ferramentas/retrospectiva.js | research | 9df35661cbb02b1001946cb4fd514970c287e55f66ed6454330d3ea99b0e93a5 | 34711 |
| OP-225 | research/oportunidades/OP-225-media-horas-de-retrospectiva-js-115-e-media-cumulativa-vital.md | research | 77e7e32779f257ab406dfb702262227e7f7e389146dc79be6d961b432c96ee7f | 4713 |
| OP-224 | research/oportunidades/OP-224-limiares-horasparadaviva-72h-nunca-foi-cruzado-de-12-a-19-ag.md | research | 0f7be5543e6f935caaa8a7fb21fc15f73c304289f03fa39cd3ed2897ed20fa9a | 3933 |
| OP-223 | research/oportunidades/OP-223-op-055-atribui-o-defeito-a-recriacao-zerar-o-relogio-e-o-mec.md | research | df68dd96c46413c1f44aaa60d5f004a5c635698218ade1996c391a52b555796f | 3663 |
| OP-229 | research/oportunidades/OP-229-o-gargalo-por-estado-era-impresso-no-corpo-das-7-projecoes-d.md | research | f7bc2e37ecebbd3ed05f5955e42c9521ef931ed1a07eeec57e436801a56f59cf | 2850 |
| RETRO-2026-08-12 | research/projecoes/retrospectiva-2026-08-12.md | research | b4e6bec0c6724711716bf525ddcc3a76656db6d9117fbe121bdf06f2e497a8be | 2093 |
| RETRO-2026-08-13 | research/projecoes/retrospectiva-2026-08-13.md | research | 51efbaf3a9bcf8e38b0e29d411da6218f34ed2bec5ff44db4ee7bf2037d22ad4 | 2869 |
| RETRO-2026-08-14 | research/projecoes/retrospectiva-2026-08-14.md | research | df9ccbf5a0921e08d22adb6a0f764718bc1da14093a0c8624ee104835ae5c2b2 | 4041 |
| RETRO-2026-08-15 | research/projecoes/retrospectiva-2026-08-15.md | research | 9ac13587c28374e2e010ff2e743ff62650f1749e374155d1fb5c166a301f5060 | 4141 |
| RETRO-2026-08-16 | research/projecoes/retrospectiva-2026-08-16.md | research | 3f31ee732028e9a9c4a2dfad386a8167d961c6e5547124e90b12fed4de1acec0 | 4518 |
| RETRO-2026-08-18 | research/projecoes/retrospectiva-2026-08-18.md | research | 2ccf173d33c256359894e81cfbdd54879fe91c338c140dadeb0b28e25a9a009f | 4296 |
| RETRO-2026-08-19 | research/projecoes/retrospectiva-2026-08-19.md | research | 06dca6eb90b255d3f5002e24163c303d858178836fe33cf1a645a5f418f2597f | 4287 |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | research | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | 7484 |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-047/outbox/propostas.md | a proposta que originou T-072 ja esta integral no campo Instrucoes de tarefa.md; congelar o bloco inteiro traria as outras propostas, fora de escopo |
| research/tarefas/T-073/outbox/propostas.md | apontam para outras tarefas; o que T-072 precisa de T-073 esta em RES-T-073 e no fonte vivo do .js |
| research/oportunidades/OP-055 | OP-223 mede que o mecanismo atribuido por OP-055 nao e o observado; congelar as duas convidaria o executor a reconciliar diagnostico alheio, que nao e esta tarefa |
| research/oportunidades/OP-188 | nome de projecao por data local; ja registrado, e nao altera grandeza nem limiar |
| research/tarefas/T-047/bundle/ e research/tarefas/T-073/bundle/ | copias congeladas mais antigas das mesmas fontes; usar as vivas evita servir dois hashes do mesmo arquivo no mesmo bundle |
| research/migracao/propriedade.md | nenhuma entidade deste bundle aparece no manifesto de propriedade; ele e lido para validar a montagem e nao e fonte desta tarefa |
| legacy/ | nenhuma fonte legada e necessaria: o objeto e ferramenta de fluxo, nao corpus |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| serie de vazao.paradas filtrada por estado criada nas sete datas | RES-T-047 secao 5 nomeia este como o teste discriminante que NAO pode rodar: exige o log de eventos historico por data, que nenhuma projecao expoe e que medirVazao nao serializa por tarefa ao longo do tempo. Fica declarado, e nao suprido por esta montagem |
| projecao de 2026-08-17 | nao existe no repositorio; a serie tem sete arquivos, nao oito. OP-188 ja registra o motivo |

Total de bytes de origem: 135948. Limite: 1000000.
