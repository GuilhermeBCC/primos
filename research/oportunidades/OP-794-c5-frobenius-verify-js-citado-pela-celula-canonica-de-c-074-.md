---
id: OP-794
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aberta
origem: T-207, proposta 1 do executor (manifesto-montagem.md, bloco PREMISSA), confirmada por agente-1 como revisor-critico em 2026-09-25
papel_alvo: diretor
criado_em: 2026-09-25
atualizado_em: 2026-09-25
---

# OP-794 — c5_frobenius_verify.js, citado pela celula canonica de C-074 no REGISTRY, nao esta em fontes-legadas/ e as copias congeladas em bundles de tarefas concluidas (T-075, T-095) nao passam pelo portao de propriedade

## Oportunidade

O arquivo `c5_frobenius_verify.js`, que a celula `Evidencia` de `C-074` em `fontes-legadas/brain/REGISTRY.md` cita, nao e origem declarada em `fontes-legadas/` e nao pode ser congelado em bundle novo: `find fontes-legadas -name "c5_frobenius*" | wc -l` devolveu `0` (agente-1, 2026-09-25 12:45 UTC). Existem duas copias congeladas em bundles de tarefas (`research/tarefas/T-075/bundle/arquivos/legacy/labs_archive/ramsey_paley_clique/src/c5_frobenius_verify.js` e a mesma em `T-095`), ambas com `sha256sum` = `511ce91881b6560006fdb6a87f18d391cbc1f7f0de2b9f9354063fc876b5652a`, igual a `git show 329f324e^:legacy/labs_archive/ramsey_paley_clique/src/c5_frobenius_verify.js | sha256sum`; segundo `manifesto-montagem.md` de `T-207` (bloco PREMISSA, lido, nao reexecutado), o `build` recusou a copia de `T-075`.

## Por que vale

Sem artefato congelavel, a perna (1) do dossie de `C-074` fica sem objeto conferivel dentro do fluxo, e qualquer leitura do cabecalho vira citacao de segunda mao (hoje, `OP-675`). Pesa em `T-132` (promocao de `C-074`, bloqueada). Dado adicional medido pelo revisor: `grep -n "c4|c₄|Jacobi|Evans|147"` na copia de `T-075` (90 linhas, `wc -l`) devolveu zero linhas, e `head -5` do blob git mostra o cabecalho `c₅: VERIFY T₅ = ...`.

## Custo estimado

Baixo: uma declaracao de origem pelo rito do manifesto, ou uma regra no portao que aceite copia de bundle concluido com digest igual a blob git datado. O caro e decidir qual das duas.

## Critério de morte

Falha se, depois do conserto, um `build` de bundle que declare o script ainda deixar `unresolvedReferences` para ele, ou se o arquivo resolvido tiver `sha256` diferente de `511ce918...5652a`.

## Busca de duplicata

`grep -il c5_frobenius_verify research/oportunidades/*.md` (sem `.log.md`) devolveu `OP-240`, `OP-674`, `OP-675`, `OP-769`. `OP-240`/`OP-675` registram o ponteiro c4 x c5 (outro objeto); `OP-769` e a origem de `T-207` (a ressalva); `OP-674` (recusada) trata do vocabulario do censo. Nenhuma registra a impossibilidade de congelar o arquivo.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
