---
id: research.historico.oportunidades-op-717-npm-test-tem-veredito-diferente-conforme-o-shell-mesma-arvor
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-717-npm-test-tem-veredito-diferente-conforme-o-shell-mesma-arvor.md
criado_em: 2026-09-10
atualizado_em: 2026-09-10
---

# Histórico — OP-717-npm-test-tem-veredito-diferente-conforme-o-shell-mesma-arvor.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-10 | sistema | RC-T-181 | criacao | achado em RC-T-181: npm test tem veredito diferente conforme o shell: mesma arvore da 334/332/0/2 no Git Bash e 334/328/1/5 no PowerShell, porque busca-literal.test.js:289 falha com ENOENT quando grep nao esta no PATH em vez de pular | 4f1fa8217de1 |
| 2 | 2026-09-10 | revisor-critico | RC-T-181 | correcao | corpo preenchido no ato do registro por agente-3 na revisao de T-181: as duas medicoes de npm test na mesma arvore (PowerShell 334/328/1/5, Git Bash 334/332/0/2), a reproducao isolada do ENOENT, custo, criterio de morte e busca de duplicata separando de OP-603, OP-598 e OP-604 | 3e1f1ede7cf2 |
| 3 | 2026-09-14 | arquiteto | OP-717 | correcao | Registra reproducao da falha no PowerShell e separacao entre teste puro e integracao dependente de grep; verificacoes com e sem binario deram zero falhas, sem silenciar outros erros de spawn. | b3c0222dde09 |
| 4 | 2026-09-14 | arquiteto | oportunidades.js encerrar | reclassificacao | artefato: research/testes/busca-literal.test.js — Falha reproduzida antes da correcao; teste puro de argumentos separado da integracao. ENOENT gera skip explicito so na integracao; demais erros continuam falhando. Suite especifica sem grep: 14 pass, 3 skips, 0 fail; com grep: 15 pass, 2 skips por abort nao reproduzido, 0 fail. npm test no PowerShell: 339 testes, 334 pass, 5 skips, 0 fail. research:preflight passou com 3 avisos preexistentes. | 442535f3617b |
