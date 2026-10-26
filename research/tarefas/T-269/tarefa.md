---
id: T-269
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-269
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: a hipotese e abandonada se a soma de {original==0, v2!=0, v2!=-(2s'+t')} e {v2==-(2s'+t'), original!=0} passar de 1000 entre os cerca de 486 mil zeros-no-lugar (fonte: tabelas da outbox; a contagem a explicar vem de T-268 stats_t268.txt: 70022 zeros em v2 na classe -c1)
criado_em: 2026-10-26T15:23:58.385Z
atualizado_em: 2026-10-26T15:45:44.587Z
---

# T-269 — o c[0] do original e 2s'+t' com (s',t') da cornacchia original: a classe zerada e -c[0]'?

## Objetivo

extrair (s',t') da cornacchia original (m2_ec_psiE.cpp) para todo p=1 mod 3 em [5,10^8] e contar, cruzando com a_p do original e de v2, se original==0 com v2!=0 equivale a v2==-(2s'+t')

## Instrucoes

Proposta pelo executor de T-268, confirmada por critico-T268-s1. Motivo declarado: T-268 A2=0,856112 (< 0,98): so 416622 dos 486644 zeros-no-lugar estao na classe -c0 com s<=t; a hipotese de que cornacchia original devolve s>t em parte dos primos explicaria os 70022 restantes e os 63574 acertos em -c0, mas nao foi medida CRITERIO DE MORTE: a hipotese e abandonada se a soma de {original==0, v2!=0, v2!=-(2s'+t')} e {v2==-(2s'+t'), original!=0} passar de 1000 entre os cerca de 486 mil zeros-no-lugar (fonte: tabelas da outbox; a contagem a explicar vem de T-268 stats_t268.txt: 70022 zeros em v2 na classe -c1) NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
