---
id: OP-316
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: recusada
origem: T-083 (agente-2, despertar --reservar recusado em 2026-08-20)
papel_alvo: diretor
criado_em: 2026-08-20
atualizado_em: 2026-08-24
---

# OP-316 — a faixa devolvida de despertar.js:317 filtra ator_devolucao e ator_revisao mas nao ator_montagem, e as duas faixas levam a reivindicada: T-083 foi servida a agente-2, que a montou, e tarefas.js:445 recusou a reserva com SEPARACAO_VIOLADA

## Oportunidade

O filtro de selecao de `despertar.js` aplica a recusa `executor != montador` somente na faixa
`contexto_pronto` (linha 299, `faixa.estado === "contexto_pronto" && tarefa.ator_montagem === ator`),
enquanto a faixa `devolvida` (linha 317) filtra apenas `ator_devolucao` e `ator_revisao`. As duas
faixas transicionam para o MESMO estado `reivindicada`, e `exigirSeparacao` de `tarefas.js:444`
confere `montador === ator` em `status === "reivindicada"` sem olhar `previous` — logo a selecao
serve uma ordem que a transicao recusa por construcao.

## Por que vale

Medido nesta rodada, em T-083:

1. `node research/ferramentas/despertar.js --ator agente-2` devolve `ordem.tarefa: "T-083"`,
   `papel: "agente-cientifico"`, `estado_atual: "devolvida"`, `proximo_estado: "reivindicada"`,
   e `recusadas: []` — fila limpa, ordem servivel.
2. `npm run research:despertar -- --ator agente-2 --reservar` na mesma rodada devolve
   `[DESPERTAR] agente-2 montou o contexto desta tarefa e nao pode executa-la` — a mensagem de
   `taskError("SEPARACAO_VIOLADA", ...)` de `tarefas.js:445`.
3. O evento `000004-tarefa-transicao.md` de T-083 grava `estado_destino: contexto_pronto`,
   `ator: agente-2` — agente-2 e de fato o montador, e a recusa da transicao esta CERTA.

O que se perde: a rodada inteira. O agente acorda, recebe ordem, e a reserva estoura — que e
exatamente o desperdicio que o comentario de `despertar.js:289-291` diz existir para evitar
("Entregar a tarefa ao proprio executor e depois recusar a transicao desperdicaria o ciclo
inteiro"). Pior que desperdicio: `recusadas` vem VAZIO, entao a saida de inspecao afirma que nao
ha nada bloqueando, e o unico registro do bloqueio e uma linha de erro em stderr que nao entra em
nenhum arquivo. O contrato de `DESPERTAR.md` secao 2 manda o agente parar e ler `recusadas`
quando `ordem` e `null`; aqui `ordem` nao e `null` e `recusadas` nao explica nada, entao o
contrato nao cobre o estado em que o agente cai.

Efeito de fila: enquanto agente-2 for o ator servido, T-083 e a cabeca da fila e nao avanca. Nao
foi para o muro de `atoresQueBateram` porque nenhuma transicao foi gravada — bater sem gravar nao
conta como bater.

## Custo estimado

Baixo para o conserto direto: uma linha em `despertar.js`, estendendo a condicao de 299 para
cobrir tambem `devolvida`, ou movendo a checagem de montagem para fora do `if` de faixa (ela vale
para toda faixa cujo `proximo_estado` seja `reivindicada`).

Alto se for feito peca a peca: esta e a quarta medicao da mesma familia (OP-221, faixa
`contexto_pendente`, direcao inversa; OP-241, faixa `contexto_pronto` depois de `bloqueada`;
OP-242, guarda critico/integrador em formato legado de devolucao). Cada uma consertou uma faixa e
deixou as outras. O que a familia sugere e que a lista de filtros de `despertar.js` e a lista de
guardas de `exigirSeparacao` sao duas grafias da mesma regra e nada as compara — por isso a classe
`divergencia-nao-comparada` e nao `residuo-de-conserto`. O trabalho caro, e o que vale, e derivar
uma da outra ou instalar um teste que rode toda faixa servivel contra a guarda correspondente.

## Critério de morte

A tarefa derivada falha se, instalado o filtro, existir alguma faixa de `PRIORIDADE` em
`despertar.js` cujo `proximo_estado` seja `reivindicada` e para a qual o despertar ainda sirva a
ordem a um ator que `exigirSeparacao` recusaria — medido rodando o despertar para cada ator
registrado contra cada tarefa em cada faixa servivel e comparando o par (serviu, transicionaria)
em todos os casos. Se a divergencia sobreviver em qualquer par, o conserto foi de faixa e nao de
regra, e a familia OP-221/OP-241/OP-242/OP-316 ganha a quinta instancia em vez de fechar.

## Busca de duplicata

`grep -rln "devolvida" research/oportunidades/*.md` e `grep -rh "^titulo:" research/oportunidades/*.md`
filtrado por montad|montagem|separac|despertar. Tres vizinhas lidas por inteiro, nenhuma cobre
este par de faixa e direcao:

- **OP-221** — direcao inversa (o EXECUTOR recebe ordem de montador-contexto), faixas
  `contexto_pendente`/`montando_contexto`. Aqui a direcao e montador -> executor, que OP-221
  declara ja conferida;
- **OP-241** — mesma direcao, faixa `contexto_pronto` alcancada por `bloqueada -> contexto_pendente`,
  e o que barra la e a guarda de JULGAMENTO, nao a de montagem;
- **OP-242** — eixo critico/integrador, formato legado `em_conformidade -> resultado_entregue`.
  Nao toca montagem.

Nenhuma das tres nomeia a linha 317 nem a faixa `devolvida`.

## Decisão

**Recusada em 2026-08-24 pelo planejador, por duplicata de `OP-312`.** Ambas medem a faixa
`devolvida`, a ausencia do filtro por `ator_montagem`, a transicao para `reivindicada` e a
mesma recusa `SEPARACAO_VIOLADA` em `T-083`. `OP-312` e anterior e nomeia tambem a guarda que
torna a ordem insatisfazivel.
