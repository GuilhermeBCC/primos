---
id: research.historico.governanca-papeis-agente-cientifico
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/governanca/papeis/agente-cientifico.md
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Histórico — agente-cientifico.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-04 | arquiteto | DEC-001 | criacao | criado no lote inicial da camada research/, conforme a decisao DEC-001 de convivencia controlada | f840e97d0757 |
| 2 | 2026-08-05 | arquiteto | redistribuicao-agents-05ago | extensao | papel tinha 8 linhas e nenhuma instrucao operacional; ground truth, controles, seeds e rastreabilidade viviam so no AGENTS.md | f5b56df50155 |
| 3 | 2026-08-10 | arquiteto | correcao de datas, 10/ago | correcao | data corrigida de 2026-08-05 para 2026-08-10: os artefatos foram datados pela ultima atividade do loop legado em vez do relogio, e o gerador de claims expos a divergencia ao gravar a data real | 926f76f2cbee |
| 4 | 2026-08-12 | arquiteto | fluxo descrito pelo dono | correcao | executor passa a propor tarefa e oportunidade pela outbox; confirmar e dever do revisor | 9307acc851c8 |
| 5 | 2026-08-25 | arquiteto | OP-403 | correcao | OP-403 mostrou que cmd.exe consome o acento circunflexo em execSync e pode fabricar proveniencia; o papel agora exige Git por argv e guarda antes/depois distinto. | 49fd6e399b5d |
