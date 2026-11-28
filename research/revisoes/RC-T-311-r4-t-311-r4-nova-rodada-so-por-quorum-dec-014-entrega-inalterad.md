---
id: RC-T-311-r4
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-311
ator: critico-T311-s1
severidade: menor
estado: aberta
origem: revisao critica da rodada de desbloqueio de T-311 (T-312, DEC-014)
criado_em: 2026-11-28T19:43:57-03:00
atualizado_em: 2026-11-28T19:43:57-03:00
---

# RC-T-311-r4 — T-311 r4: nova rodada so por quorum DEC-014, entrega inalterada

## Contrato e execução

A rodada promete só reabrir o ciclo depois do desbloqueio de quórum por T-312/DEC-014, sem mudar a entrega. Conferido: `git diff --numstat 9bb4b521 -- <outbox, teste novo, revisor-integrador.md, planejador.md, schema, template, evidencia.js>` lista 1 arquivo, `outbox/resultado.md` com `38 0`: só acréscimo, as seções 8 e 9, escritas depois do comando que o executor cita com saída 0. `codigo/*.js`, o teste e os arquivos de norma de T-311 não têm byte alterado. Mudanças posteriores nos quatro arquivos citados (`git diff -U0 9bb4b521 -- <arquivo>`): `oportunidades.js` é 1 linha de comentário (linha 55); `tarefas.js` é 1 linha, o texto de `QUORUM_N3_INSUFICIENTE` (DEC-014); `FLUXO.md` tem hunks nas linhas 24, 351, 436, 477, 491, 535 e 539, nenhum no §7 que T-311 escreveu; `operacao.test.js` são rótulos de ator no teste T-177, casos B e D. `git log --oneline 9bb4b521..HEAD -- oportunidades.js tarefas.js` mostra os autocommits 8c5c1460 e 31a215fd. Quem autorou é leitura do diff, não prova; nenhuma das mudanças toca a lógica de `marcarSemDesfecho` nem linhas de T-311. `npm test`: tests 569, pass 561, fail 0, skipped 8 (o executor não o rodou nesta rodada). `node research/ferramentas/catraca-normativa.js`: PASSOU, 29 âncoras em 4 arquivos.

## Achados

Menor 1: a §8 de resultado.md dá `0` como saída do comando; hoje dá 1 linha, porque a própria §8 e a §9 foram acrescentadas depois (a §8 declara que rodou antes de acrescentar). Só prosa nova, sem remoção. Menor 2: a §9 diz que `npm test` não foi rodado; rodei, resultado acima. Nenhum achado bloqueante ou maior.

## Explicação rival

A alternativa mais barata é a entrega ter mudado em silêncio sob o rótulo de nova rodada. Excluída pelo `git diff --numstat` acima: só 38 linhas acrescentadas em resultado.md, nenhuma removida, e nenhum código ou norma de T-311 alterado.

## O que não caiu

Pergunta 10, exclusões do bundle: li a tabela de Exclusões em `bundle/prova-contexto.md`. As 15 fontes são as apagadas por DEC-013 (`protocolos/*.md`, `PAPEIS.md`, `PROTOCOLO-DE-CONVIVENCIA.md`, `DEC-006/007/009/010`, `montador-contexto.md`), cada linha com o motivo e o commit 348f3182. A conclusão de T-311 (faixa falhou/cancelada de `sem_desfecho`) vive em `oportunidades.js`, no teste e em FLUXO §7, todos no bundle; o conteúdo útil das apagadas já foi fundido por T-311 em FLUXO §7 e DECISOES (devolução B, §11 do resultado). Nada de que a entrega dependia saiu. Os pontos de r2 e r3 seguem de pé. O teste novo de T-311 roda dentro do `npm test` acima.

## Oportunidades

Nenhuma nova.
