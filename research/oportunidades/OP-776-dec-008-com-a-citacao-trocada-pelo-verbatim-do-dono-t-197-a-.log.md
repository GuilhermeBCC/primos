---
id: research.historico.oportunidades-op-776-dec-008-com-a-citacao-trocada-pelo-verbatim-do-dono-t-197-a-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-776-dec-008-com-a-citacao-trocada-pelo-verbatim-do-dono-t-197-a-.md
criado_em: 2026-09-24
atualizado_em: 2026-09-24
---

# Histórico — OP-776-dec-008-com-a-citacao-trocada-pelo-verbatim-do-dono-t-197-a-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-24 | sistema | RC-T-197 (revisor-critico agente-3, 2026-09-25); conferido por sed -n 20,32p research/governanca/DEC-008-piloto-de-frente-cientifica.md e por r1.js sobre o transcript c262a384 (3 entradas role user de texto nao-meta entre 12:30 e 13:40 de 2026-09-08, nenhuma nomeia parametro) | criacao | achado em RC-T-197 (revisor-critico agente-3, 2026-09-25); conferido por sed -n 20,32p research/governanca/DEC-008-piloto-de-frente-cientifica.md e por r1.js sobre o transcript c262a384 (3 entradas role user de texto nao-meta entre 12:30 e 13:40 de 2026-09-08, nenhuma nomeia parametro): DEC-008: com a citacao trocada pelo verbatim do dono (T-197), a frase 'Os parametros do piloto sao escolha do dono' e 'Esta e a fonte da decisao, e e a unica' ficam sem fala do dono exibida que as sustente; o unico verbatim e 'escreva a decisao do piloto nas normas' | 1852fd779267 |
| 2 | 2026-09-24 | revisor-critico | RC-T-197, agente-3 | correcao | corpo preenchido e origem corrigida: a origem gravada na criacao dizia que nenhuma das tres falas role user de 12:30-13:40 nomeia parametro sem que isso tivesse sido medido; r3.js mostrou que a de 12:42:30 fala do piloto (3 ocorrencias) e nao foi lida inteira, entao a afirmacao recua para 'nenhuma contem a palavra parametro' | f907923d71b4 |
| 3 | 2026-09-25 | planejador | triagem por planejador-g1, rodada 2026-09-25 (OP-624/OP-777 e OP-775..783) | reclassificacao | triada por planejador-g1; aceita sem tarefa; registro, medicao barata e edicao da DEC depende do rito de OP-681 | 68c592bb622e |
| 4 | 2026-12-10 | planejador | oportunidades.js arquivar | reclassificacao | Premissa superada: o texto que a OP critica (DEC-008-piloto-de-frente-cientifica.md, com 'Os parametros do piloto sao escolha do dono' e 'Esta e a fonte da decisao, e e a unica') foi apagado na consolidacao de DEC-013 (commit f1b7d64c, 2026-11-28); DEC-008 vive hoje como paragrafo em research/governanca/DECISOES.md sem essas frases nem fala atribuida ao dono. Reexecutar: git ls-files \| grep -v -E '^research/(tarefas\|oportunidades\|revisoes\|avaliacoes)/' \| grep -c -i -E 'DEC-008-piloto-de-frente' devolve 0; git grep -i -E 'escolha do dono\|par[aâ]metros do piloto\|fonte da decis[aã]o, e [eé] a [uú]nica' -- research/governanca AGENTS.md ':!*.log.md' devolve 0 linhas (controle: sem a exclusao do .log.md, 'escolha do dono' devolve 1 linha em piloto-frente-admitida.log.md). Prova completa: bash research/tarefas/T-329/outbox/codigo/verificar.sh (secao OP-776). | c63ae59671fd |
