---
id: OP-971
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: research/labs/clique-maximo-espacos/fita-pascal-remocao-2026-11-09.md §6: I8 separou todas as classes até n=10 e os grafos de quadrado latino de ordem 5; precedência não lida (polinômio de subgrafos, reconstrução por baralho)
destino: lab
papel_alvo: agente-cientifico
criado_em: 2026-11-09
atualizado_em: 2026-11-09
---

# OP-971 — Vão de literatura: o polinômio enraizado I8 (soma por vértice de x^|S| y^e(S)) é invariante completo conhecido ou já refutado?

## Oportunidade

Achar na literatura se o multiconjunto, por vértice v, do polinômio soma_{S∋v} x^|S| y^e(S) (I8) já foi provado completo, ou já tem par de grafos não isomorfos com o mesmo valor.

## Por que vale

I8 separou as 12005168 classes de 10 vértices (`experimentos/i8-colisoes.c`, controle positivo passou) e os grafos de quadrado latino de ordem 5. Sem a literatura, não se sabe se isto é conhecido, falso para n maior, ou equivalente ao baralho de Kelly (I8 é função de I7(G) e do multiconjunto de I7(G−v), então é mais fraco que o baralho).

## Custo estimado

Uma rodada de busca e leitura: polinômio de subgrafos / "subgraph polynomial", reconstrução polinomial, baralho de Kelly. Barato.

## Critério de morte

Morre se a literatura já tiver o resultado (completo ou contraexemplo) — aí vira só citação no lab.

## Busca de duplicata

`grep -rniE "subgraph polynomial|polinomio de subgrafos|I8" research/oportunidades`, rodado logo após criar e excluindo a própria OP-971: 0 linhas.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## Resultado da busca (2026-11-09, arquiteto)

Feita no mesmo dia, registrada em `research/labs/clique-maximo-espacos/fita-pascal-remocao-2026-11-09.md` §7.
Makowsky & Rakita (DMTCS 2019) `[LIDO — pp. 1–6]` provam que os polinômios de clique e de independência são
fracamente distinguidores, por contagem; a contagem não alcança I7/I8. Quatro buscas web não acharam fonte sobre
I7 ou I8. O vão continua aberto no ponto que importa: completude de I8. Próximo passo, se aceita: ler o corpo de
Gonçalves & Thatte (arXiv:2312.17022) e de Sciriha & Stanić (baralho de polinômios).

## Atualização (2026-11-09, arquiteto): completude refutada por medição

`research/labs/clique-maximo-espacos/fita-pascal-remocao-2026-11-09.md` §8: par de grafos 4-regulares com 12 vértices,
I8 exato igual e polinômio característico diferente. A pergunta "I8 é completo?" está respondida (não). O que sobra
desta OP é só precedência: se I7/I8 já foram estudados, e qual o menor contraexemplo conhecido.
