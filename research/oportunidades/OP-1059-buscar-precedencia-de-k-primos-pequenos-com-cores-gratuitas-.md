---
id: OP-1059
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: piso-kneser-coprimos-2026-12-03.md, Precedência
destino: lab
criado_em: 2026-12-03
atualizado_em: 2026-12-03
---

# OP-1059 — Buscar precedência de k* (primos pequenos com cores gratuitas) e ler Orlin sobre cobertura por cliques de grafos de linhas

## Oportunidade

Ler Orlin (cobertura por cliques de grafos de linhas) e buscar se o problema "cobrir as não-arestas com uma família disjunta gratuita (as cores) mais k conjuntos pagos" já tem nome e resultado publicado para K(m,2) ou para os coprimos 1..n.

## Por que vale

O piso k*(K(m,2)) = m − 1 e k*(coprimos 1..n) = m(n) − 1 ficaram com precedência só por resumo de busca (piso-kneser-coprimos-2026-12-03.md, Precedência). Se já existir, o lab cita em vez de reprovar; se não existir, a cota fica documentada.

## Custo estimado

Uma sessão de leitura: o artigo de Orlin e duas ou três buscas por "edge clique cover" com família fixa.

## Critério de morte

Achar enunciado publicado equivalente a k*(K(m,2)) = m − 1 encerra a oportunidade como precedência achada; não achar após ler Orlin e as fontes que ele cita encerra como vão confirmado.

## Busca de duplicata

`grep -l -E "Orlin|primos pequenos com cores" research/oportunidades/OP-*.md` (GNU grep) devolveu só a própria OP-1059 (controle positivo: a busca a reencontrou).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
