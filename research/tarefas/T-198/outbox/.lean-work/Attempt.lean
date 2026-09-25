import Mathlib

noncomputable def paleyGraph (F : Type*) [Field F] [Fintype F] [DecidableEq F] : SimpleGraph F :=
  SimpleGraph.mk
    (fun a b => a ≠ b ∧ quadraticChar F (b - a) = 1 ∧ quadraticChar F (a - b) = 1)
    (by constructor; intro a b h; exact ⟨h.1.symm, h.2.2, h.2.1⟩)
    (by constructor; intro a h; exact h.1 rfl)

noncomputable instance paleyDecidableRel (F : Type*) [Field F] [Fintype F] [DecidableEq F] :
    DecidableRel (paleyGraph F).Adj := Classical.decRel _

private theorem paley_common_neighbors (F : Type*) [Field F] [Fintype F] [DecidableEq F]
    (hq : Fintype.card F % 4 = 1) (a b : F) (hab : (paleyGraph F).Adj a b) :
    (Finset.univ.filter (fun x : F => (paleyGraph F).Adj a x ∧ (paleyGraph F).Adj b x)).card =
      (Fintype.card F - 5) / 4 := by
  trace_state
  exact?

theorem paley_c3 (F : Type*) [Field F] [Fintype F] [DecidableEq F]
    (hq : Fintype.card F % 4 = 1) :
    48 * ((paleyGraph F).cliqueFinset 3).card =
      Fintype.card F * (Fintype.card F - 1) * (Fintype.card F - 5) := by
  trace_state
  exact?