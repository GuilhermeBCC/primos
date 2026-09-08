---
id: T-173-gerador
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-173
ator: agente-2
papel: agente-cientifico
criado_em: 2026-09-08
atualizado_em: 2026-09-08
---

# T-173 — o instrumento, publicado

Esta pasta existe porque a primeira entrega de `T-173` **não a tinha**, e o integrador
derrubou a entrega por isso: `AGENTS.md` §2.5 condição 1 (artefato regenerável) e
`revisor-integrador.md` §1 item 1 — *"número produzido por computação exige o programa que
produziu o número"*. A entrega publicava as saídas e não os programas.

**O ramo escolhido é o forte: publicar.** O ramo alternativo legítimo era declarar
`gerador_original: ausente` como limite, e ele foi rejeitado por uma razão medida, não por
gosto: o número que nenhum caminho independente re-derivou é o **denominador** —
`citacoes_ocorrencias 69` / `citacoes_distintas 61`. `RC-T-173` refez `80`/`72` com parser
próprio e conferiu as 69 linhas **já publicadas** do CSV, mas não refez a **extração** das
citações a partir do `REGISTRY`; e falso negativo de extração é exatamente a doença que esta
entrega acusa em `329f324e`. Sem o extrator publicado, o denominador ficava sem programa.

Todos os arquivos `.js` e `.json` desta pasta são **cópia byte a byte** do que rodou. Nenhum
foi reescrito, limpo ou reformatado para publicação. Conferido em `2026-09-08T13:25:44Z`:
`cmp` byte a byte contra o scratchpad deu `IDENTICO` para os oito. sha256:

```
63883c99560f4e21b8a9d954f2ae7e3f662bfec3ef32d31fcc243a58ff8d3740  censo.js
10f0a99507b24489f6dec24610f76ae93ea1687537c9278c3ee0163c4d52694b  atrib.js
90f9b79f8e186147f2c3166214890309f8610eedc1ebb93f1d92c471f26415f4  derivados.js
d1d58498d12e2f60607c04f8fbfa377c27dcd67a51c2090cd806047566ab0471  derivados2.js
211cd738b3e7dd56d4641be9c1fe920d6fe6ca664e79058e0c08a32d336fd36e  gerar.js
e69e154580476f443cbdcef361839cb140f955229f3daed8d6de1117fd0aab43  portao.js
0ba5ce77f5c33a5541fb298a8419c99b7ea5d35b591421dbb7932a28480d82d2  censo.json
9289dff2e3e6e17b9721cfffde106c00162c45ed30aeade50f83467783c7c30e  manifesto-teste.md
```

`dumps.sh` é o único arquivo **novo**: os três dumps de entrada tinham sido produzidos por
comandos de shell soltos, e escrevê-los num script é o que fecha a cadeia. Ele foi
**executado e conferido** (seção 3), não apenas escrito.

## 1. O que produz cada número publicado

| arquivo | produz | onde o número aparece |
|---|---|---|
| `dumps.sh` | `tree.txt`, `tree_claude.txt`, `histdump.txt` | `censo.md` §2 (`wc -l` = 13714 e 11019 nos dumps originais, reconferido `2026-09-08T13:29:53Z`; `rev-list --all --count` = 1054 [relato: `censo.md` §2, medido na corrida original]) |
| `censo.js` | `censo.json` + o resumo impresso | `censo.md` §1, §1.1, §3, §3.1, §5; `resultado.md` §1 |
| `gerar.js` | `censo.csv` e as tabelas de `censo.md` §8 | `censo.md` §8, `censo.csv` inteiro |
| `atrib.js` | atribuição das recuperáveis por commit | `censo.md` §4, `resultado.md` §2 |
| `derivados.js` | agregados por claim | `censo.md` §1, §3 |
| `derivados2.js` | basename nu vs caminho; irrecuperáveis por extensão | `censo.md` §5, §6.1 |
| `portao.js` + `manifesto-teste.md` | saída literal do portão e a contraprova de hash zerado | `pedido.md` §4, §5, §5.1 |

## 2. Como rodar, na ordem

Da **raiz do repositório**, com `<S>` um diretório de trabalho **fora** do repositório:

```sh
sh research/tarefas/T-173/outbox/gerador/dumps.sh <S>
cp research/tarefas/T-173/outbox/gerador/censo.js <S>/
node <S>/censo.js <S> <S>/censo.json      # imprime o resumo e o controle positivo
cp research/tarefas/T-173/outbox/gerador/{atrib,derivados,derivados2}.js <S>/
node <S>/atrib.js ; node <S>/derivados.js ; node <S>/derivados2.js
```

`censo.js` recebe o diretório dos dumps como `argv[2]` e o JSON de saída como `argv[3]`;
`atrib.js`, `derivados.js` e `derivados2.js` leem `censo.json` do **próprio diretório**
(`__dirname`), então precisam ficar ao lado dele. `censo.js` chama `git cat-file -e` uma vez
por candidato, então tem de rodar com a raiz do repositório como diretório corrente.

O portão é independente dos dumps:

```sh
node research/tarefas/T-173/outbox/gerador/portao.js
```

**Três atritos, declarados em vez de escondidos:**

1. `portao.js` e `gerar.js` trazem a raiz do repositório **hardcoded** em
   `const REPO = "C:\\Users\\guilh\\projects\\javascript\\primos"`. Em outra máquina é uma
   linha a trocar em cada um. Ficou hardcoded porque é o byte que rodou;
2. `portao.js` espera a raiz de teste já montada em `<dir-do-script>/raiz-teste/` com o
   `.cpp` no caminho relativo que a linha declara. Montar é um comando:
   `mkdir -p <raiz>/fontes-legadas/brain/codigo/pesquisas/ponte_mat_cs/codigo && git show 329f324e~1:legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp > <raiz>/fontes-legadas/.../auditoria_r_crivo.cpp`.
   Ele **escreve** `manifesto-teste.md` ao lado de si mesmo — publicado aqui é o arquivo que
   ele gerou na corrida original;
3. **`gerar.js` escreve dentro de `outbox/censo-citacoes-registry/`.** Rodá-lo sobrescreve
   `censo.csv`. Quem for auditar deve trocar a constante `OUT` para um diretório próprio, ou
   aceitar que está reescrevendo a entrega.

## 3. A reexecução, feita, e o que ela mudou

O dono avisou que os números podiam mudar porque o `REGISTRY` e o repositório se moveram.
**Mudaram, e a mudança é inteiramente auto-contaminação da própria entrega.** Três corridas,
todas em `2026-09-08`:

Tamanho das três populações, saída literal de `wc -l` mais `git rev-list --all --count`,
`2026-09-08T13:29:53Z` e `13:30:24Z`:

```
--- dumps ORIGINAIS (os que produziram os numeros publicados) ---
tree.txt original        : 13714
tree_claude.txt original : 11019
--- dumps de HOJE ---
tree.txt hoje            : 13804
tree.txt hoje sem outbox : 13789
histdump hoje            : 36919
histdump hoje sem outbox : 36912
rev-list --all --count   : 1060
novos vs original (sem outbox): 75
```

O `rev-list --all --count` da corrida original era `1054` [relato: `censo.md` §2, medido lá].

| corrida | população | resultado |
|---|---|---|
| **publicada** | árvore de `12:40Z`, antes de a `outbox` existir | `presente 12 / recuperavel 48 / irrecuperavel 9`; recuperáveis em **1** commit (`329f324e`, 41 distintas) |
| **reexecução crua**, `13:26:17Z` | árvore e histórico de hoje, inteiros | **1 divergência em 69**: `C-043 auditoria_r_crivo.cpp` vira `presente` |
| **reexecução limpa**, `13:28:09Z` | árvore e histórico de hoje **menos** os caminhos sob `research/tarefas/T-173/outbox/` | **0 divergências**, campo a campo, nas 69 linhas × 6 campos; `resumo identico? true` |

### 3.1 A divergência, explicada

A entrega gravou `outbox/restauracao-auditoria-r-crivo/auditoria_r_crivo.cpp` às `09:42` (BRT)
e o hook de autocommit o commitou às `09:51:37` (BRT) como
`ca46a419b8b2c5ffa301950ffec199b1680baad0` (`git log -1`, lido `2026-09-08T13:27:44Z`). A
partir daí o basename `auditoria_r_crivo.cpp` casa **na árvore** e **no histórico** por um
caminho que é a saída do próprio instrumento. Numa reexecução crua:

```
C-043|auditoria_r_crivo.cpp
  publicado: 329f324e6dfcb…  legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp
  reexec   : ca46a419b8b2c…  research/tarefas/T-173/outbox/restauracao-auditoria-r-crivo/auditoria_r_crivo.cpp
```

**Isto é achado, não ruído, e é achado contra o instrumento.** O censo mede uma população que
inclui a sua própria saída, e o caso afetado é justamente o **controle positivo** do gatilho 4.
Uma reexecução ingênua de hoje faria o gatilho 4 disparar — não porque o fato do git mudou,
mas porque a entrega poluiu a população que ela mede.

Duas consequências que ficam registradas:

- **os números publicados continuam de pé, e a população deles agora está nomeada**: árvore e
  histórico do repositório **antes** de `research/tarefas/T-173/outbox/` existir, isto é, em
  `2026-09-08T12:40Z`. Não estou reescrevendo número nenhum: a reexecução limpa reproduz os
  69 vereditos, os 69 commits de recuperação e o resumo inteiro, campo a campo, sobre a árvore
  de **hoje** — que, como mostra a linha `novos vs original (sem outbox)` da saída acima, tem
  arquivos a mais, vindos de outras sessões, e **nenhum deles mudou veredito nenhum**;
- **o instrumento tem um defeito nomeado**: `censo.js` não exclui `research/tarefas/*/outbox/`
  da árvore nem do histórico. Ele já **marca** o caso (`so_copia_congelada: true` cobre
  `bundle/` e `outbox/`), mas marcar não é excluir. Quem reusar este instrumento em outra raiz
  precisa filtrar a própria saída antes de medir, ou vai se encontrar. Não consertei o script:
  consertá-lo mudaria o programa que produziu os números publicados, que é o oposto do que
  esta pasta existe para permitir.

### 3.2 Um número desta entrega é hardcoded, e eu o marco

`derivados.js` imprime `distintas apagadas por 329f324e (medido) = 41` a partir de uma
**constante literal** no fonte, não de uma contagem. O `41` é legítimo — sai de `atrib.js`,
que o computa (`distintas: 41`, reconferido na reexecução limpa em `13:28:09Z`) — mas quem ler
só `derivados.js` não tem como saber. Está publicado como está; a fonte real do `41` é
`atrib.js`, e é essa que se deve auditar. O mesmo vale para a linha seguinte,
`razao medido/placar`, que é aritmética sobre a constante.

## 4. O que esta pasta NÃO conserta

- não conserta o instrumento (ver §3.1): os scripts estão como rodaram;
- não muda número nenhum de `censo.md`, `censo.csv`, `resultado.md` ou `pedido.md`. As duas
  correções de texto desta rodada são de **interpretação** e de **rito**, não de medida, e
  estão em `censo.md` §4, `resultado.md` §2 e `pre-registro.md`;
- não audita o `.exe` que o placar de `329f324e` conta como o único ponteiro vazio — a
  mensagem do commit não o nomeia;
- `censo.js` depende de `git cat-file` e do `git log --all` da máquina; num clone raso o
  veredito `ausente_recuperavel_do_git` colapsa para `ausente_irrecuperavel` sem aviso.
