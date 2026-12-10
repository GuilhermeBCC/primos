---
id: research.historico.oportunidades-op-396-a-rodada-2-de-t-080-recuou-a-5-por-profundidade-de-leitura-e
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-396-a-rodada-2-de-t-080-recuou-a-5-por-profundidade-de-leitura-e.md
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# Histórico — OP-396-a-rodada-2-de-t-080-recuou-a-5-por-profundidade-de-leitura-e.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-25 | sistema | T-080 rodada 2, parecer de merito de agente-3 | criacao | achado em T-080 rodada 2, parecer de merito de agente-3: a rodada 2 de T-080 recuou a §5 por profundidade de leitura e deixou §1 componente 5 ('NAO, em nenhum dos dois') e a grafia da anotacao da §8 ('nao esta em nenhuma das duas fontes primarias') afirmando ausencia de Omega sem marcador, sobre [Erd79] com 2 de 10 paginas lidas — e a §1 cita como lastro exatamente a §5 que agora recusa sustentar isso | c4d5cedc5df8 |
| 2 | 2026-08-25 | revisor-critico | agente-3, parecer RC-T-080-r2 de T-080 em 2026-08-25 | correcao | corpo preenchido pelo autor do achado, como o proprio ato de criacao instrui ('preencha o corpo do documento antes de a fila ser triada'): secoes Oportunidade, Por que vale, Custo estimado, Criterio de morte e Busca de duplicata | b8b57e6b6ee2 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | ebf255979f3e |
| 4 | 2026-09-01 | planejador | OP-396, triagem em 2026-09-01 | reclassificacao | bloqueada: conserto e outbox viva de T-080, so editavel pelo ciclo de lease/montagem/execucao, nao por edicao direta fora do fluxo | c3b762fafe2a |
| 5 | 2026-12-10 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-080/outbox/resultado.md — revisor-integrador-enc-1210-B: leitura do arquivo final (criterio da OP exige leitura, nao grep sobre estado anterior): sed -n 63p -> §1 componente 5 diz 'NAO em [Erd73] [LIDO - texto integral, pp. 53-56]; nao medido em [Erd79] [LIDO - p. 77 e p. 80, 2 de 10 paginas; pp. 71-76, 78 e 79 nao lidas]'; sed -n 515,526p -> grafia da §8 diz 'nao esta em [Erd73], lido integralmente, nem na p. 77 de [Erd79]; o corpo integral de [Erd79] nao foi lido'. Comando: awk '/^## 13\./{exit}{print}' resultado.md \| grep -c -E 'NAO, em nenhum dos dois\|nao esta em nenhum dos dois\|nao esta em nenhuma das duas' (com acentos) -> 0 (as formas sem marcador sumiram); a ausencia sobre [Erd73] continua afirmada como medida (2o braco do criterio nao disparou). T-080 concluida pela rodada 4 (evento 000034, conformidade agente-5; executor agente-6, merito agente-7). Artefato produzido por agente-6; encerrador distinto. | 0d517dd10eee |
