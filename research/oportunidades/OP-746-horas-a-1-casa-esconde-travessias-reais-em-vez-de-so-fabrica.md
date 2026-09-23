---
id: OP-746
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: T-162
criado_em: 2026-09-16
atualizado_em: 2026-09-23
---

# OP-746 — horas() a 1 casa esconde travessias reais em vez de so fabricar espurias - 5 casos medidos em T-162

## Oportunidade

`horas()` a 1 casa nao so FABRICA cruzamentos espurios (hipotese de `T-162`, refutada — ver
`RES-T-162` secao 3, as 14 travessias nomeadas de `RES-T-105` sobrevivem integralmente a 3
casas): ela tambem **ESCONDE** cruzamentos reais, na direcao oposta. Medido em `RES-T-162`
secao 5, sobre a mesma cadeia congelada de T-114 e o mesmo instrumento `varredura-estados.js`
(P1 vs P2, unica linha trocada: `Math.round(x*10)/10` vira `Math.round(x*1000)/1000`): nos
pontos de 14/ago, 15/ago e 16/ago, os estados `em_revisao` e `executando` tem razao real `r`
entre 1,65 e 2,34 — bem acima de `RAZAO_MIN = 1,5` — que a 1 casa arredonda `media_horas` para
`0,1` (fazendo `r` arredondar exatamente a `1,00`, abaixo do limiar) ou para `0,0` (a guarda
`media_horas > 0` de `razao()` falha e `r` fica indefinido). Nos dois casos a travessia fica
INVISIVEL ao instrumento de 1 casa, mesmo cruzando de verdade. A frase e falseavel: recomputar
os 5 casos (tabela abaixo) com `horas()` a 3 casas deve produzir `r >= RAZAO_MIN` em todos, se a
alegacao for verdadeira.

| ponto | estado | P1 `media_h` | P1 `r` | P2 `media_h` (3 casas) | P2 `r` |
|---|---|--:|--:|--:|--:|
| 14/ago | em_revisao | 0,1 | 1,00 | 0,064 | 2,34 |
| 14/ago | executando | 0,0 | indefinido | 0,030 | 2,27 |
| 15/ago | em_revisao | 0,1 | 1,00 | 0,084 | 1,79 |
| 15/ago | executando | 0,0 | indefinido | 0,047 | 2,21 |
| 16/ago | executando | 0,1 | 1,00 | 0,062 | 1,65 |

## Por que vale

`RES-T-162` secao 9 (Transferencia) ja nomeia `retrospectiva.js` como alvo direto: e o
instrumento que arredonda `horas()` antes de comparar contra `RAZAO_MIN` em producao, sobre a
**arvore viva**, nao so sobre os 8 instantes historicos pre-registrados que `T-162` cobriu.
Ninguem sabe quantos outros estados, em quantos outros pontos vivos, estao hoje no mesmo ponto
cego — ou seja, cruzando de verdade sem que `retrospectiva.js` os relate, porque a razao real
arredonda para exatamente `1,00` ou fica indefinida antes de chegar ao limiar. O que se perde
ao nao investigar: o `## Pulso da pesquisa` (retrospectiva) pode estar sub-contando travessias
reais hoje, silenciosamente, pelo mesmo mecanismo que este achado documenta no instrumento
irmao.

## Custo estimado

Baixo. Mesma receita de duas passagens sobre entrada congelada ja demonstrada em `T-162` e em
`T-120` (`RES-T-162` secao 9): trocar a mesma linha de `horas()` em `retrospectiva.js`, rodar
contra o estado vivo (ou uma cadeia congelada recente) sob as duas resolucoes, e comparar o
conjunto de estados que cruza `RAZAO_MIN`. Nao exige dado novo. Risco de falsa analogia
declarado pela propria fonte: instrumentos cujo denominador nao pode chegar perto de zero
(contagens inteiras, nao somas de milissegundos) nao tem o mesmo modo de falha.

## Critério de morte

A tarefa derivada **falha** se, ao recomputar `retrospectiva.js` (ou o instrumento equivalente
sobre a arvore viva) com `horas()` a 3 casas, nenhum estado que hoje arredonda para `r = 1,00`
exato ou `r` indefinido a 1 casa cruzar `RAZAO_MIN` a 3 casas — isto e, se o mecanismo medido em
`RES-T-162` secao 5 nao se transferir do instrumento de `T-105`/`T-162` para o de producao.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` por `arredond`, `quantiz`, `piso de`, `resolucao fina`
em 2026-09-16. Relacionadas e NAO duplicatas: `OP-502` (encerrada) mede a DIRECAO do vies do
piso sobre `A`/`Q` em `retrospectiva`-style argmax de outro objeto (grades `S12`/`S13`/`S14`),
nao sobre `razao()`/`cruza()` de `varredura-estados.js`; `OP-491` (aceita, bloqueada) mede `Q`
herdando o piso por contagem de observacoes no quartil, tambem outro estimador e outro objeto.
Nenhuma das duas nomeia `em_revisao`/`executando` nem o caso "razao real escondida atras do
piso" que P2 de `T-162` mede. Nao ha oportunidade aberta citando `retrospectiva.js` sob este
mecanismo.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. Afeta o instrumento de produção (`retrospectiva.js`), não só o de `T-162`, e a morte mede exatamente essa transferência.

Seis perguntas: (1) vivo pela leitura: 5 casos em `RES-T-162` §5; (2) morte observável sobre o instrumento vivo; (3) cadeia congelada existe; (4) sem duplicata; `OP-749` trata de outro arredondamento (`total_ms`); (5) conserto nomeado (3 casas); (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
