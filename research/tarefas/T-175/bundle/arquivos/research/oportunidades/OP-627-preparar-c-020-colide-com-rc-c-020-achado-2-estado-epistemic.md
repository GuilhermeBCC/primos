---
id: OP-627
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aberta
origem: T-127
papel_alvo: diretor
criado_em: 2026-09-06
atualizado_em: 2026-09-06
---

# OP-627 — preparar C-020 colide com RC-C-020 achado 2: estado_epistemico e derivado do simbolo do REGISTRY e nao aceita flag, entao hipotese_experimental + confirmado_no_escopo + rigor<R3 nao tem entrada honesta

## Oportunidade

Existe, hoje, um par (`tipo_enunciado`, `rigor`) que `migrar.js prepare-claim` aceita para
C-020 e que nao viola `RC-C-020` achado 2 nem inventa numero? Medido em T-127: **nao**.

## Por que vale

`estado_epistemico` nao e parametro de `prepare-claim`: `research/ferramentas/migrar.js:23`
declara `EPISTEMIC = { CONFIRMED: "confirmado_no_escopo", ... }` e a linha 52 o escreve a
partir de `claim.status`. O simbolo verde da celula de C-020 no `REGISTRY` forca
`confirmado_no_escopo`, sem flag que o alcance.

Com `hipotese_experimental` — o tipo que `RC-C-020` achado 2 declara correto e **proibe
trocar** —, `validar.js` para com `hipotese confirmada no escopo exige R3 ou R4`. As tres
saidas: trocar o tipo (o parecer chama de *"o defeito, nao o conserto"*); subir para R3
(`research/entregas/T-009-c-020.md` registra que o artefato nunca foi executado, e o
`.cpp` e a saida citados pela celula sao referencias nao resolvidas); ou baixar o
`estado_epistemico`, que e o menor conserto que o parecer prescreve e **exige decidir que o
`CONFIRMED` de C-020 esta errado desde maio** — revisao cientifica do dono, nao transcricao.

Sem decisao, C-020 fica sem dossie indefinidamente e a diferenca `REGISTRY` x
`research/evidencias/brain/` nunca fecha. Ver [[research/oportunidades/OP-629-migrar-js-nao-tem-porta-de-retirada-dossie-escrito-por-prepa.md]].

## Custo estimado

Baixa para decidir, alta para executar. A decisao e uma frase do dono sobre se o
`CONFIRMED` de C-020 se sustenta. Executa-la depois disso e um `prepare-claim` mais a
correcao da celula legada, que e escrita em `fontes-legadas/` e tem protocolo proprio.

## Critério de morte

Se o dono (ou o `revisor-critico` que fechar `RC-C-020` achado 2) decidir que
`confirmado_no_escopo` se sustenta para C-020 **e** que `hipotese_experimental` nao e o tipo
correto, esta oportunidade cai: o par passa a existir e a colisao era do parecer, nao da
ferramenta.

## Busca de duplicata

`RC-C-020` achado 2 ja registra a colisao em abstrato e sua nota de encerramento diz que
*"so se decide quando C-020 ganhar dossie"*. Esta oportunidade nao a duplica: registra que a
condicao de encerramento **foi atingida** em 2026-09-06 e que a medicao foi feita
(`prepare-claim` executado, `ok: true`, `validar.js` reprovando).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
