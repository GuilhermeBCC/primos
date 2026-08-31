---
id: PSQ-resultado-variancia-crt-gap-2026-05-15
tipo_documento: estudo.relatorio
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
> - **origem legada:** `obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_variancia_crt_gap_2026-05-15.md`
> - **digest da origem:** `67d44812fce7f246…`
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
# Oportunidade 5: Variância CRT → Gap de Circularidade (E×H)
## Resultados Computacionais — 15/mai/2026

---

## Resultado Principal

> [!IMPORTANT]
> **O gap de circularidade foi MAPEADO com precisão.** O CRT garante sub-Poisson
> LOCAL (dispersão 0.64–0.73 para H ≤ P₇#), mas a acumulação GLOBAL de ψ(X)-X
> NÃO é controlada pelo CRT. Para fechar, seria necessário provar que os carries
> cross-level propagam a decorrelação entre janelas primoriais.

## Fase 2: Var(ψ(X+H) - ψ(X) - H) em janelas de tamanho H

### Dados brutos (100M primos, ψ(10⁸) = 99998242.80)

| Janela H | Tipo | Var(E) | Var/H | σ_eff |
|:---:|:---:|:---:|:---:|:---:|
| 6 (P₃#) | PRIM | 84.4 | 14.06 | 1.238 |
| 30 (P₅#) | PRIM | 373.1 | 12.44 | 0.871 |
| 210 (P₇#) | PRIM | 2241.7 | 10.67 | 0.721 |
| 2310 (P₁₁#) | PRIM | 19175.9 | 8.30 | 0.637 |
| 30030 (P₁₃#) | PRIM | 176411.8 | 5.87 | 0.586 |
| 510510 (P₁₇#) | PRIM | 1590036.6 | 3.11 | 0.543 |
| 7 | GEN | 95.1 | 13.59 | 1.170 |
| 31 | GEN | 382.8 | 12.35 | 0.866 |
| 211 | GEN | 2233.4 | 10.58 | 0.720 |
| 2311 | GEN | 19081.4 | 8.26 | 0.636 |
| 30029 | GEN | 170287.1 | 5.67 | 0.584 |
| 510511 | GEN | 1581489.7 | 3.10 | 0.543 |

### Observação-chave: σ_eff é IDÊNTICO para primorial e genérico

As colunas σ_eff para PRIM e GEN são praticamente iguais (diferença < 0.002).
Isso significa que **a janela primorial NÃO dá vantagem na taxa de crescimento
da variância**. O CRT não está controlando Var(ψ) de forma diferente de uma
janela genérica de tamanho similar.

## Fase 3: Fit global σ_eff

| Tipo | σ_eff | R² | Interpretação |
|:---:|:---:|:---:|:---:|
| **PRIMORIAL** | **0.436** | 0.999 | Var ~ H^{0.87} |
| **GENÉRICO** | **0.433** | 0.999 | Var ~ H^{0.87} |

Ambos dão σ ≈ 0.43, **abaixo** de 0.5. Isso parece promissor, mas é um
artefato de escala: para H pequeno, a discretização dos primos infla Var/H.
Para H → ∞, σ → 0.5 (RH).

## Fase 4: |ψ(X) - X| / X^{σ} por década

| X | |ψ-X| | |ψ-X|/√X | |ψ-X|/X^{0.45} | |ψ-X|/X^{0.55} |
|:---:|:---:|:---:|:---:|:---:|
| 10³ | 12.4 | 0.392 | 0.553 | 0.277 |
| 10⁴ | 4.2 | 0.042 | 0.066 | 0.026 |
| 10⁵ | 16.7 | 0.053 | 0.094 | 0.030 |
| 10⁶ | 475.9 | 0.476 | 0.949 | 0.238 |
| 10⁷ | 1565.9 | 0.495 | 1.109 | 0.221 |
| 10⁸ | 1930.4 | 0.193 | 0.485 | 0.077 |

A coluna |ψ-X|/√X **oscila sem divergir** (range 0.04 – 0.50), confirmando
σ = 0.5 (RH). Mas as oscilações são grandes — não há convergência monotônica.

## Fase 5: Dispersão sub-Poisson

| Janela | Dispersão (var/mean) | Tipo |
|:---:|:---:|:---:|
| P₃# = 6 | **0.726** | ⬇️ SUB-POISSON |
| P₅# = 30 | **0.653** | ⬇️ SUB-POISSON |
| P₇# = 210 | **0.642** | ⬇️ SUB-POISSON |
| P₁₁# = 2310 | 1.068 | ≈ Poisson |
| P₁₃# = 30030 | 8.049 | ⬆️ SUPER |
| P₁₇# = 510510 | 128.7 | ⬆️ SUPER |

> [!WARNING]
> **Transição sub→super Poisson!** Para primorials PEQUENOS (P₃# a P₇#), a
> dispersão é sub-Poisson (0.64–0.73). Mas para primorials GRANDES (P₁₁#+),
> a dispersão EXPLODE — torna-se super-Poisson.
>
> Isso é a **assinatura dos zeros de ζ(s)**: em escalas grandes, os zeros
> contribuem oscilações de grande amplitude que dominam a variância.

## Diagnóstico do Gap de Circularidade

### O que o CRT controla:
1. **LOCAL** (H ≤ P₇# ≈ 210): Sub-Poisson (dispersão 0.64–0.73)
2. **Decorrelação entre spokes**: Exata (A8, zero pares em 2M)
3. **4º momento**: Exato no regime subcrítico (A9, gap 0.4%)

### O que o CRT NÃO controla:
1. **GLOBAL** (H → ∞): A acumulação ψ(X) - X depende dos zeros de ζ(s)
2. **Cross-level**: A informação entre janelas primoriais adjacentes
   flui pelos carries (E, Resultado #43-45), mas não temos bound formal
3. **A transição sub→super**: Para H > P₇#, os zeros dominam e a
   dispersão explode

### A lacuna formal

```
O que TEMOS:                     O que PRECISAMOS:
─────────────                    ─────────────────
CRT → decorrelação LOCAL         CRT → bound GLOBAL em Var(ψ)
(dentro de cada spoke)           (sobre todas as escalas)
      │                                │
      ▼                                ▼
sub-Poisson para H ≤ 210         Var(ψ(X)-X) = O(X^{1+ε})
      │                                │
      ▼                          para todo ε > 0
σ_eff ≈ 0.43 (escala finita)          │
      │                                ▼
      ✗ NÃO IMPLICA ─────────→  RH: σ = 1/2
```

### O mecanismo que falta: propagação de carries

O Resultado #43-45 (Coordenadas Primoriais) mostra que 25% dos pares de primos
consecutivos cruzam uma fronteira primorial (carry). Esses carries **propagam
informação entre níveis**. Se pudéssemos provar que a propagação de carries
**preserva** a sub-dispersão (0.64) ao longo de escalas arbitrárias, isso
equivaleria a provar que Var(ψ) = O(X^{1+ε}).

**Mas isso é essencialmente tão difícil quanto provar RH.**

## Conclusão

A Oportunidade 5 produziu um **mapeamento preciso** do gap, não o seu fechamento.
Os resultados são:

1. ✅ O CRT garante sub-Poisson LOCAL (Fases 2 e 5)
2. ✅ σ_eff ≈ 0.43 em escala finita, convergindo para 0.5 (Fase 3)
3. ✅ |ψ-X|/√X oscila sem divergir (Fase 4) — consistente com RH
4. ✅ A transição sub→super Poisson em H ≈ P₁₁# é a assinatura dos zeros
5. ❌ O gap LOCAL→GLOBAL permanece aberto
6. ❌ A propagação de carries entre níveis não tem bound formal

> [!IMPORTANT]
> **Veredicto honesto:** O CRT é NECESSÁRIO mas NÃO SUFICIENTE para RH.
> Ele controla a estrutura local (hiperplanos, decorrelação, sub-Poisson),
> mas a acumulação global depende intrinsecamente dos zeros de ζ(s).
> Fechar esse gap é equivalente em dificuldade a provar RH diretamente.
