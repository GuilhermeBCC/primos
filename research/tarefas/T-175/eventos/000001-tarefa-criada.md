---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-08T14:02:47.128Z
atualizado_em: 2026-09-08T14:02:47.128Z
id: 1bc77cdb-554b-44ad-9dfe-78a6ec5c1833
evento_id: 1bc77cdb-554b-44ad-9dfe-78a6ec5c1833
tarefa_id: T-175
sequencia: 1
tipo_evento: tarefa.criada
ocorrido_em: 2026-09-08T14:02:47.128Z
hash_anterior: null
hash: 19e34833aa19b43e3240253a3fcd55a20fadb69af4dca8a1ca5b60265a2cb6c0
titulo: Portao vermelho por C-020: alinhar estado_epistemico ao rigor do dossie preparado, ou elevar o rigor com reproducao…
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: A tarefa **falha** se qualquer um destes disparar, cada um medido com comando e hora na entrega: 1. depois do conserto, `node research/ferramentas/validar.js` ainda listar a linha `research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4`; 2. a entrega alterar qualquer arquivo além de `research/evidencias/brain/C-020/evidencia.md`, do `.log.md` companheiro dele e da própria `outbox/`; 3. os campos `legado_id`, `legado_status`, `legado_claim_sha256`, `legado_evidencia_sha256`, `legado_registry_sha256` ou a seção "Estado legado" mudarem: o registro do legado é histórico e fica como está; 4. `estado_epistemico` receber valor fora da lista canônica de `research/taxonomia/estados.md`, ou `tipo_enunciado` mudar só para escapar da regra do schema; 5. `rigor` subir a `R3` ou `R4` sem artefato de reprodução na `outbox/`, com comando, saída e hash, citado pelo dossiê, e sem que a reprodução tenha sido feita nesta tarefa e não copiada do legado; 6. a entrega promover claim, decidir originalidade ou escrever em `fontes-legadas/`: a barra é `AGENTS.md` §2.5 e quem a atravessa é o `revisor-integrador`. Fora de escopo, e não é falha: o segundo recorte de OP-661, separar na saída do preflight o erro herdado do erro da rodada, que exigiria decisão normativa sobre `AGENTS.md` §3 e fica registrado na oportunidade para outra tarefa. Duas rotas admitidas, e a entrega diz qual tomou e por quê: rebaixar `estado_epistemico` a `apoiado_parcialmente` ou `em_teste`, mantendo `rigor: R2`, como os dossiês irmãos C-092, C-093 e C-094 fazem; ou reproduzir a evidência declarada em `np_cm_transition.cpp` nesta tarefa e subir o rigor. Quem julga a rota é o `revisor-critico`, e quem integra é o `revisor-integrador`, papel-alvo de OP-661.
objetivo_sha256: bc56c101faf4d0f561f066d50e91fe55aa2c01dfe300fe820b0e00e7ad7d0afa
instrucoes_sha256: c8b539887d5989df321e5512c37db19434c50dbdfe9ffd330288b40f228d72dc
motivo: Tarefa criada.
---

# Evento 000001 — tarefa.criada

## Motivo

Tarefa criada.
