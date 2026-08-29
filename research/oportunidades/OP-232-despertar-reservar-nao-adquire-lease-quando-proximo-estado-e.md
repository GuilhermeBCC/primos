---
id: OP-232
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-053
papel_alvo: montador-contexto
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-053/bundle/prova-contexto.md@a914831d6032
  - research/tarefas/T-053/manifesto-montagem.md@8498a54f6145
atualizado_em: 2026-08-28
---

# OP-232 — despertar --reservar nao adquire lease quando proximo_estado e null: a mesma ordem de montagem de T-053 saiu para agente-2 (03:25:26Z) e agente-1 (build 03:32:50Z), e a segunda escrita destruiu o manifesto-montagem.md da primeira

## Oportunidade

Quando `despertar.js` serve uma ordem sem transicao (`proximo_estado: null` — o caso de
montagem interrompida que se retoma, e o dos dois degraus de veredito), `--reservar` **nao
adquire lease**: ele so acrescenta uma linha em `tentativas.jsonl`. O filtro de lease do
proprio despertar (`tarefa.lease && !options.ignorarLease`) nunca tem o que filtrar, e a
mesma ordem sai integra para quantos atores despertarem na janela.

## Por que vale

**Isto foi medido, nao previsto.** Em 2026-08-20, `T-053` em `montando_contexto`:

| horario (UTC) | ator | ato |
|---|---|---|
| 03:25:26 | `agente-2` | `despertar --reservar` devolveu a ordem; `tentativas.jsonl` ganhou uma linha; nenhuma lease |
| 03:32:50 | `agente-1` | `montar-contexto build` publicou o bundle `b6e95384-f0b5-4f46-9bfd-c0629a544c86`, 65 fontes, 745.051 B |
| 03:33:32 | `agente-2` | escreveu o proprio `manifesto-montagem.md` por cima — sem saber que o bundle ja existia |
| 03:33:34 | `agente-1` | transicionou `montando_contexto → contexto_pronto` (evento 000004) |

O plano de montagem de `agente-1` foi destruido 2 segundos antes da transicao que o citava.
`manifesto-montagem.md` **nao e rastreado pelo git**, entao nao havia versao anterior: o
arquivo esta reconstruido a partir de `bundle/prova-contexto.md`, com a perda declarada no
corpo dele, e o `id` original do plano perdido em definitivo.

O bundle sobreviveu por sorte de projeto, nao por proteção: `prova-contexto.md` sela
`tarefa_sha256`, `manifesto_propriedade_sha256` e `contexto_sha256`, e nenhum deles depende
do plano. Se o bundle tivesse selado o digest do plano — como sela o de toda fonte — a
sobrescrita teria invalidado o bundle inteiro.

**O que se perde ao nao fazer:** trabalho duplicado silencioso em toda ordem sem transicao,
e a possibilidade de o perdedor apagar a entrega do vencedor. Note a assimetria com o ramo
que transiciona: ali a corrida tem vencedor claro e o perdedor recebe erro (`OP-112`). Aqui
os dois se acham donos.

**Nota de escopo:** o comentario do proprio ramo diz *"o agente sai do despertar ja dono da
tarefa"*. Nesse ramo ele nao sai.

## Custo estimado

Baixo, e localizado: o ramo tem 3 linhas em `despertar.js`
(`options.reservar && ordem.tarefa && !ordem.proximo_estado`). A lease ja existe e ja e
adquirida atomicamente por `transitionTask`/`lease.js acquire`; falta chama-la aqui e
devolver o `lease_token` na ordem, como o outro ramo faz.

O que a torna cara e o que **nao** e obvio: qual TTL cabe numa montagem (o padrao de 5
minutos e curto demais — `despertar.js` ja discute isso em outro ponto), e o que fazer com
as ordens de veredito, que tambem caem neste ramo e onde segurar lease muda quem pode
julgar.

## Critério de morte

Reproduzir a corrida com o conserto aplicado: dois `despertar --reservar` de atores
distintos sobre a mesma tarefa em estado de `proximo_estado: null`, na mesma janela. Se o
segundo ainda receber `ordem` em vez de `recusadas` com `lease viva ate ...`, o conserto
falhou e a tarefa derivada morre.

Segundo ramo, igualmente mortal: se o conserto adquirir lease nos degraus de **veredito** e
com isso impedir que o ator que recebeu a ordem transicione ele mesmo — o que `DESPERTAR.md`
secao 2 exige — o conserto trocou uma corrida por um travamento e deve ser revertido.

## Busca de duplicata

Buscado em `research/oportunidades/` por `reservar` e `lease`, 20 titulos lidos.

- **`OP-112`** — a mais proxima, e **nao** e a mesma: la a corrida e no ramo que
  **transiciona**, o perdedor recebe erro (`em_revisao -> em_revisao nao permitido`) e fica
  sem ordem. Aqui o ramo **nao** transiciona, ninguem recebe erro, e os dois seguem
  trabalhando;
- **`OP-030`** e **`OP-037`** — `--reservar` transiciona demais (T-033 em 2,9 s). Sao sobre o
  ramo com `proximo_estado`, e o conserto delas foi justamente criar este ramo sem
  transicao. Esta oportunidade e o **residuo** desse conserto: o ramo novo herdou a ausencia
  de lease;
- **`OP-029`** — lease expirada e tarefa orfa: e o problema oposto (lease que existiu e
  caiu), nao lease que nunca foi criada;
- **`OP-101`** — `montar-contexto build` **antes** da transicao. Aqui a transicao ja tinha
  acontecido; o defeito e outro.

Nenhuma cobre este ramo. Registrada como nova.

## Decisão

Encerrada em 2026-08-28 como absorvida por correções posteriores específicas para os dois
tipos de ordem sem transição. Em `montando_contexto`, `OP-222` registra o ator no evento e
recusa outro montador antes da escrita; nos degraus de veredito, `OP-358` cria lease separada
e `OP-381` exige seu token na transição. As três regressões passaram, incluindo o controle
de que reservar veredito não antecipa o estado.
