---
id: research.historico.oportunidades-op-376-t-104-executada-duas-vezes-em-paralelo-a-lease-de-agente-3-e
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-376-t-104-executada-duas-vezes-em-paralelo-a-lease-de-agente-3-e.md
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# Histórico — OP-376-t-104-executada-duas-vezes-em-paralelo-a-lease-de-agente-3-e.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-25 | sistema | T-104 | criacao | achado em T-104: T-104 executada duas vezes em paralelo: a lease de agente-3 expirou 01:48:25Z e a execucao seguiu ate entregar a outbox inteira, e a reexecucao de agente-2 produziu copia editada com o mesmo sha256 e saida bit-identica em 6 das 10 corridas | 946e0385f1a4 |
| 2 | 2026-08-25 | arquiteto | manual | correcao | corpo preenchido pelo executor de T-104 (agente-2): medicoes com comando, correcao da busca de duplicata que estava errada, e relacao com OP-029 como precursora | c26ed1a7de6e |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | ee7678c261ee |
| 4 | 2026-09-01 | planejador | OP-376, triagem em 2026-09-01 | reclassificacao | parcialmente consertada: corrigida a frase falsa em despertar.js; gravar pid nao resolveria o caso medido (trabalho roda em subprocesso, nao no processo da lease), fica bloqueada para tarefa propria | 3f02f225637f |
