---
id: research.historico.zeladoria-z-060-planejar-js-exige-ator-na-triagem-e-o-descarta-nenhum-regist
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-060-planejar-js-exige-ator-na-triagem-e-o-descarta-nenhum-regist.md
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# Histórico — Z-060-planejar-js-exige-ator-na-triagem-e-o-descarta-nenhum-regist.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-07 | sistema | T-167 (auditoria de rito da volta 2, por sub-auditoria-integrador no papel revisor-integrador) | criacao | achado em T-167 (auditoria de rito da volta 2, por sub-auditoria-integrador no papel revisor-integrador): planejar.js exige --ator na triagem e o descarta: nenhum registro nomeia quem triou uma tarefa, e nenhuma guarda de separacao pode le-lo | 103edd5a5648 |
| 2 | 2026-09-07 | revisor-integrador | T-167 (auditoria de rito da volta 2) | extensao | corpo do item escrito: planejar.js exige --ator na triagem (linhas 260-261 pelo grep de 14:33:53-03:00) e a variavel nao reaparece no arquivo; criar/createTask/marcarEmTarefa gravam papel e ferramenta, nunca o ator, e a entrada 4 do log de OP-651 confirma no caso vivo. As tres guardas de separacao de tarefas.js (linhas 832, 843 e 880 pelo mesmo comando) leem so a cadeia de eventos da tarefa, que a triagem nao toca: o dado que barraria o triador nao existe, e a mensagem de erro promete 'o fluxo confere' sobre um controle inexistente. Escopo declarado: NAO afirmo que triar deva ser exclusao da barra de AGENTS.md 2.5 — isso e norma e e do dono | bbbb0b28bc14 |
