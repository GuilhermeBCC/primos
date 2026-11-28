---
id: RC-T-311-r3
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-311-r3
ator: critico-T311-s1
severidade: menor
estado: aberta
origem: revisao critica da segunda reentrega de T-311
criado_em: 2026-11-28T18:03:55-03:00
atualizado_em: 2026-11-28T18:03:55-03:00
---

# RC-T-311-r3 — T-311 reentrega r3 corrige a contagem de DEC-013 para 25 e nada mais de T-311 mudou

## Contrato e execução

A reentrega promete só corrigir a contagem de remoções na nota de DEC-013, achado menor 3 de RC-T-311-r2. Conferido: `git diff --name-status 348f3182 HEAD -- research/governanca/ | grep '^D' | grep -v '\.log\.md' | wc -l` dá 25, e a nota agora diz 25 e que os dois arquivos já estão contados. `git diff 4b647eb5^ HEAD -- research/governanca/DECISOES.md` mostra duas mudanças: a linha da contagem (de T-311) e a frase sobre `linhagemDe` (entrada 5 de `DECISOES.log.md`, do arquiteto, fora de T-311, que acompanha `catraca-normativa.js`). A entrada 6 do log nomeia o comando e o motivo. `node research/ferramentas/catraca-normativa.js`: PASSOU, 28 âncoras em 4 arquivos.

## Achados

Nenhum achado novo. A mudança de T-311 desde o r2 é só esse trecho de `DECISOES.md` e o histórico dele.

## Explicação rival

Não se aplica: a correção é uma contagem reproduzível por um comando.

## O que não caiu

Os pontos do r2 seguem de pé (regra por caso, teste que reprova a versão antiga em 4 de 6, norma só nos três lugares). Não reexecutei o teste nem `npm test` nesta rodada porque nada de código mudou em T-311 (`git diff --stat` do intervalo mostra só `catraca-normativa.js` do arquiteto, `DECISOES.md` e seu log). Os menores 4 e 5 do r2 (reconferência só de estado, link morto em `FUNCIONAMENTO.md`) permanecem como registrados.

## Oportunidades

Nenhuma nova.
