---
id: OP-467
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: auditoria de 2026-08-26 a pedido do dono: conferir se o README dos 6 objetivos sobrevive a exclusao de legacy/
papel_alvo: diretor
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# OP-467 — legacy/artigos/ e o unico bloco do legado sem copia fora dele: 10 diretorios de preprint mais INDEX.md saem da arvore de trabalho na exclusao e so voltam por git show, e nenhum registro diz se algum ainda esta em redacao ativa

## Oportunidade

`legacy/artigos/` — 72 arquivos, 53 rastreados no git, 14 diretorios incluindo os 10
preprints numerados e `INDEX.md` — e o unico bloco citado pelo README dos 6 objetivos que
**nao tem copia fora de `legacy/`**. Ele nao entrou em `fontes-legadas/` porque o manifesto
`research/migracao/propriedade.md` declara **origens** do conhecimento, e os preprints sao
consumidores do brain, nao origens. A regra e coerente; o efeito colateral e que a exclusao
tira os 10 preprints da arvore de trabalho, e voltar exige `git show` arquivo a arquivo.

A frase falseavel: **existe ao menos um preprint em `legacy/artigos/` cuja redacao ainda esta
ativa** — e nesse caso a exclusao nao e arqueologia, e interrupcao de trabalho em curso.

## Por que vale

`fontes-legadas/README.md` §1–§3 fecha a lista do que a exclusao perde e conclui "arqueologia,
nao perda". Essa conclusao vale para codigo validado e dado regeneravel. Ela **nao foi testada
contra texto em redacao**: um `.tex` a meio caminho nao e recuperavel-e-pronto, porque quem
escreve precisa do arquivo aberto, nao de um blob.

O sinal disponivel e fraco nos dois sentidos. O ultimo commit que tocou `legacy/artigos/` e
`425706c`, de 2026-08-18 — oito dias antes desta auditoria, e um `autocommit`, que nao
distingue edicao humana de rotina. Nao da para concluir nem "abandonado" nem "ativo".

Se nao fizer: a exclusao acontece e a resposta so aparece quando alguem for escrever.

## Custo estimado

Baixo — uma leitura, nao uma migracao. Abrir os 10 `INDEX.md`/`.tex` e responder por preprint:
publicado, arquivado ou em redacao. Se algum estiver em redacao, a decisao seguinte (copiar
para fora, ou aceitar a pausa) e do dono e cabe em uma linha.

O que a encareceria: tratar isto como migracao de entidade. Nao e. Nenhum preprint precisa
mudar de fase para a pergunta ser respondida.

## Criterio de morte

A tarefa derivada **falha** se, depois de classificar os 10 preprints, nenhum estiver em
redacao ativa **e** nenhum registro de `research/` tiver dependido de um caminho
`legacy/artigos/...` como arquivo de trabalho. Nesse caso a conclusao de §4.4 de
`fontes-legadas/README.md` fica confirmada como estava e a oportunidade se encerra sem
producao — a perda ja era aceita, so faltava dize-lo.

## Busca de duplicata

`git grep -lI "artigos" -- research/oportunidades` devolveu 6 arquivos: `OP-024`, `OP-137`,
`OP-240`, `OP-266`, `OP-274`. Nenhum trata de sobrevivencia de `legacy/artigos/` a exclusao —
`OP-240` e `OP-274` citam preprints pelo **conteudo** (enunciado de C4, procedencia do item 7),
nao pelo destino do diretorio.

Nao duplica `OP-414`, que declara o alvo de excluir `legacy/` e mede a distancia em entidades
do manifesto: `artigos/` esta fora do manifesto por construcao, e por isso escapou daquela
medicao. Esta oportunidade cobre exatamente a lacuna que aquela medida nao alcanca.

Relacionado, sem sobrepor: o preprint `coordenadas_primoriais/` ja e conhecido como orfao
(sem C-ID e fora de `artigos/INDEX.md`), o que e um problema de autoridade, nao de
sobrevivencia de arquivo.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
