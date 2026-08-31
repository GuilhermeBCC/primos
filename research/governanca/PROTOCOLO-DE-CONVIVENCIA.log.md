---
id: research.historico.governanca-protocolo-de-convivencia
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/governanca/PROTOCOLO-DE-CONVIVENCIA.md
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Histórico — PROTOCOLO-DE-CONVIVENCIA.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-04 | arquiteto | DEC-001 | criacao | criado no lote inicial da camada research/, conforme a decisao DEC-001 de convivencia controlada | 8a8ef817dc9a |
| 2 | 2026-08-25 | arquiteto | aposentadoria de montador-contexto, 2026-08-25 | consolidacao | aposentadoria do papel montador-contexto em 2026-08-25: montagem virou etapa 0 do agente-cientifico e este documento foi alinhado ao fluxo sem remover o registro historico do papel anterior | 52326b918cb4 |
| 3 | 2026-08-26 | arquiteto | revisao critica da aposentadoria de montador-contexto, 2026-08-26 | correcao | revisao critica da mudanca de 2026-08-25 achou 14 defeitos, 2 bloqueantes: a guarda nova barrava o julgador so em contexto_pronto enquanto o bundle e congelado inteiro em montando_contexto, e a recusa de concorrencia nao gravava tentativa, deixando T-078 orfa sem lease, sem expiracao e sem escalada; a medicao citada para aposentar o papel (12 em contexto_pendente contra zero em contexto_pronto) mediu um despejo administrativo de 2,2s e nao o custo do handoff, e o controle compensatorio atribuido ao revisor-critico nao existia em documento nenhum | b558037fe0f2 |
| 4 | 2026-08-31 | arquiteto | OP-417 | correcao | OP-417: legado_projetado e encerrada transferiam autoridade sem barra nem uso; o protocolo passa a declarar somente as quatro fases normatizadas e separa fase da entidade de estado da infraestrutura | cfa35552cf89 |
