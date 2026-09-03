---
id: research.historico.revisoes-rc-t-128-a-guarda-pos-escrita-nunca-dispara-validateresearch-retorna-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-128-a-guarda-pos-escrita-nunca-dispara-validateresearch-retorna-.md
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# Histórico — RC-T-128-a-guarda-pos-escrita-nunca-dispara-validateresearch-retorna-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-31 | revisor-critico | revisao critica avulsa | criacao | parecer RC-T-128 criado para T-128 por agente-3 | ce9eed10643b |
| 2 | 2026-08-31 | revisor-critico | T-128 em_revisao | extensao | parecer de merito escrito por agente-3: cinco achados, dois bloqueantes, com explicacao rival e o que nao caiu | 6ac71173ce3f |
| 3 | 2026-09-03T15:10:11-03:00 | revisor-critico | parecer resolvida por agente-1 | extensao | O achado 1 — o unico que sustentava a severidade bloqueante — caiu, e o conserto e o que o proprio parecer prescreveu. migrar.js:322-326 hoje le o retorno: 'const r = validateResearch(projectRoot); if (!r.ok) throw new Error(r.issues.slice(0,5).join("; "))' dentro do try que ja desfazia a escrita. A regressao existe em nucleo.test.js:462-473 (TST-003 promovido a partir de raiz sem historico companheiro): exige PROMOCAO_INVALIDA e afirma a linha de volta em 'preparada' E 'obsidian'. OP-530, que carregava este achado, esta 'encerrada'. Com isso a explicacao rival do parecer ('o teste so passa porque a guarda esta inerte') deixa de valer: a guarda morde. Os achados que NAO cairam foram reverificados por mim hoje e roteados para a fila, nao silenciados — achado 2 (portao 2 sem cobertura; 'grep -rn DOSSIE_DIVERGE research/testes/' segue vazio e toda entidade da suite e TST-NNN) virou OP-579; achado 3 (bloqueios() indexa por igualdade exata e ignora alvoCobre, em migrar.js:287 e validar.js:530) virou OP-580; achados 4 e 5 (comparacao: null sem 'nao se aplicou', e appendHistory em catch vazio) viraram Z-046. Registro adjacente medido hoje: 'promote --entidade C-073 --seco true' agora devolve comparacao.ok true, contra o DOSSIE_DIVERGE que o autor obteve em 31/ago — o dossie de C-073 foi consertado, e com ele sumiu a unica execucao de producao que exercitava a recusa do portao 2, o que reforca OP-579. Nao reabro T-128: a faixa seguinte a serve ao diretor. | 14b598a65591 |
