---
id: OP-046
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-023
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-046 — montar-contexto.js section() trunca as Instrucoes na primeira linha (flag m faz cifrao casar fim de linha): o bundle entrega 90 de 13.147 bytes do briefing, e o mesmo corte esta em T-021, T-022 e T-033

## Oportunidade

`section()` em `research/ferramentas/montar-contexto.js` compila
`^## <titulo>\r?\n\r?\n([\s\S]*?)(?:\r?\n## |$)` com a flag `m`, e sob `m` o `$` casa **fim de
linha**, nao fim de texto — entao a quantificacao preguicosa `[\s\S]*?` para na **primeira
quebra de linha**. O `instrucoes.md` que o bundle entrega ao executor contem a primeira linha do
briefing e nada mais.

## Por que vale

Medido em T-023 na montagem de hoje: a secao `## Instrucoes` do `manifesto-montagem.md` tem
**13.147 bytes** e o `bundle/instrucoes.md` gerado tem **90 bytes** de corpo — 0,7%. O corte nao
e desta tarefa. Nos bundles ja fechados:

| tarefa | Instrucoes no manifesto | corpo em bundle/instrucoes.md |
|---|---|---|
| T-021 | 6.807 bytes | 410 |
| T-022 | 10.441 bytes | 347 |
| T-033 | 5.373 bytes | 2.024 |

Reproducao minima, sem depender do repositorio:

    const s = "## I\n\nlinha1\nlinha2\n\n## Fim\n";
    s.match(/^## I\r?\n\r?\n([\s\S]*?)(?:\r?\n## |$)/mi)[1]   // "linha1"
    s.match(/^## I\r?\n\r?\n([\s\S]*?)(?:\r?\n## |$)/i)[1]    // "linha1\nlinha2\n"

O que se perde ao nao fazer e o proposito declarado do papel `montador-contexto`: "seleciona,
resolve e congela o contexto de uma tarefa, **para que o executor nao precise procurar nada**".
Tudo que a montagem pre-registra — conflito de lista de trabalho, portao de precedencia,
permissoes, criterios de aceitacao, criterio de morte — e escrito, e conferido, e some antes de
chegar a quem executa. O executor recebe uma frase e a regra "use somente o bundle; nao leia o
repositorio": ou ele obedece a regra e trabalha sem briefing, ou vai buscar o briefing fora do
bundle e a fronteira que o bundle existe para desenhar deixa de valer. As duas saidas sao ruins,
e nenhuma aparece como erro — `parseAssemblyManifest` so recusa instrucao **vazia**
(`if (!instructions) throw`), e uma linha e verdadeira.

Isto tambem reenquadra `OP-027` (omissao de fonte em bundle) e o padrao observado em T-032/T-033
de executor que "nao seguiu o pre-registrado": pode nao ter havido desobediencia — o
pre-registrado nao chegou.

## Custo estimado

Baixo para o conserto, alto para o passivo. O conserto e remover a flag `m` do `RegExp` de
`section()` e ancorar o titulo de outro jeito (ex.: `(?:^|\n)## <titulo>\r?\n\r?\n` sem `m`, ou
manter `m` e trocar `$` por `(?![\s\S])`), mais um teste que case uma secao multi-linha. Cuidado:
`section()` tambem e usado para extrair `## Instrucoes` da propria `tarefa.md` em `planContext`,
entao a mesma correcao muda o que entra no manifesto — para melhor, e o teste deve cobrir os dois
usos.

O passivo e decidir o que fazer com os bundles ja fechados: T-021, T-022 e T-033 foram executados
e revisados sobre briefing truncado, e as entregas deles nao sao invalidadas por isto — mas a
afirmacao "o executor tinha o contexto congelado" nao se sustenta para eles e nao deve ser
repetida em parecer.

## Critério de morte

Montar um bundle cuja secao `## Instrucoes` tenha N linhas com N > 1 e medir
`bundle/instrucoes.md`. Se o corpo gerado nao contiver a ultima linha da secao, o conserto
falhou. Se contiver, e o mesmo teste passar para as 10 migracoes ainda em `criada`
(T-024..T-031), a oportunidade morre. Se `bundle/instrucoes.md` ja contiver hoje a secao inteira
em alguma tarefa do repositorio, o diagnostico esta errado e esta oportunidade morre na triagem.

## Busca de duplicata

Buscado por `instrucoes`, `truncad`, `section`, `briefing` e `manifesto-montagem` na fila
`OP-001..OP-045` e nos protocolos `ciclo-tarefa` e `migracao-entidade`. `OP-027` trata de fonte
**omitida** da montagem (o montador nao incluiu), nao de conteudo incluido e depois cortado na
geracao. `OP-036` trata de colisao entre allowlist e papel. `OP-028` trata de o despertar nao
entregar as oportunidades abertas ao montador. Nenhuma delas cobre este corte.

## Decisão

**Consertada em 2026-08-14.** A flag `m` saiu de `section()` e o `^` inicial virou
`(?:^|\n)`. Sem `m`, `$` volta a significar fim de TEXTO.

**Medido antes e depois**, no caso sintetico e no real:

| | capturado |
|---|--:|
| sintetico, antes | `"primeira linha."` |
| sintetico, depois | `"primeira linha.\nsegunda linha.\nterceira."` |
| `T-033` real, antes | 1760 bytes |
| `T-033` real, depois | **5336 bytes** |

O executor de `T-033` trabalhou com **33% do briefing**. Travado por teste de regressao em
`operacao.test.js` — *"section do bundle nao trunca instrucao multilinha"* —, que falha se a
flag `m` voltar e confere que a secao seguinte nao vaza para dentro da captura.

**Por que ninguem viu antes:** tarefa criada pelo planejador tem instrucao de UMA linha
(`criar` faz `.join(" ")`), e nela o truncamento e invisivel. So aparece com manifesto
estendido a mao — o que a rodada 4 foi a primeira a fazer.
