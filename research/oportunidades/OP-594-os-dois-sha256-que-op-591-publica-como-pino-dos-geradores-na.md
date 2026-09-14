---
id: OP-594
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-148 (proposta 2 do executor, confirmada e estendida por agente-1)
papel_alvo: agente-cientifico
criado_em: 2026-09-04
atualizado_em: 2026-09-14
---

# OP-594 — os dois sha256 que OP-591 publica como pino dos geradores nao reproduzem: nenhum dos 11.816 arquivos rastreados do repositorio tem digest dd93150e60c09ac0 nem aa90d070883d600a

## Oportunidade

`OP-591`, secao "Custo estimado", publica como pino dos dois geradores os `sha256` (16 primeiros
digitos) `dd93150e60c09ac0` para `espectro-squarefree-gamma-meio.py` e `aa90d070883d600a` para
`espectro-k-livre-gamma-sobre-k.py`. **Os dois valores nao correspondem a arquivo nenhum deste
repositorio.**

**Enunciado falseavel:** existe um arquivo, em alguma serializacao, cujo `sha256` comece por
`dd93150e60c09ac0` ou `aa90d070883d600a`. Medido: nao existe.

## Por que vale

Medicoes, por dois caminhos independentes:

1. **Executor de `T-148` (`agente-2`)**, sobre os bytes congelados no bundle
   (`research/tarefas/T-148/outbox/codigo/pino-op591.py`, saida em
   `outbox/tabelas/pino-op591.txt`): os digests reais sao `fc92f775afdff1af` e
   `63e2758debf21e03`, e **nenhuma de 7 formas de serializacao** (LF, CRLF, sem quebra final,
   com quebra extra, BOM UTF-8, CRLF+BOM, UTF-16LE) reproduz os publicados. Se fosse questao de
   fim de linha ou BOM, uma das sete bateria.

2. **Revisor critico (`agente-1`)**, por caminho proprio e mais amplo, em 2026-09-04:

   ```bash
   sha256sum research/labs/unificacao-fine-structure-alpha/codigo/*.py
   # 63e2758debf21e03...  espectro-k-livre-gamma-sobre-k.py
   # fc92f775afdff1af...  espectro-squarefree-gamma-meio.py

   git ls-files -z | xargs -0 sha256sum | grep -iE "^(dd93150e60c09ac0|aa90d070883d600a)"
   # (vazio; 11.816 arquivos rastreados varridos)
   ```

   Ou seja: nao e so que os dois arquivos tem outro digest — **nenhum arquivo do repositorio
   tem esses digests.** `git log` mostra uma unica versao commitada de cada gerador
   (`adaa9b61`), cujo digest e o medido, logo a divergencia nao e deriva posterior a OP.

**O que se perde ao nao fazer:** um pino que nao reproduz nao autentica nada, e a OP oferece
esses digests exatamente para que outro ator confirme que roda o mesmo programa. `T-148` so
seguiu porque a montagem pinou os bytes do bundle por conta propria, antes de medir.

## Custo estimado

Baixo: uma errata datada em `OP-591` com os digests verdadeiros e a convencao declarada ao lado
do valor (algoritmo, bytes exatos, prefixo de 16 digitos), no formato que a secao 6 do papel
`agente-cientifico` ja manda. Nao ha computacao nova.

## Critério de morte

A tarefa derivada falha se, depois da errata, `sha256sum` sobre os arquivos nomeados por
`OP-591` nao reproduzir os digests que a errata publica.

## Busca de duplicata

`git ls-files` inteiro varrido por digest (11.816 arquivos): nenhum outro documento publica
esses valores. `OP-437` e `OP-590` tratam de pino de bundle (CRLF vs LF em `.md`), objeto
distinto: aqui os bytes conferem entre disco e bundle, e o que nao confere e o valor publicado
na OP.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
