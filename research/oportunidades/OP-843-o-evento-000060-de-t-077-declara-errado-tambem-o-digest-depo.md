---
id: OP-843
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-077
papel_alvo: revisor-integrador
criado_em: 2026-10-05
atualizado_em: 2026-12-09
---

# OP-843 — o evento 000060 de T-077 declara errado tambem o digest 'depois' de propostas.md (d22f80c0, contra 2a2e8f0d medido em 6c6e575e), e OP-734 atribui essa divergencia so a reescrita posterior por propor.js confirmar

## Oportunidade

O evento `research/tarefas/T-077/eventos/000060-tarefa-transicao.md` (linha 18, `grep -n d22f80c0`) declara `d22f80c0f95e53d44b4592a0ff7c8c53804c243bbb1874d77c6bbc9ca1df3a4c` como `sha256` do `outbox/propostas.md` depois da 9a passagem, mas `git show 6c6e575e:research/tarefas/T-077/outbox/propostas.md | sha256sum` devolve `2a2e8f0d21686f58a0f6c8a804232c2c480bf1bfd38c7f4a77eba7674f815e5a` (rodado por sub-agente-3-z em 2026-10-05). O digest 'antes' declarado (`e71765e6...`) confere com `git show 9c8c86e6:research/tarefas/T-077/outbox/propostas.md | sha256sum`, rodado na mesma rodada. Logo a divergencia ja existia ANTES de `propor.js confirmar` reescrever o arquivo, e a frase de `OP-734` (linhas 75-78) que a explica so pela familia de `OP-640` cobre metade do caminho.

Origem: proposta 9 de `research/tarefas/T-077/outbox/propostas.md` (remontagem de 2026-10-05), encaminhada por sub-agente-3-z. [relato: proposta 9] as variantes CRLF (`1cc9aa53...`) e sem `
` final (`79fe4cb9...`) nao reproduzem `d22f80c0`; nao remedidas nesta rodada.

## Por que vale

Corrige premissa de `OP-734`: os dois digests 'depois' do evento estao errados, o que reforca o mecanismo que ela mede (nenhuma ferramenta confere digest declarado em `motivo` contra o arquivo). Sem o registro, quem ler `OP-734` atribui a divergencia de `propostas.md` a reescrita legitima e subestima a frequencia do defeito.

## Custo estimado

[juizo] minutos: um `sha256sum` por commit. O conserto de mecanismo e o mesmo que `OP-734` ja estima.

## Critério de morte

Morre se `git show 6c6e575e:research/tarefas/T-077/outbox/propostas.md | sha256sum` devolver `d22f80c0...`, ou se alguma variante legitima e declarada desse conteudo tiver esse digest, ou se algum commit entre `6c6e575e` e `75cc35be` tiver `propostas.md` com `d22f80c0...`.

## Busca de duplicata

`grep -l d22f80c0 research/oportunidades/*.md` devolveu so `OP-734`, que cita o digest como ponto de partida da reescrita por `confirmar`, nao como valor ja errado no ato. Nao e duplicata: e correcao de premissa de `OP-734`; o `revisor-integrador` pode preferir anexar a ela e encerrar esta.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
