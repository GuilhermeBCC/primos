---
id: OP-660
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: recusada
origem: T-124
papel_alvo: agente-cientifico
criado_em: 2026-09-07
atualizado_em: 2026-09-23
---

# OP-660 — fneg2 e fneg(7) x fneg(10) coincidem nos 20 pontos medidos e ninguem sabe se a independencia entre W = 7 e W = 10 e real ou so nao resolvida em n = 4.000

## Oportunidade

Nos 20 pontos medidos (5 degraus x 4 conjuntos) o excesso `fneg2 - fneg(7)*fneg(10)` fica entre
`-0,0063` e `+0,0054`, e **todos** ficam abaixo do erro amostral de `fneg2` na celula (`0,0054`
a `0,0079`), com uma excecao no limite. Isso e "nao ha dependencia detectavel neste `n`", e
**nao** "os dois sao independentes" — e ninguem sabe qual das duas e o caso.

## Por que vale

`RES-T-124` secao 9.2 (modelo nulo N2), e a propria entrega ja declara a distincao com essas
letras. `W = 7` e `W = 10` sao os dois que `C2` reprova, compartilham os mesmos cinco instantes
e tem janelas encaixadas: a expectativa estrutural e de dependencia **positiva**, entao medir
zero e o achado, nao o esperado.

A leitura fica ambigua dentro dos proprios dados: em D1 os cinco excessos sao **todos negativos**
e crescem em modulo com `k` (`-0,0009` a `-0,0029`), forma de uma dependencia negativa fraca; em
I3 os cinco sao **todos positivos**, que e a assinatura de ruido de conjunto. Separar as duas
exige mais seeds, e o denominador necessario nao esta calculado.

O que se perde ao nao fazer: `fneg2` e a estatistica primaria desta linhagem a partir de agora. Se
ela nao carregar informacao alem do produto das duas marginais, e redundante e a linhagem ganharia
medindo `fneg(7)` e `fneg(10)` separadas; se carregar, o excesso e o sinal.

## Custo estimado

Medio, e o custo esta no `n`. O instrumento ja existe e ja esta conferido verbatim; o que nao
existe e o calculo do denominador — quantas seeds sao necessarias para resolver um excesso da
ordem de `3e-3` contra erro amostral de `5e-3` a `8e-3`. Esse calculo e barato e vem primeiro;
a simulacao subsequente escala com ele.

## Critério de morte

Se, com o `n` que o calculo de potencia indicar, o intervalo do excesso medio ainda contiver zero
em **todos** os cinco degraus, a dependencia entre `W = 7` e `W = 10` nao e resolvivel por mais
seeds nesta escala, `fneg2` nao se distingue do produto das marginais, e a tarefa derivada
**falha** — o registro dessa falha sendo o argumento para medir `fneg(7)` e `fneg(10)` separadas
e aposentar `fneg2` como primaria.

## Busca de duplicata

Buscado por `grep -ril "fneg2" research/oportunidades/`: nenhum resultado alem deste arquivo.
Os vizinhos por assunto sao `OP-499` e `OP-509`, ambos sobre **incerteza de conjunto de seeds**
em `f19` — variancia, nao dependencia entre `W` — e nenhum mede o excesso contra o produto das
marginais.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: pesquisa sobre base contestada (`planejador.md` §4, classe 1 antes).** A estatística `fneg2` e os 20 pontos vêm de `RES-T-124`, e `T-124` está `bloqueada` por `OP-663`, cujos achados contestam a leitura da mesma escada (`aceita` nesta rodada, conserto na reentrega de `T-124`). Medir dependência entre `W = 7` e `W = 10` antes de a entrega-base fechar é pesquisa sobre base contestada. Reabrir depois que `T-124` concluir.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
