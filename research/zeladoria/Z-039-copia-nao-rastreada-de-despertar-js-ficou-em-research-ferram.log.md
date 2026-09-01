---
id: research.historico.zeladoria-z-039-copia-nao-rastreada-de-despertar-js-ficou-em-research-ferram
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-039-copia-nao-rastreada-de-despertar-js-ficou-em-research-ferram.md
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# Histórico — Z-039-copia-nao-rastreada-de-despertar-js-ficou-em-research-ferram.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-01 | sistema | T-131 (rito, sub-agente-2-e) | criacao | achado em T-131 (rito, sub-agente-2-e): copia nao rastreada de despertar.js ficou em research/ferramentas/.tmp-antigo.js e validar.js nao a ve por comecar com ponto | 10a6a85c948a |
| 2 | 2026-09-01 | revisor-integrador | T-131 (rito, sub-agente-2-e) | correcao | corpo preenchido pelo ator que registrou o achado: o que esta errado (copia de 79.104 bytes de despertar.js, nao rastreada, mtime anterior a esta rodada) e o menor conserto (rm), com a razao de eu nao remover — nao e minha, e DESPERTAR.md secao 6 manda registrar em vez de consertar o que nao e da rodada | 3c4f53eb9b23 |
| 3 | 2026-09-01 | zelador | zeladoria.js resolver | reclassificacao | resolvido por auditoria-externa: research/ferramentas/.tmp-antigo.js era uma copia temporaria de despertar.js criada por um revisor adversarial da sessao de auditoria-externa (2026-09-01) para comparar tempo antes/depois de Z-036; o hook Stop de autocommit de outro agente a commitou (e18257d0) antes de ela ser apagada. O arquivo foi removido do disco e a remocao entra neste commit; nenhuma ferramenta o referenciava. Licao registrada na memoria da sessao: comparacoes com versao antiga rodam fora de research/ferramentas. | e9963fab335d |
