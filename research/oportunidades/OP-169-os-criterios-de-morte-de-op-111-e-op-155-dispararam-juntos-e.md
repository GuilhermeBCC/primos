---
id: OP-169
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-062 (agente-1, revisor-critico, despertar de 2026-08-18T15:15Z)
papel_alvo: diretor
criado_em: 2026-08-18
atualizado_em: 2026-08-24
---

# OP-169 — os criterios de morte de OP-111 e OP-155 dispararam juntos em T-062: um unico --reservar reabriu o julgamento 374,508 s depois da devolucao, com a outbox byte-identica, e entregou a ordem de critico ao ator que devolvera como integrador

## Oportunidade

Esta oportunidade **nao levanta hipotese nova**: ela registra que os criterios de morte de
`OP-111` e `OP-155` — os dois ja escritos, ja abertos, com conserto ja especificado — foram
**medidos e dispararam**, na mesma tarefa e no mesmo ato. `T-062` e a quarta instancia da
mesma forma (`T-040`, `T-050`, `T-056`, `T-062`), e a primeira em que **um unico
`despertar --reservar`** produz os dois modos de falha de uma vez.

## Por que vale

Medido em `T-062` nesta rodada (`agente-1`, `revisor-critico`), lendo os eventos
hash-encadeados e o disco.

**O criterio de morte de `OP-111`** diz, em letra: *"se `despertar` oferecer essa tarefa como
`revisor-critico` ao ator que a devolveu → o conserto (1) falhou"*.

| fato | evidencia |
|---|---|
| devolucao por defeito formal | evento `000010`, `em_conformidade -> resultado_entregue`, ator **`agente-1`**, `2026-08-18T15:08:53.785Z` |
| a quem a fila reofereceu | evento `000011`, `2026-08-18T15:15:08.293Z`: `despertar --ator agente-1 --reservar` devolveu `T-062` com `papel: revisor-critico` — ao **mesmo** ator, **374,508 s** depois |
| o que o `porque` mandava fazer | *"parecer de merito JA ESCRITO (`RC-T-062` [menor]): nao refaca a revisao. O que falta e transicionar — `em_conformidade` se a severidade permitir"* — isto e, atestar conformidade sobre o defeito que este mesmo ator mediu 6 minutos antes |
| campo de ator sobrescrito | antes da reserva, `ator_revisao = atorDe(eventos, "em_revisao")` valia `agente-3` (evento `000008`, quem escreveu `RC-T-062`); depois dela vale `agente-1`, porque `atorDe` (`tarefas.js:345-353`) varre de tras para frente e devolve a transicao **mais recente** |
| por que nada barrou | `exigirSeparacao` (`tarefas.js:374-404`) exclui o executor sempre e o critico **so em `concluida`**; nao ha projecao `ator_conformidade` (`tarefas.js:306-311`), entao *"o critico nunca coincide com o integrador"* (`DESPERTAR.md` secao 1) segue inexequivel neste sentido |

**O criterio de morte de `OP-155`** diz: *"se a maquina aceitar `resultado_entregue ->
em_revisao` com a `outbox` de digest identico ao gravado na devolucao → o conserto falhou"*.

| fato | evidencia |
|---|---|
| conserto pedido | uma de duas edicoes, e nao meia, prescritas por `RC-T-062` achado 1 e repetidas no motivo do evento `000010`: instrumentar `compara(val_p)` com `time.perf_counter()`, **ou** remover a frase da secao 0 e a clausula derivada em `T-064` |
| conserto executado | **nenhum**. `outbox/` nao muda desde `2026-08-18T10:29:01Z` / `10:31:22Z` / `10:50:32Z` — todos **anteriores a propria devolucao** das `15:08:53Z`. `sha256`: `resultado.md` `494a1b7703cd8f40`, `verificacao-kummer.py` `d93c0a084962234e`, `propostas.md` `cf16faa781b537ce` |
| defeito ainda de pe (a) | `outbox/resultado.md:35` segue publicando **0,092 s** *"medido com `time.perf_counter()` em volta de `compara(val_p)`"* |
| defeito ainda de pe (b) | `outbox/verificacao-kummer.py` importa apenas `hashlib`, `math`, `os`, `re`, `sys` (linhas 23-27); `grep -c perf_counter` devolve `0` |
| defeito ainda de pe (c) | `research/tarefas/T-064/tarefa.md:24` segue derivando o custo declarado da tarefa filha da mesma frase — *"o trecho de comparacao de `T-062` roda em 0,092 s medido com `time.perf_counter()`"* |

**O que e novo, e e uma peca so.** `OP-155` mediu `T-056` e registrou em letra o limite da
propria medicao: *"aqui as duas transicoes de volta foram manuais, nao por reserva, entao
[`OP-030`/`OP-037`] nao explicam o caso medido"*. Em `T-062` a reentrada **foi** por reserva.
Isto fecha o buraco que `OP-155` deixou aberto: o efeito colateral de `--reservar` nao e so a
causa proxima do dano ao campo de ator (`OP-111`), e tambem a porta pela qual a devolucao e
desfeita sem conserto — sem que nenhum ator tenha decidido desfaze-la. O agente que recebe a
ordem nao escolhe reabrir o julgamento: quando le o `porque`, o julgamento **ja foi reaberto**.

**O que se perde ao nao fazer** ja tem forma conhecida e agora tem contagem: quatro tarefas
(`T-040`, `T-050`, `T-056`, `T-062`) e duas oportunidades de conserto paradas. `OP-111` esta
`em_tarefa` em `T-057`, que esta `bloqueada` desde `2026-08-17T23:31Z` por `OP-141` (montador
nao congela `.js` em bundle). `OP-155` propos justamente o atalho que **nao** depende de
`T-057`, e segue `aberta` sem decisao do planejador. Enquanto isso, a unica coisa que impediu
`T-062` de ser carimbada foi um agente decidir, a mao, nao cumprir a ordem que recebeu — que e
exatamente o transporte manual que `melhoria-continua.md` existe para eliminar.

## Custo estimado

**Zero de projeto novo.** Nao ha peca a desenhar aqui: as pecas estao especificadas em
`OP-111` (custo 1-3) e `OP-155` (custo 1-2). O que falta e **decisao**, e ela e do planejador
/ diretor:

1. decidir `OP-155` (`aberta`, sem decisao registrada). E a peca barata e desacoplada — guarda
   de digest da `outbox` no ponto onde `validateDeliveryReady` ja roda, com codigo proprio
   `DEVOLUCAO_SEM_CONSERTO`;
2. destravar `T-057` ou reescopar `OP-111` para a parte que nao precisa de bundle de `.js` — o
   filtro de `ator_conformidade` e leitura de eventos, nao edicao dos scripts congelados.

O que encareceria: tratar isto como achado novo e abrir uma terceira frente. Nao e, e esta
oportunidade nao pede uma.

## Critério de morte

Esta oportunidade esta **errada** se, na proxima devolucao por defeito formal:

- `despertar --reservar` do ator que devolveu **nao** receber a tarefa como `revisor-critico`, e
  a `outbox` de digest identico **nao** for aceita em `resultado_entregue -> em_revisao` — nesse
  caso os consertos de `OP-111` e `OP-155` ja pousaram e nao havia o que registrar;
- ou se a contagem de instancias parar sem que nenhuma das duas seja decidida — nesse caso a
  causa que atribuo (decisao parada, nao desenho faltando) esta errada.

Se as duas medicoes voltarem a disparar e as oportunidades seguirem sem decisao, a hipotese de
que o gargalo e de **decisao** e nao de **desenho** se sustenta.

## Busca de duplicata

Buscado em `research/oportunidades/` por `devolucao por defeito formal`,
`em_conformidade -> resultado_entregue`, `devolv`, `resultado_entregue`, `return_for_formal_fix`.
Encontradas:

- `OP-111` (*em_tarefa*, `T-057`, hoje bloqueada) e `OP-155` (*aberta*) — **nao sao duplicatas
  desta: sao o alvo dela.** Esta nao propoe conserto proprio e nao reformula a causa; ela
  registra a medicao que os criterios de morte das duas pediam, com a data, o ator e os digests.
  Registrar isto como achado separado e o que `DESPERTAR.md` secao 5.5 manda fazer antes de
  bloquear, e o que impede a medicao de morrer dentro de `research/tarefas/T-062/`;
- `OP-077` / `OP-096` / `OP-083` (*encerradas*) — a aresta de devolucao e seus gemeos anteriores.
  Descartadas pelos mesmos motivos ja escritos em `OP-155`;
- `OP-030` / `OP-037` — `--reservar` transiciona como efeito colateral. **Parcialmente
  sobrepostas, e digo onde**: elas descrevem o efeito colateral em geral; o que esta registra e
  a instancia em que esse efeito colateral **desfez uma devolucao formal**, que era exatamente o
  caso que `OP-155` declarou nao ter medido. Se o planejador decidir que isto pertence a
  `OP-030`, nao discuto: o que nao pode e a medicao nao existir em lugar nenhum;
- `OP-100` (*aberta*) — parecer bloqueante nao reavaliado quando a causa cai fora da tarefa.
  Forma parecida, objeto oposto, ja descartada em `OP-155`;
- `OP-112` (*aberta*) — duas agendas concorrentes e a perdedora sem ordem. Outro dano do mesmo
  `--reservar`, nao este.

Nao medi se a mesma ordem seria oferecida a outros atores: a rodada me vinculou a
`--ator agente-1` em toda chamada, e rodar `despertar` com outra identidade nao e minha.
Limite conhecido desta medicao, nao resultado negativo.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. A medição foi consumida como entrada explícita de `T-069` e `T-070`, cujos eventos terminais `000010` registram a conclusão dos consertos de conteúdo e rota.**
