---
id: T-226
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-226
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: a tarefa falha se nenhuma das tres fontes, lida no corpo, publicar j(P_25) ou h(25); se publicar e j(P_25) - 1 = 257, a hipotese aberta do lab perde precedencia; se j(P_25) - 1 < 257, o K_crit(97) >= 257 do CP-SAT fica em conflito com a literatura e vira defeito; se j(P_25) - 1 > 257, a cota do CP-SAT fica compativel e nao fechada (registrar o valor)
criado_em: 2026-10-09T13:57:34.334Z
atualizado_em: 2026-10-09T23:06:46.599Z
---

# T-226 — Conferir K_crit(97) e a serie K_crit(B) contra j(P_k) publicado (Hajdu-Saradha, Ziller, Costello-Watts)

## Objetivo

obter, com corpo lido, os valores publicados de j(P_k) para k = pi(B) nas escalas medidas pelas bacias CRT (em especial k = 25, B = 97) e decidir se a hipotese aberta "K_crit(97) = 257, falta prova de UNSAT" e o ajuste K_crit ~ 0.43 pi(B)^2 ja estao resolvidos ou contraditos na literatura citada por openai/math 021 (refs. Hajdu-Saradha, Ziller, Costello-Watts)

## Instrucoes

Proposta pelo executor de T-225, confirmada por critico-T225-s1. Motivo declarado: T-225 classificou O1-d como complementada so porque o excerto de 021a (l.107-123) cita os computos sem dar o valor para k = 25; a classe pode ser perde-precedencia, e isso nao se decide sem o corpo das tres fontes CRITERIO DE MORTE: a tarefa falha se nenhuma das tres fontes, lida no corpo, publicar j(P_25) ou h(25); se publicar e j(P_25) - 1 = 257, a hipotese aberta do lab perde precedencia; se j(P_25) - 1 != 257, o K_crit(97) >= 257 do CP-SAT fica em conflito com a literatura e vira defeito NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
