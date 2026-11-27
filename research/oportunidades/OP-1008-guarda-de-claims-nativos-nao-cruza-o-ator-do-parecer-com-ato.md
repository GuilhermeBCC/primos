---
id: OP-1008
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-300; integrador-t300
criado_em: 2026-11-25
atualizado_em: 2026-11-27
---

# OP-1008 — Guarda de claims nativos nao cruza o ator do parecer com ator_critico nem o ator do evento com os tres atores (RC-T-300-r2 achado 3)

## Oportunidade

`conferirClaimsNativos` (`research/ferramentas/guardas-superficie.js`) aceita um dossiê nativo cujo `ator_critico` difere do `ator:` do parecer apontado por `parecer_merito`, e cujo `conformidade_evento` tem `ator` igual a `ator_executor` ou a `ator_critico`. Acrescentar as duas conferências (`parecer.ator === ator_critico`; `evento.ator` diferente de `ator_executor` e de `ator_critico`) e dois testes em `research/testes/claims-nativos.test.js` faz a guarda reprovar esses dois dossiês, sem acusar nenhum dos 76 dossiês legados.

Origem: `RC-T-300-r2` achado 3 (menor, `critico-t300`), não instalado na `T-300` por ser código novo (`revisor-integrador.md` §11).

## Por que vale

Hoje a separação dos três atores (condições 3 e 4 de `AGENTS.md` §2.5) é conferida na guarda só como "`ator_executor`, `ator_critico` e `ator_criacao` são distintos entre si", e esses três campos são texto livre do dossiê. Erro de digitação ou troca de ator em `ator_critico` passa, e o ator real do parecer e do evento nunca é lido. O repositório confirma os dois atores sem custo (o parecer e o evento têm `ator` no front matter). Ao não fazer, o §11 do `claim-nativo.md` continua descrevendo "coerência" menos forte do que o arquivo permite; o limite é declarado, não corrigido.

## Custo estimado

Pequeno: cerca de 4 linhas na guarda e dois testes (um por conferência), mais uma rodada de `node --test research/testes/claims-nativos.test.js research/testes/guardas-superficie.test.js` e `npm run research:preflight`. A mudança fica em `guardas-superficie.js`; `validar.js` (nível 3) não é tocado. O que encarece: exige tarefa com parecer de mérito e conformidade, porque muda ferramenta do portão.

## Critério de morte

Morre se, medindo, a guarda corrigida (a) acusar qualquer dossiê legado dos 76 de hoje ou o fixture conforme do teste (controle K3), ou (b) exigir que `ator` do parecer ou do evento coincida com um campo que o fluxo não grava de forma estável (por exemplo, evento de `accept_delivery` cujo `ator` varia por reentrega). Morre também se o dono ou o fluxo decidir não ter dossiê nativo (resposta a `OP-1002`), caso em que a guarda inteira perde objeto.

## Busca de duplicata

Motor: GNU grep 3.0, sem `-i` e `-F` juntos. Comando: `grep -l -E 'ator_critico|conferirClaimsNativos' research/oportunidades/OP-*.md` (excluídos `*.log.md`). Denominador: 998 arquivos `OP-*.md` (`ls research/oportunidades/OP-*.md | grep -v log.md | wc -l`). Achado: `OP-1006` (campos de proveniência do claim nativo fora de `research/schemas/`, lacuna de schema, outro defeito) e esta própria. Nenhuma duplicata. Controle positivo: a mesma varredura reencontra a OP-1008, que contém `ator_critico`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
