---
id: Z-070
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: validar.js
origem: T-100 / RC-T-100-r4
ator_fechamento: agente-1
op: OP-705
criado_em: 2026-09-09
atualizado_em: 2026-09-09
---

# Z-070 — historico-de-arquivo secao 1 isenta outbox de tarefa por serem 'imutaveis por construcao' e a outbox de T-100 foi editada em 2026-09-01, 09-08 e 09-09: a secao 5 e citada como conformidade enquanto validar.js:765 exclui outbox da listagem, entao nenhuma ferramenta pode acusar a proxima edicao silenciosa

## O que esta errado

`research/governanca/protocolos/historico-de-arquivo.md` §1 isenta `outbox/` de tarefa da
regra de pareamento `X.md` / `X.log.md`, e a razao declarada e que sao *"imutaveis por
construcao"*. A premissa e falsa para tarefa que volta a cadeia de julgamento:
`research/tarefas/T-100/outbox/resultado.md` foi editado em **2026-09-01** (26174 B),
**2026-09-08** (29097 B, `991302d5d1c6`) e **2026-09-09** (`a7bfc709f854`).

O efeito nao e teorico. A §5 do mesmo protocolo diz *"O validador acusa"* quando o digest do
alvo nao bate com a ultima entrada, e `research/ferramentas/validar.js:765` exclui a pasta da
listagem antes de ler qualquer arquivo:

    const files = listMarkdownFiles(root, { exclude: ["projecoes", "bundle", "lease", "outbox"] });

Medido: entre 2026-09-08 e 2026-09-09 `T-100/outbox/resultado.md` esteve exatamente no estado
que a §5 define como defeito — 29097 B contra um ultimo `digest_depois` de `3684aca30ecf`, que
e a versao de 26174 B — e `npm run research:preflight` **nunca** emitiu uma linha sobre T-100,
enquanto emitia a frase exata da §5 para `research/migracao/propriedade.md`, `OP-698` e
`RC-T-159-r3`, que sao arquivos cobertos. A deriva so foi pega porque o integrador do evento
`000024` conferiu a mao.

Consequencia: a §5 e citada como conformidade em lugares onde nenhuma ferramenta pode
sustenta-la — o evento `000027` de T-100 e a entrada 3 de `T-100/outbox/resultado.log.md`
declaram conformidade com ela —, e quem ler isso deixa de olhar. A proxima edicao silenciosa de
`outbox/` de tarefa passa sem alarme.

## O menor conserto

Um ato, em prosa, no proprio protocolo: trocar a linha de isencao da §1 para separar os dois
casos que hoje estao sob a mesma palavra — `bundle/` e `lease/` sao de fato imutaveis por
construcao; `outbox/` de tarefa **nao e**, e a isencao dela vale por outra razao (o ciclo de
tarefa a governa), nao por imutabilidade. Junto, uma frase na §5 dizendo que *"o validador
acusa"* alcanca so o que `validar.js` lista, e que `outbox/` esta fora dessa listagem.

Se a decisao for cobrir `outbox/` no validador em vez de documentar a lacuna, isso e mudanca de
codigo com escopo proprio e **nao cabe num ato de zeladoria** — promova por
`zeladoria.js promover --op`.

Medido e escrito em `research/revisoes/RC-T-100-r4-...md`, achado 1 (`maior`).
Duplicata buscada contra `OP-070` (encerrada; e a allowlist de `.log.md` de
`preparar-linhagem.js` em linhagens de migracao, outro objeto), `OP-036`, `OP-402`, `OP-665` e
`OP-683` — esta ultima mede o **sintoma** em T-100; Z-070 mede a **causa** normativa.
