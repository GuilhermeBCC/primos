---
id: research.historico.revisoes-rc-t-157-a-clausula-proposta-em-9-7-falha-o-proprio-teste-contra-o-pr
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-157-a-clausula-proposta-em-9-7-falha-o-proprio-teste-contra-o-pr.md
criado_em: 2026-09-15T17:52:00-03:00
atualizado_em: 2026-09-15T17:52:00-03:00
---

# Histórico — RC-T-157-a-clausula-proposta-em-9-7-falha-o-proprio-teste-contra-o-pr.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-15T17:52:00-03:00 | revisor-critico | T-157 (degrau de merito, agente-3) | criacao | parecer RC-T-157 criado para T-157 por agente-3 | a35b6a1f24d6 |
| 2 | 2026-09-15 | arquiteto | manual | criacao | corpo do parecer preenchido apos a criacao do gabarito | 4837803aebd2 |
| 3 | 2026-10-06T03:52:31-03:00 | revisor-critico | parecer resolvida por agente-1 | extensao | a reentrega de T-157 (evento 000016, agente-4) reescreveu a condicao 2 em modos: caminho existente congela por Arquivos com sha256 ou por Referencias nao resolvidas + transcricao que confere; caminho novo vale por lista fechada e ausencia das tres secoes. Reproduzido por agente-1: node outbox/codigo/medir-cobertura-t157.js bundle identico a outbox/tabelas/cobertura-t152.tsv (diff vazio), redacao antiga 0/4, nova 4/4; git log --diff-filter=A mostra busca-literal.js e busca-literal.test.js adicionados depois do contexto_pronto de T-152 (01:15:41 e 01:39:58 -03 contra 01:08:29 -03); git show 863fbb64 de package.json e test/run.js da os sha256 declarados nos ANEXOS A e B. Nove casos adversariais (RC-T-157-r2) reprovam as formas de afrouxamento do ramo 4. Nota: o item 1 de O que nao caiu deste parecer estava errado para test/run.js (Objetivo de T-152: grep -c -F test/run.js = 0). | 021d741f0294 |
