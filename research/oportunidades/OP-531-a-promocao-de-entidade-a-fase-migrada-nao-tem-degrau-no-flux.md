---
id: OP-531
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aceita
origem: Z-023 (origem T-128 outbox/propostas.md item 2)
papel_alvo: diretor
criado_em: 2026-08-31
atualizado_em: 2026-09-01
---

# OP-531 — a promocao de entidade a fase migrada nao tem degrau no fluxo: 256 preparadas e 374 validadas, zero migradas, e nenhum papel recebe a ordem de transferir autoridade

## Oportunidade

`research/ferramentas/migrar.js:268` (`promoteEntity`) existe desde 2026-08-31 e nenhum
caminho do fluxo o alcanca: os unicos chamadores medidos sao o proprio `main` da CLI
(`migrar.js:356`) e `research/testes/nucleo.test.js`. `despertar.js` nao tem degrau que
ofereca a promocao como ordem a papel nenhum — as unicas ocorrencias de "promover" no arquivo
(linhas 615 e 646) sao da fila de zeladoria, outra coisa. Medido em
`research/migracao/propriedade.md` no mesmo dia: **256 linhas em `preparada`, 374 em
`validada`, zero em `migrada`**. Comando que existe e nao roda e a mesma classe de coisa que
`projetar.js` foi entre 18 e 21/ago.

## Por que vale

A migracao inteira e a transferencia de autoridade do legado para as entidades certificadas.
Enquanto nenhum degrau oferece a promocao, a fase `migrada` e inalcancavel na pratica e as 630
linhas preparadas/validadas continuam sendo trabalho parado — pago e nao colhido. O que se
perde ao nao fazer: a validacao envelhece contra um legado que muda, e cada rodada que passa
aumenta a distancia entre o que foi certificado e o que o disco guarda.

**A decisao que esta OP compra, e que a zeladoria nao pode tomar:** *qual papel* recebe a
ordem. Promover entidade transfere autoridade sobre claim, e `DESPERTAR.md` secao 7 proibe
promover claim a todos os papeis menos ao `revisor-integrador`, sob as quatro condicoes de
`AGENTS.md` secao 2.5. Escolher entre estender o `revisor-integrador`, cunhar um degrau
proprio, ou deixar o ato como do dono e julgamento de escopo — nao cabe num ato de zeladoria,
e foi por isso que `Z-023` foi promovido em vez de resolvido.

## Custo estimado

Pequeno em codigo, medio em decisao. O degrau em `despertar.js` e um seletor: entidade em
`preparada`/`validada`, com `compare-claim ok` e sem parecer bloqueante aberto — as tres
guardas ja existem em `migrar.js` e em `revisao-critica.js`, nao precisam ser reescritas. O
caro e a decisao de papel acima, e a primeira leva de promocoes, que tem 630 linhas de fila.

## Critério de morte

Falha se, apos o degrau existir, um despertar com o papel escolhido nao devolver ordem de
promocao para nenhuma das 374 entidades em `validada` — ou se devolver para alguma que tenha
`compare-claim` divergente ou parecer bloqueante aberto. Falha tambem se, depois de uma
promocao aceita, `propriedade.md` continuar sem nenhuma linha em `migrada`.

## Busca de duplicata

Buscado `promoteEntity` e `promote` em todo `research/ferramentas/` e `research/testes/`
(excluindo `.claude/worktrees/` e bundles de tarefa): so `migrar.js` e `nucleo.test.js`.
Buscado `migrar|promocao|promover|migrada|preparada` em `despertar.js`: duas ocorrencias, as
duas de zeladoria. Na fila de zeladoria o item `Z-023` cobria isto e foi promovido para ca.
Nenhuma OP aberta encontrada sobre o degrau ausente.

## Decisão

**Aceita em 2026-09-01.** Achado correto e reconfirmado: `grep -rn "migrar|promocao|promover|migrada|preparada" research/ferramentas/despertar.js` continua devolvendo só as duas ocorrências de zeladoria; nenhum degrau oferece `migrar.js promote` como ordem a papel nenhum. Bloqueado por algo real e fora do meu alcance: a própria OP nomeia a decisão que falta — **qual papel** recebe a ordem de promoção — como escolha que `DESPERTAR.md` §7 reserva contra `AGENTS.md` §2.5 (só `revisor-integrador` promove claim, sob quatro condições) e que a OP explicitamente diz não caber num ato de zeladoria. Escrever esse degrau em `despertar.js` sem essa decisão prévia seria eu, executor, decidindo por conta própria qual papel ganha autoridade de promoção — exatamente o ato que a OP diz ser do dono/diretor. Fica para quem tiver essa autoridade decidir entre estender `revisor-integrador`, cunhar um degrau próprio, ou manter o ato manual.
