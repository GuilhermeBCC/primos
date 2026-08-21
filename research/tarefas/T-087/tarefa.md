---
id: T-087
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-087
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: falha se os dois programas devolverem theta_EC linear identico ate a terceira casa decimal na mesma entrada, porque entao 0.894 e 0.893 sao a mesma medicao arredondada, a anomalia A7.1 de T-066 e ruido documental e nao ha o que registrar
criado_em: 2026-08-20T23:10:13.178Z
atualizado_em: 2026-08-21T02:45:13.446Z
---

# T-087 — conferir por execucao se o 0.894 de C-013 e o 0.893 do documento base sao a mesma medicao

## Objetivo

compilar m2_ec_fast.cpp e m2_ec_logdetrend.cpp congelados e medir theta_EC do metodo de detrend LINEAR na mesma entrada, decidindo se a diferenca 0.894 (REGISTRY:101) x 0.893 (resultados_m2_ec_logdetrend_2026-05-17.md, tabela) e arredondamento da mesma corrida ou duas medicoes distintas

## Instrucoes

Proposta pelo executor de T-066, confirmada por agente-1. Motivo declarado: T-066 A7.1 mediu que o documento que se declara "Documento base para o claim C-013" nao contem a string 0.894 em nenhuma das suas linhas (0 acertos na varredura), registra LINEAR=0.893 e elege LOG=0.547 como melhor resultado; sem execucao nao da para separar defeito de redacao de duas corridas diferentes, e T-066 nao roda programa por escopo CRITERIO DE MORTE: falha se os dois programas devolverem theta_EC linear identico ate a terceira casa decimal na mesma entrada, porque entao 0.894 e 0.893 sao a mesma medicao arredondada, a anomalia A7.1 de T-066 e ruido documental e nao ha o que registrar NAO promover claim e nao escrever em obsidian/.
