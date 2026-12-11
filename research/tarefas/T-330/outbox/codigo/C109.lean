/-
Primos.Claims.C109 -- identidade exata de Parseval (variancia de modulo fixo), claim C-109.

Proveniencia:
  claim:          C-109
                  (research/evidencias/brain/C-109/evidencia.md, "Teorema -- No-Go de Parseval")
  enunciado:      "Para q fixo e V_q(x) = soma^*_a |psi(x;q,a) - x/phi(q)|^2 vale a identidade
                   exata V_q = (Delta - delta_q)^2 / phi(q)
                   + (1/phi(q)) soma_{chi != chi_0} |psi(x,chi)|^2"
                  (prova: artigos/10_rh_primorial_obstructions/theorem1_proof.md,
                   Teorema 1, com q >= 3 e x >= 2)
  fidelidade:     ver a tabela dossie-vs-Lean em research/tarefas/T-330/outbox/resultado.md.
                  Resumo: o Lean prova SO a identidade (Teorema 1, equacao (*)).
                  `parseval_variancia` vale para todo q com `NeZero q` e todo x real com
                  0 <= x (sem a hipotese q >= 3 e com x >= 0 em vez de x >= 2);
                  `parseval_variancia_dossie` tem exatamente as hipoteses 3 <= q e 2 <= x do
                  Teorema 1 (mais a instancia `NeZero q`, consequencia de 3 <= q).
                  Ficam FORA: a equivalencia "V_q << x log^B x <=> RH e GRH(mod q)" e a leitura
                  de unitariedade primorial/CRT (Cor. 1 a 3 do Teorema 1).
  fonte externa:  resultado CONHECIDO (variancia de Hooley; Davenport, Multiplicative Number
                  Theory, caps. 27-28; Fiorilli-Martin, arXiv 2008.05837), citado como o dossie
                  o cita [relato: C-109/evidencia.md e theorem1_proof.md secao 5; fontes nao
                  lidas por esta entrega]. Este modulo e instrumento e nao reivindica
                  originalidade.
  tarefa:         T-330
-/
import Mathlib

set_option linter.style.longLine false

open Finset

namespace Primos.Claims.C109

noncomputable section

/-- `ψ(x; q, a) = ∑_{n ≤ x, n ≡ a (mod q)} Λ(n)`: soma de `Λ` (`ArithmeticFunction.vonMangoldt` do
Mathlib) sobre os naturais `n` com `1 ≤ n ≤ x` cuja classe em `ZMod q` e `a`. O intervalo `n ≤ x` e o
de `Chebyshev.psi` (`Finset.Ioc 0 ⌊x⌋₊`). -/
def psiProg (q : ℕ) (a : ZMod q) (x : ℝ) : ℝ :=
  ∑ n ∈ (Finset.Ioc 0 ⌊x⌋₊).filter (fun n : ℕ => (n : ZMod q) = a), ArithmeticFunction.vonMangoldt n

/-- `ψ(x, χ) = ∑_{n ≤ x} χ(n) Λ(n)` para um caracter de Dirichlet `χ` modulo `q` (o
`DirichletCharacter ℂ q` do Mathlib: caracter multiplicativo `ZMod q → ℂ`, nulo fora das unidades). -/
def psiChar {q : ℕ} (χ : DirichletCharacter ℂ q) (x : ℝ) : ℂ :=
  ∑ n ∈ Finset.Ioc 0 ⌊x⌋₊, χ (n : ZMod q) * (ArithmeticFunction.vonMangoldt n : ℂ)

/-- `Δ(x) = ψ(x) - x`, com `ψ = Chebyshev.psi` do Mathlib. -/
def erroGlobal (x : ℝ) : ℝ := Chebyshev.psi x - x

/-- `δ_q(x) = ∑_{p ∣ q} (log p) ⌊log_p x⌋`: a massa das potencias dos primos que dividem `q`,
com a formula fechada que o dossie usa (`theorem1_proof.md` §1). `⌊·⌋₊` e o piso natural
(vale `0` para `0 ≤ x < 1`). -/
def deltaMod (q : ℕ) (x : ℝ) : ℝ :=
  ∑ p ∈ q.primeFactors, Real.log p * (⌊Real.logb p x⌋₊ : ℝ)

/-! ### Lemas auxiliares -/

/-- Soma sobre `ZMod q` de uma funcao que se anula fora das unidades = soma sobre as unidades. -/
lemma sum_zmod_eq_sum_units {q : ℕ} [NeZero q] {β : Type*} [AddCommMonoid β]
    (g : ZMod q → β) (hg : ∀ r : ZMod q, ¬ IsUnit r → g r = 0) :
    ∑ r : ZMod q, g r = ∑ a : (ZMod q)ˣ, g a := by
  classical
  have himg : (∑ r ∈ Finset.univ.image ((↑) : (ZMod q)ˣ → ZMod q), g r)
      = ∑ a : (ZMod q)ˣ, g a :=
    Finset.sum_image (fun a _ b _ h => Units.ext h)
  rw [← himg]
  symm
  apply Finset.sum_subset (Finset.subset_univ _)
  intro r _ hr
  apply hg
  intro hu
  apply hr
  exact Finset.mem_image.2 ⟨hu.unit, Finset.mem_univ _, rfl⟩

/-- `⌊log_p x⌋₊ = Nat.log p ⌊x⌋₊` para `p ≥ 2` e `0 ≤ x`. -/
lemma floor_logb_eq (p : ℕ) (hp : 2 ≤ p) {x : ℝ} (hx : 0 ≤ x) :
    ⌊Real.logb p x⌋₊ = Nat.log p ⌊x⌋₊ := by
  have hb : (1 : ℝ) < p := by exact_mod_cast hp
  have hb' : 1 < p := hp
  refine eq_of_forall_le_iff fun k => ?_
  by_cases hk : k = 0
  · simp [hk]
  rw [Nat.le_floor_iff' hk]
  by_cases hx0 : x = 0
  · subst hx0
    simp [hk]
  · have hxpos : 0 < x := lt_of_le_of_ne hx (Ne.symm hx0)
    rw [Real.le_logb_iff_rpow_le hb hxpos, Real.rpow_natCast]
    have h1 : ((p : ℝ) ^ k ≤ x) ↔ p ^ k ≤ ⌊x⌋₊ := by
      rw [Nat.le_floor_iff hx]; push_cast; rfl
    rw [h1]
    by_cases h0 : ⌊x⌋₊ = 0
    · rw [h0]
      simp only [Nat.log_zero_right, nonpos_iff_eq_zero]
      constructor
      · intro h; exact absurd h (pow_pos (by omega : 0 < p) k).ne'
      · intro h; exact absurd h hk
    · exact (Nat.le_log_iff_pow_le hb' h0).symm

/-- A soma de `Λ(n)` sobre `n ≤ N` nao coprimo com `q` e a soma, sobre `p ∣ q`, de `log p`
tantas vezes quantas as potencias `p^m ≤ N` com `m ≥ 1`, isto e `Nat.log p N`. -/
lemma sum_vonMangoldt_not_coprime (q N : ℕ) (hq : q ≠ 0) :
    ∑ n ∈ Finset.Ioc 0 N with ¬ Nat.Coprime n q, ArithmeticFunction.vonMangoldt n
      = ∑ p ∈ q.primeFactors, (Nat.log p N : ℝ) * Real.log p := by
  classical
  have h1 : ∑ p ∈ q.primeFactors, (Nat.log p N : ℝ) * Real.log p
      = ∑ z ∈ q.primeFactors.sigma (fun p => Finset.Icc 1 (Nat.log p N)), Real.log z.1 := by
    rw [Finset.sum_sigma]
    refine Finset.sum_congr rfl fun p _ => ?_
    simp [Finset.sum_const, Nat.card_Icc]
  rw [h1]
  symm
  refine Finset.sum_bij_ne_zero (fun z _ _ => z.1 ^ z.2) ?_ ?_ ?_ ?_
  · rintro ⟨p, m⟩ hz _
    simp only [Finset.mem_sigma, Nat.mem_primeFactors, Finset.mem_Icc] at hz
    obtain ⟨⟨hp, hpq, -⟩, hm1, hm2⟩ := hz
    simp only [Finset.mem_filter, Finset.mem_Ioc]
    have hN : N ≠ 0 := by
      rintro rfl
      simp at hm2
      omega
    refine ⟨⟨pow_pos hp.pos m, Nat.pow_le_of_le_log hN hm2⟩, ?_⟩
    intro hcop
    exact (hp.coprime_iff_not_dvd.1 (hcop.coprime_dvd_left (dvd_pow_self p (by omega)))) hpq
  · rintro ⟨p, m⟩ hz _ ⟨p', m'⟩ hz' _ h
    simp only [Finset.mem_sigma, Nat.mem_primeFactors, Finset.mem_Icc] at hz hz'
    obtain ⟨⟨hp, -, -⟩, hm1, -⟩ := hz
    obtain ⟨⟨hp', -, -⟩, hm1', -⟩ := hz'
    simp only at h
    have hpp : p = p' := by
      have : p ∣ p' ^ m' := h ▸ dvd_pow_self p (by omega)
      exact (Nat.prime_dvd_prime_iff_eq hp hp').1 (hp.dvd_of_dvd_pow this)
    subst hpp
    have : m = m' := Nat.pow_right_injective hp.two_le h
    subst this
    rfl
  · intro n hn hne
    simp only [Finset.mem_filter, Finset.mem_Ioc] at hn
    obtain ⟨⟨hn0, hnN⟩, hcop⟩ := hn
    have hpp : IsPrimePow n := ArithmeticFunction.vonMangoldt_ne_zero_iff.1 hne
    obtain ⟨p, k, hp, hk, rfl⟩ := (isPrimePow_nat_iff n).1 hpp
    have hpq : p ∣ q := by
      by_contra hnd
      exact hcop ((hp.coprime_iff_not_dvd.2 hnd).pow_left k)
    refine ⟨⟨p, k⟩, ?_, ?_, rfl⟩
    · simp only [Finset.mem_sigma, Nat.mem_primeFactors, Finset.mem_Icc]
      exact ⟨⟨hp, hpq, hq⟩, hk, Nat.le_log_of_pow_le hp.one_lt hnN⟩
    · exact (Real.log_pos (by exact_mod_cast hp.one_lt)).ne'
  · rintro ⟨p, m⟩ hz _
    simp only [Finset.mem_sigma, Nat.mem_primeFactors, Finset.mem_Icc] at hz
    obtain ⟨⟨hp, -, -⟩, hm1, -⟩ := hz
    simp only
    rw [ArithmeticFunction.vonMangoldt_apply_pow (by omega), ArithmeticFunction.vonMangoldt_apply_prime hp]

/-- O caracter principal (`1 : DirichletCharacter ℂ q`) tem `ψ(x, χ₀) = ψ(x) - δ_q(x)` (Lema (ii)). -/
lemma psiChar_one {q : ℕ} [NeZero q] {x : ℝ} (hx : 0 ≤ x) :
    psiChar (1 : DirichletCharacter ℂ q) x = ((Chebyshev.psi x - deltaMod q x : ℝ) : ℂ) := by
  classical
  have hq0 : q ≠ 0 := NeZero.ne q
  have hterm : ∀ n : ℕ, (1 : DirichletCharacter ℂ q) (n : ZMod q) * (ArithmeticFunction.vonMangoldt n : ℂ)
      = if Nat.Coprime n q then (ArithmeticFunction.vonMangoldt n : ℂ) else 0 := by
    intro n
    by_cases h : Nat.Coprime n q
    · have hu : IsUnit (n : ZMod q) := (ZMod.isUnit_iff_coprime n q).2 h
      rw [MulChar.one_apply hu, if_pos h, one_mul]
    · have hu : ¬ IsUnit (n : ZMod q) := fun hu => h ((ZMod.isUnit_iff_coprime n q).1 hu)
      rw [MulChar.map_nonunit _ hu, if_neg h, zero_mul]
  have hsum : psiChar (1 : DirichletCharacter ℂ q) x
      = ((∑ n ∈ Finset.Ioc 0 ⌊x⌋₊ with Nat.Coprime n q, ArithmeticFunction.vonMangoldt n : ℝ) : ℂ) := by
    unfold psiChar
    simp_rw [hterm]
    rw [Finset.sum_filter, Complex.ofReal_sum]
    refine Finset.sum_congr rfl fun n _ => ?_
    split_ifs <;> simp
  rw [hsum]
  congr 1
  have hpsi : Chebyshev.psi x = ∑ n ∈ Finset.Ioc 0 ⌊x⌋₊ with Nat.Coprime n q, ArithmeticFunction.vonMangoldt n
      + ∑ n ∈ Finset.Ioc 0 ⌊x⌋₊ with ¬ Nat.Coprime n q, ArithmeticFunction.vonMangoldt n := by
    unfold Chebyshev.psi
    exact (Finset.sum_filter_add_sum_filter_not _ _ _).symm
  have hdelta : deltaMod q x = ∑ n ∈ Finset.Ioc 0 ⌊x⌋₊ with ¬ Nat.Coprime n q, ArithmeticFunction.vonMangoldt n := by
    rw [sum_vonMangoldt_not_coprime q ⌊x⌋₊ hq0]
    unfold deltaMod
    refine Finset.sum_congr rfl fun p hp => ?_
    have hp2 : 2 ≤ p := (Nat.prime_of_mem_primeFactors hp).two_le
    rw [floor_logb_eq p hp2 hx, mul_comm]
  rw [hpsi, hdelta]
  ring

/-- `ψ(x, χ) = ∑_{a ∈ (ℤ/qℤ)ˣ} χ(a) ψ(x; q, a)`. -/
lemma psiChar_eq_sum_units {q : ℕ} [NeZero q] (χ : DirichletCharacter ℂ q) (x : ℝ) :
    psiChar χ x = ∑ a : (ZMod q)ˣ, χ (a : ZMod q) * (psiProg q a x : ℂ) := by
  classical
  have hfib : ∀ r : ZMod q, ∑ n ∈ (Finset.Ioc 0 ⌊x⌋₊).filter (fun n : ℕ => (n : ZMod q) = r),
      χ (n : ZMod q) * (ArithmeticFunction.vonMangoldt n : ℂ) = χ r * (psiProg q r x : ℂ) := by
    intro r
    unfold psiProg
    push_cast
    rw [Finset.mul_sum]
    refine Finset.sum_congr rfl fun n hn => ?_
    rw [(Finset.mem_filter.1 hn).2]
  calc psiChar χ x
      = ∑ r : ZMod q, ∑ n ∈ (Finset.Ioc 0 ⌊x⌋₊).filter (fun n : ℕ => (n : ZMod q) = r),
          χ (n : ZMod q) * (ArithmeticFunction.vonMangoldt n : ℂ) := by
        unfold psiChar
        exact (Finset.sum_fiberwise (Finset.Ioc 0 ⌊x⌋₊) (fun n : ℕ => (n : ZMod q)) _).symm
    _ = ∑ r : ZMod q, χ r * (psiProg q r x : ℂ) := Finset.sum_congr rfl fun r _ => hfib r
    _ = ∑ a : (ZMod q)ˣ, χ (a : ZMod q) * (psiProg q a x : ℂ) :=
        sum_zmod_eq_sum_units (fun r => χ r * (psiProg q r x : ℂ))
          (fun r hr => by simp [MulChar.map_nonunit χ hr])

/-- `∑_{a ∈ (ℤ/qℤ)ˣ} χ(a) = φ(q)` se `χ = χ₀` e `0` caso contrario. -/
lemma sum_units_char {q : ℕ} [NeZero q] (χ : DirichletCharacter ℂ q) :
    ∑ a : (ZMod q)ˣ, χ (a : ZMod q) = if χ = 1 then (q.totient : ℂ) else 0 := by
  classical
  have h : ∑ a : (ZMod q)ˣ, χ (a : ZMod q) = ∑ r : ZMod q, χ r :=
    (sum_zmod_eq_sum_units (fun r => χ r) (fun r hr => MulChar.map_nonunit χ hr)).symm
  rw [h]
  by_cases hχ : χ = 1
  · subst hχ
    rw [if_pos rfl, MulChar.sum_one_eq_card_units, ZMod.card_units_eq_totient]
  · rw [if_neg hχ, MulChar.sum_eq_zero_of_ne_one hχ]

/-- Plancherel em `(ℤ/qℤ)ˣ`: para `E : (ℤ/qℤ)ˣ → ℝ`, `∑_χ |∑_a χ(a) E(a)|² = φ(q) ∑_a E(a)²`. -/
lemma plancherel {q : ℕ} [NeZero q] (E : (ZMod q)ˣ → ℝ) :
    ∑ χ : DirichletCharacter ℂ q, ‖∑ a : (ZMod q)ˣ, χ (a : ZMod q) * (E a : ℂ)‖ ^ 2
      = q.totient * ∑ a : (ZMod q)ˣ, ‖E a‖ ^ 2 := by
  classical
  -- conjugado de um valor de caracter numa unidade = valor na unidade inversa
  have hc : ∀ (χ : DirichletCharacter ℂ q) (b : (ZMod q)ˣ),
      (starRingEnd ℂ) (χ (b : ZMod q)) = χ ((b⁻¹ : (ZMod q)ˣ) : ZMod q) := by
    intro χ b
    have h1 : χ (b : ZMod q) * χ ((b⁻¹ : (ZMod q)ˣ) : ZMod q) = 1 := by
      rw [← map_mul, ← Units.val_mul, mul_inv_cancel, Units.val_one, map_one]
    have h2 : χ (b : ZMod q) * (starRingEnd ℂ) (χ (b : ZMod q)) = 1 := by
      rw [Complex.mul_conj', DirichletCharacter.unit_norm_eq_one χ b]
      simp
    have h3 : χ (b : ZMod q) ≠ 0 := by
      intro h0
      rw [h0, zero_mul] at h1
      exact zero_ne_one h1
    exact mul_left_cancel₀ h3 (h2.trans h1.symm)
  have hconj : ∀ χ : DirichletCharacter ℂ q,
      (starRingEnd ℂ) (∑ a : (ZMod q)ˣ, χ (a : ZMod q) * (E a : ℂ))
        = ∑ b : (ZMod q)ˣ, χ ((b⁻¹ : (ZMod q)ˣ) : ZMod q) * (E b : ℂ) := by
    intro χ
    rw [map_sum]
    refine Finset.sum_congr rfl fun b _ => ?_
    rw [map_mul, hc, Complex.conj_ofReal]
  have horth : ∀ a b : (ZMod q)ˣ,
      ∑ χ : DirichletCharacter ℂ q, χ ((b⁻¹ : (ZMod q)ˣ) : ZMod q) * χ (a : ZMod q)
        = if b = a then (q.totient : ℂ) else 0 := by
    intro a b
    have := DirichletCharacter.sum_char_inv_mul_char_eq ℂ (n := q) b.isUnit (a : ZMod q)
    rw [ZMod.inv_coe_unit] at this
    rw [this]
    simp [Units.val_inj]
  apply Complex.ofReal_injective
  rw [Complex.ofReal_sum]
  have hterm : ∀ χ : DirichletCharacter ℂ q,
      ((‖∑ a : (ZMod q)ˣ, χ (a : ZMod q) * (E a : ℂ)‖ ^ 2 : ℝ) : ℂ)
        = ∑ a : (ZMod q)ˣ, ∑ b : (ZMod q)ˣ,
            (E a : ℂ) * (E b : ℂ) * (χ ((b⁻¹ : (ZMod q)ˣ) : ZMod q) * χ (a : ZMod q)) := by
    intro χ
    have h0 : ((‖∑ a : (ZMod q)ˣ, χ (a : ZMod q) * (E a : ℂ)‖ ^ 2 : ℝ) : ℂ)
        = (∑ a : (ZMod q)ˣ, χ (a : ZMod q) * (E a : ℂ)) *
          (starRingEnd ℂ) (∑ a : (ZMod q)ˣ, χ (a : ZMod q) * (E a : ℂ)) := by
      rw [Complex.mul_conj']
      push_cast
      rfl
    rw [h0, hconj, Finset.sum_mul_sum]
    refine Finset.sum_congr rfl fun a _ => Finset.sum_congr rfl fun b _ => ?_
    ring
  simp_rw [hterm]
  rw [Finset.sum_comm]
  have hswap : ∀ a : (ZMod q)ˣ,
      ∑ χ : DirichletCharacter ℂ q, ∑ b : (ZMod q)ˣ,
        (E a : ℂ) * (E b : ℂ) * (χ ((b⁻¹ : (ZMod q)ˣ) : ZMod q) * χ (a : ZMod q))
      = (q.totient : ℂ) * ((‖E a‖ ^ 2 : ℝ) : ℂ) := by
    intro a
    rw [Finset.sum_comm]
    have : ∀ b : (ZMod q)ˣ, ∑ χ : DirichletCharacter ℂ q,
        (E a : ℂ) * (E b : ℂ) * (χ ((b⁻¹ : (ZMod q)ˣ) : ZMod q) * χ (a : ZMod q))
        = (E a : ℂ) * (E b : ℂ) * (if b = a then (q.totient : ℂ) else 0) := by
      intro b
      rw [← Finset.mul_sum, horth a b]
    simp_rw [this]
    simp [Real.norm_eq_abs, sq_abs]
    ring
  simp_rw [hswap]
  push_cast
  rw [Finset.mul_sum]

/-- A observacao do Teorema 1 (\`theorem1_proof.md\` §1 e §3): \`δ_q(x) ≤ ω(q) log x\` para \`x ≥ 1\`,
isto e \`δ_q(x) = O_q(log x)\` com constante explicita \`ω(q)\` (numero de primos que dividem \`q\`). -/
theorem deltaMod_le_card_mul_log (q : ℕ) {x : ℝ} (hx : 1 ≤ x) :
    deltaMod q x ≤ q.primeFactors.card * Real.log x := by
  unfold deltaMod
  calc ∑ p ∈ q.primeFactors, Real.log p * (⌊Real.logb p x⌋₊ : ℝ)
      ≤ ∑ _p ∈ q.primeFactors, Real.log x := by
        refine Finset.sum_le_sum fun p hp => ?_
        have hp1 : (1 : ℝ) < p := by exact_mod_cast (Nat.prime_of_mem_primeFactors hp).one_lt
        have hlogp : 0 < Real.log p := Real.log_pos hp1
        have h0 : 0 ≤ Real.logb p x := Real.logb_nonneg hp1 hx
        calc Real.log p * (⌊Real.logb p x⌋₊ : ℝ) ≤ Real.log p * Real.logb p x :=
              mul_le_mul_of_nonneg_left (Nat.floor_le h0) hlogp.le
          _ = Real.log x := by rw [Real.logb]; field_simp
    _ = q.primeFactors.card * Real.log x := by simp

/-! ### O enunciado -/

/-- **Identidade exata de Parseval (variancia de modulo fixo), C-109, Teorema 1 (`(⋆)`).**
Para todo `q ≠ 0` e todo real `x ≥ 0`,
`∑_{a ∈ (ℤ/qℤ)ˣ} ‖ψ(x; q, a) - x/φ(q)‖² = (Δ(x) - δ_q(x))²/φ(q) + (1/φ(q)) ∑_{χ ≠ χ₀} ‖ψ(x, χ)‖²`,
onde `χ` percorre os `DirichletCharacter ℂ q` do Mathlib e `χ₀ = 1` e o principal. -/
theorem parseval_variancia (q : ℕ) [NeZero q] (x : ℝ) (hx : 0 ≤ x) :
    ∑ a : (ZMod q)ˣ, ‖psiProg q a x - x / q.totient‖ ^ 2 =
      (erroGlobal x - deltaMod q x) ^ 2 / q.totient +
        (1 / (q.totient : ℝ)) *
          ∑ χ ∈ Finset.univ.erase (1 : DirichletCharacter ℂ q), ‖psiChar χ x‖ ^ 2 := by
  classical
  have hq0 : q ≠ 0 := NeZero.ne q
  have hφ : (0 : ℝ) < q.totient := by
    exact_mod_cast Nat.totient_pos.2 (Nat.pos_of_ne_zero hq0)
  set E : (ZMod q)ˣ → ℝ := fun a => psiProg q a x - x / q.totient with hE
  have hΨ : ∀ χ : DirichletCharacter ℂ q,
      ∑ a : (ZMod q)ˣ, χ (a : ZMod q) * (E a : ℂ)
        = psiChar χ x - if χ = 1 then (x : ℂ) else 0 := by
    intro χ
    have hφc : (q.totient : ℂ) ≠ 0 := by exact_mod_cast hφ.ne'
    simp only [hE]
    push_cast
    simp_rw [mul_sub, Finset.sum_sub_distrib]
    rw [← psiChar_eq_sum_units]
    have : ∑ a : (ZMod q)ˣ, χ (a : ZMod q) * ((x : ℂ) / q.totient)
        = (∑ a : (ZMod q)ˣ, χ (a : ZMod q)) * ((x : ℂ) / q.totient) := by
      rw [Finset.sum_mul]
    rw [this, sum_units_char]
    split_ifs
    · field_simp
    · simp
  have hP := plancherel E
  rw [← Finset.add_sum_erase _ _ (Finset.mem_univ (1 : DirichletCharacter ℂ q))] at hP
  have h1 : ‖∑ a : (ZMod q)ˣ, (1 : DirichletCharacter ℂ q) (a : ZMod q) * (E a : ℂ)‖ ^ 2
      = (erroGlobal x - deltaMod q x) ^ 2 := by
    rw [hΨ, psiChar_one hx, if_pos rfl]
    have : (((Chebyshev.psi x - deltaMod q x : ℝ) : ℂ) - (x : ℂ))
        = (((erroGlobal x - deltaMod q x : ℝ)) : ℂ) := by
      unfold erroGlobal; push_cast; ring
    rw [this, Complex.norm_real, Real.norm_eq_abs, sq_abs]
  have h2 : ∑ χ ∈ Finset.univ.erase (1 : DirichletCharacter ℂ q),
        ‖∑ a : (ZMod q)ˣ, χ (a : ZMod q) * (E a : ℂ)‖ ^ 2
      = ∑ χ ∈ Finset.univ.erase (1 : DirichletCharacter ℂ q), ‖psiChar χ x‖ ^ 2 := by
    refine Finset.sum_congr rfl fun χ hχ => ?_
    rw [hΨ, if_neg (Finset.ne_of_mem_erase hχ), sub_zero]
  rw [h1, h2] at hP
  have hV : ∑ a : (ZMod q)ˣ, ‖psiProg q a x - x / q.totient‖ ^ 2 = ∑ a : (ZMod q)ˣ, ‖E a‖ ^ 2 := rfl
  rw [hV]
  field_simp
  linarith

set_option linter.unusedVariables false in
/-- **O Teorema 1 de `theorem1_proof.md`, com as hipoteses do dossie (`q ≥ 3`, `x ≥ 2`) e SEM
definicoes proprias no tipo**: cada objeto do claim aparece pelo nome do Mathlib. `ψ(x;q,a)` e a
soma de `ArithmeticFunction.vonMangoldt n` sobre `n ∈ Ioc 0 ⌊x⌋₊` com `(n : ZMod q) = a` (`a` unidade
de `ZMod q`); `ψ(x,χ)` e a soma de `χ n * vonMangoldt n` com `χ : DirichletCharacter ℂ q`;
`Δ(x) = Chebyshev.psi x - x`; `δ_q(x) = ∑_{p ∣ q} log p * ⌊log_p x⌋₊`; `φ(q) = q.totient`; o
caracter principal e `1`. A prova e `parseval_variancia` (mesmo enunciado com as definicoes
`psiProg`, `psiChar`, `erroGlobal`, `deltaMod`, que se desdobram por definicao). A instancia
`NeZero q` e consequencia de `3 ≤ q` e e o que o Mathlib exige para `Fintype (ZMod q)ˣ`. -/
theorem parseval_variancia_dossie (q : ℕ) [NeZero q] (hq : 3 ≤ q) (x : ℝ) (hx : 2 ≤ x) :
    ∑ a : (ZMod q)ˣ,
        ‖(∑ n ∈ (Finset.Ioc 0 ⌊x⌋₊).filter (fun n : ℕ => (n : ZMod q) = a),
            ArithmeticFunction.vonMangoldt n) - x / q.totient‖ ^ 2 =
      (Chebyshev.psi x - x
          - ∑ p ∈ q.primeFactors, Real.log p * (⌊Real.logb p x⌋₊ : ℝ)) ^ 2 / q.totient +
        (1 / (q.totient : ℝ)) *
          ∑ χ ∈ Finset.univ.erase (1 : DirichletCharacter ℂ q),
            ‖∑ n ∈ Finset.Ioc 0 ⌊x⌋₊, χ (n : ZMod q) * (ArithmeticFunction.vonMangoldt n : ℂ)‖ ^ 2 :=
  parseval_variancia q x (by linarith)

end

end Primos.Claims.C109
