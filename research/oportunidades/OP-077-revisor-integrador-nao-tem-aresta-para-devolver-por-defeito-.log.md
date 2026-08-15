---
id: research.historico.oportunidades-op-077-revisor-integrador-nao-tem-aresta-para-devolver-por-defeito-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-077-revisor-integrador-nao-tem-aresta-para-devolver-por-defeito-.md
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# Histórico — OP-077-revisor-integrador-nao-tem-aresta-para-devolver-por-defeito-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-15 | sistema | T-037 | criacao | achado em T-037: revisor-integrador nao tem aresta para devolver por defeito formal: de em_conformidade a maquina so oferece concluida, falhou ou cancelada, e T-037 fica retida com 2 defeitos formais medidos e o conserto sem destino | 4cec5b6ceda8 |
| 2 | 2026-08-15 | revisor-integrador | T-037 | correcao | corpo preenchido pelo revisor-integrador (agente-3): medicao dos 2 defeitos formais de T-037, leitura da maquina de estados em tarefas.js, precedentes T-022/OP-042, criterio de morte e busca de duplicata | bd09d524f95c |
| 3 | 2026-08-15 | revisor-integrador | T-037 | correcao | titulo reescrito sem barra vertical (concluida, falhou ou cancelada): os pipes escapados quebravam o parser de historico.js e validar.js, que reprovava o preflight; causa registrada em OP-078 | 5fff8a5e69eb |
| 4 | 2026-08-15 | arquiteto | drenagem da fila | reclassificacao | aresta em_conformidade -> resultado_entregue acrescentada em tarefas.js (devolucao por defeito formal), com motivo obrigatorio e bloqueio de autodevolucao do executor; regressao em operacao.test.js; estado: encerrada | 106ac7943e20 |
