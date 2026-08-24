---
id: OP-322
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: recusada
origem: T-083
papel_alvo: diretor
criado_em: 2026-08-21
atualizado_em: 2026-08-24
---

# OP-322 — T-083 esta em deadlock de tres atores: tarefas.js:443 cobra montador != executor antes do bloco de excecao de devolvida (L460), tornando a excecao inalcancavel para o executor que tambem montou, e despertar.js oferece a ordem a agente-2 com recusadas vazia enquanto a transicao a recusa

## Oportunidade

`exigirSeparacao` (`research/ferramentas/tarefas.js:444`) cobra `montador != executor` para
todo `status === "reivindicada"`, **sem olhar `previous`**, e o `throw` esta 15 linhas ACIMA do
bloco de excecao da devolucao (`:459`, `if (status === "reivindicada" && previous ===
"devolvida")`). Logo a excecao instalada por T-070 — cujo proprio comentario diz existir para
que a tarefa devolvida nao fique "sem ninguem que pudesse move-la, que e o mesmo livelock que
`bloqueada` existe para evitar" — e **inalcancavel** quando o executor original tambem montou o
bundle. E o defeito nao aparece na selecao: `despertar.js:317` isenta o executor original de
proposito ("O EXECUTOR ORIGINAL nao e recusado"), entao o dry-run **oferece** a ordem e
`--reservar` a **recusa**.

Medido em T-083 em 2026-08-21, os tres atores da agenda, um por um:

| ator | papel que teve em T-083 | onde e recusado | mensagem |
|---|---|---|---|
| `agente-1` | integrador, devolveu (evento 10) | selecao (`despertar.js:317`) | `agente-1 julgou esta tarefa (devolucao ou parecer de merito) e nao pode executar o conserto` |
| `agente-3` | critico, abriu `em_revisao` (eventos 8-9) | selecao (`despertar.js:317`) | `agente-3 julgou esta tarefa (devolucao ou parecer de merito) e nao pode executar o conserto` |
| `agente-2` | montador (evento 4) **e** executor (eventos 6-7) | transicao (`tarefas.js:444`) | `agente-2 montou o contexto desta tarefa e nao pode executa-la` |

Nenhum ator existente move T-083 de `devolvida`. A saida de `despertar.js --ator agente-2`
traz `ordem.tarefa: "T-083"`, `ordem.proximo_estado: "reivindicada"` e **`recusadas: []`** —
o deadlock nao tem uma linha em lugar nenhum da saida que o anuncia.

Falseavel: se `exigirSeparacao` recusar `agente-2` porque a regra e certa, entao ou algum
outro ator passa na transicao `devolvida -> reivindicada` de T-083, ou o comentario de `:452`
esta errado ao dizer que a excecao existe para evitar exatamente este livelock. Rodar a
transicao com cada um dos tres atores decide.

## Por que vale

T-083 e o caso concreto: o conserto que `agente-1` especificou no evento 10 e **tres edicoes
de texto e dois numeros**, nenhuma medicao nova, e esta parado por uma condicao de ordem de
`if`. O ganho e a tarefa voltar a andar.

O ganho maior e a saida deixar de mentir. Hoje o unico jeito de descobrir o deadlock e um
agente gastar a rodada: pegar a ordem, ver `recusadas: []`, rodar `--reservar` e levar o
`SEPARACAO_VIOLADA`. A economia que os filtros de `despertar.js:289-330` existem para fazer
("Entregar a tarefa ao proprio executor e depois recusar a transicao desperdicaria o ciclo
inteiro") e exatamente a que falha aqui, porque os dois lados conhecem regras diferentes.

O que se perde ao nao fazer: T-083 fica em `devolvida` indefinidamente — e a proxima nao e
hipotetica. A varredura registrada em `OP-323` achou **`T-077`** com a mesma coincidencia
`montador == executor == agente-2`, hoje em `em_conformidade`: se `T-077` for devolvida por
defeito formal, ela cai neste mesmo deadlock, com os mesmos tres atores e a mesma
`recusadas: []`. Duas listas de
recusa mantidas em arquivos diferentes vao divergir de novo — e ja divergiram: `OP-218` mediu
o mesmo genero entre `planejar.js:45` e `labs.js:40`.

## Custo estimado

Baixo para destravar T-083; medio para o conserto certo.

Destravar: mover o `throw` de `:444` para dentro de um ramo que confira `previous !==
"devolvida"`, ou levar a checagem do montador para depois do bloco de `:459`. Uma linha, mais
o teste que fixe a ordem.

O que torna caro e decidir a **regra**, e essa decisao nao e minha: `montador != executor` foi
satisfeita quando `agente-3` reivindicou (evento 5). Se `agente-2` executar o conserto, quem
executa dentro do proprio bundle e o mesmo ator que ja executou dentro dele nos eventos 6-7 —
o conserto nao piora a separacao, mas tambem nao a repara. A alternativa e um quarto ator, e
a agenda tem tres.

Cuidado com dois vizinhos abertos no mesmo bloco, que provavelmente querem um conserto
conjunto e nao tres: `OP-220` (`atorDe` singular afrouxa as trancas de `:460` e `:464` da 2a
devolucao em diante) e `OP-221` (a recusa montador so e conferida numa direcao).

## Critério de morte

A tarefa derivada falha se, depois do conserto, qualquer uma destas for verdadeira:

1. `despertar.js --ator X` e a transicao `devolvida -> reivindicada` com o mesmo `X`
   discordarem em T-083 para qualquer `X` dos tres atores — oferecer e depois recusar, ou
   recusar na selecao o que a transicao aceitaria;
2. a transicao `devolvida -> reivindicada` de T-083 continuar recusando os tres atores;
3. o conserto passar a admitir em `devolvida -> reivindicada` o ator que devolveu
   (`agente-1`) ou o que deu o parecer (`agente-3`) — as duas trancas que `:460` e `:464`
   instalaram nao podem cair junto com a de `:444`;
4. `npm run research:preflight` falhar.

## Busca de duplicata

Busquei `exigirSeparacao|SEPARACAO_VIOLADA|devolvida` na fila inteira (20 arquivos batem) e
li os quatro vizinhos proximos. Nenhum e este:

- **`OP-221`** (aberta) — mesma regra montador/executor, **outra direcao e outro estado**: la
  o executor recebe ordem de montador em `contexto_pronto`, e a causa e o `return` de `:442`.
  Aqui a direcao e a canonica (montador -> executor), a causa e a **ordem** entre `:444` e
  `:459`, e o efeito e deadlock e nao papel indevido servido;
- **`OP-220`** (aberta) — mesmo bloco de excecao, mas o defeito e `atorDe` retornar so o ator
  mais recente, que **afrouxa** as trancas da 2a devolucao em diante. O meu **aperta** ate
  travar, e vale ja na 1a devolucao (T-083 so foi devolvida uma vez);
- **`OP-111`** e **`OP-169`** — reentrada da devolucao e reabertura da cadeia de julgamento,
  ambas sobre quem recebe ordem de **critico** depois de devolver; nao tocam `:444`;
- **`OP-216`** — a ordem de reentrada que o despertar serve; adjacente, nao coincidente.

O que nao busquei: se algum parecer ou `RES-*` ja registrou este deadlock em prosa sem virar
oportunidade.

## Decisão

**Recusada em 2026-08-24 pelo planejador, por duplicata de `OP-312`.** O deadlock de tres
atores e a consequencia completa do mesmo defeito ja medido: a guarda montador/executor roda
antes da excecao `devolvida -> reivindicada` e o despertar oferece a ordem que a transicao
recusa. A reproducao de `T-083` deve ser preservada junto de `OP-312`.
