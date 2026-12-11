---
id: lean.readme
tipo_documento: sintese.nota_tecnica
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-12-08
atualizado_em: 2026-12-10
---

# `lean/` — verificação formal dos claims, em Lean 4 sobre Mathlib

Projeto Lake que reúne as provas verificadas por máquina do projeto. Existe para tornar **regenerável** a
modalidade *"prova formal completa"* da condição 1 da barra de evidência (`AGENTS.md` §2.5): um claim com
`.lean` em `lean/Primos/`, entrada em `registro.json` e `npm run lean:verificar` verde tem um artefato que qualquer
ator repete do zero.

Este diretório é **superfície nova e não é norma**. Ele não torna Lean obrigatório, não promove claim e não
altera a barra: a ligação ao rito (campo `verificacao_formal` no dossiê, conferência em `validar.js`) existe desde
`T-326` (`OP-1074`), e o que ela cobre e não cobre está na seção 6.

## 1. Estado de hoje

| o quê | valor | comando que produziu |
|---|---|---|
| toolchain | `leanprover/lean4:v4.34.0-rc2` | `cat lean/lean-toolchain` |
| Mathlib | `v4.34.0-rc2`, revisão exata em `lake-manifest.json` | `grep -A3 mathlib lean/lake-manifest.json` |
| teoremas registrados | 6, zero `sorry`, axiomas só `propext`, `Classical.choice`, `Quot.sound` | `npm run lean:verificar` → `lean/verificacao.json` |
| claims `C-NNN` com prova em Lean | **1** (`C-109`, só a identidade de Parseval; escopo abaixo) | `npm run lean:inventario` → `lean/INVENTARIO.md` |
| claims no inventário | 78, por classe de formalização A 35, B 28, C 5, D 7, X 3 | idem |

Os seis teoremas vêm de entregas, e os `.lean` foram copiados **byte a byte** (`sha256sum` confere):

| módulo | teorema | origem | o que é |
|---|---|---|---|
| `Primos.Piloto` | `piloto` | `research/tarefas/T-180/outbox/piloto.lean` | `2 + 2 = 4`: prova só que o ambiente compila e confere axiomas (`OP-696`) |
| `Primos.Paley.C3` | `PrimosPaley.paley_c3`, `paley_c3_div` | `research/tarefas/T-198/outbox/codigo/paley-c3.lean` | `48·#(3-cliques) = q(q−1)(q−5)` no grafo de Paley sobre corpo finito com `|F| ≡ 1 (mod 4)`; fórmula **conhecida** (Dawsey–McCarthy 2020, Cor. 2.10), o objeto da entrega é a verificação (`OP-697`) |
| `Primos.Claims.C109` | `Primos.Claims.C109.parseval_variancia_dossie`, `parseval_variancia`, `deltaMod_le_card_mul_log` | `research/tarefas/T-330/outbox/codigo/C109.lean` | o primeiro claim `C-NNN` com prova em Lean: a **identidade exata de Parseval** de `C-109` (variância de módulo fixo), para todo `q ≥ 3` e todo real `x ≥ 2`, sobre `(ZMod q)ˣ`, `DirichletCharacter ℂ q`, `ArithmeticFunction.vonMangoldt` e `Chebyshev.psi`; resultado **conhecido** (variância de Hooley), instrumento e não avanço (`T-330`) |

`paley_c3` **não é** um claim `C-NNN`: é prova de resultado conhecido. O dossiê `C-109` é o primeiro ligado a um teorema (seção 6): o campo
`verificacao_formal` aponta `parseval_variancia_dossie`, e `registro.json` liga os três teoremas do módulo ao claim `C-109`.

**Escopo exato do que `C-109` tem em Lean** (`T-330`, parecer `RC-T-330`; a ressalva também está no dossiê): somente a **primeira frase** da afirmação,
a identidade exata de Parseval. **Não** cobre "`V_q ≪ x log^B x ⇔ RH ∧ GRH(mod q)`" (análise, fora do alcance do Mathlib usado; nada aqui afirma RH nem GRH),
nem a unitariedade primorial/CRT (leitura, sem enunciado formal), nem a validação numérica, nem a originalidade (resultado conhecido). O teorema geral
`parseval_variancia` vale para `q ≠ 0` e `x ≥ 0`; a identidade com este `δ_q` falha para algum `x < 0` (sondagem em JavaScript do crítico, não Lean).
O `#check` gravado em `verificacao.json` não imprime o tipo de `χ` (`DirichletCharacter ℂ q`) nem os parênteses da soma de `ψ(x;q,a) − x/φ(q)`: a
conferência de fidelidade lê o fonte ou usa `set_option pp.explicit true`.

## 2. Preparar o ambiente (uma vez por máquina)

O Mathlib compilado ocupa gigabytes e **não vai para o git** (`/lean/.lake/` está no `.gitignore`; o hook Stop do
autocommit faz `git add -A` a cada turno, e sem essa linha versionaria o build).

```powershell
# máquina que já tem um projeto Lean com Mathlib compilado (caso desta máquina: C:\Users\guilh\lean\primos-lean-piloto)
$env:PRIMOS_LEAN_PACKAGES = "C:/Users/guilh/lean/primos-lean-piloto/.lake/packages"
npm run lean:preparar        # cria uma junction (sem rede) e confere as 9 revisões contra lake-manifest.json

# máquina sem nada: usa a rede, vários GB
npm run lean:preparar -- --baixar
```

Para ensaiar `verificacao_formal` em cópia, o diretório copiado **tem de se chamar `lean`**, dentro de uma raiz própria: `lean.js` grava `arquivo_lean` relativo ao pai do diretório `lean/` e `validar.js` exige `lean/<módulo>.lean` (`OP-1094`).

O `elan` precisa existir (`~/.elan/bin`, ou `LAKE=<caminho do lake>`). Desfazer a junction: `rmdir lean\.lake\packages`,
**nunca** `rm -r`, que apagaria o Mathlib do projeto de destino.

## 3. Os comandos

| comando | o que faz |
|---|---|
| `npm run lean:preparar` | liga ou baixa o Mathlib e confere as revisões dos 9 pacotes |
| `npm run lean:build` | `lake build` |
| `npm run lean:verificar` | build + varredura de fonte + `#check` e `#print axioms` de cada teorema de `registro.json`; grava `verificacao.json`; sai 0 só se tudo passa |
| `npm run lean:controle` | **controle negativo**: cria um módulo com `sorry`, roda `verificar` e exige que reprove |
| `npm run lean:inventario` | regenera `INVENTARIO.md` a partir dos dossiês `research/evidencias/brain/C-*/evidencia.md` |

`verificar` reprova quando: o build falha; o teorema listado não existe; a fonte (sem comentários) contém `sorry`,
`admit`, `native_decide`, `axiom`, `unsafe`, `implemented_by`, `extern` ou `opaque`; ou o `#print axioms` traz algo
fora de `propext`, `Classical.choice`, `Quot.sound`. Rode `lean:controle` quando duvidar do instrumento: sem ele,
"verificação ok" não distingue "não há `sorry`" de "o instrumento não está olhando" (`AGENTS.md` §2.10).

## 4. Como formalizar um claim

1. **Escolha pelo inventário** (`INVENTARIO.md`). A coluna *classe* é triagem por `tipo_enunciado`, **juízo e não
   fato**. Comece pela classe A com rigor R3 ou R4 e enunciado exato; deixe para depois as estimativas e os limites,
   que exigem análise real no Mathlib.
2. **Leia o `## Enunciado-alvo` do dossiê** e decida a classe de verdade. Se o dossiê é condicional (`afirmacao_condicional`),
   a hipótese vira premissa explícita do teorema; ela não some.
3. **Enuncie antes de provar.** Copie `modelos/Claim.lean.txt` para `Primos/Claims/C<NNN>.lean`. O tipo **tem de nomear o
   objeto** (o corpo finito, o grafo, a sequência). Identidade em `ℤ[p]` fecha vazia e não prova o claim: foi o que
   custou um R3 antes (`research/governanca/papeis/revisor-critico.md` §3, `OP-691`). Prefira definições do Mathlib às suas.
4. **Prove, sem `sorry`.** Rascunho com `sorry` fica fora do git.
5. **Registre** em `registro.json` (`teorema`, `modulo`, `claim`, `origem`) e rode `npm run lean:verificar` e `npm run lean:controle`.
6. **Entregue pelo rito**: tarefa com `verificacao.json` e o comando na outbox; o `revisor-critico` tenta refutar. O que ele
   confere à mão é a **fidelidade do enunciado** (seção 5), não a prova.

## 5. O que a verificação prova, e o que ela não prova

- **Prova:** dado o enunciado Lean `E`, existe prova de `E` sobre os axiomas padrão do Lean e do Mathlib, e a fonte
  não usa `sorry`, axioma próprio nem avaliação nativa. Quem confia no compilador do Lean confia nisto.
- **Não prova:** que `E` seja o claim. Se o enunciado trocou o objeto, acrescentou premissa, restringiu o domínio ou
  provou uma versão mais fraca, o Lean aceita igual. Por isso `verificacao.json` guarda `enunciado_como_o_lean_o_imprime`
  (a saída de `#check @teorema`), que o crítico lê contra o dossiê.
- **Não prova** claim de classe B (medição, tempo, benchmark) nem de classe D. Para B só se formaliza o fato finito
  exato, e então o Lean prova o fato, não a medição.
- `#print axioms` conta `Classical.choice`: prova clássica é prova. A lista de permitidos é a do Mathlib; ampliá-la é decisão
  escrita, não ajuste do script.

## 6. A ligação ao rito (feita em T-326, OP-1074) e o que ainda falta

A barra (`AGENTS.md` §2.5, condição 1) admite *prova formal completa*, e desde `T-326` o fluxo **lê** `verificacao.json`: o dossiê
`C-NNN` declara o campo opcional `verificacao_formal: {teorema, modulo}` (`research/schemas/evidencia.schema.md`) e
`research/ferramentas/validar.js` confere, só lendo JSON e o `.lean` em disco (sem `lake`, sem processo filho), que o teorema
está em `registro.json` ligado àquele claim, consta em `verificacao.json` com `ok: true` e sem `sorryAx`, e que o `sha256_lean`
gravado é o do `.lean` que `lake build` compila. O `lean.js verificar` grava `arquivo_lean` e `sha256_lean` por teorema. O campo
**complementa** `demonstracao_formal`; não o substitui. Um dossiê real usa o campo desde `T-330`: `C-109` (a conferência decide algo na árvore real, além das
fixtures de `research/testes/verificacao-formal.test.js`). A conferência **não distingue qual dos teoremas registrados do claim é o alvo**: que o campo
aponte a identidade, e não o lema `deltaMod_le_card_mul_log`, é leitura do crítico (`RC-T-330`, achado 2).

**Limite declarado** (`research/tarefas/T-326/outbox/resultado.md` §6): a conferência prova que o artefato gravado é coerente com o
`.lean` em disco, e só isso. Um `verificacao.json` forjado à mão com `ok: true` e digesto recalculado passa; o que o refaz é
`npm run lean:verificar`. Não prova que o `.lean` compila hoje, nem que o enunciado Lean é o claim (seção 5). O digesto cobre só o
`.lean` do módulo do teorema, não módulos `Primos.*` que ele importe (hoje só há `import Mathlib`): registrado como `OP-1081`.
`lean:verificar` fora de cache leva dezenas de minutos (T-326 mediu 35 min numa cópia fria); o "~30 s" vale com o build quente.

## 7. Layout

```text
lean/
  README.md              este arquivo
  INVENTARIO.md          GERADO: 78 claims, triagem por classe
  registro.json          teoremas declarados (entrada para verificar)
  verificacao.json       GERADO: resultado da última verificação (versionado: é o artefato)
  lakefile.toml          pacote primos-lean, lib Primos (globs Primos.+)
  lean-toolchain         leanprover/lean4:v4.34.0-rc2
  lake-manifest.json     fixa a revisão de cada pacote (é o que faz "repetir do zero" repetir a mesma coisa)
  Primos.lean            agrega os módulos
  Primos/                os módulos .lean (Piloto, Paley/C3, Claims/C109)
  modelos/Claim.lean.txt modelo de formalização (não compilado)
  scripts/lean.js        preparar | build | verificar | controle | inventario
  .lake/                 NÃO versionado: pacotes (Mathlib) e build
```
