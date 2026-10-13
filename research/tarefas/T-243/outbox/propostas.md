---
id: PROP-T-243
tipo_documento: operacao.proposta
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-243
criado_em: 2026-10-13
atualizado_em: 2026-10-13
---

# Propostas de T-243

## Oportunidade 1 (defeito): digests de `fontes-t225/openai-math/integral/*.layout.txt` pinados em CRLF

- o que: o `alvo_sha256` dos sidecars desses 10 arquivos bate com o disco vivo (`w/crlf`), nao com o blob/checkout LF (`i/lf`); medido em copia por `git archive`: 20 arquivos (10 + sidecars) divergem.
- porque: clone limpo deve reprovar `validar.js` e a porta nova do montador (por leitura; `validar.js` nao rodado em clone limpo).
- criterio de morte: morre se `validar.js` num clone limpo (eol=lf) passar sem aviso para esses arquivos.
