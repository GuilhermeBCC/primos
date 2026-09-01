---
id: research.historico.zeladoria-z-031-painel-servidor-js-665-escuta-em-todas-as-interfaces-de-rede
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-031-painel-servidor-js-665-escuta-em-todas-as-interfaces-de-rede.md
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# Histórico — Z-031-painel-servidor-js-665-escuta-em-todas-as-interfaces-de-rede.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-01 | sistema | manual | criacao | achado em manual: painel/servidor.js:665 escuta em todas as interfaces de rede e serve o repositorio inteiro para leitura na rede local | 050ec36d42da |
| 2 | 2026-09-01 | auditoria-externa | auditoria externa do sistema, 2026-09-01 | extensao | corpo preenchido no mesmo turno da criacao: o que esta errado (arquivo e linha, medido em 2026-09-01) e o menor conserto, com a verificacao que prova o conserto | 63d9c1b6159f |
| 3 | 2026-09-01 | zelador | zeladoria.js resolver | reclassificacao | resolvido por auditoria-externa: iniciar() em painel/servidor.js passou a chamar servidor.listen(porta, '127.0.0.1') e o log imprime http://127.0.0.1:<porta>/. Verificado subindo o painel na porta 4123: netstat -ano mostra LISTENING so em 127.0.0.1:4123, nenhuma entrada 0.0.0.0/[::]; painel.test.js inalterado (ja subia com 127.0.0.1); npm test 263/263, validar.js PASSOU. | 7064dee7fd34 |
