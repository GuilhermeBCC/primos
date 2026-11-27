---
id: OP-1017
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: T-304
criado_em: 2026-11-27
atualizado_em: 2026-11-27
---

# OP-1017 — Wikilink normativo para claim-nativo.md derruba a montagem de bundle: o molde do paragrafo 9 tem C-<N> dentro de Wikilink (CONTEXT_UNRESOLVED, reproduzido em RC-T-304)

## Oportunidade

Qualquer fonte normativa de bundle (schema, papel) que cite `claim-nativo.md` por Wikilink faz `montar-contexto.js` seguir o link e reprovar com `CONTEXT_UNRESOLVED`, porque o molde do §9 do protocolo contém `[[research/evidencias/brain/C-<N>/evidencia.md#...]]` com placeholder. Reproduzido em RC-T-304: `node --test research/testes/montar-contexto.test.js` na cópia com o Wikilink → `ℹ pass 9 / ℹ fail 1`, `referencia: 'research/evidencias/brain/C-<N>/evidencia.md', motivo: 'Wikilink sem arquivo'`.

## Por que vale

Hoje nenhum documento de `research/schemas` ou `research/governanca` cita o protocolo por Wikilink (T-304 evitou escrevendo sem Wikilink); a próxima norma que o fizer derruba a montagem de todo bundle.

## Custo estimado

Escapar o molde (bloco de código) no protocolo, ou fazer o resolvedor ignorar `<...>`; este segundo toca `montar-contexto.js` e passa por tarefa e parecer.

## Critério de morte

Morre se, com o molde escapado, `node --test research/testes/montar-contexto.test.js research/testes/operacao.test.js` continuar com `CONTEXT_UNRESOLVED` ao citar o protocolo por Wikilink.

## Busca de duplicata

Origem: `outbox/propostas.md` de T-304 (proposta 3) e RC-T-304 achado 6. Duplicata não buscada por comando além da fila aberta; o planejador confere.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
