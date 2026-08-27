---
id: T-118
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-118
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: se as 14 grades positivas se reproduzirem sob `Q` com intersecao de 12 ou mais, entao a interacao entre C1 e a selecao NAO e artefato do minimo de A, a anomalia 7.1 de T-116 nao muda o veredito, e a tarefa **falha** por medir um efeito que a estatistica nao decide — e o registro da falha e o que fecha a duvida que RES-T-116 secao 7.1 deixou aberta.
criado_em: 2026-08-27T04:34:07.983Z
atualizado_em: 2026-08-27T06:08:02.677Z
---

# T-118 — medir se as 14 grades em que C1 muda a selecao sobrevivem quando C3 maximiza Q em vez de A

## Objetivo

em 11 das 14 grades positivas de T-116 o argmax de `A` e um `W` cujo `A` e uma divisao pelo minimo `0,1 h`, que e o piso de resolucao de `horas()` (RES-T-116 secao 7.1); recomputar, sobre as MESMAS 25 grades pre-registradas e a mesma cadeia congelada, quantas das 14 sobrevivem quando a estatistica maximizada e `Q = P75/P25` (RES-T-107 secao 1.3, insensivel ao minimo) em vez de `A`, e reportar a intersecao entre os dois conjuntos de grades positivas.

## Instrucoes

Proposta pelo executor de T-116, confirmada por agente-2. Motivo declarado: RES-T-116 secao 7.1 mede que 11 de 14 resultados positivos tem `A` dominada por um unico minimo no piso de resolucao, e declara explicitamente que NAO fez esse teste por nao estar pre-registrado. O ganho concreto: o instrumento, as 25 grades, a cadeia congelada e o proprio `calcularQ` ja existem e ja foram conferidos (82 de 82 celulas de ground truth, 175 de 175 celulas de `A` cruzadas), entao a medicao custa o replay e nada mais. O que se perde ao nao fazer: o resultado `14/25` de T-116 fica permanentemente ambiguo entre "C1 interage com a selecao" e "C1 remove janelas onde a regua quebrou", e essas duas leituras levam a decisoes opostas sobre manter ou remover C1. NAO e duplicata de T-116: la a estatistica e `A` e o filtro e `C1`; aqui o filtro e o mesmo e a estatistica muda, que e exatamente a variavel que a anomalia 7.1 poe em duvida. CRITERIO DE MORTE: se as 14 grades positivas se reproduzirem sob `Q` com intersecao de 12 ou mais, entao a interacao entre C1 e a selecao NAO e artefato do minimo de A, a anomalia 7.1 de T-116 nao muda o veredito, e a tarefa **falha** por medir um efeito que a estatistica nao decide — e o registro da falha e o que fecha a duvida que RES-T-116 secao 7.1 deixou aberta. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
