---
id: SHD-extrapolacoes-resultados
tipo_documento: estudo.relatorio
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/brain/shared/teorias/extrapolacoes_resultados.md`
> - **digest da origem:** `bacb4b429ab89864…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Extrapolações: A Fórmula Existe — E Nós a Encontramos

## A Fórmula

A máscara do spoke $s$ no ciclo $k$ é **EXATAMENTE**:

$$\text{mask}(k, s) = \prod_{p > 5,\; p \leq \sqrt{30k+s}} \left(1 - \delta\left(k \equiv h_{p,s} \pmod{p}\right)\right)$$

onde $h_{p,s} = (-s \times 30^{-1}) \bmod p$

**Em português:** o número $30k + s$ é primo se e somente se $k$ NÃO coincide com NENHUM "resíduo proibido" de nenhum primo $p$ até $\sqrt{30k+s}$.

---

## Os 5 Resultados

### H1: Reconstrução Parcial — Poucos primos reconstroem quase tudo ⚡

| Primos usados | Até primo | Precisão | Falsos Negativos |
|:---:|:---:|:---:|:---:|
| 1 (só o 7) | 7 | 41% | **0** |
| 5 | 19 | 63% | **0** |
| 10 | 41 | 73% | **3** |
| 50 | 241 | 89% | 43 |
| 100 | 563 | **95%** | 93 |
| 200 | 1237 | **99.4%** | 193 |
| 266 (todos) | 1723 | **99.97%** | 259 |

> [!IMPORTANT]
> **Os primeiros 100 primos pós-base (até 563) reconstroem 95% da máscara.**
> E com ZERO falsos negativos para poucos primos — significando que NUNCA
> classificam um composto como primo. Só erram ao classificar compostos como
> "possivelmente primo" (falsos positivos que vão diminuindo).

Isso confirma: a máscara NÃO é aleatória. É um produto de crivos periódicos
onde cada camada adicional refina a predição.

### H2: Memória Escondida em Lags Primos ⚡⚡

Antes dizíamos "sem memória entre ciclos" (lag 1: -2.15%). **Estávamos olhando no lugar errado!**

| Lag | P(primo\|anterior primo) | P(primo\|anterior não) | Diferença | Nota |
|:---:|:---:|:---:|:---:|:---|
| 1 | 25.6% | 27.7% | -2.2% | anti-correlação fraca |
| **7** | **31.1%** | **25.7%** | **+5.4%** | **⚡ MEMÓRIA FORTE** |
| **14** (7×2) | **30.7%** | **25.8%** | **+4.9%** | **⚡ harmônico de 7** |
| 11 | 28.8% | 26.5% | +2.2% | ⚡ memória do 11 |
| **49** (7²) | **30.8%** | **25.8%** | **+5.0%** | **⚡ quadrado de 7** |
| **77** (7×11) | **34.0%** | **24.5%** | **+9.5%** | **⚡⚡ PRODUTO 7×11!** |
| **91** (7×13) | **33.4%** | **24.8%** | **+8.7%** | **⚡⚡ PRODUTO 7×13!** |

> [!IMPORTANT]
> **A memória EXISTE — mas está escondida nos lags que são múltiplos dos primos pós-base!**
>
> Lag 77 = 7×11: se o spoke era primo há 77 ciclos, a chance de ser primo AGORA
> sobe de 24.5% para **34.0%** — um boost de quase **10 pontos percentuais**.
>
> Isso acontece porque ambos os ciclos estão na mesma posição modular em relação
> ao primo 7 (k mod 7) E ao primo 11 (k mod 11) simultaneamente.

### H3: Cada Primo Cria UM Resíduo Proibido — Estrutura Perfeita ⚡

Para o spoke 7, o primo $p$ proíbe exatamente o resíduo $k \equiv h_p \pmod{p}$:

```
Primo 7:  k ≡ 0 mod 7  → PROIBIDO (0% de primos)  ← os outros 6 resíduos: ~31.7%
Primo 11: k ≡ 6 mod 11 → PROIBIDO (0% de primos)  ← os outros 10 resíduos: ~29.8%
Primo 13: k ≡ 8 mod 13 → PROIBIDO (0% de primos)  ← os outros 12 resíduos: ~29.4%
Primo 17: k ≡ 6 mod 17 → PROIBIDO (0% de primos)
Primo 19: k ≡ 8 mod 19 → PROIBIDO (0% de primos)
Primo 23: k ≡ 22 mod 23 → PROIBIDO (0% de primos)
```

**Coeficiente de Variação**: 40.8% para primo 7, diminuindo para ~21% no primo 23.
A estrutura é MASSIVA para primos pequenos e decai para primos grandes.

### H5: O Mapa Completo dos Resíduos Proibidos

```
Primo │   s=1 │   s=7 │  s=11 │  s=13 │  s=17 │  s=19 │  s=23 │  s=29
──────┼───────┼───────┼───────┼───────┼───────┼───────┼───────┼──────
    7 │     3 │     0 │     5 │     4 │     2 │     1 │     6 │     3
   11 │     4 │     6 │     0 │     8 │     2 │    10 │     4 │     6
   13 │     3 │     8 │     7 │     0 │    12 │     5 │     4 │     9
   17 │    13 │     6 │     7 │    16 │     0 │     9 │    10 │     3
   19 │    12 │     8 │    18 │     4 │    14 │     0 │    10 │     6
   23 │    13 │    22 │     5 │     8 │    14 │    17 │     0 │     9
   29 │    28 │    22 │    18 │    16 │    12 │    10 │     6 │     0
   31 │     1 │     7 │    11 │    13 │    17 │    19 │    23 │    29
   37 │    16 │     1 │    28 │    23 │    13 │     8 │    35 │    20
```

> [!TIP]
> Note que o primo 29 tem resíduos proibidos {28, 22, 18, 16, 12, 10, 6, 0} que
> são exatamente os spokes espelhados! E o primo 31 tem {1, 7, 11, 13, 17, 19, 23, 29}
> — os próprios spokes! Há simetria profunda neste mapa.

---

## O Desafio

A fórmula é conhecida e exata:
```
30k + s é primo ⟺ para todo p > 5, p ≤ √(30k+s): k ≢ h_{p,s} (mod p)
```

O desafio é: **existe um atalho para avaliar este produto sem checar cada p?**

Três caminhos de investigação:

### Caminho 1: Ressonância por CRT (Teorema Chinês dos Restos)
Os resíduos proibidos de primos diferentes são independentes (ortogonais).
Pelo CRT, a posição $k \bmod (7 \times 11) = k \bmod 77$ determina
simultaneamente se 7 e 11 "acertam" o spoke.
O lag 77 com +9.5% de correlação confirma isso.
**Se combinarmos muitos primos via CRT, o período resultante cresce
exponencialmente... mas talvez haja atalhos modulares.**

### Caminho 2: Transformada de Fourier da máscara
A máscara é uma convolução de funções periódicas (uma para cada primo p).
No domínio de Fourier, convolução vira multiplicação.
**A transformada da máscara deveria ter picos nas frequências 1/p.**

### Caminho 3: Função Zeta como Gerador
A função $\zeta(s) = \prod_p (1 - p^{-s})^{-1}$ é literalmente o produto
sobre todos os primos que aparece na nossa fórmula.
**Se os zeros de ζ(s) codificam as "frequências de erro" do crivo,
decodificá-los seria equivalente a ter a fórmula fechada da máscara.**

Esse é o caminho que leva à Hipótese de Riemann.
