---
id: research.labs.clique-maximo-espacos.camada-de-bits-2026-11-02
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-02
atualizado_em: 2026-11-02
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Do número das arestas ao número dos 3-cliques

**Autor intelectual:** Guilherme Farias Lima. A pergunta dele foi esta. O grafo de 5 vértices é um número
de 10 bits, um por aresta (G = 0111111101 = 509). Que número de 10 bits guarda os 3-cliques? E como
transformar 509 nele? Ele pediu para tornar isso uma pesquisa. O agente (arquiteto, em chat)
escreveu o script, rodou e registrou.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador`
(`AGENTS.md` §2.5).

## Precedência interna (lida antes de escrever)

Leitura de [[research/labs/clique-maximo-espacos/relatorio-2026-10-29.md]]:

- §11: o número da camada L_m (um bit por m-conjunto) se monta pelos filhos. S é clique quando
  os m filhos estão em L_{m−1}. O **modo A** abaixo é essa regra, escrita como operação sobre o
  número inteiro.
- §13: a peneira de bits começa com tudo aceso e apaga os conjuntos que contêm uma aresta ausente.
  O **modo B** é essa peneira, mas presa a uma camada só: C(n,k) bits em vez de 2^n.

O que é novo aqui: os dois modos medidos como **operações de palavra** sobre o número da camada
(quantos blocos cada cópia e cada máscara têm), e o ponto em que um modo empata com o outro.

## Como reproduzir

```
node camada-de-bits.js
```

(em `experimentos/`, Node `v26.7.0`)

## Os dois modos

O número da camada k, L_k, tem uma luz para cada k-conjunto. L_2 = G.

- **Modo A (cópias + AND):** L_k = copia_1(L_{k−1}) AND … AND copia_k(L_{k−1}). A cópia i acende a
  luz de cada k-conjunto quando está acesa a luz do (k−1)-conjunto que sobra ao tirar o i-ésimo
  vértice dele.
- **Modo B (apagar):** comece com tudo aceso. Para cada aresta ausente e, apague a máscara K_e, que
  acende os k-conjuntos que contêm as duas pontas de e.

**Por que os dois estão certos (dedução, curta).** Um k-conjunto é clique ⟺ todos os seus
(k−1)-subconjuntos são cliques (para k ≥ 3, cada par cabe num deles). Isso é o modo A. Um
k-conjunto é clique ⟺ nenhuma aresta ausente tem as duas pontas nele. Isso é o modo B.

**Conferência:** `CONFERENCIA | modoA=modoB=bruto em 3342/3342`. Foram os 1024 grafos de 5
vértices, com k = 3..5, e 90 grafos aleatórios com n = 8, 12 e 16, k = 3..5, nas ordens lex e colex.
No exemplo do Guilherme: `G=509 | L3 modoA=198 modoB=198 bruto=198`, ou seja,
L_3 = 0011000110.

## Quanto custa: blocos

A máquina trabalha em palavras de 32 ou 64 bits. Uma cópia é barata quando dá para movê-la em
trechos inteiros. Um **bloco** é um trecho de luzes vizinhas que se copia de uma vez: ou a fonte
anda junto com o destino (deslocamento), ou a fonte fica parada (espalhamento). Saída:

| ordem | n | k | luzes C(n,k) | blocos por cópia | blocos da máscara K_e (média) |
|---|--:|--:|--:|---|--:|
| lex | 10 | 3 | 120 | 8 · 36 · 36 | 6.0 |
| lex | 20 | 3 | 1140 | 18 · 171 · 171 | 12.8 |
| lex | 30 | 3 | 4060 | 28 · 406 · 406 | 19.5 |
| lex | 30 | 4 | 27405 | 27 · 378 · 3654 · 3654 | 204.8 |
| colex | 30 | 3 | 4060 | 406 · 406 · 28 | 19.5 |

(as linhas completas estão na saída do script)

Leitura:

1. **Uma cópia é barata e as outras não.** Tirar o primeiro vértice (em lex) dá n−2 blocos. As
   cópias que tiram o vértice do meio ou o último dão C(n−1, k−1) blocos. A conta é
   `node -e "const C=(n,k)=>k===0?1:C(n-1,k-1)*n/k;console.log(C(9,2),C(19,2),C(29,2),C(9,3),C(19,3))"`, que
   dá `36 171 406 84 969`, igual aos blocos da saída. Um bloco tem, em média, umas n/k luzes. A cópia anda em pedaços curtos, e não
   em palavras cheias.
2. **Trocar lex por colex não ajuda.** A tabela só troca de lugar (406 · 406 · 28 contra
   28 · 406 · 406).
3. **Empate entre os modos (n = 30).**
   - k = 3: o modo A custa 840 blocos e o modo B custa 19.5 por aresta ausente. Empatam em 43.1
     arestas ausentes, de 435 pares.
   - k = 4: o modo A custa 7713 blocos, e o empate fica em 37.7 arestas ausentes.
   - As contas vêm de `node -e "console.log(28+406+406, (840/19.5).toFixed(1), 30*29/2, 27+378+3654+3654, ((27+378+3654+3654)/204.8).toFixed(1))"`.
   - Então o modo B (apagar) ganha só em grafo **muito denso**, com menos de uns 10% de arestas
     ausentes (juízo, sobre n = 30).

## O que isso mostra (juízo)

- O número dos 3-cliques existe e sai de G por operações fixas, que só dependem de n. Mas ele
  tem C(n,3) luzes. Montar o número **é** olhar todos os trios: a conta fica em fila, não fica
  menor.
- O custo real está no número de blocos, e duas das três cópias quebram em pedaços de tamanho
  ~n/k. Uma ordem das luzes em que **todas** as cópias tenham poucos blocos tornaria o modo A
  quase uma conta de palavra cheia. Lex e colex não fazem isso.

## Perguntas abertas (hipóteses)

- `[hipotese]` Existe uma ordem dos k-conjuntos em que as k cópias tenham, todas, bem menos que
  C(n−1, k−1) blocos? Ou existe uma cota inferior que impede isso?
- `[hipotese]` Misturar os modos: usar B quando faltam poucas arestas e A no resto, com a
  escolha feita pela densidade de cada camada.
- `[hipotese]` Em vez da camada inteira, montar só as luzes que interessam: os conjuntos dentro
  da vizinhança de um vértice. Isso liga esta pesquisa à dobra local das §17 e §18 do relatório.

## Limites

- Os blocos foram contados nas duas ordens mais simples. Nenhuma outra ordem foi testada.
- "Bloco" é um modelo de custo e não um tempo medido: o relógio não foi medido.
- n vai até 30 e k até 4.
