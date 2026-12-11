---
id: research.tarefas.T-330.outbox.resultado
tipo_documento: evidencia.resultado_processado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-12-10
atualizado_em: 2026-12-10
---

# T-330 — a identidade exata de Parseval de C-109 (variância de módulo fixo) verificada em Lean 4 sobre Mathlib

Executor: `sub-arq-j` (papel `agente-cientifico`). Tarefa de **plataforma** e **instrumento**: o resultado é **conhecido** (variância de
Hooley; o próprio dossiê C-109 declara `originalidade: conhecida`), nenhuma originalidade é reivindicada e nenhum claim é promovido.
Estado de execução: **passou** o critério pré-registrado (nenhum dos seis braços do critério de morte disparou, §6). `passou` é estado
de execução, não mérito: o `revisor-critico` julga, e o que ele confere à mão é a fidelidade do enunciado (§4).

Escrevi só na `outbox/`. Tudo que compila rodou numa cópia descartável: `lean/` sem `.lake` copiado para
`C:\Users\guilh\AppData\Local\Temp\claude\s\093737719957\scratchpad\t330-root\lean`, com o Mathlib já compilado ligado por
`PRIMOS_LEAN_PACKAGES=C:/Users/guilh/lean/primos-lean-piloto/.lake/packages node lean/scripts/lean.js preparar` (nove revisões conferidas,
`mathlib` em `85e3a25e006c`). A árvore real (`lean/`, `lean/registro.json`, `lean/verificacao.json`, o dossiê C-109) não foi alterada por
esta tarefa.

## 1. O que a entrega contém

| arquivo da outbox | destino (instala o integrador) | o que é |
|---|---|---|
| `codigo/C109.lean` | `lean/Primos/Claims/C109.lean` (módulo `Primos.Claims.C109`) | a prova; cabeçalho de proveniência no formato de `lean/modelos/Claim.lean.txt`; `cmp` contra a cópia verificada: idêntico |
| `codigo/registro-patch.json` | três entradas a acrescentar a `teoremas` de `lean/registro.json` | todas com `claim: "C-109"` |
| `codigo/dossie-patch.md` | `research/evidencias/brain/C-109/evidencia.md` | bloco `verificacao_formal` do front matter, seção de corpo com o escopo, motivo sugerido para o `.log.md` |
| `tabelas/dossie-patch.diff.txt` | só rastreio | `git diff --no-index` do dossiê real contra o dossiê com o patch aplicado (o cabeçalho do diff cita o caminho do scratchpad) |
| `tabelas/lean-verificar-copia.txt`, `tabelas/verificacao-regenerado.json` | `lean/verificacao.json` é regenerado por `npm run lean:verificar` | saída bruta de `node lean/scripts/lean.js verificar` na cópia e o `verificacao.json` que ela gravou |
| `tabelas/lean-controle-copia.txt` | só rastreio | saída bruta de `node lean/scripts/lean.js controle` na cópia |
| `codigo/ensaio-validar.js`, `tabelas/ensaio-validar.json` | só medição | braço (5): `conferirVerificacaoFormal` e `validateResearch` de `research/ferramentas/validar.js` em raiz temporária |
| `codigo/confere-dossie.js`, `tabelas/confere-dossie.txt` | só medição | ancoragem numérica do **enunciado** contra a tabela do dossiê (ponto flutuante, não é prova) |
| `propostas.md` | — | duas oportunidades (um defeito de `montar-contexto.js`) e uma tarefa proposta |

`sha256` (LF) do `.lean` entregue: `3db2b64b5b37582af2feea79e383a61c323d0235bae97de4e261c5aac16f8ed0` (`sha256sum codigo/C109.lean`; o arquivo
não tem CRLF, então coincide com o `sha256_lean` de `verificacao-regenerado.json`).

## 2. PASSO 0 — decisões sobre o enunciado (o crítico pode reverter cada uma)

Lidos `research/evidencias/brain/C-109/evidencia.md` e `artigos/10_rh_primorial_obstructions/theorem1_proof.md` (§1 notação, §2 lema, §3
Teorema 1 e prova).

1. **Δ e δ_q (i).** `Δ(x) = Chebyshev.psi x - x` (o `ψ` do Mathlib, `∑ n ∈ Ioc 0 ⌊x⌋₊, Λ n`). `δ_q(x)` usa a **forma fechada** do dossiê e da
   tarefa, `∑ p ∈ q.primeFactors, Real.log p * ⌊Real.logb p x⌋₊` (piso natural). A definição da tabela da §1 da prova é a soma dupla
   `∑_{p∣q} ∑_{m≥1, p^m≤x} log p`. A equivalência das duas **é parte da prova em Lean**: `sum_vonMangoldt_not_coprime` iguala `∑_{n≤N, ¬ coprime n q} Λ n`
   a `∑_{p∣q} (Nat.log p N)·log p`, e `floor_logb_eq` iguala `⌊logb p x⌋₊` a `Nat.log p ⌊x⌋₊`; `psiChar_one` fecha o Lema (ii), `ψ(x,χ₀) = ψ(x) − δ_q(x)`.
   Numericamente as duas formas coincidem nos sete pares medidos (`tabelas/confere-dossie.txt`, colunas `delta_fechada` e `delta_literal`).
2. **q e x (ii).** A prova diz "para todo q ≥ 3 e todo x ≥ 2" e usa `x` real (`ψ(x)` é soma até `⌊x⌋`). Entreguei **duas versões**:
   `parseval_variancia_dossie` com exatamente `3 ≤ q` e `2 ≤ x`, e `parseval_variancia`, mais geral, com `[NeZero q]` e `0 ≤ x`. A hipótese
   `0 ≤ x` do geral é usada em `floor_logb_eq`; **por leitura**, a identidade com este `δ_q` não vale para `x < 0` (o piso natural de `logb p x`
   deixa de ser `Nat.log p ⌊x⌋₊`); não medi um contraexemplo.
3. **Caracteres (iii).** `DirichletCharacter ℂ q` do Mathlib; `χ₀ = 1` (o caráter trivial), e a soma "χ ≠ χ₀" é `Finset.univ.erase 1`, com a instância
   `DirichletCharacter.fintype` do Mathlib.
4. **Progressões e V_q (iv).** `ψ(x;q,a)` soma `Λ n` sobre `n ∈ Ioc 0 ⌊x⌋₊` com `(n : ZMod q) = a`; `V_q` soma sobre `a : (ZMod q)ˣ` (as unidades), com `‖·‖²`
   sobre `ℝ`. Não há definição `V_q` no tipo do teorema registrado: a soma está escrita inline.
5. **Λ (v).** `ArithmeticFunction.vonMangoldt` do Mathlib, nunca definição própria. `φ(q)` é `q.totient`.
6. **Definições próprias** (todas com docstring, o crítico as audita): `psiProg`, `psiChar`, `erroGlobal`, `deltaMod`. Elas aparecem só no teorema auxiliar
   `parseval_variancia`; o teorema que o dossiê aponta, `parseval_variancia_dossie`, foi escrito **sem nenhuma delas** no tipo, para o `#check` nomear os
   objetos do Mathlib (braço 1). Ele é provado por `parseval_variancia q x _`: o kernel aceita porque as quatro definições se desdobram por definição.

## 3. O enunciado como o Lean o imprime

`#check @Primos.Claims.C109.parseval_variancia_dossie`, gravado em `tabelas/verificacao-regenerado.json` (`enunciado_como_o_lean_o_imprime`):

```
Primos.Claims.C109.parseval_variancia_dossie : ∀ (q : ℕ) [inst : NeZero q],
  3 ≤ q →
    ∀ (x : ℝ),
      2 ≤ x →
        ∑ a, ‖∑ n ∈ Finset.Ioc 0 ⌊x⌋₊ with ↑n = ↑a, ArithmeticFunction.vonMangoldt n - x / ↑q.totient‖ ^ 2 =
          (Chebyshev.psi x - x - ∑ p ∈ q.primeFactors, Real.log ↑p * ↑⌊Real.logb (↑p) x⌋₊) ^ 2 / ↑q.totient +
            1 / ↑q.totient *
              ∑ χ ∈ Finset.univ.erase 1, ‖∑ n ∈ Finset.Ioc 0 ⌊x⌋₊, χ ↑n * ↑(ArithmeticFunction.vonMangoldt n)‖ ^ 2
```

Aqui `a` percorre `(ZMod q)ˣ` (o `↑a` é a coerção para `ZMod q`), `χ` percorre `DirichletCharacter ℂ q` (o tipo é inferido do `erase 1`, e o
`#check` o omite), e `1` é o caráter principal. Os outros dois teoremas registrados:

```
Primos.Claims.C109.parseval_variancia : ∀ (q : ℕ) [inst : NeZero q] (x : ℝ),
  0 ≤ x →
    ∑ a, ‖Primos.Claims.C109.psiProg q (↑a) x - x / ↑q.totient‖ ^ 2 =
      (Primos.Claims.C109.erroGlobal x - Primos.Claims.C109.deltaMod q x) ^ 2 / ↑q.totient +
        1 / ↑q.totient * ∑ χ ∈ Finset.univ.erase 1, ‖Primos.Claims.C109.psiChar χ x‖ ^ 2

Primos.Claims.C109.deltaMod_le_card_mul_log : ∀ (q : ℕ) {x : ℝ},
  1 ≤ x → Primos.Claims.C109.deltaMod q x ≤ ↑q.primeFactors.card * Real.log x
```

O terceiro formaliza a observação "δ_q(x) = O_q(log x)" do enunciado do Teorema 1 (§3 da prova), com a constante explícita `ω(q)`; é lema de apoio,
não é a identidade.

Axiomas dos três (`#print axioms`, via `lean:verificar`): `propext`, `Classical.choice`, `Quot.sound`.

## 4. Tabela dossiê-vs-Lean

| no dossiê / na prova | no Lean | premissa acrescentada, domínio mudado ou o que ficou de fora |
|---|---|---|
| módulo fixo `q ≥ 3` | `q : ℕ`, `[NeZero q]`, `hq : 3 ≤ q` (versão do dossiê) | `[NeZero q]` é consequência de `3 ≤ q` e é o que o Mathlib exige para `Fintype (ZMod q)ˣ`; a versão geral dispensa `q ≥ 3` (premissa a menos) |
| `x ≥ 2` real | `x : ℝ`, `hx : 2 ≤ x` (dossiê) ou `0 ≤ x` (geral) | nenhuma premissa a mais na versão do dossiê; a geral troca `2 ≤ x` por `0 ≤ x` |
| `Λ`, von Mangoldt | `ArithmeticFunction.vonMangoldt` | nenhuma |
| `ψ(x) = ∑_{n≤x} Λ(n)` | `Chebyshev.psi x` (soma sobre `Ioc 0 ⌊x⌋₊`) | nenhuma |
| `ψ(x;q,a) = ∑_{n≤x, n≡a (q)} Λ(n)` | soma sobre `n ∈ Ioc 0 ⌊x⌋₊` com `(n : ZMod q) = a` | `n ≤ x` virou `n ≤ ⌊x⌋₊` (equivalente para `x ≥ 0`); `n` começa em 1 (`Λ 0 = 0`, então o dossiê, que não diz onde `n` começa, não muda) |
| `∑*_a`, `a ∈ (ℤ/qℤ)*` | `∑ a : (ZMod q)ˣ` | nenhuma |
| `‖·‖²` | `‖·‖ ^ 2` sobre `ℝ` (e sobre `ℂ` em `ψ(x,χ)`) | nenhuma |
| `φ(q)` | `q.totient` (cast para `ℝ`) | nenhuma |
| `ψ(x,χ) = ∑ χ(n)Λ(n)` | `∑ n ∈ Ioc 0 ⌊x⌋₊, χ ↑n * ↑(vonMangoldt n)`, `χ : DirichletCharacter ℂ q` | `χ(n) = 0` para `gcd(n,q) > 1` é a convenção do Mathlib (`MulChar.map_nonunit`), a mesma que o dossiê usa ("os `n` com `(n,q)>1` são anulados por todos os χ") |
| `χ₀` principal; `∑_{χ≠χ₀}` | `1 : DirichletCharacter ℂ q`; `Finset.univ.erase 1` | nenhuma |
| `Δ(x) = ψ(x) − x` | `Chebyshev.psi x - x` | nenhuma |
| `δ_q(x) = ∑_{p∣q} (log p)⌊log_p x⌋` | `∑ p ∈ q.primeFactors, Real.log p * ⌊Real.logb p x⌋₊` | piso **natural**; forma fechada, ligada à soma sobre prime powers dentro da prova (§2 item 1) |
| `(Δ − δ_q)²/φ(q)` | `(Chebyshev.psi x - x - δ_q)^2 / ↑q.totient` | nenhuma |
| identidade (⋆), "não há termo de erro" | igualdade em `ℝ`, sem termo de erro | nenhuma |
| "com `δ_q(x) = O_q(log x)`" | `deltaMod_le_card_mul_log`: `δ_q ≤ ω(q) log x` para `x ≥ 1` | só a cota unilateral explícita (`δ_q ≥ 0` não foi enunciada) |
| Cor. 1 (RH), Cor. 2 (RH ∧ GRH), Cor. 3 (unitariedade) | **não formalizados** | ver §5 |
| validação numérica (`exp04_parseval_identity.js`) | não formalizada | `tabelas/confere-dossie.txt` reconfere os números do dossiê em ponto flutuante, fora do Lean |

## 5. Escopo exato: o que foi provado e o que NÃO foi

**Provado por máquina** (`lean:verificar` na cópia, §7): a igualdade (⋆) do Teorema 1 de `theorem1_proof.md`, para todo `q ≥ 3` e `x ≥ 2` reais
(e, no teorema geral, `q ≠ 0` e `x ≥ 0`), sobre `ZMod q`, `(ZMod q)ˣ`, `DirichletCharacter ℂ q`, `ArithmeticFunction.vonMangoldt`, `Chebyshev.psi`, `Nat.totient`;
mais a cota `δ_q ≤ ω(q) log x` para `x ≥ 1`. Rota da prova: ortogonalidade de colunas dos caracteres (`DirichletCharacter.sum_char_inv_mul_char_eq`)
dá Plancherel em `(ℤ/qℤ)ˣ` (`plancherel`); `ψ(x,χ) = ∑_a χ(a)ψ(x;q,a)` por fibras (`psiChar_eq_sum_units`); `∑_a χ(a) = φ(q)·[χ=1]` por
`MulChar.sum_eq_zero_of_ne_one` e `MulChar.sum_one_eq_card_units`; `ψ(x,χ₀) = ψ(x) − δ_q(x)` por uma bijeção entre `{(p,m)}` e as potências de primo `≤ N`
(`sum_vonMangoldt_not_coprime`). Nenhum lema do Mathlib faltou: não houve segunda rodada.

**NÃO provado, e a entrega não afirma nem sugere que foi:**

- a equivalência "`V_q ≪ x log^B x ⇔ RH ∧ GRH(mod q)`" (Corolários 1 e 2): é analítica (critério de von Koch, funções L) e não é formalizável com o Mathlib de hoje;
  nada aqui afirma RH nem GRH;
- a leitura "unitariedade impede reorganização primorial/CRT" (Corolário 3): é interpretação, sem enunciado formal no dossiê;
- a validação numérica do dossiê como parte da prova;
- a originalidade: o resultado é conhecido;
- que o enunciado Lean **seja** o claim: `lean:verificar` prova que existe prova do enunciado Lean (lean/README.md §5). A fidelidade é a tabela do §4, que o crítico lê;
- o campo `verificacao_formal` não autoriza `demonstracao_formal` nem a relação `demonstra` (schema `research/schemas/evidencia.schema.md`).

## 6. Braços do critério de morte

| # | braço | resultado | comando / fonte |
|---|---|---|---|
| 1 | `#check` nomeia `ZMod q`/unidades, `DirichletCharacter`, `vonMangoldt`, soma `n ≤ x` | **não disparou**: o enunciado registrado (§3) traz `∑ a` sobre `(ZMod q)ˣ`, `ArithmeticFunction.vonMangoldt`, `Chebyshev.psi`, `Finset.Ioc 0 ⌊x⌋₊`, `Finset.univ.erase 1`; `DirichletCharacter ℂ q` aparece no tipo do `1`/`χ` por inferência e na linha de código, mas **não** é impresso pelo `#check` | `enunciado_como_o_lean_o_imprime` em `tabelas/verificacao-regenerado.json`; leitura de `codigo/C109.lean` linha 372 em diante |
| 2 | `lean:verificar` com `ok:true`, axiomas padrão, sem `sorry/admit/axiom/native_decide` | **não disparou**: `ok: true`, `build_rc: 0`, 6 teoremas, os três de C-109 com `["propext","Classical.choice","Quot.sound"]` | `node lean/scripts/lean.js verificar` na cópia (`tabelas/lean-verificar-copia.txt`, `real 2m14.402s` com Mathlib quente). `grep -n -E "sorry\|admit\|axiom\|native_decide\|unsafe\|implemented_by\|extern\|opaque" codigo/C109.lean` devolve 1 linha, a 20, do cabeçalho: a palavra "externa" em "fonte externa"; a varredura de `lean.js` (`\b...\b`) não a conta |
| 3 | enunciado acrescenta premissa, restringe domínio ou troca definição sem declarar | **não disparou**: todas as diferenças estão na tabela do §4 (`[NeZero q]`, piso natural, `n` a partir de 1, `0 ≤ x` no geral) | leitura de §4 contra `theorem1_proof.md` §1 e §3 |
| 4 | a entrega afirma ou sugere RH/GRH ou unitariedade formalizadas | **não disparou**: §5 e a seção de corpo de `dossie-patch.md` dizem o contrário | leitura |
| 5 | campo `verificacao_formal` aceito por `validar.js` em cópia; `.lean` alterado depois de `verificacao.json` recusado | **não disparou**: caso A (positiva) aceita; caso B (um comentário acrescentado ao `.lean`) recusado com `o .lean mudou depois da verificacao: sha256 em disco 7e0b4e4a… difere do gravado 3db2b64b…` | `node codigo/ensaio-validar.js --repo . --lean <t330-root/lean> --patch codigo/dossie-patch.md` → exit 0, `todas_conferem: true`, 10 casos (`tabelas/ensaio-validar.json`) |
| 6 | prova usa lema de Mathlib inexistente na versão fixada | **não disparou**: o build fecha (`build_rc: 0`); um `#check` exploratório já mostrou `Nat.floor_logb_natCast` inexistente e `Nat.pos_pow_of_pos`/`Nat.pow_le_iff_le_log` ausentes, trocados por `pow_pos` e `Nat.le_log_iff_pow_le` antes de entregar | `lake env lean Primos/Claims/C109.lean` na cópia (primeira compilação do rascunho com 5 erros de nomes; a final sem erro) |

Os 10 casos do ensaio (braço 5), por `conferirVerificacaoFormal` e por `validateResearch` filtrado nas issues `verificacao_formal` do dossiê, cada um com os
dois caminhos concordando:

| caso | esperado | obtido |
|---|---|---|
| controle: `digestoLean` de `validar.js` == sha256 LF independente == `sha256_lean` gravado | igual | igual |
| A positiva | aceita | aceita |
| B `.lean` alterado depois de `verificacao.json` | recusa | recusa (digesto) |
| C `ok:false` no `verificacao.json` | recusa | recusa |
| D `sorryAx` nos axiomas | recusa | recusa |
| E registro liga o teorema a `C-110` | recusa | recusa (duas mensagens) |
| F teorema ausente do `registro.json` | recusa | recusa |
| G campo aponta `parseval_variancia` (também registrado) | aceita | aceita |
| H campo aponta teorema inexistente | recusa | recusa |
| I dossiê original, sem o campo | sem issue de `verificacao_formal` | sem issue |

A raiz temporária do ensaio não é uma árvore completa: `validateResearch` nela ainda emite duas issues do dossiê que **não** são de `verificacao_formal`
(wikilink `[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]` não resolvido; falta `evidencia.log.md`), porque só o dossiê e `lean/` foram copiados
(`issues_do_dossie_na_raiz_temporaria` em `ensaio-validar.json`). `research/` inteiro é grande demais para copiar [relato: `du -sh research` rodado antes do corte por limite de uso, devolveu 589M; não refeito]. Portanto o ensaio
prova que a **conferência de `verificacao_formal`** aceita o patch e recusa as mutações; **não** prova que `npm run research:preflight` passa na árvore real com o
dossiê patchado, e eu não rodei o preflight (proibido). O integrador roda o preflight depois de instalar.

## 7. Medições

- **Controle negativo** (`node lean/scripts/lean.js controle` na cópia, `tabelas/lean-controle-copia.txt`): `CONTROLE OK: o teorema com sorry foi reprovado (rc=1, sorryAx e varredura de fonte)`;
  o `verificacao.json` da cópia foi restaurado (`cmp` igual ao `tabelas/verificacao-regenerado.json`).
- **Ancoragem numérica do enunciado** (`node codigo/confere-dossie.js`, `tabelas/confere-dossie.txt`): antes de medir, `π(10⁶) = 78498` e `ψ(10⁶)/10⁶ = 0.9996` conferem. Em `x = 10⁶`,
  `pct_chi0` (relativo, em %, `100·termo_χ₀/V_q`) dá 6.983 (`q=30`), 0.325 (`q=210`), 0.016 (`q=2310`), os mesmos três valores da tabela de `theorem1_proof.md` §3; `V_q` (absoluto)
  3.6673e+5, 1.3925e+6, 3.0626e+6 (dossiê: 3.667e5, 1.393e6, 3.063e6); `erro_rel` (relativo) entre `V_q` e `termo_χ₀ + termo_chars` ≤ 2.50e-13 nos sete pares medidos, com os
  caracteres construídos de verdade (não pela identidade `Σ|ψ(x,χ)|² = φ Σ ψ(x;q,a)²`). O que o ancoramento exercita: a **leitura** do enunciado (δ_q fechada, soma sem `χ₀`); não a prova.
  Limite: `x ≥ 2` e três módulos primoriais e quatro outros pares; não exercita `q` grande nem `x` fora de `2`, `12345.678` e `10^6`.
- **Tempo** (informativo, não é condição de aprovação): `real 2m14.402s` para `verificar` e `real 1m18.221s` para `controle`, build quente. A primeira leitura do Mathlib numa
  sessão fria levou `9m20` só para um `lake env lean` de 15 linhas (`time` da primeira corrida), I/O de disco frio. Não medi `%CPU` nem a razão CPU/parede, então esses tempos são de uma sessão só
  (papel §5, OP-440).

## 8. Para o integrador (instalação, nada disto foi feito por esta entrega)

1. Copiar `codigo/C109.lean` para `lean/Primos/Claims/C109.lean` (byte a byte, `sha256` acima).
2. Acrescentar as três entradas de `codigo/registro-patch.json` a `lean/registro.json`.
3. `npm run lean:verificar` e `npm run lean:controle` na árvore real (o `arquivo_lean` sai `lean/Primos/Claims/C109.lean`, e o `sha256_lean` tem de ser o do passo 1).
4. Só então aplicar `codigo/dossie-patch.md` ao dossiê C-109 (campo `verificacao_formal` + seção de corpo + entrada no `evidencia.log.md`). Antes do passo 3 o campo seria recusado pela conferência (`ausente de lean/registro.json`).
5. Rodar o preflight. O dossiê continua `originalidade: conhecida`, `modo_sustentacao` inalterado.

## 9. A estrutura abstrata se aplica a outra frente?

**Sim.** Estrutura: identidade de Plancherel num grupo abeliano finito somada sobre classes, provada por ortogonalidade de colunas + fibras + eliminação de termos
sobre não-unidades; a mesma forma serve para qualquer claim de "variância por caráter" (Hooley, Barban–Davenport–Halberstam em módulo fixo) e para os claims de Paley
sobre `GF(q)` do lab sato-tate (somas de caracteres quadráticos). Frentes candidatas: C-100, C-101, C-105 (Zagier, só se o enunciado for identidade finita). Custo de testar: uma tarefa de
formalização por claim, ordem de horas de máquina com o Mathlib quente. Risco de falsa analogia: claims de classe B (medição) ou com limite assintótico não herdam nada disto; só a identidade finita herda.
