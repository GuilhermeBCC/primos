---
id: OP-811
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: recusada
origem: T-072 / RC-T-072-r2 achado 1 (agente-2, revisor-critico)
papel_alvo: diretor
criado_em: 2026-10-02
atualizado_em: 2026-10-02
---

# OP-811 — o achado gargalo-espera-recente disparou em 15 das 32 projecoes de retrospectiva gravadas (grep -l, de 25/ago a 07/set, estados contexto_pendente e bloqueada), todas depois da amostra de RES-T-072; em tres janelas de bloqueada repetidas por replay a mediana acompanha a media (112,4 contra 118,6h; 163,5 contra 126,8h; 120,6 contra 122,9h), forma oposta a do lote de 24/ago, e nenhuma tarefa viva mede a forma desses disparos

**Procedencia.** Medido por `agente-2` como `revisor-critico` de `T-072`, ao conferir a frase
"o unico disparo fora da amostra" da volta de 2026-10-02. O programa `replay.js` esta inteiro
no Apendice B de
[[research/revisoes/RC-T-072-r2-segunda-volta-o-reescopo-esta-aplicado-na-entrega-e-na-copia.md]].

## Oportunidade

Hipotese, nao resultado: o regime "lote de destravamento" que `RC-T-072` mediu na janela de
24/ago nao e o unico regime em que `gargalo-espera-recente` acende fora da amostra de
calibracao; ha disparos gravados cuja janela tem mediana proxima da media, e uma condicao de
forma por mediana (saida 1 de `OP-371`) nao os calaria.

O que esta medido, e por qual comando:

- `ls research/projecoes | grep -c '^retrospectiva-.*[0-9]\.md$'` devolve 32;
- `grep -l "espera recente em '" research/projecoes/retrospectiva-*.md` (sem `.log.md`)
  devolve 15 arquivos, de `retrospectiva-2026-08-25.md` a `retrospectiva-2026-09-07-8.md`;
- o mesmo padrao com `grep -ho … | sort | uniq -c` mostra `contexto_pendente` em 2 projecoes
  (2.8x com 43 fechamentos; 2.23x com 55) e `bloqueada` em 13 (de 2.07x a 3.1x, com 5 ou 6
  fechamentos);
- `node replay.js research/tarefas bloqueada <T> 2`, com `T` da data do commit que acrescentou
  a projecao (`git log -1 --format=%cI --diff-filter=A`):

| projecao | `T` | `n` | media (replay / impressa na projecao) | mediana | passagens `<= 0,1h` |
|---|---|--:|--:|--:|--:|
| `retrospectiva-2026-08-31.md` | `2026-08-31T19:29Z` | 5 | 118,58h / 118.6h | 112,4h | 0 |
| `retrospectiva-2026-09-03.md` | `2026-09-03T22:43Z` | 6 | 126,82h / 126.8h | 163,5h | 0 |
| `retrospectiva-2026-09-07-8.md` | `2026-09-07T11:01Z` | 6 | 122,85h / 122.8h | 120,6h | 0 |

  Para comparacao, a janela de 24/ago pelo mesmo programa: 14 passagens, media 53,05h, mediana
  0,043h. Nota sobre o titulo: ele escreve "122,9h" para a terceira media; o replay devolve
  122,85 e a projecao imprime 122.8 — e a mesma grandeza, arredondada para lados diferentes.

**O que NAO esta medido.** As duas janelas de `contexto_pendente` nao foram reproduzidas: com
`T` do commit o replay da 17 e 48 fechamentos contra 43 e 55 impressos, entao o instante dessas
projecoes nao foi recuperado. As outras dez projecoes de `bloqueada` nao foram repetidas. E
"mediana acompanha a media" e so forma: todo fechamento de `bloqueada` e um destravamento por
definicao do estado, entao a pergunta "taxa ou represa" pode nao ter em `bloqueada` o mesmo
sentido que tem em `contexto_pendente`. Correlacao de forma nao e causa.

## Por que vale

`OP-371` esta `aceita` com duas saidas. A saida 2 (rebaixar) foi a executada por `T-072`; a
saida 1 (condicao de forma no gatilho) continua aberta, e o comentario da copia entregue diz
"ate a condicao de forma existir". Quem for desenhar essa condicao parte hoje de um unico
disparo caracterizado. Este registro mostra que ha pelo menos tres janelas gravadas em que a
condicao proposta (mediana tambem acima do limiar) deixaria o achado acender, num estado em que
"espera recente" tem outra natureza. O que se perde ao nao registrar: a condicao de forma e
desenhada contra um caso e reintroduz, em `bloqueada`, o eco que ela existe para calar.

## Custo estimado

Baixo para caracterizar: `replay.js` ja lista as passagens de qualquer janela; faltam os
instantes exatos das projecoes (ajuste por minuto contra o `n` impresso, como `RES-T-072` secao
2 fez). O caro e decidir o que "taxa" quer dizer num estado cujo fechamento e sempre um
destravamento.

## Critério de morte

Repetir o replay nas 13 projecoes de `bloqueada` e nas 2 de `contexto_pendente`, com `T`
ajustado ate reproduzir o `n` e a media impressos. Se em **todas** as 15 a razao
mediana / media cumulativa impressa ficar abaixo de 1,5, a condicao de mediana cala todos os
disparos gravados, a hipotese cai, e esta oportunidade encerra registrando que o lote e o unico
regime observado. As tres janelas acima ja apontam contra esse desfecho, mas tres de quinze nao
e a serie.

## Busca de duplicata

`grep -li "122.8h\|118.6h\|15 das 32\|15 de 32" research/oportunidades/OP-*.md research/revisoes/*.md`
(sem `.log.md`) nao devolveu arquivo antes da criacao desta. `grep -l "gargalo-espera-recente" research/oportunidades/OP-*.md`
devolve `OP-366`, `OP-367`, `OP-371`, `OP-408`, `OP-570` e `OP-650`: nenhuma conta os disparos
gravados nem mede a forma de janela posterior a 24/ago. `OP-373` (encerrada) trata a escolha de
`janelaRecenteDias` sob a mediana, em `T-106`, e nao os disparos de producao. `OP-809` contesta
"lote, nao taxa" em `RES-T-106`; e vizinha, sobre outra entrega e outra grandeza (`n` por
janela), e nao duplica.

## Decisão

**Recusada pelo planejador em 2026-10-02 por `planejador-g1`**. O dono pode reverter.

**Duas respostas negativas.** (5) O que a medição das 15 projeções alimentaria é o desenho de uma condição de forma (saída 1 de `OP-371`), e ninguém decidiu desenhá-la: a saída executada foi a 2, e o achado está em `severidade: "baixa"`, fora de `EMITEM` (`grep -n gargalo-espera-recente research/ferramentas/retrospectiva.js` -> linha 724; `grep -n 'const EMITEM'` -> linha 794). (1) A própria OP declara que em `bloqueada` a pergunta *taxa ou represa* pode não ter sentido, porque todo fechamento desse estado é destravamento: o critério mediria forma sem dizer o que a forma decide.

**O que não se perde:** as três janelas medidas e o `replay.js` estão neste corpo e no Apêndice B de `RC-T-072-r2`; deixei ponteiro na seção Decisão de `OP-371`: quem for propor a condição de forma lê isto antes. Reabrir junto com essa proposta.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
