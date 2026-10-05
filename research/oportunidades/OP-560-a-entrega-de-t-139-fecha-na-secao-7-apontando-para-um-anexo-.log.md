---
id: research.historico.oportunidades-op-560-a-entrega-de-t-139-fecha-na-secao-7-apontando-para-um-anexo-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-560-a-entrega-de-t-139-fecha-na-secao-7-apontando-para-um-anexo-.md
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# Histórico — OP-560-a-entrega-de-t-139-fecha-na-secao-7-apontando-para-um-anexo-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-01 | sistema | T-139 | criacao | achado em T-139: a entrega de T-139 fecha na secao 7 apontando para um anexo (classificar.js, transcrito abaixo) que nao existe: a outbox tem so resultado.md e propostas.md, e sem a lista dos 80 IDs por celula o 60/20 que sustenta a recomendacao nao e conferivel — reproduzir a coluna do dado com regra propria deu 7 artefatos existentes contra os 9 da entrega, e nao ha como saber se a diferenca e de regra ou de classificacao | e50d44306e06 |
| 2 | 2026-09-01 | revisor-critico | T-139, bloqueio de merito (agente-2, 2026-09-01) | correcao | corpo preenchido na criacao: medicao do anexo ausente na outbox de T-139, divergencia 9x7 do parecer RC-T-139, custo do CSV de 80 linhas, criterio de morte em tres ramos e busca de duplicata contra OP-547 e Z-025 | b6b31623986d |
| 3 | 2026-09-01 | planejador | OP-560, triagem em 2026-09-01 | reclassificacao | triagem: anexo confirmado ausente, mas conserto exige reclassificar 80 claims dentro do fluxo proprio de T-139 | 23c8ca30130c |
| 4 | 2026-10-05 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-139/outbox/tabelas/classificacao-80.csv — agente-2: head -1 classificacao-80.csv \| cut -d, -f1-3 -> id,forma,dado; awk NR>1 \| wc -l -> 80 linhas; IDs distintos (sort -u \| wc -l) -> 80; reproducao em scratchpad node outbox/codigo/dado.js . rc=0 e cmp contra o CSV da outbox identico; o anexo com os 80 IDs por celula que OP-560 pedia existe e e regeneravel, e a divergencia 9x7 ficou arbitravel (RC-T-139-r2 decompos os 36 existe por caminho). Artefato produzido por agente-4 (evento 000015 de T-139); T-139 concluida no evento 000018 por agente-2. | 0fe09ac2794e |
