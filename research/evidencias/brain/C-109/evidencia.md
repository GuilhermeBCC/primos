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

# Dossiê preparado — C-109

> [!afirmacao] A-BRAIN-C-109 — teorema
> **Teorema — No-Go de Parseval (R4; ⚠️ resultado CONHECIDO — ver evidência).** Para $q$ fixo e $V_q(x)=\sum^*_a\|\psi(x;q,a)-x/\varphi(q)\|^2$ vale a identidade **exata** $V_q=\frac{(\Delta-\delta_q)^2}{\varphi(q)}+\frac{1}{\varphi(q)}\sum_{\chi\ne\chi_0}\|\psi(x,\chi)\|^2$. Logo $V_q\ll x\log^Bx \iff$ **RH ∧ GRH(mod q)** — estritamente mais forte que RH. Como a base resíduos↔caracteres é **unitária**, nenhuma reorganização primorial/CRT reduz $V_q$: $\sigma_{\text{eff}}(\text{PRIM})=\sigma_{\text{eff}}(\text{GEN})$ é **forçado**, não coincidência
> Evidência: [[research/evidencias/brain/C-109/evidencia.md]]
^A-BRAIN-C-109

## Estado legado

- Status: CONFIRMED
- Escopo: F-04
- Data: 20/jul

## Evidência registrada no legado

Prova completa: `artigos/10_rh_primorial_obstructions/theorem1_proof.md` (Plancherel em $(\mathbb Z/q\mathbb Z)^*$; Cor. 1 von Koch, Cor. 2 equivalência, Cor. 3 unitariedade). Validação `exp04_parseval_identity.js`: erro relativo <1e-9 em $q=30/210/2310$; a fração de $V_q$ no termo $\chi_0$ (único que vê RH) **colapsa** 6.98%→0.325%→**0.016%** — é GRH disfarçada. ⚠️ **REBAIXADO no mesmo dia por varredura de literatura** (`artigos/10_.../literatura_17.md`): o objeto é a **variância de Hooley**, e tanto a identidade quanto a consequência são **publicadas** — Fiorilli–Martin, *Disproving Hooley's Conjecture* (arXiv 2008.05837) enunciam a mesma identidade como *"Parseval's identity"* (p. 2) e provam "upper bound ⟹ GRH" como **passo de rotina do §2**, observando que funciona bem para módulo fixo. Logo **C-109 NÃO é contribuição original**: vale como **verificação/reconstrução independente** (prova completa + validação numérica) e como diagnóstico interno que fecha a rota primorial. Sabe-se ainda mais: F–M Thm 1.2 dá, incondicionalmente, $G(x;q)=\Omega(x(\log_3x)^2)$ para todo $q$ fixo

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Verificação formal (Lean) — escopo exato (2026-12-10, T-330)

> Nota datada do `revisor-integrador` (tarefa `T-330`, parecer `RC-T-330`). Não é texto do autor e não muda o enunciado, o rigor, a classificação nem a originalidade deste dossiê (resultado **conhecido**: variância de Hooley, como o dossiê já declara).

- **O que o campo `verificacao_formal` cobre.** Somente a **primeira frase** da afirmação A-BRAIN-C-109: a identidade exata de Parseval, para todo $q\ge3$ e todo real $x\ge2$, com $\psi(x;q,a)=\sum\Lambda(n)$ sobre $1\le n\le\lfloor x\rfloor$ e $(n:\mathbb Z/q\mathbb Z)=a$, com $a$ nas unidades de `ZMod q`; $\chi$ percorrendo `DirichletCharacter ℂ q` com $\chi\ne1$; $\Delta=\psi(x)-x$ e $\delta_q=\sum_{p\mid q}(\log p)\lfloor\log_p x\rfloor$ (piso natural; a equivalência desta forma fechada com a soma sobre potências de primo está provada no Lean, não só medida). O teorema apontado é `Primos.Claims.C109.parseval_variancia_dossie` (módulo `Primos.Claims.C109`, arquivo `lean/Primos/Claims/C109.lean`), escrito só com objetos do Mathlib: `(ZMod q)ˣ`, `DirichletCharacter ℂ q`, `ArithmeticFunction.vonMangoldt`, `Chebyshev.psi`, `Nat.totient`. Axiomas: só `propext`, `Classical.choice`, `Quot.sound` (`npm run lean:verificar`, gravado em `lean/verificacao.json`).
- **O que o campo NÃO cobre.** (a) a segunda frase da afirmação, "$V_q\ll x\log^Bx\iff$ RH $\wedge$ GRH(mod $q$)" (Corolários 1 e 2 de `theorem1_proof.md`): é análise (critério de von Koch, funções $L$), fora do alcance do Mathlib usado, e nada aqui afirma RH nem GRH; (b) a terceira frase, a unitariedade que impediria reorganização primorial/CRT (Corolário 3): é leitura, sem enunciado formal; (c) a validação numérica (`exp04_parseval_identity.js`); (d) a originalidade.
- **Teoremas registrados do claim.** `lean/registro.json` liga ao claim C-109 três teoremas: a identidade com as hipóteses do dossiê (o alvo do campo), `parseval_variancia` (a mesma identidade para todo $q\ne0$ e todo $x\ge0$) e `deltaMod_le_card_mul_log` (a cota $\delta_q\le\omega(q)\log x$ para $x\ge1$, lema de apoio). A identidade com este $\delta_q$ falha para algum $x<0$ (sondagem em JavaScript do crítico em `RC-T-330`, achado 3, que não é Lean); por isso o teorema geral exige $0\le x$.
- **Limite da conferência de máquina.** `validar.js` confere que `lean/verificacao.json` é coerente com o `.lean` em disco (registro, `ok`, axiomas, `sha256_lean`). Ele **não** distingue qual dos três teoremas registrados é o alvo: que o campo aponte a identidade, e que esta seja o enunciado do dossiê na parte identidade, é leitura do crítico (`RC-T-330`, achado 2), contra a tabela dossiê-vs-Lean de `research/tarefas/T-330/outbox/resultado.md` §4. O `enunciado_como_o_lean_o_imprime` gravado não imprime o tipo de $\chi$ nem a precedência da soma de $\psi(x;q,a)-x/\varphi(q)$; a leitura de fidelidade pede o fonte (com parênteses explícitos) ou `pp.explicit` (`RC-T-330`, achado 1).
- **`modo_sustentacao` não muda.** O dossiê continua listando `demonstracao_formal` sem a relação `demonstra` para uma `formal.prova` completa (achado 5 de `RC-T-330`; a linha está no cabeçalho deste dossiê). `verificacao_formal` não regulariza essa linha e não autoriza `demonstracao_formal` nem `demonstra` (`research/schemas/evidencia.schema.md`).
- **Fontes externas.** Fiorilli–Martin (arXiv 2008.05837) e a variância de Hooley são citadas aqui como o dossiê as cita; esta nota não as leu (`[relato: texto do dossiê]`).

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.
