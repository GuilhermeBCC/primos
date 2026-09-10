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

## Veredito

**Ambiente atingido. `lake build` completou com sucesso, zero `sorry`.** O criterio de
morte 1 (morre por infraestrutura: `lake build` nao completa) **NAO disparou**.

Linha decisiva, de `~/.elan/bin/lake.exe build` rodado em
`C:/Users/guilh/lean/primospiloto` (saida completa em `tabelas/lake-build.txt`):

```
✔ [8707/8708] Built Primospiloto (45s)
Build completed successfully (8708 jobs).
=== LAKE BUILD EXIT: 0 ===
```

O passo `[8706/8708] Built Primospiloto.Basic (390s)` compilou o modulo que faz
`import Mathlib` e prova o teorema. Os unicos `warning:` na saida sao do linter de estilo
do Mathlib (`weak.linter.mathlibStandardSet = true`, herdado do template `math`):
"Copyright too short!" e "module doc-string should be the first command after the imports".
Sao avisos de estilo, **nao** erros, e nao alteram o `exit 0`. Nao ha aviso
`declaration uses 'sorry'` na saida (conferido por
`grep -aiE "declaration uses|uses .sorry.|sorryAx"` sobre a saida do build: nenhum casamento);
a unica ocorrencia da palavra "sorry" no fonte esta no texto do docstring do proprio teorema.

## O teorema (zero `sorry`)

Arquivo `piloto.lean` (entregue; e o `Primospiloto/Basic.lean` do projeto):

```lean
import Mathlib

/-- Teorema piloto trivial: verifica que o ambiente Lean 4 + Mathlib compila
    um `import Mathlib` e fecha um objetivo com `norm_num`, sem `sorry`. -/
theorem piloto : (2 : ℕ) + 2 = 4 := by norm_num
```

## Versoes (medidas por comando, dentro do projeto) — ver `tabelas/versoes.txt`

- `~/.elan/bin/elan.exe --version` -> `elan 4.2.4 (227caca13 2026-08-25)`
- `~/.elan/bin/lean.exe --version` -> `Lean (version 4.33.1, x86_64-w64-windows-gnu, commit 819816b2e0a3bf405af45ae5c7af2491d8f5bee6, Release)`
- `~/.elan/bin/lake.exe --version` -> `Lake version 5.0.0-src+819816b (Lean version 4.33.1)`
- `lean-toolchain` -> `leanprover/lean4:v4.33.1`
- Mathlib fixado (`lake-manifest.json`): `rev = 0df444a360eaa60ab8c11dca51a86af692955474`, `inputRev = v4.33.1`

## O que mediu

- Que o toolchain resolve dentro do projeto: os comandos `--version` reportam as versoes
  registradas na secao **Versoes** acima e em `tabelas/versoes.txt`.
- Que o cache pre-compilado do Mathlib e obtido pela rede: o `lake exe cache get` (disparado
  automaticamente pelo template `math` dentro do `lake new`) reportou
  `Attempting to download 8690 file(s) ... mathlib4 cache` e saiu com codigo 0; a contagem
  `find .lake/packages/mathlib/.lake/build/lib -name "*.olean" | wc -l` deu `8322 olean`.
- Que `lake build` fecha um objetivo que depende de `import Mathlib`: a linha decisiva do topo
  (`Build completed successfully`, `LAKE BUILD EXIT: 0`), com todos os jobs construidos.

## O que NAO mediu / limite do que se afirma

- **Nao mediu tempo de compilar Mathlib do zero.** Nao foi preciso: o `cache get` trouxe os
  olean prontos. Se o cache falhasse, o contrato (criterio de morte 1) proibia compilar do
  zero — entao esse caminho nao foi exercitado e nada se afirma sobre ele.
- **Nao afirma nada sobre `c3`, Paley, `OP-697` nem prova de qualquer resultado do acervo.**
  O contrato desta tarefa e so o ambiente. O teorema `(2:ℕ)+2=4` e prova de vida do
  toolchain, nao matematica do projeto.
- **Ambiente especifico:** Windows 11, este `~/.elan`. As versoes acima sao as que este
  ambiente resolveu hoje; um `elan default stable` em outra data pode pinar outra versao de
  Lean e outra `rev` de Mathlib.
- O tempo de parede do `Built Primospiloto.Basic (390s)` reflete uma maquina lenta em
  compilacao nativa (C); e o custo de elaborar `import Mathlib`, nao de recompilar a
  biblioteca (que veio do cache).

## Regeneracao do zero (qualquer ator repete)

Pre-requisito: `elan` instalado em `~/.elan/bin`. Passos:

```
# 1. toolchain default (baixa Lean stable; inofensivo, so muda config do elan)
~/.elan/bin/elan.exe default stable

# 2. criar o projeto FORA de qualquer arvore git
cd C:/Users/guilh/lean
~/.elan/bin/lake.exe new primospiloto math
#    (o template 'math' escreve lean-toolchain pinado, adiciona require mathlib
#     e ja dispara 'lake exe cache get' — baixa o cache de olean do Mathlib)

# 3. substituir Primospiloto/Basic.lean pelo conteudo de piloto.lean (entregue)

# 4. build
cd C:/Users/guilh/lean/primospiloto
~/.elan/bin/lake.exe build
```

Espera-se `Build completed successfully (8708 jobs).` e exit 0. Os arquivos
`lakefile.toml`, `lean-toolchain` e `lake-manifest.json` entregues fixam exatamente as
versoes usadas aqui.

## O que mudou FORA da arvore git

- `~/.elan/`: `elan default` gravou o toolchain default como `stable`; o toolchain
  `leanprover/lean4:v4.33.1` foi instalado em `~/.elan/toolchains/leanprover--lean4---v4.33.1`.
- `C:/Users/guilh/lean/primospiloto/`: projeto Lean novo (fora da arvore git do `primos`),
  com `.lake/` (cache do Mathlib, gigabytes — **nao** copiado para a outbox).
- **PATH do sistema: nao alterado.** Todas as invocacoes usaram o caminho absoluto
  `~/.elan/bin/...`. `elan default` mexe so na config interna do elan, nao no PATH.
- Nenhum commit; nenhuma escrita fora de `research/tarefas/T-180/outbox/`.

## Nota sobre `MANIFESTO.md`

O briefing pediu um `MANIFESTO.md` da outbox com digests, mas a allowlist congelada do
bundle **nega** esse caminho (`node montar-contexto.js validate-outbox --path MANIFESTO.md`
-> `[OUTBOX_DENIED]`). A allowlist congelada manda; por isso os digests vao aqui, nesta
secao, em vez de num arquivo proprio.

### Digests sha256 dos artefatos da outbox (bytes como entregues)

```
c8899a7ba37b41e174e6c44cbea9a2086ca4b3844d27aafdc98ee4b0a1cd5a8c  piloto.lean
292d961113f21053f87da6b4e0263f4a1183d25c7fcd4c405db1c7c2fe9a4fbf  lakefile.toml
3aac669c7a910ec2389f4e4f921b605adf6ebf2d1e0c9b9cd0be4d33f3f5db71  lean-toolchain
6a24251154a731bd68a1d9f620f10e903db7946976403ff7475d097fd547997d  lake-manifest.json
b92ce78582c22fb0684c4617cf9d7c1e53af3cc4ac9b90a90d7af9df8d097002  tabelas/lake-build.txt
8d11debb1e0464798fbca6fb79a7d096feb19a94d65328227ca78613dcc774cb  tabelas/versoes.txt
```

(O digest de `resultado.md` nao entra na propria tabela; ele e o documento que a carrega.)

## Transferencia — a estrutura abstrata deste resultado se aplica a outra frente?

**Sim.** A estrutura abstrata e: *pinar um verificador externo por manifesto congelado
(`lean-toolchain` + `lake-manifest.json`) e provar que ele fecha um objetivo trivial, antes
de pedir a ele qualquer objetivo real.* Um "hello world" que separa "o ambiente funciona" de
"a matematica esta certa".

- **Frentes candidatas:** qualquer verificador/checador externo que o acervo venha a
  depender — p.ex. um CAS (SageMath/PARI) para checagens numericas dos labs, ou um solver
  SMT. O padrao "instalar, pinar versao por manifesto, rodar um caso trivial pinado, so
  depois usar de verdade" transfere.
- **Custo real de testar:** baixo por frente (uma tarefa de plataforma como esta: instalar,
  pinar, um caso trivial), mas o `cache get`/compilacao de cada ferramenta e o gasto
  dominante — horas de rede/CPU, nao de raciocinio.
- **Risco de falsa analogia:** alto se confundir "o ambiente compila um teorema trivial" com
  "o ambiente prova o que eu quero". `OP-697` (provar `c3`) e justamente o degrau seguinte e
  **nao** esta coberto aqui. Transferencia gera hipotese (o padrao de pinagem vale para
  outros verificadores), nao prova de que qualquer objetivo real seja atingivel.
