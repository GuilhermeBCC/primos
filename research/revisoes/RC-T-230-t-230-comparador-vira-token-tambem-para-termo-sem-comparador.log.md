---
id: research.historico.revisoes-rc-t-230-t-230-comparador-vira-token-tambem-para-termo-sem-comparador
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-230-t-230-comparador-vira-token-tambem-para-termo-sem-comparador.md
criado_em: 2026-10-10T10:56:27-03:00
atualizado_em: 2026-10-10T10:56:27-03:00
---

# Histórico — RC-T-230-t-230-comparador-vira-token-tambem-para-termo-sem-comparador.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-10-10T10:56:27-03:00 | revisor-critico | OP-880 | criacao | parecer RC-T-230 criado para T-230 por critico-T230-s1 | cf833413361f |
| 2 | 2026-10-10 | revisor-critico | OP-880 | extensao | corpo do parecer escrito: achado bloqueante de falso negativo para termo sem comparador (sigma 1/2 32->2, theta 1/2 23->0 no corpus de T-225), dois menores, rival de selecao de termos, reproducoes do teste novo, de operacao.test.js e de P5/P6 | e698aed8756b |
| 3 | 2026-10-10T11:11:25-03:00 | revisor-critico | parecer resolvida por critico-T230-s1 | extensao | Conserto entrou: candidato 8d698fbd casa termo sem comparador por normalizarSemComparador. Medido pelo critico (recall2.js no scratchpad): 28 termos sem comparador nas 405 raizes da consulta 2 de T-225, hits congelado x candidato identicos LINHA A LINHA (1736 = 1736, 0 perdidos, 0 ganhos; sigma 1/2 34=34, theta 1/2 23=23, Re(s) 1/2 4=4, geq 53=53); normalizarSemComparador == normalizar congelada em 317686 linhas de 3415 arquivos, 0 diferencas. Achados 2 (geq) e 3 (sha256 antes de cada escrita) tambem consertados. | 6e660f602865 |
