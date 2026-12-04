---
id: research.labs.curvas-elipticas-schoof.ponte-isogenias-2026-12-03
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-03
atualizado_em: 2026-12-03
---

# Ponte curva elíptica → primo → grafo de isogenias: o que foi construído e o que mediu

Status: **rascunho, sem parecer.** Nada aqui passou pela barra da `AGENTS.md` §2.5 (faltam o `revisor-critico` e o
`revisor-integrador`). Leia a [[research/labs/curvas-elipticas-schoof/fronteira.md]] primeiro: o que segue é
**instrumento** até a precedência ser conferida.

## 1. A ponte

1. **Curva → primo.** Para `E/Q` com CM e `p` ordinário, `N_p = p + 1 − a_p`.
2. **Primo → grafo.** O grafo `G_2(p)` tem como vértices os `j ∈ F_p`; `j → j'` quando `Φ_2(j, j') = 0` em `F_p`.
   Cada componente ordinária é um vulcão (Kohel).
3. **Grafo → curva.** O vértice `j(E mod p)` tem vizinhos em `G_2(p)` exatamente quando `E(F_p)` tem ponto de ordem 2,
   isto é, quando `2 | N_p`. O grau local no grafo é, portanto, a contagem de 2-torção racional, e a
   ressonância `rho(2,d)` é a frequência dos vértices com grau positivo ou com laço.

## 2. Resultados experimentais

**A. Vulcão** (`experimentos/ponte-isogenias.js`, `node ... 600 --json`, saída
`experimentos/saidas/ponte-isogenias-p600.json`). Quantidade: componentes **ordinárias** de `G_2(p)`, p primo, 5 ≤ p ≤ 600
(107 primos), excluídas as que contêm `j=0` ou `j=1728` e as supersingulares (355 ignoradas). Em todas as 14 768
testadas, as rodadas de descasque de folhas (com vértices de laço protegidos) igualam `v_2(f)`, e `|t|` é constante
na componente. Falhas: 0.

- **Defeito pego e consertado no mesmo dia.** A primeira versão não protegia vértices com laço e deu 21 falhas em 2136
  componentes (p ≤ 200), todas componentes de cratera com um vértice só (`h(O_K)=1`, 2 decomposto), onde as arestas
  horizontais são laços. Isto é falha da medida, não do teorema de Kohel.
- **Limite.** Isto confere a implementação contra Kohel; não é resultado novo.

**B. Ressonância por q** (`experimentos/ressonancia-prevista-por-anel.js 3000`, saída
`experimentos/saidas/ressonancia-prevista-p3000.txt`). Quantidade: `rho(q,d) = q · freq(q | N_p)`, sobre primos
**ordinários** 5 < p ≤ 3000, `n` de 206 a 210 por linha; `d ∈ {−7,−8,−11,−19,−43}`, `q ∈ {2,3,5,7,11}`; curva
`y² = x³ + Ax + B` com o `j` dado (gêmea quadrática de `E/Q`; para `q` ímpar a gêmea muda `N_p` para `p+1+a_p`, e a
frequência esperada é a mesma por simetria `π → −π`: **argumento, não medido**).

- As 25 células ficam a no máximo 1,20 desvio padrão (`|medido − previsto| / desvio_padrao_aprox`, calculado sobre o arquivo de saída) da previsão `q(2q−3)/(q−1)²`, `q/(q²−1)` ou `q/(q−1)`.
- As 3 células com `(d/q) = 0` (`d=−8,q=2`; `d=−7,q=7`; `d=−11,q=11`) dão 2, 1,1 e 1,275, todas `> 1`, e a previsão
  é `q/(q−1)`: 2, 1,167 e 1,1.
- `j=0` e `j=1728` ficaram **fora** da tabela B: o `j` não determina a curva (4 e 6 gêmeas), e `rho` muda com a gêmea.

## 3. Hipótese, evidência e o que ela não faz

- **Hipótese (do argumento, não provada):** o Frobenius equidistribui em `(O_K/q)^*`. Ela entrega a trinca acima.
- **Evidência:** a tabela B, 25 células.
- **O que fica em aberto:** se `q | d`, o enunciado do lab (`rho > 1 ⇔ (d/q) = +1`) é contrariado pela medida
  (`rho = 2 > 1` com `(d/q) = 0`, em `d = −8, q = 2`), a menos que o lab restrinja `q ∤ d`. O texto legado que
  formula a Lei não foi relido neste turno; **não se sabe** se ele já exclui `q | d`.
- **Não é** prova, não é avanço, e a precedência não foi conferida.

## 4. Como reproduzir

```bash
node research/labs/curvas-elipticas-schoof/experimentos/ponte-isogenias.js 600 --json
node research/labs/curvas-elipticas-schoof/experimentos/ressonancia-prevista-por-anel.js 3000
```
