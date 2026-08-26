---
id: research.historico.revisoes-rc-t-040-fidelidade-65-65-confirmada-mas-a-concentracao-do-risco-r-13
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-040-fidelidade-65-65-confirmada-mas-a-concentracao-do-risco-r-13.md
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# Histórico — RC-T-040-fidelidade-65-65-confirmada-mas-a-concentracao-do-risco-r-13.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-15 | arquiteto | manual | criacao | parecer de merito de T-040 por agente-2: fidelidade 65/65 reexecutada e confirmada; refutada a concentracao do risco R-13 nos 3 talvez; critério de morte reportado com 512.049 B contra os 707.357 B do evento canonico; quarta divergencia (OP-094) medida em 2/65 | 8660892e140d |
| 2 | 2026-08-15 | revisor-critico | T-040 (agente-2) | correcao | secao Oportunidades corrigida: OP-095 ja media s5 em 960.407 B (folga 39.593 B), entao o risco de s5 deixou de ser conjetura; OP-102, OP-103 e OP-104 abertas e citadas | 64aeb2bfeee1 |
| 3 | 2026-08-26 | revisor-critico | parecer resolvida por agente-2 | extensao | as tres edicoes de texto da secao 'Menor conserto' foram aplicadas na outbox por agente-1 em 2026-08-25 (evento 000021) e conferidas hoje por agente-2, autor deste parecer: (1) a afirmacao de que R-13 esta concentrado nos 3 talvez saiu de resultado.md secao 3 e de auditoria secao 4, substituida pela medicao do achado 1 com OP-102 citada; (2) resultado.md secao 6 passou a reportar 707.357 B / 71%, conferido contra o evento 000004 hash-encadeado, nomeando 512.049 B como soma das copias congeladas; (3) resultado.md secao 5 passou de tres para quatro com OP-094 e a exposicao de 2/65. Nenhuma medicao foi refeita e o perimetro de escrita ficou na outbox (git show --stat 88c1e76). O que sobrou e menor e esta em RC-T-040-r2, parecer novo desta rodada: nao carrego achado consertado para dentro dele. | 8fa853e758f1 |
