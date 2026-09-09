---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-09T19:42:41.655Z
atualizado_em: 2026-09-09T19:42:41.655Z
id: 5b56bb4c-c110-47eb-93fc-d866cff2cb25
evento_id: 5b56bb4c-c110-47eb-93fc-d866cff2cb25
tarefa_id: T-180
sequencia: 1
tipo_evento: tarefa.criada
ocorrido_em: 2026-09-09T19:42:41.655Z
hash_anterior: null
hash: 31ea4538a2206625203b18c8a206e7304400d102cf07f405346183a0715452bc
titulo: ambiente Lean 4 e Mathlib nesta maquina: lake build de um projeto minimo passa ou nao passa, e sem isso nenhuma prova…
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: 1. **Morre por infraestrutura:** depois de uma tarefa de plataforma inteira, `lake build` não    completa. A tarefa registra o comando e a saída exata do erro, e a oportunidade encerra com    o artefato "Lean não atingível neste ambiente, por este erro". `OP-697` morre junto, por falta    de artefato, sem gastar tarefa; 2. **A tarefa derivada falha** se entregar ambiente sem artefato regenerável: `lakefile`,    `lean-toolchain`, o `.lean` do teorema trivial e a saída de `lake build` têm de estar na    outbox, com o comando que qualquer ator repete do zero; 3. **A tarefa derivada falha** se instalar Lean e tentar já provar `c3` — isso é `OP-697`, e o    contrato desta é só o ambiente.
objetivo_sha256: 8455bc94ee7d3c2276a017025967544690a8d7c4f8a0f5af8be6d85bcc139e9a
instrucoes_sha256: b264106e5b54c0bff8ce819e1dddf0f9454b267b817d05794d5946f63fb6782c
motivo: Tarefa criada.
---

# Evento 000001 — tarefa.criada

## Motivo

Tarefa criada.
