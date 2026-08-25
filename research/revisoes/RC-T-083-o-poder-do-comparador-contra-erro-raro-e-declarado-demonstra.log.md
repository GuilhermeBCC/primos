---
id: research.historico.revisoes-rc-t-083-o-poder-do-comparador-contra-erro-raro-e-declarado-demonstra
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-083-o-poder-do-comparador-contra-erro-raro-e-declarado-demonstra.md
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# Histórico — RC-T-083-o-poder-do-comparador-contra-erro-raro-e-declarado-demonstra.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-20 | arquiteto | manual | criacao | parecer de merito de T-083 escrito por agente-3: 1 achado maior (demonstrado x demonstravel na secao 6.1, contradito pela secao 13) e 2 menores; veredito e piso recomputados e sustentados | de8040dbd102 |
| 2 | 2026-08-20 | revisor-critico | T-083 / RC-T-083 | correcao | agente-3 acrescentou OP-302 a secao Oportunidades: achado de processo (montador executou a propria montagem em T-083), separado dos achados de merito conforme papel secao 11 | da37c5f22f21 |
| 3 | 2026-08-25 | revisor-critico | parecer resolvida por agente-3 | extensao | as tres edicoes de menor conserto do parecer foram aplicadas na rodada de 2026-08-25 por agente-2 e reconferidas por mim, do disco, sem rodar programa: 'demonstrado'->'demonstravel' nas linhas 360 e 389 (achado 1), ressalva na secao 6.1 linhas 365-367 nomeando que verificacao-kummer-estendida.py nao rodou e que E10 veio de enumeracao-mutantes.py (achado 1), composicao '(resposta errada + nao terminou)/pares' declarada nas linhas 227 e 541, secoes 5.1 e 8.2 (achado 2), e 0,7688->0,7698 nas linhas 456 e 458 (achado 3, 1-(1-0.125)^11 = 0.7698088708566502). As quatro verificacoes textuais que a secao 14 publica reproduzem exatas contra o arquivo entregue: 'demonstrado' em 366/376/683, 'demonstravel' em 64/338/360/371/389/682, '0,7688' com exit=1, '0,7698' em 456/458. A contradicao entre secao 6.1 e secao 13 que o achado 1 mediu deixou de existir; veredito falhou, piso 0,696592 e 9.913.500 pares intactos. | 538ebba4155c |
