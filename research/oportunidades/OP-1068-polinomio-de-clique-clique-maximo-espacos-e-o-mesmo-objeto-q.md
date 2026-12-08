---
id: OP-1068
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: chat-sintese-cruzamentos-2026-12-07
criado_em: 2026-12-07
atualizado_em: 2026-12-07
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

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
