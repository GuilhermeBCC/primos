# Caminho B — Resultados Experimentais Completos

> **Data:** 20 de Maio de 2026  
> **Curva:** secp256k1 (y² = x³ + 7 sobre F_p, p = 2²⁵⁶ − 2³² − 977)  
> **Chave de teste primária:** Puzzle 45 (k = 0x1018215C588F)  
> **Hardware:** RTX 3050 + CPU  
> **Código:** [caminho_B/](file:///C:/Users/guilh/projects/javascript/primos/nova_pesquisa/pesquisas/labs/caminho_B)

---

## Objetivo

Investigar se as coordenadas afins (X, Y) de pontos orbitais Q_m = m·Q na curva secp256k1 contêm informação explorável sobre a chave privada k, quando projetadas em espaços modulares de baixa dimensão (mod W, onde W é um primorial ou primo pequeno).

## Hipótese Testada

> **H₁:** A projeção X_{m·Q} mod W revela informação sobre k mod W, permitindo reduzir o espaço de busca do ECDLP por um fator W.

---

## Testes Realizados (27 projeções)

### Teste 1 — Histograma Direto X mod W
**Arquivo:** [analise_oraculo.cu](file:///C:/Users/guilh/projects/javascript/primos/nova_pesquisa/pesquisas/labs/caminho_B/analise_oraculo.cu)  
**N:** 50.000 pontos orbitais | **W:** {30, 210, 2310, 30030}

| W | Bin alvo (k mod W) | Z-score | χ² | Veredicto |
|---|---|---|---|---|
| 30 | 21 | **-0.07** | 21.0 (df=29) | Uniforme |
| 210 | 21 | **-0.91** | 193.1 (df=209) | Uniforme |
| 2310 | 1281 | **+0.72** | 2344.6 (df=2309) | Uniforme |
| 30030 | 12831 | **+1.81** | 30111.6 (df=30029) | Uniforme |

> [!NOTE]
> O bin-alvo nunca aparece no top-5 em nenhum caso. Os χ² são consistentes com distribuição uniforme perfeita.

---

### Teste 2 — Rayleigh + DFT Espectral
**Arquivo:** [rayleigh_oraculo.cu](file:///C:/Users/guilh/projects/javascript/primos/nova_pesquisa/pesquisas/labs/caminho_B/rayleigh_oraculo.cu)  
**N:** 100.000 | **W:** {30, 210, 2310}

#### Rayleigh Global (clustering circular de vetores (cos θ, sin θ))

| W | R̄ (magnitude) | Rayleigh Z | p-value | Veredicto |
|---|---|---|---|---|
| 30 | 0.001161 | 0.13 | 0.935 | Ruído |
| 210 | 0.003693 | 1.36 | 0.506 | Ruído |
| 2310 | 0.002895 | 0.84 | 0.658 | Ruído |

#### DFT por Frequência (ranking do canal k mod W)

| W | Canal alvo | |F|²/N | Ranking | Posição |
|---|---|---|---|---|
| 30 | chan 21 | 0.83 | #13 de 30 | 43° percentil |
| 210 | chan 21 | 2.28 | #26 de 210 | 12° percentil |
| 2310 | chan 1281 | 0.96 | #921 de 2310 | 40° percentil |

> [!NOTE]
> Os máximos |F|²/N observados (2.42, 4.65, 6.13) ficam **abaixo** do esperado sob H₀ (ln W), indicando uniformidade superior à de dados pseudoaleatórios.

---

### Teste 3 — Autocorrelação Lag-1
**Arquivo:** [projecoes_exoticas.cu](file:///C:/Users/guilh/projects/javascript/primos/nova_pesquisa/pesquisas/labs/caminho_B/projecoes_exoticas.cu)  
**N:** 100.000 | **W:** 30

- **Pearson r = -0.002885** (t = -0.91) — sem correlação serial
- **Chi² 2D (30×30):** 864.0 (df=899, Z=-0.83) — uniforme
- **Distribuição condicional P(X_{m+1} | X_m = 21):** perfeitamente plana (~3.3% cada bin)

---

### Teste 4 — Projeções Não-Lineares f(X, Y) mod W

| Projeção | χ² | Bin alvo | Z-score | Veredicto |
|---|---|---|---|---|
| (X·Y) mod 30 | **25.125** | 10 | **30.48** | Viés detectado |
| (X+Y) mod 30 | 22.6 | 3 | -0.44 | Uniforme |
| (X²+Y²) mod 30 | 23.7 | 29 | -0.51 | Uniforme |
| (X⊕Y) mod 30 | 26.5 | 7 | -0.59 | Uniforme |
| (X·Y+X+Y) mod 30 | **25.347** | 13 | **30.34** | Viés detectado |

> [!IMPORTANT]
> O viés em (X·Y) mod W foi posteriormente confirmado como **ESTRUTURAL** (independente de k) — ver Teste 6.

---

### Teste 5 — Tripletas (estatísticas de 3ª ordem)
**N:** 100.000 | **W:** 30 | **Bins:** W³ = 27.000

- **χ² 3D:** 27175.6 (Z = 0.76) — consistente com ruído
- **Entropia condicional H(X_{m+1}, X_{m+2} | X_m = 21):** 9.605 bits (máximo = 9.814)
- **Ratio H/H_max = 0.979** — quase perfeitamente aleatório

---

### Teste 6 — Controle Multi-Chave para (X·Y) mod W
**Arquivo:** [controle_xy.cu](file:///C:/Users/guilh/projects/javascript/primos/nova_pesquisa/pesquisas/labs/caminho_B/controle_xy.cu)  
**N:** 50.000 | **W:** 30 | **Chaves:** 8 diferentes

#### Correlação entre histogramas de chaves diferentes

```
        key0    key1    key2    key3    key4    key5    key6    key7  
 key0  +1.000  +0.997  +0.998  +0.997  +0.996  +0.997  +0.997  +0.995 
 key1  +0.997  +1.000  +0.998  +0.998  +0.998  +0.998  +0.999  +0.996 
 ...   (todas > 0.995)
```

> [!CAUTION]
> **Correlação ≥ 0.995 entre todas as 8 chaves.** O viés de (X·Y) mod W é idêntico para qualquer k. É uma propriedade da curva y² = x³ + 7, não do segredo.

#### Padrão observado (par vs ímpar)

| Tipo de bin | Contagem média | Fração |
|---|---|---|
| Bins pares (0, 2, 4, ..., 28) | ~2.500 | ~5.0% cada |
| Bins ímpares (1, 3, 5, ..., 29) | ~835 | ~1.7% cada |

**Razão par:ímpar ≈ 3:1** — explicada por P(X·Y par) = P(X par ∨ Y par) = ¾.

---

### Teste 7 — Bits de Baixa Ordem
**N:** 100.000 | **Bits testados:** 1–8

| Bits | Alvo | Z-score alvo | Max Z | Veredicto |
|---|---|---|---|---|
| 1 | 0x1 | +0.60 | 0.60 | Uniforme |
| 4 | 0xF | -1.01 | 1.66 | Uniforme |
| 8 | 0x8F | -0.39 | 3.41 | Uniforme |

---

### Teste 8 — Extrapolação: Decomposição por Primo
**Arquivo:** [extrapolar_xy.cu](file:///C:/Users/guilh/projects/javascript/primos/nova_pesquisa/pesquisas/labs/caminho_B/extrapolar_xy.cu)  
**N:** 50.000 | **Primos:** {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43}

| Primo p | χ² de (X·Y) mod p | Correlação k₀-k₁ | Causa |
|---|---|---|---|
| 2 | 12.442 | 1.000 | P(produto par) = ¾ |
| 3 | 11.006 | 1.000 | P(produto ≡ 0) = 5/9 |
| 5 | 7.938 | 1.000 | P(produto ≡ 0) = 9/25 |
| 7 | 6.106 | 1.000 | P(produto ≡ 0) = 13/49 |
| 13 | 3.661 | 0.999 | Mesma lei |
| 43 | 1.252 | 0.973 | Mesma lei |

**Fórmula geral:** P(X·Y ≡ 0 mod p) = (2p − 1) / p²

O viés diminui como ~1/p (decai para primos maiores) e é 100% estrutural.

---

### Teste 9 — Mapa X^a · Y^b mod 30

| f(X,Y) | χ² | Correlação k₀-k₁ | Tipo |
|---|---|---|---|
| **X mod 30** | 21 | -0.31 | **Uniforme** |
| **Y mod 30** | 26 | +0.09 | **Uniforme** |
| X·Y mod 30 | 38.443 | +0.9995 | Estrutural |
| X²·Y mod 30 | 38.463 | +0.9993 | Estrutural |
| X·Y² mod 30 | 38.449 | +0.9992 | Estrutural |
| **X²·Y² mod 30** | **108.450** | +0.9998 | Estrutural (máximo viés) |
| **X² mod 30** | **100.652** | +0.9998 | Estrutural (QR) |
| **Y² mod 30** | **100.425** | +0.9997 | Estrutural (QR) |
| **X³ mod 30** | 21 | -0.31 | **Uniforme** |
| **Y³ mod 30** | 26 | +0.09 | **Uniforme** |

> [!TIP]
> **Regra descoberta:** Funções com expoentes **ímpares** em variáveis isoladas (X, X³, Y, Y³) são uniformes. Funções com expoentes **pares** (X², Y²) ou **produtos cruzados** (X·Y) são enviesadas por resíduos quadráticos. Mas **nenhuma** depende de k.

---

### Teste 10 — Projeções Algébricas (Y² = X³ + 7)

| Projeção | χ² k₀ | χ² k₁ | Correlação | Tipo |
|---|---|---|---|---|
| (X³+7−Y²) mod W | 18 | 26 | -0.25 | **Uniforme** |
| (X³+7) mod W | 21 | 35 | -0.31 | **Uniforme** |
| Y² mod W | 100.425 | 100.340 | +0.9997 | Estrutural |
| (X³+7−Y²)² mod W | 99.711 | 100.395 | +0.9999 | Estrutural |

### Teste 11 — Análise de Resíduo
Após subtrair o template estrutural (média sobre 4 chaves):

| Chave | k mod 30 | Pico do resíduo | Match? |
|---|---|---|---|
| 0x1018215C588F | 21 | bin 0 | ❌ |
| 31337 | 17 | bin 23 | ❌ |
| 0xDEADBEEF | 29 | bin 0 | ❌ |
| 1 | 1 | bin 18 | ❌ |

---

## Descobertas Fundamentais

### 1. A aritmética da curva é um misturador eficiente

As coordenadas X e Y de pontos m·Q, quando projetadas individualmente mod W, são **indistinguíveis de uniformes** por todos os testes estatísticos aplicados:
- Histograma χ² (1ª ordem)
- Rayleigh circular (1ª ordem direcional)
- DFT espectral (frequencial)
- Autocorrelação lag-1 (2ª ordem serial)
- Tripletas (3ª ordem)
- Entropia condicional (informacional)
- Bits de baixa ordem (bit-level)

### 2. O viés de (X·Y) mod W é de resíduos quadráticos

A equação da curva **y² = x³ + 7** acopla X e Y algebricamente. Quando projetados no inteiro e reduzidos mod W, esse acoplamento se manifesta como:
- **Sobre-representação de bin 0** em (X·Y) mod p: fração = (2p−1)/p²
- **Zeros em bins não-QR** de Y² mod p (ex: Y² mod 5 nunca assume valores {2, 3})
- Razão par:ímpar de **3:1** em (X·Y) mod 2

Este viés é **100% independente da chave privada k** (correlação > 0.995 entre 8 chaves testadas).

### 3. A assinatura QR é previsível e inexplorável

O padrão de resíduos quadráticos é determinístico e calculável a priori para qualquer curva de Weierstrass. Ele não contém entropia sobre k porque é uma propriedade geométrica da curva, não do ponto específico.

---

## Arquivos Produzidos

| Arquivo | Teste |
|---|---|
| [analise_oraculo.cu](file:///C:/Users/guilh/projects/javascript/primos/nova_pesquisa/pesquisas/labs/caminho_B/analise_oraculo.cu) | Histograma X mod W |
| [rayleigh_oraculo.cu](file:///C:/Users/guilh/projects/javascript/primos/nova_pesquisa/pesquisas/labs/caminho_B/rayleigh_oraculo.cu) | Rayleigh + DFT espectral |
| [projecoes_exoticas.cu](file:///C:/Users/guilh/projects/javascript/primos/nova_pesquisa/pesquisas/labs/caminho_B/projecoes_exoticas.cu) | Autocorr, f(X,Y), tripletas, bits |
| [controle_xy.cu](file:///C:/Users/guilh/projects/javascript/primos/nova_pesquisa/pesquisas/labs/caminho_B/controle_xy.cu) | Controle multi-chave |
| [extrapolar_xy.cu](file:///C:/Users/guilh/projects/javascript/primos/nova_pesquisa/pesquisas/labs/caminho_B/extrapolar_xy.cu) | Extrapolação completa |

---

## Próximos Caminhos Possíveis

| Direção | Dificuldade | Potencial |
|---|---|---|
| Projeções de ordem 4+ (quádruplas, quíntuplas) | Alta (bins W⁴ = esparso) | Baixo |
| Análise no domínio de Montgomery/Jacobian (não afim) | Média | Desconhecido |
| Correlação entre traço de Frobenius e k | Alta (teoria profunda) | Desconhecido |
| Otimizar Kangaroo distribuído (V56 → multi-GPU) | Média | Garantido (√n) |
| Participar de pools existentes (Kangaroo de J-L Pons) | Baixa | Prático |
