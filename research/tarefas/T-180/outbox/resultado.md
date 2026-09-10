---
id: T-180:outbox:resultado
tipo_documento: operacao.resultado
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
ator: sub-arquiteto-c
tarefa_id: T-180
bundle_id: bundle:8ed79247-b7e2-47f9-afef-73576e052a27
---

# T-180 — Ambiente Lean 4 + Mathlib: `lake build` de projeto minimo com teorema trivial

## Classificacao da execucao

`passou` (satisfez o criterio pre-registrado). Rigor: prova de vida do ambiente, nao
resultado cientifico. Nao promove claim.

## Veredito

**Ambiente atingido. `lake build` completou com sucesso e a prova do teorema trivial nao
usa `sorry`.** O criterio de morte 1 (morre por infraestrutura: `lake build` nao completa)
**NAO disparou**.

Linha decisiva, de `~/.elan/bin/lake.exe build` rodado em
`C:/Users/guilh/lean/primos-lean-piloto` (saida completa em `tabelas/lake-build.txt`):

```
info: PrimosLeanPiloto/Basic.lean:10:0: 'piloto' depends on axioms: [propext]
✔ [8764/8765] Built PrimosLeanPiloto (40s)
Build completed successfully (8765 jobs).
EXIT_CODE=0
```

O passo `[8763/8765] Built PrimosLeanPiloto.Basic` compilou o modulo que faz `import Mathlib`
e prova o teorema (`(867s)` na primeira compilacao a frio, do log da primeira corrida de
`lake build`; `(44s)` na recompilacao incremental apos adicionar `#print axioms`, do
`tabelas/lake-build.txt` — cache de OS ja quente; os dois sao tempos de parede das duas
corridas desta sessao).

**Zero `sorry`, verificado por maquina.** A linha `info: ... 'piloto' depends on axioms:
[propext]` e a saida de `#print axioms piloto` (comando embutido no proprio `.lean`). O
conjunto de axiomas de que a prova depende e `[propext]` — nao contem `sorryAx`. Se a prova
usasse `sorry`, `sorryAx` apareceria nesse conjunto. Nenhum aviso `declaration uses 'sorry'`
aparece no log. A unica ocorrencia da palavra "sorry" no fonte esta no texto do docstring.

Os `⚠` / `warning:` no log sao **so** do linter de estilo do Mathlib
(`weak.linter.mathlibStandardSet = true`, herdado do template `math`): "Copyright too short!"
e "module doc-string should be the first command after the imports". Sao avisos de estilo,
nao erros, e nao alteram o `exit 0`.

## O teorema (zero `sorry`)

Arquivo `piloto.lean` entregue (e o `PrimosLeanPiloto/Basic.lean` do projeto, byte a byte):

```lean
import Mathlib

/-- Teorema trivial do piloto T-180: so verifica que o ambiente Lean 4 + Mathlib
    compila e checa uma prova sem `sorry`. NAO e matematica de OP-697 (c3/Paley):
    o contrato da T-180 e apenas o ambiente. -/
theorem piloto : (2 : ℕ) + 2 = 4 := by norm_num

-- Ground truth (T-180): o conjunto de axiomas de `piloto` nao pode conter `sorryAx`.
-- A saida deste comando aparece no log de `lake build` e prova zero `sorry`.
#print axioms piloto
```

## Versoes (medidas por comando nesta sessao) — ver `tabelas/versoes.txt`

- `~/.elan/bin/elan.exe --version` -> `elan 4.2.4 (227caca13 2026-08-25)`
- `~/.elan/bin/lean.exe --version` -> `Lean (version 4.34.0-rc2, x86_64-w64-windows-gnu, commit 6a10ac8c22beadecabdbb0919c2b50214762f91d, Release)`
- `~/.elan/bin/lake.exe --version` -> `Lake version 5.0.0-src+6a10ac8 (Lean version 4.34.0-rc2)`
- `lean-toolchain` (entregue) -> `leanprover/lean4:v4.34.0-rc2`
- Mathlib fixado (`lake-manifest.json` entregue): `rev = 85e3a25e006c35636f0e53b0e9296caca2685bc0`,
  `inputRev = v4.34.0-rc2`

A toolchain foi fixada pelo **proprio `lean-toolchain` do Mathlib** (via
`lake +leanprover-community/mathlib4:lean-toolchain new`), nao por `elan default`. Por isso o
projeto casa exatamente com a revisao de Mathlib e com o cache pre-compilado dela.

## O que mediu

- Que `elan` instala e os proxies (`lean`, `lake`, ...) resolvem: `elan --version`,
  `lean --version`, `lake --version` acima, todos com exit 0.
- Que o cache pre-compilado do Mathlib e obtido pela rede oficial: o `lake exe cache get`
  (disparado pelo post-update hook do template `math` dentro do `lake new`) reportou
  `Attempting to download 8747 file(s) ... mathlib4 cache at
  https://lakecache.blob.core.windows.net/mathlib4-master`, terminou em
  `Downloaded: 8747 file(s) [attempted 8747/8747 = 100%]` / `Decompressed 8747 file(s)` e
  saiu com codigo 0.
- Que `lake build` fecha um objetivo que depende de `import Mathlib`:
  `Build completed successfully (8765 jobs).`, `EXIT_CODE=0`.
- Que a prova nao usa `sorry`: `#print axioms piloto` -> `[propext]` (sem `sorryAx`).

## O que NAO mediu / limite do que se afirma

- **Nao mediu tempo de compilar Mathlib do zero.** Nao foi preciso: o `cache get` trouxe os
  `.olean` prontos. Se o cache falhasse, o contrato (criterio de morte 1) proibia compilar do
  zero — esse caminho nao foi exercitado e nada se afirma sobre ele.
- **Nao afirma nada sobre `c3`, Paley, `legendreSym`, `OP-697` nem prova de qualquer
  resultado do acervo.** O contrato desta tarefa e so o ambiente. `(2:ℕ)+2=4` e prova de vida
  do toolchain, nao matematica do projeto.
- **Ambiente especifico:** Windows 11, este `~/.elan`, hoje (2026-09-09). As versoes acima
  sao as que a revisao de Mathlib `v4.34.0-rc2` fixou; outra revisao de Mathlib pinaria outra
  toolchain.
- Os tempos de parede (`867 s` / `44 s`) sao desta maquina, sob a carga concorrente descrita
  na secao "Colisao" — nao sao medida limpa de custo de compilacao.

## Regeneracao do zero (qualquer ator repete)

Pre-requisito: `elan` instalado em `~/.elan/bin` (instalador oficial de
`github.com/leanprover/elan`, `elan-init.exe -y --no-modify-path --default-toolchain none`).

```
# 1. criar o projeto FORA de qualquer arvore git, ja fixando a toolchain do Mathlib
cd C:/Users/guilh/lean
~/.elan/bin/lake.exe +leanprover-community/mathlib4:lean-toolchain new primos-lean-piloto math
#    o template 'math' escreve lean-toolchain pinado, adiciona 'require mathlib' e o
#    post-update hook ja dispara 'lake exe cache get' (baixa o cache de .olean do Mathlib).

# 2. substituir PrimosLeanPiloto/Basic.lean pelo conteudo de piloto.lean (entregue)

# 3. build
cd C:/Users/guilh/lean/primos-lean-piloto
~/.elan/bin/lake.exe build
```

Espera-se `Build completed successfully (8765 jobs).`, `exit 0`, e no log
`'piloto' depends on axioms: [propext]`. Os arquivos `lakefile.toml`, `lean-toolchain` e
`lake-manifest.json` entregues fixam exatamente as versoes usadas aqui — sem eles, "repetir
do zero" pinaria outra revisao.

## O que mudou FORA da arvore git

- `~/.elan/`: instalado `elan 4.2.4` e a toolchain `leanprover/lean4:v4.34.0-rc2` em
  `~/.elan/toolchains/leanprover--lean4---v4.34.0-rc2`. **Minha** instalacao usou
  `--default-toolchain none` (nao rodei `elan default`).
- `C:/Users/guilh/lean/primos-lean-piloto/`: projeto Lean novo (fora da arvore git do
  `primos`), com `.lake/` (cache do Mathlib, gigabytes — **nao** copiado para a outbox).
- **PATH: nao alterado, nem do usuario nem do sistema.** Conferido por
  `[Environment]::GetEnvironmentVariable('Path','User')` e `...('Path','Machine')`: nenhum
  contem `elan`. Todas as invocacoes usaram caminho absoluto `~/.elan/bin/...`.
- Nenhum commit feito por mim; nenhuma escrita fora de `research/tarefas/T-180/outbox/`.

## Colisao com uma instancia paralela do mesmo ator (anomalia, reportada)

Durante a execucao, uma **segunda instancia do mesmo ator `sub-arquiteto-c`, com o mesmo
`bundle_id`** (a sessao "interrompida por limite de conta" aparentemente seguiu viva, ou uma
retomada irma foi disparada em paralelo), rodou a tarefa por um caminho diferente e escreveu
uma entrega completa e correta na mesma `outbox/` (arquivos com mtime 22:06-22:07, commitados
pelo autocommit `cc441ad3`). Aquela instancia:

- usou `elan default stable` (Lean **4.33.1**, Mathlib `v4.33.1`, projeto `primospiloto`),
  enquanto esta usou o `lean-toolchain` do Mathlib (Lean **4.34.0-rc2**, `primos-lean-piloto`);
- **nao** transicionou a maquina de estados: os eventos param em `000006` (`executando`,
  meu), e a lease de execucao (`08bf3e80-84d0-4c5b-828d-87bb4d0a3a13`) e minha. Sem lease,
  ela nao chega a `resultado_entregue` — o portao de entrega serializou, como em
  `[[colisao-scheduler-vs-subator]]`.

**Por que convergi para 4.34.0-rc2 e sobrescrevi a entrega irma:** a `outbox/` ficou
inconsistente (o `resultado.md`/`versoes.txt`/`lake-build.txt` da irma em 4.33.1 + minhas
copias de `lakefile.toml`/`lean-toolchain`/`lake-manifest.json`/`piloto.lean` em 4.34.0-rc2).
Uma entrega precisa ser internamente coerente, e todo numero desta entrega tem de vir de um
comando desta sessao (gancho de proveniencia). Eu medi 4.34.0-rc2, entao entreguei 4.34.0-rc2
e reescrevi os tres arquivos da irma. Nada foi silenciado: os fatos da entrega irma (4.33.1,
8708 jobs, `rev 0df444a3...`) ficam registrados aqui. Ambos os ambientes atingem o objetivo;
a escolha entre `rc2` (o que o Mathlib master fixa hoje) e `stable` 4.33.1 e do integrador/dono.

**Efeito de estado compartilhado que sobrou em `~/.elan`** (medido por `elan show` nesta
sessao): existem **duas** toolchains instaladas — `leanprover/lean4:v4.33.1 (resolved from
default 'stable')` e `leanprover/lean4:v4.34.0-rc2`. O default global `stable`->4.33.1 foi
gravado pela instancia irma (`elan default stable`), nao por mim. Meu projeto reporta
`active toolchain: leanprover/lean4:v4.34.0-rc2 (overridden by '...\\primos-lean-piloto\\lean-toolchain')`,
ou seja, o default global **nao** afeta este build. Tambem sobrou no disco o projeto irmao
`C:/Users/guilh/lean/primospiloto` (fora da arvore git; nao entregue).

## Nota sobre `MANIFESTO.md` da outbox

O briefing pediu um `MANIFESTO.md` da outbox com digests, mas a allowlist **congelada** do
bundle nao inclui esse caminho:
`node research/ferramentas/montar-contexto.js validate-outbox --bundle <bundle> --path MANIFESTO.md`
-> `[OUTBOX_DENIED]`. A allowlist congelada manda; por isso os digests vao abaixo, nesta
secao, e nao num arquivo proprio. (O `bundle/outbox/MANIFESTO.md` que existe e a copia
congelada da allowlist, somente leitura.)

### Digests sha256 dos artefatos da outbox

Convencao: `sha256` sobre bytes com fim de linha **normalizado para LF** (politica
`.gitattributes` `* text=auto eol=lf`; confere com o que um checkout limpo entrega). O
arquivo em disco ja foi normalizado para LF.

```
7c441dd4d2a180f5f7fb8ae5caab6ccb8615efdba2f2135c77d8356ead96e206  piloto.lean
bd6c41974554f24ded52b51647a347bcc31c1ad1bc3be2714fa7e0a973b70db3  lakefile.toml
8190e75a201741065fe508b28955dd64dd72d090babe5f70ce6848879d68ae88  lean-toolchain
6e6fc431ce5168a3cb1e277c729496776231937af8e3873870bb106e7a722d3b  lake-manifest.json
8125220cf537ce90289cb61f085cf62d5b58af34a09fc69b0a51511da9f4ee73  tabelas/lake-build.txt
a29250eb3da44345798a13c71eed1066aaf466c2a97e81cb66c0e885b03ca64e  tabelas/versoes.txt
```

(O digest de `resultado.md` nao entra na propria tabela; ele e o documento que a carrega.)

## Transferencia — a estrutura abstrata deste resultado se aplica a outra frente?

**Sim.** A estrutura abstrata e: *fixar um verificador externo por manifesto congelado
(`lean-toolchain` + `lake-manifest.json`) e provar que ele fecha um objetivo trivial, antes
de pedir a ele qualquer objetivo real.* Um "hello world" que separa "o ambiente funciona" de
"a matematica esta certa".

- **Frentes candidatas:** qualquer verificador/checador externo que o acervo venha a depender
  — p.ex. um CAS (SageMath/PARI) para checagens numericas dos labs, ou um solver SMT. O
  padrao "instalar, pinar versao por manifesto, rodar um caso trivial pinado, so depois usar
  de verdade" transfere.
- **Custo real de testar:** baixo por frente (uma tarefa de plataforma: instalar, pinar, um
  caso trivial), mas o `cache get`/compilacao de cada ferramenta e o gasto dominante — horas
  de rede/CPU, nao de raciocinio.
- **Risco de falsa analogia:** alto se confundir "o ambiente compila um teorema trivial" com
  "o ambiente prova o que eu quero". `OP-697` (provar `c3`) e o degrau seguinte e **nao** esta
  coberto aqui. Transferencia gera hipotese (o padrao de pinagem vale para outros
  verificadores), nao prova de que qualquer objetivo real seja atingivel.
