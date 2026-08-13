---
id: research.historico.oportunidades-op-026-45-hashes-do-legado-certificam-bytes-que-o-git-nunca-armazen
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-026-45-hashes-do-legado-certificam-bytes-que-o-git-nunca-armazen.md
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# Histórico — OP-026-45-hashes-do-legado-certificam-bytes-que-o-git-nunca-armazen.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-12 | sistema | merge para main em 12/ago, que reexpos a arvore de trabalho | criacao | o merge para main reescreveu a arvore de trabalho e expos que 45 dos 461 hashes do legado foram gravados contra bytes que o git nunca armazenou, defeito que estava latente porque a arvore ainda continha o estado original | c3a27baab29a |
| 2 | 2026-08-12 | arquiteto | decisao do dono | reclassificacao | decidida pelo dono: 42 regravados como artefato de fim de linha e 3 separados e nomeados, dois deles com certificacao falsa desde a origem | 641eb1e6a15f |
