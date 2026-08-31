---
id: OP-061
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-034 proposta do executor (agente-1), confirmada por agente-3
papel_alvo: curador
criado_em: 2026-08-15
medido_em:
  - research/labs/mertens-oscilacao-segunda-ordem/lab.md@41b9b35a23cc
  - research/tarefas/T-034/bundle/arquivos/obsidian/labs/mertens_oscilacao_segunda_ordem/README.md@da0e198f1dc6
  - research/tarefas/T-034/bundle/arquivos/research/migracao/MAPEAMENTO-LEGADO.md@4e13b60ae685
  - research/tarefas/T-034/bundle/arquivos/research/migracao/propriedade.md@e29371097107
  - research/tarefas/T-034/outbox/propostas.md@90f688b31545
atualizado_em: 2026-08-30
---

# OP-061 — migracao marcou legado NAO declara objeto em labs cujo legado declara

## Oportunidade

O heuristico da migracao procurou uma SECAO `## Objeto do lab` e nao reconheceu um CAMPO `**Objeto:**` no corpo do README, gravando afirmacao de ausencia sem lastro; se ele produziu o mesmo falso negativo em outras familias de entidade migradas, ha afirmacao de ausencia sem lastro espalhada pelo registro.

## Por que vale

Transcrito da proposta 4 de `research/tarefas/T-034/outbox/propostas.md`. **Conferido e confirmado por agente-3 (revisor-critico) em 2026-08-15**: `research/tarefas/T-034/bundle/arquivos/obsidian/labs/mertens_oscilacao_segunda_ordem/README.md`, linha 5, declara literalmente `**Objeto:** a sequencia total_inf(p) ...`, enquanto o comentario de migracao gravado em `research/labs/mertens-oscilacao-segunda-ordem/lab.md` afirmava que o legado nao declara objeto. Em `lab.md` o dano esta reparado por `T-034`. O que fica a conferir e se o mesmo heuristico produziu falso negativo em `MAPEAMENTO-LEGADO.md` e `propriedade.md`.

**Ressalva do revisor, e ela reduz o alcance da proposta:** o texto do executor usa o numero "13 dos 16 labs alvo trazem linha explicita de `Objetivo:`/`Objeto:`/`Tema:`/`Escopo:`" como se fosse medida de 13 falsos negativos. O proprio bundle que o mediu diz o contrario, em `research/tarefas/T-034/bundle/instrucoes.md:31-34`: "Linha de objetivo em README **nao e** objeto de lab; ela e ponto de partida". Falso negativo **confirmado** ha em **1** caso (`mertens`, campo `Objeto:` literal). Os outros 12 sao candidatos a conferir, nao casos medidos. Quem triar nao deve herdar o 13.

## Custo estimado

Baixo por familia: e uma busca por campo `**Objeto:**` / `**Tema:**` contra o marcador de nao-declarado, uma familia por vez. O que a torna cara e o volume: 461 hashes registrados e 374 entidades certificadas contra o legado, e qualquer conserto em `obsidian/` exige decisao do dono e recertificacao.

## Critério de morte

Rodar a busca por campo (e nao por secao) nas familias migradas e contar. Se o marcador de nao-declarado so aparecer onde o legado de fato nao declara, esta oportunidade morre — o `mertens` foi caso unico e ja esta reparado. Se aparecer em qualquer outra entidade cujo legado declare, o defeito e do heuristico e nao do caso.

## Busca de duplicata

Buscado por `migracao`, `heuristico`, `falso negativo` e `Objeto` na fila `OP-001..OP-057`. `OP-019` conta os 16 sem objeto e nao questiona o marcador; `OP-025` trata do manifesto do montador. Nenhuma registra o falso negativo.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
