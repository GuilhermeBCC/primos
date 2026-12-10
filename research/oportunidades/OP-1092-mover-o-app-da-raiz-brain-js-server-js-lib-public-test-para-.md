---
id: OP-1092
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: zeladoria Z-115 (rodada sub-orq1210-d)
papel_alvo: planejador
criado_em: 2026-12-10
atualizado_em: 2026-12-10
---

# OP-1092 — mover o app da raiz (brain.js, server.js, lib, public, test) para app/ exige tarefa com parecer (Z-115)

## Oportunidade

Mover `brain.js`, `server.js`, `lib/`, `public/` e `test/` para `app/` separa o app da norma e da pesquisa na raiz, se a tarefa provar que `npm test`, `npm run research:preflight` e `npm run research:validate` seguem verdes.

## Por que vale

A raiz mistura app e pesquisa; Z-115 lista sete arquivos do fluxo com `require` relativo a `lib/` (projetar.js, migrar.js, auditar-escala.js, comparar-ledger-retracoes.js, montar-contexto.js, nucleo.test.js, operacao.test.js), mais `package.json`, dois testes com literais e `lib/legado.js`.

## Custo estimado

Medio-alto: troca em muitas ferramentas do fluxo; bundles congelados nao se reescrevem (§2.4). A parte das raizes `fontes-*` foi feita por T-328.

## Critério de morte

Depois do movimento `npm test` ou `npm run research:preflight` reprova, ou algum wikilink de `research/` quebra.

## Busca de duplicata

Zeladoria: nenhuma OP cita Z-115 (grep -l, sem controle positivo).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
