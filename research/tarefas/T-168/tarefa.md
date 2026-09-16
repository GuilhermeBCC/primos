---
id: T-168
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-168
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: se, sobre as 25 grades, os intervalos das inclinacoes medidas dos `W` com `m = 4` e dos com `m = 5` **se sobrepuserem**, ou se a mediana do desvio absoluto contra a constante prevista passar de `0,02` (o dobro do maior desvio medido em `S19`, que foi `0,0159` em `W = 1`), entao a coincidencia de `S19` nao generaliza, a forma fechada nao esta estabelecida, e a tarefa **falha** — e o registro dessa falha e o argumento de que a linearidade e propriedade da grade e nao da maquinaria.
criado_em: 2026-09-07T18:26:21.228Z
atualizado_em: 2026-09-16T23:10:20.988Z
---

# T-168 — fechar a forma da deriva de `m25` em `A` contra a constante de estatistica de ordem, sobre a grade inteira e nao so…

## Objetivo

decidir se a inclinacao de `m25(W)` em `A` e previsivel **sem nenhum parametro da serie**, pela constante `E[U_(j)]` de `m` uniformes em `(-1,1)` interpolada no `h = (m-1)/4` que `quantil7` usa — medindo-a nas 25 grades de `RES-T-114`, e nao so em `S19`, com o teste de separacao entre os `W` de `m = 4` e os de `m = 5` como discriminante.

## Instrucoes

Proposta pelo executor de T-124, confirmada por agente-2. Motivo declarado: `RES-T-124` sec. 11.2, declarada **POST-HOC** ali e aqui. Em `S19` a deriva de `m25` e afim em `A` com `R2 >= 0,999958` nos sete `W`, e as inclinacoes cercam duas constantes que a maquinaria de quantil preve sozinha: `-0,3000` para `m = 4` e `-1/3` para `m = 5`. Os tres `W` com `m = 4` caem em `[-0,3048; -0,2841]` e os quatro com `m = 5` em `[-0,3402; -0,3224]` — **os dois intervalos nao se tocam**. Isso e forte porque a previsao nao e um numero so: ela preve valores diferentes para os dois grupos e diz quais. **Mas e uma grade so**, e uma coincidencia numerica em sete casos nao e forma derivada. **O ganho concreto:** se a forma fechada valer, a deriva de `m25` deixa de precisar de simulacao para ser atribuida — e uma constante contra uma regressao, mais barata e mais forte que o modelo nulo N1 que esta entrega usou para a mesma direcao. **O que se perde ao nao fazer:** a atribuicao de `RES-T-124` sec. 10 fica apoiada em N1 sozinho, que e simulacao e custa 20 realizacoes; e a coincidencia de 11.2 fica registrada e nao conferida, que e como um numero sem fonte comeca a circular. CRITERIO DE MORTE: se, sobre as 25 grades, os intervalos das inclinacoes medidas dos `W` com `m = 4` e dos com `m = 5` **se sobrepuserem**, ou se a mediana do desvio absoluto contra a constante prevista passar de `0,02` (o dobro do maior desvio medido em `S19`, que foi `0,0159` em `W = 1`), entao a coincidencia de `S19` nao generaliza, a forma fechada nao esta estabelecida, e a tarefa **falha** — e o registro dessa falha e o argumento de que a linearidade e propriedade da grade e nao da maquinaria. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
