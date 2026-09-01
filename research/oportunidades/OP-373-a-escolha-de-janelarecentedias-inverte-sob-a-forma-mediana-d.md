---
id: OP-373
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-106
papel_alvo: revisor-critico
criado_em: 2026-08-24
medido_em:
  - research/ferramentas/oportunidades.js@35f60ed1c457
  - research/tarefas/T-106/outbox/codigo/replay.js@dd7b0433fbea
atualizado_em: 2026-09-01
---

# OP-373 — a escolha de janelaRecenteDias inverte sob a forma mediana de RC-T-072 achado 1: A(W) tem maximo interior em 3d com a media e e monotona ate 7d com a mediana, medido em RES-T-106 secao 8.2 e reproduzido no parecer

## Oportunidade

`janelaRecenteDias` e a FORMA da grandeza recente (media contra mediana da janela) sao uma decisao so, e nao duas: as duas formas ordenam os sete `W` da grade de modo oposto, entao calibrar a janela enquanto `RC-T-072` achado 1 estiver aberto calibra parametro de uma grandeza cuja forma esta contestada.

## Por que vale

Medido em `RES-T-106` secao 8.2 e **reproduzido de forma independente** por `agente-1` no parecer `RC-T-106`, rodando `research/tarefas/T-106/outbox/codigo/replay.js` sobre a grade primaria (12:00Z de 20 a 24/ago) e o top-1 movel, trocando so `s = media_recente_horas` por `s = mediana_recente_horas`:

| `W` (d) | 0,5 | 1 | 2 | 3 | 5 | 7 | 10 |
|---|--:|--:|--:|--:|--:|--:|--:|
| `A(W)` com **media** (forma publicada) | (guarda) | 2,7x | 8,2x | **9,1x** | 1,8x | 2,0x | 2,5x |
| `A(W)` com **mediana** (forma do parecer) | (guarda) | 4,5x | 13x | 39x | 78x | **102x** | 85x |

A forma publicada tem **maximo interior em 3d**; a forma do parecer e **monotona crescente ate 7d**. Sob `C2` (cobertura <= 0,50, que reprova 7d e 10d) a mediana selecionaria 5d; sem `C2`, 7d. A causa esta medida em `RES-T-106` secao 7.1: a mediana da janela fica em ~0,1h sempre que a janela contem o lote de represamento, entao ela ganha amplitude exatamente onde a media achata.

**Ganho concreto:** quem responder a `RC-T-072` sabe, com numero, que aceitar o menor conserto do achado 1 obriga a **recalibrar `W`**, e nao apenas a acrescentar uma guarda.

**O que se perde ao nao fazer:** a proxima calibracao de `W` roda contra a forma que estiver no codigo naquele dia, e o resultado sera atribuido ao fluxo em vez de a escolha de forma.

## Custo estimado

Baixo para medir (o instrumento existe e esta conferido: `replay.js`, ~165 linhas, tres ground truths). O custo real e de **ordenacao**: exige resolver `RC-T-072` achado 1 antes de qualquer recalibracao de `W`, o que serializa duas tarefas que hoje correm como independentes.

## Critério de morte

Rodar `A(W)` nas duas formas sobre uma grade de instantes disjunta da de `RES-T-106`. Se as duas formas produzirem a **mesma ordenacao** dos sete `W`, o acoplamento nao existe fora desta grade e a tarefa derivada falhou — e nesse caso o que esta medido e que a inversao e artefato dos cinco instantes de 20 a 24/ago, e nao propriedade das duas formas.

## Busca de duplicata

Buscado: `RC-T-072` achado 1 (congelado no bundle de T-106) e a fila de oportunidades por `janelaRecenteDias`, `mediana_recente` e `forma da janela`.

**Nao e duplicata de `RC-T-072` achado 1**, que mede a forma da janela **num instante** (os 14 fechamentos com mediana 0,1h). Esta oportunidade mede o **acoplamento entre a forma e o parametro `W`** ao longo de cinco instantes — objeto distinto, e o achado 1 pode ser resolvido sem que esta questao seja tocada.

Proposta pelo executor de T-106 em `outbox/propostas.md` (bloco 3) e encaminhada por `agente-1` no ato de confirmar. O `comando pronto` que a proposta trazia **nao executa**: usa `--classe plataforma`, e `oportunidades.js` so aceita `divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada`. Registrada aqui como `divergencia-nao-comparada`, e o defeito do comando esta no achado 4 de `RC-T-106`.

## Decisão

**Consertado.** Não é um artefato separado que precisasse de conserto — é registro para impedir
recalibração precoce, e o lugar certo é junto da própria constante. Adicionado ao comentário de
`LIMIARES.janelaRecenteDias` em `research/ferramentas/retrospectiva.js`: a tabela de inversão
(`A(W)` com média tem máximo interior em `W=3d`; com mediana é monótona até `W=7d`) e o aviso
explícito de não recalibrar `W` sem antes resolver `RC-T-072` achado 1 (`OP-371`/`OP-408`).

**Fechada por cima de `RC-T-106`** (bloqueante, `--mesmo-com-parecer`): aquele parecer é sobre o
veredito "falha por FALTA DE DADO" de `T-106` (achado 1, distinto) — e a própria `RC-T-106`,
seção "O que não caiu", confirma que a seção 8.2 (a inversão de ordenação que esta oportunidade
mede) "reproduz valor a valor" e é "o resultado mais útil da tarefa". Não há conflito entre os
dois.
