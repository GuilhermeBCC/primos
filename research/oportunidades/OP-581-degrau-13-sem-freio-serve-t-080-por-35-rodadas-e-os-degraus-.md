---
id: OP-581
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: sem_desfecho
origem: Z-047
papel_alvo: diretor
criado_em: 2026-09-03
atualizado_em: 2026-09-14
---

# OP-581 — degrau 13 sem freio serve T-080 por 35 rodadas e os degraus de lab nunca sao alcancados; mais contador compartilhado entre degraus 7 e 8, porque que promete cadeia falsa em 9 de 13, e dois filtros nao herdados por pareceresQueTravam

## Oportunidade

A escada de `despertar.js` nao alcanca os degraus de lab porque o degrau 13 (tarefa
`bloqueada` com causa viva) nao tem freio: ele serve `bloqueadas[0]` indefinidamente, sem
lease, sem transicao e sem escalada. Simuladas 82 rodadas sobre copia da fila real, depois
de os 13 pareceres fecharem e as 4 tarefas de causa caida serem reabertas, `T-080` e servida
**35 rodadas seguidas**. Provado por remocao: tirando as 17 pastas bloqueadas da copia, a
escada chega ao degrau 15 (`dirigir LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES`) com os 8 labs
orfaos intactos.

Promovida de `Z-047` — o conserto minimo tem oito pontos e **muda norma** (`FLUXO.md`,
`DESPERTAR.md`, secao 13 do papel `revisor-critico`), o que a zeladoria nao faz
(`zelador.md` §5). O corpo completo, com as cinco medicoes e a ordem dos oito pontos, esta em
`research/zeladoria/Z-047-fechar-o-caminho-ate-os-degraus-de-lab-freio-no-degrau-13-co.md`.

Os quatro achados, em `research/ferramentas/despertar.js`:

1. **Degrau 13 sem freio** — a faixa 7 (bloqueio caido, linha ~954) e o degrau do parecer
   (linha ~757) chamam `atoresQueBateram` contra `ATORES_ANTES_DE_ESCALAR`; o rodape das
   bloqueadas com causa viva nao. O degrau 7, criado para desafogar, **tira 4 tarefas do
   degrau 13 e empurra 9 para dentro dele**.
2. **Contador compartilhado entre os degraus 7 e 8** — a ordem do parecer devolve
   `estado_atual: "bloqueada"` e `registrarTentativa` grava nessa chave, a mesma que
   `atoresQueBateram(dir, "bloqueada")` da faixa 8 le. Dois criticos recebendo o parecer
   queimam a cota da faixa seguinte, e a tarefa fica **orfa**: a faixa 8 a recusa pelo freio
   e o degrau 13 a exclui por `caiu`. A recusa que o diretor le mente duas vezes.
3. **`porque` promete cadeia falsa em 9 de 13** — `servirParecerQueTrava` afirma "fechado o
   parecer, a causa cai e a faixa seguinte a serve ao diretor". Mas `caiu` exige tambem a
   oportunidade `encerrada`/`recusada` e nenhuma causa anterior viva, e so **4 das 13**
   passam (T-100, T-126, T-135, T-138). `RC-T-080-r2`, citado como prova ao vivo no commit
   que criou o degrau, e um dos 9.
4. **`pareceresQueTravam` nao herdou os dois filtros de `bloqueadasElegiveis`** — o
   congelamento por `OP-378` e "quem produziu o bloqueio vigente". Medido: tarefa congelada
   **e servida** no degrau do parecer.

## Por que vale

Os 8 labs orfaos estao a **12 decisoes de diretor** de distancia, nao a 13 pareceres — e
enquanto o degrau 13 nao tiver freio, essa distancia nao diminui por rodada nenhuma: a escada
repete a mesma pasta. Nao fazer mantem os degraus 14 e 15 (falha nao absorvida pelo lab, lab
aberto sem tarefa viva) **inalcancaveis na pratica**, que e o oposto do que a escada existe
para fazer.

O achado 2 e mais caro do que parece: ele nao atrasa uma tarefa, ele a **desaparece** da
escada inteira.

## Custo estimado

Uma rodada de executor. Oito pontos, dos quais cinco sao codigo em
`research/ferramentas/despertar.js` (freio, chave de contador propria `bloqueada:parecer`,
`porque` condicional, dois filtros herdados, remocao de `ator_montagem_em_curso`), um e
documentacao do minimo de 30 caracteres do `--motivo`, um e norma (quatro pontas soltas em
`FLUXO.md` e `DESPERTAR.md`) e um sao os testes.

O que a torna cara e o ponto 2: separar os contadores exige decidir a chave e conferir que
faixa 8 e degrau 13 continuam lendo `bloqueada`. O ponto 7 exige o dono, por
`escalada-ao-dono.md` §1.

## Critério de morte

Simular a fila real numa copia descartavel e mostrar que a escada **alcanca o degrau 15**
(lab aberto sem tarefa viva) em vez de repetir a mesma pasta indefinidamente. Se depois do
conserto a simulacao de 82 rodadas ainda servir a mesma pasta mais de `ATORES_ANTES_DE_ESCALAR`
vezes seguidas, a tarefa derivada falhou.

Mais: cada teste novo tem de **falhar contra o codigo de hoje** (freio do degrau 13,
contadores independentes, filtros herdados, `porque` condicional, e a separacao de atores do
degrau 7 — criterio (a) de `OP-566`, hoje sem guarda). Mais `npm test` e `validar.js` verdes,
e a tabela de `FLUXO.md` conferida contra o array `PRIORIDADE` por script.

## Busca de duplicata

Buscado em `research/oportunidades/` por `despertar`, `degrau`, `freio` e `escada` (nos
titulos e no corpo), e em `research/zeladoria/` por alvo `research/ferramentas/despertar.js`.

**Nenhuma duplicata.** As duas vizinhas mais proximas sao as ANCESTRAIS, e as duas descrevem
a ausencia de um degrau — nao a ausencia de freio no degrau que ja existe:

- `OP-564` (`em_tarefa`) — "o degrau 12 serve tarefa bloqueada sem olhar se a oportunidade
  ja fechou". Resolvida por `Z-041`, que criou a faixa de bloqueio caido. E a rodada que
  **empurrou 9 tarefas para o degrau 13**, que e o achado 1 daqui;
- `OP-566` (`aceita`) — "nenhum degrau serve parecer bloqueante aberto". Resolvida por
  `Z-045`, que criou o degrau do parecer. Os achados 2, 3 e 4 sao residuo dessa rodada: o
  contador que ela nao separou, o `porque` que ela escreveu, e os dois filtros que ela nao
  herdou.

Na zeladoria, os itens de mesmo alvo estao todos `resolvida`: `Z-041`, `Z-042` (a tabela de
`FLUXO.md` e a guarda `!tarefaAlvo` da faixa 7) e `Z-045`. `OP-475` toca a mesma escada, mas
e roteamento da faixa de escalada — outro defeito.

## Decisão

**Aceita pelo planejador em 2026-09-04.** Encaminhada para `T-147`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->


## Evidencia de T-189 (sub-wf1221-5, 2026-12-21)

O par faixa 13 x faixa 8 segue acoplado: linhas da faixa 13 nao tem `chave_tentativa` e a faixa 8 conta toda linha sem chave. Reproduzido por teste temporario: dois diretores na causa viva, a OP encerra, o terceiro recebe `ordem: null` (recusa "receberam a faixa de bloqueio caido"). Ver research/revisoes/RC-T-189-r2-faixa-13-consome-o-orcamento-da-faixa-8-dois-diretores-na-ca.md.
