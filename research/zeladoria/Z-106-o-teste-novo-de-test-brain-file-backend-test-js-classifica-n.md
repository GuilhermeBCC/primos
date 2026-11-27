---
id: Z-106
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: test/brain-file-backend.test.js
origem: T-302; RC-T-302 achado 1
ator_fechamento: integrador-t304
criado_em: 2026-11-26
atualizado_em: 2026-11-27
---

# Z-106 — O teste novo de test/brain-file-backend.test.js classifica nativo por regex e ignora legado_id com recuo, que projetar.js trata como legado

## O que esta errado

`test/brain-file-backend.test.js:82` decide "dossie nativo" por `doesNotMatch(<front matter>, /^legado_id:/m)`, e o `projetar.js` (linha 275) decide por `parseMarkdownFile(...).metadata.legado_id`; o parser aceita chave de topo com recuo (`parseYamlSubset` usa `rawLine.trim()`), a regex nao. Medido por `critico-t302` (RC-T-302, achado 1, ataque A1): dossie `C-998` com ` legado_id: C-998` (um espaco) -> grafo `so_research`, teste novo `pass 7 fail 0` (aceita extra nao nativo), e a guarda (d) `conferirClaimsNativos` acusa 1 achado. Controle A2: `legado_id:` na coluna 0 -> teste reprova. Cobertura: a guarda (d) pega o caso no preflight; o teste perde. Instalado como esta por `integrador-t302` (o papel proibe consertar a entrega); o conserto abaixo e codigo novo.

## O menor conserto

Na linha 82, trocar a regex por `require("../research/ferramentas/metadata.js").parseMarkdownFile(dossie).metadata` e exigir `!meta.legado_id` (mesma definicao do `projetar.js`; troca tambem o `TypeError` do `match` nulo, em dossie sem front matter, por mensagem legivel). Reconferir com o ataque A1 e A2 do RC-T-302.
