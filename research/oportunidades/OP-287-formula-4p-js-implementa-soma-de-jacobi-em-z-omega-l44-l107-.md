---
id: OP-287
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: T-061
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-061/bundle/arquivos/legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/formula_4p.js@db7164bebba8
  - research/tarefas/T-061/bundle/arquivos/legacy/brain/codigo/pesquisas/primos_curva_eliptica/hecke_ap.js@6ece5c5fdbe0
atualizado_em: 2026-08-20
---

# OP-287 — formula_4p.js implementa soma de Jacobi em Z[omega] (L44-L107), nao 4p=L^2+27M^2; a implementacao de 4p=L^2+27M^2 esta em hecke_ap.js:42-55 (decompor4p), arquivo cujo nome nao a anuncia

## Oportunidade

O nome `formula_4p.js` e o unico lugar do arquivo onde `4p` aparece — `grep -nE "4p|4 \* p|4n \* p|27M|27 \* M" formula_4p.js` da saida vazia — enquanto o corpo (`L44-L107`) calcula a soma de Jacobi `J(chi3,chi3)` em `Z[omega]` e obtem `a_p = -Tr(chi3(D)J)`, como o proprio cabecalho (`L1-L13`) declara.

## Por que vale

A implementacao de `4p = L^2 + 27M^2` esta em `hecke_ap.js:42-55` (`decompor4p`), num arquivo cujo nome nao a anuncia. Quem procurar a formula pelo nome do arquivo encontra outra rota. O custo e de navegacao e ja cobrou uma vez: `T-056` §6.1 procurou o produtor de `C-012` pelos nomes da lista de `resultados_m2_ec_2026-05-16.md:64-68`. Registrado como `registro` e nao `defeito` porque nada calcula errado.

## Custo estimado

Muito baixo. E uma nota de navegacao, ou um renomeio com atualizacao das referencias em `resultados_m2_ec_2026-05-16.md:64-68`.

## Critério de morte

Rodar o `grep` acima sobre `formula_4p.js`, e a busca por `27M|27n \* M|L \* L` sobre `hecke_ap.js`; morre se `formula_4p.js` contiver a formula `4p = L^2 + 27M^2` em qualquer forma, ou se `hecke_ap.js:42-55` nao a contiver. Morre tambem se os arquivos nao existirem mais no repositorio.

## Busca de duplicata

Buscado em `research/oportunidades/` pelo arquivo e pelas linhas citadas. Nenhuma oportunidade aberta cita `formula_4p.js`. `OP-151` trata de bundle que congela documento base sem congelar os produtores — problema vizinho (nome de produtor sem numero atribuido), nao o mesmo.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
