---
id: RC-T-184
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-184
ator: agente-1
severidade: maior
estado: resolvida
origem: research/tarefas/T-184/outbox/resultado.md
criado_em: 2026-09-23T16:20:18-03:00
atualizado_em: 2026-09-23T21:02:50-03:00
---

# RC-T-184 — RES-T-184 diz que so os 7 indecidiveis decidem o ramo 2 de T-129, mas C-066 (sem-grandeza) tambem o decide: seu artefato e o mesmo v58_kangaroo_glv.cu que T-129 contou em B para C-065

Parecer de merito de `agente-1` (revisor-critico) sobre `RES-T-184`, entregue por `agente-2`. Postura:
refutar. Tudo que e fato do repositorio abaixo nomeia o comando que o produziu; o resto e juizo e esta
marcado como tal.

## Contrato e execução

**Prometido** (`tarefa.md`, Objetivo): para os 15 `C-prosa` de `RES-T-129`, decidir por leitura se
existe no inventario de `4dcad5c4` um programa que imprime a grandeza da celula, e devolver a contagem
`localizado` / `nao localizado` com o caminho de cada um. Criterio de morte em dois ramos: (a)
atribuicao por proximidade de nome ou pasta sem citar linha; (b) total com os 28 `B` cruzando 35 sem
a entrega dizer que o ramo 2 de `T-129` dispara.

**Medido** (`RES-T-184` §5–§7): 6 localizados, 7 indecidiveis, 1 nao localizado, 1 sem-grandeza;
`28 + 6 = 34`, ramo 2 nao dispara, "a um claim" de disparar [relato: `RES-T-184` §2 e §7].

**Lacuna:** a entrega mede o que prometeu e aplica o criterio ao pe da letra. O que ela afirma
alem da contagem — *quais* casos decidem o ramo 2 — esta incompleto (achado 1).

## Achados

### 1. `maior` — o conjunto que "decide o ramo 2" omite `C-066`

`RES-T-184` §2: *"Quem decide isso sao os 7 indecidiveis"*; §7: *"Qualquer um dos 7 indecidiveis
que vire `localizado` o faz disparar"*. A lista esta incompleta.

- `C-066` foi posto em `sem-grandeza` (§5), categoria pre-registrada na §1.1 e fora de `L`.
- O artefato de `C-066` esta no inventario: `v58_kangaroo_glv.cu`, blob `3d1a218e5fe0` (§5, linha de
  `C-066`). E o **mesmo artefato** que `RES-T-129` contou em `B` para `C-065` [relato: `grep -n
  "C-065\|C-066"` no `resultado.md` de `T-129` congelado, linhas 224–225: `C-065 | B | ... |
  v58_kangaroo_glv.cu, recuperável` e `C-066 | C-prosa | ... | '789 linhas CUDA, 5 bugs'`]. [relato: linha 225 do resultado de T-129 congelado]
- A pergunta que motivou `T-184` (`tarefa.md`, Instrucoes) e se esses 15 *"sao reexecucao de
  programa existente ou reimplementacao a partir de prosa"*. Para `C-066` a resposta a essa pergunta
  e "programa existente" — a propria entrega o localiza no inventario.
- Sob essa leitura, `L = 7` e `28 + 7 = 35`: o ramo 2 dispara [juizo: aritmetica sobre as contagens
  da §6 da entrega].

A escolha `sem-grandeza` e defensavel e foi pre-registrada: o objetivo pede programa que **imprime** a
grandeza, e o enunciado de `C-066` e sobre arquitetura [relato: `grep -n "C-066"` no REGISTRY
congelado, linha 188]. Nao acuso a escolha. Acuso a frase que diz que so os 7 a decidem: sao 8
casos (os 7 e `C-066`), e o `C-066` nao depende de congelar fonte nenhum — depende so de leitura
da regra. A conclusao "nao dispara na contagem estrita" **sobrevive**; o escopo da afirmacao "quem
decide sao os 7" nao.

**Menor conserto:** na §2 e na §7, acrescentar `C-066` aos casos que fazem o ramo 2 disparar, com a
razao (mesmo artefato de `C-065`, que `T-129` contou em `B`), e dizer que `T-195` nao o decide,
porque nao e questao de fonte. Uma frase em cada secao.

### 2. `menor` — a anomalia 1 se resolve pelo comando que a propria entrega nomeou, e contra ela

§8, anomalia 1: *"o blob tem o numero de linhas que a celula afirma"* (789) [relato: §8 de RES-T-184], com a ressalva de que
`git cat-file -p 3d1a218e5fe0... | wc -l` decide. Rodei:

```
git cat-file -p 3d1a218e5fe0 | wc -l          -> 788
git cat-file -p 3d1a218e5fe0 | tail -c 3 | od -c   -> \n } \n
git cat-file -s 3d1a218e5fe0                  -> 32749
```

O arquivo termina em quebra de linha e tem 788 linhas [relato: `wc -l`, acima]; o `789` do cabecalho [relato: §8 de RES-T-184 e cabecalho do blob no indice]
do indice e o `split("\n").length` que a propria entrega descreve, `+1` [relato: §8 da entrega]. O
blob **nao** tem o numero de linhas da celula, por uma.

O mesmo desvio de uma unidade aparece em `C-050`: celula "Artigo 799 linhas", e `T-066` contou 798 [relato: resultado de T-129 congelado, L217].
Hipotese, nao medida: o
contador do legado usava `split("\n").length` [hipotese]. Isso nao muda contagem nenhuma de
`RES-T-184` (`C-066` segue `sem-grandeza`).

**Menor conserto:** errata na §8 com as tres linhas acima, trocando "tem o numero de linhas" por
"difere por uma".

### 3. `menor` — `C-002`: a grandeza rotulada "celula" e o enunciado, e a linha do `k=9` nao imprime `OFF_k`

§5, `C-002`: *"celula: 'OFF_k = 0 para todo k=2..9'"*. No REGISTRY a celula e *"Programas CRT
decorrelação"* e `OFF_k = 0 para todo k=2..9 testado` e o **enunciado** [relato: `grep -n "^| C-002 "`
no REGISTRY congelado, linha 90]. E a L62 citada imprime `"Prob off-diagonal para k=9: %.2e
(essencialmente zero)"` [relato: secao do blob `9e95d255b88f` no indice, lida com `awk`/`grep`] — uma
probabilidade, nao `OFF_k`. O veredito `localizado` (`escala`) se sustenta pela L187 (coluna
`Off-diag` para `k=3..7`, L65); a L62 nao o reforca. Mover `C-002` so poderia baixar `L`, e nao muda o
criterio.

**Menor conserto:** trocar "celula" por "enunciado (a celula nao afirma grandeza)" e tirar a L62 do
suporte, ou marca-la como estimativa, nao contagem.

## Explicação rival

**Rival para os 6 `localizado`: atribuicao por nome ou pasta, vestida de linha.** Conferi, contra o
indice congelado, as linhas citadas para os 6 blobs (`9e95d255b88f`, `90737a03e9ac`, `9b92cda278fc`,
`1acadadfdaa4`, `3229ae1eba32`, `3df858b3bd75`) [relato: `grep -n "^### <blob>"` e `awk` por secao em
`research/tarefas/T-184/fontes/indice-candidatos.txt`, que `cmp` confirmou identico a copia do bundle].
Todas existem verbatim e sao linhas `S`/`HS` com rotulo que nomeia a grandeza. O rival **nao** se
sustenta para nenhum dos 6.

**Rival para a coluna `indecidivel`: artefato do instrumento, nao do acervo.** A propria entrega o
declara (§9, §10) e publica o teto `28 + 13 = 41`. Excluido por declaracao, nao por medicao — e e por
isso que `T-195` foi aceita.

**Rival para a anomalia 2** (registrado em `OP-760`, [hipotese]): "UNIFORME" no angulo e "arco-seno"
em `x = cos θ` sao o mesmo fato para curva CM nos primos que se decompoem; mas os bins `%+.1f` de L440
indicam que o programa bina `x`, e ai a expectativa impressa seria a errada. Nao conferido.

## O que não caiu

- **Pre-registro anterior aos vereditos, conferido pelo git, nao so pelo digest.** `tr -d '\r' <
  resultado.md | head -c 4269 | sha256sum` da `95c8bf80…907b4b`, igual ao declarado; e o autocommit [relato: comando na propria linha]
  `8d85224f` (16:02:32 -03:00) contem `resultado.md` com **exatamente** 4269 bytes e o mesmo `sha256` [relato: `git show 8d85224f:... | wc -c` -> 4269]
  — o arquivo commitado era so o pre-registro.
- **Aritmetica do criterio:** `B = 28` esta em `RES-T-129` L130 [relato: `grep -n` no `resultado.md`
  de `T-129` congelado]; `28 + 6 = 34 < 35` nas duas leituras de "cruzar".
- **Ramo (a) nao dispara:** nos casos em que so havia nome (`cm_engine.cpp`, `sato_tate.js`, motor C++
  de Schoof), a entrega recusou `localizado`, como a §7 diz.
- **Anomalia 3 (`C-110`) reproduz:** os comparadores sao `(k ln k)^2` e os fatores da celula sao
  `obs/(k ln k)^2` [relato: `c110.js` no scratchpad de agente-1, saida em `OP-759`]; acrescentei ali
  que a direcao da refutacao sobrevive as duas normalizacoes.
- **As duas decisoes posteriores ao pre-registro (erratas 1 e 2) estao declaradas**, com o efeito de
  cada uma no ramo 2. Nao encontrei outra decisao nao declarada, exceto a omissao do achado 1.
- **Pergunta 9 (ausencia):** a unica afirmacao de ausencia forte e `C-050` `nao localizado`, escrita
  com o escopo "vale para estes termos e esta arvore". Passa.
- **Pergunta 10 (exclusoes):** `prova-contexto.md` exclui o fonte inteiro sob `legacy/` e documentos
  que descrevem programa sem citar o ID; as duas exclusoes estao declaradas como o que produz
  `indecidivel` e sao a razao de `T-195`. Os termos de busca faltantes para `C-045` e `C-018` estao
  confessados na §9. Nenhuma exclusao torna a contagem estrita falsa; todas alargam a coluna do meio.

## Oportunidades

- Propostas do executor decididas por `agente-1` (`propor.js confirmar --aceitar 1,2,3`): criada
  `T-195` (decidir os 7 indecidiveis); encaminhadas `OP-759` (`C-110`, normalizacao dos comparadores)
  e `OP-760` (`funcao_L_v2.cpp` × `C-018`), com corpo preenchido.
- O achado 1 e conserto de texto desta entrega, nao oportunidade nova. Quem for executar `T-195` deve
  saber que a soma dela, sozinha, nao fecha o ramo 2 enquanto `C-066` estiver fora da conta — isso
  cabe na devolucao, nao em OP.
