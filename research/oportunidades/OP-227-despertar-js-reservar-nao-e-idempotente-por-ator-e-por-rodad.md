---
id: OP-227
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: encerrada
origem: T-073, montagem de agente-1 em 2026-08-20
papel_alvo: diretor
criado_em: 2026-08-19
atualizado_em: 2026-08-19
---

# OP-227 — despertar.js --reservar nao e idempotente por ator e por rodada: duas chamadas do mesmo agente-1 no intervalo de 37s reservaram T-072 e T-073, e a proibicao de encadear ordem so existe como prosa em DESPERTAR.md secao 7

## Oportunidade

`despertar.js` linhas 556-565 executa a transicao de reserva sempre que `--reservar` esta
presente e `ordem.proximo_estado` existe, sem consultar se o mesmo `--ator` ja reservou uma
ordem na mesma rodada — logo duas invocacoes seguidas do mesmo ator reservam duas tarefas
diferentes, e a regra "uma rodada, uma ordem" de `DESPERTAR.md` secao 7 nao tem gate nenhum
atras dela.

Medido, e o defeito e meu: montando `T-073` em 2026-08-20 rodei
`npm run research:despertar -- --ator agente-1 --reservar`, li so o `tail` da saida (que traz
`oportunidades` e `recusadas`, nao a ordem), corri um despertar de inspecao sem `--reservar`
para ver o topo, li nele `"estado_atual": "criada"` e conclui que a reserva nao pegara. Rodei
`--reservar` de novo. Os dois eventos existem e foram lidos por
`grep -n "estado_anterior|estado_destino|^ator|^motivo|ocorrido_em" research/tarefas/T-07*/eventos/000002-tarefa-transicao.md`:

| tarefa | ocorrido_em | transicao | ator | motivo gravado |
|---|---|---|---|---|
| `T-072` | 2026-08-20T02:05:35.280Z | `criada` -> `contexto_pendente` | `agente-1` | despertar de agente-1: tarefa nova, sem contexto |
| `T-073` | 2026-08-20T02:06:12.217Z | `criada` -> `contexto_pendente` | `agente-1` | despertar de agente-1: tarefa nova, sem contexto |

**37 segundos, um ator, duas tarefas reservadas, trabalho feito em uma.** `T-072` carrega
agora um evento assinado por `agente-1` que nao corresponde a trabalho nenhum.

A leitura do topo tambem nao mentiu: o despertar de inspecao mostrou `T-073` em `criada`
porque `T-072`, ja avancada, tinha saido da faixa de topo — a saida estava certa e a unica
coisa que faltava era ela dizer que a rodada ja tinha uma ordem reservada por esse ator.

## Por que vale

E o mecanismo de `DESPERTAR.md` secao 2, o caso `T-033`, com uma volta a menos: la tres
agendas simultaneas empurraram uma tarefa por tres degraus em 2,917s, cada `--reservar`
avancando um; aqui um unico ator empurra duas tarefas distintas por um degrau cada. A
correcao de `T-033` foi cirurgica e certa — `proximo_estado: null` nos degraus de veredito,
para que reservar nunca vire julgar. Ela nao cobre este caso, porque `criada -> contexto_pendente`
E degrau de trabalho e reservar ali esta certo; o que esta errado e reservar DUAS VEZES.

O custo imediato e um rastro falso: quem ler os eventos de `T-072` vera `agente-1` movendo a
tarefa e nao encontrara trabalho correspondente. O custo composto e a separacao de atores, que
`DESPERTAR.md` secao 1 diz ser "de codigo, e nao so de conduta": tres das protecoes ja
migraram de conduta para gate, e esta continua sendo so prosa — a secao 7 pede que o agente
nao encadeie, e nada alem da disciplina dele impede.

Ao nao corrigir, perde-se a unica coisa que separa este fluxo de um fluxo com um agente so:
a garantia de que o registro de quem tocou o que corresponde a quem trabalhou no que.

## Custo estimado

Baixo, e a forma mais barata provavelmente nao e um lock. Ha ao menos duas rotas, e a escolha
e do diretor:

1. **recusar a segunda reserva do mesmo ator no mesmo dia logico** — `registrarTentativa` ja
   grava tentativa por ator na pasta da tarefa (`despertar.js:553-555`), entao o vocabulario
   de "este ator ja passou por aqui" existe; falta o simetrico do lado da reserva;
2. **tornar a reserva visivel na saida** — devolver no topo do JSON o que foi reservado nesta
   invocacao, de modo que um agente que releia nao possa confundir "ordem servida" com
   "ordem reservada". Isso nao impede o encadeamento deliberado, so o acidental.

A rota 1 mexe em politica de fila e precisa decidir o escopo da janela (rodada? dia? lease?),
e por isso vai ao `diretor` e nao direto a uma tarefa de conserto.

## Critério de morte

Com a mudanca em vigor, rodar `despertar.js --ator <A> --reservar` duas vezes seguidas contra
uma raiz de tarefas sintetica com pelo menos duas tarefas em `criada`. A tarefa derivada
FALHA se a segunda chamada ainda transicionar uma segunda tarefa — isto e, se os eventos
`000002` de duas tarefas distintas voltarem a trazer `ator: <A>` na mesma janela. Falha
tambem, com o sinal oposto, se a primeira chamada deixar de reservar: uma reserva por rodada
e o alvo, zero nao e.

## Busca de duplicata

`grep -rl "reservar" research/oportunidades/*.md` devolve **39 arquivos**, e li os dois vizinhos
que o titulo aponta como proximos. Os dois estao `encerrada` e os dois sao o caso `T-033`:

- `OP-030` — *"despertar --reservar transiciona sem conferir o artefato do papel anterior:
  T-033 fechou em 2,9s sem nenhum parecer de merito"*. Tres atores distintos, UMA tarefa, tres
  degraus da mesma escada;
- `OP-037` — mesmo caso, e ela propria se encerrou como duplicata de `OP-030` e `OP-035`.

**O eixo aqui e o outro.** `OP-030` mede varios atores empurrando uma tarefa; esta mede UM ator
reservando DUAS tarefas. O conserto de `OP-030` (`proximo_estado: null` nos degraus de veredito)
esta em vigor e nao alcanca este caso, porque `criada -> contexto_pendente` e degrau de trabalho
e a primeira reserva estava certa. `OP-101` e sobre ordem entre montar e transicionar, e `OP-072`
sobre quantos atores distintos uma tarefa exige — nenhuma das duas e esta. Nao encontrei duplicata.

## Evidencia consolidada em 2026-08-25

`OP-267` mediu a mesma causa e o mesmo efeito em uma segunda ocorrencia: duas chamadas de
`--reservar` por `agente-3` serviram `T-079` e `T-080`, deixando a primeira tarefa
`reivindicada` sem execucao correspondente. Seu criterio de morte e o mesmo deste documento:
a segunda reserva consecutiva do mesmo ator nao pode avancar outra tarefa. A ocorrencia fica
preservada aqui e `OP-267` deixa de ocupar uma linha independente.

## Decisão

**Encerrada em 2026-08-26 junto com `OP-327`.** A causa não exigia relógio de rodada: a
faixa `criada` precedia `contexto_pendente`, portanto a segunda reserva preferia abrir outra
tarefa. A ordem foi invertida; agora a reserva seguinte continua a montagem já iniciada.

Verificação: `node --test --test-name-pattern "OP-227 e OP-327"
research/testes/operacao.test.js` passou com 1 teste e 0 falhas. Com duas tarefas criadas,
a primeira reserva toca `T-227`, a segunda leva a mesma tarefa a `montando_contexto`, e
`T-228` conserva somente o evento de criação.
