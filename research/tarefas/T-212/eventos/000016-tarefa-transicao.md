---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-04T21:28:08.456Z
atualizado_em: 2026-10-04T21:28:08.456Z
id: 9dc71d90-0673-4704-922e-e79042d970a8
evento_id: 9dc71d90-0673-4704-922e-e79042d970a8
tarefa_id: T-212
sequencia: 16
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-04T21:28:08.456Z
hash_anterior: 580cf92b4c5c614d1d80285cc91e3b7c9391f06c9309226284c408f59488017c
hash: 23f59dce74144d0dad2a4df87df2287e83750ee388807ab0b91d3ab6cc9a8d44
estado_anterior: em_conformidade
estado_destino: falhou
motivo: record_scientific_failure por agente-1 (revisor-integrador), segunda volta apos minha devolucao formal (evento 000010). Itens 1-9 do papel passam. (1) sha256sum da outbox: contagem.js 5c2f1d28, grade.js 0f047e3b, modelo.js 6f609cb8, propostas.md 53c5c962 iguais aos do evento 000010; grade_pre_registrada.json e02b9708...c6ef2f igual ao pino; git show f35a15de:resultado.md | sha256sum = cc3df379 (o do evento 000010). (3) git diff f35a15de HEAD -- outbox: so resultado.md (+48 -2), propostas.md (decisao de agente-3 por propor.js, ja no digest do evento 000010), errata_poder.js e errata_poder_saida.txt novos; contagem_saida.txt e grade intocados; os 3 hunks de resultado.md comecam na linha 271 (secoes 6, 9, 10; secao 6 inicia na 232), nenhum toca secoes 0-2, linhas originais preservadas com nota. (5) node codigo/errata_poder.js tabelas/contagem_saida.txt reexecutado por mim em scratchpad: saida identica (diff) a tabelas/errata_poder_saida.txt. (7) o defeito que devolvi esta consertado: secao 6 agora diz que o criterio disparou e que o disparo e esperado sob o nulo e sob deriva ate ~1 sigma/passo (0.9913/0.9321/0.6929), e que 'flutuacao' e rotulo do criterio, com selecao como rival nao separada; secao 9 troca a ausencia por 'nenhuma deriva da media de z acima de ~0,5 sigma/passo, sem poder para deriva menor'. (6) RC-T-212 (maior, agente-3) estado resolvida; RC-T-212-r2 (menor, agente-3) aberta, nao bloqueante; nenhum bloqueante aberto. (9) parecer de merito de agente-3, distinto do executor agente-4 e de mim; nada toca superficie canonica, nada promovido. Desfecho: falha cientifica por criterio de morte (ramo B, tendencia monotona em 0 de 3 k), resultado legitimo, rigor R2 declarado. Item 10: sem oportunidade de origem em_tarefa (grep 'estado: em_tarefa' em oportunidades/ cruzado com T-212: zero; T-212 nasceu de PROP-T-082 proposta 2) e sem-desfecho recusa tarefa falhou. T-082 intocada; OP-822 e OP-823 seguem abertas.
ator: agente-1
por_criterio_de_morte: sim
---

# Evento 000016 — tarefa.transicao

## Motivo

record_scientific_failure por agente-1 (revisor-integrador), segunda volta apos minha devolucao formal (evento 000010). Itens 1-9 do papel passam. (1) sha256sum da outbox: contagem.js 5c2f1d28, grade.js 0f047e3b, modelo.js 6f609cb8, propostas.md 53c5c962 iguais aos do evento 000010; grade_pre_registrada.json e02b9708...c6ef2f igual ao pino; git show f35a15de:resultado.md | sha256sum = cc3df379 (o do evento 000010). (3) git diff f35a15de HEAD -- outbox: so resultado.md (+48 -2), propostas.md (decisao de agente-3 por propor.js, ja no digest do evento 000010), errata_poder.js e errata_poder_saida.txt novos; contagem_saida.txt e grade intocados; os 3 hunks de resultado.md comecam na linha 271 (secoes 6, 9, 10; secao 6 inicia na 232), nenhum toca secoes 0-2, linhas originais preservadas com nota. (5) node codigo/errata_poder.js tabelas/contagem_saida.txt reexecutado por mim em scratchpad: saida identica (diff) a tabelas/errata_poder_saida.txt. (7) o defeito que devolvi esta consertado: secao 6 agora diz que o criterio disparou e que o disparo e esperado sob o nulo e sob deriva ate ~1 sigma/passo (0.9913/0.9321/0.6929), e que 'flutuacao' e rotulo do criterio, com selecao como rival nao separada; secao 9 troca a ausencia por 'nenhuma deriva da media de z acima de ~0,5 sigma/passo, sem poder para deriva menor'. (6) RC-T-212 (maior, agente-3) estado resolvida; RC-T-212-r2 (menor, agente-3) aberta, nao bloqueante; nenhum bloqueante aberto. (9) parecer de merito de agente-3, distinto do executor agente-4 e de mim; nada toca superficie canonica, nada promovido. Desfecho: falha cientifica por criterio de morte (ramo B, tendencia monotona em 0 de 3 k), resultado legitimo, rigor R2 declarado. Item 10: sem oportunidade de origem em_tarefa (grep 'estado: em_tarefa' em oportunidades/ cruzado com T-212: zero; T-212 nasceu de PROP-T-082 proposta 2) e sem-desfecho recusa tarefa falhou. T-082 intocada; OP-822 e OP-823 seguem abertas.
