---
id: OP-477
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: Z-012, rodada de zelador de agente-3 em 2026-08-26
papel_alvo: planejador
criado_em: 2026-08-26
atualizado_em: 2026-09-01
---

# OP-477 — decidir a rota de exclusao mutua da faixa de zeladoria em despertar.js: a lease por fila exige tornar selecionar() assincrona (40 chamadas sincronas em operacao.test.js) e a rota alternativa de deduplicar por origem em oportunidades.js fecha so metade do dano medido em Z-012

## Oportunidade

A faixa de zeladoria em `research/ferramentas/despertar.js` (linhas 449-470) serve a mesma
ordem a qualquer ator que acorde, sem lease e sem lock de rodada, e o dano ja foi medido em
`Z-012`. Existe conserto, mas ele **nao cabe num ato de zelador**: as duas rotas abertas por
`Z-012` custam coisas diferentes e fecham partes diferentes do dano, e escolher entre elas e
escrever contrato de trabalho — o que este documento compra do `planejador`.

Frase falseavel: *existe uma rota de exclusao mutua para a faixa de zeladoria que fecha os
dois danos medidos em `Z-012` sem tornar `selecionar()` assincrona.*

## Por que vale

O dano de `Z-012` esta medido e nao e hipotetico (ledger de `research/zeladoria/.ledger.jsonl`,
eventos de reserva 9-11 em 2026-08-26): tres despertares serviram a mesma ordem a `agente-1`,
`agente-2` e `agente-3`; `OP-475` e `OP-476` nasceram do mesmo achado com um minuto de
diferenca; e `Z-010` foi consertado por um ator e assinado por outro, com o `--motivo` no
ledger descrevendo trabalho que o signatario nao fez.

Nao fazer mantem de pe a unica faixa de trabalho servida sem exclusao mutua, e ela e a **faixa
mais alta** da escada — logo a mais provavel de ser servida a varios atores no mesmo instante.

## Custo estimado

A leitura desta rodada mediu o que torna a rota 1 cara, e este e o dado novo que `Z-012` nao
tinha:

- **rota 1 (lease por fila).** `acquireLease` e `async`; `selecionar()` e **sincrona**, e e ela
  quem decide servir ou pular a faixa. Para o segundo ator **cair para a faixa seguinte** em vez
  de receber ordem que nao pode trabalhar, a decisao tem de acontecer dentro de `selecionar()`.
  Isso pede uma de duas coisas, ambas fora do orcamento de um ato:
  - tornar `selecionar()` assincrona — sao **40 ocorrencias** de `selecionar` em
    `research/testes/operacao.test.js`, todas em uso sincrono, mais o export do modulo;
  - ou aceitar um *peek* sincrono (`readLease` + `isExpired`) em `selecionar()` com o
    `acquireLease` real em `despertar()`, o que deixa uma janela TOCTOU e uma pergunta sem
    resposta: o que a ordem faz quando o `acquireLease` volta `LOCK_BUSY` **depois** de a ordem
    ja ter sido escolhida.
  Some-se a isso que a faixa de zelador **nao tem transicao terminal** — nao existe um ato
  "zelador terminou" que libere a lease. O TTL vira decisao de politica, nao consequencia
  mecanica.
- **rota 2 (deduplicar por `origem` em `oportunidades.js criar`).** E barata e cabe num ato, mas
  fecha **um** dos dois danos: impede a segunda OP com a mesma origem `Z-NNN` e nao impede o
  trabalho duplicado nem a proveniencia borrada de `Z-010`. Aplicada sozinha, nao resolve
  `Z-012`.

## Criterio de morte

A tarefa derivada falha se, apos o conserto, dois despertares simultaneos com atores distintos
e a fila de zeladoria nao vazia ainda servirem a ordem `papel: zelador` aos dois — ou se o
segundo receber `ordem: null` em vez de cair para a faixa seguinte, porque isso troca trabalho
duplicado por ator ocioso com fila de tarefas viva.

## Busca de duplicata

Buscado `OP-475` e `OP-476` (as duas nascidas do incidente que `Z-012` mede): tratam do achado
promovido em `Z-011`, nao da faixa sem lease. `Z-012` e o unico registro do defeito, e esta
sendo promovido para ca no mesmo ato. Nenhuma outra oportunidade aberta cita
`despertar.js` + zeladoria.

## Decisao

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-09-01.** A rota escolhida mantém `selecionar()` síncrona: somente
`despertar --reservar` adquire atomicamente uma lease da fila inteira. Se outra agenda vencer a
corrida, `LOCK_BUSY` faz o perdedor repetir a seleção com a zeladoria omitida e cair na faixa
seguinte; a ordem vencedora recebe token, expiração e comando de liberação.

A regressão abre simultaneamente dois despertares sobre uma fila de zeladoria e uma tarefa de
plataforma. Exatamente um recebe `papel: zelador`; o outro recebe a tarefa viva, comprovando os
dois braços do critério de morte sem tornar o seletor assíncrono.
