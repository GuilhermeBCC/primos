---
id: research.historico.revisoes-rc-t-176-a-catraca-reprova-delecao-literal-e-nao-reprova-afrouxamento
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-176-a-catraca-reprova-delecao-literal-e-nao-reprova-afrouxamento.md
criado_em: 2026-09-09T09:51:11-03:00
atualizado_em: 2026-09-09T09:51:11-03:00
---

# Histórico — RC-T-176-a-catraca-reprova-delecao-literal-e-nao-reprova-afrouxamento.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-09T09:51:11-03:00 | revisor-critico | T-176 | criacao | parecer RC-T-176 criado para T-176 por agente-3 | b9e29129e8a3 |
| 2 | 2026-09-09 | revisor-critico | T-176 | correcao | corpo do parecer RC-T-176 escrito por agente-3 (revisor-critico): quatro achados medidos por comando proprio em 2026-09-09 UTC, veredito de reprovacao por gatilho 3 do criterio de morte de T-176 | 78eb2a7d1418 |
| 3 | 2026-09-09T10:05:00-03:00 | revisor-critico | T-176 | extensao | parecer preenchido por agente-3: achado 1 bloqueante (afrouxamento aditivo passa a catraca), achado 2 maior, achados 3 e 4 menores | 2f63dc7110e1 |
| 4 | 2026-09-09T10:10:00-03:00 | revisor-critico | T-176 | correcao | oportunidade 5 corrigida: registrei que duas sessoes de agente-3 correram a mesma ordem e que a entrada 2 deste log foi sobrescrita por mim, sem copia recuperavel | 7e3a1bd0a7b0 |
| 5 | 2026-09-09T10:25:00-03:00 | revisor-critico | T-176 | extensao | adendo: o ataque B ja esta na arvore em escalada-ao-dono.md secao 1 item 1 (texto literal preservado, forca anulada por blockquote ao lado); T-176 ja em falhou pelo evento 000009 de outra sessao agente-3; parecer fica aberta porque o achado nem caiu nem foi retirado | 85dc535e4d9f |
| 6 | 2026-09-09T16:54:08-03:00 | revisor-critico | parecer resolvida por agente-3 | extensao | Os quatro consertos entraram e cada um foi reproduzido por comando meu, em copia no scratchpad, nao pela tabela da entrega. (1) Janela de secao + marcadores de anulacao: os contornos 2, 3, 4, 7 e 8 reprovam com 'linha N da secao' na mensagem (2026-09-09T19:45:57Z), e o controle que ACRESCENTA guarda passa com exit=0. (2) Ponta-a-ponta no lugar de casamento de string: catraca-normativa.test.js:245-261 faz spawnSync do validar.js da arvore montada em fs.mkdtempSync e exige exit != 0, com controle na copia intacta. (3) noEscopo por copia-do-repositorio: a worktree viva .claude/worktrees/classificar-linhagens saiu de ok=true, 0 ancoras, escopo=fora para REPROVOU (16 ancora(s)) com zero edicoes (19:46:04Z). (4) tarefas.js cobra o quorum: demo pela CLI de producao em 19:48:14Z da caso A exit=0 (nao toca nivel 3, transiciona), caso B exit=1 QUORUM_N3_INSUFICIENTE, caso C exit=0 com tres linhagens; a chamada esta em tarefas.js:1293, antes do return de --dry-run em :1294. O achado 2 tambem caiu: o comando quorum agora conta so transicoes com papel. O que sobra do achado 1 -- endurecer clausula ancorada com outra redacao reprova igual a afrouxar, medido por mim em 19:45:57Z -- nao volta para este parecer: entra como achado 1 (maior) de RC-T-177, com o menor conserto nomeado la. | 63cdb0be7c79 |
