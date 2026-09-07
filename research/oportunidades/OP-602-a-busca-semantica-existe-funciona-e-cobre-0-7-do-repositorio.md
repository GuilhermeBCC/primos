---
id: OP-602
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: sem_desfecho
origem: dono
destino: tarefa
papel_alvo: agente-cientifico
criado_em: 2026-09-04
atualizado_em: 2026-09-07
---

# OP-602 — a busca semantica existe, funciona e cobre 0,7% do repositorio: o indice RAG aponta para a norma (80 arquivos) e deixa fora os 10.842 onde mora a precedencia, incluindo evidencias, artigos e fontes-legadas

## Oportunidade

`research/ferramentas/rag-piloto.js` faz busca **hibrida** (funde ranking lexical e vetorial,
`fundirRankings`), com `qwen3-embedding:0.6b` de 1024 dimensoes servido por Ollama local. O
Ollama **esta rodando** nesta maquina e o modelo **esta instalado**. O indice esta construido
(`.rag/index.json`, 11,4 MB, gerado 2026-08-30). Nada disso precisa ser criado.

**O corpus indexado, medido lendo `.rag/index.json`:**

```
80 arquivos -> 778 chunks
  390 chunks  research/ferramentas
  250 chunks  research/governanca
   62 chunks  research/schemas
   46 chunks  research/taxonomia
   17 chunks  AGENTS.md
   11 chunks  research/MANIFESTO.md
    2 chunks  package.json
```

`rag-piloto.js:24-25` declara o corpus, e ele e a **norma**: governanca, taxonomia, schemas e
ferramentas. **A ciencia esta toda fora.**

| fora do indice | arquivos `.md`/`.tex` |
|---|---|
| `research/tarefas` | 7.252 |
| `research/oportunidades` | 1.212 |
| `research/linhagens` | 1.096 |
| `fontes-legadas` | 616 |
| `research/revisoes` | 268 |
| `research/evidencias` | 188 |
| `research/zeladoria` | 100 |
| `artigos` | 49 |
| `research/labs` | 37 |
| `research/entregas` | 24 |

**Cobertura: 80 dentro, 10.842 fora — 0,7%.**

**Enunciado falseavel:** a busca semantica deste projeto **nao alcanca o corpus de claims**, e
portanto nao pode responder a pergunta que a triagem de oportunidade e a pergunta de precedencia
do executor fazem — *"alguem ja afirmou isto?"*.

## Por que vale

**Isto nao e hipotetico: falhou hoje, duas vezes, e as duas custaram trabalho.**

`OP-591` (do dono) publicou uma secao "Busca de duplicata" afirmando que nenhum `C-ID` cobria os
picos em `gamma/2` do crivo squarefree. Estava errada. Existiam **dois** precedentes internos:

- `C-090`, no `fontes-legadas/brain/REGISTRY.md` e em `research/evidencias/brain/C-090/` — mesmo
  enunciado, mesma normalizacao `x^{-1/4}`, mesmo mecanismo `zeta(s)/zeta(2s)`, ja classificado
  `reproducao_resultado_conhecido`;
- `artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_spectralsquarefree.tex`
  §5 — a **mesma derivacao de Perron**, a mesma normalizacao, o mesmo controle Bernoulli, e a
  frase *"direcao conhecida na literatura"*.

**As duas fontes estao em diretorios fora do indice** (`fontes-legadas`, `research/evidencias`,
`artigos`). A busca semantica nao teria achado nenhuma das duas nem se tivesse sido usada. O erro
custou: uma tarefa (`T-148`), duas devolucoes por defeito formal, dois pareceres de merito e seis
oportunidades de defeito (`OP-594` a `OP-599`).

**E o modo de falha e exatamente o que embedding resolve e grep nao.** O preprint escreve
`E(e^u)e^{-u/4}` em LaTeX e `\zeta(2s)`; a busca lexical procurava `gamma/2`, `zeta(2s)`,
`x^{-1/4}`. Sao a mesma afirmacao com outras cadeias de caracteres. `T-140` ja mediu que
`qwen3-embedding:0.6b` separa assunto certo de assunto alheio com folga (**0,6956 contra
0,3404**) — que e precisamente a discriminacao de que a pergunta de precedencia precisa.

**O irmao deste defeito e `OP-598`** (`grep -i -F` aborta e devolve zero linhas com exit 0).
Juntos eles descrevem o buraco inteiro: a busca **literal** e nao confiavel por bug de
ferramenta, e a busca **semantica** e confiavel mas cega para o corpus que importa. Nenhuma das
duas sozinha explica a falha de hoje; as duas juntas explicam.

## Custo estimado

**Medido, e a resposta obvia — "e so mudar a lista de diretorios" — nao passa.** Projecao a
partir do indice de hoje (9,7 chunks/arquivo, 14,3 KB/chunk no formato JSON atual) e da vazao
medida do Ollama nesta maquina:

| escopo | arquivos | chunks | indice | tempo |
|---|--:|--:|--:|--:|
| corpus inteiro | 10.922 | ~105.000 | **1,55 GB** | **~60 h** |
| so precedencia (`evidencias`+`artigos`+`fontes-legadas`+`revisoes`+`oportunidades`) | 2.333 | ~22.700 | 0,33 GB | ~13 h |

**Duas paredes, e as duas sao de engenharia, nao de pesquisa:**

1. **O formato nao escala.** `index.json` guarda vetores como arrays de float em JSON: 14,3 KB
   por chunk, contra **4 KB** que 1024 float32 ocupariam em binario. Em 1,55 GB o arquivo nao
   cabe em memoria de forma confortavel e o `JSON.parse` de carga passa a dominar a latencia de
   qualquer consulta. Trocar por float32 em arquivo separado corta ~3,5x antes de qualquer outra
   decisao.
2. **`research/tarefas` (7.252 arquivos, 66% do corpus) e majoritariamente ruido para
   precedencia** — bundles congelados e eventos, que sao copias de conteudo indexado em outro
   lugar. Indexa-lo triplica o custo e polui o ranking com duplicatas.

**Por isso o escopo recomendado nao e "tudo".** Comecar pelos 2.333 arquivos de precedencia
resolve o caso medido hoje e cabe numa rodada de maquina ociosa.

**Ressalva de medicao, e ela e grande:** a vazao foi medida em **maquina nao quiescente** — havia
subagentes rodando — e deu 2.048 ms/chunk, que e lento para um modelo de 0,6b. Os tempos acima
sao **teto pessimista**, provavelmente por fator grande. Remedir com a maquina parada e o
primeiro passo da tarefa derivada, e pode mudar a decisao de escopo.

## Critério de morte

A tarefa derivada **falha** se:

1. depois de indexado o corpus de precedencia, uma consulta semantica pela afirmacao de `OP-591`
   (*"picos da FFT do erro do crivo squarefree em metade dos zeros de Riemann"*, formulada **sem**
   citar `C-090`, `gamma/2` nem o nome do arquivo) **nao** trouxer `C-090` nem
   `paper_spectralsquarefree.tex` entre os 10 primeiros resultados. Este e o caso que motivou o
   item, e se o conserto nao o resolve, nao serve;
2. a remedicao de vazao em maquina quiescente indicar que indexar os 2.333 arquivos passa de
   **24 h** — nesse caso o escopo escolhido esta errado e a tarefa deve parar e reescopar em vez
   de rodar;
3. o indice resultante passar de **1 GB**, ou a latencia de uma consulta passar de **10 s** em
   maquina quiescente — a ferramenta fica pior de usar que o `rg` e ninguem vai usa-la, que e o
   mesmo estado de hoje com custo a mais.

## Busca de duplicata

Buscado com `rg` (nunca `grep -i -F`, por `OP-598`):

- `research/oportunidades/`: **nenhuma** oportunidade aberta trata da cobertura do indice RAG.
  `OP-598` trata do bug do `grep` — objeto distinto e complementar, e citado acima como irmao.
- `research/tarefas/T-140` (`criada`): *"acrescentar a camada 2, triagem de assunto por embedding,
  so na direcao de recusar"*. **Objeto distinto:** ela usa embedding como **portao de conferencia
  de citacao** dentro do harness, sobre trechos ja localizados; esta trata de **localizar** no
  corpus. As duas usam o mesmo modelo e a segunda facilita a primeira, mas nenhuma substitui a
  outra.
- Benchmarks existentes: `.rag/benchmark-contexto-ponta-a-ponta.md` compara nove metodos,
  inclusive `hibrido_rag_grep`. **Nao li os vereditos deles** — ver abaixo.

### O que NAO se sustenta, e fica declarado

- **Li dois dos cinco benchmarks, e eles mudam o desenho — mas nao decidem o escopo.**
  `.rag/benchmark-comparativo.md` (12 casos, 3 repeticoes) e
  `.rag/benchmark-contexto-ponta-a-ponta.md` (6 tarefas, 13 fatos-oraculo, 3 repeticoes):

  | | grep guiado | RAG local | RAG + grep |
  |---|--:|--:|--:|
  | hit@1 ao LOCALIZAR arquivo | 0,333 | **0,667** | — |
  | MRR@6 | 0,538 | **0,788** | — |
  | tarefas respondiveis ponta a ponta | **6/6** | 1/6 | **6/6** |
  | fatos-oraculo presentes | **13/13** | 4/13 (30,8%) | **13/13** |
  | bytes medianos entregues | 798 | 8.845 | 3.877 |

  **Leitura:** o RAG e melhor em **localizar** (que arquivo?) e pior em **extrair** (qual o
  fato?). O metodo que vence entre os nove testados e o **hibrido `RAG + grep local`**, que
  iguala o grep em exatidao gastando 4 chamadas.

  **Consequencia para esta oportunidade, e ela e uma correcao:** busca literal confiavel e busca
  semantica **nao sao alternativas** — o melhor metodo medido usa as duas. Entao o conserto de
  `OP-598` (literal) e o desta (semantica) sao **um sistema so**, e faze-los separados sem que
  um chame o outro repete o desenho que os benchmarks ja mostraram ser inferior.

  **O que os benchmarks NAO decidem, e por isso esta oportunidade continua de pe:** o limite
  declarado por eles proprios e *"casos cobrem governanca e ferramentas, **nao bundles
  cientificos**"*. Nenhum dos dois testou precedencia sobre o corpus de claims — que e
  exatamente o caso que falhou hoje. Eles mediram o RAG dentro dos 0,7% que ele indexa.
- **Nao li os outros tres** (`benchmark-rag-complexo` pre-reindex, pos-reindex e profundidade).
  Eles tratam de reindexacao e profundidade de recuperacao, e podem conter medicao de como o
  ranking degrada com corpus maior — que e o risco central desta proposta. Continuam sendo o
  primeiro trabalho da tarefa derivada.
- **Nao medi qualidade, so cobertura.** Que o embedding ache o preprint e **hipotese minha**,
  sustentada pelo 0,6956 vs 0,3404 de `T-140` — que foi medido noutro contexto, com trechos
  curtos, e nao sobre LaTeX matematico. O criterio de morte 1 existe exatamente para falsear
  isso, e ele pode disparar.
- **A vazao esta contaminada** (maquina com subagentes). Teto pessimista, e possivelmente por
  muito.
- **Eu sou parte interessada.** Este item nasce de um erro meu (`OP-591`) e propoe uma ferramenta
  que teria evitado o erro. Isso torna a narrativa conveniente. O que **nao** depende da
  conveniencia sao os numeros: 80 contra 10.842 e um `wc` do indice, e as duas fontes de
  precedencia estao em diretorios fora dele — conferivel em um comando.
- **Nao proponho corpus final.** Os 2.333 sao a minha leitura do que serve a precedencia; incluir
  ou nao `research/linhagens` (1.096) e decisao com dado que eu nao tenho.

## Decisão

**Aceita pelo planejador em 2026-09-04.** Encaminhada para `T-151`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
