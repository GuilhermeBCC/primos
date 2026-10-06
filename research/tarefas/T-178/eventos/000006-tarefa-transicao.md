---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-06T07:11:46.026Z
atualizado_em: 2026-10-06T07:11:46.026Z
id: 75040616-427f-4fa6-8249-a05127dc2d3f
evento_id: 75040616-427f-4fa6-8249-a05127dc2d3f
tarefa_id: T-178
sequencia: 6
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-06T07:11:46.026Z
hash_anterior: a5e255a53eb50771eb361f256dccf7ca3625caa9b8a00fae70b303995f3066f3
hash: cc49f7ae5aaf342cac3715ef1a14b4885dc4646bc9374da36ac4b197dabc5e09
estado_anterior: bloqueada
estado_destino: contexto_pendente
motivo: Diretor (agente-1), ordem do despertar de 2026-10-06 (bloqueio_caiu false; OP-753 aceita, sem causa anterior viva, sem parecer bloqueante). Reescopo sem mudanca de contrato: o obstaculo nao exige conserto de ferramenta, e a remontagem tem caminho pelo rito vigente. Medido nesta rodada sobre copia de T-178 no scratchpad (agente-1-T-178): (1) a causa reproduz - research/governanca/protocolos/revisao-critica.md existe (ls; sha256sum 27c2476e5bad8b85...a4f1) e esta ausente do bundle congelado (find bundle/arquivos -name revisao-critica*: zero; grep -c em bundle/manifesto.md e prova-contexto.md: 0 e 0); (2) a premissa de OP-753 esta errada em parte: montar-contexto.js plan NAO segue wikilink a partir de tarefa.md - com o Objetivo da copia reescrito com [[research/governanca/papeis/revisor-critico.md]] e [[research/governanca/protocolos/revisao-critica.md]], plan devolveu os mesmos 38 arquivos, sem revisao-critica.md (a fila de planContext, linhas 744-819, parte so de CORE_ENTITIES, --entities, NORMATIVE_PATHS, papel e ferramentas do papel); logo reescopo do Objetivo com wikilink nao destravaria; (3) a saida existe na etapa 0: linha manual em '## Arquivos' de manifesto-montagem.md (agente-cientifico.md: 'linhas manuais permanecem') com id research.protocolo.revisao-critica.v1 - na copia, build saiu com exit 0, 39 arquivos, revisao-critica.md em bundle/arquivos e na prova-contexto. Instrucao ao proximo montador: acrescente linha manual para research/governanca/protocolos/revisao-critica.md e, se for usar o claim-teste do criterio 2, para artigos/INDEX.md (ou registre-o em Exclusoes com motivo). Ressalva nao corrigida: o Objetivo de tarefa.md termina truncado em 'com arq' (anatomia de OP-452); o texto integral esta em OP-693 e o criterio de morte 1 preserva 'com arquivo e linha'. OP-753 parte (b), conserto de ferramenta, segue na fila e nao bloqueia mais esta tarefa.
ator: agente-1
---

# Evento 000006 — tarefa.transicao

## Motivo

Diretor (agente-1), ordem do despertar de 2026-10-06 (bloqueio_caiu false; OP-753 aceita, sem causa anterior viva, sem parecer bloqueante). Reescopo sem mudanca de contrato: o obstaculo nao exige conserto de ferramenta, e a remontagem tem caminho pelo rito vigente. Medido nesta rodada sobre copia de T-178 no scratchpad (agente-1-T-178): (1) a causa reproduz - research/governanca/protocolos/revisao-critica.md existe (ls; sha256sum 27c2476e5bad8b85...a4f1) e esta ausente do bundle congelado (find bundle/arquivos -name revisao-critica*: zero; grep -c em bundle/manifesto.md e prova-contexto.md: 0 e 0); (2) a premissa de OP-753 esta errada em parte: montar-contexto.js plan NAO segue wikilink a partir de tarefa.md - com o Objetivo da copia reescrito com [[research/governanca/papeis/revisor-critico.md]] e [[research/governanca/protocolos/revisao-critica.md]], plan devolveu os mesmos 38 arquivos, sem revisao-critica.md (a fila de planContext, linhas 744-819, parte so de CORE_ENTITIES, --entities, NORMATIVE_PATHS, papel e ferramentas do papel); logo reescopo do Objetivo com wikilink nao destravaria; (3) a saida existe na etapa 0: linha manual em '## Arquivos' de manifesto-montagem.md (agente-cientifico.md: 'linhas manuais permanecem') com id research.protocolo.revisao-critica.v1 - na copia, build saiu com exit 0, 39 arquivos, revisao-critica.md em bundle/arquivos e na prova-contexto. Instrucao ao proximo montador: acrescente linha manual para research/governanca/protocolos/revisao-critica.md e, se for usar o claim-teste do criterio 2, para artigos/INDEX.md (ou registre-o em Exclusoes com motivo). Ressalva nao corrigida: o Objetivo de tarefa.md termina truncado em 'com arq' (anatomia de OP-452); o texto integral esta em OP-693 e o criterio de morte 1 preserva 'com arquivo e linha'. OP-753 parte (b), conserto de ferramenta, segue na fila e nao bloqueia mais esta tarefa.
