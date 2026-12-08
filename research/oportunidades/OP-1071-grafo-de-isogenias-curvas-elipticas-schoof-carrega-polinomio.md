---
id: OP-1071
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: chat-sintese-cruzamentos-2026-12-07
criado_em: 2026-12-07
atualizado_em: 2026-12-07
---

# OP-1071 — Grafo de isogenias (curvas-elipticas-schoof) carrega polinomio de clique como as Faces 1-2?

## Oportunidade

O grafo de isogenias que a `fronteira.md` de `curvas-elipticas-schoof` declara admite um
polinômio de clique/independência comparável ao das Faces 1–2 (cliques, isomorfismo,
coprimalidade); ou seja, é da mesma classe de objeto grafo-que-carrega-polinômio.

## Por que vale

Liga o lab de curvas elípticas — hoje uma ponte isolada curva → primo → grafo de isogenias —
à máquina de clique/isomorfismo dos outros labs. Se compartilham o invariante, as ferramentas
de um lab migram para o outro. Se não, fica demarcado que isogenia é classe distinta, e isso
poupa tentativas de reusar o que não serve.

## Custo estimado

Médio. Exige construir pequenos grafos de isogenias e rodar neles a enumeração de clique já
existente nos outros labs.

## Critério de morte

Se o grafo de isogenias for de classe estruturalmente distinta (p.ex. regular/Ramanujan sem
conteúdo de clique relevante), a ponte morre rotulada como "classe distinta".

## Busca de duplicata

A própria `fronteira.md` do lab se declara "ponte curva → primo → grafo de isogenias" (grep de
fronteiras desta sessão: `grep -m1 -iE "^titulo:|^# " research/labs/*/fronteira.md`). Nenhum
claim do brain une hoje grafo de isogenias a polinômio de clique.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
