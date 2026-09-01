---
id: OP-558
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-120
papel_alvo: revisor-critico
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# OP-558 — propor.js confirmar nao consegue registrar recusa de proposta do tipo oportunidade: em T-120 agente-1 recusou as propostas 2 e 5 com motivo escrito em RC-T-120, nenhuma OP foi criada, e outbox/propostas.md grava as duas como 'encaminhada' com o comando de criacao ao lado — a reentrega de 2026-09-01 leu esse registro e escreveu na secao 12.1 que a proposta 2 'sobrevive'

## Oportunidade

`propor.js confirmar` classifica **toda** proposta de tipo `oportunidade` como `encaminhada`, sem
consultar `--aceitar`, logo o `revisor-critico` nao tem como gravar no registro duravel a recusa
que a secao 12 do proprio papel lhe obriga a tomar.

## Por que vale

Medido em `research/ferramentas/propor.js:348-365`. O ramo `if (p.tipo === "oportunidade")`
empurra para `resultado.encaminhadas` e faz `continue` **antes** da linha 367, que e a unica que
le `aceitas`. O comentario no codigo declara a intencao (`OP-215`: *"oportunidade se REGISTRA,
nao se decide ... nunca 'recusada' nem dependente da lista de tarefas escolhidas em --aceitar"*),
e a unica saida para `recusadas` naquele ramo e um defeito de forma (proposta de defeito sem
`- classe:`), nunca uma decisao de merito.

Isto e o espelho de `OP-150`, que mediu o defeito **inverso** — a ferramenta gravava `recusada`
para oportunidade **aceita** — e cuja correcao trocou um absoluto pelo outro em vez de introduzir
o terceiro estado que a propria `OP-150` pedia (*"basta um terceiro estado — criada /
encaminhada / recusada — em vez de dois"*). `OP-150` esta `recusada`; o defeito espelhado nao
esta registrado.

Medido no ato, em `T-120`:

- `RC-T-120` (`agente-1`, aberta) recusa as propostas **2** e **5** com motivo escrito, e diz por
  que: *"Registrar na fila uma oportunidade que afirma 'dois eventos' propagaria o erro em vez de
  conter"*;
- `research/tarefas/T-120/outbox/propostas.md`, bloco `## Decisão de agente-1 em 2026-08-27`,
  grava as duas como **`- **encaminhada** 2 (...)`** e **`- **encaminhada** 5 (...)`**, cada uma
  com o comando `oportunidades.js criar` ao lado, que e a forma de uma aceitacao;
- nenhuma `OP` correspondente existe: `grep -rl "DOIS eventos\|dois eventos" research/oportunidades/`
  nao devolve nenhuma oportunidade desta linhagem, e as 6 confirmadas viraram `T-122`, `T-123`,
  `OP-502`, `OP-503`, `OP-504` e `Z-018`. A recusa **valeu de fato**; ela so nao ficou escrita;
- a consequencia chegou ao proximo leitor em 4 dias: a reentrega de `2026-09-01` acrescentou a
  secao **12.1** de `RES-T-120`, que le o registro e escreve *"proposta 2 — premissa corrigida,
  **proposta sobrevive**"* e *"proposta 5 — premissa RETIRADA, e a proposta perde o objeto"*,
  tratando as duas como pendentes. Nao e falta do executor: `propostas.md` diz `encaminhada`, e
  a secao 12 do papel do critico proibe o executor de decidir — ele decidiu a partir do unico
  registro que existia, e o registro esta invertido.

O que se perde ao nao fazer: **a recusa e o caso comum** (papel `revisor-critico` secao 12,
literal), e e exatamente o caso que nao pode ser gravado. Toda retrospectiva que contar decisoes
por `propostas.md` contara zero recusas de oportunidade, e todo executor que reler a propria
outbox depois de uma devolucao vera pendente o que ja foi decidido contra.

## Custo estimado

Baixo, e a forma ja existe. `--aceitar` hoje so governa propostas de tarefa; bastaria le-lo
tambem no ramo de oportunidade (mantendo `encaminhada` como o verbo da aceitacao, que e o acerto
de `OP-215`, e usando `recusada` quando a marca nao esta em `aceitas`). O rodape ja imprime os
tres verbos — `criadas`, `encaminhadas`, `recusadas` — nas linhas 459-461.

## Critério de morte

Se `--aceitar` ja alcancar o ramo de oportunidade em alguma forma nao lida aqui — isto e, se
existir chamada de `propor.js confirmar` em que uma proposta de tipo `oportunidade` fora da lista
de `--aceitar` tenha sido gravada como `recusada` em `propostas.md` por motivo de merito, e nao
por `classe` ausente —, entao o defeito nao existe e a tarefa derivada **falha**.

## Busca de duplicata

Buscado em `research/oportunidades/` por `propor.js` (16 arquivos) e por `encaminhada`. Encontrados
e lidos: `OP-150` (o defeito **inverso**, `recusada` gravado para oportunidade aceita — `estado:
recusada`, e a correcao dela e a causa deste), `OP-215` (o rodape de `propostas.md` contradiz o
evento canonico, e e a origem do comentario no codigo), `OP-067`, `OP-138`, `OP-142`, `OP-212`,
`OP-213`. **Nenhuma mede a impossibilidade de gravar a recusa de merito de uma oportunidade.**

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
