---
id: Z-032
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: server.js
origem: manual
ator_fechamento: auditoria-externa
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# Z-032 — server.js:103 escuta em todas as interfaces de rede sem necessidade, expondo a API do brain e public/ na rede local

## O que esta errado

`server.js:103` (`iniciarServidor`) chama `server.listen(port)` sem host, entao a API `/api/brain/*` e `public/` ficam alcancaveis por qualquer maquina da rede local, e `brain.js:175` ainda responde `Access-Control-Allow-Origin: *`. O proprio servidor anuncia `Servidor ativo em http://localhost:<porta>` (linha 109): a intencao declarada e local.

## O menor conserto

Em `iniciarServidor`, chamar `server.listen(port, "127.0.0.1")` e imprimir `http://127.0.0.1:<porta>` nas duas linhas de log. `test/brain-file-backend.test.js` nao sobe o servidor (chama `api()` direto), entao nenhum teste muda. Verificacao: `npm start` e `netstat -ano | findstr <porta>` mostra `127.0.0.1`.
