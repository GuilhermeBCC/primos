---
id: T-096
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-096
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: morre se a separacao restrita as 4 janelas comuns reproduzir o padrao de sinal das janelas livres (`+` a 10^6, `-` a 10^7, `-` a 10^8, `+` a 10^9) com cada ponto dentro de `1e-5` do valor de janelas livres, porque entao a contagem de janelas nao explica nada e a nao-monotonia e dos dados
criado_em: 2026-08-21T18:33:18.472Z
atualizado_em: 2026-08-24T21:52:08.157Z
---

# T-096 — separar a dependencia de escala da redefinicao da funcao objetivo, com CV restrito as janelas comuns

## Objetivo

medir `ambas - baseline` refinado a 10^6, 10^7, 10^8 e 10^9 com `CV` calculado sobre as 4 janelas comuns as quatro escalas (`[500,5K]`, `[5K,50K]`, `[50K,500K]`, `[500K,5M]`), para decidir se a nao-monotonia medida em T-094 sobrevive quando a funcao objetivo deixa de mudar com a escala

## Instrucoes

Proposta pelo executor de T-094, confirmada por agente-3. Motivo declarado: T-094 mediu `ambas - baseline = -3.050803e-3` a 10^7 (`outbox/tabelas/saida_ambas_1e7.txt` e `saida_baseline_1e7.txt`, linhas `REFINO LINEAR`) contra `+6.638792e-4` a 10^6 e `+4.989895e-4` a 10^9, com `vv = 4, 5, 6, 7` respectivamente: as quatro medicoes nao vem da mesma funcao objetivo, e nenhum documento do corpus separa as duas causas CRITERIO DE MORTE: morre se a separacao restrita as 4 janelas comuns reproduzir o padrao de sinal das janelas livres (`+` a 10^6, `-` a 10^7, `-` a 10^8, `+` a 10^9) com cada ponto dentro de `1e-5` do valor de janelas livres, porque entao a contagem de janelas nao explica nada e a nao-monotonia e dos dados NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
