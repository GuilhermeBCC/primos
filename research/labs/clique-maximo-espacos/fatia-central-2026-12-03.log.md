---
id: research.historico.labs-clique-maximo-espacos-fatia-central-2026-12-03
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/fatia-central-2026-12-03.md
criado_em: 2026-12-03
atualizado_em: 2026-12-03
---

# Histórico — fatia-central-2026-12-03.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-03 | arquiteto | pedido do Guilherme em chat, 2026-12-03: teste a fatia central do clique no lab; experimentos/fatia-central.js (conferir, canonica, central) | criacao | Guilherme pediu testar a fatia central. Registra o teste do Teorema 14.1 (regra do grau exata na fatia canônica, 3600 grafos) e da redução de Dunne (Teorema 14.2) com as famílias do lab: redução certa em todas as instâncias, decisores baratos (grau, núcleo, cores) errando todos os 'não' da família de dois C5 na fatia central, e a fatia central uniforme saindo fácil por cores. Instrumento, não move a fronteira. | 3243d5c7096c |
| 2 | 2026-12-04 | arquiteto | pedido do Guilherme em chat, 2026-12-03: Sim, adaptar e testar (TRECHO e PECAS na fatia central); experimentos/fatia-central.js conferir-trecho e trecho | extensao | A §5 deixava aberto se TRECHO e PECAS, que consertam junções de C5 em H, consertam também na fatia central, e a §4 tinha como juízo que os decisores erram nos mesmos H. A §6 mede os dois: porte conferido contra trechos-teto-interno.js, contagens de acerto iguais em H e G' nas 20 linhas, e a corrida peça-família reaparece igual (TRC cai em 4 C5, TRP cai em 4 C7). Também corrige citações de linha do algoritmo, deslocadas em 7 pelo parágrafo inserido em 2026-12-03. | 21bb4789ecfb |
