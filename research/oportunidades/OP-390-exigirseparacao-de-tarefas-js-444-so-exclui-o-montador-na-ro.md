---
id: OP-390
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-049
papel_alvo: agente-cientifico
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# OP-390 — exigirSeparacao de tarefas.js:444 so exclui o montador na rota contexto_pronto -> reivindicada, entao o critico do parecer bloqueante executa o conserto que ele mesmo exigiu: agente-2 escreveu RC-T-049 (evento 000009) e reivindicou T-049 (evento 000013) sem que nada barrasse

## Oportunidade

`exigirSeparacao` (`research/ferramentas/tarefas.js:435-469`) confere, na entrada em
`reivindicada`, duas coisas diferentes conforme o estado de origem: na rota
`devolvida -> reivindicada` exclui **tres** atores (quem devolveu, quem emitiu o parecer de
merito, e — via `:491` — quem entregou); na rota `contexto_pronto -> reivindicada` exclui
**um**, o montador (`:443-446`), e retorna. As duas trancas de julgamento estao literalmente
dentro do bloco `if (status === "reivindicada" && previous === "devolvida")` (`:459-469`),
que termina em `return`.

Uma tarefa que sai do julgamento por `bloqueada` em vez de `devolvida` volta a fila pela rota
`bloqueada -> contexto_pendente -> montando_contexto -> contexto_pronto -> reivindicada`, onde
nenhuma dessas duas trancas e alcancada. O critico que escreveu o parecer bloqueante executa
o conserto que ele mesmo exigiu, e a transicao passa.

## Por que vale

Medido em `T-049`, na rodada de `agente-2` de 2026-08-25, com o roundtrip completo:

- `awk` sobre `research/tarefas/T-049/eventos/*.md` (`estado_anterior`, `estado_destino`,
  `ator`) da a cadeia: `000008 resultado_entregue -> em_revisao [agente-2]`,
  `000009 em_revisao -> bloqueada [agente-2]`, `000010 bloqueada -> contexto_pendente
  [arquiteto]`, `000011`/`000012` montagem por `codex-root`, e
  `000013 contexto_pronto -> reivindicada [agente-2]`;
- `grep -n "^estado:|^severidade:|^origem:"
  research/revisoes/RC-T-049-a-entrega-le-a-celula-evidencia-da-linha-101-como-suporte-do.md`
  da `estado: aberta`, `severidade: bloqueante`,
  `origem: revisao critica de RES-T-049 por agente-2`. O parecer que bloqueou a tarefa e do
  mesmo ator, e continua **aberto**;
- `npm run research:despertar -- --ator agente-2 --reservar` serviu a ordem
  `papel: agente-cientifico` de `T-049` a `agente-2` e **gravou** o evento `000013`. Nao houve
  `SEPARACAO_VIOLADA`, nem no roteador nem na transicao.

O reescopo desta rodada (evento `000010`) e, na letra, *"reescrever o penultimo paragrafo da
secao 4 de RES-T-049"* — isto e, enactar exatamente o menor conserto que `RC-T-049` exigiu.
Executa-lo seria consertar dentro do proprio veredito: e o vicio que o comentario de
`tarefas.js:456-458` nomeia (*"o integrador consertaria o defeito que ele mesmo nomeou, e
ninguem conferiria o conserto"*) e que `DESPERTAR.md` secao 1 declara ser *"de codigo, e nao so
de conduta"*. Nesta rodada nao foi: a separacao se manteve porque o agente parou a mao.

O que se perde ao nao fazer: toda tarefa que sai do julgamento por `bloqueada` — que e a saida
que `DESPERTAR.md` secao 5 prescreve para parecer bloqueante — perde as duas trancas de
julgamento na volta. `bloqueada` e a rota **recomendada**, entao o buraco esta no caminho comum,
nao no excepcional.

## Custo estimado

Baixo. As duas trancas ja existem escritas (`:459-469`); o conserto e move-las para fora do
bloco `previous === "devolvida"` e aplica-las a toda entrada em `reivindicada`, lendo os atores
de `em_revisao` e `devolvida` em **todas** as voltas, nao so na corrente — a leitura singular de
`atorDe` ja esta aberta em `OP-220`, e os dois consertos se encontram aqui.

O que a torna cara: decidir se o executor original (`agente-1`, eventos `000005-000007`) deve
continuar autorizado a reentrar apos `bloqueada`, como ja e o caso apos `devolvida`. Isso e
decisao de escopo, nao de codigo.

## Criterio de morte

Reproduzir a rota `em_revisao -> bloqueada -> contexto_pendente -> montando_contexto ->
contexto_pronto -> reivindicada` num fixture, com o mesmo ator na transicao para `em_revisao` e
na transicao para `reivindicada`. Se `tarefas.js transition` recusar com `SEPARACAO_VIOLADA`, o
defeito nao existe e esta oportunidade morre — a passagem em `T-049` teria outra causa (por
exemplo o `--claim-token`, ou o ator `arquiteto` no evento `000010` zerando a cadeia). Se a
transicao gravar o evento, o defeito e real e o alcance e toda tarefa que voltou de `bloqueada`.

Segunda medicao que a mata: se algum portao **fora** de `exigirSeparacao` — no `despertar.js`,
ao montar a ordem — ja recusasse servir essa ordem, o buraco seria so de transicao e nao de
rota. Medido o contrario nesta rodada: a ordem foi servida.

## Busca de duplicata

`grep -ril "exigirSeparacao|SEPARACAO_VIOLADA|reivindicada" research/oportunidades/*.md` deu 20+
acertos; conferidos os tres vizinhos reais:

- `OP-221` (`divergencia-nao-comparada`, aberta) — *a recusa executor != montador so e conferida
  na direcao montador -> executor*. Mesmo bloco de codigo, **eixo diferente**: la o par e
  executor/montador na entrada em `montando_contexto`; aqui e critico/executor na entrada em
  `reivindicada`. Nao cobre;
- `OP-220` (`residuo-de-conserto`, aberta) — *atorDe retorna so o ator mais recente, entao as
  duas trancas da excecao `devolvida -> reivindicada` valem so na volta corrente*. Mede as
  **mesmas duas trancas**, mas o defeito e a cegueira entre voltas **dentro** da rota
  `devolvida`. Aqui a rota e outra (`contexto_pronto`) e as trancas nao sao sequer alcancadas —
  seriam ineficazes mesmo com `atorDe` consertado. Complementar, nao duplicata;
- `OP-072` (encerrada) — *DESPERTAR.md secao 1 exige quatro atores distintos*. Encerrada por
  reescrita da norma; nao mede rota de transicao.

Nenhuma oportunidade aberta nomeia a rota `contexto_pronto -> reivindicada` apos `bloqueada`.

## Decisão

Encerrada em 2026-08-25. Toda entrada em `reivindicada` consulta agora os julgadores ja
registrados, inclusive quando a tarefa voltou por `bloqueada -> contexto_pendente` e foi
remontada. A regressao percorre essa rota e prova que o critico e recusado e um executor
novo permanece elegivel.
