---
id: research.labs.clique-maximo-espacos.numero-por-aresta-diagrama-2026-11-08
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-08
atualizado_em: 2026-11-08
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Número por aresta, versão C comprimida: o diagrama em camadas

**Autor intelectual:** Guilherme Farias Lima. A linha é a dele, "um número por aresta, combinado"
([[research/labs/clique-maximo-espacos/remocao-ordem-2026-11-08.md]] §3d). Pedido dele: usar o que se aprendeu
nas notas de meio a meio e de literatura para melhorar a busca nessa linha. O agente (arquiteto, em chat)
desenhou, implementou e mediu.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador` (`AGENTS.md` §2.5).

## 1. A ideia

Na versão C do §3d, cada aresta tirada carrega uma máscara de 2^n − 1 bits, uma por grupo de vértices, e as
máscaras se combinam por AND. É exato, mas grande demais.

A versão comprimida:

1. **O número da aresta tirada (u, v) é a regra "u e v não entram juntos".** Ele não carrega uma lista de grupos.
2. **A combinação segue a ordem dos vértices** (a "posição" das arestas). Decide-se cada posição i, entra ou não
   entra, e o estado depois da camada i é o conjunto das posições futuras que ainda podem entrar. Tomar i
   corta do estado as posições ligadas a i por aresta tirada.
3. **Estados iguais se fundem.** Somam-se as contagens por tamanho e fica o maior tamanho. É isso que encolhe o
   número: grupos diferentes que deixam o mesmo futuro viram um só.
4. **Fechamento por Pascal (§3b).** Se o estado é uma clique de G com t vértices, a conta termina ali com a linha t
   do triângulo de Pascal.

O resultado é a **lista de cliques por tamanho, exata**, e com ela o ω.

**Proposição (largura).** Na camada i, o número de estados é no máximo min(2^i, 2^(n−i), 2^s_i), onde s_i é o
número de posições futuras que têm aresta tirada para alguma posição já decidida.

*Demonstração.* Cada estado é um subconjunto das n − i posições futuras, o que dá a cota 2^(n−i). Cada estado vem
de pelo menos uma escolha das i primeiras posições, o que dá 2^i. Por fim, o estado é "todas as futuras, menos as
cortadas", e só podem estar cortadas as s_i posições que têm aresta tirada para o passado, o que dá 2^s_i. ∎

Consequência: o diagrama nunca passa de n · 2^(n/2) estados, a mesma ordem do meio a meio
([[research/labs/clique-maximo-espacos/meio-a-meio-2026-11-08.md]]). E fica menor quando as arestas tiradas são
"curtas" na ordem (s_i pequeno). Por isso a ordem por Cuthill-McKee reverso no grafo das arestas tiradas (`rcm`)
entra no teste [relato: técnica clássica de reduzir largura de banda de matriz, de memória, NÃO LIDO].

## 2. Conferência

`node experimentos/aresta-diagrama.js conferir`: `certo em 4032 de 4032`, n = 1..14, 6 famílias, 2 sementes,
4 ordens. Cada caso confere:

- a lista por tamanho e o ω contra a força bruta, com e sem fechamento por Pascal;
- o ω com poda;
- que o teto apertado é ≥ ω.

## 3. Resultado: a lista por tamanho (o objetivo do §3b)

`node experimentos/aresta-diagrama.js lista "40:0.9;50:0.9;60:0.9;70:0.9;80:0.9;40:0.5;50:0.5;60:0.5;40:0.7;50:0.7;60:0.7"`
(uma semente; teto de 3·10^6 estados). Melhor das ordens `grau+` e `rcm`:

| G(n, p) | ω | estados | total de cliques | 2^(n/2) |
|---|--:|--:|--:|--:|
| 40, 0.9 | 19 | 5292 (rcm) | 26590653 | 1048576 |
| 50, 0.9 | 21 | 99775 (rcm) | 370880265 | 33554432 |
| 60, 0.9 | 23 | 618166 (grau+) | 3926093068 | 1073741824 |
| 70, 0.9 | 26 | 1228933 (rcm) | 127301477951 | 34359738368 |
| 80, 0.9 | ? | > 3·10^6 nas duas | | 1099511627776 |
| 60, 0.7 | 13 | 90935 (grau+) | 1056701 | 1073741824 |
| 60, 0.5 | 8 | 14506 (grau+) | 22081 | 1073741824 |

Leitura:

- **Nos grafos densos, o diagrama conta sem listar.** Em G(70, 0.9) são `103587` cliques por estado, e
  2^(n/2) dá `27959` vezes o número de estados (`node -e` na mesma sessão).
- **Nos esparsos, o diagrama tem a ordem do número de cliques** (G(60, 0.5): `1.52` cliques por estado). Ali
  há poucas cliques, e listar já é barato.
- **A ordem importa no denso.** Em G(40, 0.9), `rcm` dá 5292 estados e `grau+` dá 14163.

## 4. Resultado: só ω (a busca)

**Diagrama exato com poda por cores.** `node experimentos/aresta-diagrama.js largura "20;30;40"`. O recorde
inicial vem de um guloso. Ganha do nosso BBMC só quando o guloso já acerta ω e a cota de cores da raiz já prova
isso: Kn-emp, Kn-C3s e plantado. Exemplo: n = 40, Kn-emp, `284` contra `3020` ops. Mas o BBMC começa sem recorde,
então a comparação não é justa nesses casos. Nos G(n, p) ele perde, por exemplo G(40, 0.9) com `rcm`, `140668`
contra `2012` ops. Em largura (camada por camada), o recorde só melhora quando um estado fecha, então a poda
chega tarde [juizo].

**Diagrama apertado como teto de ω.** Largura máxima L; o que passa de L se funde por união (todo caminho do
diagrama exato continua lá, então o resultado é um teto). Comando:
`node experimentos/aresta-diagrama.js cota "100:0.9;150:0.7;200:0.5" <brock200_2> <brock200_4> <san200_0.7_1> <p_hat300-1>`
(arquivos DIMACS da nota de literatura, §7).

| grafo | ω | cota de cores (raiz) | diagrama L = 256, melhor ordem | diagrama L = 1024, melhor ordem |
|---|--:|--:|--:|--:|
| G(100, 0.9) | 32 | 44 | 54 | 48 |
| G(150, 0.7) | 15 | 35 | 41 | 32 |
| G(200, 0.5) | 11 | 33 | 29 | 21 |
| brock200_2 | 12 | 34 | 29 | 21 |
| brock200_4 | 17 | 46 | 49 | 39 |
| san200_0.7_1 | 30 | 44 | 84 | 68 |
| p_hat300-1 | 8 | 22 | 19 | 13 |

Leitura:

- **Nos grafos esparsos, o teto do diagrama fica mais justo que a cota de cores** com L = 1024
  (p_hat300-1: 13 contra 22). Nos densos e no san, fica pior.
- **Custa milhões de operações** (L = 1024: de `850596` a `5245880` na saída). Como cota em cada nó da busca,
  não se paga. A regra de fusão é a mais simples possível (fica com os L − 1 de maior tamanho, une o resto), e
  uma regra que funda estados parecidos pode dar teto melhor pelo mesmo custo [hipotese].

## 5. O que isto mostra e o que não mostra

- **Mostra:** a versão C cabe num número muito menor que 2^n − 1 quando os grupos são fundidos pelo futuro que
  deixam. Na lista por tamanho, isso ficou várias ordens abaixo de 2^(n/2) nos densos medidos, com cota de pior
  caso provada da mesma ordem do meio a meio (§1).
- **Não mostra** vantagem para achar só ω. Ali o BBMC e o SEL+X da literatura continuam à frente
  ([[research/labs/clique-maximo-espacos/literatura-2026-11-08.md]]).
- **Limites:** uma semente por caso; n ≤ 70 na lista exata; a contagem de cliques não foi comparada com um
  contador externo, só com a força bruta até n = 14 [relato: até 14 está no `conferir`]. Diagramas de decisão
  para conjunto independente máximo existem na literatura (Bergman, Ciré, van Hoeve, Hooker) [relato: de
  memória, NÃO LIDO], e a precedência não foi conferida.

## 6. Próximos passos sugeridos

1. Busca em profundidade **com fusão**: descer como o BBMC, mas guardar os estados já vistos (o "futuro
   permitido") e não repetir. Isso junta o recorde cedo do BBMC com a fusão do diagrama.
2. Regra de fusão por estados parecidos no diagrama apertado, e medir o teto contra o custo.
3. Ordem que minimiza max s_i (largura do diagrama), em vez de `rcm`.
