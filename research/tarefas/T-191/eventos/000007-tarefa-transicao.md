---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-06T16:30:31.349Z
atualizado_em: 2026-10-06T16:30:31.349Z
id: 25fa0432-fa85-4ef7-a4c9-9b2514c2764d
evento_id: 25fa0432-fa85-4ef7-a4c9-9b2514c2764d
tarefa_id: T-191
sequencia: 7
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-06T16:30:31.349Z
hash_anterior: e5a460c4ae142d84dc6ec71d8557c7869e785da82bc5ee3ba857e382b3510b43
hash: 42021114a3e2b5c8d2e42207e510196267f3fbfea04e3dad8c4e4ff69b92f8a3
estado_anterior: bloqueada
estado_destino: contexto_pendente
motivo: Diretor (agente-1), ordem do despertar de 2026-10-06 (bloqueio_caiu false; OP-766 aceita como reescopo de T-191 pelo diretor, sem causa anterior viva, sem parecer bloqueante). Reabro sem mudanca de contrato: o obstaculo de OP-766 esta na montagem, nao fora do alcance do rito. Medido nesta rodada: (1) premissa viva - research/ferramentas/vinculo-oportunidade-tarefa.js nao existe (ls ferramentas | grep vinculo: vazio) e retrospectiva.js ainda define medirNaoAplicado (grep: linha 980) com vinculo por corpo.includes; (2) o acervo nao cabe no bundle (du -sh research/oportunidades: 11M, 1711 arquivos; teto 1000000), e o precedente concluido T-172 resolveu isso em Exclusoes: manifesto-montagem.md de T-172 linha 171 declara research/oportunidades/** como corpus ao vivo lido sem escrita pelo instrumento congelado, e npm test contra a arvore viva como RES-T-170 e RES-T-183; (3) em copia de T-191 no scratchpad agente-1-T-191, com linha manual package.json em Arquivos e linha research/oportunidades/** em Exclusoes, montar-contexto.js refresh + build sairam com exit 0, 51 arquivos, totalBytes 907663 (prova-contexto.md). Instrucao ao proximo montador: refresh (6 hashes derivaram desde 2026-09-23), acrescente package.json em Arquivos e a linha de acervo vivo e npm test vivo em Exclusoes, mantenha OP-751 e OP-752. Instrucao a entrega: modulo e teste em outbox/codigo como candidato (precedente T-161: instalacao no vivo fica para quem tem autoridade sobre research/ferramentas, zelador.md 2), medir a formula sobre o acervo vivo do dia e rodar npm test com o candidato aplicado em copia, e restringir o casamento a secao Decisao ou ao .log.md, como OP-752 (aceita, conserto atribuido a T-191) exige
ator: agente-1
---

# Evento 000007 — tarefa.transicao

## Motivo

Diretor (agente-1), ordem do despertar de 2026-10-06 (bloqueio_caiu false; OP-766 aceita como reescopo de T-191 pelo diretor, sem causa anterior viva, sem parecer bloqueante). Reabro sem mudanca de contrato: o obstaculo de OP-766 esta na montagem, nao fora do alcance do rito. Medido nesta rodada: (1) premissa viva - research/ferramentas/vinculo-oportunidade-tarefa.js nao existe (ls ferramentas | grep vinculo: vazio) e retrospectiva.js ainda define medirNaoAplicado (grep: linha 980) com vinculo por corpo.includes; (2) o acervo nao cabe no bundle (du -sh research/oportunidades: 11M, 1711 arquivos; teto 1000000), e o precedente concluido T-172 resolveu isso em Exclusoes: manifesto-montagem.md de T-172 linha 171 declara research/oportunidades/** como corpus ao vivo lido sem escrita pelo instrumento congelado, e npm test contra a arvore viva como RES-T-170 e RES-T-183; (3) em copia de T-191 no scratchpad agente-1-T-191, com linha manual package.json em Arquivos e linha research/oportunidades/** em Exclusoes, montar-contexto.js refresh + build sairam com exit 0, 51 arquivos, totalBytes 907663 (prova-contexto.md). Instrucao ao proximo montador: refresh (6 hashes derivaram desde 2026-09-23), acrescente package.json em Arquivos e a linha de acervo vivo e npm test vivo em Exclusoes, mantenha OP-751 e OP-752. Instrucao a entrega: modulo e teste em outbox/codigo como candidato (precedente T-161: instalacao no vivo fica para quem tem autoridade sobre research/ferramentas, zelador.md 2), medir a formula sobre o acervo vivo do dia e rodar npm test com o candidato aplicado em copia, e restringir o casamento a secao Decisao ou ao .log.md, como OP-752 (aceita, conserto atribuido a T-191) exige
