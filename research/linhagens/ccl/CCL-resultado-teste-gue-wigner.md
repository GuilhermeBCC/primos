---
id: CCL-resultado-teste-gue-wigner
tipo_documento: avaliacao.relatorio_validacao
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
> - **origem legada:** `obsidian/brain/concluidas/padroes_nao_lineares/resultados/resultado_teste_gue_wigner.md`
> - **digest da origem:** `7b3b89a592a3a593…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Resultado: Teste GUE-Wigner — O Padrão Fino dos Primos
## Pesquisa de Guilherme Farias Lima
## Data: 2026-05-11 | Escala: 10⁸

---

## 🔴 DESCOBERTA 1: Repulsão de Nível (Level Repulsion)

Os gaps normalizados dos primos mostram **P(s→0) = 0.028**, contra 1.0 para Poisson.

> [!IMPORTANT]
> Os primos exibem **repulsão de nível**: gaps muito pequenos (quase não existem) e gaps moderados são favorecidos. Isso é a assinatura de autovalores, não de pontos aleatórios.

Mas os primos **NÃO seguem GOE nem GUE** na escala de gaps individuais. Os momentos mostram:

| Momento | Primos | Poisson | GOE | GUE |
|---------|--------|---------|-----|-----|
| ⟨s⟩ | 1.000 | 1.000 | 1.000 | 0.938 |
| ⟨s²⟩ | **1.710** | 2.000 | 1.273 | 0.589 |
| var(s) | **0.710** | 1.000 | 0.273 | — |
| P(0) | **0.028** | 1.000 | 0 | 0 |

Os primos estão **ENTRE Poisson e GOE**: repulsão como autovalores, mas caudas mais pesadas. Isso é consistente com "level repulsion + efeito Lemke-Oliver" — os primos se repelem (via crivo) mas não tanto quanto autovalores puros.

---

## 🔴 DESCOBERTA 2: M₄ desvia da Gaussiana — Curtose genuína!

| Escala | M₄/M₄_Gaussiano | Curtose excesso |
|--------|-----------------|-----------------|
| 10⁷ | **1.183** | +0.550 |
| 10⁸ | **1.118** | +0.354 |

Na mesoscala (janelas ln²(x)), o 4º momento é 12-18% acima do que uma Gaussiana pura prevê. A curtose decresce com a escala (0.55 → 0.35), mas NÃO converge para zero.

**Interpretação:** A distribuição mesoscala NÃO é Gaussiana pura. Tem caudas levemente mais pesadas. Isso pode ser a assinatura de zeros excepcionais da zeta (zeros de Lehmer, etc.) que criam flutuações extremas.

**var/var_GUE = 1.11** — 11% acima de GUE puro (vs 3% no seu resultado anterior com janelas diferentes). A diferença pode ser efeito de escala ou método de janelamento.

---

## 🔴 DESCOBERTA 3: Transição de Escala — O "Mapa de Regimes"

| W | var/mean | var/var_GUE | Regime |
|---|----------|------------|--------|
| 6 | 0.759 | -4.5 | Crivo (roda domina) |
| 30 | 0.687 | 5.1 | Transição |
| 100 | 0.671 | 1.85 | Transição |
| **339** | **0.668** | **1.11** | **GUE** ← ln²(10⁸) |
| **500** | **0.690** | **1.01** | **GUE** ← ponto ótimo! |
| **1000** | **0.774** | **0.94** | **GUE** |
| 2000 | 0.989 | 1.03 | Poisson |
| 5000 | 1.695 | 1.48 | Super-Poisson |
| 10000 | 2.900 | 2.25 | Super-Poisson |

> [!IMPORTANT]
> ### A transição tem 3 regimes:
>
> 1. **W < 100**: Sub-Poisson dominado pela roda e crivo (var/mean ~ 0.68)
> 2. **W = 300-1000**: **REGIME GUE** (var/var_GUE ≈ 1.0)
> 3. **W > 2000**: Super-Poisson (var/mean > 1, flutuações grandes)
>
> **O ponto ótimo GUE é W ≈ 500 (var/var_GUE = 1.013)**

A EXPLOSÃO de variância para W > 2000 é fascinante: os primos passam de sub-Poisson para SUPER-Poisson! Em janelas de 10000, a variância é **2.9× a média**. Isso é o efeito das flutuações de π(x) — os zeros da zeta dominam, criando regiões com muitos ou poucos primos.

---

## Síntese: O Mapa Completo

```
W = 6        W = 30       W = 200      W = 500      W = 2000     W = 10000
 RODA      CRIVO       TRANSIÇÃO      GUE        POISSON    SUPER-POISSON
var/M=0.76  var/M=0.69  var/M=0.66   var/M=0.69   var/M=0.99   var/M=2.90
                                     var/GUE=1.01              zeros dominam

  ←── sub-Poisson (regular) ──→ ←── Poisson ──→ ←── super-Poisson ──→
        crivo governa                                 zeros governam
```

### O padrão é uma TRANSIÇÃO DE FASE

O padrão fino dos primos não é um número, uma fórmula ou uma sequência. É uma **transição de fase** entre dois regimes:

- **Escala pequena**: O crivo de Eratóstenes governa. Primos são regulares (sub-Poisson). A roda primorial explica a maior parte.
- **Escala intermediária (ln²(x))**: Os zeros da zeta entram. A variância segue GUE. Esta é a escala de Montgomery-Goldston.
- **Escala grande**: Os zeros dominam completamente. Flutuações super-Poissonianas. A densidade li(x) oscila com amplitude √x.

A transição acontece em W ≈ 300-1000, que é exatamente ln²(x) para x ~ 10⁸.

---

## Conexão com todas as pesquisas

| Pesquisa | Conexão |
|----------|---------|
| Motor Binário | A fita binária é o Euler product → conecta ao lado multiplicativo de ζ |
| Ponte Mat↔CS | R_crivo < 0 = regime sub-Poisson da escala pequena |
| Teoria RH | θ = 0.493 ≈ 0.5 = a amplitude das oscilações dos zeros é √x |
| Contadores Primoriais | A cascata é a roda → governa a escala pequena |
| Relação Quadrado-Primo | 6/π² = ζ(2)⁻¹ → é a mesma ζ que governa tudo |
| Bacias CRT | CRT = escala da roda; transição GUE = onde o CRT para de dominar |
| **Padrões Não-Lineares** | **A transição sub-Poisson → GUE → super-Poisson É o padrão** |

---

## Status

| Item | Valor |
|------|-------|
| **Status** | ✅ Resultado forte (R2) |
| **Maior descoberta** | Transição de fase: crivo → GUE → zeros, com ponto ótimo W≈500 |
| **Segunda descoberta** | Repulsão de nível P(0)=0.028 (como autovalores) |
| **Terceira descoberta** | M₄/M₄_Gauss = 1.12 (caudas mais pesadas que Gaussiana) |
| **Deve repetir?** | Sim — em 10⁹+ para confirmar estabilidade da transição |
| **Nível de rigor** | R2 |
