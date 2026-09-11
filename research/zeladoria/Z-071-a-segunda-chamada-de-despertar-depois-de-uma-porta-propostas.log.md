---
id: research.historico.zeladoria-z-071-a-segunda-chamada-de-despertar-depois-de-uma-porta-propostas
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-071-a-segunda-chamada-de-despertar-depois-de-uma-porta-propostas.md
criado_em: 2026-09-10
atualizado_em: 2026-09-10
---

# Histórico — Z-071-a-segunda-chamada-de-despertar-depois-de-uma-porta-propostas.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-10 | sistema | despertar agente-1 2026-09-10, T-125 | criacao | achado em despertar agente-1 2026-09-10, T-125: a segunda chamada de despertar depois de uma porta PROPOSTAS_PENDENTES nao re-serve a mesma tarefa: agente-1 recebeu T-125 com reserva_recusada, confirmou as propostas, chamou --reservar de novo como a norma manda e recebeu outra ordem (escalada de T-077), porque despertar.js:1649 nao consome a rodada nem fixa a tarefa | fc885a2f733b |
| 2 | 2026-09-10 | revisor-critico | T-125 | extensao | corpo preenchido por agente-1: medicao da segunda chamada de despertar que serviu T-077 depois da porta PROPOSTAS_PENDENTES em T-125 | 5f3aad659e45 |
| 3 | 2026-09-10 | zelador | zeladoria.js resolver | reclassificacao | resolvido por agente-2: despertar.js agora grava em rodadas/<ator>/ordem.json um vinculo reserva_pendente {tarefa, codigo, expira_em} quando a ordem sai com reserva_recusada; a chamada seguinte do mesmo ator ate expira_em (30 min da primeira porta, sem renovar) seleciona no modo vinculado de --tarefa: re-serve so aquela tarefa, sem zeladoria nem substituto, e se ela nao produz mais ordem a rodada termina com recusa 'rodada' em vez de servir outra. A reserva bem-sucedida consome o vinculo; o caminho LOCK_BUSY nao devolve o vinculo como ordem repetida; reserva_recusada.proxima_chamada avisa o agente. DESPERTAR.md nao foi tocado (norma, nivel 2). Dois testes Z-071 em operacao.test.js, os dois falham contra HEAD pelo motivo certo; operacao.test.js 189/189. | 73225dafc266 |
