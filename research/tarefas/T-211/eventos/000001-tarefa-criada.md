---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-02T22:33:14.302Z
atualizado_em: 2026-10-02T22:33:14.302Z
id: 7a133f4d-20a1-4e7f-9af9-9c26cd206080
evento_id: 7a133f4d-20a1-4e7f-9af9-9c26cd206080
tarefa_id: T-211
sequencia: 1
tipo_evento: tarefa.criada
ocorrido_em: 2026-10-02T22:33:14.302Z
hash_anterior: null
hash: f76ccc8b2c58b3bc98065f9839a0bb8f3bf693aaa7d8a6bb14c71547d48b0836
titulo: OP-813: extrair m2_ec_logdetrend.cpp do blob git para a outbox e medir se montar-contexto.js build o congela de la
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: a tarefa falha se (1) o sha256 dos bytes de outbox/codigo-recuperado/m2_ec_logdetrend.cpp diferir de bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a, ou o tamanho diferir de 13510 bytes, ou o sha256 de qualquer das seis copias congeladas em research/tarefas/{T-087,T-090,T-093,T-096,T-097,T-104}/bundle/arquivos/legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp diferir desse valor; (2) artefatoOutboxConcluida(<raiz do projeto>, 'research/tarefas/<esta tarefa>/outbox/codigo-recuperado/m2_ec_logdetrend.cpp'), exportada por research/ferramentas/montar-contexto.js, devolver null; (3) em fixture descartavel FORA do repositorio, com copia desta tarefa marcada concluida e uma tarefa consumidora cujo manifesto cite o caminho da outbox, `montar-contexto.js build` recusar o caminho, deixa-lo como referencia nao resolvida, ou congelar bytes de sha256 diferente; (4) a entrega escrever em fontes-legadas/, em research/migracao/ ou em qualquer caminho fora da propria outbox, ou alterar, compilar ou executar o programa. Se a fixture de (3) nao puder ser montada dentro do ciclo, a entrega declara `build` NAO MEDIDO e que a conferencia cabe a etapa 0 de T-089: isso e desfecho valido, nao morte
objetivo_sha256: 18865d85b2d53f9a413d73f42be3879ecaf33c9166f4b557d7853516941c540f
instrucoes_sha256: 7463f62b86a50c358e41f91ee9a91c84424df3d089a8146668ddcc090572b21b
motivo: Tarefa criada.
---

# Evento 000001 — tarefa.criada

## Motivo

Tarefa criada.
