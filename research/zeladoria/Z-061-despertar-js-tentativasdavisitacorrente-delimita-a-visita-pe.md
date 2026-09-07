---
id: Z-061
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: despertar.js
origem: T-078 (despertar de sub-agente-1-ab em 2026-09-07, ordem null por montagem em curso de agente-1)
ator_fechamento: agente-2
op: OP-667
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# Z-061 — despertar.js: tentativasDaVisitaCorrente delimita a visita pela linha vizinha de outro estado e nao pelo evento que entrou no estado, entao as 8 tentativas de T-078 (todas em montando_contexto, 3 visitas, 13 dias) contam como uma so visita: barrados=3 e bateram=4 contra ATORES_ANTES_DE_ESCALAR=2

## O que esta errado

`tentativasDaVisitaCorrente` (`research/ferramentas/despertar.js:433-445`) so reinicia a
visita (`visita = []`, linha 441) quando encontra uma linha de `tentativas.jsonl` cujo
`estado` e **diferente** do consultado. Uma tarefa cujas tentativas registradas estao todas
sob o mesmo nome de estado nunca reinicia a contagem, por mais visitas que o ledger prove —
e `tentativas.jsonl` nao tem timestamp, entao a linha vizinha e a unica fronteira que a
funcao enxerga.

**Medido em `T-078` hoje, nao inferido.** As 8 linhas de
`research/tarefas/T-078/tentativas.jsonl` estao **todas** em `montando_contexto`:

```
{"ator":"agente-1","estado":"montando_contexto"}
{"ator":"agente-3","estado":"montando_contexto"}
{"ator":"agente-2","estado":"montando_contexto","recusa":true}
{"ator":"agente-1","estado":"montando_contexto","recusa":true}
{"ator":"agente-1","estado":"montando_contexto"}
{"ator":"agente-2","estado":"montando_contexto"}
{"ator":"sub-agente-2-c","estado":"montando_contexto"}
{"ator":"sub-agente-1-ab","estado":"montando_contexto","recusa":true}
```

A cadeia de eventos prova **tres** visitas distintas a `montando_contexto`, com duas saidas
completas entre elas:

| evento | instante | aresta |
|---|---|---|
| `000003` | 2026-08-25T03:05:32Z | `contexto_pendente -> montando_contexto` (visita 1) |
| `000004` | 2026-08-25T03:20:28Z | `montando_contexto -> contexto_pronto` (sai) |
| `000007` | 2026-08-25T22:48:40Z | `contexto_pendente -> montando_contexto` (visita 2) |
| `000008` | 2026-08-27T02:35:58Z | `montando_contexto -> bloqueada` (sai) |
| `000010` | 2026-09-07T22:04:50Z | `contexto_pendente -> montando_contexto` (visita 3, corrente) |

Entre a visita 2 e a visita 3 a tarefa passou por `bloqueada` e `contexto_pendente`
(eventos `000008` e `000009`) — andou de verdade, duas vezes, e mesmo assim nenhuma
tentativa foi podada.

Reproduzido com copia **verbatim** das linhas 433-457 de `despertar.js` sobre
`research/tarefas/T-078` e `estado = "montando_contexto"`:

```
visita corrente (linhas): 8
barrados: [ 'agente-2', 'agente-1', 'sub-agente-1-ab' ] size= 3
bateram : [ 'agente-1', 'agente-3', 'agente-2', 'sub-agente-2-c' ] size= 4
```

`ATORES_ANTES_DE_ESCALAR = 2` (`despertar.js:361`). Logo, hoje, `T-078` esta ao mesmo tempo
**murada** (`bateram.size >= 2`, servida so depois de toda a fila servivel) e **esgotada**
para qualquer ator ja barrado — sustentado por recusas de 25/ago e 27/ago que duas transicoes
de saida ja deviam ter apagado.

**Isto e residuo do conserto de `OP-268`.** Aquele achado se declarou falseavel exatamente
assim: *"se a contagem passar a ser delimitada pela visita corrente — as tentativas
posteriores ao ultimo evento que entrou no estado atual — este achado morre"*. `OP-268` foi
encerrada com um **proxy** (a linha vizinha de outro estado), nao com a fronteira ancorada no
evento que ela mesma nomeou; o proxy so funciona quando a tarefa acumula tentativas em mais
de um estado. `T-078` e o contraexemplo: 3 visitas, 13 dias, zero podas. O comentario de
`Z-021` em `despertar.js:415-421` promete a semantica de VISITA e entrega a de VIZINHANCA.

Nao confundir com `OP-625` (aberta), que mede coisa diferente: la o defeito e a
**deduplicacao por ator** dentro de uma visita; aqui e a **delimitacao** da visita.

Falseavel: se `tentativasDaVisitaCorrente` passar a cortar pelo instante do ultimo evento que
**entrou** no estado consultado, a visita corrente de `T-078` cai para as 2 linhas posteriores
a `000010` (`agente-1` sem recusa, `sub-agente-1-ab` com recusa), dando `barrados.size = 1` e
`bateram.size = 1` — ambos abaixo do teto — e este achado morre.

## O menor conserto

`tentativas.jsonl` nao tem timestamp, entao a fronteira nao pode sair so das linhas. Duas
saidas, ambas de um ato:

1. **Podar na transicao**: quem escreve o evento que **entra** num estado trunca de
   `tentativas.jsonl` as linhas daquele estado (ou grava um marcador de fronteira). Barato,
   e faz `tentativasDaVisitaCorrente` ficar correta sem mudar de forma;
2. **Carimbar a linha**: `registrarRecusa` (`despertar.js:406-413`) e a escrita de tentativa
   passam a gravar `em` (ISO), e `tentativasDaVisitaCorrente` descarta o que for anterior ao
   `ocorrido_em` do ultimo evento de entrada no estado. Preserva o historico; exige ler os
   eventos, que a funcao hoje nao le.

A (2) e a fronteira que `OP-268` nomeou e nao foi implementada. Se o conserto nao couber num
ato, promova — o achado alcanca toda tarefa que reentra num estado sem registrar tentativa em
outro.
