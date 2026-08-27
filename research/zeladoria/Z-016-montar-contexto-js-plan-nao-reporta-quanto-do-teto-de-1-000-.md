---
id: Z-016
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: montar-contexto.js
origem: T-116
ator_fechamento: agente-3
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# Z-016 — montar-contexto.js plan nao reporta quanto do teto de 1.000.000 B o proprio perfil normativo consumiu: o bundle de T-116 fechou com 751 B de folga e 37,6 por cento do corpus e norma que nenhuma medicao de replay le

## O que esta errado

`planContext` (`research/ferramentas/montar-contexto.js`) devolvia `{ output, taskId,
role, files, exclusions, unresolvedReferences }` — contagem de arquivos, nenhum byte. O teto
de `DEFAULT_MAX_BYTES` so aparecia em `mountContext`, e so como excecao `CONTEXT_TOO_LARGE`
depois do manifesto ja escrito. Quando NAO estourava, a folga nao era reportada em lugar
nenhum: o bundle de `T-116` fechou com 999.249 de 1.000.000 B — 751 B — e quem montou nao
tinha como saber.

## O menor conserto

Feito: `planContext` passou a devolver `orcamento` com `limite_bytes`, `total_bytes`,
`folga_bytes`, `usado_pct`, `nao_escolhido_bytes`/`_pct`, `por_finalidade` e
`sobrecusto_fixo`, pela mesma formula que `mountContext` usa para decidir o estouro. As
parcelas somam exatamente `total_bytes` (conferido). `plan` e `assemble` passaram a aceitar
`--max-bytes`, senao o teto reportado mentiria quando o build usasse outro.

Medido ao replanejar `T-116`: `nao_escolhido` = 390.816 B, **39,1% do teto**, corroborando os
37,6% do titulo. O maior peso e um Wikilink transitivo de 199.411 B a partir de
`agente-cientifico.md`, que a finalidade `perfil normativo e papel` sozinha nao enxergava.
