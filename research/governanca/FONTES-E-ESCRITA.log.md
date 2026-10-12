---
id: research.historico.governanca-fontes-e-escrita
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/governanca/FONTES-E-ESCRITA.md
criado_em: 2026-08-04
atualizado_em: 2026-10-12
---

# Histórico — FONTES-E-ESCRITA.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-04 | arquiteto | DEC-001 | criacao | criado no lote inicial da camada research/, conforme a decisao DEC-001 de convivencia controlada | 71f5ea07a31a |
| 2 | 2026-08-25 | arquiteto | aposentadoria de montador-contexto, 2026-08-25 | consolidacao | aposentadoria do papel montador-contexto em 2026-08-25: montagem virou etapa 0 do agente-cientifico e este documento foi alinhado ao fluxo sem remover o registro historico do papel anterior | 89a9b5fe6a1c |
| 3 | 2026-08-26 | arquiteto | revisao critica da aposentadoria de montador-contexto, 2026-08-26 | correcao | revisao critica da mudanca de 2026-08-25 achou 14 defeitos, 2 bloqueantes: a guarda nova barrava o julgador so em contexto_pronto enquanto o bundle e congelado inteiro em montando_contexto, e a recusa de concorrencia nao gravava tentativa, deixando T-078 orfa sem lease, sem expiracao e sem escalada; a medicao citada para aposentar o papel (12 em contexto_pendente contra zero em contexto_pronto) mediu um despejo administrativo de 2,2s e nao o custo do handoff, e o controle compensatorio atribuido ao revisor-critico nao existia em documento nenhum | 0611ced4f3c5 |
| 4 | 2026-10-12 | revisor-integrador | T-237 (OP-884, OP-889, OP-891, OP-898) | extensao | a tabela de superficies da secao 2 nao tinha linha para artigos/, para copia de fonte externa (fontes-tNNN/ na raiz e fontes-externas/ sob a tarefa), para texto so existente no git nem para o texto dos objetivos, e quatro oportunidades abertas (OP-884, OP-889, OP-891, OP-898) mostraram o custo: a nota A1 de T-228 ficou sem lugar, as notas A2 e A4 cairam em artigos/ sem regra de historico, e validar.js de T-231 passou a aceitar fontes-tNNN/ sem norma que a declarasse. Secoes 7 a 10 acrescentadas e quatro linhas na tabela; as secoes 1 a 6 nao foram alteradas, nem as quatro condicoes de AGENTS.md 2.5; fontes-t225 e T-080/fontes-externas declaradas excecao historica | d0dd0b50d6e3 |
