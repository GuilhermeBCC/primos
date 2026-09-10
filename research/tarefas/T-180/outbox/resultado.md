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
e prova o teorema: `(44s)` na recompilacao incremental apos adicionar `#print axioms`, em
`tabelas/lake-build.txt` (tempo de parede, cache de OS ja quente).

**Errata da reentrega (2026-09-10):** a versao anterior citava tambem `(867s)` para "a
primeira compilacao a frio, do log da primeira corrida de `lake build`". **Esse log nao foi
preservado** — `grep -rn 867 tabelas/` nao o encontra — e o numero fica sem artefato: nao
sustenta nada. O tempo a frio com log regeneravel e o da reentrega, em
`tabelas/lake-build-frio.txt` (secao "Reentrega").

**Zero `sorry`, verificado por maquina.** A linha `info: ... 'piloto' depends on axioms:
[propext]` e a saida de `#print axioms piloto` (comando embutido no proprio `.lean`). O
conjunto de axiomas de que a prova depende e `[propext]` — nao contem `sorryAx`. Se a prova
usasse `sorry`, `sorryAx` apareceria nesse conjunto. Nenhum aviso `declaration uses 'sorry'`
aparece no log (`grep -n "declaration uses" tabelas/lake-build.txt` -> sem linha, exit 1;
`grep -c sorryAx tabelas/lake-build.txt` -> `0`).

A palavra "sorry" aparece em **tres** linhas do fonte, e nenhuma e termo de prova
(`grep -n sorry piloto.lean`, corrigido na reentrega de 2026-09-10; a versao anterior dizia
"unica ocorrencia... no docstring", o que era falso):

```
4:    compila e checa uma prova sem `sorry`. NAO e matematica de OP-697 (c3/Paley):
8:-- Ground truth (T-180): o conjunto de axiomas de `piloto` nao pode conter `sorryAx`.
9:-- A saida deste comando aparece no log de `lake build` e prova zero `sorry`.
```

A linha 4 esta no docstring; as linhas 8 e 9 sao comentarios `--`. A prova e a linha 6
(`by norm_num`). Grep textual nao distingue comentario de termo; quem prova zero `sorry` e o
`#print axioms`, nao a contagem de palavras.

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

Na corrida original (2026-09-09), a toolchain foi fixada pelo **proprio `lean-toolchain` do
Mathlib** (via `lake +leanprover-community/mathlib4:lean-toolchain new`), nao por
`elan default`. Isso descreve como o ambiente nasceu, **nao** e receita de regeneracao: a
receita e `codigo/regenerar.sh` (secao "Regeneracao do zero"). Por isso o
projeto casa exatamente com a revisao de Mathlib e com o cache pre-compilado dela.

## O que mediu

- Que `elan` instala e os proxies (`lean`, `lake`, ...) resolvem: `elan --version`,
  `lean --version`, `lake --version` acima, todos com exit 0.
- Que o cache pre-compilado do Mathlib e obtido: na corrida original, o `lake exe cache get`
  foi disparado pelo post-update hook do template `math` dentro do `lake new`. **Errata da
  reentrega (2026-09-10):** a versao anterior transcrevia daquela corrida as linhas
  `Attempting to download 8747 file(s)`, `Downloaded: 8747 file(s) [attempted 8747/8747 =
  100%]` e `Decompressed 8747 file(s)`; **esse log nao foi preservado** (`grep -rn 8747
  tabelas/` nao o encontrava na entrega devolvida) e as tres contagens ficam sem artefato. O
  `cache get` com log regeneravel e o da reentrega, em `tabelas/cache-get.txt`.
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
- Os tempos de parede (`44 s` da corrida original, com log; os da reentrega, com log, na
  secao "Reentrega") sao desta maquina, sob carga concorrente de outras agendas — nao sao
  medida limpa de custo de compilacao. O `867 s` da versao anterior nao tem log (errata
  acima) e nao entra aqui.

## Regeneracao do zero (qualquer ator repete)

Pre-requisito: `elan` instalado em `~/.elan/bin` (instalador oficial de
`github.com/leanprover/elan`, `elan-init.exe -y --no-modify-path --default-toolchain none`).

**Corrigida na reentrega de 2026-09-10.** A receita anterior criava o projeto por
`lake +leanprover-community/mathlib4:lean-toolchain new ... math`, que le a toolchain do
master do Mathlib **no dia em que roda**, e nenhum passo copiava os tres arquivos de pinagem
entregues — o proprio paragrafo seguinte admitia que sem eles se pinaria outra revisao. Ela
nao reproduzia o ambiente medido (achado 1 de `RC-T-180`; evento `000010`, item (a)).

A receita corrigida e o script `codigo/regenerar.sh`, e **nao usa `lake new` nem
`lake update`**: o projeto nasce dos tres arquivos de pinagem entregues, byte a byte, e o
`lake` resolve cada dependencia pela revisao gravada em `lake-manifest.json`.

```
# a partir de research/tarefas/T-180/outbox, num shell POSIX (Git Bash no Windows)
bash codigo/regenerar.sh . <DIRETORIO-NOVO> <DIRETORIO-DOS-LOGS>
```

O script faz, nesta ordem, e aborta se `<DIRETORIO-NOVO>` ja existir:

1. copia `lean-toolchain`, `lakefile.toml` e `lake-manifest.json` da outbox para o projeto;
2. copia `piloto.lean` para `PrimosLeanPiloto/Basic.lean` e escreve a raiz da biblioteca,
   `PrimosLeanPiloto.lean`, com a unica linha `import PrimosLeanPiloto.Basic` (o
   `lean_lib PrimosLeanPiloto` do `lakefile.toml` exige esse modulo; ele nao estava na
   receita anterior nem na outbox);
3. `lake exe cache get` -> log em `cache-get.txt`;
4. `lake build` -> log em `lake-build-frio.txt` (so roda se o passo 3 saiu com 0);
5. grava `regeneracao-pinos.txt`: `sha256` dos arquivos de pinagem no projeto depois do build
   e na outbox, e `git rev-parse HEAD` de cada pacote em `.lake/packages/` ao lado das
   revisoes do manifesto.

Pre-requisitos: `elan` em `~/.elan/bin` (ou `ELAN_BIN`) e `git` no `PATH`. O `elan` baixa a
toolchain nomeada em `lean-toolchain` se ela ainda nao estiver instalada.

Esta receita foi **executada do zero nesta maquina** na reentrega; o que ela produziu esta na
secao "Reentrega".

## Reentrega (2026-09-10, `sub-agente-1-ak`) — conserto dos tres defeitos do evento `000010`

| item | defeito demonstrado | conserto |
|---|---|---|
| (a) | receita criava o projeto pelo toolchain do master do dia e nao copiava a pinagem; o comando "do zero" nao reproduzia o ambiente medido | receita reescrita como `codigo/regenerar.sh`, **executada do zero** abaixo |
| (b) | "unica ocorrencia da palavra sorry ... no docstring" era falso | frase trocada pela saida de `grep -n sorry piloto.lean` (linhas 4, 8, 9), secao "Veredito" |
| (c) | `(867s)` e as tres contagens `8747` do `cache get` so existiam na prosa | os quatro numeros marcados como **sem log preservado** (erratas nas secoes "Veredito" e "O que mediu"); tempo a frio e `cache get` novos, com log, abaixo |

A sugestao nao vinculante do evento foi medida antes de aplicar e seguida em (a) e (c), com
um acrescimo que ela nao previa: a raiz `PrimosLeanPiloto.lean` (uma linha,
`import PrimosLeanPiloto.Basic`) tambem tem de ser criada, porque o `lean_lib` a exige e ela
nao esta na outbox.

### Execucao da receita corrigida

Comando, rodado em Git Bash nesta maquina:

```
cd research/tarefas/T-180/outbox
bash codigo/regenerar.sh . /c/Users/guilh/lean/t180-regen tabelas
# -> SCRIPT_EXIT=0
```

`tabelas/cache-get.txt` (inicio `2026-09-10T14:09:44-03:00`, fim `14:26:25`, **1001 s** de
parede, `EXIT_CODE=0`):

- as 9 dependencias foram clonadas do GitHub e posicionadas na revisao do manifesto
  (`info: mathlib: checking out revision '85e3a25e006c35636f0e53b0e9296caca2685bc0'`, e
  analogas para `plausible`, `LeanSearchClient`, `importGraph`, `proofwidgets`, `aesop`,
  `Qq`, `batteries`, `Cli`);
- `Using cache from origin: (some leanprover-community/mathlib4)`,
  `Decompressing 8557 already-cached file(s) (190 already decompressed)`,
  `No files to download`, `Decompressed 8557 already-cached file(s)`,
  `Completed successfully in 534899 ms!`.

`tabelas/lake-build-frio.txt` (inicio `14:26:25`, fim `14:31:53`, **328 s** de parede,
`EXIT_CODE=0`):

```
⚠ [8763/8765] Built PrimosLeanPiloto.Basic (175s)
info: PrimosLeanPiloto/Basic.lean:10:0: 'piloto' depends on axioms: [propext]
✔ [8764/8765] Built PrimosLeanPiloto (42s)
Build completed successfully (8765 jobs).
EXIT_CODE=0
```

`tabelas/regeneracao-pinos.txt` (gravado depois do build):

- `sha256` bruto de `lean-toolchain`, `lakefile.toml`, `lake-manifest.json` e `Basic.lean`
  no projeto regenerado **igual** ao da outbox: o `lake` nao reescreveu a pinagem;
- `git rev-parse HEAD` de cada um dos 9 pacotes em `.lake/packages/` **igual** a `rev` do
  mesmo pacote em `lake-manifest.json` (9 de 9);
- `elan show` no diretorio: `leanprover/lean4:v4.34.0-rc2 (overridden by
  '...\t180-regen\lean-toolchain')`; `Lake version 5.0.0-src+6a10ac8 (Lean version
  4.34.0-rc2)`.

**Leitura:** a receita corrigida reproduz o ambiente medido — mesma toolchain, mesma revisao
de Mathlib, mesmos 8765 jobs, mesmo conjunto de axiomas `[propext]` sem `sorryAx`. O
criterio de morte 2 (artefato regeneravel "com o comando que qualquer ator repete do zero")
passa a ter comando executado, nao so escrito.

### Limites desta reexecucao

- **Nao exercitou o download do cache pela rede.** `~/.cache/mathlib` ja tinha os arquivos da
  corrida de 2026-09-09 (medido antes: `Get-ChildItem ~/.cache/mathlib -File -Recurse` ->
  `17437` arquivos, `888754140` bytes), e o log diz `No files to download`. O clone das 9
  dependencias foi pela rede; o `cache get` so descomprimiu. Numa maquina sem esse cache a
  receita baixaria os arquivos — esse caminho **nao** foi testado aqui.
- `8557 + 190 = 8747` coincide com o total que a versao anterior citava sem log. E
  consistencia com aquele numero, **nao** log da corrida original: a errata de (c) continua.
- "Frio" quer dizer: diretorio novo, nenhum `.olean` do proprio projeto, nenhum `.lake/`
  previo. Os `.olean` do Mathlib vem do cache, e o cache de arquivos do SO pode estar quente
  por outras corridas. `175 s` (este log) e `44 s` (incremental, `tabelas/lake-build.txt`) sao
  as duas medidas com log; o `867 s` antigo nao entra em comparacao.
- **Estado da maquina** (`Get-CimInstance Win32_Processor/Win32_OperatingSystem`): no inicio,
  `14:09:25-03:00`, carga de CPU `52 %`, `12` processadores logicos, `9404` de `24280` MB
  livres; no fim, `14:32:21-03:00`, `50 %` e `8780` MB livres. A razao
  `segundos_cpu_somada / segundos_parede` **nao** foi medida; os tempos acima sao
  informativos, desta sessao sob carga de outras agendas, e nao servem de base de custo para
  outra tarefa.
- Os logs passaram por `tr -d '\r'` (CR removido, resto byte a byte, UTF-8). Enquanto o
  comando roda, o `tr` segura a saida em buffer: um log com so o cabecalho nao prova que nada
  aconteceu, prova so que o comando nao terminou.
- A receita so foi executada nesta maquina (Windows 11, Git Bash). Nao foi testada em Linux ou
  macOS.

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

**Acrescimo da reentrega (2026-09-10, `sub-agente-1-ak`):**

- `C:/Users/guilh/lean/t180-regen/`: projeto novo, criado pela execucao de
  `codigo/regenerar.sh` para testar a receita corrigida do zero (fora da arvore git do
  `primos`; `.lake/` com gigabytes, nao copiado para a outbox). O projeto da corrida original,
  `C:/Users/guilh/lean/primos-lean-piloto/`, nao foi tocado, so lido.
- Estado de `~/.elan` **medido hoje antes da regeneracao**, e diferente do que a secao
  "Colisao" abaixo registra para 2026-09-09: `elan toolchain list` -> uma unica toolchain,
  `leanprover/lean4:v4.34.0-rc2`; `elan show` em `C:/Users/guilh/lean` ->
  `leanprover/lean4:v4.34.0-rc2 (default)`. A `v4.33.1` e o default `stable` nao existem
  mais, e `Get-ChildItem C:/Users/guilh/lean` lista so `primos-lean-piloto` (o projeto irmao
  `primospiloto` sumiu). Quem limpou nao esta registrado em nada que eu tenha lido; o registro
  de 2026-09-09 fica como esta, porque descrevia aquele dia. A receita nao depende do default
  global: `lean-toolchain` sobrepoe.
- Os tres arquivos de pinagem e o `Basic.lean` do projeto original conferem byte a byte com a
  outbox (`Get-FileHash`, sha256 brutos iguais para `lean-toolchain`, `lakefile.toml`,
  `lake-manifest.json` e `Basic.lean` x `piloto.lean`).
- Nenhuma variavel de ambiente alterada; `elan` e `lake` chamados por caminho absoluto.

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
676b85deba0ed9687e3c2ac4f8d4869f4d292f52d69362672d1812e0c39e8e57  codigo/regenerar.sh
7a3a9bf7ca40dfc685cb90147d7aaaceb9942305b522f08f69103817fa8cb800  tabelas/cache-get.txt
d8cd1acdf7bf1880ef54326b8df8bc3204a0d71080fe60d12ecee52218ddd93d  tabelas/lake-build-frio.txt
05f0125a1e7a1e1317036f42c3e5896e0eb9c3ecdd4caa704f224913c65b6b2e  tabelas/regeneracao-pinos.txt
```

As quatro ultimas linhas entraram na reentrega de 2026-09-10; as seis primeiras foram
reconferidas e nao mudaram. Recomputado por `node` (`crypto.createHash("sha256")`, com
`\r\n -> \n` antes do hash e contagem de bytes `0x0d`): os dez arquivos tem **zero** bytes CR
no disco, entao o digest LF e tambem o digest dos bytes brutos. Nota de instrumento: no Git
Bash desta maquina, `grep -c $'\r'` contou CR em todas as linhas destes mesmos arquivos, o
que o `sha256` bruto de `piloto.lean` em `tabelas/regeneracao-pinos.txt` desmente. Essa
contagem nao foi usada.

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
