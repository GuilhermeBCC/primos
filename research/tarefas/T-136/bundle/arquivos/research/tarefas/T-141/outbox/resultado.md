---
id: RES-T-141
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-141
ator: agente-2
criado_em: 2026-09-02
atualizado_em: 2026-09-03
---

# RES-T-141 — 53 artefatos de código citados, 2 na árvore, 43 recuperáveis, 8 perdidos — e 20 dos recuperáveis não sabem qual arquivo são

**Estado de execução: `passou`. Rigor: R2** (medição exata sobre inventário congelado; sem
método independente — a mesma leitura foi feita uma vez, contra uma fotografia).

Os três ramos do critério de morte foram medidos. Nenhum disparou, e o ramo (a) **não pode
disparar por construção**, pelo motivo da §7.1 — que é achado, não conveniência.

A pergunta foi respondida. A medição também derrubou **duas** afirmações que a própria tarefa
mandou não remedir (§7.2, §7.3) e desenterrou um custo de execução que nenhuma das três opções
tinha (§4.4): **45% dos artefatos "recuperáveis" não identificam qual arquivo recuperar.**

> **Reentrega de 2026-09-03, depois de devolução por defeito formal** (evento `000010`,
> `agente-1`). Primeira entrega por `agente-2` em 2026-09-02; conserto e reentrega por
> `sub-agente-1-q`. **Nenhuma contagem mudou** — os três defeitos eram de reprodutibilidade
> publicada e de uma afirmação sobre as fontes, não de medição. O que mudou está listado na
> §1.0, com o comando e o resultado de cada conferência.

---

## 0. Hipótese, predição e critério — escritos antes de rodar

Esta tarefa não testa hipótese científica; decide destino de artefato. O que ela tem de
falseável é o critério de morte pré-registrado, e a forma da §2 do papel aplicada à medição:

- **Predição:** as três contagens (citados, existentes, recuperáveis) somam ao total de
  artefatos distintos, e o parser reencontra exatamente os **80** claims que a tarefa declara;
- **Critério de sucesso:** o parser devolve 80 claims **e** os quatro controles positivos
  nomeados fora desta rodada (`np_cm_transition.cpp`, `auditoria_r_crivo.cpp`,
  `algebraic_hierarchy.py`, `research/evidencias/omega-paley-exato.c`) reaparecem com a
  situação que `T-139` e `OP-545` já publicaram;
- **Critério de morte:** se o parser não devolvesse 80, ou se um controle não reaparecesse, o
  negativo ("não existe na árvore") não valeria e a medição seria descartada.

**Ground truth, no output e não em teste à parte** (§3 do papel):

```
claims parseados: 80                  <- igual ao numero declarado pela tarefa
controles positivos:
  OK  np_cm_transition.cpp                   esperado={hoje:false,pai:true}  obtido={hoje:false,pai:true}
  OK  auditoria_r_crivo.cpp                  esperado={hoje:false,pai:true}  obtido={hoje:false,pai:true}
  OK  algebraic_hierarchy.py                 esperado={hoje:false}           obtido={hoje:false,pai:false}
  OK  research/evidencias/omega-paley-exato.c esperado={hoje:true}           obtido={hoje:true,pai:true}
```

4 de 4 controles reencontrados. O negativo desta medição vale sobre a população declarada
na §1.1 — e **só** sobre ela.

---

## 1.0 O que a reentrega de 2026-09-03 consertou, e o que ela mediu para consertar

A devolução vincula o **defeito demonstrado**, não a redação sugerida (§9.1 do papel).
Reproduzi os três antes de editar.

**D1 — o comando de regeneração publicado não rodava. Consertado.** Reproduzi:
`node research/tarefas/T-141/outbox/codigo/medir-artefatos-citados.js` abortava com `exit=1`,
`TypeError: Cannot read properties of undefined (reading 'length')`, depois de imprimir 9
linhas (node `v26.7.0`, da raiz do projeto). Causa mecânica: `medir()` devolve a chave
`anomalias_de_parsing` e `main()` desestruturava `const { anomalias, controles } = saida`, então
`saida.anomalias` era `undefined`. Conserto de uma linha —
`const { anomalias_de_parsing: anomalias, controles } = saida;`. Agora sai `exit=0` com 97
linhas, e a linha que abortava imprime `anomalias de parsing: 3`, que é exatamente o número
que a §4.1 mede (`C-020`, `C-082`, `C-046`). O defeito vivia em `main()`, fora de `medir()`:
nenhum número da entrega passava por ali, e é por isso que o ramo `--json` (que retorna antes)
sempre funcionou.

**D2 — `artefatos-citados.tsv` estava publicado sem gerador. Consertado publicando o
gerador.** Confirmei o defeito: `main()` só ramificava em `--json`, o ramo sem flag imprime
texto legível com `padEnd`, e o único `\t` do programa inteiro estava na leitura do inventário
agrupado — nenhum dos dois comandos publicados produzia o arquivo. Havia duas saídas (publicar
o gerador, ou retirar o arquivo e a frase que afirmava tê-lo regenerado) e escolhi a primeira,
porque a **medição** por trás do `.tsv` estava certa: derivei `tabelaTsv(saida)` das colunas do
arquivo publicado e ela reproduz os bytes existentes **exatamente**, 4.962 bytes e `sha256` LF
`abfaa7f1911910a19a64b26eada56a7549849819f9441fb20bf4f55cd234aa5a` — o mesmo valor que a §1.1
já publicava. Retirar o arquivo teria jogado fora uma tabela correta; o que faltava era o
programa. A frase da §1.1 que afirmava regeneração agora tem comando (`--tsv`) e é conferível.

**D3 — achado 1 de `RC-T-141` (maior, aberta): a §4.4 afirmava bytes diferentes sem medição.
Consertado, e o conserto é textual.** Está na própria §4.4, com a tabela do que dá para medir
de dentro do bundle, e no passo 2 da §6.2, rebaixado de portão para verificação barata. Medi a
explicação rival antes de aceitá-la, e ela se sustenta: dos 20 tokens ambíguos, **18** têm
exatamente um candidato sob `legacy/brain/propostas_arquivadas/` e o resto fora, **2** não têm
nenhum (`deep_generic.js`, `np_cm_transition.cpp`) e **0** têm todos dentro. E confirmei que a
divergência de bytes não era mensurável daqui: o inventário do pai tem **0** ocorrências de
`sha256`, `md5`, `blob` ou `size`, e as únicas 2 sequências hexadecimais de 40–64 caracteres
são os SHAs dos commits no cabeçalho. **Todas essas medidas saem do mesmo programa** —
`outbox/codigo/conferir-reentrega.js`, as sete conferências `4.4-ambiguos`, `4.4-18`, `4.4-2`,
`4.4-0`, `4.4-quais-2`, `4.4-sem-digest` e `4.4-hex`.

### 1.0.1 Uma divergência com o achado 2 de `RC-T-141`, medida e não silenciada

O achado 2 (menor) acusa a §4.5 de escrever **3.695** sem lastro, apoiado na tabela `Contagens`
do inventário congelado, que diz **3693**. A devolução avisou para **não** "consertar" a §4.5.
**Medi por conta própria, de dentro do bundle, e a §4.5 está certa:** parseando
`bundle/arquivos/research/tarefas/T-141/fontes/arvore-329f324e-pai.txt` com o
`lerInventario()` exportado por `medir-artefatos-citados.js`, o inventário entrega **4.884** caminhos no total e
**3.695** sob `legacy/`.

```bash
node research/tarefas/T-141/outbox/codigo/conferir-reentrega.js   # conferencias 1.0.1-total e 1.0.1-legacy
# -> OK 1.0.1-total   esperado=4884  obtido=4884
# -> OK 1.0.1-legacy  esperado=3695  obtido=3695
```

Quem subconta é a tabela `Contagens` do próprio inventário (linha 42), que perde os **2**
caminhos que o `git` entrega entre aspas por terem `ção` acentuado no basename — os dois
`autocorrelação_longo_alcance.cpp`, escapados em octal. Os dois caminhos **estão** no
inventário — a conferência `1.0.1-aspas` do mesmo programa os conta, e dá **2**;
`lerInventario()` os lê porque descarta a aspa de abertura da linha de diretório.
Isso é defeito de **fonte** do bundle, não da outbox, e por isso a devolução não o alcança:
está registrado como `OP-575` e eu não o toco. **Nada da §4.5 foi alterado nesta reentrega.**

---

## 1. Como a medição foi feita, e qual é exatamente o denominador

### 1.1 Fontes, todas congeladas no bundle

| papel | arquivo | o que é |
|---|---|---|
| população de claims | `fontes-legadas/brain/REGISTRY.md` | as 80 linhas `C-NNN` e suas células `Evidência` |
| árvore de hoje (ii) | `research/tarefas/T-141/fontes/arvore-hoje.txt` | walk do sistema de arquivos em 2026-09-01, **1.898** caminhos |
| árvore do pai (iii) | `research/tarefas/T-141/fontes/arvore-329f324e-pai.txt` | `git ls-tree -r` de `4dcad5c430476578a5aa6779f8776a7ff8592e62` (= `329f324e^`), **4.884** caminhos |

Script: `outbox/codigo/medir-artefatos-citados.js`. Saída bruta:
`outbox/tabelas/medicao-artefatos.json`; tabela por artefato:
`outbox/tabelas/artefatos-citados.tsv`. Nenhum comando desta etapa rodou `git` nem leu o
repositório: a etapa 1 usou o bundle e só o bundle.

Regenerar tudo, da raiz do projeto:

```bash
cd <raiz do projeto>
node research/tarefas/T-141/outbox/codigo/medir-artefatos-citados.js            # relatorio legivel, exit=0, 97 linhas
node research/tarefas/T-141/outbox/codigo/medir-artefatos-citados.js --json > research/tarefas/T-141/outbox/tabelas/medicao-artefatos.json
node research/tarefas/T-141/outbox/codigo/medir-artefatos-citados.js --tsv  > research/tarefas/T-141/outbox/tabelas/artefatos-citados.tsv
node research/tarefas/T-141/outbox/codigo/conferir-reentrega.js               # 16 conferencias, exit=0
```

**Os quatro comandos foram executados nesta reentrega** (node `v26.7.0`): o primeiro sai `exit=0`
(era o defeito D1, §1.0); `--json` e `--tsv` reproduzem os dois arquivos publicados **byte a
byte**, com os `sha256` LF da tabela abaixo. A flag `--tsv` **é nova nesta reentrega** — o
arquivo existia sem gerador (defeito D2, §1.0). O quarto comando também é novo: ele é o
programa que produz os números novos da reentrega, descrito na §1.2.

O script separa `medir()` de `main()` e exporta a interface (`medir`, `cells`, `evidenciaDe`,
`resolver`, `lerInventario`, …) sob `module.exports`, com o `main` guardado por
`require.main === module` — o portão `CODIGO_SEM_INTERFACE` (`OP-482`), que barrou a primeira
tentativa de entrega desta rodada. Quem consumir esta medição numa tarefa seguinte importa
`medir` (ou `tabelaTsv`) sem recopiar o parser. A regeneração foi **conferida por execução**,
e não por afirmação: os comandos acima rodaram nesta reentrega e o `.json` e o `.tsv` saíram
byte a byte idênticos aos publicados. A entrega anterior afirmava exatamente isso sobre o
`.tsv` **sem ter programa que o gerasse** — era o defeito D2, e o gerador que faltava está
agora em `tabelaTsv()`, exportado.

`sha256` dos artefatos desta entrega, sobre os bytes **normalizados para LF** (política
`* text=auto eol=lf` de `.gitattributes`; o valor confere com o que um checkout limpo entrega):

| arquivo | bytes LF | `sha256` (LF) |
|---|--:|---|
| `outbox/codigo/medir-artefatos-citados.js` | 18.672 | `5b394bb13b1e4ccdf8c2a907ff616db19c1added90aab8b6bca94ed184b2dbaa` |
| `outbox/codigo/conferir-reentrega.js` | 6.723 | `3861490a2193c653893fb61c01343b2089f3ab539003d96c7cf6808c7c0285f7` |
| `outbox/tabelas/medicao-artefatos.json` | 61.575 | `0b5c81a75196e0774030cf9de7aa41c76beb1cfdb855556b9cdcf8dc3764c845` |
| `outbox/tabelas/artefatos-citados.tsv` | 4.962 | `abfaa7f1911910a19a64b26eada56a7549849819f9441fb20bf4f55cd234aa5a` |

O `sha256` do `.js` **foi republicado** nesta reentrega: os consertos D1 e D2 mexem nos bytes do
programa. O valor da entrega anterior era `329cfa3c…` sobre 17.314 bytes, e está aqui para que
a substituição seja rastreável, não silenciosa. Os dois digests de **dados**
(`medicao-artefatos.json`, `artefatos-citados.tsv`) são os mesmos de antes, e é isso que
sustenta que nenhum número mudou.

Bundle conferido no aceite (§1 do papel): **44 de 44** fontes congeladas com `frozen_sha256`
idêntico ao recalculado; `contexto.md` e `tarefa.md` batem com `contexto_sha256` e
`tarefa_sha256` de `prova-contexto.md`.

**O denominador de (ii) e (iii) não é "o repositório".** Os dois inventários excluem cinco
prefixos do ledger operacional (`research/tarefas|oportunidades|revisoes|projecoes|linhagens`)
e, no de hoje, também `.git/`, `node_modules/` e `.claude/worktrees/`. A leitura correta é
**"existe hoje fora do ledger operacional"**, nunca "existe hoje". A §7.4 mede o que essa
diferença custa, porque ela é a explicação de uma divergência com `T-139`.

### 1.2 `conferir-reentrega.js` — o programa que confere os números novos

A §6 do papel exige que todo número cite o programa que o produziu. Os números que a reentrega
**acrescentou** (a tabela da §4.4, a recontagem da §1.0.1, a igualdade byte a byte dos dois
artefatos de dados e as duas conferências de D1) saem de
`outbox/codigo/conferir-reentrega.js`. Ele lê **só** `bundle/arquivos/` e a própria outbox, não
roda `git`, e sai `exit=0` apenas se as **16** conferências passarem — `exit=1` se qualquer uma
falhar, para que um número que deixe de valer apareça como falha e não como prosa envelhecida.
Resultado desta reentrega: **16 de 16**.

**Por que um script e não um `node -e` colado aqui, e isto é achado desta rodada:** a primeira
tentativa de publicar a recontagem da §1.0.1 como one-liner usou continuação de linha, e a
barra invertida atravessou o shell e chegou ao `node` **dentro** do JavaScript:
`SyntaxError: Invalid or unexpected token — Expected unicode escape`, `exit=1`. É exatamente a
classe de defeito que a §0.2 do papel manda evitar (*"uma barra perdida por escape muda a
consulta sem produzir erro"*) — aqui produziu erro, e por isso foi pego antes de ir para a
entrega, mas o comando publicado teria sido um comando que não roda. Registrado no cabeçalho
do próprio script.

### 1.3 O controle da exclusão, re-executado com a regex desta medição

A montagem registrou que **0 dos 58** caminhos que ela extraiu caem sob os cinco prefixos
excluídos, e avisou: *"se o executor achar citação com outra extensão, o controle não a
cobre e isso é achado"*. Minha regex é mais larga (não fixa lista de extensões; aceita `+`
no nome) e extraiu **65** tokens em vez de 58.

Re-executei o controle sobre os meus 65: **0 caem sob os cinco prefixos.** A exclusão forçada
pelo teto de contexto não removeu nenhum artefato citado da população. O controle continua
valendo com o denominador maior.

Distribuição de extensões efetivamente citadas — nenhuma fora da lista que o controle da
montagem já cobria:

`py` 30 · `md` 11 · `cpp` 10 · `js` 10 · `exe` 2 · `c` 1 · `cu` 1

---

## 2. As três contagens

### 2.1 Token citado ≠ arquivo

Dois tokens podem nomear o mesmo arquivo: `C-011` cita `np_cm_transition.cpp` e `C-020` cita
`brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp`. Contar tokens
inflaria "artefatos distintos". Fundi um token no outro quando um é sufixo de caminho do
outro — **1 fusão** em 65 tokens. Os números abaixo trazem os dois, com o rótulo explícito.

### 2.2 A tabela

| | tokens | **arquivos distintos** |
|---|--:|--:|
| **(i) citados pelas células `Evidência` dos 80 claims** | 65 | **64** |
| ...destes, **código** | 54 | **53** |
| ...destes, documento (`.md`) | 11 | 11 |

| código — situação | tokens | **arquivos distintos** |
|---|--:|--:|
| **(ii) existe hoje** (fora do ledger operacional) | 2 | **2** |
| **(iii) ausente hoje e presente em `4dcad5c4`** — recuperável | 44 | **43** |
| ausente das duas árvores — **irrecuperável por este commit** | 8 | **8** |
| soma | 54 | **53** |

Para artefato de **qualquer** tipo (código + documento): 64 arquivos distintos, **10** existem
hoje, **47 tokens** são recuperáveis, **8** irrecuperáveis.

### 2.3 Os 2 arquivos de código que existem hoje

| arquivo | resolvido em | claim |
|---|---|---|
| `exp04_parseval_identity.js` | `artigos/10_rh_primorial_obstructions/experiments/exp04_parseval_identity.js` | `C-109` |
| `research/evidencias/omega-paley-exato.c` | caminho exato, idem | `C-081` |

Os dois sobrevivem por motivos diferentes e nenhum por `fontes-legadas/`: o primeiro porque
`artigos/` foi copiado para a raiz em 2026-08-26; o segundo porque foi **reescrito nesta
camada** (`research/evidencias/`), que é a rota que `T-139` §4 já tinha nomeado.

### 2.4 Os 8 irrecuperáveis — perda a registrar, não decisão a tomar

Nenhuma das três opções alcança estes. Não estão na árvore de hoje **nem** em `329f324e^`:

| arquivo | claims que o citam |
|---|---|
| `algebraic_hierarchy.py` | `C-097` |
| `find_cubic_threshold.py` | `C-098` |
| `moeda.exe` | `C-031` |
| `proof_phase1_exhaustive.py` | `C-095` |
| `proof_phase1_n8.py` | `C-095` |
| `test_simpson.exe` | `C-030` |
| `test_srg.py` | `C-096` |
| `verify_fast.py` | `C-098`, `C-099` |

**7 claims** ficam sem lastro conferível por qualquer rota: `C-030`, `C-031`, `C-095`, `C-096`,
`C-097`, `C-098`, `C-099`.

**Limite honesto, herdado do inventário e que não deve ficar implícito:** "irrecuperável" aqui
significa **ausente da árvore de `329f324e^`**. Um artefato que nunca foi versionado, ou que
saiu por um commit anterior a 2026-08-26, cai nesta linha pela mesma medição e por razão
diferente — e este inventário sozinho não as separa. Separar exigiria varrer o histórico
inteiro, que está fora do bundle e fora desta tarefa. Dois dos oito são `.exe`, isto é,
artefato de build: o `README.md` de `fontes-legadas/` §3 registra que 322 dos 349 arquivos não
rastreados de `legacy/` eram exatamente `.pyc`/`.exe`/`.log`/`.aux`/`.out`/`.cnf`, o que torna
"nunca esteve versionado" a explicação mais provável para `moeda.exe` e `test_simpson.exe` —
**provável, não medido**, e a distinção continua aberta.

### 2.5 O custo por claim — o número que a opção (b) paga

| medida | valor |
|---|--:|
| claims no `REGISTRY` | 80 |
| ...que citam ao menos um arquivo | 54 |
| ...que citam ao menos um arquivo de **código** | **49** |
| ...cujo código citado está **todo** fora da árvore de hoje | **47** |
| ...com ao menos um artefato (qualquer tipo) existente hoje | 6 |
| ...com código **irrecuperável** | **7** |
| claims que não citam arquivo nenhum | 26 |

Só **2** dos 49 claims que citam código têm algum código em disco: `C-081` (parcialmente — dos
três que cita, um existe) e `C-109`.

---

## 3. As três opções, com custo e consequência

Sem prejulgar. Os números de volume abaixo saem do mesmo inventário do pai:
**3.695** arquivos sob `legacy/` em `4dcad5c4`, dos quais **1.582** são código
(`py` 757 · `js` 430 · `cpp` 319 · `c` 49 · `cu` 24 · `sh` 2 · `h` 1).

### (a) Recuperar tudo para pasta declarada

| eixo | medida |
|---|---|
| volume | **1.582** arquivos de código — **37×** o conjunto citado |
| cobertura | cobre os 43 recuperáveis e mais 1.539 que **nenhum claim cita** |
| linhas de manifesto se entrar em `propriedade.md` | ~1.582 novas, contra 630 hoje — o manifesto **triplica** e passa a ser majoritariamente código |
| depende de | `T-136` (portão de `hash_legado`), porque cada linha carrega `origem_legada`/`hash_legado` |
| consequência | a distinção "arqueologia × arquivo de trabalho" some para todo o código legado; e `propriedade.js` passa a exigir 1.582 arquivos vivos para sempre — **exatamente a amarração que `OP-414` desfez** ao criar `fontes-legadas/` (o `README.md` dela: "as 630 linhas do manifesto exigiam a árvore legada viva para sempre") |

### (b) Não recuperar

| eixo | medida |
|---|---|
| volume | zero |
| custo, lado dos claims | **47 claims** cujo código citado está todo fora da árvore; a linguagem de asserção de `PROP-LINGUAGEM-ASERCAO` avalia o resto |
| custo, lado dos pareceres | **10 pareceres fechados** (48% dos 21 que citam código) com ao menos um arquivo fora da árvore — `OP-545`, **não remedido aqui**, nomeadamente `RC-C-020`, `RC-C-043`, `RC-C-097`, `RC-T-032` |
| trabalho obrigatório | reescrever as células `Evidência` afetadas (§5) — decidir não recuperar **não** autoriza deixar o registro afirmando o que não vale |
| consequência | "regenerável por terceiro" vira "recuperável por arqueologia de commit" para 51 dos 53 artefatos de código. É a mesma degradação que `fontes-legadas/` foi criada para eliminar, segundo o README dela |

### (c) Recuperar só o que algum claim cita

| eixo | medida |
|---|---|
| volume | **43** arquivos — 2,7% do conjunto de (a) |
| cobertura | todos os claims recuperáveis; **não** alcança os 8 irrecuperáveis nem os 7 claims da §2.4 |
| linhas de manifesto | ~43, contra ~1.582 de (a) |
| custo escondido | **20 dos 44 tokens não dizem qual arquivo são** (§4.4) |
| consequência | o registro volta a ter lastro em disco para 47 dos 49 claims que citam código, e a fronteira do que é "arquivo de trabalho" passa a ser *"foi citado como evidência"*, que é um critério legível |

**A contagem do item 1 responde a pergunta que a opção (c) fazia:** a diferença entre (a) e (c)
importa, e muito. 1.582 contra 43 não é ajuste de escopo, é outra decisão.

---

## 4. Anomalias — reportadas antes de interpretar (§7 do papel)

### 4.1 Três linhas do `REGISTRY` quebram a leitura por índice de coluna

**Esperado:** toda linha de claim tem 5 células (`ID | Claim | Status | Evidência | Data`).
**Observado:** `C-020` tem 6, `C-082` tem 7, `C-046` tem 7.
**Por que é estranho:** as três trazem `|` **não escapado dentro** de uma célula —
`q | N_p` em `C-020`, `|Cand_k|` em `C-082`, `|π-li|` em `C-046` — e cada um cria uma célula a
mais, deslocando todas as colunas seguintes.

**O teste que separa bug de fenômeno, e o resultado:** li a coluna das duas formas. Por índice
fixo, `src/e2e_excess_multiscale.js` — **o único artefato de `C-082`** — desaparece inteiro, e
metade da célula de `C-020` (com `research/entregas/T-009-c-020.md`) se perde. Ancorando na
célula de **status**, que é reconhecível por valor e única na linha, as três voltam. A primeira
versão deste script lia por índice e publicou 63 tokens; a corrigida publica 65. **Os números
desta entrega são os da leitura ancorada.**

O parser canônico `lib/registry-parser.js` (transcrito integral em `bundle/instrucoes.md`)
**não** cai nessa: ele já localiza a célula de status por valor e exige que seja única. O risco
é para qualquer leitor novo que assuma 5 colunas — e este executor foi um deles por uma rodada.
Registrado como oportunidade em `outbox/propostas.md`.

### 4.2 `fontes-legadas/` não tem 1 arquivo de código. Tem 5 — e 0 declarados

A tarefa listou entre *"o que já está medido, e não precisa ser remedido"*:
*"`fontes-legadas/` tem **1** arquivo de código"*. Não remedi por iniciativa própria; o número
caiu do inventário congelado enquanto eu dimensionava a opção (a), e diverge.

**Medido no `arvore-hoje.txt`, 5 arquivos de código sob `fontes-legadas/`:**

```
fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_detrended.cpp
fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp
fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp
fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/hecke_ap.js
fontes-legadas/labs/sato_tate_vertical_cliques/validacoes/auditoria_classificacao_quadratica_c4_gamma.py
```

Os cinco têm equivalente sob `legacy/` em `4dcad5c4` (5 de 5 conferidos), então são cópias, não
arquivos novos. **Nenhum dos cinco aparece em `propriedade.md`** (0 ocorrências por busca de
basename, cada um), e **nenhum é citado por claim** — logo a §2 não muda.

O que muda é a premissa. A tarefa justificava o 1 assim: *"Ela preservou as 547 origens
DECLARADAS..., que são documentos; código nunca esteve declarado, então não foi copiado"*.
Medindo a coluna `Origem legada` das **630 linhas** do manifesto: **630 apontam para `.md`** e
**0 para código**. A premissa "código nunca esteve declarado" está **certa** — mais forte do que
a tarefa dizia, porque o número é 0 e não 1. A conclusão "então não foi copiado" está **errada**:
cinco foram.

### 4.3 `fontes-legadas/` carrega 157 arquivos não declarados

Consequência direta da anterior, e material para a opção (a). Cruzando o inventário com o
manifesto:

| medida | valor |
|---|--:|
| origens distintas declaradas em `propriedade.md` | 547 |
| ...ausentes do disco | **0** |
| arquivos presentes em `fontes-legadas/` | **704** |
| presentes e **não declarados** | **157** |

Os 157 por extensão: `md` 69 · `png` 42 · `pdf` 23 · `txt` 16 · `cpp` 3 · `html` 2 · `js` 1 ·
`py` 1.

O portão de `propriedade.js` continua íntegro — as 547 declaradas estão todas lá. Mas
*"cópias byte a byte das 547 origens"*, na primeira linha do `README.md`, descreve 547 de 704
arquivos. **"Pasta declarada" já não é, na prática, uma pasta só de declarados** — o que
enfraquece o argumento de que recuperar código exigiria necessariamente entrar no manifesto.

### 4.4 45% dos "recuperáveis" não dizem qual arquivo recuperar

O achado com maior efeito sobre a decisão, e nenhuma das três opções o previa.

A célula `Evidência` quase sempre cita **só o basename** (`schoof_256.py`), não o caminho. Para
resolver contra a árvore do pai é preciso casar por basename — e o legado tem homônimos:

| dos 44 tokens de código recuperáveis | |
|---|--:|
| resolvem para **um** caminho em `4dcad5c4` | **24** |
| resolvem para **2 ou 3** caminhos — qual deles a medição usou não está registrado | **20** |

Exemplos:

```
06_central_binomial_factorization.py  (C-091)  ->  2 candidatos
    legacy/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/06_central_binomial_factorization.py
    legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/06_central_binomial_factorization.py

v58_kangaroo_glv.cu                   (C-065)  ->  3 candidatos
    legacy/brain/propostas_arquivadas/P-004_motor_v58_estado_atual/v58_kangaroo_glv.cu
    legacy/engenharia/bitcoin_puzzle/puzzle135/codigo/v58_kangaroo_glv.cu
    legacy/engenharia/bitcoin_puzzle/puzzle135/v58_kangaroo_glv.cu
```

**O que está medido, e o que não está — corrigido na reentrega de 2026-09-03 (achado 1 de
`RC-T-141`, severidade maior).** A versão anterior desta seção escrevia *"um deles é uma
proposta arquivada; o outro, o código em uso"*, o que afirma **bytes diferentes** entre os
candidatos. Essa afirmação não tinha medição atrás e **não era mensurável de dentro do
bundle**: o inventário do pai foi congelado por `git ls-tree -r --name-only` (o comando está
no cabeçalho de `fontes/arvore-329f324e-pai.txt`), isto é, 4.884 **nomes** e zero informação
de conteúdo. Remedi o que dava para medir:

| medida, sobre os 20 tokens ambíguos | valor |
|---|--:|
| exatamente **1** candidato sob `legacy/brain/propostas_arquivadas/` e o resto fora | **18** |
| **nenhum** candidato sob `legacy/brain/propostas_arquivadas/` | **2** (`deep_generic.js`, `np_cm_transition.cpp`) |
| todos os candidatos sob `legacy/brain/propostas_arquivadas/` | 0 |
| sequências hexadecimais de 40–64 caracteres no inventário do pai | **2**, e as duas são os SHAs dos commits no cabeçalho |
| ocorrências de `sha256`, `md5`, `blob` ou `size` no inventário do pai | **0** |

Programa que gera as cinco linhas: `outbox/codigo/conferir-reentrega.js` (§1.2), conferências
`4.4-*` (sete no total: as cinco linhas, mais o denominador de 20 e a lista dos 2). Denominador: os **20** tokens de código ausentes hoje, presentes no pai e com mais de
um candidato de basename no inventário do pai — a mesma população que a tabela acima conta.

**A explicação rival não está excluída e é mais barata:** arquivar é copiar, e em 18 dos 20 o
padrão é exatamente um candidato dentro de `propostas_arquivadas/` e o resto fora. Se forem
cópias, a ambiguidade é **nominal** — dois nomes, um conteúdo — e recuperar "o errado" traz os
mesmos bytes. A §4.2 desta mesma entrega aceita duplicação-como-cópia quando mede os cinco
arquivos de `fontes-legadas/`, e coerência exige aceitá-la aqui também. Nos outros **2** a
história "arquivada × em uso" não se sustenta nem nominalmente: nenhum dos candidatos está sob
`propostas_arquivadas/`.

**O que sobrevive, e é o que a decisão usa:** a célula `Evidência` nomeia só o basename, e o
commit contém 2 ou 3 arquivos com esse nome — logo **a célula não identifica um arquivo**, e
qual deles produziu a evidência **não está registrado**. Isso é contagem de nomes, medida no
inventário, e não depende do conteúdo. O que **não** sobrevive é a inferência de que recuperar
por basename traria bytes diferentes: para isso o ramo (a) do critério de morte teria de
disparar, e decidir se ele dispara exige comparar blobs no commit — `git`, fora da etapa 1.
**Fica declarado como indeciso**, não como medido.

Isto não é hipótese: `README.md` §4.2 de `fontes-legadas/` **já mediu a mesma doença** noutro
documento — *"os links do próprio README já estão quebrados hoje, antes de qualquer exclusão…
Restaurar do git seguindo os caminhos do README não acha nada"* — e o conserto lá foi publicar
a tabela de caminhos reais, um a um. Para o `REGISTRY` essa tabela não existe.

### 4.5 Dois commits diferentes são citados como "o ponto de recuperação"

`README.md` §4.2 de `fontes-legadas/` manda `git show f3d90fe:legacy/...` e chama `f3d90fe` de
*"`HEAD` de 2026-08-26, o último commit conferido com `legacy/` ainda na árvore"*. A tarefa e o
inventário desta rodada usam `329f324e^` = `4dcad5c430476578a5aa6779f8776a7ff8592e62`.

**Concordam no conteúdo, e isso é conferível de dentro do bundle:** o README afirma que
`legacy/` tinha 4.043 arquivos, **3.695 rastreados**; o `git ls-tree` de `4dcad5c4` lista
exatamente **3.695** caminhos sob `legacy/`. **Se os dois SHAs são o mesmo commit, o bundle não
decide** — `git rev-parse` está fora da etapa 1. Quem escrever o texto da §5 tem de fixar **um**
SHA por extenso e não misturar as duas formas curtas.

### 4.6 O `REGISTRY` não declara digest de artefato nenhum

`0` ocorrências de `sha256` ou `md5` no arquivo inteiro; `0` sequências hexadecimais de 40–64
caracteres. Nenhuma célula `Evidência` fixa os bytes do que cita.

Isto tem consequência formal sobre o próprio critério de morte, e está na §7.1.

---

## 5. Se a opção (b) for escolhida: o texto exato das células

O ramo (c) do critério de morte exige isto, e exige mesmo que a decisão seja outra — porque
enquanto a recuperação não acontece, as células continuam afirmando o que não vale. Três
modelos, um por situação medida. `<SHA>` é o commit por extenso que a §4.5 manda fixar antes
de escrever.

**Modelo 1 — código recuperável, caminho único no commit (24 tokens).**

> `` `<caminho real em legacy/>` — **fora da árvore de trabalho desde `329f324e` (2026-08-26).**
> Não é regenerável a partir do repositório; recuperável por
> `git show <SHA>:<caminho real em legacy/>`. Isto é arqueologia de commit, não evidência
> regenerável por terceiro. O registro não declara `sha256` deste artefato (medido em `T-141`):
> quem recuperar tem de publicar o digest dos bytes obtidos. ``

**Modelo 2 — código recuperável, caminho ambíguo (20 tokens).**

> `` `<basename>` — **fora da árvore de trabalho desde `329f324e` (2026-08-26).**
> ⚠️ **Caminho não decidido:** esta célula nomeia só o basename, e `<SHA>` contém **N** arquivos
> com esse nome (`<caminho 1>`, `<caminho 2>`…). Qual deles produziu esta evidência **não está
> registrado** (medido em `T-141`). Enquanto não for decidido, a célula não identifica um
> artefato. ``

O modelo 2 afirma **só** o que está medido — a célula nomeia um basename com N candidatos, e
qual deles produziu a evidência não está registrado. Ele **não** afirma que os candidatos
guardam bytes diferentes: a §4.4 declara isso indeciso. Se o teste de blobs do passo 2 da §6.2
mostrar que os candidatos são cópias, estes 20 passam a comportar o **modelo 1** e o aviso sai.

**Modelo 3 — irrecuperável (8 arquivos, 7 claims).**

> `` `<nome citado>` — **não existe na árvore de trabalho nem em `<SHA>` (`329f324e^`)**, medido
> em `T-141` contra o `git ls-tree` completo daquele commit. Não é recuperável por este commit;
> se existiu, saiu antes de 2026-08-26 ou nunca foi versionado. **A evidência desta célula não é
> conferível hoje por nenhuma rota.** Perda registrada, não suprimida. ``

Três decisões deliberadas nos modelos, cada uma com motivo:

1. **o commit é nomeado por extenso, não pela forma `329f324e^`.** `agente-cientifico.md` §6.5:
   no Windows o `cmd.exe` come o `^` e `SHA^:arquivo` vira `SHA:arquivo` com `exit=0`,
   fabricando um "antes" idêntico ao "depois". Uma célula que ensina a forma frágil ensina o bug;
2. **o texto diz o que a evidência deixou de ser**, não só onde ela está. "Vive no histórico do
   git" sem qualificação continua parecendo evidência conferível. A frase que carrega a
   informação é *"arqueologia de commit, não regenerável por terceiro"* — que é a distinção que
   o próprio `README.md` de `fontes-legadas/` usa;
3. **o modelo 2 existe porque o modelo 1 mentiria em 20 casos.** Escrever "recuperável por
   `git show <SHA>:<basename>`" onde há três candidatos publica um comando que não funciona e
   uma certeza que não existe.

**O que estes modelos NÃO fazem, e é limite e não omissão:** não mexem no `Status` do claim. Um
claim `✅` cujo lastro virou arqueologia continua `✅` depois desta reescrita. Se isso deve
mudar é rito de parecer sobre cada claim — não é desta tarefa, e a tarefa proíbe alterar célula
do `REGISTRY` aqui de qualquer modo.

---

## 6. Recomendação

**(c), com a execução condicionada, e (b) aplicado já ao que (c) não alcança.**

Não é decisão: é recomendação sustentada pelas contagens. Quem decide é o dono; quem promove
qualquer coisa daqui é o `revisor-integrador`.

### 6.1 O que sustenta

**Contra (a):** 1.582 contra 43 é 37×, e 1.539 desses arquivos não são citados por claim
nenhum. Pior, (a) reintroduz o defeito que `OP-414` acabou de remover: se as linhas entrarem em
`propriedade.md`, `propriedade.js` passa a exigir 1.582 arquivos vivos para sempre — e o
`README.md` de `fontes-legadas/` diz, com todas as letras, que foi essa amarração (com 630
linhas) que impediu a exclusão de `legacy/` até 25/ago. **Multiplicar por 2,5 uma amarração que
acabou de ser desfeita precisa de argumento que a contagem não dá.**

**Contra (b) puro, pesando os dois lados como a emenda exige:** 47 claims perdem o código
citado, **e** 10 pareceres fechados perdem lastro conferível por terceiro (`OP-545`, não
remedido aqui). Os dois custos são o mesmo mecanismo — "regenerável" virando "arqueológico" —
e é exatamente o que `fontes-legadas/` foi criada para impedir. Recomendar (b) sozinho seria
aceitar, para 51 artefatos, a degradação que o projeto pagou uma migração inteira para evitar.

**A favor de (c):** cobre 47 dos 49 claims que citam código por 2,7% do volume de (a), e a
fronteira que ela desenha — *"é arquivo de trabalho o que foi citado como evidência"* — é
legível e verificável por qualquer terceiro contra o `REGISTRY`.

### 6.2 Como, na ordem em que as dependências permitem

1. **Aplicar o modelo 3 da §5 aos 8 irrecuperáveis, agora.** Não dependem de decisão nenhuma:
   nenhuma opção os alcança, e hoje 7 claims afirmam evidência que não existe em rota alguma.
   É o ramo (c) do critério de morte na sua forma mais crua;
2. **Antes de recuperar os 20 ambíguos, compare os blobs dos candidatos — verificação barata,
   não portão.** Rebaixado na reentrega de 2026-09-03 (achado 1 de `RC-T-141`): a versão
   anterior deste passo dizia que sem desambiguar *"o ramo (a) do critério de morte dispara"*,
   e isso pressupõe bytes divergentes, que a §4.4 agora declara **não medido e não mensurável
   de dentro do bundle**. O teste que decide é uma linha por token —
   `git rev-parse <SHA>:<caminho 1>` contra `<caminho 2>`, comparando os hashes de blob que o
   próprio git já guarda — e ele reduz os 20 a dois casos: **blobs iguais**, e aí a ambiguidade
   é nominal, qualquer candidato serve e o **modelo 1** basta; **blobs diferentes**, e aí a
   desambiguação é obrigatória por claim e vale o **modelo 2**. Enquanto o teste não rodar, o
   modelo 2 é a escrita conservadora — ele afirma o que está medido (a célula não identifica um
   arquivo) e não afirma divergência de conteúdo. **Não trate este passo como pré-requisito de
   arquitetura**: 20 chamadas de `git rev-parse` custam segundos e podem esvaziá-lo inteiro;
3. **Recuperar os 24 de caminho único** — mas só **depois** de `T-136` fechar, porque cada linha
   carrega `origem_legada`/`hash_legado` e o portão está em decisão paralela. O item 4 da própria
   tarefa já proíbe executar aqui;
4. **Publicar o `sha256` de cada arquivo recuperado no ato**, já que o `REGISTRY` não declara
   nenhum (§4.6). Sem isso a recuperação não é conferível por quem vier depois.

### 6.3 O que a recomendação deixa em aberto — nomeado, não escondido

- **Qual pasta.** Não recomendo `fontes-legadas/`: o `README.md` dela declara ser cópia das
  origens do manifesto, e código nunca foi origem declarada (0 de 630). Mas a §4.3 mede que ela
  **já** carrega 157 não declarados, 5 deles código — então a fronteira que eu invocaria para
  recusá-la já está furada na prática. **Esta contradição é real e eu não a resolvo:** decidir a
  pasta exige decidir antes o que `fontes-legadas/` é, e isso não é desta tarefa;
- **Se entra no manifesto.** Depende de `T-136` e do que ele decidir sobre `hash_legado`;
- **Os 7 claims da §2.4** ficam com evidência não conferível **permanentemente**. Se isso deve
  rebaixar o `Status` deles é rito de parecer, não arquitetura;
- **A separação entre "nunca versionado" e "removido antes de 26/ago"** dentro dos 8 (§2.4);
- **Se algum dos 51 ausentes tem cópia dentro de bundle congelado** de outra tarefa. Fora do
  denominador desta medição por exclusão declarada, e a §7.4 mostra que **existe** ao menos um
  caso. Cópia em bundle congelado é imutável e pertence a outra tarefa — se conta como "existe"
  é decisão que ninguém tomou.

---

## 7. Veredito ramo a ramo, e o que o critério de morte não conseguiu medir

### 7.1 Ramo (a) — RECUPERAR OUTRA COISA: **não disparou, e não podia disparar**

O ramo diz: *"se a decisão for recuperar e algum arquivo recuperado não bater com o digest que
o registro declarava para ele, a tarefa FALHA"*. Não disparou por duas razões independentes, e
a segunda é achado:

1. o item 4 da tarefa **proíbe recuperar** nesta rodada, então não há arquivo recuperado;
2. **o registro não declara digest para artefato nenhum** (§4.6: zero `sha256`, zero `md5`, zero
   hexadecimais de 40–64 caracteres no `REGISTRY` inteiro). Mesmo que a recuperação
   acontecesse, não existiria o valor contra o qual comparar.

Isto não é tecnicalidade. O ramo (a) foi escrito supondo uma âncora que não existe, e a
proteção que ele pretendia dar **não existe hoje**. Quem executar a recuperação precisa de um
critério diferente: comparar contra o **blob do git no commit nomeado**, e publicar o digest no
ato — porque o registro não tem o que conferir. Está na recomendação §6.2 item 4.

### 7.2 Ramo (b) — DECISÃO SEM NÚMERO: **não disparou**

As três contagens estão na §2 com lista de IDs, denominador declarado (§1.1), controle
re-executado (§1.3) e script regenerável. A recomendação da §6 é sustentada por elas — 37×,
2,7%, 47 claims, 10 pareceres, 20 ambíguos — e não por preferência.

### 7.3 Ramo (c) — DEIXAR A CÉLULA MENTINDO: **não disparou**

A §5 traz o texto exato, em três modelos, um por situação medida. O modelo 3 é recomendado para
aplicação imediata **independentemente** da opção escolhida, porque os 8 irrecuperáveis não têm
opção que os alcance.

---

## 7.4 Uma divergência com `T-139` que eu não fecho

`T-139` §2 publicou **9 de 80** claims citando artefato que existe. Eu meço **6**. As duas
medições cruzam o mesmo `REGISTRY`, e a diferença **não** é de arredondamento.

| | `T-139` | esta medição |
|---|--:|--:|
| claims com artefato existente | 9 | **6** |
| claims citando artefato ausente | 42 | **48** |
| claims sem artefato citado | 29 | **26** |
| total | 80 | 80 |

**A causa mais provável está identificada e é do meu lado:** `T-139` procurou *"por nome de
arquivo em todo o repositório"*; meu denominador exclui os cinco prefixos do ledger operacional
(§1.1). E o próprio `T-139` §3 nomeia um caso que cai exatamente aí:
`c5_frobenius_verify.js` está *"só dentro de um bundle congelado de `T-075`"* — isto é, sob
`research/tarefas/`, fora do meu inventário. Na minha tabela ele aparece como
`recuperavel_do_pai`, não como existente.

**Não fecho porque não posso:** confirmar exigiria varrer `research/tarefas/` inteira, que está
fora do bundle por exclusão declarada e por teto de contexto. O que afirmo é o que medi:
**6 claims têm artefato existente fora do ledger operacional**, e a diferença para 9 é
consistente com cópias dentro de bundles congelados.

**E a distinção importa para a decisão, não é contabilidade:** um arquivo que só existe dentro
do bundle congelado de outra tarefa **não é arquivo de trabalho**. É imutável por construção,
pertence ao registro de outra tarefa, e ninguém pode rodá-lo, corrigi-lo ou versioná-lo ali. Se
`c5_frobenius_verify.js` conta como "existe", a opção (b) parece mais barata do que é. Pela
leitura conservadora — a que não promove — ele **não** conta, e é por isso que a §2 o classifica
como recuperável e não como existente.

---

## 8. Limites desta medição

- **Uma leitura, uma fotografia, sem método independente.** R2. Os inventários foram congelados
  em 2026-09-01 por outra rodada (minha, como montador); esta etapa não os reconferiu contra o
  disco, e não podia;
- **A classificação "código" é minha**, por extensão (`EXT_CODIGO` no script). `.md` ficou fora,
  inclusive `TEOREMA_COMPLETUDE.md`, que 6 claims citam como evidência principal e que está fora
  da árvore de hoje. Se o dono considerar documento-de-prova como artefato a recuperar, a
  contagem de (c) sobe de 43 e a lista está no `.tsv`;
- **Resolução por basename é mais fraca que por caminho**, e a §4.4 mede exatamente quanto:
  20 dos 44 são ambíguos. Os 24 "únicos" são únicos **neste inventário**, que exclui cinco
  prefixos — um homônimo sob `research/tarefas/` não apareceria;
- **Se os candidatos homônimos guardam bytes iguais ou diferentes está INDECISO**, e é o limite
  mais consequente desta entrega (achado 1 de `RC-T-141`, consertado na reentrega de
  2026-09-03). O inventário do pai é `--name-only`: 4.884 nomes, **0** ocorrências de `sha256`,
  `md5`, `blob` ou `size`. Medir a divergência exige comparar blobs no commit, isto é `git`, que
  a etapa 1 não roda. A entrega anterior afirmava a divergência (*"um é proposta arquivada, o
  outro o código em uso"*) **sem essa medição**, e a afirmação foi retirada. A rival — arquivar
  é copiar, logo são cópias e a ambiguidade é nominal — **não está excluída** e é compatível com
  o padrão medido (18 dos 20 com um candidato sob `propostas_arquivadas/` e o resto fora). O
  teste que decide custa 20 chamadas de `git rev-parse` e está no passo 2 da §6.2. Se a rival
  vencer, os 20 passam do modelo 2 para o modelo 1 e o aviso sai de 20 células;
- **`.claude/worktrees/` está fora do inventário de hoje** (11.015 arquivos). Um artefato que
  existisse **só** lá contaria como ausente aqui. Worktree é cópia de trabalho, não árvore
  canônica, mas o limite é real e não medido;
- **`OP-545` não foi remedida.** Os "10 pareceres fechados" da §3 e da §6.1 vêm da emenda da
  tarefa, não desta medição. Só reproduzi o que já estava escrito;
- **A §4.5 não decide se `f3d90fe` e `4dcad5c4` são o mesmo commit.** Concordam em 3.695
  arquivos, o que é forte, mas identidade de SHA exige `git`, que a etapa 1 não roda.

---

## 9. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim.**

**A estrutura abstrata:** *um registro que cita evidência por nome curto sobrevive enquanto a
árvore é única; quando a árvore se ramifica ou é podada, o nome curto deixa de identificar um
objeto — e a perda não aparece como erro, aparece como uma citação que continua parecendo
válida.* Os 20 ambíguos da §4.4 não quebraram quando `legacy/` foi excluída: **eles já eram
ambíguos**, e a exclusão só tirou o disco que fazia a ambiguidade não doer.

**Frentes candidatas, e por que cada uma:**

1. **`propriedade.md`** — já resolvido, e serve de controle positivo: ele cita por caminho
   completo **e** `hash_legado`, e por isso as 547 origens estão 547/547 presentes (§4.3). É a
   mesma classe de registro com a doença curada, e mostra que a cura é caminho + digest;
2. **as células `Evidência` de `research/entregas/`** — mesma forma de citação, mesma exposição.
   Custo de testar: baixo, o script desta tarefa aponta para outra raiz;
3. **`research/revisoes/`** — `OP-545` já mediu a incidência (10 de 21) sem medir a
   **ambiguidade**, que é o eixo novo daqui. Custo: baixo, mesma receita.

**Custo real de testar:** o script `medir-artefatos-citados.js` é ~250 linhas e leva segundos;
o caro é congelar o inventário do commit-alvo, que já existe.

**Risco de falsa analogia, e ele é concreto:** o `REGISTRY` é um documento legado de origem
única, escrito à mão em maio. `research/entregas/` nasceu sob rito, com ferramenta que confere
caminho. Encontrar 45% de ambiguidade aqui **não prediz** taxa parecida lá — a hipótese que
transfere é *"meça a ambiguidade, não só a ausência"*, não o número. Transferência gera
hipótese, não prova.
