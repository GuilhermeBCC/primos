---
id: EVD-A-BRAIN-C-109
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-12-10
alvo: "[[research/evidencias/brain/C-109/evidencia.md#^A-BRAIN-C-109]]"
tipo_enunciado: teorema
estado_epistemico: confirmado_no_escopo
rigor: R4
originalidade: conhecida
modo_sustentacao:
  - demonstracao_formal
  - evidencia_computacional
legado_id: C-109
legado_status: CONFIRMED
legado_claim_sha256: cac90cea338f2760b3933edbfb96ebb9095dc16252778474103c34dc3f417df3
legado_evidencia_sha256: 62b3bd979bd2c03ddf9ad2eb20ec30c0cb951fbef6a917b9e1b1861c9ecce3b8
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
verificacao_formal:
  teorema: Primos.Claims.C109.parseval_variancia_dossie
  modulo: Primos.Claims.C109
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Prepared dossier — C-109

*(English translation of `research/evidencias/brain/C-109/evidencia.md`. The Portuguese original is the dossier of record and the one the validator reads; front-matter values, ids, theorem names, commands and digests are unchanged.)*

> [!afirmacao] A-BRAIN-C-109 — teorema
> **Theorem — Parseval No-Go (R4; ⚠️ KNOWN result — see evidence).** For fixed $q$ and $V_q(x)=\sum^*_a\|\psi(x;q,a)-x/\varphi(q)\|^2$ the **exact** identity holds $V_q=\frac{(\Delta-\delta_q)^2}{\varphi(q)}+\frac{1}{\varphi(q)}\sum_{\chi\ne\chi_0}\|\psi(x,\chi)\|^2$. Hence $V_q\ll x\log^Bx \iff$ **RH ∧ GRH(mod q)** — strictly stronger than RH. Since the residues↔characters basis is **unitary**, no primorial/CRT reorganization reduces $V_q$: $\sigma_{\text{eff}}(\text{PRIM})=\sigma_{\text{eff}}(\text{GEN})$ is **forced**, not a coincidence
> Evidence: [[research/evidencias/brain/C-109/evidencia.md]]
^A-BRAIN-C-109

## Legacy state

- Status: CONFIRMED
- Scope: F-04
- Date: 20/jul

## Evidence recorded in the legacy

Complete proof: `artigos/10_rh_primorial_obstructions/theorem1_proof.md` (Plancherel in $(\mathbb Z/q\mathbb Z)^*$; Cor. 1 von Koch, Cor. 2 equivalence, Cor. 3 unitarity). Validation `exp04_parseval_identity.js`: relative error <1e-9 at $q=30/210/2310$; the fraction of $V_q$ in the $\chi_0$ term (the only one that sees RH) **collapses** 6.98%→0.325%→**0.016%** — it is GRH in disguise. ⚠️ **DOWNGRADED the same day by a literature sweep** (`artigos/10_.../literatura_17.md`): the object is the **Hooley variance**, and both the identity and the consequence are **published** — Fiorilli–Martin, *Disproving Hooley's Conjecture* (arXiv 2008.05837) state the same identity as *"Parseval's identity"* (p. 2) and prove "upper bound ⟹ GRH" as a **routine step of §2**, observing that it works well for a fixed modulus. Hence **C-109 is NOT an original contribution**: it holds as an **independent verification/reconstruction** (complete proof + numerical validation) and as an internal diagnosis that closes the primorial route. It is further known that F–M Thm 1.2 gives, unconditionally, $G(x;q)=\Omega(x(\log_3x)^2)$ for every fixed $q$

## Limitations

Equivalent in phase `preparada`: it is not authoritative and does not alter the legacy claim. Classification and equivalence require review by the revisor-integrador.

## Formal verification (Lean) — exact scope (2026-12-10, T-330)

> Dated note of the `revisor-integrador` (task `T-330`, opinion `RC-T-330`). It is not the author's text and does not change the statement, rigor, classification nor originality of this dossier (a **known** result: Hooley variance, as the dossier already declares).

- **What the field `verificacao_formal` covers.** Only the **first sentence** of the statement A-BRAIN-C-109: the exact Parseval identity, for every $q\ge3$ and every real $x\ge2$, with $\psi(x;q,a)=\sum\Lambda(n)$ over $1\le n\le\lfloor x\rfloor$ and $(n:\mathbb Z/q\mathbb Z)=a$, with $a$ in the units of `ZMod q`; $\chi$ ranging over `DirichletCharacter ℂ q` with $\chi\ne1$; $\Delta=\psi(x)-x$ and $\delta_q=\sum_{p\mid q}(\log p)\lfloor\log_p x\rfloor$ (natural floor; the equivalence of this closed form with the sum over prime powers is proved in Lean, not only measured). The theorem pointed to is `Primos.Claims.C109.parseval_variancia_dossie` (module `Primos.Claims.C109`, file `lean/Primos/Claims/C109.lean`), written only with Mathlib objects: `(ZMod q)ˣ`, `DirichletCharacter ℂ q`, `ArithmeticFunction.vonMangoldt`, `Chebyshev.psi`, `Nat.totient`. Axioms: only `propext`, `Classical.choice`, `Quot.sound` (`npm run lean:verificar`, recorded in `lean/verificacao.json`).
- **What the field does NOT cover.** (a) the second sentence of the statement, "$V_q\ll x\log^Bx\iff$ RH $\wedge$ GRH(mod $q$)" (Corollaries 1 and 2 of `theorem1_proof.md`): it is analysis (von Koch criterion, $L$-functions), outside the reach of the Mathlib used, and nothing here asserts RH nor GRH; (b) the third sentence, the unitarity that would prevent primorial/CRT reorganization (Corollary 3): it is reading, with no formal statement; (c) the numerical validation (`exp04_parseval_identity.js`); (d) originality.
- **Registered theorems of the claim.** `lean/registro.json` links to claim C-109 three theorems: the identity with the dossier's hypotheses (the target of the field), `parseval_variancia` (the same identity for every $q\ne0$ and every $x\ge0$) and `deltaMod_le_card_mul_log` (the bound $\delta_q\le\omega(q)\log x$ for $x\ge1$, a supporting lemma). The identity with this $\delta_q$ fails for some $x<0$ (a JavaScript probe by the critic in `RC-T-330`, finding 3, which is not Lean); that is why the general theorem requires $0\le x$.
- **Limit of the machine check.** `validar.js` checks that `lean/verificacao.json` is coherent with the `.lean` on disk (registry, `ok`, axioms, `sha256_lean`). It does **not** distinguish which of the three registered theorems is the target: that the field points to the identity, and that this is the dossier's statement in the identity part, is the critic's reading (`RC-T-330`, finding 2), against the dossier-vs-Lean table of `research/tarefas/T-330/outbox/resultado.md` §4. The recorded `enunciado_como_o_lean_o_imprime` does not print the type of $\chi$ nor the precedence of the sum of $\psi(x;q,a)-x/\varphi(q)$; the fidelity reading asks for the source (with explicit parentheses) or `pp.explicit` (`RC-T-330`, finding 1).
- **`modo_sustentacao` does not change.** The dossier still lists `demonstracao_formal` without the relation `demonstra` to a complete `formal.prova` (finding 5 of `RC-T-330`; the line is in this dossier's header). `verificacao_formal` does not regularize that line and does not authorize `demonstracao_formal` nor `demonstra` (`research/schemas/evidencia.schema.md`).
- **External sources.** Fiorilli–Martin (arXiv 2008.05837) and the Hooley variance are cited here as the dossier cites them; this note did not read them (`[relato: texto do dossiê]`).

## Provenance and reproduction

Source: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 of the file: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.
