---
id: OP-1046
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: revisor subagente da §91 de claims-certas (clique-maximo-espacos), 2026-12-01: log2Maximais e o BK de desce em aresta-pedacos-exato.js escolhem o pivo pelo maior |P ∩ N[u]|; o padrao para conjuntos independentes minimiza; correto mas lento (o revisor contou 4800 maximais em segundos com pivo minimo e nao acabou em 100 s com o maximo); nao afeta nenhum numero da §91, afeta o tempo da estimativa e da enumeracao de ramos
destino: lab
criado_em: 2026-12-01
atualizado_em: 2026-12-01
---

# OP-1046 — Pivo do BK de maximais no clique por pedacos maximiza candidatos em vez de minimizar

## Oportunidade

Trocar, em `aresta-pedacos-exato.js` (`log2Maximais` e o Bron–Kerbosch de maximais usado por `porPedacos`), o pivô de maior |P ∩ N[u]| pelo de menor (o padrão para conjuntos independentes maximais) reduz o tempo da estimativa e da enumeração sem mudar nenhuma contagem.

## Por que vale

O revisor da §91 contou os 4800 maximais de um componente de 58 vértices em segundos com o pivô mínimo, e com o pivô máximo a contagem não acabou em 100 s [relato: revisor subagente, `scratchpad/rev91/med.js`]. A régua de consultas não vê esse custo, mas ele limita até onde a contagem exata pode ir (OP-1045) e entra no tempo de parede da M267.

> **Nota (2026-12-01, §92 de claims-certas):** feito no lab como opção `PIVO=min` de `aresta-pedacos-exato.js` (o padrão continua o pivô antigo). `CONFERE=1` dá 500 de 500 com ele; as consultas e os `ramos X de Y` saem iguais nas duas junções de 5 G(30,0.7) da §91 que tinham acabado, e c = 1 nos triângulos passa de morte por tempo a 741199 consultas (§92, M270). Onde a poda de ramos age, o pivô muda a ordem de visita, e com ela as consultas ou os ramos visitados (6 G(30,0.65) e 8 G(24,0.65) com cerejas, M270). Nessas rodadas as contagens não diferiram (primeira metade do critério de morte abaixo); o tempo da estimativa nos 48 da §91 não foi medido com os dois pivôs (segunda metade). A decisão sobre esta OP segue com o planejador.


## Custo estimado

[juizo] Uma linha em cada um dos dois lugares, mais `CONFERE=1` (500 de 500) e uma rodada em que `ramos X de Y` e as linhas `FORMA` saiam iguais às de `c91/forma91.txt` e `c90/forma90.txt` onde não houver cota.

## Critério de morte

Com o pivô mínimo, as contagens de maximais diferem das atuais em algum componente, ou o tempo da estimativa nos 48 grafos da §91 não cai.

## Busca de duplicata

`grep -l -i -E` (GNU grep 3.0) nos 1017 `OP-*.md` de `research/oportunidades/`, sem os históricos. Padrão `piv[oô]`: OP-1032 e OP-1039 falam do Pivoter de Jain–Seshadhri para contar cliques (outro algoritmo); OP-115 e OP-235 não são de clique. Controle positivo: a própria OP-1046 apareceu na busca.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
