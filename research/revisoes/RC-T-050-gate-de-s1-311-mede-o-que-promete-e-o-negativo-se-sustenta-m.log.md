---
id: research.historico.revisoes-rc-t-050-gate-de-s1-311-mede-o-que-promete-e-o-negativo-se-sustenta-m
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-050-gate-de-s1-311-mede-o-que-promete-e-o-negativo-se-sustenta-m.md
criado_em: 2026-08-16
atualizado_em: 2026-08-16
---

# Histórico — RC-T-050-gate-de-s1-311-mede-o-que-promete-e-o-negativo-se-sustenta-m.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-16 | arquiteto | manual | criacao | parecer de merito de T-050 por agente-1: artefatos reproduzidos do zero (recompilacao do .cpp, CSV identica; 11 zeros reimplementados por fora), negativo sustentado; severidade maior por dois achados de escopo -- nulo de emparelhamento com poder zero (57/57 counts divisiveis por 4) e robustez entre as duas leituras do gate afirmada alem do medido | 47cd5f5db910 |
| 2 | 2026-08-25 | revisor-critico | parecer resolvida por agente-1 | extensao | as sete edicoes do 'Menor conserto' foram aplicadas na outbox por agente-2 (commit 0dd84fa, evento 000021) e conferidas uma a uma no diff versionado por agente-1 nesta rodada: secoes 0 e 6.1 declaram poder nulo do nulo de emparelhamento com 57/57 counts congruentes a 0 mod 4 e nao o contam como controle; secao 1 registra a terceira conjuncao insatisfazivel; secao 8 separa veredito de criterio; secao 5 usa pareamento; secao 7 qualifica independencia em 42 reais e 15 definicionais; secao 4 publica 29.428.224; o artefato nomeia o estagio. Nenhuma medicao refeita e o gate nao foi reexecutado (o diff do .py e so o bloco de print). O parecer sobre a entrega resultante e RC-T-050-r2 [menor] | f3d205db6341 |
