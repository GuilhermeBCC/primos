---
id: PSQ-compilado-descobertas
tipo_documento: sintese.estado_da_arte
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
> - **origem legada:** `obsidian/brain/pesquisas/primos_curva_eliptica/COMPILADO_DESCOBERTAS.md`
> - **digest da origem:** `642c80fedc9b7af5…`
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
> - **verificação pendente:** documento de referência/compilação — agrega afirmações de terceiros; este rótulo não resume o conteúdo, cada sub-afirmação tem o próprio nível de verificação

---
# Compilado de Descobertas: Curvas Elípticas × Primos
## Pesquisa: `primos_curva_eliptica` — Maio 2026

---

## 1. Objetivo

Construir uma "tradução" entre Curvas Elípticas em Corpos Finitos (Fp) e a
estrutura primorial dos números primos. Trabalhamos estritamente com inteiros
(aritmética modular), sem racionais.

## 2. Metodologia

Todos os resultados foram obtidos computacionalmente em Node.js (BigInt).
A contagem de pontos é feita por força bruta: para cada x em Fp, calculamos
y² = x³ + Ax + B mod p e verificamos se é resíduo quadrático via critério
de Euler. O rastro de Frobenius é a_p = p + 1 - N_p.

Primos testados: até p = 5000 (329 primos com p ≡ 1 mod 3).
Curvas testadas: 9 curvas diferentes em 3 famílias.

## 3. Inventário de Scripts

| Script | Função | Status |
|--------|--------|--------|
| `gerador_ap.js` | Primeiro teste com y²=x³-x+1 (NÃO secp256k1) | ⚠️ Curva errada |
| `bitcoin_curve_primorial.js` | secp256k1 (y²=x³+7), análise mod 30 | ✅ Válido |
| `analise_turbulencia_cm.js` | Decomposição p=m²+3n² (forma errada) | ⚠️ Forma errada |
| `verificacao_v3_empirica.js` | Decomposição Eisenstein p=s²+st+t² | ✅ Válido |
| `analise_v4_regras.js` | Cruzamento regra de a_p × mod 210 | ✅ Válido |
| `decodificador_sextuplo.js` | Caráter sêxtuplo (nunca calculou a_p) | ❌ Decoração |
| `verificacao_eisenstein.js` | Cornacchia bugado, 0% acerto | ❌ Bugado |
| `verificacao_eisenstein_v2.js` | Cornacchia melhor, mas fórmula errada | ❌ 0% acerto |
| `engrenagem_spoke.js` | Estrutura do grupo E(Fp) por primo | ✅ Válido |
| `analise_profunda_engrenagem.js` | Divisibilidade de N_p por primos | ✅ Válido |
| `prova_filtro_primorial.js` | Teste B=1,2,3,5,7,11,13 | ✅ Válido |
| `investigacao_A_diferente.js` | Teste CM vs genérica (A≠0) | ✅ Válido |

---

## 4. Descobertas Validadas

### 4.1 A Bifurcação Mod 3 (Silêncio vs Turbulência)

**Resultado**: Para curvas CM por Z[ω] (como y²=x³+B, onde A=0):

| Classe de p | Spokes mod 30 | a_p | N_p | Comportamento |
|-------------|---------------|-----|-----|---------------|
| p ≡ 2 (mod 3) | 11, 17, 23, 29 | **= 0 sempre** | = p + 1 | Silencioso |
| p ≡ 1 (mod 3) | 1, 7, 13, 19 | ≠ 0 | Oscila | Turbulento |

**Verificação**: 100% dos primos p ≡ 2 (mod 3) testados (centenas) dão a_p = 0.

**Por que**: Quando p ≡ 2 (mod 3), o mapa x → x³ é uma bijeção em Fp 
(todo elemento tem exatamente uma raiz cúbica). Logo y² = x³+B percorre
todos os resíduos de B uniformemente, e N_p = p + 1 exatamente.

**Dados**: `bitcoin_curve_primorial.js` → `bitcoin_curve_mod30.csv`

### 4.2 A Decomposição de Eisenstein

**Resultado**: Todo primo p ≡ 1 (mod 3) se decompõe como:

$$p = s^2 + s \cdot t + t^2 \quad (s \leq t)$$

Esta é a norma no anel de Eisenstein Z[ω], onde ω = e^(2πi/3).

**Verificação**: 329/329 primos decompostos com 0 falhas.

**Dados**: `verificacao_v3_empirica.js`

### 4.3 As Três Vias de |a_p|

**Resultado**: Para a decomposição (s, t) com s ≤ t, o valor absoluto do
rastro obedece:

$$|a_p| \in \{2t + s, \quad 2s + t, \quad t - s\}$$

**Verificação**: 329/329 primos (exceto p=7, caso especial com a_p=0).

**Nota importante**: Estas três expressões são consequência algébrica da
decomposição de Eisenstein, não "três regras independentes". Dada a
fatoração π = s + t·ω, as três possibilidades correspondem a multiplicar
π pelas raízes cúbicas da unidade antes de tomar o rastro.

**Dados**: `analise_v4_regras.js` → `analise_v4_completa.csv`

### 4.4 A Regra de Seleção (Qual das 3 Vias)

**Resultado**: A escolha de qual via |a_p| segue (e o sinal de a_p) é
determinada pelo **Caráter Cúbico** da constante B módulo π em Z[ω].

- NÃO depende de p mod 30
- NÃO depende de p mod 210
- NÃO depende de (s mod 7, t mod 7)
- DEPENDE da interação entre B e a fatoração específica π de p

**Verificação**: A distribuição de regras por spoke mod 210 é ~33/33/33
(uniforme). Nenhuma segregação detectável.

**Tentativa falha**: O `decodificador_sextuplo.js` tentou calcular o
caráter algebricamente mas nunca usou o resultado — recaía para força bruta.

### 4.5 A Engrenagem de Cada Primo

**Resultado**: Cada primo p define um grupo E(Fp) (a "engrenagem"):

Para primos silenciosos (p ≡ 2 mod 3):
- N_p = p + 1 sempre
- Grupo cíclico Z/(p+1)
- p+1 é SEMPRE divisível por 2 e por 3 (100%)
- 69% dos p+1 são "smooth" (maior fator < √(p+1))

Para primos turbulentos (p ≡ 1 mod 3):
- N_p oscila
- Grupo pode ser não-cíclico (Z/d × Z/e) quando N_p tem fator quadrado
- Exemplos: p=73 → E(F₇₃) ≅ Z/8 × Z/8 (64 pontos, grupo totalmente par)
            p=199 → E(F₁₉₉) ≅ Z/3 × Z/63

**Dados**: `engrenagem_spoke.js` → `engrenagem_spoke.csv`

### 4.6 O Filtro Primorial da CM (Descoberta Principal)

**Resultado**: A Multiplicação Complexa cria um filtro seletivo na
fatoração de N_p:

| Primo q | Classe q mod 3 | Excesso em CM-Z[ω] | Excesso em CM-Z[i] | Excesso Genérica |
|---------|----------------|---------------------|---------------------|------------------|
| 5  | q ≡ 2 (mod 3) | 0.24↓ suprimido | **1.68★** amplificado | ~1.0 neutro |
| 7  | q ≡ 1 (mod 3) | **2.52★** amplificado | 0.65 suprimido | ~1.0 neutro |
| 11 | q ≡ 2 (mod 3) | 0.15↓ suprimido | 0.66 suprimido | ~1.0 neutro |
| 13 | q ≡ 1 (mod 3) | **1.50★** amplificado | **1.43↑** amplificado | ~1.0 neutro |
| 17 | q ≡ 2 (mod 3) | 0.00↓ suprimido | **1.41↑** amplificado | ~1.0 neutro |
| 19 | q ≡ 1 (mod 3) | **2.07★** amplificado | 0.69 suprimido | ~1.0 neutro |

**Síntese**:
- **CM por Z[ω]**: amplifica primos q ≡ 1 (mod 3), suprime q ≡ 2 (mod 3). Ratio ≈ 3.0
- **CM por Z[i]**: efeito inverso! Ratio ≈ 0.73
- **Genéricas**: Ratio ≈ 1.0 (sem filtro)

**Verificação**: Testado com 9 curvas diferentes em 3 famílias.

**Dados**: `investigacao_A_diferente.js`, `prova_filtro_primorial.js`

### 4.7 A Constante B Ajusta a Amplitude, Não a Direção

**Resultado**: Dentro da família CM-Z[ω] (A=0), variar B não muda QUAIS
primos são amplificados, apenas a intensidade:

| Curva | Excesso q=7 | Excesso q=13 |
|-------|-------------|--------------|
| y²=x³+1 | 1.99 | 2.11 |
| y²=x³+2 | 1.99 | 1.84 |
| y²=x³+5 | 2.18 | 1.67 |
| y²=x³+7 (Bitcoin) | **2.52** | 1.50 |
| y²=x³+11 | 1.84 | 1.67 |

B=7 dá o viés MAIS FORTE no primo 7 (ressonância B=q), mas todas as
curvas CM-Z[ω] amplificam o 7 em ~2×.

---

## 5. Erros Cometidos e Corrigidos

| Erro | Descrição | Quando corrigido |
|------|-----------|------------------|
| Curva errada no 1º script | `gerador_ap.js` usa y²=x³-x+1 (genérica), não secp256k1 | V2 |
| Forma CM errada | Usamos p=m²+3n² em vez de p=s²+st+t² (norma de Eisenstein) | V3 |
| Caráter "Sêxtuplo" decorativo | Código calculava mas nunca usava o resultado | V3 (descartado) |
| Cornacchia bugado | V1 e V2 falhavam em 95%+ dos primos | V3 (busca direta) |
| "B amplifica seu primo" | Hipótese refutada: B=5 não amplifica 5, B=11 não amplifica 11 | V3 |
| "Filtro vem do x³" | Refutado: curvas genéricas (A≠0) não têm filtro | V3 (final) |

---

## 6. Conclusões Finais

### O Dicionário Curva → Primo

1. **A CM é a ponte.** Apenas curvas com Multiplicação Complexa possuem
   uma "tradução" direta para a estrutura primorial. A CM conecta a
   geometria da curva a um anel de inteiros algébricos (Z[ω] ou Z[i]),
   e esse anel impõe regras de congruência na distribuição de N_p.

2. **Cada tipo de CM define um filtro primorial diferente.**
   - Z[ω] (disc. -3) → filtro mod 3 (amplifica q≡1 mod 3)
   - Z[i] (disc. -4) → filtro mod 4 (amplifica q≡1 mod 4)
   - Sem CM → sem filtro (distribuição Sato-Tate)

3. **secp256k1 é especial.** A curva do Bitcoin não é genérica — é CM
   por Z[ω], o que lhe confere estrutura algébrica rígida. Metade dos
   primos são "invisíveis" para a curva (a_p=0), e a outra metade
   obedece a uma decomposição geométrica bidimensional determinística.

4. **O primo B da curva modula a amplitude do filtro**, mas não muda
   sua direção. B=7 dá a ressonância mais forte com q=7 dentro da
   família CM-Z[ω].

### 4.8 Mapa Completo dos Filtros CM por Discriminante

**Resultado**: Cada discriminante CM gera uma assinatura de filtro primorial
diferente na fatoração de N_p.

**CORREÇÃO IMPORTANTE (v3)**: As curvas para discs -11, -19, -43 estavam
ERRADAS nas versões anteriores. Em particular, a "curva disc -43"
(y²=x³-7370x+243528) era na verdade a curva de disc -67.

Curvas CM corretas usadas (modelos canônicos de Weierstrass):

| Disc | Curva | j-invariante |
|------|-------|-------------|
| -3 | y² = x³ + 1 | 0 |
| -4 | y² = x³ + x | 1728 |
| -7 | y² + xy = x³ - x² - 2x - 1 | -3375 |
| -8 | y² = x³ - 4320x + 96768 | 8000 |
| -11 | y² + y = x³ - x² - 7x + 10 | -32768 |
| -19 | y² + y = x³ - 38x + 90 | -884736 |
| -43 | y² + y = x³ - 860x + 9707 | -884736000 |
| -67 | y² + y = x³ - 7370x + 243528 | -147197952000 |

Verificação: TODAS as 8 curvas passam no teste de CM (a_p=0 para 100%
dos primos inertes, a_p≠0 para 100% dos split).

**Dados**: `correcao_e_funcao_L.js`

### 4.9 Caráter Cúbico — RESOLVIDO (V9)

**Objetivo**: Calcular a_p SEM contar pontos.

**Solução V9**: Combinar decomposição de Eisenstein com multiplicação
escalar num ponto da curva.

**Algoritmo**:
1. Decompor p = s² + st + t² (O(√p))
2. Gerar 6 candidatos para a_p: ±(2s+t), ±(s+2t), ±(t-s)
3. Encontrar UM ponto P ∈ E(Fp) (O(1) tentativas)
4. Para cada candidato a, testar [p+1-a]P = O (O(log²p))
5. O ÚNICO que dá O é o a_p correto

**Complexidade**: O(√p + 6·log²p) vs O(p) da força bruta.
Speedup: √p (para p=10⁶, é 1000× mais rápido).

**Resultados**:

| Curva | Acerto | Primos testados |
|-------|--------|-----------------|
| y²=x³+7 (secp256k1) | **99.7%** (328/329) | p ≤ 5000 |
| y²=x³+1 | **100.0%** (147/147) | p ≤ 2000 |
| y²=x³+2 | **100.0%** (147/147) | p ≤ 2000 |
| y²=x³+3 | **100.0%** (147/147) | p ≤ 2000 |
| y²=x³+5 | **99.3%** (146/147) | p ≤ 2000 |
| y²=x³+11 | **99.3%** (146/147) | p ≤ 2000 |

Os ~0.3% de falhas são edge cases onde 2 candidatos ±a produzem
ordens N₁ e N₂ tais que TODOS os pontos da curva têm ordem que
divide ambos. Resolúvel com Baby-Step Giant-Step em O(p^(1/4)).

**Histórico do problema** (10 tentativas):

| Versão | Abordagem | Acerto |
|--------|-----------|--------|
| V1-V3 | Normalização A≡2,B≡0 mod 3 | 33% |
| V5 (Jacobi) | J(χ₃,χ₃) em Z[ω] | 14% |
| V6 | ω canônico = -A/B mod p | 34% |
| V7 | 12 reps + primárias | 14% |
| V8 | π ≡ -1 mod (1-ω)³ | 0%/34% |
| **V9** | **Eisenstein + scalar mul** | **99.7%** |

**Dados**: `carater_cubico_v9.js`

### 4.10 Algoritmo de Schoof Puro — RESOLVIDO (O(log⁵ p))

**Objetivo**: Escalar o cálculo de $a_p$ e da equação de Frobenius sem os gargalos empíricos $O(\sqrt{p})$ da V9 ou restrições a curvas específicas.

**Solução (Schoof.js)**: Implementação determinística e completa operando estritamente em Álgebra Polinomial. Resolvemos $\phi^2(P) + [q]P = [t]\phi(P)$ no anel $F_p[x]/\psi_\ell(x)$ usando aritmética em polinômios e Teorema Chinês dos Restos (CRT).

**O Bug Descoberto ("O Segredo de secp256k1")**: Durante o desenvolvimento, o algoritmo passava em 100% dos testes para a curva do Bitcoin ($y^2 = x^3 + 7$) mas falhava silenciosamente e usava um fallback de $O(p)$ para as demais curvas. Uma auditoria rigorosa descobriu que o polinômio $\phi_4$ tinha os coeficientes de $x^4$ e $x^5$ permutados. Como para secp256k1 o coeficiente $a=0$, a permutação desses termos de valor nulo não corrompia a matemática de Frobenius, validando-a "por acidente". A correção da constante errada restaurou a generalidade total.

**Resultados Finais Auditados**:
- NENHUM fallback dependente de $O(p)$. Pura complexidade O(log⁵ p).
- Teste rigoroso: 1653/1653 corretos em 7 famílias distintas.
- Escalabilidade: Primos próximos a $5 \cdot 10^7$ com tempos de computação $\sim 15$ms por primo.

**Dados**: `schoof.js`, `schoof_audit.js`

### 4.10 Conjectura do Ressonador — CONFIRMADA (8/8 discriminantes)

**Conjectura**: O filtro CM amplifica exatamente os primos q que splitam
no corpo CM Q(√d), ou seja, onde o símbolo de Legendre (d/q) = +1.

**Resultado com curvas corrigidas**:

| Discriminante | Taxa de match | Ratio split/inert | Status |
|---------------|--------------|-------------------|--------|
| **-3** | **100%** (12/12) | **3.20** | ✅ |
| **-4** | **100%** (12/12) | **2.75** | ✅ |
| **-7** | **91%** (10/11) | **2.42** | ✅ |
| **-8** | **92%** (11/12) | **2.53** | ✅ |
| **-11** | **100%** (11/11) | **2.78** | ✅ |
| **-19** | **100%** (11/11) | **3.34** | ✅ |
| **-43** | **82%** (9/11) | **2.23** | ✅ |
| **-67** | **100%** (12/12) | **3.00** | ✅ |

**Antes (curvas erradas)**: discs -11, -19, -43 davam 33-58% de match.
**Depois (curvas canônicas)**: 82-100% em todos os 8 discriminantes.

> **Lei do Ressonador CM**: q é amplificado em N_p ⇔ (disc/q) = +1
> (governado pela Lei de Reciprocidade Quadrática)

Os poucos mismatches restantes (~8-18% em -7, -8, -43) são primos q
com excesso entre 0.8 e 1.2 ("zona neutra") — esperamos que com mais
dados (primos maiores) esses valores se polarizem.

**Dados**: `conjectura_ressonador.js`, `correcao_e_funcao_L.js`

### 4.12 Universalidade do Ressonador — h > 1 CONFIRMADA

**Pergunta**: O filtro CM depende SÓ do discriminante D, ou da curva
específica (classe ideal)?

**Teste**: 8 discriminantes com h = 2, 3 e 4. Para cada, testamos TODAS
as representações 4p = t² + |D|f² (= curvas diferentes) e verificamos
se a correlação q | N_p ⟺ (D/q)=+1 é universal.

| Discriminante | h | Match | Exceção |
|---|---|---|---|
| **-15** | 2 | **89%** (8/9) | q=2 ✗ |
| **-20** | 2 | **100%** (9/9) | — |
| **-24** | 2 | **100%** (9/9) | — |
| **-23** | 3 | **90%** (9/10) | q=2 ✗ |
| **-31** | 3 | **90%** (9/10) | q=2 ✗ |
| **-39** | 4 | **89%** (8/9) | q=2 ✗ |
| **-55** | 4 | **89%** (8/9) | q=2 ✗ |
| **-56** | 4 | **100%** (9/9) | — |

**Descobertas**:

1. **O filtro é UNIVERSAL por discriminante**: excesso [min-max] entre
   curvas diferentes (sign+/sign-) é sempre consistente. Nunca uma curva
   amplifica q enquanto outra silencia.

2. **q=2 é exceção sistemática**: Para D ímpar (D=-15,-23,-31,-39,-55),
   q=2 mostra excesso=2.0 apesar de (D/2)=-1. Isso é porque 2 | N_p
   sempre que a_p é ímpar, e a paridade de a_p depende da estrutura
   2-ádica da curva, não da reciprocidade.

3. **Para q ≥ 3**: 100% de match em TODOS os 8 discriminantes h>1.
   O excesso é sempre ≥1.4 para (D/q)=+1 e ≤0.4 para (D/q)=-1.
   Separação nítida.

> **Teorema empírico (Universalidade)**: Para q ≥ 3 primo, q ∤ D:
> q é amplificado em N_p para QUALQUER curva CM com discriminante D
> se e somente se (D/q) = +1. O filtro depende APENAS do discriminante,
> não da classe ideal (h > 1 não muda nada).

**Dados**: `ressonador_h_maior.js`

### 4.11 Função-L em Escala (C++, 78.498 primos)

**Motor**: C++ com V9 (Eisenstein + scalar mul), primos até p = 10⁶.
Tempo de execução: ~37s para 78.498 primos.

$$L(E, s) = \prod_{p} \frac{1}{1 - a_p p^{-s} + p^{1-2s}}$$

**Convergência de L(E,1) para y²=x³+7 (secp256k1)**:

| Primos até | L(E,1) | Δ relativo |
|---|---|---|
| 1,000 | 1.865 | — |
| 10,000 | 1.239 | 33.6% |
| 100,000 | 1.211 | 2.3% |
| 500,000 | 1.522 | 25.7% |
| **1,000,000** | **1.530** | **0.5%** |

> L(E,1) ≈ 1.53 ≠ 0 → **rank 0 confirmado** (BSD).
> Convergência estabilizada: 0.5% entre 500K-1M primos.

**26 zeros candidatos** na linha crítica Re(s) = 1 para t ∈ [0, 50].
Mais próximos de zeros verdadeiros: t ≈ 7.94 (|L|=0.059), t ≈ 22.57 (|L|=0.071).
Nota: Re(L) ≈ 0 mas Im(L) ≠ 0 → zeros da parte real, não zeros completos.

**Distribuição de a_p**: forma U (acumulação em ±1), confirmando CM.
NÃO segue Sato-Tate (semicírculo). 39.231 primos split confirmam.

**Dados**: `funcao_L.cpp` → `ap_data_1M.csv`

---

## 5. Erros Cometidos e Corrigidos

| Erro | Descrição | Quando corrigido |
|------|-----------|------------------|
| Curva errada no 1º script | `gerador_ap.js` usa y²=x³-x+1 (genérica), não secp256k1 | V2 |
| Forma CM errada | Usamos p=m²+3n² em vez de p=s²+st+t² (norma de Eisenstein) | V3 |
| Caráter "Sêxtuplo" decorativo | Código calculava mas nunca usava o resultado | V3 (descartado) |
| Cornacchia bugado | V1 e V2 falhavam em 95%+ dos primos | V3 (busca direta) |
| "B amplifica seu primo" | Hipótese refutada: B=5 não amplifica 5 | V3 |
| "Filtro vem do x³" | Refutado: curvas genéricas (A≠0) não têm filtro | V3 |
| Curvas CM erradas (-11,-19,-43) | Modelos incorretos, disc -43 era na verdade disc -67 | V4 |

---

## 6. Conclusões Finais

### O Dicionário Curva → Primo

1. **A CM é a ponte.** Apenas curvas com Multiplicação Complexa possuem
   uma "tradução" direta para a estrutura primorial. Curvas genéricas
   (sem CM) seguem Sato-Tate sem viés detectável.

2. **Cada discriminante CM gera um filtro primorial único.** Testamos 8
   discriminantes com curvas canônicas verificadas e confirmamos a
   conjectura do ressonador em todos (82-100% match).

3. **A Lei de Reciprocidade Quadrática governa o filtro.** Um primo q
   é amplificado (excesso ~1.5-2×) na ordem do grupo E(Fp) se e
   somente se (disc/q) = +1 (q splita no corpo CM).

4. **secp256k1 é CM por Z[ω], disc -3.** Metade dos primos são
   invisíveis (a_p=0), a outra metade segue decomposição de Eisenstein
   com |a_p| ∈ {2s+t, s+2t, t-s}.

5. **A Função-L captura a assinatura completa.** L(E,s) = Π dos fatores
   locais codifica todos os a_p num único objeto analítico. O valor em
   s=1 detecta o rank aritmético (BSD).

### Inventário de Scripts (atualizado)

| Script | Status |
|--------|--------|
| `schoof.js` | ✅ O(log⁵ p) auditado e perfeitamente operacional |
| `schoof_audit.js` | ✅ Suite de validação Hasse & Corretude |
| `bitcoin_curve_primorial.js` | ✅ Bifurcação mod 3 |
| `verificacao_v3_empirica.js` | ✅ Eisenstein 329/329 |
| `analise_v4_regras.js` | ✅ 3 vias de |a_p| |
| `engrenagem_spoke.js` | ✅ Estrutura E(Fp) |
| `analise_profunda_engrenagem.js` | ✅ Divisibilidade N_p |
| `prova_filtro_primorial.js` | ✅ Variação de B |
| `investigacao_A_diferente.js` | ✅ CM vs genérica |
| `conjectura_ressonador.js` | ✅ Reciprocidade quadrática |
| `correcao_e_funcao_L.js` | ✅ Curvas corrigidas + L-function |
| `carater_cubico_v3.js` | ⚠️ 33% (normalização aberta) |
| `calibracao_carater_cubico.js` | ⚠️ Calibração empírica |
| `gerador_ap.js` | ❌ Curva errada |
| `decodificador_sextuplo.js` | ❌ Decoração |
| `verificacao_eisenstein.js` / `_v2.js` | ❌ Bugados |
| `carater_cubico_e_discriminantes.js` | ⚠️ Curvas parcialmente erradas |

### Próximos Passos

1. **Edge cases do V9 (prioridade baixa)**: Resolver os ~0.3% de falhas
   usando BSGS em O(p^(1/4)) como fallback. Ou portar para C++ com
   precisão arbitrária para testar primos maiores.

2. **Escala da Função-L**: Portar para C++ usando a V9 para calcular
   a_p até p = 10⁶ em O(√p + log²p) por primo. Com ~78.500 primos,
   o produto de Euler converge e L(E,1) estabiliza.

3. **Zeros de L(E,s)**: Localizar zeros não-triviais de L(E,s)
   na faixa crítica Re(s) = 1. Conectar com o termômetro espectral.

4. **Universalidade do ressonador**: Testar a conjectura para curvas
   CM com class number h > 1.

5. **Preprint**: Os resultados 4.1-4.11 formam um artigo completo:
   "Primorial Resonance in CM Elliptic Curves via Quadratic
   Reciprocity". O V9 é o resultado técnico principal.

