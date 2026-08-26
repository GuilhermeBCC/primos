---
id: research.historico.oportunidades-op-157-a-porta-que-valida-o-pin-de-hash-da-tarefa-e-a-mesma-transic
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-157-a-porta-que-valida-o-pin-de-hash-da-tarefa-e-a-mesma-transic.md
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# Histórico — OP-157-a-porta-que-valida-o-pin-de-hash-da-tarefa-e-a-mesma-transic.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-18 | sistema | T-051 (agente-2, montador-contexto), montagem do lote sato-s2-auditoria | criacao | achado em T-051 (agente-2, montador-contexto), montagem do lote sato-s2-auditoria: a porta que valida o pin de hash da tarefa e a mesma transicao que o invalida: 8 de 8 bundles do repositorio tem prova-contexto.tarefa_sha256 divergente de tarefa.md | 04e2caf1cb89 |
| 2 | 2026-08-18 | montador-contexto | T-051 (agente-2) | extensao | corpo preenchido na mesma rodada da criacao: medicao dos 8 bundles, reproducao ponta a ponta em T-051, criterio de morte e busca de duplicata contra OP-101/113/103/143 | 105eb308da30 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | d2c0fe01b391 |
| 4 | 2026-08-26 | arquiteto | OP-157, OP-273 e OP-420 | correcao | pin bruto preservado para a fotografia e digest de contrato estavel adicionado; 79 de 79 bundles antigos mantiveram contrato conferente | 31134d114f7e |
