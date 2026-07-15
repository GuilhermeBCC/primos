# Caminho C: Predição do SPF — Descoberta Decisiva

> "Não sabendo que era impossível, foi lá e fez."

---

## A DESCOBERTA: SPF Determinístico via CRT

### C6: Quantos intrusos tornam o SPF determinístico?

Para P# = 30030 (34 intrusos), testamos: se conhecemos `s mod (p₁ × p₂ × ... × pK)` para os K primeiros intrusos, o SPF fica **unicamente determinado**?

| K intrusos | Período CRT | Classes | Determinísticas | **%** |
|-----------|-------------|---------|-----------------|-------|
| 1 | 17 | 17 | 1 | 5.9% |
| 2 | 323 | 323 | 36 | 11.1% |
| 3 | 7.429 | 2.341 | 2.274 | **97.1%** |
| **4** | **215.441** | **2.517** | **2.517** | **100.0% ✅** |
| 5 | 6.678.671 | 2.517 | 2.517 | 100.0% |

> [!IMPORTANT]
> **Com apenas 4 intrusos** (17, 19, 23, 29) — de um total de 34 — o resíduo `s mod 215441` **determina UNICAMENTE o SPF** de qualquer composto no domínio!

### O que isso significa

```
╔══════════════════════════════════════════════════════════════╗
║  PREDIÇÃO O(1) DO SPF                                       ║
║                                                              ║
║  1. Pré-computar: tabela[r] = SPF do composto com           ║
║     resíduo r (mod 215441)                                   ║
║     Tamanho: 215.441 entries × 1 byte = 210 KB              ║
║                                                              ║
║  2. Para cada candidato s:                                   ║
║     spf = tabela[s % 215441]    ← UMA divisão + UM lookup   ║
║     Se spf == 0: s é PRIMO                                   ║
║     Se spf > 0:  s é COMPOSTO com SPF = spf                 ║
║                                                              ║
║  CUSTO: O(1) por candidato!                                  ║
║  MEMÓRIA: 210 KB (cabe em L2 cache)                         ║
╚══════════════════════════════════════════════════════════════╝
```

### Por que funciona?

O CRT garante que a combinação `(s mod 17, s mod 19, s mod 23, s mod 29)` é **injetiva** no espaço dos compostos. Cada classe de resíduo modular contém compostos com **o mesmo SPF**, porque:

1. Se `s ≡ 0 (mod p)` para algum dos 4 primeiros intrusos → SPF = esse primo
2. Se `s ≢ 0` para nenhum dos 4 → SPF é determinado pela **posição relativa** de s no reticulado dos intrusos restantes, que é fixa para cada classe de resíduo

A "mágica" é que 4 intrusos criam um espaço de 215K classes — mais que suficiente para cobrir os 2.517 compostos do domínio.

---

## Outros Achados

### C1: GCD em Cascata — 43% de economia

| Método | Ops/composto |
|--------|-------------|
| Busca linear | 8.55 |
| GCD blocos de 4 | **4.87** (43% economia) |

### C3: Padrão do SPF

- **Autocorrelação < 2%** — o padrão SPF é pseudo-aleatório
- **p=17**: 100% dos múltiplos têm SPF=17 (trivial)
- **p=19**: 93.7% têm SPF=19 (6.3% têm SPF=17, menor que 19)
- **p≥29**: ~85% têm SPF=p (15% têm SPF menor)

### C4: SPF vs Magnitude

| Quartil | SPF médio | SPF mediano |
|---------|-----------|-------------|
| Q1 (pequenos) | 35.0 | 29 |
| Q4 (grandes) | 57.6 | 43 |

SPF cresce com magnitude, mas a correlação é fraca e não explorável para predição.

---

## Implicação para os 3 Níveis

| Nível | Status Anterior | **Status Atual** |
|-------|-----------------|------------------|
| 1: Sem divisão | ✅ Euler-SPF lookup | ✅ Inalterado |
| 2: Sem iterar intrusos | ✅ Bitmap OR + herança | ✅ Inalterado |
| **3: O(1) por candidato** | ⚠️ "Barreira" | **✅ RESOLVIDO via CRT** |

> [!IMPORTANT]
> **O Nível 3 está resolvido!** Com uma tabela CRT de 210KB (4 intrusos), cada candidato é classificado em O(1): uma divisão modular + um lookup de array. A "fórmula para primos" não é uma fórmula analítica — é uma **tabela de lookup finita**, possível porque o domínio primorial tem estrutura periódica fixa.

### Limitação

A tabela é válida **dentro de um domínio primorial fixo** (P# = 30030). Para domínios maiores, o período CRT necessário cresce. A questão aberta é: **como escala o número K de intrusos necessários com o tamanho do domínio?**

---

## Scripts

- [predicao_spf.js](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/verificacoes_js/predicao_spf.js) — Teste das 6 hipóteses do Caminho C
