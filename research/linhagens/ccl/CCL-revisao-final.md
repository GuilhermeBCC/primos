---
id: CCL-revisao-final
tipo_documento: avaliacao.auditoria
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
> - **origem legada:** `obsidian/brain/concluidas/relacao_quadrado_primo/revisao_final.md`
> - **digest da origem:** `2ae848953ab334fd…`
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
> - **verificação pendente:** corpo cita 8 artefatos distintos — provável documento de índice/agregação, não claim único; releitura por seção é necessária antes de classificar sub-afirmações

---
# Revisão Completa — Pesquisa Relação Quadrado-Primo

## 1. Auditoria do Inventário

### Scripts (14 arquivos .py no diretório `codigos/`)

| #   | Script                                  | Provas        | Status |
| --- | --------------------------------------- | ------------- | ------ |
| 1   | `prova_p3_p7_convergencia_e_camadas.py` | P3, P7        | ✅     |
| 2   | `prova_p5_p6_q2310_e_tabela4.py`        | P5, P6        | ✅     |
| 3   | `busca_dominios_separadores.py`         | P8            | ✅     |
| 4   | `prova_p9_p12_gaps_selberg.py`          | P9, P12       | ✅     |
| 5   | `p9_deep_gap_sqfree.py`                 | P9-deep       | ✅     |
| 6   | `p13_inversao_p9.py`                    | P13           | ✅     |
| 7   | `p14_ponte_crt_quadrado.py`             | P14           | ✅     |
| 8   | `p15_p16_c2_e_t3_escala.py`             | P15, P16      | ✅     |
| 9   | `p11_goldbach_quadratico.py`            | P11           | ✅     |
| 10  | `p10_p17_p18_espectro_resolucao.py`     | P10, P17, P18 | ✅     |

> [!NOTE]
> Existem mais 4 scripts auxiliares (`testar_q2310_primos_squarefree.py`, `testar_residual_projecoes_qprimorial.py`, `investigacao_razao_compostos_primos.py`, `validar_contribuicao_codex_quadrado_primo.py`) que foram exploratórios/precursores dos scripts finais.

### Correção de contagem

| Métrica | Síntese diz                           | Contagem real                            | Ação               |
| ------- | ------------------------------------- | ---------------------------------------- | ------------------ |
| Provas  | "16 provas"                           | 16 IDs (P3,P5-P18 excluindo P4)          | ✅ Correto         |
| Fatos   | "15 fatos" no header, mas 18 listados | 18 fatos (1-18)                          | ⚠️ Corrigir header |
| Scripts | "13 scripts"                          | 10 scripts de provas + 4 auxiliares = 14 | ⚠️ Corrigir        |

---

## 2. Verificação de Precisão Numérica

### Constantes verificadas

| Constante    | Valor na síntese | Valor real    | ✅/❌ |
| ------------ | ---------------- | ------------- | ----- |
| 6/π²         | 0.6079           | 0.60792710... | ✅    |
| (6/π²)²      | 0.3696           | 0.36957...    | ✅    |
| prod(1-2/p²) | 0.3231           | 0.32311...    | ✅    |
| C₂           | 1.3203           | 1.32032...    | ✅    |
| 16/π²        | 1.6211           | 1.62114...    | ✅    |

### Dados experimentais spot-checked

| Fato                        | Valor                  | Verificação                         |
| --------------------------- | ---------------------- | ----------------------------------- |
| P(primo \| sqfree) = 11.47% | 0.114650 em N=5M       | ✅ (π(5M)/Q(5M) ≈ 348513/3039635)   |
| Run=1 borda: 0.1700         | Relatório P13 confirma | ✅                                  |
| R_sq(1000) = 506            | P11 output             | ✅                                  |
| R_sq(50000)/50000 = 0.5053  | ~25264/50000           | ✅ (0.3231 × 50000 × corr = ~25287) |
| Fragilidade 71.9% vs 45.1%  | P14 output             | ✅                                  |
| Fourier rank 1 = freq 1/4   | P10 output             | ✅                                  |
| Spoke spread 0.000356       | P18 output             | ✅                                  |

---

## 3. Verificação Lógica

### Cadeia causal coerente?

```
P3: 6/π² existe e converge
  ↓
P7: Primos = camada ω=1 do sqfree (10.93%)
  ↓
P5,P8: Primos indistinguíveis de sqfree compostos em resíduos mod
  ↓
P9-deep: Gaps entre primos forçam deficiência sqfree (CAUSAL)
  ↓
P12: Selberg opera no universo sqfree
  ↓
P13: Inversão: primos nas bordas de runs não-sqfree (1.48×)
  ↓
P14: Ponte CRT — fragilidade prediz sqfree (1.53×)
  ↓
P15: C₂ = (16/π²) × prod R(p) — 6/π² dentro de C₂
  ↓
P11: R_sq/n = prod(1-2/p²) ≠ (6/π²)² — ANTI-CORRELAÇÃO
  ↓
P10: Espectro de μ² dominado por freq 1/p²
  ↓
P17: Dentro do sqfree, ω é invisível a R_sq
  ↓
P18: Vazio primorial é invisível a R_sq
```

**Cadeia coerente?** ✅ Sim. Cada prova constrói sobre as anteriores sem contradição.

### Afirmações que precisam de cautela

| Afirmação                                        | Status | Cautela                                                                                                   |
| ------------------------------------------------ | ------ | --------------------------------------------------------------------------------------------------------- |
| "A camada p² é a ÚNICA estrutura visível"        | ⚠️     | Forte. Testamos R_sq (additive 2-point). Não testamos funções multiplicativas 2-point ou k-point com k>2. |
| "Primos são indistinguíveis de sqfree compostos" | ✅     | Dentro dos domínios testados (resíduos, R_sq, spokes). Mas o crivo EXISTE e os distingue.                 |
| K_crit ~ 1.93 × p_B                              | ⚠️     | Ajuste linear simples. Para k grandes, o ratio K/p_k cresce (2.65 para k=25). Pode ser sublinear em log.  |
| C₂ = (16/π²) × prod R(p)                         | ✅     | Verificado numericamente. A decomposição é algebricamente exata.                                          |

---

## 4. Erros encontrados e correções necessárias

### Erro 1: "15 fatos" no header, 18 na lista

A lista tem 18 fatos (1-18), mas o header diz "15 fatos experimentais".

**Correção:** Mudar header para "18 fatos experimentais".

### Erro 2: "13 scripts" na seção final

São 10 scripts de provas (não 13).

**Correção:** Mudar para "10 scripts de provas".

### Erro 3: Fato 8 impreciso

Diz "C2 é uma deformação de 6/π² por correção cúbica ~2/p³".
P15 mostrou que a fórmula exata é C₂ = (16/π²) × prod R(p), e o fato 13 já cobre isso.
Fato 8 é redundante com fato 13.

**Correção:** Fundir 8 e 13, ou manter 8 como preview e 13 como resultado exato.

### Erro 4: Seção P14 removida mas citada nos fatos

A seção "P14 — Ponte Bacias CRT" foi substituída por seções P10/P17/P18, mas os fatos 11-12 ainda referem P14/P16.

**Status:** OK — fatos referem corretamente. A seção detalhada está no relatório individual.

---

## 5. Recomendação

> [!IMPORTANT]
> A síntese está **substancialmente correta** com 3 erros menores de contagem/redundância.
> Depois de corrigir os 3 erros acima, o documento está pronto para finalização.
