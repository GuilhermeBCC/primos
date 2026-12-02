---
id: OP-1045
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: §91 de claims-certas (clique-maximo-espacos), M269, 2026-12-01: a contagem exata fecharia a perda de 14.5446 nas cerejas de 5 G(30,0.7), mas levaria a regra a escolher c = 1 nos triangulos de 5 G(30,0.7), onde c = 1 morreu com 2700 s; o teto so protegia porque a cota errava. Uma v3 precisa de freio que nao venha da contagem de ramos e de outro teste fora da amostra
destino: lab
criado_em: 2026-12-01
atualizado_em: 2026-12-01
---

# OP-1045 — Corte automatico v3: contar maximais exatos acima de 40 vertices precisa de outro freio

## Oportunidade

Uma regra de corte que conte os conjuntos independentes maximais de fato também em componentes com mais de 40 vértices (com o limite de 2^20), mais um freio que não venha da contagem de ramos, acaba nos 48 grafos da §91 e fecha a perda de 14.5446 nas cerejas de 5 G(30,0.7) sem morrer nos triângulos de 5 G(30,0.7).

## Por que vale

A §91 (M268) mostrou que nas 17 rodadas da M263 e nas três perdas medidas o erro da estimativa de ramos é da cota de Moon–Moser, que passa do valor exato por 14 a 18 bits; a poda não matou ramo nenhum. A M269 mostrou que só contar exato não basta: nos triângulos de 5 G(30,0.7) a contagem exata (2^20.1, relato do revisor) leva a regra a c = 1, que morreu com 2700 s. Sem um freio novo, o corte automático fica preso a um teto que só protege porque a cota erra.

> **Nota (2026-12-01, §92 de claims-certas):** a premissa do freio caiu. A morte de c = 1 nos triângulos de 5 G(30,0.7) vinha do pivô do Bron–Kerbosch de maximais (OP-1046); com o pivô mínimo, c = 1 acaba ali com 741199 consultas (§92, M270). A v3 sem freio novo (`CORTE=auto RAMOS_MAX=30 PIVO=min RAMOS_EXATOS=1`) foi testada em 48 grafos novos pré-registrados (`experimentos/c92/`): a escolha dela acaba em todos os 46 em que algum c fixo acaba (rodada direto, em 45), fica no melhor c fixo em 44, e não cumpre o critério de morte abaixo ao pé da letra, que é ambíguo na controle de 5 G(30,0.75) (M277). A decisão sobre esta OP segue com o planejador.


## Custo estimado

[juizo] Baixo em código (a contagem já existe em `log2Maximais`, falta tirar o `k > 40`; o pivô da OP-1046 a deixa rápida). Caro em medida: precisa de um conjunto novo de grafos fora da amostra, porque os 88 da §90 e os 48 da §91 já foram vistos, e as rodadas de c = 1 nas peças G(30,0.7) levam até 2700 s.

## Critério de morte

A v3 congelada, rodada num conjunto novo de junções escolhido antes, morre por tempo num grafo em que algum c fixo acaba, ou tem pior caso acima do da v2 no mesmo conjunto.

## Busca de duplicata

`grep -l -i -E` (GNU grep 3.0) nos 1017 `OP-*.md` de `research/oportunidades/`, sem os históricos. Padrões `RAMOS_MAX|corte auto` e `Moon`: o único achado é esta própria OP (controle positivo, criada antes da busca). Nenhuma outra OP trata da regra de corte da §90.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
