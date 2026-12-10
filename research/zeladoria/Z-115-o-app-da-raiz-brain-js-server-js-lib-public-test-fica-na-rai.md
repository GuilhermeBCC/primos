---
id: Z-115
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: brain.js
origem: manual
ator_fechamento: sub-orq1210-d
op: OP-1092
criado_em: 2026-12-08
atualizado_em: 2026-12-10
---

# Z-115 — O app da raiz (brain.js, server.js, lib/, public/, test/) fica na raiz porque cinco ferramentas do fluxo e dois testes o requerem por caminho relativo; mover para app/ exige tarefa de ferramenta, com parecer

## O que esta errado

A raiz mistura o app (`brain.js`, `server.js`, `lib/`, `public/`, `test/`) com a norma e a pesquisa, e nao da para separa-lo sem editar `research/ferramentas/projetar.js:13-17`, `migrar.js:14-17`, `auditar-escala.js:28-29`, `comparar-ledger-retracoes.js:25`, `montar-contexto.js:20`, `research/testes/nucleo.test.js:18-19` e `operacao.test.js:21`, que requerem `../../lib/...` por caminho relativo (`git grep -n -E "require[(].*lib/" -- research/ferramentas research/testes`, 2026-12-08).

## O menor conserto

Nao cabe num ato: promover. Mover `brain.js`, `server.js`, `lib/`, `public/` e `test/` para `app/` troca os `require` de sete arquivos do fluxo, o `start` e o `test` do `package.json`, os literais `test/run.js` e `brain.js` de `research/testes/zeladoria.test.js:203` e `montar-contexto.test.js:216-218`, e `lib/legado.js` como ponto unico da raiz do legado (`AGENTS.md` §4). A tarefa tem de provar que `npm test` e `npm run research:preflight` continuam verdes e que nenhum wikilink de `research/` quebra (`npm run research:validate`). Bundles congelados de tarefa carregam copias dos arquivos com o caminho antigo e nao se reescrevem (§2.4). As raizes `fontes-tNNN/` e `fontes-legadas/` ficavam de fora (o padrao `fontes-td+` e norma de `FLUXO.md` §10 e o que `guardas-superficie.js` e `montar-contexto.js` reconhecem); **essa parte foi superada em 2026-12-10 por `T-328`**, por pedido do dono: as oito raizes foram para `fontes/` (`fontes/fontes-tNNN/`, `fontes/fontes-legadas/`), as ferramentas passaram a reconhecer so o padrao novo e o nome antigo resolve por `lib/legado.js`. O resto do item (mover o app da raiz) segue aberto, e o ponto unico `lib/legado.js` ja conhece `fontes/`.
