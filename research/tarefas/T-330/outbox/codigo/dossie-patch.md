---
id: research.tarefas.T-330.outbox.dossie-patch
tipo_documento: evidencia.resultado_processado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-12-10
atualizado_em: 2026-12-10
---

# Patch do dossie C-109 (T-330)

Texto a instalar em `research/evidencias/brain/C-109/evidencia.md` pelo integrador, DEPOIS do parecer e DEPOIS de
`lean/Primos/Claims/C109.lean`, `lean/registro.json` (ver `registro-patch.json`) e `lean/verificacao.json`
(regenerado por `npm run lean:verificar`) estarem instalados. Esta entrega nao edita o dossie. O formato do campo e o do
schema `research/schemas/evidencia.schema.md` (campo opcional `verificacao_formal`, so as chaves `teorema` e `modulo`).

### 1. Bloco do front matter (acrescentar antes do `---` que fecha o cabecalho; `atualizado_em` muda para a data da instalacao)

```yaml
verificacao_formal:
  teorema: Primos.Claims.C109.parseval_variancia_dossie
  modulo: Primos.Claims.C109
```

### 2. Secao do corpo (acrescentar depois de `## Limitações`)

```markdown
## Verificação formal (Lean) — escopo exato

- **Provado por máquina** (`lean/Primos/Claims/C109.lean`, módulo `Primos.Claims.C109`, teorema
  `Primos.Claims.C109.parseval_variancia_dossie`; `lean/verificacao.json`): a identidade exata (⋆) do Teorema 1 de
  `artigos/10_rh_primorial_obstructions/theorem1_proof.md`, para todo $q\ge3$ e todo real $x\ge2$,
  $V_q(x)=\frac{(\Delta(x)-\delta_q(x))^2}{\varphi(q)}+\frac1{\varphi(q)}\sum_{\chi\ne\chi_0}|\psi(x,\chi)|^2$, escrita só com
  objetos do Mathlib: `(ZMod q)ˣ`, `DirichletCharacter ℂ q` (principal `1`), `ArithmeticFunction.vonMangoldt`,
  `Chebyshev.psi`, `Nat.totient`; $\Delta=\psi(x)-x$ e $\delta_q(x)=\sum_{p\mid q}(\log p)\lfloor\log_p x\rfloor_{\mathbb N}$.
  O teorema `parseval_variancia` do mesmo módulo vale para todo $q\ne0$ e todo $x\ge0$. Axiomas: só `propext`,
  `Classical.choice`, `Quot.sound`.
- **Não formalizado**: os Corolários 1 a 3 (inclusive "$V_q\ll x\log^Bx\iff$ RH $\wedge$ GRH(mod $q$)", que depende de
  análise não disponível no Mathlib de hoje, e a leitura de unitariedade primorial/CRT); a validação numérica
  (`exp04_parseval_identity.js`); a originalidade (o resultado é **conhecido**, variância de Hooley). O campo
  `verificacao_formal` **não** autoriza `demonstracao_formal` nem a relação `demonstra` (schema), e nada aqui afirma RH nem GRH.
- **Limite da conferência**: `validar.js` confere só que `lean/verificacao.json` é coerente com o `.lean` em disco (registro,
  `ok`, axiomas, `sha256_lean`). Que o enunciado Lean seja o enunciado do dossiê é leitura do crítico, contra a tabela
  dossiê-vs-Lean de `research/tarefas/T-330/outbox/resultado.md`.
```

### 3. Motivo sugerido para a entrada em `research/evidencias/brain/C-109/evidencia.log.md`

`T-330: acrescenta verificacao_formal apontando a identidade exata de Parseval (Teorema 1) provada em Lean 4 sobre Mathlib, sem
sorry, axiomas padrao; e a primeira prova de claim C-NNN verificada por maquina. Escopo declarado na secao nova: so a identidade; Cor. 1 a 3 e
originalidade (resultado conhecido) ficam fora.`
