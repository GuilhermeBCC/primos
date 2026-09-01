---
id: Z-033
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

# Z-033 — planejar.js:380 marcarEmTarefa apaga tudo que existe abaixo de '## Decisão' ao gravar a marca 'Aceita pelo planejador'

## O que esta errado

`research/ferramentas/planejar.js:380` (`marcarEmTarefa`): quando o documento ja tem o titulo `## Decisão`, o texto novo e `texto.slice(0, indexOf(quebra-de-linha, i) + 1) + decisao` — tudo o que existia abaixo do titulo (a decisao redigida pelo planejador, o comentario-guia do esqueleto, qualquer nota) e descartado, e so a marca `**Aceita pelo planejador em ...**` sobrevive. Medido em 2026-09-01: `sub-auditoria-planejador` escreveu a Decisão de OP-564 e ela sumiu ao rodar `planejar.criar`; teve de ser regravada a mao (historico #5 de OP-564). Na fila, 16 OPs carregam a marca e 11 delas nao tem mais nada sob `## Decisão`.

## O menor conserto

Inserir a marca logo abaixo da linha do titulo e **preservar o resto**: `texto.slice(0, fim) + decisao + texto.slice(fim)`, onde `fim` e o indice logo apos a quebra de linha do titulo. Verificacao: teste em `research/testes/nucleo.test.js` (ou onde `planejar` ja e testado) com uma OP cujo `## Decisão` tem texto antes de `criar`, conferindo que o texto continua no arquivo e a marca aparece antes dele; `npm test` verde.
