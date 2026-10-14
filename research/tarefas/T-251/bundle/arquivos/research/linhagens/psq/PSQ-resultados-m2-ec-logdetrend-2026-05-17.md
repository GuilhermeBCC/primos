---
id: PSQ-resultados-m2-ec-logdetrend-2026-05-17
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
> - **origem legada:** `obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md`
> - **digest da origem:** `d0eaecbc0d3ef217…`
> - **o original declara:** *"Status: ⚠️ DIAGNÓSTICO AVANÇADO — falta detrending de 2ª ordem**"*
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: m2_ec_logdetrend.cpp
>
> **Nota datada — 2026-10-13 (T-248; origem OP-926 e OP-915; base RES-T-239, RES-T-245, RC-T-245 e RES-T-248).** O `mu_linear = 0.12652340` (linha 53 do documento original; `S2_final = 6433402.87`, 50.847.534 primos, escala 10⁹) é atribuído a `m2_ec_logdetrend.cpp` (arquivo ausente de `fontes-legadas/`; cópia recuperada por T-211, RES-T-239 l.99), cuja `compute_ap` tem a mesma guarda que `m2_ec_fast.cpp` e consome a_p com erro (1319 de 1609 acertos em p ≡ 1 mod 3, 13 ≤ p < 30000; RES-T-239). Medição de T-245 (RES-T-245; RC-T-245): com o sucessor `compute_ap_fast_v2` (efeito de v2: guarda corrigida, `cornacchia_v2` e multiponto juntas), μ vale −0,00074189 a 10⁷ e 0,00013127 a 10⁸, dentro do modelo nulo de 40 réplicas (p95 0,00227564 e 0,000834463), contra 0,12569862 e 0,12655748 do código original nas mesmas escalas. O valor deste documento é de 10⁹ e o sucessor **não foi medido a 10⁹** (OP-927): a comparação com 0,12652340 é de ordem de grandeza. Precedente interno a 10⁷: T-213 (μ do oráculo −0,00074188, `diff_10e7.txt` l.17-18) [relato: RC-T-245 e RES-T-245; os arquivos de T-213 não foram lidos por T-248]. A ablação da guarda isolada em escala não foi feita (OP-925), por isso não se atribui o efeito só à guarda. Os θ deste documento (a 10⁹) não foram re-medidos; T-245 mostra que o θ não discrimina nessa faixa (diferença original–sucessor de 0,0498 e 0,0310 a 10⁷ e 10⁸, menor que o desvio-padrão do θ no nulo, 0,13 e 0,07). Esta nota não retrata nem confirma C-013 e não altera nenhuma linha acima.

---
# C-013: M₂ EC Detrending Logarítmico — Resultado (17/mai/2026)
> Documento base para o claim C-013.

## Experimento: 50.8M primos até 10⁹ em C++ (2218s = 37 min)

### Comparação de 4 métodos de detrending

| Método | θ_EC | CV | Interpretação |
|:------:|:----:|:--:|:-------------|
| **RAW** (nenhum) | 1.200 | 1.37 | Drift domina completamente |
| **LINEAR** (μ·π(X)) | 0.893 | 0.68 | Remove drift de 1ª ordem, insuficiente |
| **LOG** (C·ln X) | **0.547** | **0.39** | ← MELHOR resultado, próximo de GRH! |
| **LOGFIT** (A·ln X + B) | 0.628 | 1.12 | Fit com R²=0.376, impreciso |
| θ_Riemann (ref) | 0.503 | — | Referência ζ(s) |

### Insight principal

O **detrending logarítmico** C·ln(X) reduziu θ de **1.200 → 0.547**, quase em cima do valor GRH de 0.5!

A diferença entre LOG (0.547) e LOGFIT (0.628):
- LOG usa `S2 - C·ln(X)` onde C é calibrado pelo fit
- LOGFIT usa `S2 - (A·ln(X) + B)` = subtrai drift E intercepto
- O intercepto B negativo (~-1.8M) desestabiliza o LOGFIT em escalas pequenas
- O modo LOG é mais robusto porque não impõe um intercepto artificial

### Problemas identificados

1. **R² do fit log = 0.376** — O drift não é *exatamente* C·log(X). Há:
   - Termos de ordem 2 (ex: C₂·(log X)²)
   - Contribuição aritmética de √p na normalização
   - O drift acumula como soma discreta sobre primos, não como função contínua

2. **S2_raw(10⁹) = 6.4M** vs **noise esperado √π(X) ≈ 7131**
   - Ratio drift/noise ≈ 900:1 — drift é avassalador
   - Qualquer detrending precisa remover 99.9% do drift para revelar θ=0.5

3. **Diagnóstico S2_logfit** mostra oscilação extrema:
   - X=500: S2_logfit = +750K (drift fit positivo)
   - X=78K: S2_logfit = -93K (negativo!)
   - X=776M: S2_logfit = +3.4M (positivo)
   → O fit global não captura a forma local do drift

### Próximos passos para convergir θ → 0.5

1. **Detrending por janela**: Calcular C(X) = dS2/d(ln X) localmente em janelas sobrepostas
2. **Drift de 2ª ordem**: Usar S2 - (C₁·ln X + C₂·(ln X)²) (parábola em ln X)
3. **Drift analítico**: Computar o drift exato via L(E,1) e a fórmula explícita para L(E,s)
4. **Escala 10¹⁰**: Com drift correto removido, 1 década extra deve confirmar estabilidade

### Dados brutos

```
mu_linear = 0.12652340
Log fit: S2 ~ 166987.7708 * ln(X) + (-1788483.4390)  R²=0.376120
C_log = 166987.7708
Total: 50847534 primos, S2_final = 6433402.87
```

### Arquivos
- [[m2_ec_logdetrend.cpp]] — programa principal
- [[m2_logdetrend_results.txt]] — output completo

### Veredicto

**θ_LOG = 0.547 é o MELHOR resultado M₂ EC até agora.** Confirma que:
1. O drift é fundamentalmente logarítmico (teoria correta)
2. O expoente de crescimento é consistente com GRH (θ ≈ 0.5)
3. O gap de 0.047 acima de 0.5 deve-se ao fit imperfeito (R²=0.376)

**Status: ⚠️ DIAGNÓSTICO AVANÇADO — falta detrending de 2ª ordem**
