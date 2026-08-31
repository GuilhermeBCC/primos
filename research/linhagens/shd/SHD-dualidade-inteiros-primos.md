---
id: SHD-dualidade-inteiros-primos
tipo_documento: formal.modelo_teorico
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
> - **origem legada:** `obsidian/brain/shared/teorias/dualidade_inteiros_primos.md`
> - **digest da origem:** `5d4976f783216519…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `tese_argumentativa`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: investigacao_inteiros_primos.js

---
# A Dualidade Inteiros ↔ Primos

> **Investigação derivada do Produto de Euler** — 2026-04-28
> Script: [investigacao_inteiros_primos.js](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/investigacao_inteiros_primos.js)

---

## A Hipótese

> "Sabendo uma quantidade de números inteiros, é possível chegar a qualquer primo."

Essa hipótese está **correta** — e é uma consequência direta do Produto de Euler. Mais precisamente:

$$\boxed{\text{Com os inteiros } 1, 2, \ldots, N \text{ conhecemos TODOS os primos até } N^2}$$

---

## A Identidade Fundamental

O Produto de Euler é uma **identidade exata**, não uma aproximação:

$$\underbrace{\sum_{n=1}^{\infty} \frac{1}{n^s}}_{\text{TODOS os inteiros}} = \underbrace{\prod_{p \text{ primo}} \frac{1}{1 - p^{-s}}}_{\text{TODOS os primos}}$$

O lado esquerdo é uma **soma** (estrutura aditiva). O lado direito é um **produto** (estrutura multiplicativa). São a mesma coisa.

### Verificação Numérica

| $s$ | $N$ inteiros | $\sum 1/n^s$ | $\prod 1/(1-p^{-s})$ | Erro |
|-----|-------------|-------------|----------------------|------|
| 2 | 1000 | 1.6439345667 | 1.6439345667 | 0.000001% |
| 2 | 5000 | 1.6447340710 | 1.6447340710 | 0.000000% |
| 3 | 5000 | 1.2020569024 | 1.2020569024 | 0.000000% |

A soma sobre inteiros e o produto sobre primos convergem para o **mesmo valor** exato. ✅

---

## Direção 1: Inteiros → Primos

### 1.1. O Ganho Quadrático

Com os inteiros $1, 2, \ldots, N$, podemos:
- **Provar** todos os primos até $N^2$ (porque um composto $\leq N^2$ tem fator $\leq N$)
- **Contar** $\pi(N^2)$ primos exatamente

| $N$ inteiros | Primos provados | Maior primo | Ganho |
|-------------|-----------------|-------------|-------|
| 5 | 9 | 23 | $23/5 = 4.6\times$ |
| 10 | 25 | 97 | $97/10 = 9.7\times$ |
| 50 | 367 | 2477 | $2477/50 = 49.5\times$ |
| 100 | 1229 | 9973 | $9973/100 = 99.7\times$ |

> **Com $N$ inteiros, alcançamos ~$N\times$ mais primos.** O ganho é linear em $N$.

### 1.2. Três Funções que Extraem Primos dos Inteiros

| Função | Definição | O que faz |
|--------|-----------|-----------|
| **Crivo** | Eliminar múltiplos | Revela primos por exclusão |
| **Möbius** $\mu(n)$ | $(-1)^k$ se $n = p_1 \cdots p_k$, 0 se $p^2 \mid n$ | Reconstrói $1/\zeta(s) = \prod(1-p^{-s})$ |
| **Von Mangoldt** $\Lambda(n)$ | $\ln p$ se $n = p^k$, 0 senão | "Pesca" primos e potências nos inteiros |

A inversão de Möbius verificada:

$$\sum_{n=1}^{1000} \frac{\mu(n)}{n^2} = 0.6079271019 \approx \frac{6}{\pi^2} = \frac{1}{\zeta(2)} \quad ✅$$

### 1.3. A Fórmula Auto-Referencial (nossa descoberta)

$$p_{k+1} = \min\{m > 1 : \gcd(m, P_k\#) = 1\}$$

O primorial (produto de inteiros primos) **descobre** o próximo primo como seu menor coprimo. Não precisa "saber" os primos — os inteiros contêm a informação.

---

## Direção 2: Primos → Inteiros

### 2.1. Cada Inteiro = Uma Coordenada no Espaço dos Primos

Pelo TFA, todo inteiro é um ponto no espaço $\mathbb{N}^{\infty}$ dos expoentes:

$$n = 2^{a_1} \times 3^{a_2} \times 5^{a_3} \times 7^{a_4} \times \cdots \quad \longleftrightarrow \quad (a_1, a_2, a_3, a_4, \ldots)$$

| Inteiro | Fatoração | Coordenada | Série geométrica |
|---------|-----------|------------|-----------------|
| 1 | 1 | (0,0,0,...) | termo constante |
| 6 | 2 × 3 | (1,1,0,...) | termo 1 de série(2) × termo 1 de série(3) |
| 12 | 2² × 3 | (2,1,0,...) | termo 2 de série(2) × termo 1 de série(3) |
| 30 | 2×3×5 | (1,1,1,...) | termo 1 de cada série |
| 210 | 2×3×5×7 | (1,1,1,1,...) | primeiro termo de 4 séries |

> **A Tabela 4 é exatamente este espaço de coordenadas!**
> Cada coluna corresponde a um primo (um eixo). Cada coeficiente é o "dígito" nesse eixo.

### 2.2. Os Primorials São os "Vértices Unitários"

Os primorials $P_k\# = 2 \times 3 \times \cdots \times p_k$ são os inteiros com coordenada $(1, 1, 1, \ldots, 1, 0, 0, \ldots)$ — exatamente **um** de cada primo até $p_k$. São os "cubos unitários" do espaço de expoentes.

---

## A Síntese: A Mesma Entidade, Dois Ângulos

```
                    INTEIROS                          PRIMOS
                    ────────                          ──────
                    
Vista:              Aditiva                           Multiplicativa
                    1, 2, 3, 4, 5, 6, ...             2, 3, 5, 7, 11, ...
                    
Operação:           Soma (Σ 1/n^s)                    Produto (Π 1/(1-p^{-s}))
                    
Espaço:             Reta numérica                     Eixos independentes
                    
Informação:         Cada n ocupa 1/n do               Cada p filtra 1/p dos
                    espaço total                      candidatos
                    
Euler:              SOMA = PRODUTO
                    
Conclusão:          São a MESMA coisa.
                    Os inteiros são os primos vistos aditivamente.
                    Os primos são os inteiros vistos multiplicativamente.
```

### A Frase Final

> **Os primos não estão "escondidos" nos inteiros. Os inteiros SÃO os primos — reembalados pela multiplicação.**
>
> A soma $1 + 1/2 + 1/3 + 1/4 + \cdots$ e o produto $(1+1/2+1/4+\cdots)(1+1/3+1/9+\cdots)(1+1/5+\cdots)\cdots$ são a **mesma soma** reorganizada.
>
> O Produto de Euler não "conecta" dois mundos — ele mostra que **existe apenas um.**

---

## Conexão com a Pesquisa

| Descoberta anterior | Como se encaixa |
|--------------------|----------------|
| **Tabela 4** | É o espaço de coordenadas (cada coluna = um eixo primo) |
| **Série geométrica** | Cada fator do Euler product = uma coluna da Tabela 4 |
| **Cascata** | Materializa o produto de Euler nível a nível |
| **Quadrados como topos** | Ocupam $1/2^{k-1}$ das coordenadas — pontos especiais no espaço |
| **Fórmula auto-referencial** | O espaço se auto-expande, adicionando eixos |
| **Motor dos primos** | A operação $\gcd(m, P\#) = 1$ navega o espaço de Euler |

---

## Referências

- [investigacao_inteiros_primos.js](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/investigacao_inteiros_primos.js) — Script de verificação
- [serie_geometrica_primorial.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/teorias/descobertas/serie_geometrica_primorial.md) — Isomorfia série ↔ cascata
- [sintese_motor_primos.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/teorias/descobertas/sintese_motor_primos.md) — O Motor dos Primos
- [formulas_bases_primoriais.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/teorias/descobertas/formulas_bases_primoriais.md) — Fórmula auto-referencial
