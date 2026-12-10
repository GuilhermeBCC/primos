---
id: research.historico.zeladoria-z-115-o-app-da-raiz-brain-js-server-js-lib-public-test-fica-na-rai
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-115-o-app-da-raiz-brain-js-server-js-lib-public-test-fica-na-rai.md
criado_em: 2026-12-08
atualizado_em: 2026-12-08
---

# Histórico — Z-115-o-app-da-raiz-brain-js-server-js-lib-public-test-fica-na-rai.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-08 | sistema | manual | criacao | achado em manual: O app da raiz (brain.js, server.js, lib/, public/, test/) fica na raiz porque cinco ferramentas do fluxo e dois testes o requerem por caminho relativo; mover para app/ exige tarefa de ferramenta, com parecer | 395866a3abc7 |
| 2 | 2026-12-08 | arquiteto | pedido do dono em chat, 2026-12-08 | extensao | corpo preenchido com o que esta errado (sete arquivos do fluxo requerem lib/ por caminho relativo) e o menor conserto, que nao cabe num ato e por isso promove para tarefa de ferramenta | 5c000578c606 |
| 3 | 2026-12-08 | arquiteto | pedido do dono em chat, 2026-12-08 | correcao | o comando citado no corpo perdeu a barra invertida ao ser gravado pelo shell e virou regex invalida (parentese sem par); trocado por require[(] que funciona e foi rodado | d612f13c3728 |
| 4 | 2026-12-10 | revisor-integrador | T-328, ator sub-arq-h | correcao | T-328 moveu as raizes fontes-tNNN/ e fontes-legadas/ para fontes/ por pedido do dono; o trecho do menor conserto que dizia que as raizes fontes-tNNN/ ficam de fora e nao se movem deixou de ser verdadeiro e foi corrigido com nota da superacao; o resto do item (mover o app) segue aberto | 17dc55ab52c6 |
| 5 | 2026-12-10 | zelador | zeladoria.js promover | reclassificacao | promovido por sub-orq1210-d: nao cabe num ato: troca require em sete arquivos do fluxo e package.json, exige tarefa com parecer | 0c2dbb94098e |
