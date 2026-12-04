---
id: research.labs.curvas-elipticas-schoof.ponte-inversivel-2026-12-03
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-03
atualizado_em: 2026-12-03
---

# Ponte com inverso: curva `E/Q` de condutor primo ↔ `p` ↔ grafo supersingular

Rascunho, sem parecer (`AGENTS.md` §2.5). **Instrumento**: a ponte é a *método dos grafos* de Mestre e o grafo de
Pizer (Brandt), já na literatura `[NÃO LIDO — só trecho de busca: Wikipedia, Supersingular isogeny graph; Pizer 1990
não aberto]`. Não é avanço. O vulcão de [[research/labs/curvas-elipticas-schoof/ponte-isogenias-2026-12-03.md]]
**não tem inverso** (o grafo de `p` é o mesmo para toda `E`); este tem.

## 1. A ponte

- `E/Q` de condutor primo `p` → `p` (o condutor) → `X_p`: vértices = `j` supersingulares em `F_{p²}`, aresta `j → j'` com
  multiplicidade das raízes de `Φ_2(j,Y)`.
- `X_p → E`: os autovalores de `X_p` são `3` e os `a_2` das newforms de nível `p`; `a_2(E)` é um deles.
- `X_p → p`: pelo polinômio característico (T2 abaixo).

## 2. Medidas

`node research/labs/curvas-elipticas-schoof/experimentos/grafo-supersingular-inverso.js 200`, saída em
`experimentos/saidas/grafo-supersingular-p200.txt`. Primos `5 ≤ p ≤ 200` (44 grafos).

- **T1.** Em 11 de 11 curvas testadas (condutores 11, 17, 19, 37 ×2, 43, 53, 61, 79, 83, 89), `a_2(E)` é raiz do
  polinômio característico de `X_p`. Controle cruzado: a mesma curva contra `X_p` com `p` diferente dá raiz em 53 de 451
  pares (≈11,8 %). O teste usa só `ℓ=2`: 11 acertos em 11 contra ≈11,8 % de acaso é forte, mas **não identifica**
  `E`; para isso seriam precisos vários `ℓ` (multiplicidade um forte). Os modelos das curvas vieram de memória: o acerto
  é a verificação do modelo, não o contrário.
- **T2.** Polinômio característico de `X_p` igual para primos distintos: `p ∈ {5, 7, 13}` (um vértice, só `x−3`). Para
  `17 ≤ p ≤ 200`, o polinômio característico é **injetivo** nos primos testados. Empírico, sem prova, e `200` é o teto.

## 3. O que o inverso é e não é

- `p → X_p → p`: inverso empírico para `17 ≤ p ≤ 200`. Para `p` pequeno colide.
- `E → p`: o condutor, exato.
- `X_p → E`: só a classe de `a_2`. Recuperar `E` pede `Φ_ℓ` para `ℓ > 2`, não implementado.
- Cobre `E/Q` de **condutor primo**. Um primo `p` pode ter zero ou várias curvas de condutor `p`.

## 4. Reproduzir

```bash
node research/labs/curvas-elipticas-schoof/experimentos/grafo-supersingular-inverso.js 200
```
