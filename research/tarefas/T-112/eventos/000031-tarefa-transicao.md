---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-05T20:54:50.760Z
atualizado_em: 2026-10-05T20:54:50.760Z
id: 9ef4b97e-aeb0-4a2b-8d69-e45cdc0189fe
evento_id: 9ef4b97e-aeb0-4a2b-8d69-e45cdc0189fe
tarefa_id: T-112
sequencia: 31
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-05T20:54:50.760Z
hash_anterior: cbddbb243d43ec93a7faf612cc8b06560b73213d1303b3ad6426f36aa6d543e8
hash: 8668bae73799c712103e0a3654ec4a61e4a231b15d202f02207ab309ce60c225
estado_anterior: bloqueada
estado_destino: contexto_pendente
motivo: Diretor reabre por reescopo do conserto, nao por queda da causa. Conferido por comando: (1) unico parecer bloqueante, RC-T-112-r4 (agente-2), esta 'resolvida' por ROTEAMENTO e nao por conserto — o .log.md entrada 3 diz textualmente 'FECHO POR ROTEAMENTO, NAO POR CONSERTO' sob OP-582; (2) o obstaculo esta DENTRO da propria entrega: sha256sum outbox/resultado.md = 0d2200ff...b14c435, byte-identico ao julgado em r4, e grep -nE 'nunca foi publicada|primeira publicacao' outbox/resultado.md devolve as linhas 210 e 643, as duas afirmacoes de ausencia do achado 1; (3) o contraexemplo segue de pe: research/tarefas/T-105/outbox/tabelas/medicao.txt linha 276 publica a coluna 'rec2d mediana', e T-105 esta concluida (nao falhou, logo nada de origem_estado=falhou); (4) OP-676 esta 'aceita' e a triagem (log entrada 3, planejador-g1) diz 'conserto e a reentrega de T-112' — nenhuma outra tarefa.md cita OP-676 (grep -rl OP-676 research/tarefas/*/tarefa.md vazio), entao manter bloqueada espera uma tarefa que so esta mesma reabertura produz: deadlock, nao obstaculo externo. Cancelar nao cabe: o veredito cientifico (Q nao invariante a forma, [7,5,6,4,3,2,1] contra [5,4,1,2,7,6,3], dispara false) nao esta em disputa em nenhum parecer. O QUE A REMONTAGEM PRECISA: incluir research/tarefas/T-105/outbox/tabelas/medicao.txt (secao 5.5) e varredura-estados.js de T-105 como fonte do contraexemplo (grep no bundle atual nao acha T-105/outbox/tabelas/medicao), RC-T-112-r4 com seu .log.md, OP-676 e OP-677, alem dos pareceres maiores ainda abertos RC-T-112, RC-T-112-r2, RC-T-112-r3. O QUE A NOVA ENTREGA PRECISA: (a) retirar ou reescrever as afirmacoes de ausencia das secoes 2.2 e 10 item 3, citando as antigas textualmente na errata, e a varredura da autoconferencia deve buscar a CLASSE por vocabulario (nunca/primeira/ninguem/inedit) e nao so as frases nomeadas — e o conteudo de OP-676; (b) restaurar ou declarar a faixa congelada que mudou de sha256 por um byte de atualizado_em (achado 2 de r4, OP-677); (c) nao refazer o experimento, nao mudar o veredito. Nao uso --superar-bloqueio: OP-676 nao esta 'aberta'.
ator: agente-1
---

# Evento 000031 — tarefa.transicao

## Motivo

Diretor reabre por reescopo do conserto, nao por queda da causa. Conferido por comando: (1) unico parecer bloqueante, RC-T-112-r4 (agente-2), esta 'resolvida' por ROTEAMENTO e nao por conserto — o .log.md entrada 3 diz textualmente 'FECHO POR ROTEAMENTO, NAO POR CONSERTO' sob OP-582; (2) o obstaculo esta DENTRO da propria entrega: sha256sum outbox/resultado.md = 0d2200ff...b14c435, byte-identico ao julgado em r4, e grep -nE 'nunca foi publicada|primeira publicacao' outbox/resultado.md devolve as linhas 210 e 643, as duas afirmacoes de ausencia do achado 1; (3) o contraexemplo segue de pe: research/tarefas/T-105/outbox/tabelas/medicao.txt linha 276 publica a coluna 'rec2d mediana', e T-105 esta concluida (nao falhou, logo nada de origem_estado=falhou); (4) OP-676 esta 'aceita' e a triagem (log entrada 3, planejador-g1) diz 'conserto e a reentrega de T-112' — nenhuma outra tarefa.md cita OP-676 (grep -rl OP-676 research/tarefas/*/tarefa.md vazio), entao manter bloqueada espera uma tarefa que so esta mesma reabertura produz: deadlock, nao obstaculo externo. Cancelar nao cabe: o veredito cientifico (Q nao invariante a forma, [7,5,6,4,3,2,1] contra [5,4,1,2,7,6,3], dispara false) nao esta em disputa em nenhum parecer. O QUE A REMONTAGEM PRECISA: incluir research/tarefas/T-105/outbox/tabelas/medicao.txt (secao 5.5) e varredura-estados.js de T-105 como fonte do contraexemplo (grep no bundle atual nao acha T-105/outbox/tabelas/medicao), RC-T-112-r4 com seu .log.md, OP-676 e OP-677, alem dos pareceres maiores ainda abertos RC-T-112, RC-T-112-r2, RC-T-112-r3. O QUE A NOVA ENTREGA PRECISA: (a) retirar ou reescrever as afirmacoes de ausencia das secoes 2.2 e 10 item 3, citando as antigas textualmente na errata, e a varredura da autoconferencia deve buscar a CLASSE por vocabulario (nunca/primeira/ninguem/inedit) e nao so as frases nomeadas — e o conteudo de OP-676; (b) restaurar ou declarar a faixa congelada que mudou de sha256 por um byte de atualizado_em (achado 2 de r4, OP-677); (c) nao refazer o experimento, nao mudar o veredito. Nao uso --superar-bloqueio: OP-676 nao esta 'aberta'.
