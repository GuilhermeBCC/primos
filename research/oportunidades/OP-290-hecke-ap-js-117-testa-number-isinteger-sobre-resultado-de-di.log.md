---
id: research.historico.oportunidades-op-290-hecke-ap-js-117-testa-number-isinteger-sobre-resultado-de-di
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-290-hecke-ap-js-117-testa-number-isinteger-sobre-resultado-de-di.md
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# Histórico — OP-290-hecke-ap-js-117-testa-number-isinteger-sobre-resultado-de-di.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-20 | sistema | T-061 | criacao | achado em T-061: hecke_ap.js:117 testa Number.isInteger sobre resultado de divisao BigInt, que trunca e portanto e sempre inteiro: o ramo de L119 e morto e o numerador impar de L116 devolve valor truncado em silencio, enquanto L188-L196 do mesmo arquivo testa a paridade antes | f1a2da931d7d |
| 2 | 2026-08-20 | revisor-critico | T-061 | extensao | corpo preenchido por agente-2 ao admitir a proposta de T-061 no parecer RC-T-061 | e2b9ec9ae93a |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | d53b7e6f34f4 |
| 4 | 2026-08-31 | planejador | OP-290, triagem em 2026-08-31 | reclassificacao | triagem E1: defeito confirmado real em fontes-legadas, dono-exclusivo por PAPEIS.md par7 | 214a021c0d85 |
