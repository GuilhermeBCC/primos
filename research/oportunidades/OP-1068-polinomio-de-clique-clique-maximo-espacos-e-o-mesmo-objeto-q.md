---
id: OP-1068
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: recusada
origem: chat-sintese-cruzamentos-2026-12-07
criado_em: 2026-12-07
atualizado_em: 2026-12-08
---

# OP-1068 — Polinomio de clique (clique-maximo-espacos) e o mesmo objeto que o invariante de isomorfismo (ramsey-isomorfismo-5v)?

## Oportunidade

O polinômio de clique/independência que o lab `clique-maximo-espacos` manipula por aresta
(linha aresta-Pascal) e o invariante polinomial usado para distinguir grafos em
`ramsey-isomorfismo-5v` são o **mesmo** polinômio; logo o limite de poder discriminante de um
é limite do outro.

## Por que vale

Unifica dois labs que hoje mexem no mesmo objeto sem se falar. O contraexemplo I8 — dois
grafos com o mesmo polinômio enraizado mas não-isomorfos num 4-regular [relato: origem:
memória i8-nao-e-completo.md] — passa a ser um teto conhecido para o que o lab de clique pode
esperar herdar como certificado de isomorfismo. Sem cruzar, cada lab redescobre o mesmo
invariante e o mesmo teto por conta própria.

## Custo estimado

Baixo. É leitura cruzada mais reuso da enumeração que os dois labs já têm; só fica caro se
exigir recomputar espectros/polinômios em n grande.

## Critério de morte

Se as definições dos dois objetos divergirem já em n pequeno (não forem o mesmo polinômio), a
ponte morre e cada lab segue com o seu invariante.

## Busca de duplicata

Varredura desta sessão: `grep -liE "polinomio de (clique|independencia)|independence
polynomial|clique polynomial"` em `research/evidencias/brain/C-*/evidencia.md` devolveu
**vazio**; `grep -liE "polinom"` nos mesmos arquivos devolveu só C-074, C-076, C-112; e
`grep -riE "grafo.*polinom|polinom.*grafo" research/labs/` devolveu 25 linhas, concentradas em
`clique-maximo-espacos`. Nenhum claim do brain une hoje o lab de clique ao de isomorfismo.

## Decisão

**Recusada pelo planejador em 2026-12-08 por `planejador-rev-1208-L6`.** O criterio de morte da propria OP ("as definicoes dos dois objetos divergem, nao sao o mesmo polinomio") esta satisfeito, e a premissa ("dois labs que mexem no mesmo objeto sem se falar") nao se sustenta. Leitura: o invariante de `ramsey-isomorfismo-5v` e o descritor local de aresta `Local(e) = (c, d_1, d_2, n_11, n_00)` mais FWL (`research/labs/ramsey-isomorfismo-5v/lab.md`, secao Objeto), nao um polinomio de clique; `grep -n -i -o -E "polin[oô]mi[oa][a-z ]{0,20}" research/labs/ramsey-isomorfismo-5v/lab.md` (GNU grep 3.0) so acha "polinomial" no sentido de tempo (linhas 53, 59, 63). O polinomio de cliques como invariante de isomorfismo (escada I7/I8/I9, contraexemplo de I8 em n = 12) ja mora no proprio lab de clique: `research/labs/clique-maximo-espacos/polinomio-de-cliques-consolidado-2026-11-09.md` secao 5 (`## 5. Isomorfismo: a escada de polinomios`), com `experimentos/polinomio-isomorfismo.js` e `i8-*.c`. O cruzamento entre os dois labs ja esta feito e delimitado: `research/labs/clique-maximo-espacos/lab.md` linhas 32 e 68 nomeiam `LAB-RAMSEY-ISOMORFISMO-5V` ("nao e o invariante de isomorfismo por descritor local"), e `relatorio-2026-10-29.md` linha 320 o cita. Sem delta nomeado (`AGENTS.md` 2.13): seria instrumento. Reabra, se quiser, com a pergunta certa: o descritor `Local(e)` e a linha A/B de aresta do lab de clique carregam a mesma informacao? Isso e outra OP, com definicao dos dois lados.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
