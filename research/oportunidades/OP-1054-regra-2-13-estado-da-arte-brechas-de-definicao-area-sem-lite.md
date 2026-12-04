---
id: OP-1054
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aberta
origem: RC-T-319
criado_em: 2026-12-02
atualizado_em: 2026-12-02
---

# OP-1054 — regra 2.13 estado da arte: brechas de definicao (area sem literatura x ideia do dono, prazo de delta sem teto, instrumento sem ligacao com a barra)

## Oportunidade

A §2.13 tem brechas de definição (RC-T-319 achado 3, maior): (a) manda a linha não abrir sem delta e também diz que a ideia do dono não é recusada, sem saída para área sem literatura publicada; (b) "benchmark reconhecido" e "linha de pesquisa" não são definidos; (c) o prazo de delta não tem teto nem quem o fixa, e prazo infinito satisfaz o texto; (d) "instrumento, nunca avanço" não se liga à §2.5, e nada impede promover claim que só mede objeto do lab. Soma-se o achado 2 do crítico: o comando de medição de "como saber se falhou" não está nomeado, e a OP-1052 cobre só a cobrança em `validar.js`, sem prazo.

## Por que vale

Texto contraditório ou furável vira regra que cada ator lê a seu modo; prazo infinito esvazia o mecanismo de fechamento, que é o ponto da OP-1051.

## Custo estimado

Uma tarefa de norma: cláusula de área nova (fronteira = estado "sem literatura" com busca documentada), teto de prazo ou papel que o fixa, definições de "linha" e "benchmark reconhecido", frase ligando instrumento à promoção, e nomear o comando de medição. Nível 3, quórum de 3 linhagens.

## Critério de morte

Morre se o texto novo ainda deixar uma ideia do dono em área sem literatura simultaneamente proibida de abrir e proibida de ser recusada, se o prazo continuar sem teto nem fixador, ou se exigir decisão humana para abrir linha (diretriz 3).

## Busca de duplicata

`ls research/oportunidades | grep -E "OP-105[0-9]"`: OP-1052 cobre cobrança em `validar.js` (achado 2 em parte); nenhuma outra cobre as definições. Origem: RC-T-319 achados 2 e 3.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
