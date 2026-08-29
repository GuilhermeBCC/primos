---
id: T-122
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-122
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: se os cinco degraus derem os MESMOS tres conjuntos por NOME de grade que a resolucao de 3 casas (`POS_A` = as 13 de `RES-T-120` secao 3, `POS_Q` = as 13, intersecao = as 11), entao a resolucao nao tem curva nenhuma acima de 1 casa, `T-120` ja mediu tudo que havia, e a tarefa **falha** por varrer um eixo constante.
criado_em: 2026-08-27T10:10:43.559Z
atualizado_em: 2026-08-29T22:41:44.578Z
---

# T-122 — varrer a resolucao de horas() em 1, 2, 3, 4 e 6 casas sobre as 25 grades e publicar a curva de POS_A, POS_Q e da interse

## Objetivo

`T-120` mediu dois pontos da resolucao — 1 casa (`POS_A = 14`, `POS_Q = 14`, intersecao `12`) e 3 casas (`13`, `13`, `11`) — e o criterio de morte disparou porque os tres ficaram a no maximo uma grade de distancia; mas dois pontos nao sao curva, e `RES-T-120` secao 5.1 mede que o deslocamento mediano dos `s` entre as duas resolucoes e de apenas `0,21%`, o que deixa aberto se `13/13/11` e um platô ou o inicio de uma descida. Recomputar as MESMAS 25 grades e a MESMA cadeia congelada com `horas()` a 1, 2, 3, 4 e 6 casas, com o piso de `C1` fixo em `10` e `M2` (a troca de gargalo) conferida em cada degrau, e publicar `POS_A`, `POS_Q` e a intersecao por resolucao — sabendo que a cadeia guarda milissegundos, logo 6 casas resolve ate `3,6 ms` e e o limite do dado.

## Instrucoes

Proposta pelo executor de T-120, confirmada por agente-1. Motivo declarado: e a extensao mais barata que existe — o mesmo replay, o mesmo instrumento ja parametrizado em `outbox/codigo/medir-resolucao-horas.js` de T-120 (dois fatores de modulo, `FATOR_S` e `FATOR_ORDEM`), e nenhum dado novo. O ganho concreto: `T-120` disparou o criterio de morte na BORDA INFERIOR das tres faixas (`13`, `13`, `11` contra os limites `13`, `13`, `11`), e uma unica grade a mais de mudanca teria invertido o veredito; saber se 4 ou 6 casas continuam em `13/13/11` ou seguem descendo e a diferenca entre *"a resolucao nao decide"* e *"a resolucao decide devagar e 3 casas foi pouco"*. O que se perde ao nao fazer: `RES-T-116`, `RES-T-118` e `RES-T-120` ficam todas condicionadas a dois pontos de um eixo continuo, e a conclusao de `T-120` — que o piso nao decide vereditos — sustenta-se num unico degrau. CRITERIO DE MORTE: se os cinco degraus derem os MESMOS tres conjuntos por NOME de grade que a resolucao de 3 casas (`POS_A` = as 13 de `RES-T-120` secao 3, `POS_Q` = as 13, intersecao = as 11), entao a resolucao nao tem curva nenhuma acima de 1 casa, `T-120` ja mediu tudo que havia, e a tarefa **falha** por varrer um eixo constante. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
