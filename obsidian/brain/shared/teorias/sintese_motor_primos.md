# Síntese: O Motor dos Primos

> **Conclusão unificada** — 2026-04-28
> Cruzamento de: série geométrica, quadrados perfeitos, fórmulas das bases

---

## As Três Peças

| Documento | Descoberta Central |
|-----------|-------------------|
| **Série Geométrica** | Filtro $(1-1/p)$ × Anti-filtro $(1+1/p+1/p^2+\cdots)$ = 1 |
| **Quadrados** | $p^2$ cabe em $1/2^{k-1}$ dos spokes; escala colapsa como $p^2/P\# \to 0$ |
| **Fórmulas das Bases** | $P_{k+1} = P_k \times \min\{m > 1 : \gcd(m, P_k) = 1\}$ — auto-geração |

---

## O Cruzamento: Três Taxas de Decaimento

Quando cruzamos as três investigações, emerge uma hierarquia de **três velocidades**:

| O que decai | Taxa | Tipo | Fonte |
|-------------|------|------|-------|
| **Fração do vazio** $\varphi(P\#)/P\#$ | $\sim e^{-\gamma}/\ln p_k$ | Logarítmica (lenta) | Série geométrica |
| **Fração QR** (spokes de $n^2$) | $1/2^{k-1}$ | Exponencial (rápida) | Quadrados |
| **Zona segura** $p^2_{k+1}/P_k\#$ | $\sim p_k^2/e^{p_k}$ | Super-exponencial (brutal) | Fórmulas das bases |

```
Velocidade de decaimento:

  Vazio:     ████████████████████████████  (lenta — logarítmica)
  Quadrados: ████████████                  (rápida — exponencial)
  Zona segura: ████                        (brutal — super-exponencial)
```

### O que isso significa

À medida que subimos na cascata primorial:

1. **O vazio encolhe devagar** — sempre ~56% dos seus habitantes são primos (Mertens). O filtro é suave.

2. **Os quadrados desaparecem depressa** — a cada nível, metade dos spokes de quadrados é eliminada. O "lixo quadrático" se confina a posições cada vez mais raras.

3. **A zona segura colapsa instantaneamente** — para $k \geq 4$, o teto $p^2_{k+1}$ é minúsculo comparado ao domínio $P_k\#$. A região de "primos grátis" vira um ponto.

---

## A Conclusão: O Motor

### A Operação Fundamental

Tudo se reduz a **uma única operação recursiva**:

$$\boxed{P_{k+1} = P_k \times \min\{m > 1 : \gcd(m, P_k) = 1\}}$$

Essa operação faz **três coisas simultaneamente**:

| Ação | Consequência | Medida |
|------|-------------|--------|
| **Descobre** $p_{k+1}$ | O menor coprimo é o próximo primo | Fórmula 1 |
| **Expande** o domínio por $\times p_{k+1}$ | O primorial cresce super-exponencialmente | $P\# \sim e^{p_k}$ |
| **Filtra** $1/p_{k+1}$ do vazio | A série geométrica acumula o custo | $\prod 1/(1-1/p)$ |

E como subproduto:
- **O quadrado** $p_{k+1}^2$ marca a fronteira da nova zona segura
- **Os QR** perdem metade dos spokes disponíveis
- **O anti-filtro** ganha mais um fator $p/(p-1)$, tendendo a $\zeta(1)$

### A Equação Unificada

Combinando as três peças:

$$\underbrace{P_k\#}_{\text{Base (auto-gerada)}} = \underbrace{\varphi(P_k\#)}_{\text{Vazio}} \times \underbrace{\prod_{i=1}^{k} \frac{p_i}{p_i-1}}_{\text{Séries geométricas}} = \underbrace{\varphi(P_k\#)}_{\text{Vazio}} \times \underbrace{\frac{1}{\text{Fração do vazio}}}_{\text{Anti-filtro}}$$

E dentro desse vazio:
- Os **quadrados** ocupam $1/2^{k-1}$ dos spokes
- A **zona segura** cobre $p_{k+1}^2 / P_k\#$ do domínio
- Os **primos** são tudo que sobra após remover os quadrados e compostos

### O Diagrama do Motor

```
     ┌──────────────────────────────────────────────────────┐
     │              P_k# (DOMÍNIO PRIMORIAL)                │
     │                                                      │
     │  ┌────────────────────────────────────────────────┐  │
     │  │         VAZIO: φ(P#) spokes (~e^{-γ}/ln p)    │  │
     │  │                                                │  │
     │  │  ┌──────────────────────────────────────────┐  │  │
     │  │  │  Spokes QR: φ(P#)/2^{k-1}               │  │  │
     │  │  │  (onde quadrados podem existir)           │  │  │
     │  │  │                                          │  │  │
     │  │  │  ┌────────────────────────────────────┐  │  │  │
     │  │  │  │ ZONA SEGURA: [1, p²_{k+1})         │  │  │  │
     │  │  │  │ (todos primos, zero custo)          │  │  │  │
     │  │  │  │ → vira um PONTO para k ≥ 4         │  │  │  │
     │  │  │  └────────────────────────────────────┘  │  │  │
     │  │  └──────────────────────────────────────────┘  │  │
     │  └────────────────────────────────────────────────┘  │
     └──────────────────────────────────────────────────────┘
     
     Próximo passo: P_{k+1} = P_k × min{coprimo > 1}
                              ↓
                    ┌────────────────┐
                    │ DESCOBRE p_{k+1} │ ← o primo é EFEITO,
                    │ EXPANDE domínio  │    não CAUSA
                    │ FILTRA 1/p_{k+1} │
                    └────────────────┘
```

---

## A Inversão Filosófica

A visão tradicional:
> "Os primos existem → definimos primorials → calculamos o vazio."

O que as três investigações mostram:
> **O primorial se auto-expande → descobre o próximo primo como subproduto → a série geométrica mede o custo → o quadrado marca o limite.**

### Os primos não são a causa. São o EFEITO.

A causa é a **operação de coprimalidade recursiva**:
1. Comece com 2 (o menor primo — inevitável)
2. Pergunte "quem é coprimo a mim?" → descobre 3
3. Absorva 3, expanda → pergunte de novo → descobre 5
4. Repita infinitamente

A cada passo:
- A **série geométrica** $1/(1-1/p)$ quantifica o custo da absorção
- O **quadrado** $p^2$ marca até onde o nível anterior garante primalidade
- O **primorial** $P\#$ define o novo domínio completo

Essas três quantidades — série, quadrado, primorial — são os **três ponteiros** do mesmo relógio. Elas medem aspectos diferentes de uma única operação.

---

## As Três Fórmulas Unificadas

$$\boxed{\text{GERADOR: } P_{k+1} = P_k \times \min\{\gcd(m, P_k) = 1\}}$$

$$\boxed{\text{MEDIDA: } \frac{P_k}{\varphi(P_k)} = \prod \frac{1}{1-1/p_i} = \text{produto parcial de } \zeta(1)}$$

$$\boxed{\text{LIMITE: } \frac{\text{QR}(P_k)}{\varphi(P_k)} = \frac{1}{2^{k-1}} \to 0}$$

Em palavras:
- O **Gerador** cria o próximo nível e descobre o próximo primo
- A **Medida** (série geométrica) quantifica quanto do espaço foi consumido
- O **Limite** (quadrados) marca onde o conhecimento determinístico acaba

---

## Implicações

### Para a pesquisa de primos
A distribuição dos primos é completamente determinada pela auto-expansão primorial. O PNT, Mertens, e os zeros da zeta são consequências — não causas.

### Para fatoração
Os quadrados ocupam $1/2^{k-1}$ dos spokes. Num semi-primo $N = p \times q$, o spoke de $N$ é $\text{spoke}(p) \times \text{spoke}(q)$. Como $p$ e $q$ são primos (NÃO quadrados), eles estão nos $1 - 1/2^{k-1}$ spokes que quadrados NÃO acessam. Isso restringe a busca.

### Para verificação de primalidade
Se $N$ está num spoke não-QR de $P_k\#$, ele NÃO é um quadrado perfeito — eliminando uma classe inteira de compostos em O(1).

---

## Referências

- [serie_geometrica_primorial.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/teorias/descobertas/serie_geometrica_primorial.md) — Isomorfia série ↔ cascata
- [quadrados_primorial.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/teorias/descobertas/quadrados_primorial.md) — Quadrados como topos
- [formulas_bases_primoriais.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/teorias/descobertas/formulas_bases_primoriais.md) — Fórmula auto-referencial
