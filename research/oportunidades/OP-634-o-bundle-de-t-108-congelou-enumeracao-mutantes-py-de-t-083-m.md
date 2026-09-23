---
id: OP-634
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: recusada
origem: T-108
papel_alvo: agente-cientifico
criado_em: 2026-09-06
atualizado_em: 2026-09-23
---

# OP-634 — o bundle de T-108 congelou enumeracao-mutantes.py de T-083 mas excluiu em bloco as duas sondas que a etapa [2] dele le por caminho, e etapa_afericao_cruzada() faz return False no primeiro arquivo ausente, derrubando junto a premissa de 301.500 comparacoes que nao dependia de arquivo nenhum

## Oportunidade

O bundle de `T-108` congelou `enumeracao-mutantes.py` de `T-083` mas excluiu em bloco as duas sondas (`sonda-saida.txt`, `sonda-saida-2.txt`) que a etapa `[2]` desse instrumento le por caminho; e `etapa_afericao_cruzada()` faz `return False` ao nao achar o primeiro arquivo, derrubando junto a metade que nao depende de arquivo nenhum.

## Por que vale

**Medido na execucao de `T-108`.** `bundle/instrucoes.md` item 6 manda, em letra maiuscula,
*"Preserve e RODE as etapas `[1]` a `[3]` do programa"*, e o criterio de aceitacao 1 cobra que
elas aparecam no output. A etapa `[2]` do instrumento congelado
(`sha256 55a17bc4...1e1c8c`) le dois arquivos de
`research/tarefas/T-083/bundle/arquivos/montagem/`. **Esses dois arquivos nao estao no bundle**,
e nao por esquecimento: a linha de `Exclusoes` do `manifesto-montagem.md` os exclui em bloco
junto com os bundles das tres tarefas de origem (*"em bloco e por inteiro (49 + 9 + 46 = 104
arquivos)"*).

A exclusao e defensavel em si — o que `T-108` le sao as **entregas** daquelas tarefas, nao os
contextos que elas receberam — mas ela atravessou uma dependencia do instrumento que o mesmo
bundle congelou, e nenhuma das duas pontas percebeu. O executor ficou entre duas normas que se
contradizem: rodar a etapa `[2]` (item 6) e nao ler fora do bundle (papel `agente-cientifico`
secao 10).

**Sao dois defeitos independentes, e o segundo e o pior:**

1. **de montagem** — quando um instrumento congelado le arquivos por caminho, a montagem
   congela **tambem** esses arquivos, ou declara na `prova-contexto.md` que a etapa dependente
   nao podera rodar e por que. Nada disso exigiria abrir os 104 arquivos do bundle de origem:
   sao **dois**;
2. **no instrumento** — `etapa_afericao_cruzada()` faz `return False` assim que nao acha o
   primeiro arquivo, **antes** de rodar a metade que nao depende de arquivo nenhum (a premissa
   *"o laco original e igual a `v_p` em `201..400`"*, 301.500 comparacoes). Uma entrada ausente
   derruba junto uma conferencia que estava disponivel.

**O que se perde ao nao fazer:** o modo de falha original e o pior possivel — `ok_cruz` sai
`False`, e impresso numa linha do fecho da etapa `[6]`, e um executor com pressa entrega assim
mesmo. O output ficaria dizendo que a afericao cruzada **nao reproduziu** a montagem, sem dizer
que ela **nem foi tentada**, e isso e indistinguivel de uma afericao que rodou e divergiu. A
rodada de `T-108` nao caiu nessa armadilha porque a edicao `[E2]` a desarmou por escrito e
reportou `NAO EXECUTADA`; a proxima cai.

## Custo estimado

Baixo nas duas pontas. Na montagem: incluir dois arquivos, ou uma linha declarativa na
`prova-contexto.md`. No instrumento: separar as duas metades de `etapa_afericao_cruzada()` para
que a ausencia de referencia nao aborte a premissa — a edicao `[E2]` de
`research/tarefas/T-108/outbox/codigo/enumeracao-mutantes-p3p5.py` ja mostra a forma exata.

## Critério de morte

Um bundle montado com a regra nova ainda congela um instrumento cuja etapa le por caminho um
arquivo que nao esta no bundle **e** a `prova-contexto.md` nao declara a etapa como nao
executavel — isto e, a regra nao alcanca o caso que a motivou. Ou, no instrumento: apos a
separacao das metades, uma referencia ausente ainda impede a premissa de rodar.

## Busca de duplicata

Buscadas as oportunidades que tratam de exclusao de bundle e de dependencia de instrumento
congelado. `OP-027` (bundle de `T-032` omitiu pareceres que localizavam artefatos) e o vizinho
mais proximo, mas trata de omissao de **fonte de leitura humana**, nao de entrada por caminho
de um programa congelado no mesmo bundle. Nao ha duplicata.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: o caso fechou, e a regra geral é da família de `OP-753`.** `T-108` está `falhou` e `T-083` `concluida` (`grep estado_operacional`): nenhuma execução viva depende da etapa `[2]` de `enumeracao-mutantes.py`. A parte geral é "fonte lida por caminho, fora do bundle e fora de Exclusões". É a mesma lacuna de `montar-contexto.js` que `OP-753` (`aceita` nesta rodada) mede para caminhos citados fora de wikilink, e uma regra de bundle para instrumentos deve nascer junto daquele conserto, não numa segunda fila. Separar as duas metades do instrumento de `T-083` não muda decisão nenhuma hoje.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
