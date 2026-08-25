---
id: research.historico.oportunidades-op-401-correcao-o-evento-000017-de-t-085-atribui-ao-despertar-um-de
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-401-correcao-o-evento-000017-de-t-085-atribui-ao-despertar-um-de.md
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# Histórico — OP-401-correcao-o-evento-000017-de-t-085-atribui-ao-despertar-um-de.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-25 | sistema | T-085 rodada 2, encerramento por agente-3 | criacao | achado em T-085 rodada 2, encerramento por agente-3: correcao: o evento 000017 de T-085 atribui ao despertar um defeito que foi meu — duas chamadas de --reservar na mesma rodada, a primeira com stdout redirecionado a /tmp que o Git Bash no Windows nao devolve, consumiram duas ordens | 768ef3098215 |
| 2 | 2026-08-25 | revisor-critico | T-085 rodada 2 | correcao | corpo preenchido por agente-3 no mesmo turno: correcao do paragrafo final do motivo do evento 000017 de T-085, com a ordem real das duas chamadas de --reservar, a leitura de despertar.js:575-599 que desmente a acusacao, o modo de disparo em win32/Git Bash e a busca de duplicata contra OP-227, OP-267, OP-030, OP-037, OP-232 e OP-358 | 59a9c2e7951b |
| 3 | 2026-08-25 | arquiteto | triagem de causas-raiz solicitada pelo dono | consolidacao | O registro corretivo ja cumpre o objeto da oportunidade; o defeito de reserva duplicada permanece rastreado em OP-227 e OP-267. | e5df89cce94a |
