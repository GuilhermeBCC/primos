---
id: research.historico.evidencias-compute-ap-v3-cpp-meta
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/evidencias/compute-ap-v3.cpp.meta.md
criado_em: 2026-10-13
atualizado_em: 2026-10-13
---

# Histórico — compute-ap-v3.cpp.meta.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-10-13 | revisor-integrador | T-246 | criacao | integracao de T-246: sidecar do compute_ap_fast_v3; bytes de codigo identicos aos da outbox (sha256 conferido antes e depois da copia); dominio de validade declarado aqui porque o resultado.md so o limita a 13<=p<=10^5 e nao nomeia o limite de overflow nem o laco sem cota | a64b6c58a492 |
| 2 | 2026-10-14 | revisor-integrador | T-260 | extensao | integracao de T-260: nota datada de que v3 igualou a forca bruta em 2100 primos 1 mod 3 ate 1e9 (RC-T-260 menor), com limites D=7, p<=1e9, sinal do oraculo, g de v3_raiz_w nao medido, Dx nao testado; codigo inalterado (sha256 conferido) | 6310a1204d41 |
