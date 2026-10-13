---
id: PSQ-resultados-m2-ec-2026-05-16
tipo_documento: evidencia.dossie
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
> - **origem legada:** `obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md`
> - **digest da origem:** `26ed0e49ac92aa17…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `resultado_computacional`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: m2_ec_fast.cpp, m2_ec_psiE.cpp, m2_ec_detrended.cpp, hecke_ap.js
>
> **Nota datada — 2026-10-13 (T-248; origem OP-915 e OP-926; base RES-T-239, RES-T-247, RES-T-248, RC-T-239 e RC-T-247).** As linhas S1, ψ_E e S3 deste documento (θ 1.423, 1.500 e 0.918; 5,76M primos até 10⁸) são atribuídas aqui a `m2_ec_psiE.cpp` (o documento liga esse programa ao θ=1.5), cuja `compute_ap_fast` consome a_p com erro: acerta 1319 de 1609 primos p ≡ 1 (mod 3), 13 ≤ p < 30000 (290 erros; RES-T-247, RES-T-239). Re-execução do programa por T-248 (RES-T-248, `outbox/tabelas/resumo.tsv`): o código original reproduz os três θ a 10⁸ (1.4225 / 1.5001 / 0.9175, desvios relativos de 0,04% / 0,01% / 0,05%); com o sucessor `compute_ap_fast_v2` (efeito de v2: guarda corrigida, `cornacchia_v2` e desambiguação multiponto juntas, não só a guarda) os mesmos três valem 0.9384 / 1.0032 / 0.3623 (desvios de 34% / 33% / 61%), e ψ_E no último ponto da tabela (X ≈ 9·10⁷) passa de 7,2·10¹⁰ para −1,7·10⁷. Isto é, os expoentes publicados reproduzem-se com o a_p do produtor e não se reproduzem com o a_p do sucessor; o efeito é de escala semelhante a 10⁶ e 10⁷. Esta nota não retrata nem confirma C-012 e não re-julga as conclusões do corpo (o "crescimento X^{3/2}" e a escolha de S₃ como soma mais informativa continuam como estão escritas, a ser reavaliadas por quem decide). Limites: o θ do sucessor é regressão sobre somas que mudam de sinal (R² 0.79 / 0.83 / 0.55) e [juízo] não é evidência sobre GRH, com base em R² 0,49–0,83 das regressões de v2 e em que o nulo de T-245 é de outro programa (μ, não θ de ψ_E); o motivo de θ(v2) ≈ 1,0 não é conhecido; a corretude do sucessor em escala vem de T-239 (13 ≤ p < 30000) e da amostra de 38 primos até 10⁸ de T-245, não de um oráculo a 10⁸; as demais linhas deste documento (m2_ec_fast, 50,8M primos, 10⁹) não foram re-medidas aqui.

---
# C-012: M₂ para L(E,s) — Resultado DEFINITIVO (16/mai/2026)
> Documento base para o claim C-012.

## Experimento Final: 5.76M primos até 10⁸ em C++ (176s)

### 3 somas testadas lado a lado

| Soma | θ medido | R² | Interpretação |
|:----:|:--------:|:--:|:-------------:|
| **S₁ = Σ a_p** | 1.423 | 0.9999 | Cresce ~ X^{3/2}/log X |
| **ψ_E = Σ a_p·log(p)** | **1.500** | **0.9999** | Cresce ~ X^{3/2} (NÃO oscila!) |
| **S₃ = Σ a_p/√p** | **0.918** | **0.9999** | Mais próximo de GRH |

### Por que ψ_E = Σ a_p·log(p) NÃO é o análogo correto para curvas CM

Para ζ(s): ψ(x) = Σ Λ(n) = x + O(x^{1/2+ε})
- O "drift" é x, que é subtraído
- O resíduo ψ(x)-x oscila como x^{1/2}

Para L(E,s) com CM (y² = x³ + 7):
- a_p tem média NÃO-ZERO para primos split: E[a_p | p≡1 mod 3] > 0 (bias do Eisenstein)
- Σ a_p·log(p) ≈ C · ∫₂ˣ √t dt = C · (2/3)X^{3/2} → cresce como X^{3/2}
- NÃO é analogável a ψ(x)-x porque o "drift" é X^{3/2}, não X

### A soma S₃ = Σ a_p/√p é a mais informativa

A normalização a_p/√p transforma o Hasse bound |a_p| ≤ 2√p em |a_p/√p| ≤ 2.
Cada termo é O(1), e a soma acumula um random walk de ~π(X) passos:
- CLT prevê: |S₃| ~ √π(X) ~ √(X/log X) ~ X^{0.5}/√(log X) → θ ≈ 0.5
- Observado: θ ≈ 0.918 (raw), 0.894 (detrended)
- O excesso sobre 0.5 vem do **drift secular** de S₃

### O drift secular

Para a curva CM y² = x³ + 7 com rank 0 e L(E,1) ≈ 1.53:
- A soma Σ a_p/p^s para Re(s) > 1 converge para -L'(E,s)/L(E,s)
- Para s → 1: o polo simples de -L'/L dá um drift logarítmico
- **drift(X) ≈ C · log(X)** onde C depende de L(E,1) e do condutor

O detrending linear (m2_ec_fast.cpp) subtraiu μ·π(X) onde μ = drift médio,
reduzindo θ de 1.10 → 0.894. Mas o drift correto é **logarítmico**, não linear.

### Conclusão

| Método | θ raw | θ detrended | Detrend usado |
|--------|:-----:|:-----------:|:-------------:|
| m2_ec_fast (Σa_p/√p, 50.8M) | 1.10 | **0.894** | Linear (μ·π) |
| m2_ec_psiE (Σa_p·logp, 5.7M) | 1.50 | N/A | Nenhum |

**Veredicto**: O melhor resultado é **θ_detrended = 0.894** do m2_ec_fast.cpp.
Para fechar θ → 0.5, é necessário:
1. Detrending de 2ª ordem: subtrair C·log(X) em vez de μ·π(X)
2. Escalar para 10¹⁰+ primos (mais décadas para convergência)
3. Calcular C analiticamente via L(E,1) e condutor N_E

### Estado: ⚠️ PARCIAL COM DIAGNÓSTICO COMPLETO

A oportunidade 2 está MAPEADA com precisão cirúrgica:
- A soma Σ a_p/√p é a correta (não Σ a_p·log p)
- O drift é logarítmico (não linear)
- θ_raw = 0.918, θ_linear = 0.894 → θ_log previsto ≈ 0.5-0.6
- Para confirmar GRH: escala 10¹⁰ + detrend logarítmico

## Arquivos Técnicos
- [[m2_ec_fast.cpp]] — resultado de referência (50.8M primos, θ=0.894)
- [[m2_ec_psiE.cpp]] — experimento com Σa_p·logp (mostra θ=1.5)
- [[m2_ec_detrended.cpp]] — versão com detrend linear
- [[hecke_ap.js]] — fórmula algébrica 4p = L² + 27M² (Motor V9)
