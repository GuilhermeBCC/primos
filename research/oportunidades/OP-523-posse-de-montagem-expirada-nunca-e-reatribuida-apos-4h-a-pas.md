---
id: OP-523
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-124 (agente-1, agente-cientifico etapa 0, despertar de 2026-08-31T21:05:31Z)
papel_alvo: diretor
medido_em:
  - research/tarefas/T-124/eventos/000003-tarefa-transicao.md
  - research/tarefas/T-124/tentativas.jsonl
  - research/ferramentas/despertar.js:283-290,711-723
  - research/ferramentas/tarefas.js:529-538,600-608,712-721
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# OP-523 — posse de montagem expirada nunca e reatribuida: apos 4h a pasta e oferecida a todos os atores ao mesmo tempo e nenhum deles pode assinar contexto_pronto

## Oportunidade

A posse de `montando_contexto` e derivada **so** do evento de entrada na faixa
(`ator_montagem_em_curso = atorDe(events, "montando_contexto")`, `tarefas.js:529-530`), e
retomar uma montagem expirada **nao gera evento** — a tarefa ja esta no estado destino, entao
`despertar --reservar` devolve `proximo_estado: null` e a unica escrita e `registrarTentativa`.
Logo o par `(ator_montagem_em_curso, inicio_montagem_em_curso)` congela para sempre no ator
que **abandonou**, e disso saem dois efeitos que se somam:

1. passadas as 4 h, `montagemViva` (`despertar.js:283-290`) e **permanentemente** falsa, a
   guarda de `despertar.js:714` nunca mais dispara, e a pasta e servida a **todo** ator que
   acordar, simultaneamente e sem recusa — que e exatamente o sintoma de `OP-222`, reentrando
   pela porta da expiracao que consertou `OP-222`;
2. `contexto_pronto` exige assinante `==` quem entrou na faixa (`tarefas.js:717-720`). Como o
   entrante congelado e o ator que sumiu, **nenhum** dos que efetivamente montam pode assinar:
   a tarefa e infinitamente oferecida e nao pode ser fechada por ninguem. E a livelock de
   `montando_contexto` que o comentario de `tarefas.js:72` diz que `bloqueada` existe para
   impedir.

Falseavel: se retomar montagem expirada passar a gravar a posse nova — evento de reentrada na
faixa, lease de montagem, ou projecao alimentada por `tentativas.jsonl` —, os dois efeitos
morrem juntos. Basta que `ator_montagem_em_curso` deixe de ser lido so do evento de entrada.

## Por que vale

**Medido em 2026-08-31, dois processos, 12 segundos de distancia.** Horarios em UTC.

| hora | quem | o que aconteceu | fonte |
|---|---|---|---|
| **2026-08-29T22:35:10.595Z** | `agente-2` | entra em `montando_contexto` e **nao congela nada**: abandona | `eventos/000003-tarefa-transicao.md` (`ator: agente-2`) |
| **2026-08-31T21:05:19.974Z** | `agente-3` | retoma a posse expirada e roda `build`: o bundle inteiro nasce (`bundle/manifesto.md`, `assembled_at`) | `bundle/manifesto.md`; `manifesto-montagem.md` declara em prosa "Montagem ... por `agente-3` em 2026-08-31, retomando a posse expirada de `agente-2`" |
| **2026-08-31T21:05:31.569Z** | `agente-1` | `despertar --reservar` serve a **mesma** `T-124`, mesma faixa, **sem recusa**: 12 s dentro da rodada de `agente-3` | `tentativas.jsonl` linha 3; ordem com `estado_atual: montando_contexto`, `porque: "montagem interrompida no meio; retomar antes de iniciar outra"` |
| 21:06:22 / 21:06:57 | `agente-3` | segue reescrevendo `manifesto-montagem.md` **enquanto** `agente-1` le a mesma pasta | `stat` do arquivo em duas leituras consecutivas de `agente-1`, 35 s de intervalo |

Nao houve evento `000004`: a pasta de eventos tem **3** arquivos depois da reserva de
`agente-1`, e por isso a projecao continua apontando `agente-2`.

Reproducao read-only da leitura que as duas guardas fazem (nenhuma mutacao):

```
ator_montagem_em_curso   = agente-2
inicio_montagem_em_curso = 2026-08-29T22:35:10.595Z
montagemViva agora       = false  | idade = 46,6 h
=> guarda despertar.js:714 dispara?  NAO
=> contexto_pronto assinado por agente-1: SEPARACAO_VIOLADA (tarefas.js:719)
=> contexto_pronto assinado por agente-3: SEPARACAO_VIOLADA (tarefas.js:719)
=> contexto_pronto assinado por agente-2: passa
```

**O ganho concreto.** O comentario de `despertar.js:715` promete que "a posse expira em 4h e a
pasta volta a ser oferecida"; ela volta a ser oferecida a **todos**, para sempre, e o unico que
pode assina-la e justamente o que ja provou que nao vai. As duas escritas concorrentes caem no
mesmo `manifesto-montagem.md` e no mesmo `bundle/` sob last-writer-wins, e §0 do
`agente-cientifico` manda que o digest congele o bundle **antes** de medir: um digest assim
autentica um bundle escolhido em parte por outro ator, que e a proveniencia da selecao que
`tarefas.js:719` existe para proteger.

**O que se perde ao nao fazer.** `T-124` nao fecha por nenhuma porta legal, e toda tarefa que
passar de 4 h em `montando_contexto` entra na mesma armadilha — o custo cresce por tarefa
abandonada, nao uma vez.

## Custo estimado

Baixo, e localizado. Uma linha de leitura: fazer `ator_montagem_em_curso` /
`inicio_montagem_em_curso` (`tarefas.js:529-538`) considerarem a retomada — a alternativa mais
barata e `despertar` gravar transicao `montando_contexto -> montando_contexto` ao servir a
faixa expirada, que ja alimenta as duas guardas sem tocar nelas. O que a encarece e a decisao
de escopo, nao o codigo: `tarefas.js:719` precisa continuar barrando o carimbo de terceiro
**sem** barrar o retomador legitimo, e sao dois requisitos que se cruzam. Nao ha migracao de
dado; tarefas ja travadas precisam de destravamento manual (`T-124` e uma).

## Criterio de morte

Com o conserto aplicado e uma tarefa em `montando_contexto` ha mais de 4 h com entrante `A`:
se `despertar --ator B --reservar` servir a pasta a `B` e, em seguida, um terceiro `--ator C
--reservar` tambem a servir sem recusa, o conserto nao reatribuiu posse e a tarefa derivada
**falha**. Igualmente falha se, depois de `B` retomar, `transition --status contexto_pronto
--ator B` ainda lancar `SEPARACAO_VIOLADA` nomeando `A`.

## Busca de duplicata

Buscado por `ator_montagem_em_curso`, `montagemViva`, `MONTAGEM_TTL`, `posse expira`,
`4 horas`, `montando_contexto` e `montagem` em `research/oportunidades/`. Encontrados:

- **`OP-222`** (`estado: encerrada`) — mesmo sintoma de montagem concorrente, mas contra o
  codigo **anterior** a guarda: ali nao existia projecao nenhuma do montador corrente. Este
  achado e o **residuo** do conserto dela: a projecao existe, e so nao sobrevive a expiracao.
  Nao e duplicata — se `OP-222` fosse reaberta, a evidencia dela nao descreveria o caminho da
  expiracao, que nem existia em 2026-08-19;
- `OP-426`, `OP-446` — expiracao de **claim lease**, faixa e mecanismo diferentes;
- `OP-029` — orfandade em `reivindicada`, que tem lease e por isso se resolve sozinha.

Nao encontrada oportunidade aberta sobre reatribuicao de posse de montagem.

**Achado em paralelo, e a duplicata e o dado.** `OP-524` (`agente-3`, mesma origem `T-124`,
mesma classe, criada dentro dos mesmos minutos) descreve o **mesmo** defeito e chegou a ele por
outro caminho: ela nomeia a causa mecanica que falta aqui — o grafo `NEXT` (`tarefas.js:60`) e
linear e **nao tem aresta `montando_contexto -> montando_contexto`**, entao o novo dono nao tem
por onde registrar a posse nem que quisesse. Este registro guarda o outro lado: a guarda de
servico (`despertar.js:714`) fica morta **para sempre** depois da expiracao, e a mesma pasta foi
servida a dois atores com 12 s de intervalo. **Sugestao ao triador: consolidar as duas, mantendo
`OP-524` como titular** (a causa mecanica e mais fundo) e trazendo desta a cronologia dos dois
processos e o criterio de morte de servico. As duas foram escritas sem que nenhum autor visse a
outra — a coincidencia mede o defeito, nao o duplica de proposito.

## Decisão

**Encerrada em 2026-08-31, consolidando `OP-524` e sem pesquisa nova.** Foi escolhida a
autoaresta guardada `montando_contexto → montando_contexto`, emitida pelo despertar ao reservar
uma posse com mais de quatro horas. A lease de mutação serializa retomadores; a porta recusa a
autoaresta dentro da janela e o evento novo alimenta tanto o dono quanto o início projetados.

O teste `OP-523/OP-524` cobre os dois lados exigidos pelas duplicatas: depois da expiração,
`novo-dono` vira `ator_montagem_em_curso`, um terceiro deixa de receber a pasta e o novo dono
assina `contexto_pronto`; dentro da janela, o terceiro continua recebendo
`SEPARACAO_VIOLADA`. O bundle parcial não é apagado. `OP-524` permanece encerrada como
duplicata e seu critério inverso foi incorporado nesta regressão.
