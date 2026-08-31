---
id: PSQ-resultados-m2-ec-2026-05-14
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
> - **origem legada:** `obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md`
> - **digest da origem:** `3bcd27e773f61a61…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: m2_elliptic_grh.cpp, m2_ec_detrended.cpp, m2_ec_fast.cpp

---
# M₂ para Curva Elíptica — Resultados

## Resultado

| Medida | θ | CV | Nota |
|--------|:---:|:---:|------|
| **θ_Riemann** (ψ-x, ζ(s)) | **0.503** | 0.019 | M₂ estendido, 10⁶–10¹¹ |
| θ_EC(raw, 50M) | 1.10 | 1.62 | 50.8M primos até 10⁹, sem detrend |
| **θ_EC(detrended, 50M)** | **0.894** | **0.686** | Detrend com π(X) exato |
| θ_EC(detrended, 664K) | 0.96 | 0.78 | Run anterior (10M) |
| θ_EC(S1 raw, 2M) | 0.80 | 1.15 | Primeiro run |

## Interpretação

> [!WARNING]
> O resultado **θ_EC ≈ 0.80 NÃO contradiz GRH**. É um efeito de escala insuficiente.

### Por que θ_EC > 0.5?

Para a zeta de Riemann: $\psi(X) = X + O(X^{1/2+\varepsilon})$. O "X" é o **termo principal**, e nós medimos θ no **resíduo** $\psi(X) - X$.

Para L(E,s): $\sum_{p \leq X} a_p = C \cdot \text{Li}(X) + O(X^{1/2+\varepsilon})$, onde $C$ depende de $L(E,1)$ e do condutor. O problema é:

1. **$C \neq 0$** para rank 0 (confirmado: L(E,1) ≈ 1.53)
2. **Li(X) ~ X/ln(X)** cresce como X^{0.99...}
3. Com apenas X = 2M, o drift $C \cdot \text{Li}(X) \sim X^{1}$ domina o noise $O(X^{0.5})$
4. O M₂ mede θ ≈ 0.8 = média ponderada entre 1.0 (drift) e 0.5 (noise)

### Comparação com M₂ Riemann

| | M₂ Riemann | M₂ EC |
|---|---|---|
| Termo principal | $X$ (exato, subtraído) | $C·\text{Li}(X)$ (desconhecido) |
| Escala usada | 10⁶–10¹¹ (5 décadas) | 10²–2×10⁶ (4.3 décadas) |
| θ em 10⁶ | ~0.52 (já convergindo) | ~0.80 (drift domina) |
| Convergência esperada | 10⁷ | **>10⁸** (precisa subtrair Li) |

### Próximo Passo para Fechar

Para medir θ_EC corretamente, precisamos:

1. **Subtrair o drift**: Estimar $C$ via $L(E,1)$ e computar $\sum a_p - C \cdot \text{Li}(X)$
2. **Ou escalar V9 para 10⁸ primos**: O noise X^{0.5} = 10⁴ dominaria o drift X^{1}/ln(X) ≈ 5×10⁶ — **ainda insuficiente**
3. **Melhor abordagem**: Usar a soma $\sum a_p \cdot \log p / p$ (S3), que converge mais rapidamente

## Dados Observados

S_E(X)/X^{0.5} diverge monotonicamente de ~3 a ~-285 em [100, 2M].
S_E(X)/X^{0.8} oscila entre -2.2 e +1.4 — confirmando θ ≈ 0.8 na escala atual.

## Status

- ✅ `m2_elliptic_grh.cpp` (4s, 148K primos)
- ✅ `m2_ec_detrended.cpp` (26s, 664K primos)
- ✅ `m2_ec_fast.cpp` (**37 min, 50.8M primos, Cornacchia + segmented sieve**)
- 🎯 **θ_EC = 0.894** com detrend exato — redução de 1.10 → 0.89
- 📊 M₂(α=0.40) estável em 6.3 décadas (0.1–0.8)
- 📌 Próximo: detrend de 2ª ordem (subtrair Li(X) exato em vez de tendência linear) pode fechar θ→0.5
