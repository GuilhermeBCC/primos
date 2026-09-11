---
id: T-132
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-132
estado_operacional: contexto_pendente
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: se ao promover o validador reprovar e a escrita for desfeita por PROMOCAO_INVALIDA, a tarefa falha e entrega o erro — porque ai as regras plenas que voltam em migrada mordem algo que a leitura de T-126 nao previu, e isso e achado sobre TODAS as futuras promocoes e nao sobre C-074.
criado_em: 2026-08-31T21:54:46.069Z
atualizado_em: 2026-09-11T15:13:25.707Z
---

# T-132 — promover C-074, que e a unica entidade hoje pronta para a primeira promocao real

## Objetivo

C-074 teve o dossie completado as 7 secoes por T-126, o compare-claim devolve ok, nao tem parecer bloqueante e o teste seco de promote devolve ok — e seria a PRIMEIRA entidade do repositorio a chegar a fase migrada.

## Instrucoes

Proposta pelo executor de T-128, confirmada por agente-3. Motivo declarado: o ramo de validar.js que retira a isencao de FASES_ISENTAS nunca rodou sobre entidade real, porque nenhuma jamais esteve em migrada. A primeira promocao exercita esse caminho pela primeira vez em producao, e e melhor que seja a entidade mais conferida do repositorio do que uma escolhida por acaso no meio de um lote. Exige parecer de merito de T-126 fechado antes. CRITERIO DE MORTE: se ao promover o validador reprovar e a escrita for desfeita por PROMOCAO_INVALIDA, a tarefa falha e entrega o erro — porque ai as regras plenas que voltam em migrada mordem algo que a leitura de T-126 nao previu, e isso e achado sobre TODAS as futuras promocoes e nao sobre C-074. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
