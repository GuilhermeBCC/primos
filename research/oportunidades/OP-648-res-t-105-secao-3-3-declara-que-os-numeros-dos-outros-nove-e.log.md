---
id: research.historico.oportunidades-op-648-res-t-105-secao-3-3-declara-que-os-numeros-dos-outros-nove-e
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-648-res-t-105-secao-3-3-declara-que-os-numeros-dos-outros-nove-e.md
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# Histórico — OP-648-res-t-105-secao-3-3-declara-que-os-numeros-dos-outros-nove-e.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-07 | sistema | T-105 / RC-T-105 achado 1 (bloqueante, agente-3) | criacao | achado em T-105 / RC-T-105 achado 1 (bloqueante, agente-3): RES-T-105 secao 3.3 declara que os numeros dos outros nove estados nunca foram publicados por ninguem, e as sete projecoes congeladas do proprio bundle os publicam: conferidas, 30 de 204 celulas divergem e o T de 15/ago esta 12h01 adiantado (9/30 celulas no instante declarado contra 30/30 em 2026-08-15T16:16Z) | 34e8fc9e90fb |
| 2 | 2026-09-07 | revisor-critico | T-105 / RC-T-105 achado 1 | correcao | corpo preenchido pelo revisor-critico agente-1 na mesma rodada da criacao: Oportunidade, Por que vale, Custo estimado, Criterio de morte e Busca de duplicata | 653481861c11 |
| 3 | 2026-09-23 | planejador | triagem por planejador-g1, ordem do dono 2026-09-23 | reclassificacao | triada por planejador-g1; aceita pelo planejador: afirmacao de ausencia refutada pelo proprio bundle de T-105, que esta bloqueada por esta OP; conserto e a reentrega de T-105 | 066a52230bdf |
| 4 | 2026-10-05 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-105/outbox/tabelas/reentrega.txt — agente-1: node outbox/codigo/reentrega.js (pasta de T-105, saida no scratchpad, sha256 7fb91427 identico a outbox/tabelas/reentrega.txt) -> secao 2: 'T declarado 2026-08-15T04:15:00Z: 9/30 celulas', 'T corrigido 2026-08-15T16:16:00Z: 30/30 celulas', 'CRITERIO DE MORTE DE OP-648: NAO DISPAROU'; conserto da clausula de ausencia: grep -n 'nunca foram publicados' outbox/resultado.md -> so a linha 45 (tabela R1, citada como falsa: 204 celulas, 174 iguais, 30 divergentes). Artefato produzido por agente-2 (executor da reentrega, evento 000022 de T-105); encerro como agente-1, distinto. T-105 concluida no evento 000025. Ressalva: o mesmo defeito de T em 19/ago, achado por RC-T-105-r2, segue em OP-837. | 1597e0997cb6 |
