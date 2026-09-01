---
id: RC-T-146
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-146
ator: sub-auditoria-critico
severidade: maior
estado: aberta
origem: revisao de merito de T-146 (OP-564), sub-auditoria-critico
criado_em: 2026-09-01T17:43:34-03:00
atualizado_em: 2026-09-01T17:43:34-03:00
---

# RC-T-146 — bloqueio_caiu le so o ultimo bloqueio enquanto o portao que o proprio porque cita le todos: tarefa bloqueada duas vezes e servida como caida e barrada ao reabrir

## Contrato e execução

A tarefa prometia duas coisas no degrau das bloqueadas de `despertar.js`: (a) servir primeiro a
tarefa cuja oportunidade de bloqueio ja esta `encerrada`/`recusada` e (b) dizer na ordem qual e
essa oportunidade e em que estado esta. Criterio de morte em cinco ramos (a-e), herdado
intacto da OP-564. Fora de escopo, declarado na OP e na tarefa: a POSICAO do degrau na escada.

A entrega (`827567cf`) faz exatamente isso: mantem os dois filtros existentes, ordena o que
sobra por "causa caida primeiro, depois menor `atualizado_em`, depois id", e poe
`oportunidade`, `estado_da_oportunidade` e `bloqueio_caiu` na ordem com um `porque` por estado.
Dois testes de regressao cobrem os ramos a, b, c, e; `npm test` e `validar.js` cobrem o d. A
entrega declara o que nao mediu (secao 6) e nao afirma que tarefa alguma sai de `bloqueada`.

**A lacuna que encontrei nao esta no que a entrega mediu, mas no que o campo `bloqueio_caiu` e o
`porque` AFIRMAM sobre a tarefa:** eles leem UM evento (o ultimo bloqueio com OP), enquanto o
portao `BLOQUEIO_AINDA_ABERTO` — que o proprio `porque` cita como "nao barra OP fechada" — le
TODAS as causas (`bloqueiosAbertos`, `tarefas.js:316`, escrito justamente porque OP-418 mediu
uma tarefa bloqueada duas vezes). Para tarefa bloqueada por mais de uma OP, "o bloqueio caiu" e
uma afirmacao mais forte do que a leitura de um evento sustenta. Isso reduz o escopo do
resultado; nao o derruba.

Sobre a pergunta "o conserto e inutil porque o degrau 12 raramente e alcancado": julgada pelo
criterio de morte, nao. Nenhum dos cinco ramos mede alcance do degrau; a OP declarou a posicao
fora de escopo; a entrega nao promete vazao e encaminhou a medicao (agora `OP-565`). O que a OP
prometia acima disso ("as 13 tarefas saem de bloqueada pelo proprio fluxo") e promessa da OP,
nao da tarefa, e a entrega recuou dela por escrito na secao 6. Nao e achado.

## Achados

### 1. `maior` — `bloqueio_caiu: true` e o `porque` "o bloqueio caiu" sao calculados do ultimo bloqueio; o portao que o `porque` promete nao barrar le todas as causas

`causaDoBloqueio` (`despertar.js`, commit `827567cf`) chama `oportunidadeDoUltimoBloqueio`, que
devolve a OP do ULTIMO evento `bloqueada` com id valido. `bloqueiosAbertos` — o que
`transitionTask` usa em `bloqueada -> contexto_pendente` — percorre todos os eventos e barra se
QUALQUER causa ainda esta `aberta`. Fixture que o executor nao construiu (script
`casos.js`, caso F, raiz temporaria no padrao dos testes OP-564):

```
T-951: bloqueada por OP-9001 (aberta) as 10h -> contexto_pendente com --superar-bloqueio
       -> montando -> bloqueada por OP-9002 (encerrada) as 12h
T-952: bloqueada por OP-9003 (aberta) as 08h, a mais antiga
despertar({ root, ator: "d" }) ->
  T-951 | op=OP-9002 estado=encerrada caiu=true
  titulo: reabrir, cancelar ou decompor T-951, bloqueada por OP-9002 ja encerrada
  porque: OP-9002 esta encerrada: o bloqueio caiu. Reabrir com `tarefas.js transition
          --status contexto_pendente ...` (o portao BLOQUEIO_AINDA_ABERTO nao barra OP fechada)
transitionTask(root, "T-951", "contexto_pendente", { ator: "d", reason }) ->
  BLOQUEIO_AINDA_ABERTO - T-951 foi bloqueada por OP-9001, que continua(m) aberta(s).
```

A ordem afirma que o bloqueio caiu, manda reabrir, e o proprio `tarefas.js` recusa. Antes do
conserto o `porque` era generico e nao prometia nada; depois dele, neste caso, promete o que
nao vale. E a ferramenta que responde a pergunta certa ja existe e ja e exportada
(`bloqueiosAbertos`, `tarefas.js:1252`).

Quanto vale na fila real (script `fila-real.js`, sobre as 21 bloqueadas de hoje): **9 das 21**
tem mais de uma OP no historico de bloqueios (T-066, T-072, T-076, T-078, T-080, T-082, T-092,
T-100, T-104), e **zero** tem causa anterior ainda `aberta` — hoje o portao nao barraria
nenhuma. O defeito e latente, nao ativo; por isso `maior` e nao `bloqueante`: a conclusao
"passou" sobre os ramos a-e sobrevive, mas o que a ordem pode afirmar e menor do que o campo
`bloqueio_caiu` declara, e a secao 6 da entrega nao lista este limite.

**Menor conserto:** em `causaDoBloqueio`, `caiu` so quando o estado da ultima OP esta em
`ESTADOS_DE_BLOQUEIO_CAIDO` E `bloqueiosAbertos(raiz, eventos).length === 0`; um caso de teste
com o fixture acima. Alternativa sem codigo: declarar em `resultado.md` secao 6 e no `porque`
que "caiu" e sobre a ultima OP e que causas anteriores abertas ainda barram.

### 2. `menor` — a secao 6 afirma que "evento posterior sem mudanca de estado nao existe hoje na maquina"; existe, e a propria linha de base da entrega o mostra

`fila-real.js`: T-106 tem `atualizado_em 2026-08-31T01:38:12Z` e ultimo bloqueio em
`2026-08-25T02:26:31Z`; o evento posterior e `000010-tarefa-reescopo.md` (OP-452, restauracao
do contrato). A linha de base em `bundle/instrucoes.md` linha 42 lista T-106 com
`2026-08-31T01:38:12.096Z`. Efeito na ordem: dentro do grupo `aceita`, T-106 deixa de ser a
mais antiga (seria a primeira) e passa para depois de T-080, T-072 e T-119. Nao altera a
conclusao — o escopo pediu `atualizado_em`. **Menor conserto:** trocar a frase por "existe um
caso hoje (T-106, `tarefa.reescopo` posterior ao bloqueio), e ele desce no grupo".

### 3. `menor` — o degrau passa a ter duas definicoes de "ultimo bloqueio"

Os filtros usam `ultimoBloqueio` (ultimo evento `bloqueada`, com ou sem OP); a causa usa
`oportunidadeDoUltimoBloqueio` (ultimo evento `bloqueada` COM OP valida). Divergem quando o
ultimo bloqueio nao tem OP — so possivel em registro anterior a `BLOQUEIO_SEM_ACHADO`
(`tarefas.js:1148`). Forjado (`caso-c.js`, caso G: bloqueio por OP-378 `aberta`, depois
bloqueio legado sem OP, hash reassinado): o filtro de OP-378 deixa passar (como ja deixava) e a
ordem sai "decompor ou reescopar T-970, bloqueada por OP-378 (aberta)" — nomeia a OP que o
filtro decidiu nao honrar. Zero casos reais: as 21 bloqueadas de hoje tem OP no ultimo
bloqueio. Nao e regressao do ramo (c): antes a mesma tarefa era servida com `porque` generico.
**Menor conserto:** derivar a causa do MESMO evento que `ultimoBloqueio` devolve
(`payload.oportunidade`), e um leitor de estado so. O titulo do caso sem OP tambem le mal
("bloqueada por sem oportunidade registrada"), trivial.

## Explicação rival

**A rival mais barata para "a copia da fila real serve T-077" (secao 5, rodada 2): ordenar so
por `atualizado_em`, sem o criterio "caida primeiro".** T-077 (`2026-08-25T05:11:31Z`) e a mais
antiga das 21 por `atualizado_em`, nao so entre as 14 de OP encerrada (`fila-real.js`). Logo a
rodada 2 sobre a fila real nao discrimina o conserto de um `sort` por data — ela confirmaria
os dois.

**Excluida pelo teste 1, nao pela fila real:** a fixture OP-564 poe a de OP `aberta` (T-560)
como a mais antiga e asserta que a servida e T-569 (encerrada, mais nova); rodei e passou
(`node --test --test-name-pattern="OP-564"` -> `pass 2, fail 0`). A predicao foi gravada no
bundle congelado (`1e48e8a6`, 17:28) antes do commit do codigo (`827567cf`, 17:33). A rival
esta excluida; registro que a evidencia da secao 5 e mais fraca do que parece e que a entrega
nao diz isso.

**Rival para "os testes passam porque o codigo esta certo": fixture escrita para o codigo.**
Mesmo autor, mesma hora. Contra isso construi raizes que o executor nao construiu
(A: OP ausente do disco; B: tres com o mesmo `atualizado_em`; C: bloqueio legado sem OP;
D: `recusada` x `encerrada` nas duas ordens; E: `aceita`/`em_tarefa`/`aberta`, com a saida
real pelo portao; F: bloqueio duplo). A, B, C, D, E se comportaram como o `porque` diz; F nao
(achado 1). A rival nao explica A-E.

## O que não caiu

- **Ramo (a):** teste 1 e minha raiz E (aberta 09h mais antiga que aceita 10h/em_tarefa 11h):
  servida T-943 — correto, porque `aceita`/`em_tarefa` NAO sao causa caida e dentro do grupo
  vale a antiguidade. Nao disparou.
- **Ramo (b):** `oportunidade` e `estado_da_oportunidade` presentes em todas as ordens que vi,
  inclusive `null` para OP ausente (A2: "OP-9999 ... estado desconhecido") e para bloqueio sem
  OP (C2). Nao disparou.
- **Ramo (c):** teste 2 passa; caso G e pre-existente, nao regressao. Nao disparou.
- **Ramo (d):** `npm test` -> `tests 269, pass 267, fail 0, skipped 2` (74,8 s; os 2 skipped
  sao os mesmos de antes); `node research/ferramentas/validar.js` -> `PASSOU: 4748 documentos,
  4748 IDs` (a entrega diz 4747: o +1 e o que entrou depois, nao regressao). Nao disparou.
- **Ramo (e):** filtro de ator intacto (abaixo) e teste 1 exercita. Nao disparou.
- **Os dois filtros sao byte a byte os mesmos:** extrai o bloco `const bloqueadas =
  listTasks(root).filter(...)` de `1e48e8a6` e de `827567cf`, 616 bytes cada, `cmp` sem
  diferenca. As linhas removidas no diff sao cinco: o `require`, o `});` que virou
  `}).map(...).sort(...)`, `const b = bloqueadas[0]`, o `titulo` e o `porque` genericos.
- **A afirmacao do `porque` sobre `aceita`/`em_tarefa` e verdadeira:** `bloqueiosAbertos`
  (`tarefas.js:316-329`) so empurra causa com `estado === "aberta"`; medido na raiz E:
  T-941 (aceita) e T-942 (em_tarefa) saem para `contexto_pendente` sem `--superar-bloqueio`,
  T-943 (aberta) e barrada com `BLOQUEIO_AINDA_ABERTO`. O executor divergiu do texto sugerido
  no escopo e estava certo em divergir.
- **OP ausente do disco (A):** vai para o grupo nao-caido, ordenado por data; o portao tambem
  nao a barra (`estado: null` nao e `aberta`), e o `porque` diz "se a OP existir e estiver
  aberta" — consistente, conservador na ordem e nao no portao (isso e a `Z-034`, nao este
  parecer).
- **Empate em `atualizado_em` (B):** desempata por id, deterministico (T-910 antes de T-915 e
  T-920).
- **`recusada` x `encerrada` (D):** mesmo grupo, decide a data nas duas ordens. Nao importa
  qual vem primeiro: as duas sao causa caida e o `porque` e o mesmo texto com o estado certo.
- **A contagem 14/7/0 da linha de base** reconfirmada por leitura independente
  (`oportunidadeDoUltimoBloqueio` sobre as 21): 14 `encerrada`, 7 `aceita`, 0 `aberta`, 0
  `recusada`, 0 com OP-378 como ultimo bloqueio.
- **A entrega declara limites sem ser provocada** (secao 6): nao afirma que tarefa sai de
  `bloqueada`, nomeia `recusada` e OP ausente como ramos nao exercitados na fila real.

**O que isto invalida:** nada dos cinco ramos. Invalida em parte o que a ordem pode dizer de
uma tarefa bloqueada mais de uma vez — 9 das 21 hoje — e e conferivel com uma linha de codigo
ou uma frase de escopo.

## Oportunidades

- **`OP-565`** *(criada nesta rodada, encaminhada da proposta 1 do executor)* — medir em 7 dias
  se as 14 bloqueadas por OP fechada saem de `bloqueada` por ator de rotina. E o que separa
  "ordenacao basta" de "a posicao do degrau e a causa", e a entrega nao pode responder isso.
- **`Z-034`** *(criada nesta rodada, encaminhada da proposta 2 do executor, roteada para
  zeladoria por nomear ferramenta)* — `tarefas.js` resolve `research/oportunidades` pelo cwd e
  `despertar.js` por `PROJECT_ROOT`; com cwd fora da raiz o portao passa em silencio
  (`estado: null`), medido no caso A3.
- Os achados 1 e 3 ficam neste parecer, nao viram oportunidade: sao o conserto que o
  integrador decide se devolve ou aceita com escopo reescrito.
