# Descobertas sobre Domínios Primoriais e Melhorias para o DP

> Sessão de pesquisa — 2026-04-18
> Arquivos relacionados: `primos_dp.js`, `primos_dp_bridge.js`, `primos_por_adicao.js`, `primos_recursivos.js`, `primeiro_lixo.js`, `filtro_razao.js`

---

## 1. Anatomia dos Domínios Primoriais

Cada domínio primorial P_k# tem uma estrutura bem definida:

```
DOMÍNIO          CANDIDATOS    PRIMOS    LIXO    INTRUSOS     PRIMEIRO LIXO
─────────────────────────────────────────────────────────────────────────────
Base 2   [2, 5]         2         2       0     0 primos     (nenhum)
Base 6   [6, 29]        8         7       1     1: {5}       25 = 5²
Base 30  [30, 209]      48        36      12    3: {7,11,13}         49 = 7²
Base 210 [210, 2309]    480       297     183   11: {11..47}         221 = 13×17
Base 2310[2310, 30029]  5760      2905    2855  35: {13..173}        2323 = 23×101
```

**Fórmula dos intrusos**: quantidade = π(√próximo_P#) - π(P_k)

---

## 2. Descoberta: Construção Recursiva — P = Q + prev_P#

> **Primos podem ser GERADOS por adição, não por divisão.**

### A fórmula

```
novo_primo = primo_anterior + primorial_anterior
FILTRO: remover se divisível pelo novo primo da base
```

### Exemplo: Base {2,3,5}, encontrar primos de 7 a 30

```
P = Q + 6   onde 6 = 2×3 (primorial anterior), filtrar ÷5

  Q=5  → 5 + 6 = 11  → 11%5 = 1 → PRIMO ✓
  Q=7  → 7 + 6 = 13  → 13%5 = 3 → PRIMO ✓
  Q=11 → 11 + 6 = 17 → 17%5 = 2 → PRIMO ✓
  Q=13 → 13 + 6 = 19 → 19%5 = 4 → PRIMO ✓
  Q=17 → 17 + 6 = 23 → 23%5 = 3 → PRIMO ✓
  Q=19 → 19 + 6 = 25 → 25%5 = 0 → LIXO! (5²)
  Q=23 → 23 + 6 = 29 → 29%5 = 4 → PRIMO ✓

Resultado: {7, 11, 13, 17, 19, 23, 29} — TODOS os primos de 7 a 30!
Custo: 7 somas + 7 divisões (por 5 apenas)
```

### Por que funciona

- Q é primo → Q é coprimo a prev_P# (=2×3)
- Q + prev_P# ≡ Q (mod 2) → continua ímpar → coprimo a 2
- Q + prev_P# ≡ Q (mod 3) → continua não-÷3 → coprimo a 3
- **Automaticamente coprimo ao primorial anterior!**
- Único risco: ser ÷ pelo novo primo da base (5)
- UMA divisão por candidato!

### Generalização

```
Nível 2→3: P = Q + 6,   filtrar ÷5   (base 30)
Nível 3→4: P = Q + 30,  filtrar ÷7   (base 210)
Nível 4→5: P = Q + 210, filtrar ÷11  (base 2310)
```

Para cobrir o primorial inteiro, replicar em ciclos:

```
Ciclo k: Q + k × prev_P#, filtrar ÷ novo_primo
```

### Construção da roda como replicação

Os spokes de wheel-P*k# são construídos dos spokes de wheel-P*{k-1}#:

```
Spokes(P_k#) = { s + k × P_{k-1}# : s ∈ Spokes(P_{k-1}#), k=0..P_k-1 }
             \ { múltiplos de P_k }
```

Cada spoke gera P*k cópias, uma é removida (÷P_k). Total: φ(P*{k-1}#) × (P_k - 1) = φ(P_k#).

---

## 3. Descoberta: Filtro por Razão

```
P × (prev_P# / P#) = P / novo_primo
Resultado inteiro → P divisível pelo novo primo → LIXO
```

### Quando basta UMA divisão para eliminar TODO o lixo?

```
Condição: P# < P²_{k+1} (primorial dentro da zona segura)

Base  6:   6  <  25 = 5²  → ✅ 1 teste basta
Base 30:  30  <  49 = 7²  → ✅ 1 teste basta
Base 210: 210 > 121 = 11² → ❌ intrusos escapam
```

Para bases ≤ 30, o filtro por razão é **perfeito** — uma operação por candidato.
Para bases ≥ 210, os intrusos criam lixo que não é capturado pelo filtro simples.

---

## 4. Descoberta: Estratégia de Ponte (Bridge)

> **O gap entre zona segura e primorial é preenchido pelos intrusos já conhecidos.**

### Estrutura do domínio

```
┌──── Zona Segura ──────────┬───────── Ponte ──────────────┐
2              P_{k+1}²                                   P_k#
│ coprimo = PRIMO (GRÁTIS)  │ testar SÓ contra intrusos   │
│ 0 divisões                │ ~92-95% economia             │
└───────────────────────────┴──────────────────────────────┘
```

### Economia medida

| Base  | Primorial | Gap cand. | Intrusos | Bridge     | Ingênuo   | Economia |
| ----- | --------- | --------- | -------- | ---------- | --------- | -------- |
| 210   | 210       | 21        | 2        | 29 div     | 540       | 95%      |
| 2310  | 2.310     | 445       | 10       | 2.231 div  | 32.130    | 93%      |
| 30030 | 30.030    | 5.704     | 34       | 91.033 div | 1.189.680 | 92%      |

### Por que funciona

1. **Roda** elimina ~80% dos números (só olha coprimos de P#)
2. **Zona segura** dá primos de graça (zero divisões)
3. **Intrusos** já foram descobertos na zona segura!
4. No gap, testa cada candidato SÓ contra intrusos (não contra base)
5. Early exit (parar quando intruso² > candidato) corta trabalho pela metade

---

## 5. Descoberta: O Primeiro Lixo e P# + P\_{k+1}

### P# + 1 (primorial + 1)

```
 2 + 1 =      3  PRIMO ✅
 6 + 1 =      7  PRIMO ✅
30 + 1 =     31  PRIMO ✅
210 + 1 =    211  PRIMO ✅
2310 + 1 =  2311  PRIMO ✅
30030 + 1 = 30031  COMPOSTO ❌ (59×509)
```

P# + 1 é primo para bases pequenas mas **não é regra universal** (falha a partir de 30030).

### P# + P\_{k+1} (primorial + próximo primo)

```
  6 + 5  = 11     PRIMO   (zona segura: 11 < 49)
 30 + 7  = 37     PRIMO   (zona segura: 37 < 121)
210 + 11 = 221    LIXO!   13×17 = PRIMEIRO LIXO do domínio ✅
2310 + 13 = 2323  LIXO!   23×101 = PRIMEIRO LIXO do domínio ✅
30030 + 17 = 30047 PRIMO  (primeiro lixo é 30031 = P#+1)
```

### Três regimes

| Regime            | Bases     | P#+1                   | P#+P_next        | 1º Lixo         |
| ----------------- | --------- | ---------------------- | ---------------- | --------------- |
| Zona segura cobre | 2, 6, 30  | primo                  | primo            | P²_next (longe) |
| Transição         | 210, 2310 | primo                  | **= 1º lixo** ✅ | P#+P_next       |
| P#+1 composto     | 30030+    | **composto = 1º lixo** | primo            | P#+1            |

A coincidência P#+P_next = primeiro lixo só vale nos **níveis 4 e 5**.

---

## 6. Cadeia de Bootstrap Auto-Suficiente

> **Cada nível se auto-abastece: a cascata de zonas seguras SEMPRE fornece
> todos os intrusos necessários antes de precisar deles.**

### A cascata completa

```
PASSO 0: Axioma — 2 é primo.

PASSO 1: Base {2}, zona segura até 8
  Ímpares em [3, 8]: {3, 5, 7} → PRIMOS (< 3²=9)

PASSO 2: Base {2,3}, zona segura até 24
  Spokes de wheel-6: {1, 5}
  Ciclar em [5, 24]: {5, 7, 11, 13, 17, 19, 23} → PRIMOS (< 5²=25)

PASSO 3: Base {2,3,5}, zona segura até 48
  P = Q + 6, filtrar ÷5
  → {7, 11, 13, 17, 19, 23, 29} → PRIMOS (< 7²=49)
  ↑ Agora temos intrusos até 47 → cobre base 210! ✅

PASSO 4: Base {2,3,5,7}, zona segura até 120
  Ciclos de spokes-30, filtrar ÷7 → primos até 113

...e assim por diante.
```

### Tabela de cobertura

```
Nível   Base             Zona Segura   Conhece até   Cobre intrusos de
──────────────────────────────────────────────────────────────────────
  1     {2}              até 8         7             —
  2     {2,3}            até 24        23            —
  3     {2,3,5}          até 48        47            Base 210 (√2310≈48) ✅
  4     {2,3,5,7}        até 120       113           —
  5     {2,3,5,7,11}     até 168       167           —
  6     {2,3,5,7,11,13}  até 288       283           Base 2310 (√30030≈173) ✅
```

### Base de multiplicação real para cada domínio

```
Domínio 30:   roda {2,3,5} + intrusos {7,11,13}    → multiplicar até 13
Domínio 210:  roda {2,3,5,7} + intrusos {11,...,47}  → multiplicar até 47
Domínio 2310: roda {2,3,5,7,11} + intrusos {13,...,173} → multiplicar até 173
```

A roda cuida de {2,...,P_k} automaticamente (zero custo por candidato).
Os intrusos são o **custo extra** — criam lixo por multiplicação entre si.

---

## 7. Aplicações Futuras para o DP

### Otimização 1: Construção por translação (não por teste)

Em vez de testar cada número para coprimality, **construir** candidatos por:

```
candidato = spoke + k × prev_P#
```

Elimina a necessidade de testar ÷ base primes.

### Otimização 2: Filtro mínimo

Na zona segura: **zero divisões** — todo candidato construído é primo.
No gap: **apenas ÷ intrusos** (não ÷ base primes, a roda já cuidou).

### Otimização 3: Precomputar spokes

Os spokes de cada nível são construídos recursivamente do nível anterior:

```
Spokes(P_k#) = replicar Spokes(P_{k-1}#) × P_k vezes, filtrar ÷P_k
```

Computar uma vez, reutilizar em todos os ciclos.

### Otimização 4: Geração direta de lixo

Em vez de testar candidatos contra intrusos, **gerar o lixo diretamente**:

```
lixo = { p × q : p, q ∈ intrusos, p×q ≤ P_k# }
primos = candidatos - lixo
```

Quando |intrusos| é pequeno, isso pode ser mais rápido que testar cada candidato.

---

## Arquivos de código

| Arquivo                                                                                        | Descrição                                        |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| [primos_dp.js](file:///c:/Users/guilh/projects/javascript/primos/primos_dp.js)                 | Algoritmo DP original — cascata de zonas seguras |
| [primos_dp_bridge.js](file:///c:/Users/guilh/projects/javascript/primos/primos_dp_bridge.js)   | Estratégia de ponte — preencher gap com intrusos |
| [primos_por_adicao.js](file:///c:/Users/guilh/projects/javascript/primos/primos_por_adicao.js) | Geração por adição — caminhar gaps da roda       |
| [primos_recursivos.js](file:///c:/Users/guilh/projects/javascript/primos/primos_recursivos.js) | Construção recursiva — P = Q + prev_P#           |
| [primeiro_lixo.js](file:///c:/Users/guilh/projects/javascript/primos/primeiro_lixo.js)         | Análise de P#+1 e P#+P_next como primeiro lixo   |
| [filtro_razao.js](file:///c:/Users/guilh/projects/javascript/primos/filtro_razao.js)           | Filtro por razão — P×(prev_P#/P#) inteiro = lixo |

## 8. Anatomia dos Intrusos

Para cada domínio primorial $P_k\#$, os intrusos formam o conjunto de primos $p$ tal que:

$$P_k < p \leq \sqrt{P_{k+1}\#}$$

Eles são chamados "intrusos" porque não fazem parte da base do primorial, mas são pequenos o suficiente para que seus múltiplos caiam dentro do domínio atual (gerando "lixo").

### 8.1. O Menor Intruso (A Base da Zona Segura)

> **O menor intruso é SEMPRE o próximo primo, $P_{k+1}$.**

Isso ocorre porque, pelo Postulado de Bertrand, $P_{k+1} \leq P_k\#$ para todo $k \geq 2$.  
Como ele é o menor intruso, ele determina o **primeiro lixo** do domínio:

$$Primeiro Lixo = (P_{k+1})^2$$

Isso define o limite exato da **Zona Segura**. Qualquer candidato gerado menor que $P_{k+1}^2$ é garantidamente primo sem necessidade de divisões.

### 8.2. O Maior Intruso (O Teto do Lixo)

> **O maior intruso é o maior primo $p \leq \sqrt{P_{k+1}\#}$.**

Ele determina o **último lixo** do domínio (o maior múltiplo de intrusos antes do final do primorial).
O último lixo é aproximadamente o quadrado do maior intruso. Como o maior intruso está muito próximo de $\sqrt{P_{k+1}\#}$, temos:

$$Último Lixo \approx (\sqrt{P_{k+1}\#})^2 = P_{k+1}\#$$

**Conclusão:** O lixo não se concentra apenas no início ou meio; ele se estende até o limite absoluto do domínio. A razão $\frac{Último Lixo}{P_{k+1}\#}$ tende rapidamente a $0.9999$ conforme $k$ aumenta.

---

## 9. A Divergência dos Intrusos e a Redução da Zona Segura

A característica mais marcante dos intrusos é como eles se espalham.

### 9.1. Crescimento Assimétrico

- O **menor intruso** ($P_{k+1}$) cresce logaritmicamente: $\sim k \ln(k)$
- O **maior intruso** ($\approx \sqrt{P_{k+1}\#}$) cresce exponencialmente: $\sim e^{\sqrt{k \ln(k)}}$

Isso cria uma **divergência fundamental**. A razão entre o maior e o menor intruso cresce sem limites:

$$\frac{\text{Maior Intruso}}{\text{Menor Intruso}} \approx \sqrt{\frac{P_k\#}{P_{k+1}}}$$

### 9.2. A Zona Segura Encolhe

A consequência direta do crescimento lento de $P_{k+1}$ frente ao crescimento explosivo de $P_{k+1}\#$ é que a **Zona Segura se torna irrelevante** em domínios maiores.

| Nível (k) | Base         | Fração do Domínio na Zona Segura |
| --------- | ------------ | -------------------------------- |
| 3         | {2,3,5}      | 23.3%                            |
| 4         | {2,3,5,7}    | 5.2%                             |
| 5         | {2,3,5,7,11} | 0.56%                            |
| 6         | {2,...,13}   | 0.057%                           |
| 7         | {2,...,17}   | 0.0037%                          |

> **Paradigma:** Para $k \geq 5$, a "Estratégia de Ponte" não é apenas uma otimização; ela **é** o algoritmo. Quase todo o domínio está fora da zona segura e precisa ser filtrado contra intrusos.

---

## 10. Prova de Auto-suficiência (Bootstrap Chain)

> **A cascata de zonas seguras SEMPRE fornece todos os intrusos necessários antes de precisar deles.**

Para filtrar o domínio $P_{k+1}\#$, precisamos de todos os primos até $\sqrt{P_{k+1}\#}$. A prova de que sempre teremos esses primos sem "olhar para frente" baseia-se no Postulado de Bertrand:

1. Sabemos que $P_{k+1} < P_k\#$ para $k \geq 2$.
2. Portanto, $\sqrt{P_{k+1}\#} = \sqrt{P_k\# \times P_{k+1}} < \sqrt{P_k\# \times P_k\#} = P_k\#$.
3. O algoritmo no nível $k$ sempre mapeia completamente o domínio até $P_k\#$.
4. Como os intrusos do nível $k+1$ estão todos abaixo de $P_k\#$, eles **já foram descobertos** no passo anterior.

A cadeia nunca trava. Cada nível gera o combustível (intrusos) necessário para o próximo.

---

## 11. Verificação Empírica de $\sqrt{P_{k+1}\#}$

Fizemos uma verificação profunda (até $k=24$, onde $\sqrt{P_{25}\#} \approx 1.5 \times 10^{18}$):

**O maior intruso é o primo mais próximo de $\sqrt{P_{k+1}\#}$?**

- **NÃO necessariamente.** Em ~30% dos casos, o primo logo _acima_ de $\sqrt{P_{k+1}\#}$ está mais perto da raiz do que o maior intruso (que está estritamente abaixo).
- **Exceções incríveis:** Para $k=2$ ($\sqrt{30} \to 5$) e $k=5$ ($\sqrt{30030} \to 173$), a parte inteira da raiz do primorial **é exatamente um número primo**, fazendo o gap ser literalmente zero.

**O Gap de Cramér:**
Mesmo quando não é exato, o "gap" (a distância entre a raiz do primorial e o maior intruso) é minúsculo. Para um alvo de $1.5 \times 10^{18}$, o erro foi de apenas $67$. Isso valida a conjectura de Cramér na prática e confirma que, para fins computacionais, o maior intruso é efetivamente $\sqrt{P_{k+1}\#}$.

### 12 Bits

O tamanho em bits do primorial é proporcional ao próprio primo da base.

Ou seja: se você me disser "o primorial tem 1000 bits", eu sei imediatamente que o maior primo da base é aproximadamente 1000 × ln(2) ≈ 693. E vice-versa: se o maior primo é 997, o primorial ocupa ~1438 bits.

---

## 13. Cascata de Módulos: A Hierarquia Restrita do DNA Primorial

Na Tabela 4 (Expansão Polinomial / DNA Primorial), observou-se empiricamente uma regra de exclusão fascinante: **É impossível um número primo ter a coluna da Base 2 e da Base 30 preenchidas, mas a coluna da Base 6 vazia.** As bases funcionam em uma ordem estrita e interdependente.

Isso acontece porque a decomposição em bases primoriais é exatamente a aplicação sucessiva do módulo da maior base para a menor (um processo _top-down_).

Exemplos clássicos de decomposição (ignorando a semente `+ 1` final):

- **37**: $37 \pmod{30} = 7 \implies 7 \pmod{6} = 1 \implies 1 < 2 \implies \mathbf{30 + 6}$
- **41**: $41 \pmod{30} = 11 \implies 11 \pmod{6} = 5 \implies 5 \pmod{2} = 1 \implies \mathbf{30 + 6 + (2 \times 2)}$ (onde $2 \times 2 = 4$)

### Por que a Base 6 nunca pode ser "pulada" se a Base 2 existir?

Para que um número **não tenha** coeficiente na Base 6, o resto que sobra da Base 30 ($r_{30}$) precisa ser **menor que 6** ($r_{30} < 6$).

Os únicos números menores que 6 são: `1, 2, 3, 4, 5`.
No entanto, como estamos lidando com primos maiores que 5, o resto $r_{30}$ **precisa ser coprimo a 30**.

- 2, 3 e 4 não são coprimos (são divisíveis por 2 ou 3).
- 5 não é coprimo (divisível por 5).

Portanto, a única forma de a Base 6 ficar vazia é se **$r_{30} = 1$**.

Se o resto que entra na próxima etapa é $1$, quando tentamos extrair a Base 2, fazemos $1 \pmod{2}$, o que significa que o coeficiente da Base 2 será $0$ (pois $1 < 2$).

**Conclusão Matemática:** Se a Base 6 está vazia, o resto obedece obrigatoriamente a $r=1$, o que força a Base 2 a também ficar vazia. Essa cascata prova que as colunas do DNA Primorial não são variáveis independentes, mas sim **engrenagens travadas pela regra de coprimalidade**. Você não pode "ativar" uma engrenagem menor (Base 2) sem que o dente da engrenagem intermediária (Base 6) tenha sido girado.
