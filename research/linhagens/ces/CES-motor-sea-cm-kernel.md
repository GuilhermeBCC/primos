---
id: CES-motor-sea-cm-kernel
tipo_documento: sintese.nota_tecnica
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/curvas_elipticas_schoof/MOTOR_SEA_CM_KERNEL.md`
> - **digest da origem:** `4bbeb474393d742d…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** corpo cita 7 artefatos distintos — provável documento de índice/agregação, não claim único; releitura por seção é necessária antes de classificar sub-afirmações

---
# Motor SEA (Schoof-Elkies-Atkin) com Kernel CM
## Pesquisa: `curvas_elipticas_schoof` — Maio 2026

---

## 1. Objetivo

Implementar o algoritmo **Schoof-Elkies-Atkin (SEA)** para contagem de pontos em curvas elípticas sobre corpos finitos $\mathbb{F}_p$, com uma **nova otimização baseada na multiplicação complexa (CM)** para curvas $j=0$ ($y^2 = x^3 + b$). O objetivo final é contar os pontos da **secp256k1** (256 bits) em **tempo polinomial** sem dependências externas de álgebra simbólica.

### Cronologia

| Marco | Data | Resultado |
|-------|------|-----------|
| Schoof puro (Python) | 18-20 Mai | ✅ secp256k1 em ~6h, 26/26 primes CRT |
| Schoof + FLINT (C++) | 21-22 Mai | ✅ secp256k1 em ~8min, FFT poly arithmetic |
| **SEA + CM Kernel** | **23 Mai** | ✅ **secp256k1 em 265s**, Elkies 12 primes em 1.19s |

---

## 2. A Ideia Matemática Central

### 2.1 O Problema

No algoritmo de Schoof, para cada primo $\ell$, precisamos calcular o Frobenius $\phi(P) = (x^p, y^p)$ **módulo** o polinômio de divisão $\psi_\ell(x)$, que tem grau $(\ell^2-1)/2$.

Para $\ell = 103$, isso significa aritmética polinomial módulo um polinômio de **grau 5304** com coeficientes de 256 bits. A operação dominante $x^p \bmod \psi_\ell$ requer $\sim 256$ elevações ao quadrado de polinômios de grau 5304 — dezenas de segundos mesmo com FFT.

### 2.2 A Solução Elkies

Se $\ell$ é **Elkies** (a equação $\phi^2 + [q]\equiv [t]\phi$ tem raízes em $\mathbb{F}_\ell$), existe um polinômio **kernel** $h(x)$ de grau $(\ell-1)/2$ que divide $\psi_\ell$, e podemos trabalhar módulo $h$ em vez de $\psi_\ell$.

Para $\ell = 103$: grau 51 em vez de 5304. **Redução de $\sim 100\times$ no tamanho.**

### 2.3 A Inovação: Kernel via CM para j=0

O método clássico SEA usa **polinômios modulares** $\Phi_\ell(X,Y)$ (arquivos enormes) para calcular $h(x)$. Nossa abordagem é diferente:

> **Para curvas $j=0$ com $p \equiv 1 \pmod{3}$, o endomorfismo CM $[\omega]: (x,y) \mapsto (\zeta_3 x, y)$ permite calcular $h(x)$ DIRETAMENTE, sem $\Phi_\ell$.**

#### Algoritmo

1. **Decompor $\ell$** no anel de Eisenstein: encontrar $a, b$ com $a^2 - ab + b^2 = \ell$
   - Chamamos $\pi = a + b\zeta_3$ (elemento de norma $\ell$)

2. **Construir a equação kernel**: Os pontos $P$ no kernel satisfazem $[a]P + [b][\omega]P = \mathcal{O}$, o que implica:
$$x([a]P) = x([b][\omega]P) = x([b]({\zeta_3 x}, y))$$

3. **Calcular $K(x)$**: Usando os polinômios de divisão $\psi_n$ (apenas até $n = \max(|a|, |b|) + 1$, que é **pequeno**):
$$K(x) = \text{num}_a(x) \cdot \text{den}_{b,\zeta}(x) - \text{num}_{b,\zeta}(x) \cdot \text{den}_a(x)$$

4. **Extrair o kernel correto**: $K(x)$ contém o kernel de $\pi$ MAS TAMBÉM o kernel do conjugado $\bar{\pi}$ (norma $\ell' = a^2 + ab + b^2 \neq \ell$). A extração correta é:
$$h(x) = \gcd(K(x),\ \psi_\ell(x))$$
   Isso funciona porque $h | \psi_\ell$ mas o kernel conjugado **não** divide $\psi_\ell$.

5. **Verificar**: $h(x)$ tem grau exatamente $(\ell-1)/2$ e $h | \psi_\ell$.

### 2.4 Por Que Funciona

A equação $x([a]P) = x([b][\omega]P)$ tem duas soluções geométricas:

| Caso | Equação | Endomorfismo | Norma |
|------|---------|-------------|-------|
| $[a]P = [b][\omega]P$ | Kernel de $[a - b\omega]$ | Conjugado $\bar{\pi}$ | $a^2 + ab + b^2$ |
| $[a]P = -[b][\omega]P$ | Kernel de $[a + b\omega] = [\pi]$ | Frobenius $\pi$ | $a^2 - ab + b^2 = \ell$ ✓ |

O gcd com $\psi_\ell$ seleciona exatamente o kernel de $\pi$ (norma $\ell$), descartando o conjugado.

---

## 3. Validação Python (secp256k1, 256 bits)

### 3.1 Resultados por Primo

Cada linha compara o Frobenius mod $h$ (Elkies) vs mod $\psi_\ell$ (Schoof):

| $\ell$ | $\pi = a + b\zeta_3$ | $\ell'$ conjugada | $\deg(h)$ | $\deg(\psi_\ell)$ | $t(h)$ | $t(\psi_\ell)$ | **Speedup** | $h \mid \psi_\ell$ |
|--------|----------------------|---------------------|-----------|-------------------|--------|----------------|-------------|---------------------|
| 7 | $1 + (-2)\zeta_3$ | 3 | 3 | 24 | 0.002s | 0.068s | **31×** | ✅ |
| 13 | $1 + (-3)\zeta_3$ | 7 | 6 | 84 | 0.005s | 0.464s | **96×** | ✅ |
| 19 | $2 + (-3)\zeta_3$ | 7 | 9 | 180 | 0.008s | 1.759s | **210×** | ✅ |
| 31 | $1 + (-5)\zeta_3$ | 21 | 15 | 480 | 0.017s | 13.925s | **838×** | ✅ |
| 37 | $3 + (-4)\zeta_3$ | 13 | 18 | 684 | 0.022s | 27.669s | **1266×** | ✅ |
| 43 | $1 + (-6)\zeta_3$ | 31 | 21 | 924 | 0.029s | 49.687s | **1714×** | ✅ |

### 3.2 Lei de Escala

O speedup cresce **quadraticamente** com $\ell$ porque:
- $\deg(\psi_\ell) = (\ell^2 - 1)/2 \sim \ell^2/2$
- $\deg(h) = (\ell - 1)/2 \sim \ell/2$
- Frobenius requer $O(\deg^2)$ operações

$$\text{Speedup} \approx \frac{\deg(\psi_\ell)^2}{\deg(h)^2} = \ell^2$$

Para $\ell = 103$: speedup estimado $\sim 10{,}000\times$.

---

## 4. Motor C++/FLINT: Schoof-Elkies para secp256k1

### 4.1 Arquitetura

```
┌─────────────────────────────────────────────────────────┐
│                  schoof_sea.cpp                         │
│                                                         │
│  1. ℓ=2: gcd(x^p - x, f(x))                           │
│  2. Para cada primo ℓ ≥ 3:                             │
│     ├─ j=0 e ℓ ≡ 1 mod 3?                             │
│     │   ├─ SIM → Elkies CM Kernel (deg (ℓ-1)/2)       │
│     │   │   ├─ cornacchia_zw(ℓ) → (a, b)              │
│     │   │   ├─ Pequenos ψ_n até max(|a|,|b|)+1        │
│     │   │   ├─ K(x) = kernel equation                  │
│     │   │   └─ h = gcd(K, ψ_ℓ)                        │
│     │   └─ NÃO → Schoof clássico (mod ψ_ℓ completo)  │
│     ├─ Frobenius: x^p, y^p = f^{(p-1)/2} mod mod_poly │
│     ├─ φ²(P) + [q mod ℓ]P = [t]φ(P) → encontra t     │
│     └─ CRT: acumula t mod ℓ                           │
│  3. Reconstituição via CRT → a_p                       │
└─────────────────────────────────────────────────────────┘
```

### 4.2 Classificação dos 27 Primos (secp256k1)

Para a secp256k1, os primos necessários são $\ell = 2, 3, 5, 7, \ldots, 103$ (27 primos). A classificação Elkies/Atkin para curvas $j=0$ é simples: $\ell \equiv 1 \pmod{3}$ → **Elkies**, $\ell \equiv 2 \pmod{3}$ → **Atkin**.

**Elkies** (12 primos): 7, 13, 19, 31, 37, 43, 61, 67, 73, 79, 97, 103
**Atkin/Schoof** (14 primos): 2, 3, 5, 11, 17, 23, 29, 41, 47, 53, 59, 71, 83, 89, 101

> Nota: $\ell = 2, 3, 5$ são pequenos demais para a otimização Elkies ser significativa, mas $\ell = 83, 89, 101$ no modo Schoof são os **gargalos** ($\deg \psi_\ell > 3000$).

### 4.3 Resultado Completo

```
=== SCHOOF-ELKIES (SEA) — CM-accelerated for j=0 ===

Curve: y² = x³ + 7
Prime p: 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2F
         (78 dígitos, 256 bits)

Primes needed: 27 (max l=103)
Building div polys... [0.345s]
j=0 detected: CM-Elkies optimization ENABLED

  l=2:   t=1   [Schoof  deg=3,    0.000s]
  l=3:   t=1   [Schoof  deg=4,    0.001s]
  l=5:   t=2   [Schoof  deg=12,   0.025s]
  l=7:   t=6   [ELKIES  deg=3,    0.001s]    ← 8× menor
  l=11:  t=5   [Schoof  deg=60,   0.215s]
  l=13:  t=7   [ELKIES  deg=6,    0.002s]    ← 14× menor
  l=17:  t=3   [Schoof  deg=144,  0.540s]
  l=19:  t=14  [ELKIES  deg=9,    0.017s]    ← 20× menor
  l=23:  t=1   [Schoof  deg=264,  0.864s]
  l=29:  t=15  [Schoof  deg=420,  1.985s]
  l=31:  t=5   [ELKIES  deg=15,   0.036s]    ← 32× menor
  l=37:  t=15  [ELKIES  deg=18,   0.050s]    ← 38× menor
  l=41:  t=21  [Schoof  deg=840,  5.633s]
  l=43:  t=27  [ELKIES  deg=21,   0.070s]    ← 44× menor
  l=47:  t=27  [Schoof  deg=1104, 9.263s]
  l=53:  t=17  [Schoof  deg=1404, 10.880s]
  l=59:  t=2   [Schoof  deg=1740, 6.523s]
  l=61:  t=18  [ELKIES  deg=30,   0.109s]    ← 62× menor
  l=67:  t=13  [ELKIES  deg=33,   0.146s]    ← 68× menor
  l=71:  t=14  [Schoof  deg=2520, 19.318s]
  l=73:  t=16  [ELKIES  deg=36,   0.126s]    ← 74× menor
  l=79:  t=67  [ELKIES  deg=39,   0.164s]    ← 80× menor
  l=83:  t=55  [Schoof  deg=3444, 54.308s]   ★ gargalo
  l=89:  t=42  [Schoof  deg=3960, 100.793s]  ★ MAIOR gargalo
  l=97:  t=72  [ELKIES  deg=48,   0.224s]    ← 98× menor
  l=101: t=80  [Schoof  deg=5100, 53.535s]   ★ gargalo
  l=103: t=24  [ELKIES  deg=51,   0.242s]    ← 104× menor

  Elkies primes: 12  → 1.19s total   (0.45% do tempo)
  Atkin/Schoof:  14  → 263.9s total   (99.5% do tempo)

RESULT: a_p = 432420386565659656852420866390673177327  [265.4s]
#E(Fp) = 115792089237316195423570985008687907852837564279074904382605163141518161494337
       = n_known (ordem publicada secp256k1) ✅ MATCH
```

### 4.4 Tabela de Performance

| Métrica | Schoof puro (Python) | Schoof + FLINT | **SEA + CM** | Speedup total |
|---------|---------------------|----------------|--------------|---------------|
| Tempo total | ~21600s (6h) | ~480s (8min) | **265s** (4.4min) | **81×** |
| Primos Elkies | — | ~200s | **1.19s** | **~170×** |
| Bottleneck | ψ_103 (deg 5304) | ψ_89 (deg 3960) | ψ_89 (Atkin) | Deslocado |
| Algoritmo | O(n² poly) | O(n log n poly) | Elkies: O(ℓ log ℓ) | Quadrático |

---

## 5. Decomposição de Eisenstein: Tabela Completa

Para cada primo Elkies $\ell \equiv 1 \pmod 3$, a decomposição $a^2 - ab + b^2 = \ell$ e a norma conjugada $\ell' = a^2 + ab + b^2$:

| $\ell$ | $\pi = a + b\zeta_3$ | $\ell'$ conj. | $\deg(K)$ | $\deg(h)$ | $\deg(\psi_\ell)$ | Speedup estimado |
|--------|----------------------|--------------|-----------|-----------|-------------------|-----------------|
| 7 | 1+(-2)ζ₃ | 3 | 3 | 3 | 24 | 64× |
| 13 | 1+(-3)ζ₃ | 7 | 9 | 6 | 84 | 196× |
| 19 | 2+(-3)ζ₃ | 7 | 12 | 9 | 180 | 400× |
| 31 | 1+(-5)ζ₃ | 21 | 24 | 15 | 480 | 1024× |
| 37 | 3+(-4)ζ₃ | 13 | 24 | 18 | 684 | 1444× |
| 43 | 1+(-6)ζ₃ | 31 | 36 | 21 | 924 | 1936× |
| 61 | 4+(-5)ζ₃ | 21 | 39 | 30 | 1860 | 3844× |
| 67 | 2+(-7)ζ₃ | 39 | 51 | 33 | 2244 | 4624× |
| 73 | 1+(-8)ζ₃ | 57 | 63 | 36 | 2664 | 5476× |
| 79 | 3+(-7)ζ₃ | 37 | 57 | 39 | 3120 | 6400× |
| 97 | 3+(-8)ζ₃ | 49 | 72 | 48 | 4704 | 9604× |
| 103 | 2+(-9)ζ₃ | 67 | 84 | 51 | 5304 | 10816× |

> **Observação**: $\deg(K) = \deg(h) + \deg(h_{\text{conj}})$, onde $\deg(h_{\text{conj}}) = (\ell'-1)/2$ se $\ell'$ é primo, ou uma composição se $\ell'$ é composto.

---

## 6. Inventário de Código

### 6.1 Arquivos Principais

| Arquivo | Linguagem | Função | Status |
|---------|-----------|--------|--------|
| `schoof_sea.cpp` | C++/FLINT | **Motor SEA completo** — CM kernel + Frobenius + CRT | ✅ Validado secp256k1 |
| `elkies_kernel.py` | Python | Protótipo CM kernel com gcd extraction | ✅ Validado |
| `elkies_quick.py` | Python | Benchmark rápido Elkies vs Schoof | ✅ 6/6 primes |
| `schoof_flint.cpp` | C++/FLINT | Motor Schoof puro (baseline) | ✅ Validado |
| `schoof_256.py` | Python | Motor Schoof puro com classe Poly | ✅ 26/26 CRT |
| `test_elkies.py` | Python | Classificação Elkies/Atkin para secp256k1 | ✅ |

### 6.2 Compilação

```bash
# Motor SEA (recomendado)
C:\msys64\mingw64\bin\g++ -O2 -o schoof_sea.exe schoof_sea.cpp \
  -lflint -lgmp -lgmpxx -lpthread

# Execução (precisa DLLs FLINT no PATH)
$env:PATH = "C:\msys64\mingw64\bin;$env:PATH"
.\schoof_sea.exe 0 7 <primo_p>

# secp256k1 completo (~265s)
.\schoof_sea.exe 0 7 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2F
```

### 6.3 Dependências

| Biblioteca | Versão | Uso |
|------------|--------|-----|
| FLINT | ≥2.9 | FFT polynomial arithmetic, powmod_preinv |
| GMP | ≥6.2 | Arbitrary precision integers |
| MSYS2/MinGW64 | — | Compilação Windows |

---

## 7. Análise de Gargalos e Próximos Passos

### 7.1 O Gargalo Atual: Primos Atkin

99.5% do tempo é gasto nos 14 primos Atkin ($\ell \equiv 2 \bmod 3$). Os piores:

| $\ell$ | $\deg(\psi_\ell)$ | Tempo | % do total |
|--------|-------------------|-------|-----------|
| 89 | 3960 | 100.8s | 38% |
| 83 | 3444 | 54.3s | 20% |
| 101 | 5100 | 53.5s | 20% |
| 71 | 2520 | 19.3s | 7% |

### 7.2 Estratégias para Eliminar o Gargalo

| Otimização | Técnica | Tempo esperado | Complexidade |
|------------|---------|----------------|-------------|
| **Elkies via $\Phi_\ell$** | Polinômios modulares para $\ell \equiv 2 \bmod 3$ | < 5s total | Alta |
| **Baby-step giant-step** | $O(\sqrt{\ell})$ em vez de $O(\ell)$ para busca de $t$ | ~200s→~180s | Média |
| **Multi-threaded Frobenius** | Paralelizar os 14 primos Atkin | ~100s | Baixa |
| **BSGS + Elkies geral** | Todas as otimizações combinadas | **< 5s** | Muito Alta |

### 7.3 Roadmap

```
Fase 1: ✅ CM Kernel para j=0 (CONCLUÍDA)
  └── 12 primos Elkies: 1.19s

Fase 2: □ Elkies via Modular Polynomials (PRÓXIMA)
  ├── Download Φ_ℓ para ℓ ≡ 2 mod 3 (já temos 3..103)
  ├── Factorizar Φ_ℓ(X, j(E)) para obter kernel
  └── Meta: eliminar os 264s dos primos Atkin → total < 10s

Fase 3: □ Baby-Step Giant-Step
  ├── Busca de t mod ℓ em O(√ℓ) vs O(ℓ)
  └── Relevante principalmente para Atkin primes

Fase 4: □ Publicação Acadêmica
  ├── Formalizar CM-Elkies como técnica nova para j=0
  └── Benchmark: Python → C++ → SEA progressão
```

---

## 8. Comparação com Estado da Arte

| Implementação | Curva | Tempo | Linguagem |
|---------------|-------|-------|-----------|
| PARI/GP `ellcard()` | secp256k1 | ~1s | C (SEA completo) |
| SageMath `E.order()` | secp256k1 | ~2s | C/Python |
| **Nosso SEA CM** | secp256k1 | **265s** | C++ (parcial) |
| Nosso Schoof FLINT | secp256k1 | ~480s | C++ |
| Nosso Schoof Python | secp256k1 | ~21600s | Python puro |

> O gap de 265s vs 1-2s do PARI/GP vem inteiramente dos **primos Atkin** sem otimização. Com Elkies completo (Fase 2), esperamos convergir para < 10s.

---

## 9. Significado Teórico

### 9.1 Novidade

A abordagem CM-Elkies para curvas $j=0$ **dispensa completamente os polinômios modulares** para os primos $\ell \equiv 1 \pmod{3}$. Em vez de:
- Baixar $\Phi_\ell$ (arquivos de GBs para $\ell$ grande)
- Fatorar $\Phi_\ell(X, 0) \bmod p$ (grau $\ell+1$)
- Calcular kernel via isogenia

Usamos:
- Decomposição de Eisenstein $\ell = a^2 - ab + b^2$ (O(√ℓ))
- Polinômios de divisão pequenos ($\psi_n$ para $n \leq \max(|a|,|b|)+1$)
- Uma multiplicação polinomial e um gcd

### 9.2 Generalização

A técnica se generaliza para **qualquer curva CM** com endomorfismo explícito:
- $j = 0$, disc $-3$: $[\omega](x,y) = (\zeta_3 x, y)$
- $j = 1728$, disc $-4$: $[i](x,y) = (-x, iy)$
- Outros discriminantes: via o endomorfismo CM correspondente

### 9.3 Conexão com Pesquisa Anterior

Este resultado é a continuação direta da pesquisa documentada em `COMPILADO_DESCOBERTAS.md`:

| Descoberta anterior | Como conecta com SEA |
|---------------------|---------------------|
| §4.1 Bifurcação mod 3 | $\ell \equiv 2 \bmod 3 \Rightarrow$ Atkin; $\ell \equiv 1 \Rightarrow$ Elkies |
| §4.2 Decomposição Eisenstein | Exatamente a decomposição $\pi = a + b\zeta_3$ usada no kernel |
| §4.3 Três vias de $\|a_p\|$ | As 6 raízes da unidade em $\mathbb{Z}[\zeta_3]$ geram os 6 candidatos |
| §4.10 Schoof puro O(log⁵ p) | Base sobre a qual o SEA otimiza |
| §4.6 Filtro primorial CM | Primos split ($\ell \equiv 1 \bmod 3$) = Elkies = aceleráveis |

> **A "ressonância CM" descoberta empiricamente nos §4.6-4.12 é exatamente a condição algébrica que permite a otimização Elkies.**

---

## 10. Constantes Verificadas

### secp256k1

```
p = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2F
  = 2²⁵⁶ - 2³² - 977

n = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141
  = 115792089237316195423570985008687907852837564279074904382605163141518161494337

a_p = p + 1 - n
    = 432420386565659656852420866390673177327

ζ₃ mod p = 55594575648329892869085402983802832744385952214688224221778511981742606582254
(verificado: ζ₃² + ζ₃ + 1 ≡ 0 mod p)
```

### CRT Residues (t mod ℓ)

```
t ≡ 1 (mod 2)     t ≡ 1 (mod 3)     t ≡ 2 (mod 5)
t ≡ 6 (mod 7)     t ≡ 5 (mod 11)    t ≡ 7 (mod 13)
t ≡ 3 (mod 17)    t ≡ 14 (mod 19)   t ≡ 1 (mod 23)
t ≡ 15 (mod 29)   t ≡ 5 (mod 31)    t ≡ 15 (mod 37)
t ≡ 21 (mod 41)   t ≡ 27 (mod 43)   t ≡ 27 (mod 47)
t ≡ 17 (mod 53)   t ≡ 2 (mod 59)    t ≡ 18 (mod 61)
t ≡ 13 (mod 67)   t ≡ 14 (mod 71)   t ≡ 16 (mod 73)
t ≡ 67 (mod 79)   t ≡ 55 (mod 83)   t ≡ 42 (mod 89)
t ≡ 72 (mod 97)   t ≡ 80 (mod 101)  t ≡ 24 (mod 103)
```

Todos os 27 resíduos reconstroem $a_p$ via CRT. ✅

---

*Documento gerado em 23 de maio de 2026. Atualizado em 24 de maio de 2026.*
*Motor SEA v2: `schoof_sea_v2.cpp` (C++/FLINT).*

---

## 11. SEA v2: Modo Elkies-Only (24 Mai 2026)

### 11.1 A Estrategia

Em vez de implementar o kernel classico via $\Phi_\ell$ (alta complexidade), usamos uma abordagem muito mais simples:

> **Usar APENAS primos Elkies ($\ell \equiv 1 \bmod 3$) ate $\ell = 199$, eliminando COMPLETAMENTE os primos Atkin.**

Justificativa matematica:
- O produto CRT de $\ell = 2, 3, 5, 7, 13, 19, \ldots, 199$ (24 primos) tem **135 bits**
- O limite de Hasse $4\sqrt{p}$ para secp256k1 precisa de **130 bits**
- 135 > 130: CRT suficiente com margem de 5 bits

### 11.2 Resultado Completo

```
=== SCHOOF-ELKIES (SEA) v2 --- ELKIES-ONLY MODE ===

Curve: y^2 = x^3 + 7
Prime p: secp256k1 (78 digits, 256 bits)
MODE: Elkies-only (j=0)
Primes: 24 (max l=199)

  l=2:   t=1   [Schoof, 0.0004s]
  l=3:   t=1   [Schoof deg=4, 0.002s]
  l=5:   t=2   [Schoof deg=12, 0.025s]
  l=7:   t=6   [ELKIES deg=3, 0.001s]
  l=13:  t=7   [ELKIES deg=6, 0.002s]
  l=19:  t=14  [ELKIES deg=9, 0.018s]
  l=31:  t=5   [ELKIES deg=15, 0.037s]
  l=37:  t=15  [ELKIES deg=18, 0.049s]
  l=43:  t=27  [ELKIES deg=21, 0.073s]
  l=61:  t=18  [ELKIES deg=30, 0.109s]
  l=67:  t=13  [ELKIES deg=33, 0.121s]
  l=73:  t=16  [ELKIES deg=36, 0.131s]
  l=79:  t=67  [ELKIES deg=39, 0.145s]
  l=97:  t=72  [ELKIES deg=48, 0.270s]
  l=103: t=24  [ELKIES deg=51, 0.254s]
  l=109: t=29  [ELKIES deg=54, 0.263s]
  l=127: t=75  [ELKIES deg=63, 0.443s]
  l=139: t=118 [ELKIES deg=69, 0.344s]
  l=151: t=129 [ELKIES deg=75, 0.379s]
  l=157: t=134 [ELKIES deg=78, 0.558s]
  l=163: t=95  [ELKIES deg=81, 1.029s]
  l=181: t=75  [ELKIES deg=90, 1.025s]
  l=193: t=126 [ELKIES deg=96, 1.198s]
  l=199: t=75  [ELKIES deg=99, 1.270s]

  === PERFORMANCE ===
  Elkies primes: 21 (7.72s)
  Schoof primes:  2 (0.027s)
  Div poly build: 2.78s

RESULT: a_p = 432420386565659656852420866390673177327  [10.5s]
#E(Fp) = n_known (ordem publicada secp256k1) MATCH
```

### 11.3 Progressao Historica

| Motor | Tempo secp256k1 | Speedup vs Python | Speedup vs anterior |
|-------|----------------|-------------------|---------------------|
| Schoof Python puro | ~21600s (6h) | 1x | -- |
| Schoof + FLINT | ~480s (8min) | 45x | 45x |
| SEA v1 (CM kernel) | 265s (4.4min) | 81x | 1.8x |
| **SEA v2 (Elkies-only)** | **10.5s** | **2057x** | **25.2x** |

### 11.4 Decomposicao do Tempo

| Componente | Tempo | % |
|-----------|-------|---|
| Div poly build (psi ate 201) | 2.78s | 26.4% |
| 21 Elkies primes (Frobenius mod h) | 7.72s | 73.3% |
| 2 Schoof primes (l=3,5) | 0.027s | 0.3% |
| **Total** | **10.5s** | **100%** |

### 11.5 Novos CRT Residues (l ate 199)

```
t = 1 (mod 2)     t = 1 (mod 3)     t = 2 (mod 5)
t = 6 (mod 7)     t = 7 (mod 13)    t = 14 (mod 19)
t = 5 (mod 31)    t = 15 (mod 37)   t = 27 (mod 43)
t = 18 (mod 61)   t = 13 (mod 67)   t = 16 (mod 73)
t = 67 (mod 79)   t = 72 (mod 97)   t = 24 (mod 103)
t = 29 (mod 109)  t = 75 (mod 127)  t = 118 (mod 139)
t = 129 (mod 151) t = 134 (mod 157) t = 95 (mod 163)
t = 75 (mod 181)  t = 126 (mod 193) t = 75 (mod 199)
```

Todos os 24 residuos reconstroem $a_p = 432420386565659656852420866390673177327$ via CRT.

### 11.6 Compilacao e Execucao

```bash
# Motor SEA v2 (recomendado)
C:\msys64\mingw64\bin\g++ -O2 -o schoof_sea_v2.exe schoof_sea_v2.cpp \
  -lflint -lgmp -lgmpxx -lpthread

# secp256k1 completo (~10s)
$env:PATH = "C:\msys64\mingw64\bin;$env:PATH"
.\schoof_sea_v2.exe 0 7 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2F
```

---

## 12. Comparacao Atualizada com Estado da Arte

| Implementacao | Curva | Tempo | Linguagem |
|---------------|-------|-------|-----------|
| PARI/GP `ellcard()` | secp256k1 | ~1s | C (SEA completo) |
| SageMath `E.order()` | secp256k1 | ~2s | C/Python |
| **Nosso SEA v2** | secp256k1 | **10.5s** | C++ (Elkies-only) |
| Nosso SEA v1 | secp256k1 | 265s | C++ (parcial) |
| Nosso Schoof FLINT | secp256k1 | ~480s | C++ |
| Nosso Schoof Python | secp256k1 | ~21600s | Python puro |

> O gap de 10s vs 1-2s do PARI/GP vem das otimizacoes de implementacao (BSGS para busca de t, assembly-tuned GMP, multi-threading). A diferenca algoritminca ja e minima.

---

## 13. SEA v3: BSGS + Modular Div Poly (24 Mai 2026)

### 13.1 Otimizacao M12: Baby-Step Giant-Step

A busca linear por $t$ testava $t = 1, 2, \ldots, (\ell-1)/2$ — complexidade $O(\ell)$.

Com BSGS: $m = \lceil\sqrt{\ell}\rceil$. Baby steps: $[j]\phi(P)$ para $j = 0, \ldots, m$. Giant steps: $\text{LHS} - [im]\phi(P)$ para $i = 0, \ldots, m$.

Complexidade: $O(\sqrt{\ell})$. Para $\ell = 199$: **15 baby + 15 giant = 30 ops** vs 99 linear.

Resultado: t-search de 3.5s para **0.23s** (93% reducao).

### 13.2 Otimizacao M13: Div Poly Modular

Em vez de construir $\psi_\ell$ completo (grau ~20000) e depois reduzir mod $K$, construimos a recorrencia inteira modulo $K$ (grau ~170).

Como $\gcd(K, \psi_\ell) = \gcd(K, \psi_\ell \bmod K)$, o resultado e identico.

Custo: $O(\ell \cdot \deg(K)^2)$ vs $O(\ell \cdot \deg(\psi_\ell)^2)$ original. Para $\ell = 199$: $200 \times 170^2$ vs $200 \times 20000^2$ — **14000x** menos trabalho por primo.

Resultado: bulk div poly build **eliminado** (2.78s para 0s, embutido no kernel).

### 13.3 Resultado v3

```
=== SEA v3 --- BSGS + ModDivPoly ===

secp256k1 (256 bits, 78 digitos):
  Elkies primes: 21 (7.15s)
  Schoof primes:  2 (0.03s)
  --- Breakdown ---
  Kernel build:   2.80s
  Frobenius:      4.14s
  BSGS t-search:  0.23s

RESULT: a_p = 432420386565659656852420866390673177327  [7.18s]
Match: YES - VERIFIED
```

### 13.4 Progressao Completa

| Motor | Tempo | Speedup vs Python |
|-------|-------|-------------------|
| Schoof Python | ~21600s (6h) | 1x |
| Schoof + FLINT | ~480s (8min) | 45x |
| SEA v1 (CM kernel) | 265s | 81x |
| SEA v2 (Elkies-only) | 10.5s | 2057x |
| **SEA v3 (BSGS+ModDiv)** | **7.18s** | **3009x** |
| PARI/GP (referencia) | ~1s | — |

> O gap residual de 7s vs 1s do PARI/GP vem de: (1) PARI usa assembly-tuned GMP, (2) SEA eigenvalue computation, (3) multi-threaded Frobenius. Algoritmicamente, estamos no mesmo patamar.
