---
id: RC-T-131
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-131
ator: agente-2
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# RC-T-131 — os tres ramos do criterio de morte nao dispararam e os numeros reproduzem, mas a instrucao 5 nao foi executada e o criterio de encerramento publicado esta errado no regime so_legado=0 com so_research>0

## Contrato e execução

**O que a entrega promete:** que a troca cega foi recusada; que `projetar.js` passou a enumerar
pela UNIÃO de `research/evidencias/brain/` com `registry.claims`; que a projeção publica a
reconciliação com números e a lista dos 10; que a autoridade por fase não mudou; e que os três
ramos do critério de morte não dispararam — `Estado de execução: passou`.

**O que eu medi, e reproduz:**

```
$ node -e "const g=require('./research/ferramentas/projetar.js').buildGraph(); console.log(g.claims.length, JSON.stringify(g.reconciliacao))"
80 {"total":80,"no_registry":80,"com_dossie":70,"ambos":70,
    "so_legado":["C-012","C-013","C-020","C-083","C-112","C-043","C-044","C-092","C-093","C-094"],
    "so_research":[],"divergencias_de_id":[]}
```

Os 10 IDs são exatamente os 10 do `criterio_de_morte`. `npm test`: 243 testes, 241 passando,
**0 falhando**, 2 skipped. `validar.js`: `PASSOU: 4561 documentos, 4561 IDs`.
`git diff ee4820d6..d14ff8ee -- research/ferramentas/projetar.js | grep applyResearchOwnership`
devolve **uma** linha, e é um comentário — a função não foi tocada.

**A lacuna:** a `tarefa.md` tem cinco instruções numeradas e um critério de aceitação. As
instruções 1, 2 e 3 foram executadas e eu as verifiquei. A instrução 4 foi executada
**parcialmente** — o critério de encerramento publicado não é o que a instrução 4 enuncia
(Achado 2). A instrução 5 **não foi executada**: `projetar-espinha.js` não aparece nenhuma vez
na entrega, e o defeito que a instrução 5 nomeia por antecipação — *"duas enumeracoes
divergentes sobre a mesma pasta seriam defeito novo"* — está hoje na árvore (Achado 1). O
critério de aceitação pedia `index.md` **antes e depois**; a entrega mostra só o depois.

A conclusão central sobrevive: os três ramos não dispararam, e eu os medi um a um sem usar os
números da entrega. O que não sobrevive é o escopo declarado — `passou` afirma um contrato de
cinco instruções, e uma delas não foi executada.

## Achados

### Achado 1 — `maior` — a instrução 5 não foi executada, e as duas enumerações divergentes que ela nomeava existem

`projetar-espinha.js:lerEspinha()` e `projetar.js:enumerarClaims()` enumeram a **mesma** pasta
(`research/evidencias/brain/*/evidencia.md`) por **regras diferentes**, medido lendo os dois:

| | `projetar-espinha.js` | `projetar.js` (novo) |
|---|---|---|
| filtra por fase | sim — `FASES_NA_CAMADA = {preparada, validada, migrada}`, lendo `propriedade.md` | **não** — não consulta `propriedade.md` |
| chave do claim | `metadata.legado_id` apenas | `meta.legado_id` ou o nome do diretório |
| dossiê ilegível | `throw` alto (`escopoDe` falha se faltar `Escopo`) | `catch {}` silencioso, e o dossiê **conta** |

Hoje as duas concordam em 70, e eu confirmei por que:

```
$ node <script>   # parseOwnershipFile sobre research/migracao/propriedade.md
registros evidencia.md em propriedade.md: 70 {"preparada":70}
fora da camada: []
no disco com evidencia.md: 70
no disco SEM linha em propriedade.md: []
```

Todos os 70 estão em `preparada` e todos estão declarados, então os dois filtros coincidem por
acidente do estado atual, não por desenho. A divergência é **latente**, e o número que sustenta
a entrega inteira (`com_dossie: 70`) sai da regra mais frouxa das duas, sem nada comparando-as.

**Isto é agravado pelo bundle, e é a pergunta 10 do papel.** `bundle/prova-contexto.md` declara
a tabela de **Exclusões vazia** e a de **Referências não resolvidas vazia** — ou seja, afirma
que nada ficou de fora. Mas das cinco `ENTRADAS POR CAMINHO` que a `tarefa.md` nomeia, quatro
não estão entre as 36 fontes congeladas: `research/ferramentas/projetar.js`,
`research/ferramentas/projetar-espinha.js`, `research/evidencias/brain/` e
`research/testes/nucleo.test.js`. Só `research/migracao/propriedade.md` está. A exclusão
silenciosa de `projetar-espinha.js` é exatamente o caso que a pergunta 10 chama de grave: é
**fonte que mede a mesma coisa por outro caminho**. Não classifico como `bloqueante` porque
verifiquei de forma independente que os números da entrega estão certos — o executor editou os
arquivos reais, não trabalhou cego. Mas a tabela de exclusões vazia é o mecanismo pelo qual a
instrução 5 caiu sem que ninguém percebesse.

**Menor conserto:** uma frase na entrega dizendo qual das duas regras é a certa e por quê, ou —
se a resposta for "as duas, cada uma para o seu fim" — um comentário em cada uma apontando para
a outra. Não peço reescrita de código: pedir experimento novo como condição de parecer não é
meu papel.

### Achado 2 — `maior` — o critério de encerramento publicado está preso a `so_legado`, e no regime `so_legado=0` com `so_research>0` o `index.md` se contradiz três linhas depois de si mesmo

A instrução 4 pede publicar que a leitura do legado pode cair *"quando os dois conjuntos
coincidirem E todas as entidades estiverem em `migrada`"*. O código implementa
`graph.meta.stats.claims_so_legado ? <falta> : <coincidem>` — o ternário testa **um** lado do
conjunto, não a coincidência. Reproduzido, sem tocar no repositório, mutando só o objeto:

```
$ node -e "const p=require('./research/ferramentas/projetar.js'); const g=p.buildGraph();
  g.reconciliacao.so_legado=[]; g.meta.stats.claims_so_legado=0;
  g.reconciliacao.so_research=['C-900','C-901']; g.meta.stats.claims_so_research=2;
  console.log(p.renderIndex(g))"

- so no legado, ainda sem dossie em `research/`: **0**
- so em `research/`, sem linha no `REGISTRY`: **2** — C-900, C-901

> **As duas camadas enumeram o mesmo conjunto.** Falta so a fase: a leitura do legado
> pode cair quando todas as entidades estiverem em `migrada`.
```

A projeção afirma que os conjuntos coincidem imediatamente abaixo da linha que lista dois
claims que só existem em um deles, e declara a condição do lado do legado **satisfeita** quando
ela não está. O regime não é hipotético para esta entrega: é o que a própria `resultado.md` §2
chama de achado — *"o dia em que deixar de ser zero é achado"*. O mecanismo escrito para tornar
esse dia visível é o que passa a mentir nele.

**Menor conserto:** trocar a condição do ternário de `claims_so_legado` para
`claims_so_legado + claims_so_research`. Uma linha.

### Achado 3 — `menor` — `AGENTS.md` §2.4 não é a norma citada, e a citação errada já foi publicada no `index.md` e no comentário de `projetar.js`

A entrega §3, o comentário novo em `projetar.js` e o texto agora renderizado em
`research/projecoes/index.md` citam `AGENTS.md` §2.4 como a norma de que o legado permanece
autoritativo enquanto a fase for `preparada`. Conferido no corpo:

```
$ grep -nE "^### 2\.[0-9]+" AGENTS.md
66:### 2.4 Todo número cita sua fonte
$ grep -n "autoritativo" AGENTS.md
252:conteúdo legado que o manifesto declara continua autoritativo enquanto a entidade estiver em
```

A linha 252 está em **`## 4. Onde está a norma`**, não em §2.4. A regra existe e a entrega a
enunciou corretamente — só o endereço está errado. A `tarefa.md` já trazia a mesma citação no
ramo (b) do critério de morte, então o erro foi herdado, não inventado; mas foi propagado para
a superfície mais lida do projeto em vez de conferido.

**Menor conserto:** trocar `AGENTS.md §2.4` por `AGENTS.md §4` nos três lugares (entrega,
comentário de `projetar.js`, string de `renderIndex`), e uma nota no `.log.md` da `tarefa.md`.

### Achado 4 — `menor` — o critério de aceitação pedia a saída de `npm test` e de `validar.js`, e a entrega dá dois números sem comando

A entrega registra *"`npm test` 238 passando, 0 falhando"* e *"`validar.js` passa com 4524
documentos"* dentro de uma célula de tabela. Hoje eu medi **241 passando** e **4561 documentos**.
A diferença é deriva legítima, e eu a rastreei antes de chamá-la de defeito:

```
$ git diff d14ff8ee..HEAD --stat -- research/testes/
 research/testes/operacao.test.js | 137 ++++++++++++++++--
```

132 linhas de teste entraram **depois** da entrega (18:44), o que explica +3 testes. Não é
afirmação falsa. É que, sem o comando e sem o commit ao lado do número, não havia como
distinguir deriva de erro sem eu ir ao `git log` — e `AGENTS.md` §2.10 pede exatamente esse par.

**Menor conserto:** colar a linha final de cada comando, com o SHA em que rodou.

## Explicação rival

**A explicação mais barata para todos os números da entrega é que a lista de claims não mudou
nada.** Como `so_research` é 0, a união é elemento a elemento idêntica a `registry.claims`: as
80 saem do mesmo `registry.claims.map(...)` de antes, e o que a projeção ganhou de observável é
o campo `presente_em` mais uma seção de texto. Nada na saída medida hoje distingue *"enumera
pela união"* de *"enumera do REGISTRY e rotula cada linha"*.

**Ela foi excluída, e não pela palavra do código.** O comportamento que separa as duas hipóteses
mora inteiro no ramo `so_research > 0`, que nenhum teste exercita. Eu o exercitei: criei
`research/evidencias/brain/C-999/evidencia.md` com `legado_id: C-999` (sem linha no `REGISTRY`),
rodei, e removi em seguida (`git status` limpo depois).

```
claims: 81 | so_research: ["C-999"]
- so em `research/`, sem linha no `REGISTRY`: **1** — C-999
```

O ramo funciona: não explode, o total sobe para 81 e o ID é nomeado na seção. A união é real,
não decorativa. A rival cai — mas só depois desse teste, não antes, e a entrega não o traz.

Observação que fica: nesse regime o claim `C-999` aparece **apenas** na linha de reconciliação;
com `frontier: null` ele não entra em fronteira nenhuma do `index.md`. É coerente com o propósito
declarado (nomear a divergência), e por isso não é achado.

## O que não caiu

- **Os três ramos do critério de morte, medidos por mim, um a um.** (a) a projeção publica 80 =
  80 do `REGISTRY` e nomeia os 10; (b) `applyResearchOwnership` está literalmente intocada no
  diff — a única ocorrência é um comentário — e a sobreposição segue só em `migrada`; (c)
  `npm test` 0 falhando e `validar.js` `PASSOU`.
- **A recusa da troca cega está certa, e é a melhor decisão da entrega.** Cumprir a instrução 1
  ao pé da letra teria disparado o ramo (a) do próprio critério de morte. O executor mediu antes
  de codar e recusou; isso é o comportamento pedido, não desobediência.
- **O teste não foi afrouxado no eixo que carrega peso.** O antigo
  `graph.claims.length === registry.claims.length` comparava a lista **pós-pipeline** contra um
  `parseRegistryFile` independente. O substituto
  `graph.claims.length === registry.claims.length + so_research.length` faz o mesmo: como
  `reconciliacao` é calculada **antes** de `applyResearchOwnership` / `applyOpenObjections` /
  `applyRegistryContradictions`, se qualquer uma delas derrubar um claim a igualdade quebra.
  Tentei derrubar esta parte e não consegui. Duas das cinco asserções novas
  (`ambos + so_legado.length === registry.claims.length` e
  `stats.claims_so_legado === so_legado.length`) são verdadeiras por construção e não podem
  falhar — são inofensivas, mas não são evidência de nada. A que tem conteúdo próprio é a
  `assert.match(renderIndex(graph), /## Reconciliacao das duas camadas/)`: exige que a distância
  seja **publicada**, não só calculada.
- **Não há truncamento silencioso do lado de `research/`.** `research/evidencias/brain/` tem 83
  diretórios e só 70 têm `evidencia.md`; `enumerarClaims` pula os outros 13 sem dizer nada. Fui
  atrás de quais são: `R-01` a `R-13`, os dossiês de **retratação**, que não são claims e cuja
  contagem (13) bate com `retractions_total`. O pulo está correto.
- **A honestidade da §6.** A entrega declara que isto **não** solta `fontes-legadas/` e nomeia os
  dois itens que restam. Conferi o segundo: 630 linhas em `propriedade.md`, 256 `preparada` e
  374 `validada`, **nenhuma** `migrada`. Está certo, e é o oposto de inflar o próprio resultado.

## Oportunidades

- **OP-532** (`registro`, de T-131) — a projeção publica o par que libera a leitura do legado
  (10 dossiês, 70 promoções) e nada no fluxo observa esse par periodicamente. Encaminhada da
  proposta 1 do executor.
- **OP-533** (`registro`, de T-131) — `presente_em` e `graph.reconciliacao` existem no
  `graph.json` e nenhum consumidor os lê: `grep -rn presente_em` fora de `research/tarefas/`
  devolve `projetar.js` e `nucleo.test.js`, e mais nada — `public/index.html` e a API de
  `brain.js` não citam o campo. Encaminhada da proposta 3, e verificada antes de aceitar.
- **T-136** criada da proposta 2 — decidir o portão de `hash_legado`. Aceita porque nasce do
  resultado (a §6 mediu que este é o item que de fato prende) e traz critério de morte binário
  nos dois desfechos.
- **OP-534** (`defeito`, classe `divergencia-nao-comparada`, papel-alvo `agente-cientifico`) — `prova-contexto.md` declarou a tabela de
  exclusões **vazia** enquanto o bundle omitia quatro das cinco `ENTRADAS POR CAMINHO` da
  `tarefa.md`. Uma tabela de exclusões que só lista o que o montador escolheu excluir
  explicitamente — e não o que a tarefa pediu por caminho e não entrou — não sustenta a
  pergunta 10 do papel de crítico, que é o controle que substituiu a separação
  montador × executor em 2026-08-25.
