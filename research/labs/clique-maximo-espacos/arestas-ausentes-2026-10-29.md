---
id: research.labs.clique-maximo-espacos.arestas-ausentes-2026-10-29
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-10-29
atualizado_em: 2026-10-29
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Arestas ausentes: apagar múltiplos, multiplicar, ramificar

**Autor intelectual:** Guilherme Farias Lima. Ele perguntou: (1) se tirar uma aresta equivale a
apagar os múltiplos dela; (2) se multiplicar as arestas ausentes e usar mdc acharia o clique
máximo; (3) se haveria ideia melhor. O agente (arquiteto, em chat) escreveu os scripts, rodou e
registrou. Continua [[research/labs/clique-maximo-espacos/cliques-por-tamanho-2026-10-29.md]].

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador`
(`AGENTS.md` §2.5). Literatura sobre cobertura de vértices: `[NÃO LIDO]`.

## Como reproduzir

Em `experimentos/`, com Node (`v26.7.0` na medição):

```
node tirar-aresta-6.js
node arestas-ausentes.js
node ramificar-ausentes.js 1 5
```

As saídas abaixo foram reproduzidas nesta pasta em 2026-10-29, iguais às do scratchpad da sessão.

## 1. Tirar a aresta p–q = apagar os múltiplos de p·q

No grafo B (K₅ nos primos 2, 3, 5, 7, 11, sem 7–11), tirar a aresta 6 (= 2·3) e apagar os
múltiplos de 6 em cada nível dá o mesmo que recalcular os cliques do zero. Saída de
`tirar-aresta-6.js`: `iguais=true` nos níveis 1 a 4. Os níveis ficam com 5, 8, 4 e 0 cliques,
e o maior clique cai de 4 para 3.

**Por que vale (dedução).** Os ids não têm primo repetido, então p·q divide id(S) ⟺ S contém p
e q. Um clique que não contém os dois não usava a aresta p–q e continua clique. Um que contém
os dois deixa de ser. A volta (colocar uma aresta) não é simétrica: aparecem cliques novos, que
precisam ser gerados de novo pela subida P3.

## 2. Multiplicar as ausentes num número M não decide ω

**Regra exata (dedução):** S é clique ⟺ nenhum p·q ausente divide id(S). Então o clique máximo
é o maior divisor do produto de todos os primos que passa nesse teste.

**O produto M perde informação.** Saída de `arestas-ausentes.js`:

```
ausentes formam ciclo C6:        M=901800900 ... omega=3
ausentes formam dois triangulos: M=901800900 ... omega=2
mesmo M nos dois ultimos? true
```

M guarda, para cada primo, só quantas ausentes ele tem (o expoente), e não com quem elas são.
Por isso nenhuma função de M sozinho, mdc incluído, separa esses dois grafos.

**Com a lista das ausentes, o problema é escolher.** É preciso tirar o menor número de primos
de modo que toda ausente perca um. Isso é a cobertura mínima de vértices do complemento, um
problema NP-difícil (Karp 1972, `[NÃO LIDO]`, por relato). Testar todos os divisores custa 2^n:
1073741824 para n=30 (mesma saída).

## 3. Ramificar nas ausentes

Em vez de multiplicar, o algoritmo ramifica. Escolhe o vértice v com mais ausentes, e então:
ou tira v, ou fica com v e tira todos os ausentes de v. O corte é: tirados + emparelhamento
guloso das ausentes restantes ≥ melhor solução já achada. ω = n − (menor número tirado).

Saída de `ramificar-ausentes.js 1 5` (5 grafos por linha, n=30, somas):

| família | ω (soma) | ausentes (soma) | nós da busca usual | nós ramificando ausentes | mesmo ω |
|---|--:|--:|--:|--:|:-:|
| G(30,0.5) | 30 | 1071 | 1179 | 459 | true |
| G(30,0.7) | 43 | 661 | 4534 | 579 | true |
| G(30,0.9) | 77 | 226 | 17788 | 415 | true |
| G(30,0.95) | 100 | 113 | 16328 | 277 | true |

Leitura:

- A vantagem cresce com a densidade. Grafo denso tem poucas ausentes, e essa foi justamente a
  família que nenhum filtro de nível fechou em
  [[research/labs/clique-maximo-espacos/hipoteses-niveis-2026-10-29.md]].
- Em todos os casos o ω coincidiu com o da busca usual.

## Limites

- **Não é novo.** Ver o clique máximo como cobertura do complemento é uma rota conhecida
  (`[NÃO LIDO]`). Precedência não foi verificada.
- **A busca usual usada na comparação é simples**: tem só o corte por tamanho, sem limite de
  coloração. Comparar com buscas fortes não foi feito.
- A medida são nós da busca, não tempo. São 5 grafos por família, uma semente, n=30 (o limite
  da máscara de 32 bits do script).
- **O pior caso continua exponencial**: a ramificação dobra a cada escolha.
