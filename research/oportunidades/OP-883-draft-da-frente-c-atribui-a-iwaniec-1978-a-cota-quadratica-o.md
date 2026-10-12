---
id: OP-883
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: T-227
criado_em: 2026-10-09
atualizado_em: 2026-10-12
---

# OP-883 — Draft da Frente C atribui a Iwaniec 1978 a cota quadratica O(n^2) e chama de decrescente uma razao que sua propria tabela mostra nao monotona

## Oportunidade

`artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex` passa a
carregar, por overlay ou nota na superfície que a governança autorizar, que (a) a l.178 atribui a
Iwaniec 1978 uma cota `O(n^2)` que openai/math 021a (l.84-85, [LIDO — excerto]) atribui como
`h(k) ≪ k^2 log^2 k`, e (b) a l.76 chama de "decreasing" uma razão `K_crit/n^2` que a própria tabela
`tab:validation` (l.59-68) mostra subir em n = 8 e n = 11.

## Por que vale

Proposta 1 de `T-227` (`outbox/propostas.md`), aceita por `critico-T227-s1` em `RC-T-227`. Números
reproduzidos pelo crítico: `node research/tarefas/T-227/outbox/codigo/verifica-t227.js`, seção D
(razões 0.5102 → 0.5156 em n = 7 → 8 e 0.4500 → 0.4711 em n = 10 → 11; saída idêntica byte a byte à
`tabelas/verifica-t227.txt` da entrega, conferido por `diff`). O draft é o preprint listado da Frente C;
sem registro, a atribuição errada segue com ele se for retomado. A nota de T-227 cobre só os dois
RESUMO e a célula de C-020.

## Custo estimado

Uma sessão de registro (nota/overlay), sem medição nova.

## Critério de morte

Morre se o corpo de Iwaniec 1978 (Demonstratio Math. 11, 225-231), lido por quem executar, provar
`h(k) ≪ k^2` ou `j(P_k#) ≪ k^2` — então a l.178 do draft está certa e só a parte (b) sobra.

## Busca de duplicata

`grep -l -E "Iwaniec|draft_artigo_fase1" research/oportunidades/OP-*.md` (GNU grep 3.0): OP-305,
OP-306, OP-877 e esta. OP-306 trata de bibitem órfão de C-050 no mesmo draft; OP-305 de ausência de
0,43 nos textuais; OP-877 dos RESUMO e de C-020. Nenhuma trata da l.178 nem da l.76.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
