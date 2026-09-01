---
id: Z-038
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: research/ferramentas/planejar.js
origem: manual
ator_fechamento: auditoria-externa
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# Z-038 — planejar.js marcarEmTarefa insere a marca antes do front matter quando '## Decisão' e a ultima linha sem quebra final

## O que esta errado

`research/ferramentas/planejar.js` (`marcarEmTarefa`, conserto de Z-033): quando `## Decisão` e a ultima linha do arquivo sem quebra final, `texto.indexOf("\n", i)` devolve -1, `fim` vira 0 e a marca e inserida no inicio do arquivo, antes do front matter. Zero oportunidades nessa condicao em 2026-09-01 (563 medidas), mas o caminho existe. Borda apontada pela revisao adversarial de `a35b6110`.

## O menor conserto

`const quebra = texto.indexOf("\n", i); const fim = quebra === -1 ? texto.length : quebra + 1;` e, quando `quebra === -1`, prefixar a marca com uma quebra de linha. Teste em `research/testes/planejar.test.js` com fixture cujo `## Decisão` e a ultima linha sem newline: a marca fica depois do titulo e o front matter continua na primeira linha.
