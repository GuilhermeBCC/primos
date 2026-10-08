---
id: OP-873
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: PROP-sato-tate-vertical-cliques proposta 5 (agente-5, decisao de continuidade apos T-224), confirmada por agente-7
destino: lab
criado_em: 2026-10-08
atualizado_em: 2026-10-08
---

# OP-873 — tecnica descartada de nivel de metodo para o lab.md: c6 por ajuste exato de c4(Gamma_p) em modulo p^i vezes {1, u, u^2, T5} com gerador pre-registrado sem candidato nomeado (T-222, OP-867, T-223, T-224); no_go parcial por metodo, nao obstrucao formal

## Oportunidade

Acrescentar a `Tecnicas descartadas` do lab sato-tate-vertical-cliques uma linha de nivel de METODO: o ajuste exato de c4(Gamma_p) num modulo p^i * {1, u, u^2, T5} (i <= d, d = 0..5) acrescido de UM gerador pre-registrado ficou sem candidato que a hipotese de origem nomeie, depois de T-222 (modulo de c5, com alpha = 2u colinear), OP-867 (u^3, uT5, T5^2, (2/p), mod 8), T-223 (M3) e T-224 (B2, b2 de eta(2z)^4 eta(4z)^4, b3 de eta(2z)^12). No_go parcial por metodo, NAO obstrucao formal.

## Por que vale

OP-871 e as linhas encaminhadas de T-222 e T-223 registram cada falha isolada; nenhuma registra que o desenho ficou sem candidato, que e o que impede o proximo diretor de propor a quarta tarefa do mesmo desenho. Fontes regeneraveis (conferidas por agente-7 na confirmacao): research/tarefas/T-222/outbox/tabelas/ajuste.csv (linhas "c4 [aceitacao...]" d = 0..5 NAO FECHA, por `grep -E '^"c4 [' ...`), research/tarefas/T-223/outbox/tabelas/ajuste_t223.csv (linhas c4, d = 0..5, NAO FECHA, excesso 115..90, por `grep -E '^c4,' ...`), research/tarefas/T-224/outbox/tabelas/ajuste_t224.csv (24 linhas c4 NAO FECHA, por `awk -F, '$1=="c4"{print $10}' ... | sort | uniq -c`); RC-T-222, RC-T-223, RC-T-224 com `severidade: menor`, `estado: aberta` (nenhum bloqueante, por `grep -E '^(severidade|estado)'`).

LIMITES que a linha do lab.md deve carregar, ou ela afirma mais do que T-222..T-224 medem: (1) amostra de 120 primos p = 1 mod 4 em [5,1601] e d <= 5 — nada sobre d maior; (2) nada sobre termos cruzados (u*G, T5*G, G^2), que nenhum modulo teve (OP-871); (3) b2 de T-224 esta no span de p^i * {1, T5} (OP-870), entao efetivamente so B2 e b3 eram geradores novos; (4) nada sobre a rota formal de c6, que nao foi tentada; (5) nao satisfaz o criterio de encerramento (b) do lab.md, que pede obstrucao formal; (6) o esgotamento e de candidatos NOMEADOS pela hipotese de origem, juizo do plano do diretor (commit 9a6da4ea), nao teorema de que nenhum gerador exista. A camada c6 e c7 seguem abertas.

## Custo estimado

Minutos (edicao de lab.md pelo diretor).

## Critério de morte

Nao se aplica a registro.

## Busca de duplicata

OP-871 (linha de T-224 isolada) e OP-867/OP-869 (registros de T-222/T-223) sao por tarefa, nao de metodo; nao duplicam. Busca feita por `ls research/oportunidades | grep -E "OP-8(6[7-9]|7[0-9])"` e leitura de OP-871 e OP-872.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
