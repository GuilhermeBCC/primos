---
id: OP-277
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-080 (medido ao emitir RC-T-080)
criado_em: 2026-08-20
atualizado_em: 2026-12-10
---

# OP-277 — o portao de ground truth de T-080 para em pi(10^7) e a medicao usa primos ate 10^8: 88 por cento dos primos percorridos ficam fora de toda tabela conferida

> Medido por `agente-2` ao escrever `RC-T-080`, achado 3.

## Oportunidade

`T-080` §3.2 declara que o programa "confere **tres** tabelas conhecidas antes de imprimir
qualquer medicao e aborta com `rc=1` se qualquer uma falhar". As tres param em `π(10⁷)`,
`A023816` ate `n = 16`, e fatoracao direta ate `n = 10`. **O crivo foi rodado a `10⁸` e a
medicao maior usa primos ate `nk = 10⁸`** — logo o portao que a entrega descreve como gate da
medicao inteira nao alcanca a faixa que a medicao mais usa.

## Por que vale

Entre `10⁷` e `10⁸` estao `π(10⁸) − π(10⁷) = 5.761.455 − 664.579 = 5.096.876` primos, **88 % de
todos os primos que a medicao percorre**. A regeneracao independente da §3.2 (a coluna `(2,1)`
reproduzindo os cinco valores de `T-059`) estende a validacao ate `nk = 2·10⁷`; a faixa
`(2·10⁷, 10⁸]` — usada por `(3,1)`, `(5,2)` e `(10,3)` — fica sem cobertura de nenhum dos dois
mecanismos.

**Nao ha evidencia de erro**, e isto nao e alegacao de bug: reconferi que as quatro `c(n,m)`
recomputam de Stirling a seis casas, que as colunas `ω`, `log C/k` e `ω·log(nk)/log C` sao
mutuamente consistentes nos oito pontos publicados, e que cada `ω` publicado e menor que o
`π(nk)` correspondente. O achado e sobre o **alcance declarado do portao**.

**O que se perde ao nao fazer:** o crivo e a maquinaria de Legendre de `T-080` sao o tipo de
codigo que outra tarefa reaproveita. Quem reaproveitar herda um gate que para uma decada antes
do uso e le a frase "aborta com `rc=1` se qualquer uma falhar" como se cobrisse tudo. Um erro
de borda de crivo perto do limite superior — que e onde eles moram — passaria pelas tres
conferencias sem tocar nenhuma.

**O conserto e uma linha:** acrescentar `π(10⁸) = 5.761.455` a lista de ground truth. O crivo ja
esta construido quando as tres conferencias rodam, entao o custo marginal e zero.

## Custo estimado

Muito baixo. Uma constante tabelada e uma comparacao, no codigo que ja existe. O que a encarece
e apenas que o `.c` de `T-080` foi escrito no scratchpad da sessao e fora do repositorio (§3.2),
entao pode precisar ser reescrito antes de ser consertado — o que e, por si, o segundo motivo
para registrar.

## Critério de morte

A tarefa derivada falha se acrescentar a conferencia sem que ela **cubra o limite superior
efetivamente usado** pela medicao — isto e, se o gate continuar parando abaixo do maior `nk`
que o programa percorre. Falha tambem se o conserto for feito sem regenerar as medicoes: um
gate novo que nunca rodou contra os numeros publicados nao mede nada sobre eles.

## Busca de duplicata

Buscado na fila aberta por achados sobre ground truth, crivo, portao de verificacao e faixa nao
coberta: nada encontrado com esta anatomia. `OP-164` (controle positivo entra como prova de
poder sem que ninguem meca se o mutante e degenerado) e vizinha no espirito — verificacao que
nao verifica o que se supoe — mas trata de controle positivo em outro contexto e nao do alcance
de um gate de crivo. `OP-276`, da mesma rodada e da mesma tarefa, trata do criterio de morte de
`T-082`.

## Decisão

**Aceita em 2026-08-31, bloqueada por ausência do artefato + imutabilidade de entrega.**
Conferi que não há `.c` nenhum de `T-080` no repositório — nem em `research/tarefas/T-080/`
nem em `fontes-legadas/` —, exatamente como a própria oportunidade registra ("o `.c` de
`T-080` foi escrito no scratchpad da sessão e fora do repositório"). Não há código-fonte para
eu adicionar a linha do gate. O que existe no repositório é a afirmação, em
`T-080/outbox/resultado.md` §3.2, de que o gate cobre a medição inteira — e `outbox/` é
imutável por construção (`research/governanca/protocolos/historico-de-arquivo.md` §1). O
critério de morte da própria oportunidade exige, além de acrescentar a constante, "regenerar
as medições": isso significa reescrever o crivo do zero, recompilar e rodar a `nk=10^8`
inteiro — trabalho de escala de nova rodada de tarefa, não de edição de uma linha, porque a
linha não tem onde morar. `T-080` está `bloqueada`; reabri-la é reescopo do diretor, fora
deste lote.
