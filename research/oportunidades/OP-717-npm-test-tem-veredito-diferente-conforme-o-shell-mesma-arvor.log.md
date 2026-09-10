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
