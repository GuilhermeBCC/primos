---
id: OP-612
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: aberta
origem: T-152 (proposta 4 do executor, confirmada por agente-3; corte reproduzido por busca binaria propria em 341 cabe / 342 estoura)
papel_alvo: zelador
criado_em: 2026-09-05
atualizado_em: 2026-09-05
---

# OP-612 — lista de arquivos em spawnSync estoura o limite de 32767 caracteres do Windows e vira erro que um chamador descuidado le como zero: corte medido em 342 arquivos

## Oportunidade

Qualquer ponto do fluxo que monte um `spawnSync` passando a **lista de arquivos como argumentos**
para de funcionar quando a linha de comando passa de **32767 caracteres**, o teto de
`CreateProcess` no Windows. O que sai e `ENAMETOOLONG` — uma busca que **nao aconteceu** —, e o
modo de falha e o de `OP-598`: um chamador que traduza erro em "nao achou nada" publica ausencia.

## Por que vale

**Medido nesta maquina, e reproduzido por dois atores.** `busca-literal.js` de `T-150` passava a
lista inteira num unico `spawnSync`. O executor de `T-152` achou o defeito ao promover a
ferramenta e mediu o corte por busca binaria; o revisor de merito refez a busca binaria por
caminho proprio, despachando o `rg` do harness ele mesmo, sem passar pela ferramenta:

| medicao | valor |
|---|---|
| maior lote que **cabe** em `research/oportunidades` | **341 arquivos** (32.693 caracteres de linha, contando o programa) |
| primeiro lote que **estoura** | **342 arquivos** |
| diretorio inteiro | 1231 arquivos, ~117.000 caracteres |

O numero publicado por `T-152` (corte em 342 arquivos / 32.626 caracteres) **reproduz**: a
diferenca de dezenas de caracteres e a contagem do caminho do programa, nao do fenomeno.

**O padrao nao e desta ferramenta.** `busca-literal.js` ja foi consertada (lotes medidos em
caracteres, teto de 30.000, `lotes_do_motor` publicado no resultado; conferido pelo revisor em
`research/` inteiro — 11.291 arquivos, 28 lotes, maior linha 29.997 caracteres, nenhum argumento
partido ao meio). O que **nao** foi conferido e o resto do fluxo. Candidatos nomeados e nao
auditados: `benchmark-busca-contexto.js`, `rag-piloto.js indexar`, `portao-precedencia.js`.

**O que se perde ao nao fazer.** A varredura que falha por tamanho e, para quem le so o
resultado, indistinguivel da varredura que nao achou nada — e o acervo cresce: hoje
`research/tarefas` tem 8.077 arquivos e `research/` tem 11.291, ou seja, **35 e 24 vezes** o corte
medido. Todo ponto ainda nao consertado ja esta acima do teto para as raizes que um agente
realmente varre.

## Custo estimado

**Baixo por ponto.** O conserto e o mesmo de `T-152`: lotear por **caracteres** e nao por numero
de arquivos (caminho longo pesa mais que caminho curto), e publicar o numero de lotes para que uma
varredura de mil arquivos que aparece como um lote seja visivel. O que a torna cara e a leitura:
achar todos os pontos que montam argv a partir de lista de arquivos.

## Critério de morte

A tarefa derivada **falha** se:

1. nenhum outro ponto do fluxo montar `spawnSync` com lista de arquivos — o padrao e local, o
   conserto de `T-152` bastou, e isso e resultado; ou
2. os pontos achados ja tratarem o limite (lote, `xargs`, stdin, `--files-from`) — o padrao existe
   e o dano nao; ou
3. depois do conserto, alguma varredura devolver resultado **diferente** do que devolvia em corpus
   que ja cabia numa linha: lotear nao pode mudar o conjunto de ocorrencias, so o numero de
   invocacoes.

## Busca de duplicata

Buscado por `npm run research:buscar` (motor `rg-harness`, 0 linhas divergentes) em
`research/oportunidades` pelos termos `ENAMETOOLONG`, `32767`, `linha de comando`, `spawnSync`,
`lote`: nenhuma oportunidade anterior nomeia o teto de argv. Os vizinhos sao `OP-598`, `OP-604` e
`OP-606`, que sao **outros** mecanismos da mesma familia de dano (zero que nao e ausencia) e
nenhum e o tamanho de argv. `OP-603` cita `spawnSync("rg")` mas por `ENOENT`, nao por tamanho.
**Nao ha duplicata.**

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
