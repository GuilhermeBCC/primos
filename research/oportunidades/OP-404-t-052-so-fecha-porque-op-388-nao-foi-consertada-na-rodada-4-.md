---
id: OP-404
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-052, ordem de revisor-integrador servida a agente-3 em 2026-08-25 apos a rodada 4
papel_alvo: diretor
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# OP-404 — T-052 so fecha PORQUE OP-388 nao foi consertada: na rodada 4 os tres atores estao esgotados para em_conformidade -> concluida (agente-1 executor 000031-000032, agente-2 os dois degraus de merito 000033-000034, agente-3 executor da rodada 1 e critico da rodada 2), e em_conformidade nao alcanca bloqueada — consertar OP-388 sem abrir saida troca a violacao por tarefa insolvel

## Oportunidade

`T-052` esta em `em_conformidade` e **nenhum dos tres atores da agenda pode leva-la a
`concluida` sem violar a separacao de papeis** — a passagem que hoje existe e exatamente o
defeito que `OP-388` mede, e conserta-lo sem abrir uma saida deixa a tarefa insolvel, porque
`em_conformidade` nao alcanca `bloqueada`.

Medido em 2026-08-25, cadeia de 34 eventos, quatro rodadas. Recusa por ator, na aresta
`em_conformidade -> concluida`:

| ator | papel incompativel em T-052 | eventos | onde e recusado |
|---|---|---|---|
| `agente-1` | executor da rodada 4 | `000031`-`000032` | codigo (`tarefas.js:491`) |
| `agente-2` | abriu **e** fechou o degrau de merito da rodada 4 | `000033`-`000034` | codigo (`tarefas.js:497`) |
| `agente-3` | executor da rodada 1 **e** critico da rodada 2 (`RC-T-052-r2`) | `000008`-`000010`, `000019`-`000020` | **so a norma** — `DESPERTAR.md` §1 |

Reproduzivel, sem escrita, com o proprio despertar:

```
node research/ferramentas/despertar.js --ator agente-1   # T-052 em recusadas: "entregou esta tarefa e nao pode julga-la"
node research/ferramentas/despertar.js --ator agente-2   # T-052 em recusadas: "julgou o merito ... aguarda terceiro ator"
node research/ferramentas/despertar.js --ator agente-3   # ordem: T-052 / revisor-integrador
```

`agente-3` e servido porque `atorDe` resolve `executor` e `juizesDeMerito` **so na rodada
mais recente** — o defeito de `OP-388`. Isto e, a unica razao pela qual `T-052` ainda e
fechavel e um defeito aberto.

**O achado proprio, que nao esta em `OP-386` nem em `OP-388`:** as duas medem a guarda que
*deixa passar quem nao devia*. Nenhuma mede o que acontece **depois do conserto**. Com
`atorDe` corrigido para varrer todas as rodadas, `agente-3` passa a ser recusado pelas mesmas
portas, o conjunto de atores elegiveis fica **vazio**, e `T-052` nao tem para onde ir:
`NEXT.em_conformidade` e `{concluida, falhou, cancelada}` (`tarefas.js:45`, `em_conformidade`
e o ultimo de `STATES`) mais `devolvida` (`tarefas.js:94`). `bloqueada` **nao** esta la, entao
a saida de `DESPERTAR.md` §5.5 — registrar achado e bloquear — nao existe nesta aresta.
Das quatro saidas: `concluida` e `devolvida` sao os atos que a separacao recusa, `falhou` e
veredito de merito (papel do critico, nao do integrador) e `cancelada` e ato de `diretor`.

Correcao a `OP-388`, medida: ela afirma *"nenhuma saida legal existe de em_conformidade alem
de concluida e devolvida"*. Sao quatro, nao duas — `falhou` e `cancelada` tambem sao legais.
A conclusao pratica dela nao muda, porque nenhuma das duas cabe no papel de integrador, mas a
enumeracao esta errada e quem for consertar a maquina lera a lista.

## Por que vale

`OP-388` esta aberta e roteada a `revisor-integrador`. Consertada isoladamente — que e a
leitura natural do texto dela — ela **converte uma violacao de separacao numa tarefa
permanentemente insolvel**, e a agenda descobre isso na primeira rodada apos o conserto, com
tres agentes gastando turnos numa tarefa sem saida. E o modo de falha que `OP-322` ja mediu na
aresta `devolvida -> reivindicada`, agora na aresta terminal, onde e pior: `devolvida` tem
tres sucessores laterais e `em_conformidade` nao tem nenhum.

Nao fazer custa: o conserto de `OP-388` entra sem a peca que o torna seguro, e `T-052` — que
ja consumiu quatro rodadas e seis atores-rodada — trava.

## Custo estimado

Baixo para a decisao, medio para a maquina. A decisao de `diretor` sobre `T-052` e uma
transicao. A peca de maquina e uma aresta nova (`em_conformidade -> bloqueada`, na forma
lateral que `devolvida` ja tem em `tarefas.js:95`) mais o criterio de quando ela vale — que e
o que `OP-322` deixou sem decidir e o que o comentario de `tarefas.js:519-523` declara como
limite conhecido: *"exigiria decidir o que fazer quando o critico da volta anterior e o unico
ator restante, e isso nao foi medido"*. Agora foi.

## Criterio de morte

Falseavel de duas maneiras, e qualquer uma mata esta oportunidade:

1. **Algum ator existente passa.** Rodar a transicao `em_conformidade -> concluida` de
   `T-052` com `agente-1` e com `agente-2` e alguma delas nao lancar `SEPARACAO_VIOLADA` nem
   `QUORUM_INSUFICIENTE`. Entao o conjunto elegivel nao esta vazio e nao ha deadlock.
2. **A norma nao recusa `agente-3`.** Se `DESPERTAR.md` §1 nao exclui o executor de uma
   rodada anterior e o critico de uma rodada anterior do papel de integrador na MESMA tarefa,
   entao `agente-3` e elegivel, `OP-388` nao tem objeto, e esta tampouco.

Contra-controle: se um quarto ator (`arquiteto`, `codex-root`, que ja aparecem nos eventos
`000005`, `000013`, `000021`-`000023`) contar como ator de agenda para esta aresta, o
conjunto nao esta vazio — mas entao a resposta e escrever isso, porque hoje o despertar so e
disparado para `agente-1`, `agente-2` e `agente-3`.

## Busca de duplicata

Buscado em `research/oportunidades/` por `esgot|exaur|deadlock|sem ator elegivel|nenhum ator`
(15 arquivos) e lidas as tres candidatas reais:

- **`OP-388`** (aberta, mesma tarefa, mesmo dia): mede que as guardas **deixam passar**
  `agente-3`. Nao mede o conjunto elegivel apos o conserto, e sua tabela para na rodada 3 —
  a rodada 4 (`000029`-`000034`) nao existia quando foi escrita. Complementar, nao duplicata;
- **`OP-386`** (aberta, mesma tarefa): sustenta o conflito em `outbox/AVAL-RC-T-052-r2`, que
  `OP-388` ja corrigiu como sendo residuo fora da allowlist. Nao toca em esgotamento;
- **`OP-322`** (`estado: recusada`): deadlock de tres atores, mesmo formato de tabela, mas em
  `T-083`, na aresta `devolvida -> reivindicada`, e com causa distinta (ordem dos `throw` em
  `exigirSeparacao`). Foi recusada; esta e outra aresta e outra causa.

## Decisão

**Encerrada por absorcao em 2026-08-25.** O esgotamento de atores de `T-052` foi
incorporado a `OP-354`, causa-raiz anterior da aresta ausente
`em_conformidade -> bloqueada`. `OP-354` passa a acompanhar obrigatoriamente `OP-220`; nao
ha segundo conserto nem tarefa separada para esta ocorrencia.
