---
id: OP-966
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: RC-T-281 achado 1; T-281 propostas.md #1
criado_em: 2026-10-31
atualizado_em: 2026-12-09
---

# OP-966 — Teste do indice de pareceres nao prende a janela racy: variante sem janela devolve parecer velho em 131 de 2000 reescritas

## Oportunidade

Um teste em `research/testes/` que falhe contra o indice de `varrerPareceres` sem a janela racy (`RACY_MS` fora de efeito), escrevendo, consultando e reescrevendo imediatamente conteudo de mesmo tamanho, em laco.

## Por que vale

Em RC-T-281 a variante sem janela passou 6 de 6 no teste vigente e devolveu parecer velho em 131 de 2000 reescritas imediatas no NTFS (`scratchpad/tick2.js`; 174 colisoes de assinatura mtime+ctime com a janela ligada, 0 respostas velhas). Sem o teste, remover a janela por parecer redundante reintroduz leitura de parecer bloqueante desatualizado.

## Custo estimado

Pequeno: um teste de ~300 iteracoes, sem injecao de relogio (a premissa de que a colisao nao se forca estava errada).

## Critério de morte

Falha se o teste novo passar contra a variante sem janela racy em 5 execucoes seguidas, ou reprovar o modulo vivo em qualquer execucao.

## Busca de duplicata

T-281 `outbox/propostas.md` item 1 (mesmo defeito, com outro conserto proposto); nao busquei outras OPs com comando.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
