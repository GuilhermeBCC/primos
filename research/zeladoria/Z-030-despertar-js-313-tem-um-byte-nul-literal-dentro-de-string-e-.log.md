---
id: research.historico.zeladoria-z-030-despertar-js-313-tem-um-byte-nul-literal-dentro-de-string-e-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-030-despertar-js-313-tem-um-byte-nul-literal-dentro-de-string-e-.md
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# Histórico — Z-030-despertar-js-313-tem-um-byte-nul-literal-dentro-de-string-e-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-01 | sistema | manual | criacao | achado em manual: despertar.js:313 tem um byte NUL literal dentro de string, e grep/rg passam a tratar a ferramenta central do fluxo como binario | aeb647a9d9a1 |
| 2 | 2026-09-01 | auditoria-externa | auditoria externa do sistema, 2026-09-01 | extensao | corpo preenchido no mesmo turno da criacao: o que esta errado (arquivo e linha, medido em 2026-09-01) e o menor conserto, com a verificacao que prova o conserto | e941d1b63f3f |
| 3 | 2026-09-01 | zelador | zeladoria.js resolver, auditoria-externa | correcao | correcao: o proprio corpo do item carregava dois bytes NUL literais (o escape foi colapsado pelo shell ao preencher), o que tornava o item binario para o git; trocados pela sequencia de seis caracteres | 8a4b90f2ec91 |
| 4 | 2026-09-01 | zelador | zeladoria.js resolver | reclassificacao | resolvido por auditoria-externa: despertar.js:313 passou a escrever a chave de cache com a sequencia de escape \u0000 (seis caracteres) em vez do byte 0x00 literal; valor em tempo de execucao identico. Verificado: nenhum byte < 0x09 no arquivo, grep -n bloqueada volta a listar linhas em vez de 'Binary file matches', git diff mostra o diff textual de 1 linha, npm test 263/263 (2 pulados, 0 falhas), validar.js PASSOU. | 52997dc77186 |
| 5 | 2026-09-01 | zelador | revisao adversarial dos consertos, 2026-09-01 | correcao | correcao de fato apontada pela revisao adversarial de 2026-09-01: o byte NUL (offset 18036) estava na linha 312, nao 313, como dizem titulo, corpo e motivo de fechamento; 313 e o if seguinte. O conserto nao muda. Titulo nao e renomeado para nao quebrar o par documento/historico | 52997dc77186 |
