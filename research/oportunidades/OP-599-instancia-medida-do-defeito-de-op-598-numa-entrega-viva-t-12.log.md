---
id: research.historico.oportunidades-op-599-instancia-medida-do-defeito-de-op-598-numa-entrega-viva-t-12
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-599-instancia-medida-do-defeito-de-op-598-numa-entrega-viva-t-12.md
criado_em: 2026-09-04
atualizado_em: 2026-09-04
---

# Histórico — OP-599-instancia-medida-do-defeito-de-op-598-numa-entrega-viva-t-12.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-04 | sistema | dono | criacao | achado em dono: instancia medida do defeito de OP-598 numa entrega viva: T-120 publica 22 termos como ZERO ocorrencias medidas com grep -icF, que aborta; refeito sem grep, 21 dos 22 sao zero de verdade, entao a conclusao sobrevive e o metodo nao | b2c3d7840c04 |
| 2 | 2026-09-04 | dono | manual | correcao | preenchimento do corpo pelo dono: a instancia medida em T-120 linha 573, os 22 termos refeitos sem grep (21 zero de verdade, P25 nao-zero mas por substring em secp256k1), a assinatura interna do bloco -icF uniforme contra o bloco -icE variado, e a declaracao de que a conclusao de T-120 sobrevive e o defeito e de metodo | 8946a312bbd2 |
| 3 | 2026-09-23 | planejador | triagem por planejador-g1, ordem do dono 2026-09-23 | reclassificacao | triada por planejador-g1; recusada pelo planejador: T-120 falhou e 21 de 22 zeros sobrevivem; a varredura geral e OP-605, o defeito de ferramenta e OP-598 | c1876ea35fca |
