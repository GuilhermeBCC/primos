---
id: T-180
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-180
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: 1. **Morre por infraestrutura:** depois de uma tarefa de plataforma inteira, `lake build` não    completa. A tarefa registra o comando e a saída exata do erro, e a oportunidade encerra com    o artefato "Lean não atingível neste ambiente, por este erro". `OP-697` morre junto, por falta    de artefato, sem gastar tarefa; 2. **A tarefa derivada falha** se entregar ambiente sem artefato regenerável: `lakefile`,    `lean-toolchain`, o `.lean` do teorema trivial e a saída de `lake build` têm de estar na    outbox, com o comando que qualquer ator repete do zero; 3. **A tarefa derivada falha** se instalar Lean e tentar já provar `c3` — isso é `OP-697`, e o    contrato desta é só o ambiente.
criado_em: 2026-09-09T19:42:41.655Z
atualizado_em: 2026-09-10T01:16:44.858Z
---

# T-180 — ambiente Lean 4 e Mathlib nesta maquina: lake build de um projeto minimo passa ou nao passa, e sem isso nenhuma prova…

## Objetivo

**Enunciado falseável:** nesta máquina, um projeto Lean 4 mínimo com dependência de Mathlib completa `lake build` (com `lake exe cache get` antes) e verifica **um teorema trivial** com zero `sorry`. Falsifica-se se, ao fim de uma tarefa de plataforma inteira, o `lake build` não completar — e aí a resposta é tão útil quanto a outra: "Lean não é atingível neste ambiente", por escrito, com o erro.  É

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-696-ambiente-lean-4-e-mathlib-nesta-maquina-lake-build-de-um-pro.md (OP-696). Por que vale: **Alinhamento à diretriz 1 (`DEC-009` §7):** `DEC-011` §4 L1 mede que nenhum dos 76 claims é Custo estimado pela oportunidade: **Uma tarefa de plataforma.** Instalar `elan`, fixar a toolchain por `lean-toolchain`, `lake new`, NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: 1. **Morre por infraestrutura:** depois de uma tarefa de plataforma inteira, `lake build` não    completa. A tarefa registra o comando e a saída exata do erro, e a oportunidade encerra com    o artefato "Lean não atingível neste ambiente, por este erro". `OP-697` morre junto, por falta    de artefato, sem gastar tarefa; 2. **A tarefa derivada falha** se entregar ambiente sem artefato regenerável: `lakefile`,    `lean-toolchain`, o `.lean` do teorema trivial e a saída de `lake build` têm de estar na    outbox, com o comando que qualquer ator repete do zero; 3. **A tarefa derivada falha** se instalar Lean e tentar já provar `c3` — isso é `OP-697`, e o    contrato desta é só o ambiente. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.
