---
id: research.historico.zeladoria-z-040-retrospectiva-js-publica-como-concluidas-a-mediana-de-todas-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-040-retrospectiva-js-publica-como-concluidas-a-mediana-de-todas-.md
criado_em: 2026-09-02
atualizado_em: 2026-09-02
---

# Histórico — Z-040-retrospectiva-js-publica-como-concluidas-a-mediana-de-todas-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-02 | sistema | manual | criacao | achado em manual: retrospectiva.js publica como concluidas a mediana de TODAS as terminais e mistura classes, e foi essa linha que produziu a manchete errada da auditoria de 2026-09-01 | 8309be96f5b8 |
| 2 | 2026-09-02 | auditoria-externa | revisao adversarial da avaliacao de fluxo, 2026-09-01 | extensao | corpo preenchido no mesmo turno da criacao: as duas afirmacoes falsas da linha publicada (conjunto e mistura de classes), com os numeros medidos em 2026-09-01, o custo ja pago pela auditoria, e o menor conserto com verificacao | e02d78bf8f71 |
| 3 | 2026-09-02 | zelador | zeladoria.js resolver | reclassificacao | resolvido por auditoria-externa: medirVazao passou a publicar 'terminais' com por_desfecho, um bloco 'concluidas' contando so concluida, e mediana por classe; a linha da retrospectiva deixou de chamar o conjunto misto de concluidas e passou a publicar as tres. Conferido na fila real: 107 terminais (concluida 72, cancelada 27, falhou 8), mediana geral 34h contra 39,4h so das concluidas, e por classe plataforma 9,2h, pesquisa 92,1h, migracao 29,9h. Teste Z-040 em operacao.test.js com fixture de cinco desfechos e duas classes; a assercao antiga sobre v.concluidas.total foi migrada para v.terminais. npm test 272/272 (274 testes, 2 pulados, 0 falhas), validar.js PASSOU (4779). | f21654475512 |
