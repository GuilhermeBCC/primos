---
id: research.historico.oportunidades-op-740-t-119-varrer-piso-c1-js-diverge-entre-execucoes-com-contagem
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-740-t-119-varrer-piso-c1-js-diverge-entre-execucoes-com-contagem.md
criado_em: 2026-09-15
atualizado_em: 2026-09-15
---

# Histórico — OP-740-t-119-varrer-piso-c1-js-diverge-entre-execucoes-com-contagem.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-15 | sistema | medido em T-158 (medir-determinismo.js, outbox/tabelas/determinismo-2026-09-15.json) e revisado em RC-T-158 | criacao | achado em medido em T-158 (medir-determinismo.js, outbox/tabelas/determinismo-2026-09-15.json) e revisado em RC-T-158: T-119/varrer-piso-c1.js diverge entre execucoes com contagem de bytes de stdout diferente (25536 vs 25535), nao so campo de tamanho fixo | 312a4442e892 |
| 2 | 2026-09-15 | arquiteto | OP-740 | consolidacao | Reproducao isolada localizou o byte divergente em duracao A de 103 para 96 ms, nao timestamp fixo; stdout so difere nos tempos A/B e os quatro CSVs sao identicos. Registrar criterio de morte satisfeito e nota posterior a T-158 sem alterar entregas historicas. | d35ac41ea4b0 |
| 3 | 2026-09-15 | arquiteto | oportunidades.js encerrar | reclassificacao | artefato: research/testes/determinismo-t119.test.js — Criterio de morte satisfeito em duas execucoes isoladas: 25536 vs 25535 bytes, somente duracoes A/B variam; relatorio restante e quatro CSVs identicos. Teste passou sem skip; nenhuma outbox original alterada. | d73473d2d73c |
