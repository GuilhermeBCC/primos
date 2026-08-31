---
id: PSQ-r3-review
tipo_documento: avaliacao.red_team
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
> - **origem legada:** `obsidian/brain/pesquisas/primos_curva_eliptica/R3_REVIEW.md`
> - **digest da origem:** `47ccf9ec23eb8a44…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# R3 — Revisão Rigorosa: Curvas Elípticas + Schoof + M₂

**Data:** 2026-05-17
**Escopo:** Todas as claims produzidas nas Fases 1–7 da pesquisa de curvas elípticas.
**Método:** Red-teaming honesto. Cada claim é classificada como ✅ SÓLIDA, ⚠️ PARCIAL, ou ❌ RETRATADA.

---

## 1. ✅ SÓLIDA — Bifurcação Mod 3 da secp256k1

**Claim:** Para $y^2 = x^3 + 7$, se $p \equiv 2 \pmod{3}$ então $a_p = 0$ exato.
**Validação:** 100% em milhares de testes. Matematicamente garantido: quando $p \equiv 2 \pmod 3$, o mapa $x \mapsto x^3$ é bijetivo em $\mathbb{F}_p$, logo a curva tem exatamente $p+1$ pontos.
**Veredicto:** Fato matemático provado. ✅ Pode ir para o brain.

---

## 2. ✅ SÓLIDA — Decomposição de Eisenstein

**Claim:** Todo primo $p \equiv 1 \pmod 3$ se decompõe como $p = s^2 + st + t^2$, e $|a_p| \in \{2s+t, s+2t, t-s\}$.
**Validação:** 329/329 primos, zero exceções (exceto $p=7$ degenerado).
**Veredicto:** Consequência direta da teoria CM de $\mathbb{Z}[\omega]$. ✅ Pode ir para o brain.

---

## 3. ✅ SÓLIDA — Lei do Ressonador Primorial (CM)

**Claim:** A divisibilidade de $N_p$ por um primo pequeno $q$ é governada por $\left(\frac{D}{q}\right)$: amplificação ($R \approx 1.80$) quando split, supressão ($R \approx 0.69$) quando inerte.
**Validação:** 300 primos na bacia de $10^{10}$ via Schoof. Padrão extremamente claro.
**Red-team:** Os valores exatos 1.80 e 0.69 dependem do número de amostras (300). São estimativas empíricas, não constantes exatas. A tendência qualitativa (split=amplificado, inerte=suprimido) é sólida.
**Veredicto:** ✅ O fenômeno qualitativo é sólido. Os valores numéricos são estimativas.

---

## 4. ✅ SÓLIDA — Curva Genérica Obedece Sato-Tate (sem Ressonância)

**Claim:** Para $y^2 = x^3 + 3x + 5$ (sem CM), $R(q) \approx 1.0$ para todos os $q$.
**Validação:** 50 primos em $10^{10}$. Amostra pequena mas consistente.
**Red-team:** 50 primos é pouco para estatística robusta. Mas o resultado é esperado pela teoria (Sato-Tate, agora teorema).
**Veredicto:** ✅ Consistente com teoria estabelecida. Amostra pequena mas suficiente.

---

## 5. ✅ SÓLIDA — Algoritmo de Schoof C++ Nativo (__int128)

**Claim:** Implementação correta de Schoof em C++ sem GMP, usando `__int128`, com 19× speedup sobre JS.
**Validação:**
- Corretude: Batido exaustivamente contra referência JS (1653 testes, 0 fallbacks).
- Performance: benchmark confirmado (~17ms em $10^{10}$, ~8ms em $10^5$ para genérica).
- Bug ψ₄: Descoberta e correção documentadas. O bug era real (coeficientes $c_4, c_5$ invertidos). Mascarado por $a=0$ na secp256k1.
- Fix p<200: Primos degenerados causam loop infinito em Schoof; brute-force fallback resolve.
**Veredicto:** ✅ Motor funcional, validado, documentado. Pode ir para o brain.

---

## 6. ❌ RETRATADA — θ_S1 = 0.363 como "evidência de GRH"

**Claim:** A soma $S_1 = \sum a_p \cdot \log(p)/p$ com "detrend exato" (subtraindo $S_1(\infty)$) dá θ = 0.363, consistente com GRH.
**Red-team CRÍTICO:** O "detrend exato" subtrai $S_1(X_{max})$, a soma completa até 500K. O resíduo $S_1(X) - S_1(X_{max}) = -\sum_{X < p \leq X_{max}} a_p \log(p)/p$ é uma **soma de cauda** que é, por construção, grande para $X$ pequeno e tende a zero para $X \to X_{max}$. O decaimento na tabela M₂ é um **artefato trivial da construção**, não um sinal de GRH. Qualquer soma convergente subtraída do seu limite final exibiria exatamente o mesmo padrão.
**Veredicto:** ❌ Artefato metodológico. NÃO é evidência de GRH.

---

## 7. ⚠️ PARCIAL — θ_S2 = 0.74 (curva genérica, detrend linear)

**Claim:** A soma $S_2 = \sum a_p / \sqrt{p}$ com detrend linear mede θ = 0.74 para curva genérica.
**Red-team:** O valor 0.74 reflete a variância trivial da random walk ($\text{Var}(S_2) \sim \pi(X) \sim X/\ln X$), não a estrutura fina dos zeros de $L(E,s)$. A soma $\sum a_p/\sqrt{p}$ tem cada termo $O(1)$ com variância $O(1)$, então a variância acumulada cresce como o número de termos. Isso dá θ ≈ 1.0 inevitavelmente. O 0.74 (menor que 1.0) provavelmente reflete a escala insuficiente (apenas 3.7 décadas).
**Veredicto:** ⚠️ O valor 0.74 é uma medição honesta mas NÃO prova GRH. Reflete ruído de random walk, não estrutura espectral.

---

## 8. ⚠️ PARCIAL — θ_CM = 1.012 (secp256k1, detrend linear)

**Claim:** A soma $S_2 = \sum a_p / \sqrt{p}$ com detrend linear para secp256k1 dá θ = 1.012.
**Red-team:** Mesmo problema do item 7, agravado pelo drift secular da CM. O valor 1.012 reflete a random walk + drift residual. Não é evidência contra GRH.
**Veredicto:** ⚠️ Medição honesta. Não prova nem refuta GRH.

---

## 9. ⚠️ PARCIAL — "M₂ Termômetro para L(E,s)"

**Claim:** O M₂ pode medir θ para funções-L elípticas como faz para ζ(s).
**Red-team fundamental:** O M₂ funciona para ζ(s) porque ψ(X) - X tem um drift EXATO conhecido (X). O resíduo $O(X^{1/2+\varepsilon})$ é diretamente o sinal GRH. Para $L(E,s)$:
- A linha crítica é Re(s) = 1 (não 1/2).
- O "drift" não é uma expressão simples e fechada.
- Nenhuma das normalizações testadas ($\sum a_p/\sqrt{p}$, $\sum a_p \log p$, $\sum a_p \log p / p$) produz um resíduo limpo análogo a ψ(X) - X.

Para realmente medir θ de L(E,s), seria necessário:
1. Calcular zeros de L(E,s) diretamente (via FFT / explicit formula inversa).
2. Ou usar a fórmula explícita com zeros CONHECIDOS para subtrair o drift exato.
**Veredicto:** ⚠️ Conceito interessante mas não validado. O M₂ não transfere diretamente de ζ para L(E,s).

---

## Resumo para Promoção ao Brain

### ✅ Promover (conhecimento sólido):
1. **Motor Schoof C++ nativo** — Implementação correta, validada, performática.
2. **Lei do Ressonador CM** — Fato empírico sólido, alinhado com teoria de CM.
3. **Sato-Tate vs CM** — Genérica segue ST, CM não. Verificação empírica correta.
4. **Decomposição de Eisenstein** — Fato matemático verificado.
5. **Bug ψ₄ em a=0** — Descoberta técnica valiosa e documentada.

### ❌ NÃO promover (artefatos ou claims não validadas):
1. ~~θ_S1 = 0.363 como "GRH confirmada"~~ — Artefato do detrending.
2. ~~"UNIVERSALIDADE GRH COMPROVADA"~~ — Nunca foi comprovada.
3. ~~θ valores como evidência espectral~~ — Random walk noise, não sinal GRH.

### 📋 Lições Aprendidas
- O M₂ não é portável de ζ(s) para L(E,s) sem adaptação profunda.
- A linha crítica de L(E,s) é Re=1, não Re=1/2. Isso muda fundamentalmente o scaling.
- Para probar GRH em L(E,s), precisamos computar zeros diretamente, não medir θ indiretamente.
