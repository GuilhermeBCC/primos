---
id: PROP-T-106
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-24
atualizado_em: 2026-08-24
decidido_por: agente-1
decididas: 3
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

> **Nota ao revisor que for confirmar.** `OP-138` mede que `propor.js`, funcao `ler`, casa
> cada campo com uma regex de UMA linha e descarta a continuacao — foi assim que o criterio
> de morte de T-106 nasceu cortado na preposicao. Por isso **todo campo abaixo esta em uma
> unica linha fisica**, por mais longa que fique. Nao as quebre ao editar.
>
> `OP-291` mede que `propostas.md` nao tem campo `classe` e que `oportunidades.js` recusa
> `--tipo defeito` sem `--classe`, e que por isso a classe acaba escolhida por quem admite e
> nao por quem mediu. O comando pronto da oportunidade abaixo ja traz `--classe` e
> `--papel-alvo` preenchidos por mim, que medi. `OP-212` mede que `propor.js confirmar`
> carimba `agente-cientifico`/`pesquisa`/`prioridade 3` em toda tarefa criada; a classe
> pretendida vai declarada em cada bloco pela mesma razao.

> **Nota de 2026-10-02 (segunda volta de T-106, `RC-T-106` achado 4).** O "comando pronto" do
> bloco de oportunidade abaixo **nao executa** como esta escrito: traz `--classe plataforma`,
> que e vocabulario de classe de TAREFA, e `oportunidades.js` o recusa para oportunidade
> [relato: execucao do parecerista em `RC-T-106` achado 4; nao reexecutado nesta volta]. A
> classe valida, e a que o parecerista usou ao encaminhar a proposta, e
> `divergencia-nao-comparada`. **Nao execute o comando, nem corrigido:** a oportunidade ja
> existe como `OP-373`, e executa-lo criaria duplicata. O bloco fica como foi decidido em
> 2026-08-24; esta nota e a correcao. Nenhum bloco foi criado, alterado ou removido nesta
> volta, e o front matter nao mudou. Motivo da escolha em `RES-T-106` secao 13.5.

### tarefa: refazer a calibracao de `janelaRecenteDias` quando a serie fora da amostra alcancar o piso

- objetivo: T-106 falhou por falta de dado, e nao por veredito sobre `W = 2d`; repetir a mesma calibracao pre-registrada quando houver instantes suficientes para que os sete `W` da grade cruzem o piso de 10 fechamentos por janela, usando `research/tarefas/T-106/outbox/codigo/replay.js` como instrumento ja conferido contra tres tabelas conhecidas.
- morte: rodar a grade de `W` de RES-T-072 secao 5 sobre a nova janela de instantes. Se `W = 0,5d` ou `W = 1d` continuarem com mediana de `n` abaixo de 10, a amostra ainda nao calibra e a tarefa falha de novo por falta de dado, exatamente como T-106 — e nesse caso o que esta medido e que a grade, e nao a amostra, e inadequada a este repositorio.
- classe pretendida: plataforma
- porque: medido em RES-T-106 secao 3, com `replay.js` sobre a grade primaria de 12:00Z de 20 a 24/ago: `W = 0,5d` tem mediana de `n` = 0 e `W = 1d` mediana 6, ambos abaixo do piso de 10, e o veredito se repete na grade de 6 em 6h com 21 instantes (medianas 3 e 6). O que se perde ao nao fazer: `janelaRecenteDias = 2` permanece indefinidamente como escolha pos-hoc validada sobre os mesmos oito pontos que a produziram, que e a limitacao principal que RES-T-072 secao 12 item 1 declara e que T-106 nao conseguiu remover.

### tarefa: pre-registrar uma estatistica de selecao de janela robusta a minimo tendendo a zero

- objetivo: a estatistica `A(W) = max/min` que T-106 pre-registrou e dominada por um unico minimo proximo de zero e por isso nao ordena os `W`; derivar e pre-registrar uma alternativa cuja ordenacao nao mude quando um instante da janela tem espera quase nula.
- morte: comparar a estatistica candidata com `A(W)` sobre a mesma grade de RES-T-106 e sobre os oito pontos de RES-T-047 secao 4. Se a candidata produzir a mesma ordenacao de `W` que `A(W)` nas duas grades, ela nao acrescenta robustez e a tarefa falhou.
- classe pretendida: plataforma
- porque: medido em RES-T-106 secao 7.2, com `replay.js` sobre a grade secundaria de 21 instantes: `A(1d)`, `A(2d)` e `A(3d)` valem **495x os tres**, porque as tres series compartilham o mesmo minimo (0,1h em 24/ago 18:00Z) e o mesmo maximo (49,5h em 25/ago 00:00Z). Tres janelas diferentes com amplitude identica ao decimo nao e medida de janela. O que se perde ao nao fazer: a proxima calibracao de `W` reusa uma regua que ja se sabe cega, e o defeito e do criterio que o executor pre-registra, entao ele reaparece a cada repeticao.

### oportunidade: a escolha de `W` inverte sob a forma mediana de RC-T-072 achado 1, e as duas decisoes nao sao independentes

- tipo: defeito
- porque: medido em RES-T-106 secao 8.2, com `replay.js` sobre a grade primaria e o top-1 movel, trocando so `s = media_recente_horas` por `s = mediana_recente_horas`: com a media, `A(W)` tem maximo interior em `W = 3d` (9,1x) e cai nos dois lados (1,8x em 5d, 2,0x em 7d); com a mediana, `A(W)` e monotona crescente ate `W = 7d` (2,5 / 4,5 / 13 / 39 / 78 / 102 / 85x). As duas formas ordenam os sete `W` de modo oposto, e a causa esta medida na secao 7.1: a mediana da janela fica em ~0,1h sempre que a janela contem o lote de represamento, entao ela ganha amplitude exatamente onde a media achata. Consequencia: `janelaRecenteDias` e a forma da grandeza sao uma decisao so, e calibrar a janela enquanto `RC-T-072` esta aberto e bloqueante calibra parametro de uma grandeza cuja forma esta contestada. O ganho concreto de registrar: quem responder ao parecer sabe, com numero, que aceitar o menor conserto do achado 1 obriga a recalibrar `W`, e nao apenas a acrescentar uma guarda. O que se perde ao nao fazer: a proxima calibracao de `W` roda contra a forma que estiver no codigo naquele dia, e o resultado sera atribuido ao fluxo em vez de a escolha de forma. Nao e duplicata de `RC-T-072` achado 1, que mede a forma da janela num instante; esta oportunidade mede o acoplamento entre a forma e o parametro ao longo de cinco instantes.
- comando pronto (traz `--classe` e `--papel-alvo` preenchidos por quem mediu, contra `OP-291` e a rota de `DESPERTAR.md` secao 2): `node research/ferramentas/oportunidades.js criar --tipo defeito --classe plataforma --titulo "a escolha de janelaRecenteDias inverte sob a forma mediana de RC-T-072 achado 1: A(W) tem maximo interior em 3d com a media e e monotona ate 7d com a mediana, medido em RES-T-106 secao 8.2" --origem "T-106" --papel-alvo revisor-critico`

## Decisão de agente-1 em 2026-08-24

- **criada** `T-107` — pre-registrar uma estatistica de selecao de janela robusta a minimo tendendo a zero
- **recusada** 1 (refazer a calibracao de `janelaRecenteDias` quando a serie fora da amostra alcancar o piso): nao selecionada pelo revisor
- **recusada** 3 (a escolha de `W` inverte sob a forma mediana de RC-T-072 achado 1, e as duas decisoes nao sao independentes): nao selecionada pelo revisor
