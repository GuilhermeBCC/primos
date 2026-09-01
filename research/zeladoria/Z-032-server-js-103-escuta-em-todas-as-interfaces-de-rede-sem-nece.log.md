---
id: research.historico.zeladoria-z-032-server-js-103-escuta-em-todas-as-interfaces-de-rede-sem-nece
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-032-server-js-103-escuta-em-todas-as-interfaces-de-rede-sem-nece.md
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# Histórico — Z-032-server-js-103-escuta-em-todas-as-interfaces-de-rede-sem-nece.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-01 | sistema | manual | criacao | achado em manual: server.js:103 escuta em todas as interfaces de rede sem necessidade, expondo a API do brain e public/ na rede local | 90f9d0dc1f69 |
| 2 | 2026-09-01 | auditoria-externa | auditoria externa do sistema, 2026-09-01 | extensao | corpo preenchido no mesmo turno da criacao: o que esta errado (arquivo e linha, medido em 2026-09-01) e o menor conserto, com a verificacao que prova o conserto | 6af28f33c6fe |
| 3 | 2026-09-01 | zelador | zeladoria.js resolver | reclassificacao | resolvido por auditoria-externa: iniciarServidor() em server.js passou a chamar server.listen(port, '127.0.0.1') e as duas linhas de log imprimem http://127.0.0.1:<porta>. Verificado subindo com PORT=4124: netstat -ano mostra LISTENING so em 127.0.0.1:4124; test/brain-file-backend.test.js nao sobe o servidor e ficou igual; npm test 263/263, validar.js PASSOU. | d42d4fd3439d |
