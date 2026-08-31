---
id: OP-495
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-118
papel_alvo: revisor-critico
criado_em: 2026-08-27
atualizado_em: 2026-08-31
---

# OP-495 — a pergunta 9 do revisor-critico so alcanca afirmacao de ausencia sobre fonte EXTERNA, e RES-T-118 secao 7.5 afirma ausencia falsa sobre RES-T-107 secao 3.2, que esta congelada no proprio bundle

## Oportunidade

A pergunta 9 de `revisor-critico.md` — *"Alguma afirmacao de **ausencia** sobre fonte externa foi
feita sem o corpo do artigo lido?"* — e **bloqueante** e cobre so fonte **externa**, onde o risco
nomeado e o de julgar pelo abstract. Ela nao alcanca a afirmacao de ausencia sobre fonte
**interna congelada no proprio bundle**, que e um caso ao mesmo tempo mais facil de conferir (o
corpo esta ali) e mais fácil de errar (ninguem confere o que parece obvio).

## Por que vale

**Medido em `RES-T-118` secao 7.5**, intitulada *"A grade primaria ja discordava, e ninguem tinha
olhado"*. Ela afirma:

> *"Os dois valores estao em `RES-T-106` secao 4 e em `RES-T-107` secao 3.2 desde que as duas
> entregas existem; a **soma** deles — que os argmax discordam — nao aparece em nenhuma das
> duas."*

E falso, e falso **na propria secao citada**. `RES-T-107` — congelada no bundle de T-118,
`sha256` `18d20c67...` — registra a discordancia em ao menos cinco lugares:

- secao 3.2: *"**O2 — argmax:** `A` = `3d`; `Q` = `2d`. **DIFERENTE**"*, um dos tres desfechos
  nomeados da entrega;
- secao 3.3: a linha `O2 — argmax` da tabela do criterio de morte traz `diferente` na coluna da
  grade primaria;
- secao 7.2: subsecao inteira sobre o argmax de `Q` ser `2d` na grade primaria;
- secao 8: *"sob a forma media, os argmax de `A` e de `Q` na grade primaria diferem (`3d` contra
  `2d`)"*;
- secao 9: atribui a diferenca, por medicao, a entrada dos `W` de `m <= 4`.

E `RC-T-107` **achado 1** (`maior`, tambem no bundle) nao so olhou como mediu o que a
discordancia vale: restrita a `m >= 5`, a grade primaria da `A = [1,4,3,2]` e `Q = [1,4,3,2]` —
**vetores identicos e o mesmo argmax `3d`**.

O ganho concreto: a pergunta 9 e a unica das dez que ataca *afirmacao sobre o texto de uma
fonte* em vez de *a medicao*, e e por isso que ela existe (*"as oito atacam a medicao, e aqui a
medicao estava certa sobre o objeto errado"*). O caso interno tem a mesma forma e a mesma
consequencia — creditar a esta entrega uma descoberta que pertence a outra — e nenhuma das dez
perguntas o pega hoje.

O que se perde ao nao fazer: entregas continuam podendo reivindicar ineditismo contra documentos
que elas proprias congelaram, e o unico controle e o critico lembrar de conferir por conta.

## Custo estimado

**Baixo.** Uma frase na pergunta 9 — estender *"fonte externa"* para *"fonte externa ou fonte
congelada no bundle"*, com a forma que passa sendo a citacao da secao conferida — e nenhuma
ferramenta nova. O corpo da fonte interna esta sempre disponivel por construcao, entao a
conferencia e sempre possivel e nunca cara.

## Critério de morte

Se, varrendo os pareceres emitidos, nenhuma entrega alem de `RES-T-118` tiver feito afirmacao de
ausencia ou de ineditismo contra fonte congelada no proprio bundle, entao o caso e de uma
ocorrencia e a extensao da pergunta 9 nao se justifica: a tarefa derivada **falha**.

## Busca de duplicata

Buscado em `research/oportunidades/` por `pergunta 9`, `ausencia`, `ineditismo` e `bundle`.
Nao encontrada. `OP-491` carrega o mesmo precedente (`RES-T-107` secao 4) mas do lado
**cientifico** — o que `Q` faz —, nao do lado do **controle**; as duas nao se substituem.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
