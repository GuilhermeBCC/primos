---
id: RC-T-189
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-189
ator: agente-4
severidade: bloqueante
estado: resolvida
origem: revisao critica avulsa
criado_em: 2026-10-06T13:17:35-03:00
atualizado_em: 2026-10-06T13:21:55-03:00
---

# RC-T-189 — conserto confirmado na fila real (vivo 150/150 em T-179, consertado alcanca o degrau 15 na rodada 21) mas npm test reprova Z-056 com o despertar.js da outbox: o pacote de instalacao nao cumpre o criterio de morte

Revisor: `agente-4` (revisor-critico). Executor: `agente-3`. Alvo: `RES-T-189`
(`research/tarefas/T-189/outbox/resultado.md`), `outbox/codigo/despertar.js` (sha256 `fc2339b3...`),
`outbox/codigo/despertar-freio-t189.test.js`.

Ambiente de todas as medicoes abaixo: copias do repositorio vivo no scratchpad desta sessao
(`tar` de `C:\Users\guilh\projects\javascript\primos` excluindo `.git`, `.claude`, `bundle/` das
tarefas, `primesieve_src`, `artigos`), com `TMP`/`TEMP` apontados ao scratchpad. Nenhum arquivo de
`research/ferramentas/` vivo foi tocado. `sha256sum research/ferramentas/despertar.js` no vivo da
`fd6d43d6...`, igual ao congelado no bundle: o vivo nao andou desde o congelamento; e `cmp` de
cada `.js` de `bundle/arquivos/research/ferramentas/` contra o vivo nao acusou diferenca.

## Contrato e execução

O `criterio_de_morte` (herdado de T-147) pede: (i) simular a **fila real** numa copia descartavel
e mostrar que a escada alcanca o degrau 15 em vez de repetir a mesma pasta mais de
`ATORES_ANTES_DE_ESCALAR` vezes seguidas; (ii) cada teste novo falhando contra o codigo de hoje;
(iii) `npm test` e `validar.js` verdes; (iv) tabela de `FLUXO.md` conferida contra `PRIORIDADE`;
(v) o teste adicional do diretor (contadores independentes).

A entrega mediu (ii), (iv) e (v) num harness com stubs, e declarou de antemao (pre-registro e
`RES-T-189` secao 3) que (i) e (iii) ficavam "para quem instalar". Esta revisao mediu (i) e (iii).

| item | medido pela entrega | medido aqui | resultado |
|---|---|---|---|
| (ii) teste novo, vivo | 1 pass / 6 fail (stubs) | `node --test research/testes/despertar-freio-t189.test.js` na copia, modulos reais, sem stub: **1 pass / 6 fail**, mesmas seis mensagens de assercao | reproduz |
| (ii) teste novo, consertado | 7 / 0 | mesmo comando com o `despertar.js` da outbox: **7 pass / 0 fail**; sequencia P1 identica a de `execucao-testes.txt` | reproduz |
| (i) fila real | nao medido | 150 rodadas `despertar.js --ator simX-NNN --reservar` (atores distintos) em duas copias da fila viva | **passa** (abaixo) |
| (iii) `validar.js` | nao medido | `node research/ferramentas/validar.js` na copia com conserto e teste instalados: `PASSOU: 7333 documentos, 7333 IDs` | passa |
| (iii) `npm test` | nao medido | `npm test` na copia (contagens das linhas `ℹ tests/pass/fail/skipped` da saida), com conserto, teste e linha em `test/run.js`: **392 testes, 379 pass, 4 fail, 9 skipped**; com o vivo na mesma copia: 374 pass, 9 fail | **reprova** — uma regressao nova |

**Fila real (i).** Script de simulacao: para i de 1 a 150, `node research/ferramentas/despertar.js
--ator <prefixo>-<i> --reservar` na raiz da copia, guardando `ordem.tarefa || ordem.lab`, `papel`,
`estado_atual`. Sequencias comprimidas por `uniq -c`:

- vivo (`fd6d43d6`): `150 x T-179|diretor|bloqueada` — a mesma pasta em todas as rodadas, a anatomia
  de Z-047 (T-080, 35 rodadas) em escala maior;
- consertado (`fc2339b3`): `2 T-155|revisor-critico`, `1 T-179`, `2 T-191`, `2 T-193`, `2 T-200`,
  `2 T-204`, `1 T-080`, `2 T-066`, `2 T-104`, `2 T-215`, `2 T-220` (todos `diretor|bloqueada`), e a
  partir da rodada 21 `130 x LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES|diretor|aberta` — degrau 15.

Na fila real nenhuma pasta foi servida mais de 2 vezes seguidas antes do degrau 15, nem somando os
dois degraus (T-155 recebeu 2 no degrau 7 e 0 no 13, porque o contador do diretor ja chegou armado —
ver achado 3). A parte (i) do criterio fica **cumprida** pelo conserto.

## Achados

### 1. `bloqueante` — o pacote de instalacao reprova `npm test` (Z-056)

O diff dos conjuntos de falha entre as duas execucoes de `npm test` (linhas `✖`, sem tempos)
mostra que o conserto remove as 6 falhas de P1–P5 e introduz **uma**:
`Z-056: armado o freio da faixa 7, a ordem do diretor nomeia o parecer e o caminho de volta`,
`research/testes/operacao.test.js:1874`, `null !== 'T-992'`, mensagem *"a faixa 13 nao tem freio: a
tarefa continua servida"*. Isolado (`node --test --test-name-pattern Z-056
research/testes/operacao.test.js` com o conserto): 0 pass / 1 fail, mesma mensagem.

O controle de Z-056 (linhas ~1867–1878) serve `T-992` a dois diretores com `--reservar` e afirma que
o terceiro ainda a recebe — isto e, grava como controle exatamente a ausencia de freio que o achado 1
de OP-581 manda remover. O conserto esta certo e o teste esta desatualizado; mas o criterio de morte
exige `npm test` verde e a secao 5 de `RES-T-189` propoe instalar em quatro passos que deixariam a
suite vermelha. O integrador instala o que esta na outbox: sem a atualizacao do teste dentro dela, a
integracao ou quebra a suite ou edita um teste fora do rito. O comentario do mesmo teste
(*"A tarefa nao fica orfa (a faixa 13 a serve ao diretor)"*) tambem fica falso depois do conserto.

Causa na selecao de fontes (pergunta 10): `operacao.test.js` ficou fora do bundle por teto
(`RES-T-189` secao 3; `wc -c research/testes/operacao.test.js` no vivo da 418158 B, conferido nesta revisao) [relato: RES-T-189 §3, reconferido por `wc -c`]. A exclusao era de fonte que **media a mesma coisa por outro
caminho** — o comportamento do degrau 13 —, e a entrega declarou a lacuna em vez de esconde-la; a
declaracao e correta, mas nao cumpre o criterio.

As outras 3 falhas (`T-174 E3.7`, `T-174 E3.8` por `git show 31a9b3fc` sem `.git` na copia; *"a
projecao cita a norma de autoridade no endereco que existe"*, `AGENTS.md:254`) reprovam **nas duas
versoes** e nao sao atribuiveis a T-189.

**Menor conserto:** reescrever o controle de Z-056 para afirmar o freio — o terceiro diretor nao
recebe `T-992` e a recusa nomeia a pasta — preservando o que o controle mede (a frase vem do parecer,
nao da contagem: basta afirmar `pareceres_sem_critico_elegivel: []` e a ausencia de `ATENCAO` na
ordem do segundo diretor); corrigir o comentario; entregar `operacao.test.js` alterado na outbox;
rodar `npm test` com o conserto instalado numa copia. Registrado como `OP-853`.

### 2. `menor` — "ate 4 servidas seguidas" contra a letra "no maximo `ATORES_ANTES_DE_ESCALAR`"

Reproduzido (P1 da fixture: `T-9101#7 T-9101#7 T-9101#13 T-9101#13`). Julgamento: **nao viola o
criterio no que ele mede.** O criterio de T-147 nasceu contra repeticao **ilimitada** (35 rodadas em
Z-047; 150 aqui no vivo), e o teste adicional do diretor, na mesma frase, proibe que um freio consuma
o orcamento do outro. Um teto unico por pasta faria o parecer consumir a cota do diretor — o achado 2
de OP-581 com outro nome. A unica leitura que satisfaz as duas metades e "no maximo
`ATORES_ANTES_DE_ESCALAR` por pasta e por degrau", que limita a pasta a 4; o executor declarou a
tensao antes de interpretar (secao 4.2) e P1 afirma os dois tetos. Na fila real o maximo observado
foi 2. Fica como defeito de norma a decidir (`OP-850`), nao como defeito da entrega.

### 3. `menor` — residuo de linhas antigas arma o freio do degrau 13 no dia da instalacao

A propria entrega previu (secao 4.4); medido aqui. Replicando a visita corrente consertada sobre
`research/tarefas` vivo (script que le `tentativas.jsonl`, zera a visita em linha de estado-base
diferente e conta atores sem `recusa` com chave exata `bloqueada`): das 12 tarefas em `bloqueada`,
**T-155** (agente-3, agente-1) e **T-203** (agente-2, agente-4) ja tem 2 atores distintos. Na
simulacao, T-203 nunca foi servida e T-155 so pelo degrau 7. Em consulta (`despertar.js --ator
agente-1`, sem `--reservar`), o vivo serve T-191 ao diretor e o consertado serve `RC-T-155-r2` ao
critico: o contador do parecer recomecou do zero. Efeito limitado e declarado; `OP-851`.

### 4. `menor` — contagem do teste modelo divergente entre resultado e tabela

`RES-T-189` secao 2 diz `frente-cientifica.test.js` (14 testes) "6 pass / 8 fail"; a tabela
`outbox/tabelas/execucao-testes.txt` diz "13 pass / 8 fail" — lendo, parece a soma com os 7 de T-189
(6+7=13). As duas nao dizem o mesmo numero do mesmo objeto. Nao altera conclusao. Conserto: nomear a
quantidade (arquivo isolado ou soma) na tabela.

## Explicação rival

*"Os testes novos passam porque foram escritos contra o conserto, e o vivo so falha por
artefato do harness com stubs."* Excluida: com modulos reais, sem nenhum stub, o vivo falha nos
mesmos 6 com as mesmas mensagens de assercao, e a simulacao sobre a fila real — que nao usa fixture
nenhuma — reproduz no vivo a repeticao (150/150 em T-179) e no consertado o alcance do degrau 15. O
mutante de P6 nao foi refeito aqui; P6 passa nas duas versoes, como declarado.

*"O degrau 15 so foi alcancado porque a fila de hoje nao tem trabalho nas faixas de estado."* Vale
para as duas versoes igualmente (o vivo tambem caiu direto no degrau 13 na rodada 1), entao nao
explica a diferenca. Registro: alcancado o degrau 15, o mesmo lab foi servido 130 vezes seguidas —
o degrau 15 tambem nao tem freio, defeito ja registrado em `OP-632` (aceita, "6/6 lab parado") e fora
de (a)–(d).

## O que não caiu

- Os quatro consertos (a)–(d) fazem o que dizem, conferidos por leitura do diff e por execucao: chave
  propria `bloqueada:parecer` com a visita delimitada pelo estado-base (P2a/P2b); freio do degrau 13
  (P1 e fila real); `porque` condicional com `paredes_apos_fechar` (P4); filtros herdados (P5).
- O criterio (i), que a entrega nao mediu, **passa** na fila real.
- `validar.js` verde com o conserto instalado.
- **Excecao do autor do parecer no filtro (d): coerente com a norma.** `FLUXO.md` linhas 95–99 (lido)
  autoriza explicitamente o autor a fechar o proprio parecer e barra so quem executou; o filtro
  herdado de `bloqueadasElegiveis` existe para que o bloqueador nao decida o proprio reescopo
  **como diretor** (`FLUXO.md` linha 161), ato que nao e o do degrau 7. Sem a excecao, o caso comum —
  critico que escreveu o parecer bloqueante e bloqueou pelo rito — barraria o unico ator que a norma
  nomeia. A ordem dos filtros no codigo (executor antes do bloqueador) impede que a excecao abra a
  porta a quem executou. Decisao: a excecao fica; a proposta 4 da outbox foi recusada porque este
  julgamento e o registro que ela pedia.
- `chave_tentativa` em vez de trocar `estado_atual`: escolha correta — `estado_atual` e lido como o
  estado da tarefa e por `ESTADOS_DE_VEREDITO.has(ordem.estado_atual)`; outros leitores de
  `tentativas.jsonl` (`grep -n tentativasDaVisitaCorrente\|atoresQueBateram\|tentativas.jsonl`)
  passam o estado da tarefa e contam so a chave exata, entao linhas `bloqueada:parecer` nao entram em
  `tentativas_sem_progresso` nem na alocacao de subator alem do nome do ator.
- A recusa da faixa 8 que mentia ("continua servivel no degrau de bloqueio") foi corrigida; a mesma
  frase segue em `FLUXO.md` (secao da faixa 8) — `OP-852`.

## Oportunidades

- `OP-850` — teto por pasta x por pasta e degrau (proposta 1 do executor, aceita).
- `OP-851` — linhas antigas armam o freio no dia da instalacao, T-155 e T-203 hoje (proposta 2, aceita).
- `OP-852` — pontos 5 a 7 de OP-581 fora de T-189, incluindo a frase falsa de `FLUXO.md` (proposta 3, aceita).
- `OP-853` — regressao de Z-056 (achado 1); e a causa do bloqueio desta tarefa.
- Proposta 4 (registro da excecao do autor) **recusada**: o julgamento esta neste parecer, em "O que
  nao caiu"; uma OP de registro duplicaria o lugar onde a decisao ja mora.
