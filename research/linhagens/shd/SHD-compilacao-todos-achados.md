---
id: SHD-compilacao-todos-achados
tipo_documento: sintese.nota_tecnica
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
> - **origem legada:** `obsidian/brain/shared/teorias/compilacao_todos_achados.md`
> - **digest da origem:** `cbe9e902305f1576…`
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
# Todos os Achados: A Harmônica, os Primos e a Estrutura Primorial

> **Guilherme Farias Lima** — Universidade Federal do Pará
> Compilação — 2026-04-28

---

## 1. A Equação Central

$$\boxed{H(N) = 1 + \frac{1}{2} + \frac{1}{3} + \cdots + \frac{1}{N} \geq p \quad \iff \quad N \approx e^{\,p - \gamma}}$$

| $k$ | Primo $p$ | $N$ (exato) | $H(N)$ | Erro $H(N)-p$ | $N/e^p$ |
|-----|-----------|-------------|---------|---------------|---------|
| 1 | **2** | 4 | 2.083 | 8.3×10⁻² | 0.541 |
| 2 | **3** | 11 | 3.020 | 2.0×10⁻² | 0.548 |
| 3 | **5** | 83 | 5.002 | 2.1×10⁻³ | 0.559 |
| 4 | **7** | 616 | 7.001 | 1.3×10⁻³ | 0.562 |
| 5 | **11** | 33 617 | 11.00002 | 1.8×10⁻⁵ | **0.561459** |
| 6 | **13** | 248 397 | 13.00000 | 1.2×10⁻⁶ | **0.561459** |
| 7 | **17** | 13 562 027 | 17.00000 | 1.5×10⁻⁸ | **0.561459** |
| 8 | **19** | 100 210 581 | 19.00000 | 9.7×10⁻⁹ | **0.561459** |

A razão $N/e^p$ converge para $e^{-\gamma} = 0.561459\ldots$ — a constante de Mertens.

---

## 2. A Fórmula do Erro (Euler-Maclaurin)

$$H(N) = \ln(N) + \gamma + \frac{1}{2N} - \frac{1}{12N^2} + \frac{1}{120N^4} - \cdots$$

Os coeficientes são os **números de Bernoulli**. O primeiro termo $1/(2N)$ domina.

O $N$ exato é previsto pela fórmula com correção:

$$N = \text{menor inteiro onde } \ln(N) + \gamma + \frac{1}{2N} \geq p$$

Verificado com **100% de acerto** para os 8 primos testados.

---

## 3. Casas Decimais Corretas

$$\boxed{\text{Casas corretas} = \frac{p}{\ln(10)} \approx 0.4343 \times p}$$

| Primo | Casas | $0.4343 \times p$ |
|-------|-------|-------------------|
| 3 | 1.6 | 1.3 |
| 7 | 3.3 | 3.0 |
| 13 | 6.1 | 5.7 |
| 19 | 8.3 | 8.3 |

**Regra:** a cada $\Delta p = \ln(10) \approx 2.3$, ganha-se 1 casa decimal. Equivale a multiplicar $N$ por 10.

---

## 4. Os 5 Pilares Interligados

| Pilar | Símbolo | Papel |
|-------|---------|-------|
| **Inteiros** | $1, 2, 3, \ldots$ | Os termos da soma $H(N)$ |
| **Primos** | $2, 3, 5, 7, \ldots$ | Os valores que $H(N)$ atinge |
| **Logaritmo** $\ln$ | $H(N) \approx \ln(N)$ | A taxa de crescimento |
| **Número $e$** | $N \approx e^p$ | Quantos inteiros para atingir $p$ |
| **Euler-Mascheroni $\gamma$** | $0.5772\ldots$ | A calibração discreto↔contínuo |

---

## 5. Produto de Euler — Inteiros = Primos

$$\sum_{n=1}^{\infty} \frac{1}{n^s} = \prod_{p} \frac{1}{1-p^{-s}}$$

Soma sobre **inteiros** (aditivo) = Produto sobre **primos** (multiplicativo). Identidade exata.

---

## 6. Séries Geométricas de Cada Primo

$$S(p) = 1 + \frac{1}{p} + \frac{1}{p^2} + \cdots = \frac{p}{p-1}$$

- A série de $p$ **nunca alcança** o valor $p$ (exceto $p=2$, onde $2/(2-1) = 2$)
- Gap $= p - p/(p-1) \approx p$ para primos grandes
- **Mas multiplicadas** (Euler product), divergem: $\prod p/(p-1) \to \zeta(1) = \infty$
- Erro após $k$ termos: $1/(p^{k-1}(p-1))$

---

## 7. A Tríade: P#, N e $e^p$

Três quantidades com $\approx p/\ln(2)$ bits:

| Quantidade | Fórmula | Origem |
|-----------|---------|--------|
| $e^p$ | Exponencial pura | Referência |
| Primorial $P\#$ | $e^{\theta(p)} \approx e^p$ | Chebyshev ($\theta \to p$) |
| $N$ harmônico | $e^{p-\gamma}$ | Euler-Maclaurin |

### As razões

$$\frac{P\#}{e^p} = e^{\theta(p) - p} \to 1 \qquad \frac{N}{e^p} = e^{-\gamma} = 0.561459 \qquad \frac{P\#}{N} \to e^{\gamma} = 1.7811$$

> **O primorial é $e^\gamma \approx 1.78$ vezes maior que o $N$ harmônico.** A diferença em bits é constante: $\gamma/\ln(2) \approx 0.833$ bits.

### Conexão com "12 Bits"

- bits($P\#$) $= \theta(p)/\ln(2) \approx p/\ln(2)$
- bits($N$) $= (p-\gamma)/\ln(2) \approx p/\ln(2)$
- O primorial e o threshold harmônico têm **o mesmo tamanho em bits**, separados por $\gamma/\ln(2) \approx 0.833$ bits.

---

## 8. Tabela 4 = Produto de Euler Materializado

| Produto de Euler | Tabela 4 |
|-----------------|----------|
| Cada parêntese = série de um primo | Cada coluna = uma base primorial |
| Escolher termo de cada série | Escolher coeficiente de cada coluna |
| **Multiplicar** as escolhas | **Somar** as escolhas × base |
| Gera todos os inteiros | Gera todos os candidatos |
| Peso: $1/n$ | Peso: 1 (contagem) |

São dois **menus**: um multiplicativo (Euler), outro aditivo (Tabela 4). Mesma estrutura.

---

## 9. Motor dos Primos — A Operação Única

$$P_{k+1} = P_k \times \min\{m > 1 : \gcd(m, P_k) = 1\}$$

Uma operação recursiva que simultaneamente:
- **Descobre** $p_{k+1}$ (o menor coprimo)
- **Expande** o domínio por $\times p_{k+1}$
- **Filtra** $1/p_{k+1}$ do vazio

### Três taxas de decaimento

| O que decai | Taxa | Tipo |
|-------------|------|------|
| Fração do vazio $\varphi/P\#$ | $\sim e^{-\gamma}/\ln p$ | Logarítmica (lenta) |
| Fração QR (quadrados) | $1/2^{k-1}$ | Exponencial (rápida) |
| Zona segura $p^2/P\#$ | $\sim p^2/e^p$ | Super-exponencial |

---

## 10. Quadrados como Topos

- $p^2 \bmod 30 \in \{1, 19\}$ apenas (para $p > 5$)
- Quadrados ocupam $1/2^{k-1}$ dos spokes — decaimento exponencial
- A partir de $P_4\# = 210$, o quadrado do próximo primo fica **dentro** do domínio

---

## 11. A Circularidade de $p \approx \ln(N) + \gamma$

A fórmula é **teórica, não prática**:
- **Circular:** para encontrar $N$, preciso de $p$
- **Exponencialmente cara:** verificar custa $O(e^p)$ operações
- **Imprecisa:** $\ln(N)+\gamma$ dá um real, nem sempre arredonda para primo

Seu valor é **conceitual**: é o PNT ($\pi(N) \approx N/\ln N$) visto pelo espelho da harmônica.

---

## 12. A Grande Unificação

```
              INTEIROS (1, 2, 3, 4, ...)
                      │
                 soma 1/n
                      │
                      ↓
            HARMÔNICA H(N) = ln(N) + γ ←── LOGARITMO + γ
                      │
                 H(N) ≥ p
                      │
                      ↓
            N = e^{p-γ} ←── NÚMERO e + γ
                      │
            ┌─────────┴─────────┐
            ↓                   ↓
    PRIMOS (2,3,5,7...)    PRIMORIAL P# = e^{θ(p)}
            │                   │
            ↓                   ├── bits(P#) = p/ln(2) ← "12 Bits"
    EULER PRODUCT               │
    Π 1/(1-1/p^s)         TABELA 4 (coordenadas)
    = Σ 1/n^s                   │
            │              VAZIO φ/P# ~ e^{-γ}/ln(p)
            │                   │
            │              QUADRADOS: 1/2^{k-1} dos spokes
            │                   │
            └───── P#/N → e^γ ──┘
                 ≈ 1.7811
```

> **Tudo é $e^\gamma$.** A razão entre o primorial e o threshold harmônico, a constante de Mertens, o fator que separa o discreto do contínuo — tudo converge para $e^{0.5772} = 1.7811$.
