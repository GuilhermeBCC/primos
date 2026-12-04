---
id: research.tarefas.T-318.outbox.nota-integrador
tipo_documento: evidencia.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-11-30
atualizado_em: 2026-11-30
---

# T-318 — nota do revisor-integrador (sub-orq-ab)

Anexa o resultado do executor sem o editar. Correção de conformidade com base no parecer `RC-T-318` (achado 1).

- Afirmação do `outbox/resultado.md` §5: "a reescrita total cresceu de 7 edições em 3 arquivos para 8 em 3 (QK) ou 11 em 4 (QN)". Está refutada como piso: o parecer mediu o caso QZ (esvaziar o corpo das rotas A e B com `return;`, mantendo nomes e listas), que passa com 6 edições em 3 arquivos, catraca exit 0, gate TAP exit 0, `concluida_exit 0`. O piso caiu de 7 para 6. Os números 8 e 11 valem para os casos QK e QN, que apagam as rotas, e não para o mínimo.
- Corrigido em `research/governanca/FLUXO.md` §14 (entrada 29 de `FLUXO.log.md`, comando `historico.js registrar`): o parágrafo de T-318 traz o piso de 6 edições em 3 arquivos e diz que a camada nova pega skip e remoção, e não pega nome intacto com corpo esvaziado.
- QI recusado, Q0 aceito, LC e QC recusados: reproduzidos pelo crítico e não contestados.
- Ligação do gate (achado 2) e esvaziamento com piso 6 (achados 1 e 5): ver as oportunidades registradas após esta nota.
