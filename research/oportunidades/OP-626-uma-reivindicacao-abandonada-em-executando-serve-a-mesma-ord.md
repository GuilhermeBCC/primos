---
id: OP-626
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: sem_desfecho
origem: dono
destino: tarefa
papel_alvo: agente-cientifico
criado_em: 2026-09-06
atualizado_em: 2026-09-07
---

# OP-626 — uma reivindicacao abandonada em executando serve a mesma ordem a todo ator para sempre: medidas 39 de 40 rodadas com ator inedito servindo T-127, zero degraus de lab alcancados, porque OP-514 desligou o muro nessa faixa e o contador segue calculado e nao usado

## Oportunidade

`despertar.js:1111-1112`, dentro do laco `for (const faixa of PRIORIDADE)`:

```js
const bateram = atoresQueBateram(dirTarefa, tarefa.status);
const tentativasSemProgresso = bateram.size >= ATORES_ANTES_DE_ESCALAR ? [...bateram] : [];
```

O contador **e calculado e nao freia**. O comentario imediatamente acima diz por que, e a decisao e
de `OP-514`: *"este contador continua visivel na ordem para diagnostico, mas **nao vence uma aresta
atualmente servivel**"*.

**Consequencia medida:** uma tarefa parada num estado intermediario com aresta legal — tipicamente
uma reivindicacao abandonada — e servida a **todo** ator, em **toda** rodada, indefinidamente. E a
faixa fica **acima** dos degraus de bloqueio, do planejador e dos degraus de lab, entao nada abaixo
dela e alcancado.

**Enunciado falseavel:** com atores sempre ineditos — o cenario mais favoravel que existe, porque
nenhuma guarda de separacao os barra e nenhum freio por repeticao de ator pode armar — a escada
**nao avanca**.

## Por que vale

**Medido em 2026-09-06, sobre copia integral da fila real, com o codigo vivo:**

```
40 rodadas, ator INEDITO em cada uma
  39 de 40 serviram a MESMA ordem: T-127 | agente-cientifico | executando
  ordens distintas no periodo: 2
  rodadas que alcancaram um degrau de LAB: 0
  limiar do fluxo (ATORES_ANTES_DE_ESCALAR): 2
```

O gerador esta em `scratchpad` desta sessao e nao no repositorio — **isso e limite declarado, nao
artefato entregue**; a tarefa derivada tem de reproduzir por caminho proprio antes de agir.

**A instancia viva, conferida no disco:**

- `research/tarefas/T-127/tarefa.md`: `estado_operacional: executando`, `papel:
  agente-cientifico`, `classe: migracao`, `criado_em: 2026-08-31T20:51:14.923Z` — **seis dias**;
- `research/tarefas/T-127/tentativas.jsonl` tem **2 linhas**, e **zero** delas registra ator em
  `executando`. Ou seja: no repositorio real nem a telemetria existe, entao **nenhum freio poderia
  armar mesmo que houvesse um**.

**Por que isto e maior do que parecia.** Passei o dia tratando `OP-581` (o degrau de bloqueio sem
freio) como a chave dos labs. Uma revisao adversarial mediu 82 rodadas sobre a fila real e achou
**as 82 identicas com e sem aquele conserto**: o degrau 13 fica **abaixo** desta faixa e a fila
real nunca chega la. O gargalo e aqui.

**O que se perde ao nao fazer:** 47 tarefas vivas, 18 bloqueadas ha 12 dias em mediana, 8 labs
sem tarefa viva, e 133 oportunidades `aceita` sem tarefa. Nenhuma dessas filas anda enquanto uma
unica pasta em estado intermediario ocupar toda rodada de todo ator.

## Custo estimado

**Nao e "ligar o muro de volta", e quem tentar isso reintroduz `OP-514`.** Aquela oportunidade
mediu um falso positivo real: o muro disparava **sem conferir se existia transicao legal**, e a
propria ordem de escalada realimentava a contagem — medido em `T-120`, onde o dry-run
`em_revisao -> em_conformidade` retornava `ok` para dois atores enquanto o muro os escondia. A
decisao de nao frear foi bem fundamentada; o residuo e que a faixa ficou **sem freio nenhum**.

O conserto tem de distinguir as duas coisas que `OP-514` misturou:

1. **aresta servivel** — ha transicao legal para o ator corrente. Nao esconder. Isto `OP-514`
   acertou e nao se mexe;
2. **pasta que nao anda** — servida a N atores distintos e o estado nao mudou. Hoje nao ha
   tratamento nenhum, e e o que produz o 39 de 40.

Direcoes possiveis, **nenhuma medida por mim**, e a tarefa derivada deve escolher medindo:

- expirar a reivindicacao por tempo (`executando` sem transicao ha X horas volta a
  `contexto_pronto`), que e o mecanismo que `lease` ja usa noutros pontos;
- ordenar a faixa por envelhecimento em vez de por posicao fixa, de modo que a pasta parada perca
  a vez sem sair da fila;
- frear so quando o dry-run da aresta **falhar** para o ator corrente — o que respeita `OP-514`
  por construcao.

**Uma rodada de executor para medir e propor; o conserto em si pode ser maior.** Se a medicao
mostrar que a escolha certa muda norma, `zelador.md` §5 manda promover em vez de consertar.

## Orcamento

O criterio de morte nomeia **40 rodadas** de `despertar` sobre copia da fila real, duas vezes
(antes e depois do conserto). A aritmetica, com a taxa medida nesta maquina em 2026-09-06:

| item | conta | resultado |
|---|---|---|
| copia da fila real | 1 copia integral de `research/`, medida | ~60 s |
| taxa por rodada de `despertar --reservar` | 18 rodadas x 2 variantes passaram de 600 s no relogio | **~17 s/rodada** |
| 40 rodadas, uma variante | `40 x 17 s` | ~11 min |
| duas variantes (antes/depois) mais as copias | `2 x (11 min + 60 s)` | **~24 min de parede** |

**Teto declarado: 40 minutos de tempo de parede em maquina nao quiescente**, que e a condicao
real desta maquina — ha agendas e subagentes concorrendo. Nada aqui exige GPU, rede ou Ollama.

A taxa de 17 s/rodada e **piso pessimista**: ela vem de uma corrida que estourou o relogio de
600 s, entao o valor verdadeiro e menor. Se a remedicao der taxa muito diferente, a tarefa deve
declarar e seguir — o teto tem folga de mais de 60%.

## Critério de morte

A tarefa derivada **falha** se:

1. a reproducao com **40 rodadas de ator inedito** sobre copia da fila real **nao** confirmar a
   corrida de repeticao — se a maior corrida for menor que `ATORES_ANTES_DE_ESCALAR`, a premissa
   cai inteira;
2. o conserto proposto **reintroduzir** o falso positivo de `OP-514`: se um ator com transicao
   legal disponivel passar a receber escalada de diretor em vez da ordem normal, o conserto e pior
   que o defeito e a tarefa falhou;
3. depois do conserto, a mesma simulacao de 40 rodadas **continuar** sem alcancar nenhum degrau
   abaixo da faixa de execucao. O item existe para destravar o que esta abaixo; se nao destrava,
   nao serve.

## Busca de duplicata

Buscado com `rg` (nunca `grep -i -F`, por `OP-598`):

- **`OP-514`** (`encerrada`): e a decisao que **criou** este residuo, nao uma duplicata. Ela
  conserta o muro que disparava sem conferir aresta legal; esta trata do que ficou sem tratamento
  depois. Objetos opostos, e o texto acima cita a dela para que ninguem a desfaca por engano;
- **`OP-581`** (`em_tarefa`, `T-147`): freio do degrau de bloqueio. **Objeto distinto e medido
  como insuficiente** — 82 rodadas identicas com e sem ele, porque aquele degrau fica abaixo
  deste. `T-147` continua valida no proprio escopo;
- **`OP-625`**, registrada hoje por outro agente: "um ator so nunca arma o freio" no muro irmao.
  Relacionada pelo mecanismo (o limiar conta atores distintos), objeto distinto (la o problema e
  ator unico; aqui e que nao ha freio nenhum);
- `research/revisoes/`: nenhum parecer aberto cita `despertar.js:1111` nem
  `tentativasSemProgresso`.

### O que NAO se sustenta, e fica declarado

- **A revisao adversarial que originou este achado apontou `montando_contexto`; eu medi
  `executando`.** Sao estados diferentes da MESMA faixa — o laco de `PRIORIDADE` onde o contador
  nao freia — e a diferenca provavelmente e so o estado da fila no momento de cada medicao. **Nao
  reconciliei as duas**, e quem retomar deve medir de novo em vez de herdar qualquer das duas.
- **Nao sei por que `T-127` parou.** Uma reivindicacao abandonada e a explicacao mais simples, e
  nao a verifiquei nos eventos. Pode ser outra coisa, e o conserto muda conforme a causa.
- **Nao medi quantas tarefas do acervo estao neste estado.** Uma instancia nao e um levantamento.
  Se a varredura achar muitas, o item vira levantamento e cada conserto e outra coisa.
- **O gerador nao esta no repositorio.** O numero acima e reproduzivel em principio e nao em ato,
  e isso e defeito conhecido desta oportunidade — a condicao 1 de `AGENTS.md` §2.5 nao esta
  satisfeita por ela.
- **Eu sou parte interessada e meu historico nesta linha e ruim.** Nesta mesma sessao implementei
  o conserto de `OP-581` acreditando que era a chave dos labs, errei quatro vezes seguidas e
  reverti tudo depois de uma revisao adversarial. Quem julgar este item deve reconferir a medicao
  central em vez de aceita-la: sao 40 rodadas e um comando.

## Decisão

**Aceita pelo planejador em 2026-09-06.** Encaminhada para `T-159`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
