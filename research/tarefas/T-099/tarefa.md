---
id: T-099
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-099
estado_operacional: cancelada
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: morre se as tres escalas intermediarias derem separacao de mesmo sinal que 10^6 (positiva) e a troca de sinal ficar confinada ao intervalo `(6e6, 1e7)` sem que `vv` mude nesse intervalo, porque entao a mudanca de `vv` nao e a causa
criado_em: 2026-08-21T18:37:46.192Z
atualizado_em: 2026-08-25T04:16:24.130Z
---

# T-099 — localizar a troca de sinal da separacao entre 10^6 e 10^7

## Objetivo

medir `ambas - baseline` refinado em 3 escalas intermediarias entre 10^6 e 10^7 (`2e6`, `3.16e6`, `6e6`), todas com `vv = 4` ou `vv = 5` declarado, para decidir se a troca de sinal e uma transicao suave ou coincide com a escala em que a quinta janela passa a ser povoada

## Instrucoes

Proposta pelo executor de T-094, confirmada por agente-2. Motivo declarado: T-094 mediu troca de sinal entre 10^6 (`+6.638792e-4`) e 10^7 (`-3.050803e-3`) sem nenhum ponto entre as duas escalas, e o unico evento estrutural conhecido nesse intervalo e a janela `[5M,50M]` passar de vazia a povoada (`n = 0` a 10^6, `n = 83` a 10^7, lidos das tabelas `M2` das duas saidas) CRITERIO DE MORTE: morre se as tres escalas intermediarias derem separacao de mesmo sinal que 10^6 (positiva) e a troca de sinal ficar confinada ao intervalo `(6e6, 1e7)` sem que `vv` mude nesse intervalo, porque entao a mudanca de `vv` nao e a causa NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
