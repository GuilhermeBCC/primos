---
id: OP-917
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
classe_defeito: nao-classificada
estado: aberta
origem: T-242
criado_em: 2026-10-13
atualizado_em: 2026-10-13
---

# OP-917 — Guardas de pino e sidecar nao detectam falsificacao de historico (assinatura fora da arvore)

## Oportunidade

Existe desenho que impeca agente de forjar a linha dono / ator autodeclarado (pino fora do alcance de escrita ou conferencia por commit).

## Por que vale

T-242 declara que forjar a linha `dono` e copiar nome de ator passam; hoje a guarda e detector de deriva, nao de fraude.

## Criterio de morte

Morre se nenhum desenho candidato reprovar uma linha dono forjada num controle plantado em copia sem exigir segredo fora da arvore.
