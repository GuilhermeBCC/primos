---
id: OP-677
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: RC-T-112-r4 achado 2, medido por agente-2 em 2026-09-08
papel_alvo: agente-cientifico
criado_em: 2026-09-08
atualizado_em: 2026-09-23
---

# OP-677 — nenhuma guarda mede a faixa congelada de um pre-registro: em RES-T-112 ela era 9.016 B sha 17fdc654 identica em r1, r2 e r3 e virou 0faf90fd na r4 por um byte de atualizado_em na linha 10, enquanto a entrega atesta que a primeira linha alterada e a 220

## Oportunidade

A faixa congelada de um pre-registro e protegida **so por prosa**: nenhuma ferramenta a mede,
entao uma edicao de rotina do front matter a quebra sem que nada avise, e a entrega segue
atestando que ela esta intocada. Falseavel: se `validar.js` (ou qualquer portao do fluxo) recusar
uma entrega cuja faixa congelada mudou de `sha256` entre duas voltas, esta oportunidade nao tem
objeto.

## Por que vale

**Medido em `RES-T-112`, por `git show` sobre os quatro commits da linhagem.** A secao 1.7
define a faixa sem ambiguidade — *"tome o arquivo do byte 0 — front matter YAML incluido — ate o
fim da linha que comeca com `Nada acima desta linha foi alterado`"*, normalizada para `LF`. Sobre
essa definicao:

| commit | volta | bytes da faixa | `sha256` da faixa |
|---|---|--:|---|
| `2dea3720` | r1 | 9.016 | `17fdc654...940b` |
| `66c15285` | r2 | 9.016 | `17fdc654...940b` |
| `ee212397` | r3 | 9.016 | `17fdc654...940b` |
| `b6c04818` | **r4** | 9.016 | **`0faf90fd...92a7`** |

A diferenca e **um byte**, na linha 10: `atualizado_em: 2026-09-07` virou `2026-09-08`. Nao e
manipulacao de resultado — e a atualizacao de metadado que o protocolo de documento espera —, e e
exatamente por isso que importa: **o ato mais rotineiro do fluxo quebra o controle mais forte do
pre-registro, e ninguem e avisado**. A entrega r4, secao 16, escreve
*"a primeira linha que esta volta altera e a 220, e a faixa termina na 147"*, atestando o
contrario do que os bytes dizem.

**Ganho concreto:** hoje o unico lastro de *"escrevi o pre-registro antes de medir"* e a palavra do
executor mais a cadeia de eventos — `RES-T-112` secao 8 diz isso com todas as letras, depois que a
secao 14 defeito 1 retratou o pino criptografico original. Uma guarda que recompute a faixa e a
compare com a volta anterior devolve o lastro por um custo de dez linhas, **e resolve junto o
defeito da propria receita**: se `atualizado_em` tem de mudar a cada volta, a fronteira da faixa
esta errada e a receita deveria excluir o front matter, ou congelar so os campos que nao mudam.

**O que se perde ao nao fazer:** toda entrega com pre-registro congelado que passar por duas ou
mais voltas terá uma faixa cujo hash ninguem confere, e a diferenca entre "o metadado mudou" e "o
pre-registro foi reescrito depois de ver o resultado" fica indistinguivel na auditoria. Essa e a
distincao que a faixa existe inteira para sustentar.

## Custo estimado

Baixo para o portao, medio para a norma. O portao e uma funcao que localiza a linha-fronteira
declarada, normaliza para `LF`, calcula `sha256` e compara com o valor da volta anterior lido do
proprio artefato ou do ledger. Caro apenas na decisao de desenho que ele forca: **onde comeca a
faixa**. Congelar o front matter torna toda volta uma violacao; excluir o front matter inteiro
deixa `ator` e `tarefa_id` fora do congelamento. A saida provavel — congelar do primeiro `#` em
diante, com o front matter pinado a parte por campo — e uma decisao de plataforma e nao de tarefa.

## Critério de morte

Recomputar a faixa congelada, pela receita declarada em cada artefato, para todas as entregas
com pre-registro que passaram por duas ou mais voltas (hoje `RES-T-112`, `RES-T-120`, `RES-T-148`,
`RES-T-107`). **Se em nenhuma outra alem de `RES-T-112` o `sha256` da faixa divergir entre voltas**,
a quebra e um caso isolado, um portao seria instrumentacao sem defeito medido, e a tarefa
**falha** — o conserto certo passa a ser a errata pontual da secao 16 e nao uma guarda.

## Busca de duplicata

Busquei em `research/oportunidades/` por nome de arquivo com `congelad`, `congelament`, `faixa`,
`errata` e `pre-registro`, e li a fila aberta de 91 por `oportunidades.js listar --estado aberta`.
Nenhum titulo mede a integridade da faixa. Distintas e nao duplicadas: **`OP-636`** e **`OP-644`**
medem deriva de digest **fora do protocolo de historico** (`propriedade.md`, `RC-T-159-r3`), que e
o mecanismo de `historico.js` e nao a faixa congelada de um pre-registro; **`OP-592`** mede copia
congelada em bundle que nao sabe da errata da origem, que e a direcao oposta. Nao encontrei
duplicata.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real e tem critério de morte observável, e não bloqueia tarefa viva. Espera vaga. A errata pontual de `RES-T-112` §16 vai na reentrega de `T-112` (bloqueada). A tarefa derivada desta OP recomputa a faixa congelada nas quatro entregas nomeadas antes de propor guarda, como a morte exige.

Seis perguntas: (1) vivo pela leitura: `17fdc654` para `0faf90fd`; (2) morte observável; (3) entregas existem; (4) sem duplicata; (5) conserto condicional nomeado; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
