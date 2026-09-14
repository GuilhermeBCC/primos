---
id: research.historico.oportunidades-op-713-preflight-avisa-que-op-709-mudou-fora-do-protocolo-e-nenhuma
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-713-preflight-avisa-que-op-709-mudou-fora-do-protocolo-e-nenhuma.md
criado_em: 2026-09-10
atualizado_em: 2026-09-10
---

# Histórico — OP-713-preflight-avisa-que-op-709-mudou-fora-do-protocolo-e-nenhuma.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-10 | sistema | preflight de encerramento de sub-agente-2-q (rito de T-100) em 2026-09-10 | criacao | achado em preflight de encerramento de sub-agente-2-q (rito de T-100) em 2026-09-10: preflight avisa que OP-709 mudou fora do protocolo e nenhuma oportunidade o carrega: o arquivo vivo tem sha256 6791322376a5 e o log tem uma unica entrada, a de criacao de 2026-09-09, com digest_depois 12e535f55eb2; OP-703 lista os outros quatro avisos e nao este | 952d564bb947 |
| 2 | 2026-09-10 | revisor-integrador | sub-agente-2-q, preflight de encerramento do rito de T-100 em 2026-09-10 | extensao | corpo preenchido com a medicao: aviso do preflight, sha256 vivo 6791322376a5 contra digest_depois 12e535f55eb2 da unica entrada do log de OP-709, commit 1845bf4e, custo, criterio de morte e busca de duplicata contra OP-703/OP-644/OP-636/OP-661/OP-678 | 3a35fd4b8574 |
| 3 | 2026-09-14 | arquiteto | oportunidades.js encerrar | reclassificacao | artefato: research/oportunidades/OP-709-a-guarda-pos-escrita-de-migrar-js-promote-reprova-por-reposi.log.md — Absorvida pelo commit 3fd93dad: git diff 1845bf4e 3fd93dad dos dois arquivos de OP-709 mostra somente a entrada 2 acrescentada ao historico, sem mudar o corpo nem reescrever a entrada 1. SHA-256 bruto independente calculado com node:crypto e 6791322376a5, igual ao digest da entrada 2 lida por readEntries. O corpo foi registrado pelo proprio revisor-critico; a falha documental esta resolvida, sem encerrar a questao tecnica de OP-709. | cfbb8272e3b0 |
