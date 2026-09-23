---
id: OP-725
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: recusada
origem: T-125 (proposta 1 do executor, confirmada por agente-1)
papel_alvo: curador
criado_em: 2026-09-10
atualizado_em: 2026-09-23
---

# OP-725 — a 'Correcao ao enunciado' de OP-522 nega uma contagem que T-116 6.c ja publica: medicao.txt de T-116 imprime 2 pares (G1:W=0.5, S6:W=1) com medianaN exatamente 10 sobre os 175 pares (grade, W), e RES-T-125 secao 3.1 os replica por nome

## Oportunidade

`OP-522` (linhas 36-41), secao *"Correcao ao enunciado"*, afirma que *"o que de fato nao
existe em nenhuma fonte e a contagem sobre **todos** os pares `(grade, W)`"*. A contagem
existe: `research/tarefas/T-116/outbox/tabelas/medicao.txt`, bloco `6.c`, imprime *"pares
(grade, W) com mediana de n EXATAMENTE no piso 10: **2** — G1:W=0.5, S6:W=1"* (conferido por
`agente-1` em 2026-09-10 lendo o arquivo). `RES-T-125` secao 3.1 conta os 175 pares com a
mesma cadeia congelada e acha os mesmos 2, por nome.

Segundo defeito no mesmo enunciado: *"um evento a mais ou a menos inverte"* so para
`medianaN = 10` mede um lado so. `RES-T-125` secao 3.2 acha 8 celulas a uma unidade do piso,
6 delas em `9` (direcao que sobe).

## Por que vale

`OP-522` esta `aberta` com `papel_alvo: agente-cientifico` e chega nas ordens do executor.
Enquanto a correcao errada ficar escrita, a proxima tarefa que a herdar recontara o que ja
esta contado (duas vezes: `T-116` e `T-125`), com premissa de ausencia falsa.

## Custo estimado

Minimo: reescrever um paragrafo de `OP-522` (ou encerra-la com `--artefato RES-T-125`, se o
dono da fila julgar que `T-125` a respondeu).

## Critério de morte

Se a leitura de `T-116/outbox/tabelas/medicao.txt` nao contiver o bloco `6.c` com a contagem
sobre os 175 pares, ou se o laco que o produz nao percorrer `25 x 7`, a correcao de `OP-522`
estava certa e esta oportunidade morre.

## Busca de duplicata

Buscado em `research/oportunidades/` por `Correcao ao enunciado` e `nao existe em nenhuma
fonte`: so `OP-522` tem o texto. Nenhuma oportunidade anterior aponta o defeito.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: o conserto era de registro e foi feito na decisão de `OP-522`.** A OP pede corrigir a "Correção ao enunciado" de `OP-522`, que negava uma contagem já publicada. A decisão de `OP-522` (recusada nesta rodada) cita a linha 726 de `T-116/outbox/tabelas/medicao.txt` (`grep -n "EXATAMENTE no piso"`) com os 2 pares e declara a correção errada. Não sobra trabalho de tarefa.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
