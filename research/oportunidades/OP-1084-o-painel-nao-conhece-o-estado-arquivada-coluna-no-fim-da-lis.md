---
id: OP-1084
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-327 (PROP-T-327 proposta 2, confirmada por sub-orq1209-b); research/ferramentas/painel/quadro.js
papel_alvo: planejador
criado_em: 2026-12-10
atualizado_em: 2026-12-10
---

# OP-1084 — o painel nao conhece o estado arquivada: coluna no fim da lista e faixa neutro, e dois testes fixam a ordem sem ele

## Oportunidade

O painel nao conhece o estado `arquivada` (instalado por T-327, DEC-016): `research/ferramentas/painel/quadro.js` tem `ORDEM_OPORTUNIDADE` de seis estados, e `colunas()` poe estado desconhecido no fim, entao `arquivada` aparece depois de `encerrada`; `publico/formato.js` tem `FAIXA` sem `arquivada`, e `faixaDe()` devolve `neutro`; `painel.css` lista os estados da faixa lateral em prosa. Dois testes fixam a ordem sem ele: `operacao.test.js` (`deepEqual` de `ORDEM_OPORTUNIDADE`) e `painel.test.js`.

## Por que vale

Hoje ha 10 OPs `arquivada` (`oportunidades.js listar --estado arquivada`), entao o efeito deixou de ser latente: elas aparecem no fim da lista, na faixa `neutro`, que o comentario de `painel.css` reserva para "sem estado conhecido". Relato de PROP-T-327 (executor), nao reproduzido por mim.

## Custo estimado

Posicionar `arquivada` (proposta do executor: logo depois de `recusada`, faixa `lateral`) em `quadro.js`, `formato.js`, `painel.css` e atualizar os dois testes. Cabe num ciclo; e ferramenta (nivel 1), tarefa com 3 rotulos.

## Critério de morte

Morre se, no painel com as 10 `arquivada`, elas ja aparecerem na posicao e na faixa que a norma define (conferir por `node --test research/testes/painel.test.js` e leitura de `ORDEM_OPORTUNIDADE`), ou se o dono declarar que o painel nao precisa distinguir `arquivada`.

## Busca de duplicata

OP-735 trata de um teste do `painel.test.js` e nao do estado novo. Nenhuma OP aberta cobre `arquivada` no painel (busca nos titulos de `oportunidades.js listar`).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
