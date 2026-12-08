-- research-meta
-- id: T-198.paley-c3
-- tipo_documento: evidencia.codigo
-- estado_documental: em_revisao
-- autoria: Guilherme Farias Lima
-- criado_em: 2026-09-24
-- atualizado_em: 2026-09-24
/-
T-198 (OP-697), primeira rodada: formula de c3 (numero de triangulos) do grafo de Paley
sobre um corpo finito generico F com |F| = q, q ≡ 1 (mod 4):

    K_3(G(q)) = q(q-1)(q-5)/48

transcrita de fontes-legadas/labs/sato_tate_vertical_cliques/referencias/
FICHAMENTO_ESTADO_DA_ARTE.md, linhas 94-95 (Dawsey-McCarthy 2020, Corolario 2.10).
Autoria intelectual da frente: Guilherme Farias Lima. Formula conhecida; o objeto desta
entrega e a verificacao por maquina, nao um resultado novo.

Rota da prova (a mesma checagem por grafo fortemente regular das linhas 100-102 da fonte):
  * grau (q-1)/2, via soma do caractere quadratico igual a zero;
  * cada aresta em (q-5)/4 triangulos, via a soma de Jacobi J(χ, χ) = -χ(-1) = -1;
  * contagem dupla triangulo-aresta: 3 T = E * (q-5)/4.
-/
import Mathlib

open Finset

namespace PrimosPaley

section Grafo
variable {α : Type*} [Fintype α] [DecidableEq α] (G : SimpleGraph α) [DecidableRel G.Adj]

/-- As tres arestas de um triangulo. -/
theorem card_edges_in_triangle {s : Finset α} (hs : s ∈ G.cliqueFinset 3) :
    #(G.edgeFinset.bipartiteAbove (fun (s : Finset α) (e : Sym2 α) => e ∈ s.sym2) s) = 3 := by
  rw [SimpleGraph.mem_cliqueFinset_iff, SimpleGraph.is3Clique_iff] at hs
  obtain ⟨a, b, c, hab, hac, hbc, rfl⟩ := hs
  have hset : G.edgeFinset.bipartiteAbove (fun (s : Finset α) (e : Sym2 α) => e ∈ s.sym2)
      {a, b, c} = {s(a, b), s(a, c), s(b, c)} := by
    ext e
    induction e using Sym2.ind with
    | h x y =>
      simp only [mem_bipartiteAbove, SimpleGraph.mem_edgeFinset, SimpleGraph.mem_edgeSet,
        Finset.mk_mem_sym2_iff, mem_insert, mem_singleton, Sym2.eq_iff]
      constructor
      · rintro ⟨hxy, hx, hy⟩
        rcases hx with rfl | rfl | rfl <;> rcases hy with rfl | rfl | rfl <;>
          first
          | exact (G.irrefl hxy).elim
          | tauto
      · rintro ((⟨rfl, rfl⟩ | ⟨rfl, rfl⟩) | (⟨rfl, rfl⟩ | ⟨rfl, rfl⟩) | (⟨rfl, rfl⟩ | ⟨rfl, rfl⟩)) <;>
          simp_all [G.adj_comm]
  rw [hset]
  refine card_eq_three.2 ⟨_, _, _, ?_, ?_, ?_, rfl⟩ <;> simp [hab.ne, hac.ne, hbc.ne]

/-- Os triangulos por uma aresta estao em bijecao com os vizinhos comuns. -/
theorem card_triangles_on_edge {a b : α} (hab : G.Adj a b) :
    #((G.cliqueFinset 3).bipartiteBelow (fun (s : Finset α) (e : Sym2 α) => e ∈ s.sym2)
      s(a, b)) = #({c | G.Adj a c ∧ G.Adj b c} : Finset α) := by
  symm
  refine card_bij (fun c _ => ({a, b, c} : Finset α)) ?_ ?_ ?_
  · intro c hc
    simp only [mem_filter, mem_univ, true_and] at hc
    simp only [mem_bipartiteBelow, SimpleGraph.mem_cliqueFinset_iff,
      SimpleGraph.is3Clique_triple_iff, Finset.mk_mem_sym2_iff, mem_insert, mem_singleton]
    exact ⟨⟨hab, hc.1, hc.2⟩, by simp, by simp⟩
  · intro c₁ h₁ c₂ h₂ h
    simp only [mem_filter, mem_univ, true_and] at h₁ h₂
    have hc : c₁ ∈ ({a, b, c₂} : Finset α) := by rw [← h]; simp
    simp only [mem_insert, mem_singleton] at hc
    rcases hc with rfl | rfl | rfl
    · exact (G.irrefl h₁.1).elim
    · exact (G.irrefl h₁.2).elim
    · rfl
  · intro s hs
    simp only [mem_bipartiteBelow, SimpleGraph.mem_cliqueFinset_iff,
      Finset.mk_mem_sym2_iff] at hs
    obtain ⟨hcl, ha, hb⟩ := hs
    have hne : a ≠ b := G.ne_of_adj hab
    have hsub : ({a, b} : Finset α) ⊆ s := by
      intro x hx; simp only [mem_insert, mem_singleton] at hx; rcases hx with rfl | rfl <;> assumption
    have hcard : #(s \ {a, b}) = 1 := by
      rw [card_sdiff_of_subset hsub, hcl.card_eq, card_pair hne]
    obtain ⟨c, hc⟩ := card_eq_one.1 hcard
    have hcmem : c ∈ s \ {a, b} := by rw [hc]; simp
    simp only [mem_sdiff, mem_insert, mem_singleton, not_or] at hcmem
    obtain ⟨hcs, hca, hcb⟩ := hcmem
    have hac : G.Adj a c := hcl.isClique ha hcs (Ne.symm hca)
    have hbc : G.Adj b c := hcl.isClique hb hcs (Ne.symm hcb)
    refine ⟨c, by simp [hac, hbc], ?_⟩
    apply eq_of_subset_of_card_le
    · intro x hx; simp only [mem_insert, mem_singleton] at hx
      rcases hx with rfl | rfl | rfl <;> assumption
    · rw [hcl.card_eq, card_eq_three.2 ⟨a, b, c, hne, Ne.symm hca, Ne.symm hcb, rfl⟩]

/-- Contagem dupla: se toda aresta esta em exatamente `l` triangulos, `3 T = l E`. -/
theorem card_cliqueFinset_three_mul (l : ℕ)
    (hl : ∀ a b, G.Adj a b → #({c | G.Adj a c ∧ G.Adj b c} : Finset α) = l) :
    #(G.cliqueFinset 3) * 3 = #G.edgeFinset * l := by
  refine card_mul_eq_card_mul (fun (s : Finset α) (e : Sym2 α) => e ∈ s.sym2) ?_ ?_
  · intro s hs; exact card_edges_in_triangle G hs
  · intro e he
    induction e using Sym2.ind with
    | h a b =>
      rw [SimpleGraph.mem_edgeFinset, SimpleGraph.mem_edgeSet] at he
      rw [card_triangles_on_edge G he, hl a b he]


end Grafo

section Corpo
variable {F : Type*} [Field F] [Fintype F] [DecidableEq F]

local notation "χ" => quadraticChar F

omit [DecidableEq F] in
theorem ringChar_ne_two_of_card_mod_four (hq : Fintype.card F % 4 = 1) : ringChar F ≠ 2 := by
  rw [Ne, FiniteField.even_card_iff_char_two]; omega

theorem chi_neg_one_of_card_mod_four (hq : Fintype.card F % 4 = 1) : χ (-1) = 1 := by
  rw [quadraticChar_one_iff_isSquare (neg_ne_zero.mpr one_ne_zero)]
  exact FiniteField.isSquare_neg_one_iff.mpr (by omega)

theorem chi_sub_comm (hq : Fintype.card F % 4 = 1) (x y : F) : χ (x - y) = χ (y - x) := by
  rw [show y - x = (-1) * (x - y) by ring, map_mul, chi_neg_one_of_card_mod_four hq, one_mul]

/-- soma de `χ(a - c)` sobre `c` e zero -/
theorem sum_chi_sub (hq : Fintype.card F % 4 = 1) (a : F) : ∑ c : F, χ (a - c) = 0 := by
  rw [show (fun c => χ (a - c)) = fun c => χ (Equiv.subLeft a c) from rfl,
    Equiv.sum_comp (Equiv.subLeft a) (fun x => χ x)]
  exact quadraticChar_sum_zero (ringChar_ne_two_of_card_mod_four hq)

/-- a soma de correlacao `∑_c χ(a-c) χ(b-c) = -1` para `a ≠ b` -/
theorem sum_chi_mul_chi (hq : Fintype.card F % 4 = 1) {a b : F} (hab : a ≠ b) :
    ∑ c : F, χ (a - c) * χ (b - c) = -1 := by
  have hd : a - b ≠ 0 := sub_ne_zero.mpr hab
  let e : F ≃ F := (Equiv.mulLeft₀ (a - b) hd).trans (Equiv.subLeft a)
  have he : ∀ x, e x = a - (a - b) * x := fun x => rfl
  rw [← Equiv.sum_comp e (fun c => χ (a - c) * χ (b - c))]
  have hterm : ∀ x : F, χ (a - e x) * χ (b - e x) = χ x * χ (1 - x) := by
    intro x
    rw [he, show a - (a - (a - b) * x) = (a - b) * x by ring,
      show b - (a - (a - b) * x) = (a - b) * (x - 1) by ring, map_mul, map_mul,
      chi_sub_comm hq x 1]
    have h2 : χ (a - b) * χ (a - b) = 1 := by
      rw [← pow_two]; exact quadraticChar_sq_one hd
    calc χ (a - b) * χ x * (χ (a - b) * χ (1 - x))
        = (χ (a - b) * χ (a - b)) * (χ x * χ (1 - x)) := by ring
      _ = χ x * χ (1 - x) := by rw [h2, one_mul]
  simp_rw [hterm]
  have hj : jacobiSum χ χ = ∑ x : F, χ x * χ (1 - x) := rfl
  rw [← hj]
  have hinv : (χ)⁻¹ = χ := (quadraticChar_isQuadratic F).inv
  have := jacobiSum_nontrivial_inv (quadraticChar_ne_one (ringChar_ne_two_of_card_mod_four hq))
  rw [hinv, chi_neg_one_of_card_mod_four hq] at this
  exact this

variable (F) in
/-- Grafo de Paley sobre o corpo finito `F`: `x ~ y` sse `χ(x - y) = 1`. -/
def paleyGraph (hq : Fintype.card F % 4 = 1) : SimpleGraph F where
  Adj x y := χ (x - y) = 1
  symm := ⟨fun x y h => by
    change χ (x - y) = 1 at h
    rw [chi_sub_comm hq y x]; exact h⟩
  loopless := ⟨fun x h => by
    change χ (x - x) = 1 at h
    rw [sub_self, quadraticChar_zero] at h
    exact zero_ne_one h⟩

instance paleyGraph.decRel (hq : Fintype.card F % 4 = 1) : DecidableRel (paleyGraph F hq).Adj :=
  fun x y => inferInstanceAs (Decidable (χ (x - y) = 1))

theorem card_chi_eq_one (hq : Fintype.card F % 4 = 1) :
    (#({x | χ x = 1} : Finset F) : ℤ) * 2 = Fintype.card F - 1 := by
  rw [natCast_card_filter, sum_mul]
  have hpt : ∀ x : F, (if χ x = 1 then (1 : ℤ) else 0) * 2 =
      1 - (if x = 0 then 1 else 0) + χ x := by
    intro x
    by_cases hx : x = 0
    · subst hx; norm_num [quadraticChar_zero]
    · rcases quadraticChar_dichotomy hx with h | h <;> norm_num [h, hx]
  rw [sum_congr rfl (fun x _ => hpt x), sum_add_distrib, sum_sub_distrib,
    quadraticChar_sum_zero (ringChar_ne_two_of_card_mod_four hq)]
  simp

theorem paley_degree (hq : Fintype.card F % 4 = 1) (v : F) :
    ((paleyGraph F hq).degree v : ℤ) * 2 = Fintype.card F - 1 := by
  rw [← SimpleGraph.card_neighborFinset_eq_degree, SimpleGraph.neighborFinset_eq_filter,
    ← card_chi_eq_one hq, natCast_card_filter, natCast_card_filter]
  congr 1
  exact Equiv.sum_comp (Equiv.subLeft v) (fun x => if χ x = 1 then (1 : ℤ) else 0)

theorem paley_card_edges (hq : Fintype.card F % 4 = 1) :
    (#(paleyGraph F hq).edgeFinset : ℤ) * 4 = Fintype.card F * (Fintype.card F - 1) := by
  have h := (paleyGraph F hq).sum_degrees_eq_twice_card_edges
  have h' : ((∑ v, (paleyGraph F hq).degree v : ℕ) : ℤ) * 2 =
      Fintype.card F * (Fintype.card F - 1) := by
    push_cast
    rw [sum_mul, sum_congr rfl (fun v _ => paley_degree hq v)]
    simp
    ring
  rw [h] at h'; push_cast at h'; linarith

theorem paley_common (hq : Fintype.card F % 4 = 1) {a b : F} (hab : χ (a - b) = 1) :
    (#({c | χ (a - c) = 1 ∧ χ (b - c) = 1} : Finset F) : ℤ) * 4 = Fintype.card F - 5 := by
  have hne : a ≠ b := by
    intro h; subst h; rw [sub_self, quadraticChar_zero] at hab; exact zero_ne_one hab
  have hba : χ (b - a) = 1 := by rw [chi_sub_comm hq b a]; exact hab
  have hpt : ∀ c : F, (if χ (a - c) = 1 ∧ χ (b - c) = 1 then (1 : ℤ) else 0) * 4 =
      (1 + χ (a - c)) * (1 + χ (b - c)) - 2 * (if c = a then 1 else 0)
        - 2 * (if c = b then 1 else 0) := by
    intro c
    by_cases hca : c = a
    · subst hca; norm_num [quadraticChar_zero, hba, hne]
    by_cases hcb : c = b
    · subst hcb; norm_num [quadraticChar_zero, hab, hca]
    have h1 : a - c ≠ 0 := sub_ne_zero.mpr (Ne.symm hca)
    have h2 : b - c ≠ 0 := sub_ne_zero.mpr (Ne.symm hcb)
    rcases quadraticChar_dichotomy h1 with e1 | e1 <;>
      rcases quadraticChar_dichotomy h2 with e2 | e2 <;> norm_num [e1, e2, hca, hcb]
  rw [natCast_card_filter, sum_mul, sum_congr rfl (fun c _ => hpt c)]
  have hexp : ∀ c : F, (1 + χ (a - c)) * (1 + χ (b - c)) =
      1 + χ (a - c) + χ (b - c) + χ (a - c) * χ (b - c) := fun c => by ring
  simp only [hexp, sum_sub_distrib, sum_add_distrib, ← mul_sum, sum_chi_sub hq a,
    sum_chi_sub hq b, sum_chi_mul_chi hq hne]
  simp
  ring


/-- **c3 do grafo de Paley** (forma inteira, sem divisao):
para todo corpo finito `F` com `|F| ≡ 1 (mod 4)`, o grafo de Paley com adjacencia
`χ(x - y) = 1` (`χ = quadraticChar F`) tem `48 · #K₃ = q (q - 1) (q - 5)`. -/
theorem paley_c3 (hq : Fintype.card F % 4 = 1) :
    (#((paleyGraph F hq).cliqueFinset 3) : ℤ) * 48 =
      (Fintype.card F : ℤ) * (Fintype.card F - 1) * (Fintype.card F - 5) := by
  have hq5 : 5 ≤ Fintype.card F := by
    have := Fintype.one_lt_card (α := F); omega
  have hlam : ∀ a b, (paleyGraph F hq).Adj a b →
      #({c | (paleyGraph F hq).Adj a c ∧ (paleyGraph F hq).Adj b c} : Finset F) =
        (Fintype.card F - 5) / 4 := by
    intro a b hab
    have h : (#({c | (paleyGraph F hq).Adj a c ∧ (paleyGraph F hq).Adj b c} : Finset F) : ℤ)
        * 4 = Fintype.card F - 5 := paley_common hq hab
    omega
  have h3 := card_cliqueFinset_three_mul (paleyGraph F hq) _ hlam
  have hE := paley_card_edges hq
  have hl4 : (((Fintype.card F - 5) / 4 : ℕ) : ℤ) * 4 = Fintype.card F - 5 := by omega
  have h3' : (#((paleyGraph F hq).cliqueFinset 3) : ℤ) * 3 =
      (#(paleyGraph F hq).edgeFinset : ℤ) * (((Fintype.card F - 5) / 4 : ℕ) : ℤ) := by
    exact_mod_cast h3
  calc (#((paleyGraph F hq).cliqueFinset 3) : ℤ) * 48
      = ((#((paleyGraph F hq).cliqueFinset 3) : ℤ) * 3) * 16 := by ring
    _ = ((#(paleyGraph F hq).edgeFinset : ℤ) * (((Fintype.card F - 5) / 4 : ℕ) : ℤ)) * 16 := by
        rw [h3']
    _ = ((#(paleyGraph F hq).edgeFinset : ℤ) * 4) * ((((Fintype.card F - 5) / 4 : ℕ) : ℤ) * 4) := by
        ring
    _ = (Fintype.card F : ℤ) * (Fintype.card F - 1) * (Fintype.card F - 5) := by
        rw [hE, hl4]

/-- **c3 do grafo de Paley**, na forma transcrita da fonte: `K₃ = q(q-1)(q-5)/48`. -/
theorem paley_c3_div (hq : Fintype.card F % 4 = 1) :
    #((paleyGraph F hq).cliqueFinset 3) =
      Fintype.card F * (Fintype.card F - 1) * (Fintype.card F - 5) / 48 := by
  have h := paley_c3 hq
  have h5 : 5 ≤ Fintype.card F := by
    have := Fintype.one_lt_card (α := F); omega
  have h1 : 1 ≤ Fintype.card F := by omega
  rw [eq_comm]
  apply Nat.div_eq_of_eq_mul_left (by norm_num)
  zify [h1, h5]
  linarith

end Corpo

end PrimosPaley

-- Verificacao de axiomas: nenhuma das duas listas pode conter o axioma de prova incompleta.
#print axioms PrimosPaley.paley_c3
#print axioms PrimosPaley.paley_c3_div
