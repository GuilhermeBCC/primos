---
id: research.historico.oportunidades-op-252-op-250-atribui-a-utf-16le-a-ilegibilidade-de-gate-orbitas-s1
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-252-op-250-atribui-a-utf-16le-a-ilegibilidade-de-gate-orbitas-s1.md
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# Histórico — OP-252-op-250-atribui-a-utf-16le-a-ilegibilidade-de-gate-orbitas-s1.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-20 | sistema | T-077 (montagem, agente-2) | criacao | achado em T-077 (montagem, agente-2): OP-250 atribui a UTF-16LE a ilegibilidade de gate_orbitas_s1_311.js por grep, e o arquivo e UTF-8 valido: TextDecoder fatal decodifica os 25.232 bytes inteiros e a causa real sao 2 bytes NUL | 88cde983fb01 |
| 2 | 2026-08-20 | montador-contexto | T-077 (montagem, agente-2) | correcao | corpo preenchido pelo montador de T-077: a frase verbatim de OP-250, a medicao de encoding (NUL 2, high 3, UTF-8 valido SIM), o prefixo em hexadecimal, a consequencia de escopo contra OP-098, custo, criterio de morte e busca de duplicata sobre 8 arquivos; o template so trazia placeholders | 90239c93f462 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 0c12274d77ef |
| 4 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | Conferido: gate_orbitas_s1_311.js e UTF-8 valido (TextDecoder fatal decodifica os 25.232 bytes sem lancar), com 2 NUL em 25.232 bytes, nao UTF-16LE. Corrigida a linha em OP-250 que atribuia a causa a UTF-16LE/OP-098, com nota de correcao datada e historico registrado. | 3a6bdaaacff1 |
| 5 | 2026-08-31 | planejador | OP-252, conserto real em 2026-08-31 | correcao | preenchimento da secao Decisao apos encerrar, exigido pela regra de ouro da rodada | b4bae88002f6 |
