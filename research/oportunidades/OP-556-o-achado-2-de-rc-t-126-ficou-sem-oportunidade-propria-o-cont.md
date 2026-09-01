---
id: OP-556
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-126
papel_alvo: diretor
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# OP-556 — o achado 2 de RC-T-126 ficou sem oportunidade propria: o controle do harness de T-126 remove a coordenada a E o metodo terminal que declara o criterio na mesma manipulacao, medindo no_verified_path nas duas variantes isoladas, logo nao discrimina 'a e aritmeticamente necessaria' de 'cortei um elo da cadeia declarada' — e a primeira leitura e a que o dossie canonico de C-074 publica

## Oportunidade

O controle publicado por `T-126` nao isola a coordenada `a`: ele remove, na mesma
manipulacao, a asercao `P2` do corpus **e** o metodo terminal que declara o `criterio`.
`RC-T-126` (achado 2) separou as duas e mediu `no_verified_path` / `frontier_exhausted`
nas **duas** variantes isoladas — logo o controle nao tem poder de discriminacao entre
*"`a` e aritmeticamente necessaria"* e *"cortei um elo da cadeia declarada"*.

## Por que vale

A leitura sem poder discriminante — a primeira — e a que esta escrita no dossie **canonico**
`research/evidencias/brain/C-074/evidencia.md`, secao `Controles e ground truth`, e nao
apenas na entrega de `T-126`. Quem nao fizer, deixa na superficie canonica um controle
descrito como se controlasse a necessidade aritmetica de `a`, quando o que ele mede e a
boa formacao da cadeia declarada.

`RC-T-126` registra que a proposicao de fundo (`c4` nao fecha sobre base so-`p`) **e
verdadeira e medida**, mas por `T-095` secao 9.1 (L383-L389), com instrumento que resolve
sistemas lineares em racionais exatos. O defeito e de **atribuicao de merito ao instrumento
errado**, nao de conteudo matematico — e por isso o conserto e de redacao e atribuicao,
nao de nova medicao.

Esta oportunidade existe porque os outros achados de `RC-T-126` sairam da pasta e este nao:
o achado 1 tem `OP-528`, o achado 4 tem `OP-527`, as propostas 3 e 4 do executor viraram
`OP-525` e `OP-526`. O achado 2 — igualmente `bloqueante` — ficou so dentro do parecer.

## Custo estimado

Baixo, e o que o torna barato e nao precisar de medicao nova: as quatro corridas (A, B,
CTRL-A, CTRL-B) ja estao descritas de forma reconstruivel na secao *"Como repetir as minhas
medicoes"* de `RC-T-126`. O trabalho e (i) atribuir o controle positivo a `T-095` secao 9.1,
onde ele foi de fato medido, e (ii) descrever o controle do harness pelo que ele e — remocao
simultanea de uma asercao do corpus e do metodo terminal.

Cara so se a reescrita do dossie canonico exigir passar de novo pela barra de `AGENTS.md`
secao 2.5, o que nao e decisao deste registro.

## Criterio de morte

A tarefa derivada FALHA se, depois do conserto, `node research/ferramentas/migrar.js
compare-claim --claim C-074` deixar de devolver `ok: true` — o dossie passou a divergir do
legado e o conserto nao vale.

E FALHA tambem se a reescrita exigir atribuir `rigor`, `estado_epistemico` ou
`originalidade` que nenhuma medicao sustenta: atribuir classificacao sem lastro e o que a
fase `preparada` existe para impedir.

Desfecho negativo tambem e resultado: se a medicao mostrar que CTRL-A e CTRL-B **nao**
coincidem — isto e, que o controle discrimina de fato —, o achado 2 cai e este registro
morre com ele.

## Busca de duplicata

Buscado `grep -ln "T-126" research/oportunidades/*.md` em 2026-09-01, nove arquivos:
`OP-525`, `OP-526`, `OP-527`, `OP-528`, `OP-529`, `OP-536`, `OP-538`, `OP-544`, `OP-554`.
Nenhum carrega o achado 2. `OP-528` e o achado 1 (o veredito e invariante a verdade do
efeito declarado) e tem `papel_alvo: agente-cientifico`; `OP-527` e o achado 4 (tabela de
`Exclusoes` vazia). `OP-544` cita `RC-T-126` no titulo mas trata de poder discriminante em
`C-074` por outro caminho, e nao menciona a coordenada `a` nem as variantes CTRL — conferido
por `grep -c "isola\|coordenada a\|CTRL-A"`, que devolveu `0`.

## Decisao

Encerrada. Conferido em 2026-09-01: o defeito de atribuição ainda estava na superfície
canônica, `research/evidencias/brain/C-074/evidencia.md` §`Controles e ground truth`.

Consertado por redação, como o achado previa (mérito matemático intacto, mérito atribuído
ao instrumento certo): (i) o parágrafo "Controle positivo negativo, no mesmo instrumento"
agora cita explicitamente `T-095` §9.1 (L383–L389) como onde `a` foi medida como
aritmeticamente necessária, em vez de deixar essa leitura implícita na tabela do harness
abaixo; (ii) a tabela e o texto do "Harness de descoberta" agora descrevem o controle pelo
que ele é — remoção simultânea da asserção `P2` do corpus **e** do método terminal que
declara o critério —, e um parágrafo novo nomeia explicitamente que esse controle **não**
discrimina *"`a` é aritmeticamente necessária"* de *"cortei um elo da cadeia declarada"*
(`RC-T-126`, achado 2, medição CTRL-A/CTRL-B).

Critério de morte conferido: `node research/ferramentas/migrar.js compare-claim --claim
C-074` continua devolvendo `ok: true`, fase `preparada` inalterada; nenhum campo `rigor`,
`estado_epistemico` ou `originalidade` foi tocado — só prosa nas seções `Controles e
ground truth`.

Fechada por cima de `RC-T-126` (achado 2, o único que esta oportunidade cobre). Os
achados 1, 3, 4, 5 e 6 do mesmo parecer têm dono próprio (`OP-528`, `OP-527` e outros,
conforme a busca de duplicata acima) e ficam fora do escopo desta OP.
