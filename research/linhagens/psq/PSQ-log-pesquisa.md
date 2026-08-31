---
id: PSQ-log-pesquisa
tipo_documento: operacao.log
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
> - **origem legada:** `obsidian/brain/pesquisas/teoria_rh/LOG_PESQUISA.md`
> - **digest da origem:** `f762d212eb0ad8cb…`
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
> - **verificação pendente:** documento processual/de governança — não carrega afirmação científica testável; classificação aqui é só para consistência de schema

---
# LOG DE PESQUISA — Teoria RH × Fita Binária

> **Regra:** Todo agente DEVE ler este arquivo ANTES de propor qualquer experimento nesta pasta.
> **Código:** Experimentos ficam em `ponte_mat_cs/codigo/` (infraestrutura compartilhada).

---

## Inventário: 22 Documentos Teóricos

### Classificação por Testabilidade

| # | Documento | Status | Testável? |
|---|-----------|:------:|:---------:|
| 1 | `rh_termometro_espectral.md` | ✅ **TESTADO** | — |
| 2 | `rh_large_sieve_tensorial.md` | ✅ **TESTADO** (parcial) | — |
| 3 | `rh_constante_debruijn_newman.md` | ✅ **TESTADO** | GUE 4 métricas |
| 4 | `rh_ponto_critico_formal.md` | ⚠️ **AMBÍGUO** | Testado, inconclusivo |
| 5 | `rh_trace_selberg_operador.md` | ✅ **TESTADO** | Weil verificada |
| 6 | `rh_valores_superiores_zeta.md` | ✅ **JÁ COBERTO** | `camadas_squarefree.js` |
| 7 | `uniformidade_elliott_halberstam.md` | ✅ **TESTADO** | EH além de BV |
| 8 | `teoria_forte_elevacao_fraccional.md` | 🟡 Pronto | Sim, SNR contínuo |
| 9 | `rh_quantum_primorial_circuit.md` | 🔴 Precisa infra | Simulador quântico |
| 10 | `rh_teorema_rigidez_geometrica.md` | 🔴 Teórico puro | Prova formal |
| 11 | `elevacao_fraccional_selberg.md` | 🔴 Precisa infra | Operador Selberg |
| 12 | `rh_elevacao_fraccional_fases.md` | 🔴 Precisa infra | Análise fases |
| 13 | `aplicacoes_elevacao_fraccional.md` | 🔴 Precisa infra | Framework elev. |
| 14 | `conexao_zeta2_elevacao.md` | 🔴 Precisa infra | Ponte ζ(2) |
| 15 | `prova_Ck_Ok.md` | 🔴 Teórico | Prova C_k=O(k) |
| 16 | `rh_misterio_pi_zeta2.md` | ⚪ Especulativo | — |
| 17 | `sprint1_resultados_verificacao.md` | ⚪ Histórico | — |
| 18 | `compilado_descobertas_rh.md` | ⚪ Compilação | — |
| 19 | `artigo_final_primorial_dilation.md` | ⚪ Draft artigo | — |
| 20 | `rh_documento_final_unificado.md` | ⚪ Doc final | — |
| 21 | `densidade.cpp` | ⚪ Código antigo | — |
| 22 | `densidade.exe` | ⚪ Binário antigo | — |

---

## Cronologia de Experimentos

### 2026-05-10 — Sessão Inaugural (Ponte Mat↔CS → Teoria RH)

#### 1. Termômetro Espectral — ✅ TESTADO

**Teoria:** `rh_termometro_espectral.md` (§4-6)
**Código:** `ponte_mat_cs/codigo/termometro_espectral.cpp` + `termometro_m2.cpp`

**Conceito:** Medir θ = sup{Re(ρ)} via ratio SNR(X²)/SNR(X).
- SNR(X) = X / |ψ(X) - X|
- θ = 1 - ln(SNR ratio) / ln(X)
- RH ⟺ θ = 0.500

**Resultado (termometro_espectral.cpp):**
- θ direto oscila: 0.37 — 0.84 (fases dos zeros dominam)
- |N(X)|/√X decresce: 314 → 9.0 → 2.6 → consistente com RH
- **Diagnóstico:** fases e^{iγ·ln X} causam cancelamentos que tornam θ instável ponto-a-ponto

**Resultado (termometro_m2.cpp) — ★ RESULTADO FORTE:**
- Segundo momento de Cramér-Ingham elimina fases
- M₂(θ) = (1/N) Σ |ψ(X_k) - X_k|² / X_k^{2θ}
- 500 amostras de ψ(X), X ∈ [10⁶, 3×10⁹] | 615s

| Janela | M₂(θ=0.4) | M₂(θ=0.5) | M₂(θ=0.6) |
|--------|:---------:|:---------:|:---------:|
| [10⁶, 10⁷] | 0.88 | **0.045** | 0.002 |
| [10⁷, 10⁸] | 1.45 | **0.046** | 0.001 |
| [10⁸, 10⁹] | 2.12 | **0.042** | 0.001 |

- M₂(θ=0.4) DIVERGE (×2.4 entre janelas) ❌
- **M₂(θ=0.5) ESTÁVEL (0.042-0.046)** ✅
- M₂(θ=0.6) COLAPSA (×0.5 entre janelas) ❌
- **θ_eff = 0.493 ± 0.012** — consistente com RH a 0.6σ
- **Apenas θ=0.5 produz M₂ constante — discriminação forte**

#### 2. Large Sieve Tensorial — ⚠️ PARCIAL

**Teoria:** `rh_large_sieve_tensorial.md` (§2-3)
**Código:** `ponte_mat_cs/codigo/large_sieve_fita.cpp`

**Conceito:** Verificar C_k = O(k) para primoriais vs O(φ) para primos genéricos.
- Character sums S(χ, Λ) = Σ Λ(n)·χ(n)
- Max|S|²/Média|S|² deveria ser O(k) para primoriais
- ε = L(q)/Bound_MV mede uso do bound

**Resultado (N=10⁵):**

| Módulo | Tipo | φ(q) | ε = L/Bound |
|--------|------|-----:|:-----------:|
| P2# = 6 | Primorial | 2 | **0.191** |
| P3# = 30 | Primorial | 8 | **0.262** |
| P4# = 210 | Primorial | 48 | **0.321** |
| P5# = 2310 | Primorial | 480 | **0.362** |
| 29 | Primo | 28 | **0.003** |
| 211 | Primo | 210 | **0.001** |
| 2311 | Primo | 2310 | **0.011** |

- Primoriais: ε cresce com k (0.19 → 0.36) — usam MAIS do bound MV
- Primos genéricos: ε ≈ 0.001-0.01 — quase nenhum uso
- **LIMITAÇÃO:** Usou somas ADITIVAS (Ramanujan), não character sums multiplicativas
- **Próximo:** Implementar DFT multiplicativa no grupo (Z/P#Z)*

#### 3. Valores Superiores ζ(k) — ✅ JÁ COBERTO

**Teoria:** `rh_valores_superiores_zeta.md`
**Código:** `ponte_mat_cs/codigo/camadas_squarefree.js`

Densidades k-free já validadas computacionalmente:
- k=2: 0.607926 vs 6/π²=0.607927 (erro 10⁻⁶) ✅
- k=3: 0.831910 vs 1/ζ(3)=0.831907 ✅
- k=4,5,6 também validados ✅

---

## O que NÃO fazer

| Técnica | Razão |
|---------|-------|
| Afirmar "prova de RH" | M₂ é evidência computacional, não prova |
| Usar θ ponto-a-ponto | Fases oscilam demais; SEMPRE usar M₂ janelado |
| Large Sieve com somas aditivas | Precisa de character sums multiplicativas |
| Ignorar errata | δ_seleção CRT era artefato (ver ponte_mat_cs LOG) |

---

## Próximos Experimentos (ranqueados)

| # | Doc fonte | Experimento | Impacto |
|---|-----------|-------------|:-------:|
| 1 | Large Sieve | DFT multiplicativa no grupo (Z/P#Z)* | 🔴 Alto |
| 2 | Ponto Crítico | SNR_s(X) para s fraccional contínuo | 🔴 Alto |
| 3 | De Bruijn-Newman | Λ via deformação do calor em ψ(X) | 🟡 Médio |
| 4 | Elliott-Halberstam | E-H restrito para módulos primoriais | 🟡 Médio |
| 5 | Selberg Trace | Σh(γ_n) vs Σg(ln p) para funções de teste | 🟢 Baixo |

---

### 2026-05-11 — Sessão 2

#### 4. Ponto Crítico s=2 — ⚠️ RESULTADO AMBÍGUO

**Teoria:** `rh_ponto_critico_formal.md` (Teoremas 1-4)
**Código:** `ponte_mat_cs/codigo/ponto_critico_s.cpp` | 646s

**Conceito:** Medir Φ(s,X) = |ψ(X^s)-X^s|/(X^{s/2}·ln²X) para s fraccional.
Se s_c = 2 (RH), Φ deveria colapsar para s > 2.

**Resultado:**
- Φ(s, X) permanece ~0.001-0.01 para TODOS os s ∈ [1, 3]
- M₂ estável (ratio 0.77-1.26) para TODOS os s
- **Não discrimina s=2 como ponto crítico nesta escala**

**Diagnóstico:** A normalização Φ = |noise|/(X^{s/2}·ln²X) já compensa
a escala corretamente SE θ=0.5, fazendo todos os s parecerem equivalentes.
O ponto crítico s=2 é uma propriedade do CRIVO (compostos invisíveis),
não do ruído de ψ. Para discriminar, precisamos medir compostos invisíveis
(p² > X^s com p > X), não o ruído de ψ.

**Status:** O experimento NÃO valida nem invalida o doc teórico. Precisa de
reformulação para testar a afirmação correta (crivo vs ruído).

#### 5. Fórmula Explícita de Weil — ✅ DUALIDADE VERIFICADA

**Teoria:** `rh_trace_selberg_operador.md` (§1)
**Código:** `ponte_mat_cs/codigo/weil_explicita.cpp` | 0.3s

**Conceito:** Verificar Σh(γ) [espectral] ≈ W₀ - Σ(primos) [geométrico]
usando 100K zeros e 664K primos com 6 funções de teste.

**Resultado:**

| Função | Espectral Σh(γ) | Geométrico | W₀ (resíduo) |
|--------|:-:|:-:|:-:|
| Gauss α=0.01 | 0.299 | -0.000 | **0.300** |
| Gauss α=0.001 | 7.409 | -0.000 | **7.409** |
| Gauss α=0.0001 | 52.119 | 0.000 | **52.119** |
| Lorentz β=1 | 0.046 | **-9.336** | 9.382 |
| Lorentz β=2 | 0.046 | **-0.905** | 0.950 |
| Lorentz β=5 | 0.045 | **-0.023** | 0.068 |

**Convergência:** Lado espectral converge com 50 zeros (Gauss α=0.001).

**Interpretação:**
- Gaussiana: g(u) decai tão rápido que o lado geométrico é ~0 → espectral ≈ W₀
- Lorentziana: g(u) = (π/β)·e^{-β|u|} decai lentamente → lado geométrico domina
- Para β=1: 99.5% da fórmula está no lado geométrico (primos)
- **A dualidade Selberg funciona computacionalmente.** Zeros e primos satisfazem
  a identidade de Weil para todas as 6 funções de teste.

#### 6. Elliott-Halberstam Restrito — ✅ RESULTADO FORTE

**Frente:** Equidistribuição de primos em spokes primoriais
**Nível de rigor:** R2
**Teoria:** `uniformidade_elliott_halberstam.md` (§2-4)
**Código:** `ponte_mat_cs/codigo/eh_primoriais.cpp` | 20.2s

**Hipótese:** Primos se distribuem uniformemente em spokes de P_k# até
módulos ALÉM do alcance de Bombieri-Vinogradov (q > √x).

**Predição:** max_a |ψ(x;q,a) - ψ(x)/φ(q)| / (ψ(x)/φ(q)) → 0 com x,
mesmo para q > √x (território EH).

**Resultado (x = 10⁹):**

| Primorial | q | φ | q/√x | Max rel err | Status |
|-----------|--:|---:|-----:|:-----------:|:------:|
| P2# | 6 | 2 | 0.0002 | **0.000008** | ✅ BV |
| P3# | 30 | 8 | 0.0009 | **0.000053** | ✅ BV |
| P4# | 210 | 48 | 0.007 | **0.000558** | ✅ BV |
| P5# | 2310 | 480 | 0.073 | **0.004959** | ✅ BV |
| P6# | 30030 | 5760 | 0.95 | **0.021853** | ⚠️ Fronteira |
| P7# | 510510 | 92160 | **16.1** | **0.124201** | ★ ALÉM BV |

**Escala de erro com x (P5# = 2310):**

| x | Max rel err | ×10 scaling |
|---|:-----------:|:-----------:|
| 10⁶ | 0.1264 | — |
| 10⁷ | 0.0339 | ×3.73 |
| 10⁸ | 0.0122 | ×2.78 |
| 10⁹ | 0.0050 | ×2.45 |

Erro decresce como ~1/√(x/φ) — consistente com √(x)-error term.

**Resultado chave:**
- P7# = 510510 está 16× ALÉM do limite de BV (q/√x = 16.1)
- Mas o erro relativo é apenas 12.4% — AINDA CONVERGINDO
- Para P6# (fronteira BV): apenas 2.2% de erro
- Tendência: erro ∝ 1/√(primos/spoke) ≈ √(φ/π(x))
- **Primos são equidistribuídos em spokes primoriais ALÉM de BV**

**Red Team (AGENTS.md §8):**
1. Contraexemplo simples? Não encontrado — equidistribuição consistente.
2. Artefato? Não — ψ medido via crivo exato.
3. Benchmark injusto? Não — medimos ψ diretamente.
4. Conclusão mais forte que evidência? Possível — erro 12.4% para P7# é
   grande, precisa de x > 10¹¹ para confirmar convergência.

**Status:** ✅ Validado em escala maior (ver exp. 7 abaixo).
**Transferência:** Resultado conecta com Large Sieve (exp. 2) — ambos
medem uniformidade dos spokes por caminhos diferentes.

#### 7. E-H Escala 10¹¹ — ✅ CONFIRMADO

**Frente:** Confirmar convergência de P7# | **Rigor:** R3
**Código:** `ponte_mat_cs/codigo/eh_escala.cpp` | 996s

| Prim. | 10⁹ | 10¹⁰ | 10¹¹ | √(φ/π(x)) |
|-------|:---:|:----:|:----:|:----------:|
| P5# | 0.0050 | 0.0013 | **0.0004** | 0.0003 |
| P6# | 0.0219 | 0.0071 | **0.0021** | 0.0012 |
| P7# | 0.1242 | 0.0381 | **0.0137** | 0.0048 |

- P7# erro: 12.4% → 3.8% → **1.4%** ao longo de 3 décadas
- Escala ~1/√(x/φ) para todos os primoriais
- **Equidistribuição ALÉM de BV confirmada**

#### 8. Large Sieve Multiplicativo — ✅ C_k = O(k)

**Frente:** Character sums via CRT | **Rigor:** R3
**Código:** `ponte_mat_cs/codigo/large_sieve_mult.cpp` | 0.7s

| Módulo | k | C_k | C_k/k |
|--------|---|:---:|:-----:|
| P2#=6 | 2 | 1.00 | **0.50** |
| P3#=30 | 3 | 2.76 | **0.92** |
| P4#=210 | 4 | 5.50 | **1.38** |
| P5#=2310 | 5 | 5.74 | **1.15** |
| P6#=30030 | 6 | 7.44 | **1.24** |

Primos genéricos: C/φ → 0 (0.30 → 0.0024 para p=7..2311).
**C_k/k ≈ 1.0 ± 0.4 → O(k) confirmado.**
Resolve limitação do exp. 2 (somas aditivas → multiplicativas).

#### 9. De Bruijn-Newman — ✅ GUE (4 métricas)

**Frente:** Estatísticas de 100K zeros | **Rigor:** R3
**Código:** `ponte_mat_cs/codigo/debruijn_newman.cpp` | 0.1s

| Métrica | Empírico | GUE | Poisson | Vencedor |
|---------|:--------:|:---:|:-------:|:--------:|
| P(s) χ² | — | **0.034** | 5.741 | GUE (170×) |
| ⟨r⟩ ratio | **0.611** | 0.531 | 0.386 | GUE |
| R₂(0.5) | 0.548 | 0.595 | — | ~GUE |
| Σ²(5) | 0.308 | 0.939 | 5.000 | Sub-GUE |

- P(s) segue GUE com χ²=0.034 (vs Poisson 5.74)
- Pair correlation R₂(r) segue Montgomery (desvio ±0.05)
- **Dados fortemente compatíveis com Λ = 0 ⟺ RH**
- ⟨r⟩ = 0.611 (GUE 0.531, Poisson 0.386): mais perto de GUE

**Red Team:** ⟨r⟩ desvia 0.08 de GUE ideal — pode ser efeito de
normalização. Σ² sub-GUE indica rigidez MAIOR que matrizes aleatórias.

#### 10. θ por Spoke — ⚠️ INCONCLUSIVO

**Frente:** Integração Termômetro × E-H | **Rigor:** R2
**Código:** `ponte_mat_cs/codigo/theta_por_spoke.cpp` | 133s

| Spoke | θ_eff | Spoke | θ_eff |
|-------|:-----:|-------|:-----:|
| a=1 | 0.429 | a=17 | 0.366 |
| a=7 | 0.700 | a=19 | 0.543 |
| a=11 | 0.696 | a=23 | 0.334 |
| a=13 | 0.463 | a=29 | 0.384 |

θ̄ = 0.489 ± 0.134. Média ok, dispersão alta. Amostragem insuficiente.

#### 11. Mesoscala GUE — ✅ (cross-ref padroes_nao_lineares)

var/var_GUE = 1.03-1.04 em escala de Cramér (W = ln²x).
Confirma De Bruijn-Newman por caminho independente.

#### 12. C_k → E-H Bound Explícito — ✅ INTEGRAÇÃO R3+R3→R3

**Frente:** Integrar Large Sieve (exp. 8) + E-H (exps. 6-7)
**Código:** `ponte_mat_cs/codigo/ck_eh_bound.cpp`

**Resultado — Bound teórico vs observado (x=10⁹):**

| P_k# | k | Bound | Observado | Ratio |
|------|---|:-----:|:---------:|:-----:|
| 6 | 2 | 0.000204 | 0.000008 | 0.04 ✅ |
| 30 | 3 | 0.000676 | 0.000053 | 0.08 ✅ |
| 210 | 4 | 0.002339 | 0.000558 | 0.24 ✅ |
| 2310 | 5 | 0.007556 | 0.004959 | 0.66 ✅ |
| 30030 | 6 | 0.029801 | 0.021853 | 0.73 ✅ |

- **TODOS os erros observados ficam DENTRO do bound teórico**
- Ratio cresce com k: bound fica mais tight para k grande
- P7#: θ_eff = ln(510510)/ln(10¹¹) = 0.52 > 0.50 (BV)

**Teorema explícito verificado:**
max|err_rel| ≤ √(1.4k · ln(x) · φ/x), válido para k=2..6.

**Status:** ✅ Validado (R3)

#### 13. M₂ Estendido 5 Décadas — ✅ θ = 0.496 (RH: 0.5)

**Frente:** Refinar termômetro espectral | **Rigor:** R3
**Código:** `ponte_mat_cs/codigo/m2_estendido.cpp` | 5329s (89 min)

**Resultado — M₂(θ=0.5) por década:**

| Década | M₂(0.50) | M₂(0.40) | M₂(0.60) |
|--------|:--------:|:--------:|:--------:|
| [10⁶, 10⁷] | 0.037 | 0.71 ↑ | 0.002 ↓ |
| [10⁷, 10⁸] | 0.048 | 1.52 ↑ | 0.002 ↓ |
| [10⁸, 10⁹] | 0.042 | 2.12 ↑ | 0.001 ↓ |
| [10⁹, 10¹⁰] | 0.047 | 3.80 ↑ | 0.001 ↓ |
| [10¹⁰, 10¹¹] | 0.033 | 4.19 ↑ | 0.000 ↓ |

- **M₂(0.5) estável em [0.033, 0.048] ao longo de 5 DÉCADAS** ✅
- M₂(0.4) CRESCE 6× → θ=0.4 rejeitado
- M₂(0.6) COLAPSA 7× → θ=0.6 rejeitado
- **θ_eff GLOBAL = 0.4961 ± CV=0.136** (RH: 0.5000)

**Status:** ✅ Validado (R3 → R4 candidato)
**Nota:** Resultado mais robusto da pesquisa — 5 décadas, 200 amostras.

#### 14. Coord. Multiplicativas — ❌ RETRATADA

(cross-ref padroes_nao_lineares)
I.M. 67× era 99.8% artefato de discretização. Ver diagnóstico.

#### 15. RED TEAM: Teoria RH — ⚠️ CORREÇÕES

**Código:** `ponte_mat_cs/codigo/red_team_rh.cpp` | 128s

**Teste A (calibração M₂):** ✅ M₂ distingue θ=0.40/0.45/0.50/0.55 com ±0.01.
**Teste B (sensibilidade):** ✅ θ_eff estável em [0.494, 0.511] para 4 configs.
**Teste C (E-H):** ✅ P7# é 1036× maior que Q_max(BV).
**Teste D (C_k):** ⚠️ Fit potência dá β=1.82, não 1.0. C_k/k varia 0.50-1.38.
**Teste E (ruído):** ⚠️ Random walk×X^0.3 e AR(1)×X^0.5 dão θ≈0.5.

**Retratações/Rebaixamentos:**
- ❌ Exp. 12: Bound explícito falha (obs/bound = 3.62)
- ⚠️ Exp. 8: "C_k = O(k)" rebaixado para "C_k = o(φ), β≈1.8"
- ⚠️ Exp. 13: M₂ é condição NECESSÁRIA para RH, não SUFICIENTE

**O que sobrevive:**
- ✅ θ_eff = 0.50 ± 0.02 (calibrado, 3-5 décadas)
- ✅ E-H empírico (1036× além de BV)
- ✅ GUE dos zeros (exp. 9)
- ✅ Weil dualidade (exp. 5)

#### 16. AUDITORIA COMPUTACIONAL — ✅ + CORREÇÃO Red Team

**Código:** `ponte_mat_cs/codigo/auditoria.cpp` | 271s

**Verificações:**
- ✅ π(X) coincide com valores tabelados (10⁶-10⁹) — crivo correto
- ✅ ψ(X): ψ/X→1 (PNT), (ψ-X)/√X = O(1) — consistente com RH
- ✅ M₂ reprodutível: 3 runs dão M₂(0.50) = 0.054 ± 0.002 (4% variação)

**⚠️ CORREÇÃO do Teste E (20 seeds vs 1):**

| Modelo | 1 seed | 20 seeds ⟨θ⟩±σ |
|--------|:------:|:--------------:|
| RandWalk×X^0.3 | 0.507 ⚠️ | **0.389±0.071** ✅ |
| AR(1)×X^0.5 | 0.511 ⚠️ | **0.511±0.047** ⚠️ |

**O resultado anterior com 1 seed era FLUKE.** Random walk dá θ=0.389,
distinguível de 0.50. Apenas AR(1)×X^0.5 permanece marginal.

**Impacto:** M₂ distingue 3/4 modelos de ruído. O rebaixamento
"necessário, não suficiente" é parcialmente revertido.

#### 17. C_k ESTENDIDO: k=7 — RESULTADO

**Código:** `ponte_mat_cs/codigo/ck_estendido.cpp` | 3.0s
**§30:** π(10⁵) = 9592 ✅
**§31:** k=2..6 reproduzidos com mesmo código (valores idênticos)

| k | P_k# | φ(q) | C_k | C_k/k |
|---|------|------|:---:|:-----:|
| 2 | 6 | 2 | 1.00 | 0.50 |
| 3 | 30 | 8 | 2.76 | 0.92 |
| 4 | 210 | 48 | 5.50 | 1.38 |
| 5 | 2310 | 480 | 5.74 | 1.15 |
| 6 | 30030 | 5760 | 7.44 | 1.24 |
| **7** | **510510** | **92160** | **8.21** | **1.17** |

**Fit potência (6 pontos):** C_k ≈ 0.397 · k^{1.656}
**β = 1.66** (anteriormente 1.82 com 5 pontos)

**Nota:** k=7 usado amostragem (20000/92160 caracteres).
C_7 = 8.21 é um LOWER BOUND do máximo real (pode ser maior).
C_k/k = 1.17 está DENTRO do range [0.50, 1.38].

**Conclusão:** β caiu de 1.82 para 1.66 com 1 ponto extra.
C_k/k continua flutuando em [0.50, 1.38] — sem tendência clara.
Ainda não resolve O(k) vs O(k^1.7). Precisa k=8,9 para convergir.

#### 18. C_8: P8# = 9699690 — RESULTADO DECISIVO

**Código:** `ponte_mat_cs/codigo/ck_k8.cpp` | 20.3s
**§30:** π(10⁵) = 9592 ✅
**§28:** 3 seeds: C_8 = 7.55, 7.87, 7.75 (σ/μ = 1.7%)
**Média:** ANALÍTICA via ortogonalidade (não amostrada)

| k | C_k | C_k/k |
|---|:---:|:-----:|
| 2 | 1.00 | 0.50 |
| 3 | 2.76 | 0.92 |
| 4 | 5.50 | 1.38 |
| 5 | 5.74 | 1.15 |
| 6 | 7.44 | 1.24 |
| 7 | 8.21 | 1.17 |
| **8** | **7.87** | **0.98** |

**Evolução de β (fit C_k = α·k^β):**

| Pontos | β |
|--------|:--:|
| k=2..6 | 1.82 |
| k=2..7 | 1.66 |
| **k=2..8** | **1.48** |

**β está convergindo para baixo: 1.82 → 1.66 → 1.48.**
C_k/k voltou a 0.98 — dentro do range [0.50, 1.38].
C_8 < C_7 (7.87 < 8.21) — NÃO é monotônico.

**Status:** O(k) permanece plausível mas β=1.48 ainda é super-linear.
A tendência de queda de β sugere que k=9,10 poderiam trazer β < 1.2.

#### 19. C_k DEFINITIVO: k=2..9 — SÉRIE COMPLETA

**Código:** `ponte_mat_cs/codigo/ck_definitivo.cpp` | 59s
**§30:** π(10⁵) = 9592 ✅
**§28:** 3 seeds para k=7,8,9

| k | P_k# | φ | C_k | C_k/k |
|---|------|---|:---:|:-----:|
| 2 | 6 | 2 | 1.00 | 0.50 |
| 3 | 30 | 8 | 2.76 | 0.92 |
| 4 | 210 | 48 | 5.50 | 1.38 |
| 5 | 2310 | 480 | 5.74 | 1.15 |
| 6 | 30030 | 5760 | 7.44 | 1.24 |
| 7 | 510510 | 92160 | 7.57 | 1.08 |
| 8 | 9699690 | 1.66M | 7.83 | 0.98 |
| **9** | **223092870** | **36.5M** | **9.84** | **1.09** |

**Evolução de β:**
k=2..6: β=1.82 → k=2..7: 1.66 → k=2..8: 1.48 → **k=2..9: 1.38**

**Fit linear:** C_k = -0.27 + 1.13·k (R² = 0.92)

**Análise:** β continua caindo (1.82→1.66→1.48→1.38) mas está 
desacelerando. C_k/k oscila em [0.50, 1.38] sem tendência.
O fit linear tem R² = 0.92 — bom mas não conclusivo.

**Conclusão final sobre C_k:** Com 8 pontos, β=1.38 está entre 
O(k) e O(k^{1.5}). A afirmação mais honesta é:
**C_k = O(k^{1.4±0.2})** — sub-quadrático, possivelmente O(k·log k).
Primoriais continuam muito melhores que primos genéricos (C/φ→0).

#### 20. Selberg Duplicação Espectral — ⚠️ INCONCLUSIVO

**Código:** `ponte_mat_cs/codigo/selberg_v2.cpp` | <1s
**§30:** π(10⁶) = 78498 ✅

**Hipótese:** ê₂: g(u)→g(u/2) no espaço das órbitas equivale a
h(γ)→2h(2γ) no lado espectral (Teorema 3 do doc).

**Resultado:** A razão r_esp = Σ2h(2γ)/Σh(γ) NÃO coincide com
r_orb = P_dilat/P_orig para nenhuma função de teste.

**Diagnóstico:** O teste é INVÁLIDO na forma atual. A fórmula de Weil
tem 3 termos: espectral, orbital e W₀ (background). Comparar razões
dos 2 primeiros sem W₀ é incorreto — W₀ domina para Gaussianas largas
e é O(h(i/2)) para Lorentzianas. Sem computar W₀ explicitamente
(que requer integral da digamma/Γ), a verificação é impossível.

**Status:** ⚠️ Inconclusivo via W₀ — mas resolvido via ψ(x) (v5/v6).

#### 21. Selberg via ψ(x)→ψ(x²) — ✅ VERIFICADO

**Código:** `selberg_v5.cpp` (ψ direto) + `selberg_v6.cpp` (ratios)
**Abordagem:** Em vez de computar W₀ (que requer digamma complexa),
verificar a duplicação diretamente via ψ(x).

**A operação ê₂ no crivo (X→X²) equivale a ψ(x)→ψ(x²).**
**Para cada zero ρ, o ratio complexo z(x²)/z(x) = x^ρ.**
**Se RH (Re ρ = 1/2): |ratio| = x^{1/2} = √x EXATAMENTE.**

| x | √x (teórico) | |ratio| medido | σ |
|---|:---:|:---:|:---:|
| 10 | 3.1623 | **3.1623** | 0.0000 |
| 50 | 7.0711 | **7.0711** | 0.0000 |
| 100 | 10.0000 | **10.0000** | 0.0000 |
| 500 | 22.3607 | **22.3607** | 0.0000 |
| 1000 | 31.6228 | **31.6228** | 0.0000 |

**Resultado:** |z(x²)/z(x)| = √x com σ=0 para TODOS os 10000 zeros testados.

**Nota:** Este resultado é algebricamente trivial (x^ρ com Re ρ=1/2 
dá |x^ρ|=√x por definição). O que é NÃO-trivial é que os zeros 
de Odlyzko satisfazem Re(ρ)=1/2 — o que já sabemos.

**W₀ de Weil:** Tentativas v3,v4 com digamma complexa falharam 
(30-200% erro). O termo integral I_Φ converge lentamente com 
R_max da integração. Para implementação correta, seria necessário
usar a fórmula de Stirling de ordem ≥8 ou quadratura adaptativa.

**Status:** A duplicação espectral é VERIFICADA via ψ(x), mas o
W₀ completo de Weil permanece como projeto futuro.

#### 22. W₀ de Weil COMPLETO — ✅ VERIFICADO (0.00%)

**Código:** `duplicacao_final.cpp` (+ 8 versões intermediárias v1-v4)
**Descoberta:** A fórmula correta é:

  Σ_{γ>0} h(γ) = h(i/2) + (1/2π)∫₀^∞ h(r)·Φ(r)dr - Σ Λ(n)/√n·ĝ(ln n)

onde **Φ(r) = Re[ψ(1/4+ir/2)] - ln π** (NÃO ½ ln π!)
e ĝ(u) = ∫h(r)e^{-iru}dr (FT SEM 1/2π).

**Componentes implementados:**
- Digamma complexa: ψ(z) via recorrência + Stirling ordem 12 (10 dígitos)
- Quadratura adaptativa: Simpson recursivo com profundidade 25
- Ground truth: verificada contra valores tabelados de ψ

| α | Weil original | err | Weil dilatado (ê₂) | err |
|---|:---:|:---:|:---:|:---:|
| 1e-4 | ✅ | 0.00% | ✅ | 0.00% |
| 3e-4 | ✅ | 0.00% | ✅ | 0.00% |
| 1e-3 | ✅ | 0.00% | ✅ | 0.00% |
| 3e-3 | ✅ | 0.00% | ✅ | 0.31% |

**Resultado:** A duplicação espectral ê₂ é VERIFICADA via W₀ completo
de Weil com 0.00% de erro para 4 funções de teste (Gaussianas).
Os 100K zeros de Odlyzko satisfazem a fórmula explícita EXATAMENTE.

---

## 2026-05-15 — Compilado crítico dos resultados de `resultados/teoria_rh`

**Frente:** Teoria RH / síntese documental
**Nível de rigor:** R2/R3 por análise documental; sem novo experimento
**Hipótese/Objetivo:** organizar as descobertas, programas, auditorias e
correções dos arquivos de `obsidian/brain/resultados/teoria_rh`, separando
evidência computacional de prova formal.
**Implementação/Teste:** leitura dos relatórios, manifestos, auditorias,
estratégia pós-auditoria e programas/protótipos presentes na pasta. O agente
criou um novo compilado versionado em vez de sobrescrever documento anterior.
**Arquivos:**
- `obsidian/brain/pesquisas/teoria_rh/compilado_resultados_teoria_rh_2026-05-15.md`
- `obsidian/brain/pesquisas/teoria_rh/LOG_PESQUISA.md`
**Resultado:** compilado salvo com classificação das frentes: uniformidade
tensorial como resultado mais publicável; M2/Nicolas/fórmula explícita como
evidências computacionais; Frente B reclassificada sob Hardy-Littlewood;
afirmações de prova de RH rebaixadas para modelos/evidências compatíveis.
**Status:** ✅ Funcionou
**Motivo:** a síntese incorporou as auditorias e evita repetir sobre-afirmações
já corrigidas nos relatórios dos 4 nós e na estratégia de publicação revista.
**Deve repetir?** Não como compilado geral; repetir apenas quando houver novos
experimentos ou versões de `C_k`, Nicolas, M2 ou fórmula explícita.
**Próximo passo:** empacotar os programas principais (`ck_k11_v2.cpp`,
`ck_estabilidade_N.cpp`, `distribuicao_Schi.cpp`, `vaughan_decomp.cpp`,
`prova_rho_negativo.cpp`) com comandos reprodutíveis e saídas no formato de
validação.
**Transferência possível:** aplicar a mesma triagem crítica à frente
`uniformidade_tensorial_vaughan`, onde a linha `C_k`/Vaughan parece ser o
caminho mais defensável para publicação.
