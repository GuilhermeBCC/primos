---
id: T-242
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-242
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: a tarefa falha se algum dos controles plantados (bloco do dono alterado sem historico, copia fontes-tNNN divergente, nota em artigos/ sem historico) nao fizer npm run research:preflight falhar, ou se algum teste existente passar a falhar (fonte: saida dos testes da outbox)
criado_em: 2026-10-12T19:33:30.408Z
atualizado_em: 2026-10-13T00:00:44.061Z
---

# T-242 — OP-907, OP-909: guardas de codigo para a norma de T-237 (fontes-tNNN, bloco do dono em OBJETIVOS.md, notas em artigos/)

## Objetivo

acrescentar ao validador (ou ferramenta indicada pela leitura) guardas que facam o preflight falhar quando: o bloco do dono em research/objetivos/OBJETIVOS.md muda sem entrada de historico com papel dono; uma copia em fontes-tNNN/ nao e verbatim do sidecar ou foi criada por ator diferente da tarefa NNN; uma nota datada em artigos/ nao tem historico; com testes e controles plantados

## Instrucoes

Ordem direta do dono (Guilherme): seguir com as OPs abertas ('pode seguir', 'CONTINUE', 2026-10-11/12). Autoriza excecao a DEC-012 para esta tarefa de plataforma. Codigo e testes na outbox; instalacao pelo integrador com sha256 antes de cada escrita (modelo: T-230/T-238 resultado.md secao 1). Scratchpad so na pasta temporaria do sistema, nunca dentro do repositorio. Origens: OP-907, OP-909 (ler inteiras) e a norma aplicada em research/governanca/FONTES-E-ESCRITA.md. Se alguma guarda exigir mudar norma de nivel 3, declarar e nao fazer.
