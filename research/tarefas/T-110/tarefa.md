---
id: T-110
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-110
estado_operacional: cancelada
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: rodar `labs.js atualizar --lab X --ator agente-9` e reler `lab.md`: se nenhum campo do front matter nomear `agente-9`, a tarefa falhou.
criado_em: 2026-08-25T10:30:47.413Z
atualizado_em: 2026-08-25T16:25:09.780Z
---

# T-110 — gravar em lab.md quem dirige o lab

## Objetivo

`labs.js` passa a registrar a identidade do ator diretor num campo de `lab.md`, para que exista dado contra o qual conferir separacao no encerramento.

## Instrucoes

Proposta pelo executor de T-048, confirmada por agente-2. Motivo declarado: RES-T-048 secao 4.1 mediu 18 `lab.md` com nove campos cada e zero ocorrencias de `diretor|ator|dirigido_por|responsavel`, e 51 entradas de `lab.log.md` com apenas `arquiteto` (36) e `diretor` (15) na coluna `papel` — nenhuma identidade de ator. `--ator` tem um unico consumidor em `labs.js:186`, e ele escreve no campo de papel, nao no de ator. Sem esta tarefa, o conserto que OP-056 estima como "Pequeno na ferramenta" nao tem contra o que comparar. CRITERIO DE MORTE: rodar `labs.js atualizar --lab X --ator agente-9` e reler `lab.md`: se nenhum campo do front matter nomear `agente-9`, a tarefa falhou. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
