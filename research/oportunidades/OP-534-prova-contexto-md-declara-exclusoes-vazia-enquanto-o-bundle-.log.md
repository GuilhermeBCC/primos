---
id: research.historico.oportunidades-op-534-prova-contexto-md-declara-exclusoes-vazia-enquanto-o-bundle-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-534-prova-contexto-md-declara-exclusoes-vazia-enquanto-o-bundle-.md
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# Histórico — OP-534-prova-contexto-md-declara-exclusoes-vazia-enquanto-o-bundle-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-31 | sistema | T-131, parecer RC-T-131 achado 1 | criacao | achado em T-131, parecer RC-T-131 achado 1: prova-contexto.md declara Exclusoes vazia enquanto o bundle omite 4 das 5 ENTRADAS POR CAMINHO da tarefa: em T-131 faltaram projetar.js, projetar-espinha.js, evidencias/brain/ e nucleo.test.js, e nada compara a lista da tarefa com as fontes congeladas | aeb1daf5e1c9 |
| 2 | 2026-09-01 | planejador | oportunidades.js encerrar | reclassificacao | conserto real: montar-contexto.js agora extrai ENTRADAS POR CAMINHO de tarefa.md e compara contra Fontes incorporadas/Exclusoes/Referencias nao resolvidas, publicando secao nova quando algo nomeado ficou fora sem decisao registrada; testado contra o bundle real de T-131 (5 gaps reproduzidos) e com dois testes novos em operacao.test.js | 2e73ae08690f |
| 3 | 2026-09-01 | planejador | OP-534, ajuste de digest em 2026-09-01 | extensao | Decisao preenchida apos o encerrar via CLI (que nao toca essa secao): detalhe do conserto em montar-contexto.js e da validacao contra o bundle real de T-131 | d38a003b4567 |
