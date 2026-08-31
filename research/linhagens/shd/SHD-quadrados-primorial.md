---
id: SHD-quadrados-primorial
tipo_documento: evidencia.resultado_processado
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
> - **origem legada:** `obsidian/brain/shared/teorias/quadrados_primorial.md`
> - **digest da origem:** `04b432c514774024…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `resultado_computacional`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: investigacao_quadrados_primorial.js

---
# Quadrados Perfeitos na Estrutura Primorial: Os "Topos"

> **Investigação Exploratória** — 2026-04-28
> Verificação computacional: [investigacao_quadrados_primorial.js](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/investigacao_quadrados_primorial.js)

---

## Achados Principais

### 🔥 Achado 1: p² só cai em POUQUÍSSIMOS spokes — e sempre os mesmos

Os quadrados de primos maiores que a base só podem cair em **resíduos quadráticos** do primorial. A filtragem é brutal:

| $P_k\#$ | Spokes do vazio | Spokes onde $p^2$ pode cair | Fração |
|---------|-----------------|----------------------------|--------|
| 6 | 2 | 1 → **{1}** | **50%** |
| 30 | 8 | 2 → **{1, 19}** | **25%** |
| 210 | 48 | 6 → **{1, 79, 109, 121, 151, 169}** | **12.5%** |

**A fração de spokes acessíveis aos quadrados decai como $1/2^k$!**

A cada nível primorial, os quadrados ficam confinados a metade dos spokes permitidos no nível anterior. Eles são literalmente "presos" em posições cada vez mais raras.

### 🔥 Achado 2: Todos os p² (para p > 5) têm p² mod 30 ∈ {1, 19} APENAS

```
p=7:  49 mod 30 = 19     p=11: 121 mod 30 = 1
p=13: 169 mod 30 = 19    p=17: 289 mod 30 = 19  
p=19: 361 mod 30 = 1     p=23: 529 mod 30 = 19
p=29: 841 mod 30 = 1     p=31: 961 mod 30 = 1
p=37: 1369 mod 30 = 19   p=41: 1681 mod 30 = 1
```

De 95 primos testados:
- **spoke 1**: ~40% dos quadrados  
- **spoke 19**: ~50% dos quadrados
- **spokes 4, 9, 25**: apenas p=2,3,5 (os primos da base)

> **Regra:** Para todo primo $p > 5$: $p^2 \equiv 1$ ou $p^2 \equiv 19 \pmod{30}$

**Prova:** Os primos > 5 estão nos spokes {1,7,11,13,17,19,23,29} de mod 30. Calculando $s^2 \bmod 30$ para cada:

| Spoke $s$ | $s^2$ | $s^2 \bmod 30$ |
|-----------|-------|-----------------|
| 1 | 1 | **1** |
| 7 | 49 | **19** |
| 11 | 121 | **1** |
| 13 | 169 | **19** |
| 17 | 289 | **19** |
| 19 | 361 | **1** |
| 23 | 529 | **19** |
| 29 | 841 | **1** |

4 spokes dão **1**, 4 spokes dão **19**. Nenhuma outra possibilidade. ✅

### 🔥 Achado 3: No nível 210, só 6 spokes de 48 são quadrados

Os 6 spokes onde quadrados podem viver no domínio 210:

$$\boxed{p^2 \bmod 210 \in \{1, 79, 109, 121, 151, 169\}}$$

São **exatamente** os resíduos quadráticos do grupo $(Z/210Z)^*$. Os outros **42 spokes são inacessíveis para quadrados**.

Isso significa: se um número $N$ no vazio está num spoke ∉ {1,79,109,121,151,169}, ele **não pode ser um quadrado perfeito** — é primo ou um produto de primos distintos.

### 🔥 Achado 4: A transição DENTRO/FORA — o "topo" está em k=3

```
k=1: P1# = 2,     p²₂ = 9       → p² FORA de P#  (ratio 4.5)
k=2: P2# = 6,     p²₃ = 25      → p² FORA de P#  (ratio 4.2)
k=3: P3# = 30,    p²₄ = 49      → p² FORA de P#  (ratio 1.6)  ← QUASE!
k=4: P4# = 210,   p²₅ = 121     → p² DENTRO de P#  (57.6%)   ← TRANSIÇÃO!
k=5: P5# = 2310,  p²₆ = 169     → p² DENTRO de P#  (7.3%)
k=6: P6# = 30030, p²₇ = 289     → p² DENTRO de P#  (0.96%)
```

**A partir de $P_4\# = 210$, o quadrado do próximo primo fica DENTRO do domínio.** A razão $p^2_{k+1}/P_k\#$ colapsa exponencialmente para zero.

Isso é a prova numérica de que:
> **Os primorials crescem super-exponencialmente ($P_k\# \sim e^{p_k}$) enquanto os quadrados crescem polinomialmente ($p_k^2$). Os quadrados são "topos" que ficam cada vez menores em relação à estrutura.**

### 🔥 Achado 5: O caso mágico p=29 → n²=841

Na decomposição primorial de $29^2 = 841$:
```
29² = 841 = 4×210 + 0×30 + 0×6 + 0×2 + 1
```

Coeficientes: **(0, 0, 0, 4, 0)** — todos zero exceto $c_4 = 4$ e semente = 1!

Isso significa que $29^2 \equiv 1 \pmod{210}$ — o quadrado de 29 "reinicia" o ciclo primorial. O mesmo ocorre com:
- $11^2 = 121 \equiv 1 \pmod{30}$ (reinicia no nível 30)
- $29^2 = 841 \equiv 1 \pmod{210}$ (reinicia no nível 210)  
- $41^2 = 1681 \equiv 1 \pmod{210}$ (outro reinício)
- $71^2 = 5041 \equiv 1 \pmod{210}$ (outro reinício)

**Padrão:** Os quadrados que caem no spoke 1 "reiniciam" o odômetro primorial — são os "topos" mais puros.

---

## Achado 6: A Fórmula dos Resíduos Quadráticos Primoriais

### 6.1. A Contagem Exata

O número de resíduos quadráticos no grupo $(Z/P_k\#Z)^*$ é:

$$\text{QR}(P_k\#) = \prod_{i=1}^{k} \frac{p_i - 1}{2} = \frac{\varphi(P_k\#)}{2^k}$$

(exceto para $p=2$, onde QR inclui os pares)

Para spokes do vazio (coprimos com $P_k\#$):

| $k$ | $P_k\#$ | $\varphi(P_k\#)$ | QR nos spokes | Fração |
|-----|---------|-------------------|---------------|--------|
| 2 | 6 | 2 | 1 | $1/2$ |
| 3 | 30 | 8 | 2 | $1/4$ |
| 4 | 210 | 48 | 6 | $1/8$ |
| 5 | 2310 | 480 | 30 | $1/16$ |

**A fração de spokes QR é exatamente $1/2^{k-1}$ !**

### 6.2. Por que $1/2^k$?

Cada primo $p > 2$ divide os seus resíduos em:
- **QR** (resíduos quadráticos): $(p-1)/2$ valores
- **QNR** (não-quadráticos): $(p-1)/2$ valores

Pelo CRT, como os $p_i$ são coprimos, os QR de $P_k\#$ são o produto dos QR individuais:

$$\frac{(p_1-1)/2 \times (p_2-1)/2 \times \cdots}{(p_1-1) \times (p_2-1) \times \cdots} = \frac{1}{2^{k-1}}$$

### 6.3. Implicação: Quadrados como "Topos" Raros

A cada nível primorial que adicionamos, os quadrados ficam confinados a **metade dos spokes anteriores**. Assintoticamente:

$$\text{Fração de spokes onde } n^2 \text{ pode cair} = \frac{1}{2^{k-1}} \xrightarrow{k \to \infty} 0$$

> **Os quadrados perfeitos são "topos" na estrutura primorial que se tornam exponencialmente raros.** Enquanto o vazio encolhe como $e^{-\gamma}/\ln P$ (logarítmico), os quadrados dentro do vazio encolhem como $1/2^k$ (exponencial) — incomparavelmente mais rápido.

---

## Achado 7: A Hierarquia dos "Topos"

### 7.1. Três Tipos de Quadrados na Estrutura

```
Tipo 1: p² com p na base  (p = 2,3,5,7)
  → Esses quadrados DEFINEM a zona segura
  → São as fronteiras entre "primos grátis" e "lixo possível"

Tipo 2: p² com p² ≡ 1 (mod P#)  (p = 11, 29, 41, 71, ...)
  → Esses quadrados REINICIAM o ciclo
  → São os "topos" que caem no spoke identidade

Tipo 3: p² com p² ≡ 19 (mod 30)  ou outros QR
  → Esses quadrados caem em spokes QR fixos
  → São os "topos" em posições previsíveis
```

### 7.2. A Estrutura Visual

```
Vazio de P₃# = 30 (8 spokes):

Spoke:  1    7   11   13   17   19   23   29
       ■□   □□   □□   □□   □□   ■□   □□   □□
       QR   --   --   --   --   QR   --   --

Apenas os spokes 1 e 19 podem conter quadrados.
Os outros 6 spokes são LIVRES de quadrados — NUNCA um n² cai neles.
```

---

## Síntese

| Propriedade | Fórmula | Significado |
|-------------|---------|-------------|
| QR nos spokes | $\varphi(P_k\#)/2^{k-1}$ | Quadrados cabem em cada vez menos spokes |
| Fração QR | $1/2^{k-1}$ | Decaimento exponencial |
| $p^2_{k+1}/P_k\#$ | $\to 0$ exponencialmente | Quadrados ficam cada vez menores que o domínio |
| Spokes QR mod 30 | $\{1, 19\}$ apenas | Regra binária: $p^2 \bmod 30 \in \{1, 19\}$ |
| Reinícios | $p^2 \equiv 1 \pmod{P\#}$ | "Topos" que zeram o odômetro |

> **Os quadrados perfeitos são "topos" na estrutura primorial em três sentidos:**
> 1. **Zona Segura:** $p^2$ é o teto da zona onde todos são primos
> 2. **Confinamento:** $n^2$ só pode viver em $1/2^{k-1}$ dos spokes — exponencialmente raro
> 3. **Escala:** $p^2 \ll P\#$ para $k \geq 4$ — o topo fica minúsculo no domínio

> A relação com a série geométrica: cada fator $(1-1/p)$ na cascata corta pela **metade** os QR disponíveis. Os quadrados são o **termo $s=2$** da zeta: $\zeta(2) = \pi^2/6$.

---

## Referências Internas

- [investigacao_quadrados_primorial.js](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/investigacao_quadrados_primorial.js) — Script de verificação (9 partes)
- [serie_geometrica_primorial.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/teorias/descobertas/serie_geometrica_primorial.md) — Isomorfia série geométrica ↔ cascata
- [teoria_do_vazio.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/teorias/descobertas/teoria_do_vazio.md) — Zona segura e fertilidade
- [dna_primorial_tabela4.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/teorias/descobertas/dna_primorial_tabela4.md) — Portais de conjugação
