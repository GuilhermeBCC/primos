---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-06T15:10:53.175Z
atualizado_em: 2026-09-06T15:10:53.175Z
id: 34baaf43-05d8-4fce-bc8e-3674e7854000
evento_id: 34baaf43-05d8-4fce-bc8e-3674e7854000
tarefa_id: T-161
sequencia: 1
tipo_evento: tarefa.criada
ocorrido_em: 2026-09-06T15:10:53.175Z
hash_anterior: null
hash: f4b87feca1752f789eec4bac1afcda6e5479f0e627b16491fb3f83219ba85df1
titulo: instalar em `despertar.js` o freio por aresta ja provada nao-servivel
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: a tarefa FALHA se, depois de instalado, (a) qualquer teste de `research/testes/operacao.test.js` reprovar, em especial `OP-099/OP-514: historico sem progresso nao vira ordem impossivel de diretor` e `esgotamento: nao esconde a fila servivel, chega ao diretor e nao se realimenta`; ou (b) a corrida de 40 rodadas de `outbox/codigo/medir-rodadas.js --motor vivo` sobre copia nova da fila real devolver `maior_corrida_da_mesma_ordem` maior que `ATORES_ANTES_DE_ESCALAR` para uma pasta cuja ordem chegou com `reserva_recusada`; ou (c) alguma tarefa num degrau de veredito (`em_revisao`, `em_conformidade`) passar a receber `tipo_ordem: escalada_esgotamento` em vez da ordem normal — isso e o falso positivo de `OP-514` de volta, e reprova o conserto inteiro.
objetivo_sha256: 829ad906b1de68c3d695b72485a5778e2ea1e3dac92badfc37316fd7216b81f2
instrucoes_sha256: 6a1e3bf13966db8d053729a8688311bf0679ac166365368fb48d97cd7e3b5e66
motivo: Tarefa criada.
---

# Evento 000001 — tarefa.criada

## Motivo

Tarefa criada.
