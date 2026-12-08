import Mathlib

/-- Teorema trivial do piloto T-180: so verifica que o ambiente Lean 4 + Mathlib
    compila e checa uma prova sem `sorry`. NAO e matematica de OP-697 (c3/Paley):
    o contrato da T-180 e apenas o ambiente. -/
theorem piloto : (2 : ℕ) + 2 = 4 := by norm_num

-- Ground truth (T-180): o conjunto de axiomas de `piloto` nao pode conter `sorryAx`.
-- A saida deste comando aparece no log de `lake build` e prova zero `sorry`.
#print axioms piloto
