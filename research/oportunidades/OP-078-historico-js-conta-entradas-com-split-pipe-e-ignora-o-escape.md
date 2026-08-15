---
id: OP-078
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: encerrada
origem: T-037
papel_alvo: diretor
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# OP-078 — historico.js conta entradas com split(pipe) e ignora o escape: titulo com barra vertical quebra a numeracao append-only, e a entrada 2 de OP-077 saiu numerada 1

## Oportunidade

`readEntries` em `research/ferramentas/historico.js:51` parte a linha da tabela com
`text.slice(1, -1).split("|")` e so aceita a linha como entrada se `cells.length === 7`. O
escape `\|` — que a propria ferramenta escreve ao gravar um titulo com barra vertical — nao
e respeitado pelo `split`, entao a linha vira 9 celulas, e **deixa de ser contada**. A
numeracao append-only reinicia.

## Por que vale

Medido neste ato, e o caso e meu: criei `OP-077`, cujo titulo contem
`concluida|falhou|cancelada`. `oportunidades.js` gravou a entrada 1 com os pipes escapados
(`concluida\|falhou\|cancelada`); ao registrar a entrada seguinte, `historico.js` imprimiu
`entrada 1` — a segunda vez. `validar.js` usa o mesmo parser e reprovou o preflight por
consequencia: **nao via a entrada de criacao**, entao acusou *"a primeira entrada deve ser
'criacao'"* sobre um arquivo cuja primeira entrada e exatamente essa. Desbloqueei reescrevendo
o **titulo** de `OP-077` (`concluida|falhou|cancelada` -> `concluida, falhou ou cancelada`),
que e artefato meu; a causa continua no parser, e o proximo titulo com `|` repete tudo.

Comparacao no mesmo dia: `OP-074`, `OP-075` e `OP-076`, cujos titulos nao tem barra vertical,
numeraram `1` e `2` corretamente.

**O que se perde ao nao fazer:** o historico de arquivo e append-only e o numero e a ordem.
Duas entradas `1` no mesmo arquivo tornam a ordem ambigua para quem le, e a falha e
**silenciosa** — nada avisou, e so apareci nela porque conferi contra os vizinhos. Qualquer
titulo futuro com `|` (tabela, alternativa, uniao de estados — vocabulario comum neste
projeto, que descreve maquinas de estado) repete o defeito.

## Custo estimado

Muito baixo: partir a linha por `|` **nao precedido de barra invertida** (por exemplo
`split(/(?<!\)\|/)`) e desescapar cada celula. Uma linha, mais um teste com titulo que
contenha `|`. O que encarece um pouco e decidir se as linhas ja gravadas com numeracao errada
sao corrigidas ou deixadas como estao — append-only argumenta por deixar e anotar.

## Critério de morte

A tarefa derivada **falha** se, apos o conserto, gravar duas entradas seguidas num historico
cujo alvo tenha `|` no titulo **nao** produzir `1` e depois `2` — ou se produzir a numeracao
certa mas quebrar a leitura de algum `.log.md` existente (`historico.js pendentes` e
`deriva` sobre `research/` inteiro devem seguir passando).

Falha tambem, por irrelevancia, se a varredura mostrar que **nenhum** outro `.log.md` do
repositorio tem alvo com `|` no titulo **e** a norma passar a proibir `|` em titulo: nesse
caso a regra e mais barata que o parser.

## Busca de duplicata

Busquei em `research/oportunidades/` por `historico`, `numeracao`, `append-only`, `parser` e
`escape`. Nada mede este eixo. `OP-070` e sobre allowlist da outbox x `.log.md` **emitido**,
que toca o mesmo tipo de arquivo por outro lado (quais existem, nao como sao lidos). As
oportunidades de maquina de estados (`OP-035`, `OP-037`, `OP-038`, `OP-077`) sao de fluxo,
nao de parser.

## Decisão

**Consertada em 2026-08-15.** `readEntries` partia a linha em `|` cru enquanto
`escapeCell` grava `\|` — a linha virava 9 células em vez de 7, deixava de ser contada, e
`next = entries.length + 1` **gravava um número já usado**. Numeração append-only que
reinicia é pior que numeração ausente: ela parece íntegra.

Agora o split é `/(?<!\\)\|/` e cada célula é desescapada. Reproduzido antes e depois com
quatro entradas, uma com barra vertical no motivo:

```
antes:  1, 2, 2, 3   (a terceira entrada reiniciou a contagem)
agora:  1, 2, 3, 4
```

Travado por teste em `operacao.test.js` — *"historico: a data tem padrao e o escape de barra
nao reinicia a numeracao"* —, que grava quatro entradas **sem passar `data`**, uma delas com
barra vertical no motivo, e exige numeração `1,2,3,4`, ausência de `undefined` e o formato
`\d{4}-\d{2}-\d{2}` em toda linha.

**O que NÃO foi feito, e é de propósito:** as entradas `undefined` já gravadas ficaram como
estão. O ledger é **append-only** — `RETRACTIONS.md` e os `.log.md` seguem a mesma regra —, e
reescrever data histórica seria inventar quando algo aconteceu. Elas continuam invisíveis para
a medição de vazão, e isso é dano consumado, não pendência.
