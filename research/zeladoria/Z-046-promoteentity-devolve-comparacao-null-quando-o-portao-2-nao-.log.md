---
id: research.historico.zeladoria-z-046-promoteentity-devolve-comparacao-null-quando-o-portao-2-nao-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-046-promoteentity-devolve-comparacao-null-quando-o-portao-2-nao-.md
criado_em: 2026-09-03
atualizado_em: 2026-09-03
---

# Histórico — Z-046-promoteentity-devolve-comparacao-null-quando-o-portao-2-nao-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-03 | sistema | manual | criacao | achado em manual: promoteEntity devolve comparacao: null quando o portao 2 nao se aplica (toda entidade fora de ^C-[0-9]+$: STV-, IPR-, CCL-, MER-, ICG-) e engole falha de appendHistory em catch vazio, sem campo no retorno nem aviso em stderr | a4ae875c47f2 |
| 2 | 2026-09-03 | revisor-critico | agente-1, fechamento de RC-T-128 | extensao | corpo preenchido no ato da criacao: achado reverificado de RC-T-128 transcrito com arquivo, linha, criterio de morte e busca de duplicata | 18f63cc87b98 |
| 3 | 2026-09-03 | zelador | zeladoria.js resolver | reclassificacao | resolvido por agente-2: migrar.js:promoteEntity nao devolve mais silencio: comparacao virou { aplicavel: false, motivo } quando o portao 2 nao se aplica (e { aplicavel: true, ...compare } quando se aplica), e o catch vazio de appendHistory virou catch (erro) que grava historico: { gravado: false, erro } no retorno e escreve [HISTORICO_NAO_GRAVADO] em stderr. Os dois ramos foram exercitados: R-01 seco mostra aplicavel false, C-106 seco mostra aplicavel true, e uma falha simulada de appendHistory devolveu gravado false com propriedade.md restaurado identico. Preflight passou (4852 documentos). | 232832a43e05 |
