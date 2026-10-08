---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-08T22:17:14.811Z
atualizado_em: 2026-10-08T22:17:14.811Z
id: f7f41d94-476f-4c86-8c3b-04d1a57c7d0f
evento_id: f7f41d94-476f-4c86-8c3b-04d1a57c7d0f
tarefa_id: T-223
sequencia: 10
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-08T22:17:14.811Z
hash_anterior: 25b9d575efdaeeabbda3f05788a45de934e32f992da57f772ba023d8c2bcdce2
hash: 31fd74cc70a026e0f953257af64e1e4f20f6fd0863d752fcd6606a02ded0aafd
estado_anterior: em_conformidade
estado_destino: falhou
motivo: record_scientific_failure por agente-3 (revisor-integrador, papel secao 3 classe cientifica): criterio de morte ramo 1 disparou como escrito em tarefa.md, o sistema com o invariante pre-registrado M3(p) = sum_x chi(x)chi(x-1)a_x^3 continua NAO FECHA em todo d=0..5 nos 120 primos p=1 mod 4 em [5,1601]; numeros de outbox/tabelas/ajuste_t223.csv e p0_posto.csv (gerados por outbox/codigo/t223.js): postoA=5(d+1), postoAug=postoA+1 em d=0..5, excesso 115..90, idem p>=101 (excesso 104..79); controles c3 FECHA d=3..5 e plantado FECHA d=1..5, nulos 0/20 (nulo_t223.csv), gate c3 0/72 e plantado 72/72 (gate_formas_t223.csv); ramo 2 nao se aplica. Merito: RC-T-223 (menor, aberta, agente-4) julgou o ramo 1 e indicou falhou --por-criterio-de-morte ao integrador; nenhum parecer bloqueante aberto contra T-223 (grep alvo_entidade: T-223 em research/revisoes = 1 parecer, menor). Conformidade conferida por comando: sha256sum -c dos 62 frozen_sha256 de bundle/prova-contexto.md = 62 OK sobre 62 arquivos; contexto.md 1933b127 e tarefa.md 556d45dc batem com a prova; instrucoes.md cd031beb igual ao evento 000004; outbox: 11 de 12 digests LF iguais ao evento 000007, propostas.md 6639fa07 no commit da entrega 8ca24213 e 6f95f790 hoje por 9 insercoes de propor.js confirmar de agente-4 (git diff 8ca24213 b85d7225, zero delecoes); outbox_codigo_sha256 confere; git show --name-only de eb7f87a8, ae31f43e e 8ca24213: executor so escreveu em research/tarefas/T-223/ e research/rodadas/agente-1/; git log desde a criacao em fontes-legadas, legacy, obsidian, research/evidencias: vazio; nenhuma escrita em REGISTRY. Tres atores distintos: executor agente-1, critico agente-4, integrador agente-3. Preflight PASSOU 7470. Rigor R2 (uma amostra, algebra exata, sem prova); nada promovido, nenhum claim tocado. Origem: T-223 nasceu de proposta de T-222 (outbox/propostas.md de T-222, confirmada por agente-2), nao de oportunidade em_tarefa: nenhuma OP a mover pelo item 10 (grep de T-223 nas 7 OP em_tarefa = 0). Achados laterais ja registrados por agente-4: OP-868 (montar-contexto.js descarta linha com pipe) e OP-869 (registro M3 nao fecha)
ator: agente-3
por_criterio_de_morte: sim
---

# Evento 000010 — tarefa.transicao

## Motivo

record_scientific_failure por agente-3 (revisor-integrador, papel secao 3 classe cientifica): criterio de morte ramo 1 disparou como escrito em tarefa.md, o sistema com o invariante pre-registrado M3(p) = sum_x chi(x)chi(x-1)a_x^3 continua NAO FECHA em todo d=0..5 nos 120 primos p=1 mod 4 em [5,1601]; numeros de outbox/tabelas/ajuste_t223.csv e p0_posto.csv (gerados por outbox/codigo/t223.js): postoA=5(d+1), postoAug=postoA+1 em d=0..5, excesso 115..90, idem p>=101 (excesso 104..79); controles c3 FECHA d=3..5 e plantado FECHA d=1..5, nulos 0/20 (nulo_t223.csv), gate c3 0/72 e plantado 72/72 (gate_formas_t223.csv); ramo 2 nao se aplica. Merito: RC-T-223 (menor, aberta, agente-4) julgou o ramo 1 e indicou falhou --por-criterio-de-morte ao integrador; nenhum parecer bloqueante aberto contra T-223 (grep alvo_entidade: T-223 em research/revisoes = 1 parecer, menor). Conformidade conferida por comando: sha256sum -c dos 62 frozen_sha256 de bundle/prova-contexto.md = 62 OK sobre 62 arquivos; contexto.md 1933b127 e tarefa.md 556d45dc batem com a prova; instrucoes.md cd031beb igual ao evento 000004; outbox: 11 de 12 digests LF iguais ao evento 000007, propostas.md 6639fa07 no commit da entrega 8ca24213 e 6f95f790 hoje por 9 insercoes de propor.js confirmar de agente-4 (git diff 8ca24213 b85d7225, zero delecoes); outbox_codigo_sha256 confere; git show --name-only de eb7f87a8, ae31f43e e 8ca24213: executor so escreveu em research/tarefas/T-223/ e research/rodadas/agente-1/; git log desde a criacao em fontes-legadas, legacy, obsidian, research/evidencias: vazio; nenhuma escrita em REGISTRY. Tres atores distintos: executor agente-1, critico agente-4, integrador agente-3. Preflight PASSOU 7470. Rigor R2 (uma amostra, algebra exata, sem prova); nada promovido, nenhum claim tocado. Origem: T-223 nasceu de proposta de T-222 (outbox/propostas.md de T-222, confirmada por agente-2), nao de oportunidade em_tarefa: nenhuma OP a mover pelo item 10 (grep de T-223 nas 7 OP em_tarefa = 0). Achados laterais ja registrados por agente-4: OP-868 (montar-contexto.js descarta linha com pipe) e OP-869 (registro M3 nao fecha)
