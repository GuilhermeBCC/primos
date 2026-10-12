---
id: T-238
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-238
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: a tarefa falha se a nova rota alterar qualquer byte do corpo verbatim do documento-alvo, ou nao gravar entrada no .log.md, ou se algum teste existente passar a falhar (fonte: saida do teste novo e de npm test numa copia)
criado_em: 2026-10-11T21:26:32.798Z
atualizado_em: 2026-10-12T14:02:30.786Z
---

# T-238 — OP-890: rota de ferramenta para overlay datado em documento preparada/validada que ja existe

## Objetivo

dar a research/ferramentas/preparar-linhagem.js (ou ferramenta vizinha indicada pela leitura) uma rota que acrescente overlay datado a documento ja existente em fase preparada/validada, com entrada no .log.md e sem alterar o corpo verbatim, com teste automatizado

## Instrucoes

Ordem direta do dono (Guilherme) em 2026-10-11: 'pode seguir com as OPs abertas'; autoriza excecao a DEC-012 para esta tarefa de plataforma. Origem: OP-890 (ler inteira). Casos reais: T-228 A3/A5 e T-227, que precisaram de edicao manual em research/linhagens/psq/. Codigo e teste na outbox; quem instala e o integrador com conferencia de sha256 antes de cada escrita (modelo: T-230 e T-231 outbox/resultado.md secao 1). Nao alterar a ferramenta viva.
