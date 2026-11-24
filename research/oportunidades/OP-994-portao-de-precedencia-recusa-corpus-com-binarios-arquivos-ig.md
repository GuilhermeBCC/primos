---
id: OP-994
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: T-291
papel_alvo: zelador
criado_em: 2026-11-24
atualizado_em: 2026-11-24
---

# OP-994 — Portao de Precedencia recusa corpus com binarios (ARQUIVOS_IGNORADOS) e casa so por token inteiro: 1.10489 nao casa 1.1048986 (proposta 3 de T-291)

## Oportunidade

Segundo `RES-T-291` §3 [relato: proposta 3 do executor e saídas guardadas em `outbox/tabelas/`, não reexecutadas pelo crítico], `node research/ferramentas/portao-precedencia.js buscar --em research --em fontes-legadas` falha com `[PORTAO_PRECEDENCIA:ARQUIVOS_IGNORADOS]` por 93 arquivos não-UTF-8 (26 pdf, 50 png, 2 exe, 10 pyc, 4 olean, 1 txt), o que obriga quem quer varrer o repositório a escrever um driver, e o casamento por token inteiro devolve 0 para `1.10489` contra 646 de `1.1048986`, e 0 para `partial factorization` contra 39 de `partial factorizations`. A oportunidade é fazer o Portão aceitar uma lista explícita de exclusões e avisar do prefixo numérico, de modo que o zero local não cubra menos do que parece.

## Por que vale

O Portão existe para achar precedente, e zero silencioso por casamento de token é falso negativo no ponto em que a norma (§2.10) pede o controle positivo da mesma grafia. Sem exclusão explícita, cada executor reinventa o driver (o de `T-291` tem sha256 `f0194a08…e4e838`, fora do repositório).

## Custo estimado

Pequeno a médio: uma flag de exclusão e um aviso de prefixo numérico; o custo caro é o que `T-214` já mostrou, pois mudar a normalização altera a consulta efetiva publicada e as provas gravadas.

## Critério de morte

Abandona se, reexecutada a CLI sobre `research` e `fontes-legadas` no commit atual, ela concluir sem `ARQUIVOS_IGNORADOS` e `1.10489` casar `1.1048986` (o defeito já teria sido corrigido ou o comportamento é o previsto em `OP-804`/`T-214` e a proposta cai em recusa de projeto).

## Busca de duplicata

`grep -rlE "ARQUIVOS_IGNORADOS|token inteiro" research/oportunidades` (GNU grep, sem `-i` e `-F`): zero arquivos. Vizinhas: `OP-804` (o Portão casava por `includes`) e `OP-824` (a fronteira de token perde hits em LaTeX colado, encerrada), que tratam de outra face da mesma normalização. Controle positivo: `grep -rlE "portao-precedencia" research/oportunidades` devolveu `OP-804` e `OP-824`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
