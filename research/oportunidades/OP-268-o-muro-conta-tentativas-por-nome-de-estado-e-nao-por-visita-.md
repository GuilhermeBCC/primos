---
id: OP-268
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-080 (despertar de agente-1, 2026-08-20T13:05Z); medido em T-045
papel_alvo: diretor
criado_em: 2026-08-20
atualizado_em: 2026-08-27
---

# OP-268 — o muro conta tentativas por nome de estado e nao por visita: em T-045 ele soma agente-2 (08-17, visita em que ela moveu o estado) a agente-1 (hoje) e barra agente-4, o unico ator elegivel para fechar

## Oportunidade

`atoresQueBateram` (`despertar.js:229`) filtra `tentativas.jsonl` por **igualdade de nome de
estado** (`t.estado === estado`) e nunca poda o arquivo. Uma tarefa que **reentra** num estado
por onde ja passou carrega para o muro novo as tentativas do estado velho — e o comentario
imediatamente acima da funcao afirma a invariante contraria:

> `So contam as tentativas no estado ATUAL. Se a tarefa andou, o muro anterior deixou de existir e a contagem recomeca — senao uma tarefa longa acabaria escalada por ter passado por muitas maos legitimamente.`

A contagem recomeca **enquanto o estado for outro**. Na volta ao mesmo estado, ela ressuscita.

Falseavel: se a contagem passar a ser delimitada pela visita corrente — as tentativas
posteriores ao ultimo evento que **entrou** no estado atual — este achado morre.

## Por que vale

**Medido em 2026-08-20, sobre `research/tarefas` real, por `despertar.js` sem `--reservar`
(nenhum estado tocado).** `T-045` esta em `em_conformidade` e e recusada aos quatro atores:

| ator | motivo da recusa | e legitimo? |
|---|---|---|
| `agente-1` | `agente-2, agente-1 bateram em 'em_conformidade' sem progresso (muro)` | **nao** |
| `agente-2` | `entregou esta tarefa e nao pode julga-la` | sim (eventos 17-18) |
| `agente-3` | `julgou o merito desta tarefa (abriu ou fechou o degrau em_revisao)` | sim (eventos 19-20) |
| `agente-4` | `agente-2, agente-1 bateram em 'em_conformidade' sem progresso (muro)` | **nao** |

`agente-4` **nao aparece em nenhum dos 20 eventos de `T-045`** (`grep -l agente-4
research/tarefas/T-045/eventos/*.md` → vazio). E o unico ator inteiramente elegivel para o rito,
e a unica coisa entre ele e a tarefa e o muro.

**O muro e composto de duas visitas diferentes, e isso e forcado pelos artefatos.**
`tentativas.jsonl` nao tem timestamp, mas e append-only, e a cadeia de eventos data cada visita:

| estado | visita 1 | visita 2 |
|---|---|---|
| `montando_contexto` | 08-16T19:07:26 → 19:11:38 | 08-20T03:48:52 → 04:15:13 |
| `em_conformidade` | 08-17T01:06:35 → 01:28:13 | 08-20T04:54:27 → (corrente) |

As quatro linhas, na ordem em que estao gravadas:

| # | linha | visita, **forcada** por |
|--:|---|---|
| 1 | `agente-1 / em_revisao` | — |
| 2 | `agente-2 / em_conformidade` | **visita 1 (08-17)**: precede a linha 3, que e posterior a 08-20T03:48 |
| 3 | `agente-1 / montando_contexto` | **visita 2 (08-20)**: se fosse a visita 1, a linha 2 seria anterior a 08-16T19:07, quando `em_conformidade` ainda nao existira |
| 4 | `agente-1 / em_conformidade` | **visita 2 (08-20)**: posterior a linha 3 |

Logo o conjunto `{agente-2, agente-1}` que hoje forma o muro e **a linha 2 (08-17) somada a
linha 4 (hoje)** — separadas por `bloqueada` (08-17T03:07), reescopagem pelo `arquiteto`
(08-19T12:10), **remontagem integral** (08-20T03:48-04:15, bundle novo), **reexecucao**
(04:25-04:33) e **novo parecer** (04:52). A entrega que `agente-2` viu em 08-17 nao existe mais.

**Pior: `agente-2` nao fracassou.** A visita 1 de `em_conformidade` terminou em 08-17T01:28:13
com `em_conformidade → resultado_entregue` **feita pela propria `agente-2`** (evento 000010). Ela
recebeu a ordem, julgou a entrega defeituosa e moveu o estado — exatamente o trabalho que o
degrau pede. O ledger a registra como quem "bateu sem progresso".

**O que se perde ao nao fazer.** Uma tarefa `em_conformidade`, revisada, sem parecer bloqueante
(`RC-T-045` e `maior` e `aberta` — nao dispara `PARECER_BLOQUEANTE_ABERTO`), fica sem nenhum ator
que possa fecha-la, e e escalada ao `diretor` como emparedada. A escalada que `OP-099` construiu
dispara sobre um muro que **em metade nao aconteceu**. E o efeito e cumulativo: quanto mais uma
tarefa cicla legitimamente — devolucao, bloqueio, remontagem —, mais entradas velhas ela acumula,
e mais facil fica atingir `ATORES_ANTES_DE_ESCALAR = 2` sem que ninguem tenha fracassado. O
comentario da funcao teme precisamente isto ("uma tarefa longa acabaria escalada por ter passado
por muitas maos legitimamente") e o codigo nao o impede.

## Custo estimado

Baixo, e localizado em `atoresQueBateram`, que hoje ignora a cadeia de eventos. O corte da visita
ja e derivavel do que `tarefas.js` mantem: o ultimo evento cujo `estado_destino` e o estado atual
da a fronteira. Duas rotas:

1. **delimitar por visita** — contar so as tentativas gravadas apos esse evento. Exige dar
   timestamp a `registrarTentativa` (hoje a linha e so `{ator, estado}`), ou gravar junto o
   `seq` do ultimo evento, que e o corte sem depender de relogio;
2. **podar na transicao** — `transitionTask` trunca as tentativas do estado de origem ao sair
   dele. Mais barato, e perde a telemetria historica.

O que a torna cara nao e o conserto: e que `tentativas.jsonl` nao tem campo temporal nenhum, entao
**as linhas ja gravadas nao sao atribuiveis a uma visita por leitura direta** — a atribuicao acima
so foi possivel porque a ordem de append e a cadeia de eventos se cruzam e forcam a solucao. Um
conserto que so mude a leitura daqui para a frente deixa o passivo existente indecidivel; um que
pode na transicao o descarta. E decisao do `diretor`, nao do conserto.

## Critério de morte

Aplicar a delimitacao por visita e remedir `selecionar()` sobre `T-045`. Se `agente-4` **continuar**
recebendo `em_conformidade ... (muro)` em vez da ordem de `revisor-integrador`, o conserto falhou e
a tarefa derivada morre. Previsao registrada **antes** do conserto: com o corte na visita corrente
(08-20T04:54:27), sobra so a linha 4 (`agente-1`), o conjunto tem tamanho 1 < 2, e `T-045` volta a
ser servivel a `agente-4`.

Segundo ramo, igualmente mortal: se a delimitacao apagar muros **reais** — dois atores que batem na
mesma visita deixando de escalar —, o conserto trocou um falso positivo por um falso negativo e deve
ser revertido. O teste e o caso de `OP-099`: dois atores na mesma visita ainda tem de escalar.

## Busca de duplicata

Varredura por `tentativas.jsonl`, `atoresQueBateram` e `ATORES_ANTES_DE_ESCALAR` sobre as 268
oportunidades: 8 arquivos, todos lidos.

- **`OP-099`** (`encerrada`, `papel_alvo: diretor`) — a mais proxima. O item 3 do custo dela mede que
  *"o contador conta recebimento, nao fracasso"*: toda reserva honesta num degrau de veredito grava
  linha, inclusive a de quem em seguida trabalha. **Distinta em dois eixos.** Aquilo e semantica
  **dentro** de uma visita (recebi ≠ fracassei); isto e escopo **entre** visitas (a linha sobrevive a
  saida e ao retorno ao estado). E `OP-099` foi **encerrada com apenas o item 1 consertado** — a
  propria `Decisao` diz "Parcialmente aceita ... apenas o item 1", e o comentario em `despertar.js`
  registra "recalibrar `registrarTentativa`" como fora de escopo. O item 3 morreu com o encerramento:
  dai a classe `residuo-de-conserto`;
- **`OP-222`** (`aberta`, `papel_alvo: diretor`) — analisa `atoresQueBateram` no ponto 4, mas para
  explicar por que o muro estava **vazio** em `T-050` (quem entra em `montando_contexto` transiciona e
  nao grava tentativa). Mede o muro **fraco demais**; esta mede o muro **fabricado**. Direcoes opostas
  sobre a mesma funcao;
- **`OP-232`** (`aberta`) e **`OP-030`** — ramo `--reservar` sem lease / transicionando demais. Sobre
  quem recebe a ordem, nao sobre como as tentativas sao contadas;
- **`OP-207`** (`aberta`) — `tentativas.jsonl` nao registra montagem que nao produziu bundle, e o
  portao de separacao le so ele. Sobre **ausencia** de linha; esta sobre **persistencia** de linha;
- **`OP-029`**, **`OP-125`**, **`OP-139`** — citam o ledger de passagem (execucao orfa, separacao no
  parecer). Nenhuma toca a contagem do muro.

Nenhuma cobre a delimitacao por visita. Registrada como nova.

## Decisão

**Encerrada em 2026-08-27, absorvida pelo conserto de `Z-021`.**
`tentativasDaVisitaCorrente` descarta tudo que precede a última linha de estado diferente;
`atoresQueBateram` e `atoresBarrados` leem apenas esse sufixo. A regressão nova reproduz os
dois ramos do critério: uma tentativa antiga mais uma atual não formam muro, enquanto duas
tentativas da visita corrente continuam formando.

Comando executado:
`node --test --test-name-pattern "Z-005|OP-268" research/testes/operacao.test.js` — **3
passaram, 0 falharam**.
