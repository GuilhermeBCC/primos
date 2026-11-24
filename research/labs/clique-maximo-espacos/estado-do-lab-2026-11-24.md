---
id: research.labs.clique-maximo-espacos.estado-do-lab-2026-11-24
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-24
atualizado_em: 2026-11-24
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Estado do lab de clique máximo em 2026-11-24: da §26 à §80 de `claims-certas`

**Autor intelectual:** Guilherme Farias Lima. Esta página é a etapa 2 de
[[research/labs/clique-maximo-espacos/roteiro-2026-11-23.md]], aprovada por ele em chat ("Sim, consolidar", 2026-11-24).
O agente (arquiteto, em chat) leu as conclusões M64–M218 e as notas datadas de
[[research/labs/clique-maximo-espacos/claims-certas-2026-11-03.md]] e juntou aqui.

**Estado:** exploratório. Nada daqui passou por `revisor-critico` nem por `revisor-integrador` (`AGENTS.md` §2.5). Esta
página não traz resultado novo. Cada número aponta para a § ou a M de origem, e lá estão o script e o comando.

**Continua:** [[research/labs/clique-maximo-espacos/estado-do-lab-2026-11-10.md]], que cobre `claims-certas` até a §25 e
o resto do lab até 2026-11-10. A pergunta, as regras do jogo e o que está provado seguem as de lá (§1 e §3).

## 1. Em uma frase `[juizo]`

Da §26 à §80 o lab construiu e afinou um **algoritmo exato** (a escada: teto por peças, descascar, descida) e o mediu no
pior caso de um conjunto de grafos. Ele ficou muito melhor nesse conjunto. Mas cada conjunto novo revelou um pior caso
novo (§77), e esse trabalho se afastou da linha do lab, que é o número por aresta.

## 2. Mapa, por fase

| fase | §§ | o que deixou |
|---|---|---|
| 5–6/nov: a escada | 26–31 | degrau r ≥ ω é a busca exata (M66); escada adaptativa fecha as famílias da §20 à §26 (M67); busca comum depende muito dos rótulos (M75, M77) |
| 8–9/nov: alvo e núcleo | 32–38 | escada com alvo (M87); núcleo que sobra vai para a busca comum (M92); corrida busca comum × escada, os 17 terminam (M96) |
| 9–10/nov: guloso e camuflados | 39–44 | primeiro "lento para os dois", J:8:30:0.7 (M99), desfeito pelo guloso com busca local (M104); clique camuflado engana o guloso (M112) |
| 10–13/nov: descida e ordens | 45–59 | escada que desce do teto não depende do guloso (M115); o passo caro é m = ω (M117, M149); o teto depende dos rótulos (M129); três ordens com `ADAPTA` (M137, M139); `LARGURA=8` (M146) |
| 13–18/nov: baratear m = ω | 60–67 | tentativas de achar o clique no descascar (M151–M154); `ADAPTA_UMA` (M159); `MATA` (M172–M174) |
| 18–22/nov: a régua | 68–74 | a máquina deriva (M175); nós não servem de régua; a régua é **consultas de aresta** (M192); `TENTA_R=200` entra e `MATA` sai (M195) |
| 22–24/nov: o pior caso foge | 75–80 | `ADAPTA_UMA` entra (§75); junções de Grötzsch com outras sementes passam o pior caso antigo (M204); `hibrido` e corrida (§79, §80) |

## 3. A referência, congelada em 2026-11-24 (§80, M218)

```
ESCADA=desce GULOSO=busca ORDENS=3 ORDENS_DESCE=1 ADAPTA=20 LARGURA=8 TENTA_R=200 ADAPTA_UMA=1
```

Em `experimentos/corrida-final.js`, medida com `SO_ESC=1` por `experimentos/conta-consultas.js`. Os padrões do código seguem
desligados; as opções são envs. Pelo roteiro, ajuste novo só entra se servir a uma etapa.

## 4. O que foi medido (com o escopo junto)

- **Régua.** Consultas de aresta são determinísticas e acompanham o relógio melhor que os nós (§74, M192). O relógio de
  uma corrida depois da outra é enviesado: a máquina deriva, e a primeira corrida foi a mais rápida nos 19 grafos (M175).
- **Onde vai o custo.** Nos camuflados, no passo m = ω: quase ninguém morre e o teto se paga vértice a vértice (M117,
  M149, M189). Nas junções de Grötzsch em que ω = guloso, no topo da descida, que não decide nada (M207, M208).
- **Conjunto antigo (38 grafos).** Com a referência, o pior caso caiu para 0,7523 do de sem opção, em P:6:40:0.7:11, com o
  mesmo ω nos 38 (§75).
- **Conjunto novo (32 junções de Grötzsch, §77).** 11 dos 30 que terminaram passam o pior caso antigo sem `ADAPTA_UMA`
  (M204). Com 69 grafos, o pior é `Z:11:10:5`: 127719858276 consultas descendo (M216).
- **Três formas de descer, nos 69 (§80).** Descida 1; `hibrido` (k + 1 primeiro) 1,013; corrida das duas 1,759, todas no
  `Z:11:10:5`. A corrida paga até o dobro da ordem que vence (M217).
- **Nenhum ω errado** em nenhuma das comparações da §75 à §80: mesmo ω nas versões em todo grafo que terminou.

## 5. O que caiu (não repetir)

- **Nós como régua** (§69/M180): trocavam até o sinal de uma comparação (M192). Caíram com eles a tabela e as M181–M183
  da §70, as M184 e M186 da §71, o ajuste da §72 e as parcelas em nós da §73 (notas datadas em `claims-certas`).
- **`MATA`** (busca limitada como teste de morte): piora o pior caso, 1,0384 (M194).
- **"Achar o clique cedo não barateia"** (juízo da M154): caiu pela régua de consultas (nota de 2026-11-22, §74).
- **Corrida das duas ordens como cura do pior caso** (M213 como conclusão): caiu na §80 (M218).
- **Desistir cedo do primeiro descascar** (§48): troca, não ganho; perde 3,56× numa junção de Grötzsch (§48).
- **Teto que depende dos rótulos** não é ruído, é fraqueza de método (§50, M129, M130).

## 6. Os grafos que mandam no pior caso

| grafo | por quê | § |
|---|---|---|
| `Z:11:10:5` | pior dos 69; as duas ordens custam quase o mesmo; o teto sozinho é 0,241 da descida | §80 |
| `Z:12:16:5` | não termina em uma hora em nenhuma ordem; sem limite morreu depois de cerca de 7 h; rodando de novo | §79, §80 |
| `Z:11:22:5` | o topo da descida custa quase tudo e não decide nada | §78 |
| P:6:40:0.7:11 | pior dos 38 antigos; passo m = ω | §59, §75 |

## 7. Onde está a parede `[juizo]`

Clique é NP-difícil (L1 de `claims-certas`). Ajustar a descida muda números num conjunto de grafos, não a forma do pior
caso. A §77 mostrou que o conjunto de teste não contém o pior caso: trocar uma semente bastou para achar grafos 6,228 vezes
piores (M204). Uma métrica de pior caso medida em conjunto escolhido pelo lab sempre pode ser batida por outro conjunto.

Por isso o roteiro troca de pergunta: comparar com a literatura (etapa 3) e levar o que a engenharia mostrou para o número
por aresta (etapa 4).

## 8. O que está aberto

1. O número do `Z:12:16:5` (M215).
2. Etapa 3 do roteiro: o BBMC/SEL+X medido pela mesma régua nos mesmos 70 grafos. As variantes existem em
   `experimentos/literatura-bbmc-variantes.js`, mas contam nós.
3. Etapa 4 do roteiro. [hipotese] Nos grafos que mandam no pior caso, o custo aparece quando o teto passa do ω. O número por
   aresta diz quando isso acontece?
4. Itens de "Próximo passo" de `claims-certas` que não servem a nenhuma etapa ficam parados pelo roteiro.
