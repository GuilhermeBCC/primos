---
id: T-198:outbox:resultado
tipo_documento: operacao.resultado
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
ator: agente-1
tarefa_id: T-198
bundle_id: bundle:ee95cb61-7cd3-478a-8748-9958dc0a9453
---

# T-198 — c3 do grafo de Paley em Lean 4 sobre Mathlib, primeira rodada (OP-697)

Autoria intelectual da frente: Guilherme Farias Lima. A fórmula é conhecida
(Dawsey-McCarthy 2020, Corolário 2.10, pelo fichamento); o objeto desta entrega é a
**verificação por máquina**, não um resultado novo.

**Estado de execução: `passou`** — nenhum dos quatro critérios de morte disparou (§4).
`passou` não promove claim nem muda rigor: isso é da barra de `AGENTS.md` §2.5.

## 0. Retomada

A execução foi retomada por `agente-1` depois de abandono: a claim lease de `codex-ator-c`
expirava em `2026-09-25T01:26:39Z` (`cat lease/lease.md`), e `agente-1` readquiriu por
`lease.js acquire` (token `fb9000b0…`, depois `d2187d01…` após nova expiração por interrupção
da sessão). O dono anterior deixou só `outbox/.lean-work/` (fora da allowlist, sem `.lean`
de c3; `ls -R`), e nada dele foi reaproveitado na prova. Esse diretório não existe mais no
disco (`ls outbox` em 2026-09-25T06:41Z), e **não fui eu quem o removeu**.

`outbox/tabelas/tentativa-lean.txt` **não é deste executor** e não sustenta nada aqui:
apareceu às 23:35 de 2026-09-24, fuso −03:00 de `date -Iseconds` (`ls -la`), durante a lease de `agente-1`, com duas
falhas de `exact?` de um `Attempt.lean` que não está no disco. Registrado como proposta de
oportunidade (`propostas.md`, segunda entrada).

## 1. Fórmula transcrita (critério 3)

Fonte congelada: `bundle/arquivos/fontes-legadas/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_ESTADO_DA_ARTE.md`,
**linhas 94–95** (`cat -n`):

```txt
K_3(G(q)) = q(q-1)(q-5)/(2^4 * 3)
          = q(q-1)(q-5)/48.
```

com a hipótese da linha 28 (grafo não direcionado: `q` ímpar, `q ≡ 1 mod 2k`, e `k = 2`),
e a rota de checagem das linhas 100–102 (grau, `(q-5)/4` triângulos por aresta, contagem
dupla), que foi a rota usada na prova.

Ressalva de proveniência: a tarefa pede fonte "do lab `research/labs/sato-tate-vertical-cliques/`".
O `lab.md` migrado (linha 25 no disco; linha 6 do trecho que li) só diz que `c3–c5` têm
"fórmula validada" e **não traz a fórmula**. A fórmula está na fonte legada do mesmo lab,
que a etapa 0 incorporou por essa razão (`prova-contexto.md`, linha `STV-FICHAMENTO-ESTADO-DA-ARTE`).
O revisor decide se isso atende ao critério 3; minha leitura é que atende, porque a fonte é
do lab e a linha está citada.

## 2. Enunciado em Lean (critério 2)

Arquivo: `outbox/codigo/paley-c3.lean` (sha256 LF `f81c6d62b3ddf87edd68186cd21d53a789af4d51c95cd2f8e54a7437dca8fd3f`,
`tr -d '\r' | sha256sum`).

```lean
variable {F : Type*} [Field F] [Fintype F] [DecidableEq F]

def paleyGraph (hq : Fintype.card F % 4 = 1) : SimpleGraph F where
  Adj x y := quadraticChar F (x - y) = 1

theorem paley_c3 (hq : Fintype.card F % 4 = 1) :
    (#((paleyGraph F hq).cliqueFinset 3) : ℤ) * 48 =
      (Fintype.card F : ℤ) * (Fintype.card F - 1) * (Fintype.card F - 5)

theorem paley_c3_div (hq : Fintype.card F % 4 = 1) :
    #((paleyGraph F hq).cliqueFinset 3) =
      Fintype.card F * (Fintype.card F - 1) * (Fintype.card F - 5) / 48
```

(trecho resumido; o arquivo tem as provas completas de `symm` e `loopless` e a instância
`DecidableRel`.)

- **Corpo finito genérico**: `[Field F] [Fintype F]`, com `q = Fintype.card F`. O critério
  cita `FiniteField`; o Mathlib do pino (`85e3a25e`) **não tem** uma classe com esse nome
  (a busca por `^class FiniteField|^structure FiniteField|^abbrev FiniteField` em `Mathlib/`
  deu zero linhas; `FiniteField` lá é namespace). A forma `Field + Fintype` é a que o
  próprio Mathlib usa (`quadraticChar`, `FiniteField.isSquare_neg_one_iff`).
- **Condição de cardinalidade declarada**: `hq : Fintype.card F % 4 = 1`.
- **Adjacência pelo caractere quadrático**: `quadraticChar F (x - y) = 1`, e c3 é
  `#(cliqueFinset 3)` do `SimpleGraph` do Mathlib. Não é identidade em inteiros.
- **Sem exigir `p` primo** (restrição de OP-350): `q` é qualquer cardinalidade de corpo.

Rota da prova (lemas do próprio arquivo): `sum_chi_sub` (a soma de χ é zero,
`quadraticChar_sum_zero`); `sum_chi_mul_chi` (`∑_c χ(a−c)χ(b−c) = −1` para `a ≠ b`, reduzida a
`jacobiSum χ χ⁻¹ = −χ(−1)` do Mathlib, `jacobiSum_nontrivial_inv`); `paley_degree`
(`2·grau = q−1`); `paley_card_edges` (`4·E = q(q−1)`, via `sum_degrees_eq_twice_card_edges`);
`paley_common` (`4·#vizinhos comuns = q−5`); `card_cliqueFinset_three_mul` (contagem dupla
genérica, `3·T = E·ℓ` quando toda aresta está em `ℓ` triângulos, via `card_mul_eq_card_mul`).

## 3. Build e axiomas (critério 1)

Ambiente: pinos de `T-180/outbox/` copiados byte a byte (`lean-toolchain`, `lakefile.toml`,
`lake-manifest.json`: mesmos sha256 da tabela de `prova-contexto.md`, conferidos por
`sha256sum`). Toolchain `leanprover/lean4:v4.34.0-rc2`, `lake` em
`/c/Users/guilh/.elan/bin/lake` (lean fora do PATH, como a tarefa previa).
`Lake version 5.0.0-src+6a10ac8 (Lean version 4.34.0-rc2)` (`lake --version`).

Os pacotes **não** vieram de `lake exe cache get` (não enviei nada à rede nesta rodada):
`.lake/packages` do projeto novo é junction para `C:\Users\guilh\lean\primos-lean-piloto\.lake\packages`,
o projeto do mesmo piloto que já tinha o cache. As nove revisões conferem com o manifesto
(`git rev-parse HEAD` por pacote → `tabelas/pinos-c3.txt`, 9 de 9 `got = want`). Isto é
diferença declarada frente a "ambiente regenerado de T-180": mesmos pinos, sem rebaixar o cache.

Comando reproduzível (o script faz cópia, junction, conferência de pinos e build):

```bash
bash research/tarefas/T-198/outbox/codigo/regenerar-c3.sh \
  research/tarefas/T-180/outbox research/tarefas/T-198/outbox <DIR-NOVO> \
  /c/Users/guilh/lean/primos-lean-piloto/.lake/packages
```

Sem o 4º argumento o script roda `lake exe cache get` (usa a rede), como o de T-180.

Saída (`# Inicio: 2026-09-24T23:17:45-03:00` no log, log completo em `tabelas/lake-build-c3.txt`):

```txt
✔ [8764/8765] Built PrimosLeanPiloto (19s)
Build completed successfully (8765 jobs).
EXIT_CODE=0
info: PrimosLeanPiloto/Basic.lean:278:0: 'PrimosPaley.paley_c3' depends on axioms: [propext, Classical.choice, Quot.sound]
info: PrimosLeanPiloto/Basic.lean:279:0: 'PrimosPaley.paley_c3_div' depends on axioms: [propext, Classical.choice, Quot.sound]
rc_build=0 rc_pinos=0
```

- `sorryAx` **ausente** nas duas listas; os três axiomas são os padrão do Mathlib.
- `grep -n sorry codigo/paley-c3.lean` → zero linhas.
- `grep -c error tabelas/lake-build-c3.txt` → `0`. O log tem 234 linhas `warning` (primeiro
  build em `proj/`, `grep -c "^warning"`), todas do linter de estilo do Mathlib (cabeçalho de
  copyright, doc-string de módulo, 2 linhas com mais de 100 colunas); nenhuma afeta a prova.

Tempo: 51 s de parede para o build com o cache presente (rodapé do log). Numa sessão anterior,
`lake env lean` do primeiro arquivo levou `real 11m49.667s` com `user 0m0.358s` do processo
pai, e o `lean` filho andava cerca de 2 s de CPU a cada 20 s (`Get-Process`): máquina
disputada / carga fria de `.olean`, não custo da prova. Número informativo, não barra.

## 4. Critérios de morte

| # | critério | medido | disparou? |
|---|---|---|---|
| 1 | `sorry` no .lean / `sorryAx` / build ≠ 0 | zero `sorry`, axiomas sem `sorryAx`, `EXIT_CODE=0` | não |
| 2 | tipo não nomeia corpo finito genérico + Paley por χ | `Field F`, `Fintype F`, `hq`, `Adj := quadraticChar F (x - y) = 1` (ressalva `FiniteField` em §2) | não |
| 3 | fórmula não transcrita com linha citada | FICHAMENTO linhas 94–95 (ressalva de caminho em §1) | não |
| 4 | tentou c4 ou clique maior | só `cliqueFinset 3` | não |

## 5. Hipóteses que o Lean exigiu

- `q ≡ 1 (mod 4)` foi usada em três lugares: para a relação ser simétrica (`χ(−1) = 1`), para
  `ringChar F ≠ 2` (χ não trivial) e para `q ≥ 5`. **A fonte já declara** a hipótese
  (linha 28 e o corolário para Paley), então não há hipótese oculta contra o claim e **não
  abri** oportunidade de hipótese nova.
- `DecidableEq F`: é hipótese técnica de computabilidade e existe em todo corpo finito
  (classicamente); não é hipótese matemática.

## 6. Controle numérico independente (não é parte da prova)

`node outbox/codigo/verifica-c3.js > tabelas/verifica-c3.tsv` (exit 0) conta os triângulos por
força bruta com a mesma adjacência (diferença é quadrado não nulo) em GF(p) para os 14 primos
`p ≡ 1 mod 4` até 113, e em GF(9), GF(25), GF(49) (corpos que não são primos). As 17 linhas
batem com `q(q−1)(q−5)/48` (`# linhas divergentes: 0`). Ground truth do contador, que não
depende da fórmula: Paley(5) é C5 → 0; Paley(9) é K3×K3 → 6 (3 linhas + 3 colunas); ambos
aparecem na tabela. A variante `(q−3)/48`, registrada pela fonte (linha 106) como fragilidade
do README histórico, não é inteira em q = 5, 13, 17 (mesma tabela).

## 7. O que não mediu, e limite do que afirma

- Afirma: para todo corpo finito com `|F| ≡ 1 mod 4`, o `SimpleGraph` definido acima tem
  exatamente `q(q−1)(q−5)/48` 3-cliques, verificado pelo kernel do Lean nesse ambiente.
- Não afirma que `paleyGraph` coincide com alguma definição de Paley do Mathlib (não existe
  uma no pino: `grep -rln "paley\|Paley" Mathlib` deu zero arquivos) nem com a de outra fonte;
  a correspondência com o grafo da literatura é por leitura da definição (fonte linha 27).
- Não mediu `q ≡ 3 mod 4` (o grafo seria direcionado) nem característica 2.
- Não tocou `lab.md`, REGISTRY, `research/evidencias/`, nem rigor de claim.
- O `research-meta` no topo do .lean é comentário `--`; `validar.js` não inspeciona `.lean`
  (`CODE_EXTENSIONS` na linha 444 não inclui a extensão).

## 8. A estrutura abstrata se aplica a outra frente?

**Sim, como hipótese.** A estrutura é "contagem de subgrafo = soma de caracteres, fechada por
uma soma de Jacobi já no Mathlib, mais contagem dupla genérica". Frentes candidatas: (a) c4 de
Paley, rodada seguinte de OP-691, que precisa de somas de `3F2` que não estão no Mathlib, e o
custo sobe muito; (b) o lema genérico `card_cliqueFinset_three_mul` serve para qualquer grafo
em que toda aresta esteja no mesmo número de triângulos (por exemplo grafos fortemente
regulares). Risco de falsa analogia: c3 fecha porque o único termo não trivial é `J(χ,χ)`, que
tem valor exato; em c4 aparece um termo que depende de `q = x² + y²` (fonte linhas 52–67), e
a prova desta rodada não diz nada sobre ele.
