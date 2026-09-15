---
id: research.historico.oportunidades-op-603-benchmark-busca-contexto-js-chama-spawnsync-rg-e-nao-ha-bina
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-603-benchmark-busca-contexto-js-chama-spawnsync-rg-e-nao-ha-bina.md
criado_em: 2026-09-04
atualizado_em: 2026-09-04
---

# Histórico — OP-603-benchmark-busca-contexto-js-chama-spawnsync-rg-e-nao-ha-bina.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-04 | sistema | T-150 (parecer de merito, agente-1) — proposta 3 do executor, confirmada | criacao | achado em T-150 (parecer de merito, agente-1) — proposta 3 do executor, confirmada: benchmark-busca-contexto.js chama spawnSync("rg") e nao ha binario rg nesta maquina: executar() lanca com status null (ENOENT) | 3e9a0db55062 |
| 2 | 2026-09-04 | revisor-critico | T-150 (degrau de merito, agente-1) | extensao | corpo preenchido pelo revisor que confirmou a proposta do executor: a criacao grava so o esqueleto, e Oportunidade, Por que vale, Custo, Criterio de morte e Busca de duplicata foram escritas com a medicao reconferida por caminho proprio em RC-T-150 (o executor nao pode criar oportunidade, e quem confirma responde pelo corpo) | c9d3995405d0 |
| 3 | 2026-09-14 | arquiteto | OP-603 | extensao | Revalidacao do criterio de morte 1: spawnSync de rg --version retornou status 0 e ripgrep 15.2.0; Get-Command identificou executavel real. Registra mudanca de ambiente sem alegar reexecucao dos benchmarks ou portabilidade geral. | 6129125186e7 |
| 4 | 2026-09-14 | arquiteto | oportunidades.js encerrar | reclassificacao | artefato: research/oportunidades/OP-603-benchmark-busca-contexto-js-chama-spawnsync-rg-e-nao-ha-bina.md — Criterio de morte 1 satisfeito: sonda Node spawnSync rg --version retornou 0, sem ENOENT, com ripgrep 15.2.0; executavel real identificado por Get-Command. Evidencia e comandos preservados na revalidacao local. Nao implica reexecucao dos benchmarks nem conserto generico de ambientes sem rg. | ed60f4154b2a |
