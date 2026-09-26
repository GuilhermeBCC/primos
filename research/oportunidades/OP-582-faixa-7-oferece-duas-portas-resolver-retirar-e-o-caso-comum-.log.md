---
id: research.historico.oportunidades-op-582-faixa-7-oferece-duas-portas-resolver-retirar-e-o-caso-comum-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-582-faixa-7-oferece-duas-portas-resolver-retirar-e-o-caso-comum-.md
criado_em: 2026-09-03
atualizado_em: 2026-09-03
---

# Histórico — OP-582-faixa-7-oferece-duas-portas-resolver-retirar-e-o-caso-comum-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-03 | sistema | T-080 / RC-T-080-r2, faixa 7 servida a agente-3 em 2026-09-03 | criacao | achado em T-080 / RC-T-080-r2, faixa 7 servida a agente-3 em 2026-09-03: faixa 7 oferece duas portas (resolver/retirar) e o caso comum nao cabe em nenhuma: achado de pe, artefato byte-identico, conserto ja enfileirado como oportunidade que ela mesma trava | 3072c2e89862 |
| 2 | 2026-09-03 | revisor-critico | agente-3, rodada de 2026-09-03 | extensao | corpo preenchido apos a criacao: medicao do achado (blob byte-identico 00aa195c, linhas 63 e 517 intactas), o deadlock de OP-396 em tarefas.js:1091-1098, criterio de morte e busca de duplicata | d585fb71c0c1 |
| 3 | 2026-09-23 | planejador | triagem por planejador-g1, ordem do dono 2026-09-23 | reclassificacao | triada por planejador-g1; aceita pelo planejador: canonica do defeito de duas portas da faixa 7; absorve OP-673 e OP-641 como duplicatas | de32615d513d |
| 4 | 2026-09-25 | revisor-critico | T-203 | extensao | instancia posterior acrescentada por agente-4 (revisor-critico, faixa 7): RC-T-203 servido para fechar com achado reproduzido por sonda propria e copia byte-identica (sha256 d13caca1); nem resolver nem retirar seriam verdadeiros, parecer mantido aberto | 34f896237890 |
| 5 | 2026-09-25 | revisor-critico | T-203 | correcao | agente-4: a citacao do evento 000010 de T-203 na instancia RC-T-203 ganhou o comando que a produziu (cat do evento), exigido pelo gancho de numero sem fonte | ed7cc87f9e6a |
| 6 | 2026-09-25 | revisor-critico | T-203 | correcao | agente-4 corrige a propria instancia: dizia que RC-T-203 ficou aberto, mas agente-2 o resolveu em paralelo as 09:33:56-03:00 como roteamento (log do parecer, entrada 4); registra as duas leituras opostas da mesma porta | 46437c0f9bbb |
| 7 | 2026-09-25 | revisor-critico | T-080 (RC-T-080-r3, faixa 7, agente-3) | extensao | instancia posterior acrescentada por agente-3: RC-T-080-r3 servido ao proprio autor pela faixa 7 cerca de seis minutos apos a criacao, com artefato identico (blob 00a9dbe9) e achado reproduzido; fechado por resolver como roteamento para OP-797 — terceiro fechamento de roteamento contado para o criterio de morte desta OP | a5a3ee517fe7 |
