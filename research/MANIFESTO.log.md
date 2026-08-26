---
id: research.historico.manifesto
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/MANIFESTO.md
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Histórico — MANIFESTO.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-04 | arquiteto | DEC-001 | criacao | criado no lote inicial da camada research/, conforme a decisao DEC-001 de convivencia controlada | b3b2d0bc12ce |
| 2 | 2026-08-05 | arquiteto | adicao-arquitetural-05ago | extensao | contrato de papeis nao separava merito de conformidade; revisor-critico acrescentado | b3b2d0bc12ce |
| 3 | 2026-08-10 | arquiteto | correcao de datas, 10/ago | correcao | data corrigida de 2026-08-05 para 2026-08-10: os artefatos foram datados pela ultima atividade do loop legado em vez do relogio, e o gerador de claims expos a divergencia ao gravar a data real | 5b463ab20640 |
| 4 | 2026-08-12 | arquiteto | avaliacao do quadro geral, achados 02-09 | extensao | o contrato de papeis listava 4 dos 7: os tres que decidem o que perseguir, criados por DEC-004, nao apareciam na constituicao | bd653976788a |
| 5 | 2026-08-25 | arquiteto | aposentadoria de montador-contexto, 2026-08-25 | consolidacao | aposentadoria do papel montador-contexto em 2026-08-25: montagem virou etapa 0 do agente-cientifico e este documento foi alinhado ao fluxo sem remover o registro historico do papel anterior | 45b5f4f51f1c |
| 6 | 2026-08-26 | arquiteto | revisao critica da aposentadoria de montador-contexto, 2026-08-26 | correcao | revisao critica da mudanca de 2026-08-25 achou 14 defeitos, 2 bloqueantes: a guarda nova barrava o julgador so em contexto_pronto enquanto o bundle e congelado inteiro em montando_contexto, e a recusa de concorrencia nao gravava tentativa, deixando T-078 orfa sem lease, sem expiracao e sem escalada; a medicao citada para aposentar o papel (12 em contexto_pendente contra zero em contexto_pronto) mediu um despejo administrativo de 2,2s e nao o custo do handoff, e o controle compensatorio atribuido ao revisor-critico nao existia em documento nenhum | 4dabc19036e2 |
