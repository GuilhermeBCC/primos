---
id: T-151-resultado
tipo_documento: operacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
ator: agente-3
tarefa_id: T-151
criado_em: 2026-09-05
atualizado_em: 2026-09-05
---

# T-151 — o índice RAG cobria 0,37% do corpus textual; o conserto foi medido, não argumentado

**Estado de execução:** `passou`
**Rigor alcançado:** R2 (medição instrumental reprodutível sobre população declarada; não há
claim científico nesta tarefa — `classe: plataforma`).

> Esta entrega **não promove claim, não classifica e não integra**. A barra de promoção é
> `AGENTS.md` §2.5 e quem a atravessa é o `revisor-integrador`. Os dois documentos
> científicos que aparecem aqui (`C-090` e `paper_spectralsquarefree.tex`) entram como **alvo
> de recuperação**: a pergunta é *"a busca os encontra?"*, nunca *"o que eles afirmam é
> verdade?"*.

---

## 0. Hipótese pré-registrada

- **Hipótese:** se o corpus de precedência for indexado por embedding, então uma consulta em
  linguagem natural pela afirmação de `OP-591` recupera `C-090` e/ou
  `paper_spectralsquarefree.tex`, **porque** o modo de falha medido é de *notação* (o preprint
  escreve `E(e^u)e^{-u/4}` e `\zeta(2s)`; a busca lexical procurava `gamma/2` e `x^{-1/4}`) e
  embedding é insensível à grafia.
- **Predição:** ao consultar sem citar `C-090`, `gamma/2` nem nome de arquivo, ao menos um dos
  dois alvos aparece no top 10.
- **Critério de morte:** os três de `OP-602`, pré-registrados pelo dono na `tarefa.md` e
  **não reescritos** por esta entrega. Reproduzidos e julgados na §6.

---

## 1. A cobertura, reproduzida — e três correções

Ordem direta: *"Reproduza a medição de cobertura antes de agir. Não aceite de mim."* Feito
antes do congelamento do bundle, por `JSON.parse` de `.rag/index.json` mais varredura
recursiva do disco (`ANEXO C` do `manifesto-montagem.md`).

**O que confere, chunk a chunk:** 80 arquivos → 778 chunks, distribuídos exatamente como
`OP-602` publica (390 `ferramentas`, 250 `governanca`, 62 `schemas`, 46 `taxonomia`, 17
`AGENTS.md`, 11 `MANIFESTO.md`, 2 `package.json`). Índice de 11.411.056 B, `dimensoes: 1024`,
`conteudo_fonte_persistido: false`.

| correção | `OP-602` diz | medido | por quê importa |
|---|---|---|---|
| 1 | cobertura **0,7%** | **0,71%** sobre `.md/.js/.json/.tex` (80 de 11.304) | confere |
| 2 | — | **0,37%** sobre `.md/.tex` (41 de 11.083) | 39 dos 80 arquivos indexados são `.js`/`.json`. Do corpus **textual**, onde mora a precedência, a cobertura é **metade** do que a oportunidade diz. O erro é a favor da tese dela |
| 3 | 10.842 fora | **11.042** fora | o repositório cresceu entre a redação (04/set) e a montagem: `tarefas` 7.252→7.312, `oportunidades` 1.212→1.214. **`rag-piloto.js` só tem `indexar` (rebuild completo) e nenhum caminho incremental — um índice nasce desatualizado** |

**Correção 4, que a oportunidade não viu e que sozinha derruba "é só mudar a lista de
diretórios":** `rag-piloto.js:23` declara `EXTENSOES = new Set([".md", ".js", ".json"])`.
**`.tex` não está na lista.** `paper_spectralsquarefree.tex` — um dos dois alvos do critério de
morte 1 — é invisível ao indexador **por extensão**, antes e independentemente de qualquer
decisão de diretório. Acrescentar `artigos/` sem acrescentar `.tex` não teria mudado nada.

---

## 2. Vazão do Ollama, remedida

`OP-602` declara `2.048 ms/chunk` medido com subagentes rodando, e chama o número de "teto
pessimista, provavelmente por fator grande". Ele é.

**Método:** 60 arquivos do corpus de precedência amostrados deterministicamente (cada k-ésimo
da lista ordenada), chunkados por `criarChunks` **do próprio `rag-piloto.js`** — não por texto
sintético — para que a distribuição de tamanho seja a real. 584 chunks, 460.471 caracteres,
788 chars/chunk. Aquecimento de 4 chunks (4.919 ms) descartado da média.

| batch | parede | ms/chunk | chunks/s | chars/s |
|---|--:|--:|--:|--:|
| 16 (o que `rag-piloto.js` usa) | 104,88 s | **179,6** | 5,57 | 4.391 |
| 32 | 92,48 s | 158,3 | 6,32 | 4.979 |
| 64 | 89,60 s | **153,4** | 6,52 | 5.139 |

**`179,6 ms/chunk` contra `2.048 ms/chunk` do mesmo batch: 11,4× mais rápido.**

**Estado da máquina e contabilidade de CPU (§5 do papel, `OP-440`):** 12 processadores
lógicos, 24,3 GB de RAM. Carga de CPU 48% antes / 6% depois; 12,3 GB livres. A máquina **não
estava ociosa** — havia um jogo (`underlords`, 1,2 GB residentes) e Chrome. A inferência roda
em `llama-server`, que acumulou **268,1 s de CPU** ao longo de **~292 s de parede**:
`cpu/parede ≈ 0,92`, isto é, **~1 núcleo de 12**.

**Isso é a coisa mais informativa da medição, e ela contradiz a explicação da própria
`OP-602`.** A oportunidade atribui o número lento à contenção por subagentes. Mas o embedding
usa **um** núcleo de doze: contenção em 12 núcleos não explica um fator 11. A causa é outra —
carga fria do modelo contada dentro da média, ou chunks maiores — e fica **não isolada**. O
que está estabelecido é o número novo, não o diagnóstico do antigo.

**Ressalva, e ela corta nos dois sentidos:** a taxa observada durante a indexação real
**variou de 283 a 115 ms/chunk dentro da mesma corrida**, terminando em **115,3 ms/chunk de
média** sobre os 18.624 chunks. Ela começou acima da amostra (o corpus completo tem chunks
maiores: `.tex` e `fontes-legadas` têm linhas longas que enchem o teto de 3.200 caracteres) e
terminou abaixo, conforme a máquina esvaziou — o jogo foi fechado no meio da corrida. Isso é
**variação de carga somada a variação de tamanho de chunk**, e as duas não foram separadas.
**A vazão é limitada por caractere, não por chunk** — `chars/s` ficou estável em ~4.400–5.100
enquanto `ms/chunk` variou por 2,5×. Publicar `ms/chunk` como constante de projeto erraria por
esse fator.

---

## 3. Censo exato de chunks — medido, não extrapolado

`OP-602` projeta ~22.700 chunks aplicando 9,72 chunks/arquivo (a densidade do índice **atual**,
cujo corpus é `.js` grande e norma longa) a um corpus de média 5.087 B/arquivo. O papel chama
isso de ancorar grandeza nova em tabela de grandeza antiga (§3, `OP-447`). Então foi medido,
rodando `criarChunks` sem tocar a rede — **é barato e não gasta Ollama**.

| diretório | arquivos | chunks | MB | chunk/arq | textos distintos | **% duplicação interna** |
|---|--:|--:|--:|--:|--:|--:|
| research/tarefas | 7.248 | **114.157** | 97,1 | 15,75 | 19.439 | **83,0%** |
| fontes-legadas | 617 | 8.871 | 4,2 | 14,38 | 8.145 | 8,2% |
| research/linhagens | 548 | 8.607 | 4,8 | 15,71 | 8.015 | 6,9% |
| research/oportunidades | 610 | 5.039 | 3,2 | 8,26 | 4.958 | 1,6% |
| research/revisoes | 136 | 1.472 | 1,6 | 10,82 | 1.374 | 6,7% |
| research/evidencias | 96 | 630 | 0,2 | 6,56 | 440 | 30,2% |
| artigos | 53 | 509 | 0,7 | 9,60 | 500 | 1,8% |
| research/projecoes | 32 | 462 | 0,4 | 14,44 | 335 | 27,5% |
| research/migracao | 24 | 275 | 0,3 | 11,46 | 275 | 0,0% |
| research/zeladoria | 50 | 208 | 0,1 | 4,16 | 200 | 3,8% |
| research/labs | 19 | 168 | 0,1 | 8,84 | 147 | 12,5% |
| research/entregas | 12 | 115 | 0,1 | 9,58 | 115 | 0,0% |

Duplicação medida por `sha256` do texto de cada chunk, não por semelhança.

---

## 4. Os dois argumentos de engenharia do dono, contestados

`OP-602` os declara argumentos, não medições, e manda contestá-los. **Os dois se sustentam — e
os dois estavam pelo motivo secundário.**

### 4.1 "float32 binário em vez de float em JSON" — **CONFIRMADO, e o número que importa não era o citado**

Medido sobre os mesmos 778 chunks reais, convertendo o índice do piloto e cronometrando:

| | JSON (hoje) | float32 binário | razão |
|---|--:|--:|--:|
| bytes/chunk (só vetor) | 12.741 | 4.096 | **3,11×** |
| bytes/chunk (arquivo inteiro) | 14.667 | 4.096 | **3,58×** |
| **tempo de carga** | **68,2 ms** | **1,6 ms** | **42,4×** |

O dono citou **3,5×** de tamanho e acertou (3,58×). Mas **a razão que decide é a de carga,
42,4×** — e é ela que morde o critério de morte 3, porque `carregarIndice()` faz `JSON.parse`
do arquivo inteiro **a cada consulta**. Extrapolando linearmente para o corpus escolhido:
JSON 381 MiB e ~2,4 s só de carga, contra float32 106 MiB e ~0,06 s. A extrapolação é
**otimista para o JSON**: `JSON.parse` degrada com pressão de heap e o `mmap` de floats não.

Custo de precisão, medido: erro de arredondamento f64→f32 **máx. 7,44e-9**, médio 5,15e-10,
sobre cossenos de ordem 0,5 — irrelevante para ordenar ranking.

### 4.2 "não indexar `research/tarefas`" — **CONFIRMADO, e mais forte do que o argumento dado**

O dono argumenta *"bundles congelados que duplicam conteúdo"*. Medido: `research/tarefas` tem
**114.157 chunks para 19.439 textos distintos — 83,0% de duplicação interna**. Dos 19.439
distintos, **4.509 (23,2%)** têm texto idêntico a um chunk de outro diretório. Sobram ~14.930
chunks de texto exclusivo: **13% do conteúdo único por 81% do custo de embedding**.

E há um argumento que ele não usou e que é maior: `research/tarefas` são **66% dos arquivos
mas 89% dos bytes** (97,1 de 109 MB). O custo não é proporcional à contagem que a oportunidade
cita.

### 4.3 A pergunta que `OP-602` declarou não poder responder — **respondida**

> *"Não proponho corpus final. (…) incluir ou não `research/linhagens` (1.096) é decisão com
> dado que eu não tenho."*

O dado: dos **8.015 textos distintos** de `research/linhagens`, **7.441 (92,8%) são byte a byte
idênticos a um chunk de `fontes-legadas`**. Apenas 574 (7,2%) existem só ali — são os
cabeçalhos de migração. Isso é esperado por protocolo: linhagem em fase `preparada`
**transcreve o original verbatim**.

**E o custo não é só de tempo.** Duplicata exata **envenena o ranking**: o corte de 2 chunks
por arquivo não protege contra dois *arquivos* com texto idêntico, então um documento legado
passa a ocupar **duas vagas do top 10** em vez de uma, e a diversidade efetiva da resposta cai
pela metade justamente na pergunta de precedência. **`research/linhagens` fica de fora.**

> **Dívida declarada, e ela é real:** para entidade em fase `migrada`,
> `research/migracao/propriedade.md` diz que o lado `research/` é o autoritativo, e este índice
> devolverá o ponteiro **legado**. Quem usar a busca precisa resolver a propriedade por
> `propriedade.md` antes de citar. O conserto certo é deduplicar por digest e escolher o
> ponteiro pela fase declarada — proposto em `propostas.md`, não feito aqui.

---

## 5. O escopo decidido

**Indexado:** a norma que o piloto já cobria (`governanca`, `taxonomia`, `schemas`,
`ferramentas`, 3 arquivos de raiz) **mais** `evidencias`, `oportunidades`, `revisoes`,
`labs`, `entregas`, `zeladoria`, `projecoes`, `migracao`, `contexto`, `artigos` e
`fontes-legadas` — **com `.tex` acrescentado às extensões**.

**Não indexado, cada um com sua medição:** `research/tarefas` (83,0% de duplicação interna) e
`research/linhagens` (92,8% idêntico a `fontes-legadas`).

**Resultado: 1.733 arquivos → 18.624 chunks**, contra 80 → 778. **21,7× mais arquivos, 23,9×
mais chunks.** Cobertura sobre `.md/.tex`: de 0,37% para (ver §6.3).

---

## 6. Os três critérios de morte, julgados

Pré-registrados pelo dono em `OP-602` e copiados sem alteração para `tarefa.md`. Não foram
reescritos por esta entrega.

### 6.1 Critério 1 — a consulta que motivou o item — **PASSOU**

Consulta, verbatim: *"picos da FFT do erro do crivo squarefree em metade dos zeros de
Riemann"*. O script **confere programaticamente, antes de rodar**, que ela não contém
`c-090`, `c090`, `gamma/2`, `gamma_n`, `spectralsquarefree`, `.tex` nem `paper_` — o gabarito
não vaza para dentro da pergunta.

| | antes (corpus da norma, 778 chunks) | depois (18.624 chunks) |
|---|---|---|
| `C-090` | **fora do top 10** | **posição 3** |
| `paper_spectralsquarefree.tex` | **fora do top 10** | **posição 1** |

O "antes" foi medido com **o mesmo motor de busca** (`buscar-corpus.js`) sobre o índice do
piloto convertido para o formato novo — então a diferença é **do corpus**, não do motor. O
top 10 do "antes" era ruído de governança: `agente-cientifico.md`, `revisor-critico.md`,
`projetar.js`, `retrospectiva.js`, `despertar.js`.

**O top 10 do "depois" traz mais do que os dois alvos, e o resto é o próprio caso:**

```
 1. artigos/.../paper_spectralsquarefree.tex          <- ALVO 2
 2. research/oportunidades/OP-087-picos-fft-em-gamma-n-2-do-crivo-squarefree...
 3. research/evidencias/brain/C-090/evidencia.md      <- ALVO 1
 4. fontes-legadas/brain/propostas_arquivadas/P-012_kummer.../PROPOSTA.md
 5. research/labs/unificacao-fine-structure-alpha/lab.md
 6. research/oportunidades/OP-591-picos-de-fft-do-erro-k-livre...
 7. artigos/.../paper_spectralsquarefree.tex (2o trecho)
 8. research/oportunidades/OP-595-a-busca-de-duplicata-de-op-591-nega-precedencia...
 9. research/labs/unificacao-fine-structure-alpha/outbox/propostas.md
10. research/projecoes/graph.json
```

`OP-087` — a oportunidade que `OP-591` cita como *"a única que toca este lab"* — aparece em
2º sem ter sido pedida.

**E o sistema de dois estágios fecha o argumento.** Rodando `hibrido.js` na mesma consulta e
passando ao estágio literal exatamente as duas cadeias que `OP-591` procurou e não achou:

```
veredito: CONFIRMADO_NA_FONTE   (motor: rg-harness, 6 arquivos varridos, 9 hits)
  paper_spectralsquarefree.tex:307   [zeta(2s)]     <- a §5, a derivacao de Perron
  paper_spectralsquarefree.tex:40,67 [zeta(2s)]
  paper_spectralsquarefree.tex:28,343,351,368 [x^{-1/4}]
```

**As cadeias que `OP-591` procurou estavam lá.** A busca lexical as teria encontrado **se
soubesse em qual arquivo olhar** — e é exatamente isso que o estágio semântico fornece. Não é
que grep e embedding sejam alternativas: é que um responde *onde* e o outro responde *o quê*,
e a falha de 04/set foi ter só o segundo.

### 6.2 A abstenção — requisito atendido, mas o sinal que eu projetei **perdeu**

O dono mandou tratar abstenção como requisito. Ela está implementada e mede 6/6 nos mesmos
controles negativos em que o `rag-piloto` mede **0/3**. Mas **o caminho até ela é um resultado
negativo que não vou esconder.**

**O sinal que eu projetei não funciona.** A hipótese era abstenção por *contraste semântico*,
`(sim_top1 - sim_mediana)/(sim_p99 - sim_mediana)`: assunto presente teria topo destacado do
próprio fundo. Medido em 20 controles:

| | negativos (ausentes) | positivos (presentes) | separa? |
|---|---|---|---|
| contraste, 18.624 chunks | 1,690 – 2,058 | 1,744 – 2,788 | **não** |
| contraste, 778 chunks | 1,311 – 1,647 | 1,202 – 1,629 | **não, e inverte** |
| cosseno absoluto top1 | — | — | **não, e inverte** |

No índice de 778 chunks o assunto **ausente** deu contraste **1,63** contra **1,54** do
presente. O sinal aponta para o lado errado.

**O que separa, medido:** `cobertura_lexical` — a fração dos termos distintos da consulta que
existem em algum lugar do corpus. Sobre 20 controles (10 presentes, incluindo **5 paráfrases
deliberadas** em vocabulário deslocado; 10 ausentes):

- **abstém corretamente em 9/10 dos ausentes**;
- **abstenção falsa em 1/10 dos presentes**.

**E os dois erros não são azar — caem exatamente onde a regra é estruturalmente fraca, e isso
importa mais que a taxa:**

- a única abstenção falsa foi numa consulta com **erro de digitação** (`squarfree`, `zeross`,
  `riemannn`). A saída **nomeia os termos ausentes**, então a falha é legível e se conserta na
  leitura — ao contrário do zero silencioso do `grep` que `OP-598` mediu, que não dizia nada;
- o único ausente não capturado foi *"algoritmo de Shor para fatoração em computador
  quântico"*, cujos tokens **todos existem espalhados** neste acervo (há material de RH
  quântica). **Cobertura lexical mede vocabulário, não assunto.** Essa é a fraqueza
  estrutural da regra, não um caso infeliz.

**Limite declarado:** 20 controles é amostra pequena e escolhida por mim; a regra penaliza
paráfrase, que é a capacidade pela qual a busca semântica existe. Ela é defensável porque a
abstenção é **legível** (diz quais termos faltaram) e **reversível**
(`RAG_LIMIAR_COBERTURA=0` desliga). **Não é prova de ausência**, e a própria saída diz isso.
Os cinco sinais candidatos continuam publicados em `sinais_candidatos` para quem recalibrar.

### 6.3 Critério 2 — vazão — **PASSOU, com 40x de folga**

Teto: 24 h. **Medido: 2.148,5 s = 35,8 min** de parede para 18.624 chunks (115,3 ms/chunk
médio). A projeção de `OP-602` para escopo comparável era ~13 h.

### 6.4 Critério 3 — tamanho e latência — **PASSOU nas duas pernas**

| perna | teto | medido | folga |
|---|--:|--:|--:|
| tamanho do índice | 1 GB | **90,02 MiB** | 11,4x |
| latência de consulta | 10 s | **381 ms** (mediana de 3, processo novo) | 26x |

Índice: `corpus-vetores.f32` 72,75 MiB + `corpus-lexico.json` 9,94 MiB + `corpus-meta.json`
7,32 MiB. **5.068 B/chunk contra 14.667 B/chunk do piloto — 2,89x menor.**

Latência em **máquina quiescente** (carga de CPU 2%, 9,3 GB livres, nenhum outro agente,
nenhuma indexação): carga 105 ms, embedding 231 ms, similaridade 21 ms, BM25 1 ms.
**61% da latência é o embedding da consulta, que não depende do tamanho do índice.** A parte
que escala com o corpus é 127 ms.

**Medição contaminada, declarada:** durante a indexação a **mesma** consulta levou
**8.134 ms** (embedding 8.125 ms), porque ficava na fila atrás de um lote de 64 chunks —
Ollama serializa. Consulta concorrente com reindexação chega a ~80% do teto. Não estoura, mas
a folga desaparece, e quem reindexar precisa saber.

---

## 7. Anomalias, reportadas antes de interpretadas

1. **A explicação de `OP-602` para a própria medição lenta não se sustenta.** A oportunidade
   atribui os 2.048 ms/chunk à contenção por subagentes. Mas `llama-server` acumulou
   **268,1 s de CPU em ~292 s de parede** — `cpu/parede ~ 0,92`, isto é, **~1 núcleo de 12**.
   Contenção em 12 núcleos não explica um fator 11,4. O que era esperado: se a causa fosse
   contenção, a razão cpu/parede seria baixa. O que foi observado: ela é ~1, o processo é
   monothread e não disputa. **O teste que distingue:** remedir com carga sintética controlada
   em N núcleos. Não foi feito. O número novo está estabelecido; **o diagnóstico do antigo
   não**, e fica em aberto.
2. **A vazão é limitada por caractere, não por chunk.** `ms/chunk` variou de 283 a 115 dentro
   da mesma corrida conforme a máquina esvaziou e conforme o tipo de arquivo mudou;
   `chars/s` ficou estável em ~4.400–5.100. Publicar `ms/chunk` como constante de projeto
   erraria por 2,5x.
3. **`research/evidencias` tem 30,2% de duplicação interna** e `research/projecoes` 27,5% —
   ambos entraram no índice mesmo assim, porque são pequenos (630 e 462 chunks) e a
   duplicação não chega perto dos 83% que justificaram cortar `research/tarefas`. Registrado
   por ser um número que ninguém pediu e que ninguém tinha medido.

---

## 8. O que NÃO foi medido, e o limite do que esta entrega afirma

- **Não medi se o híbrido continua vencendo neste corpus.** `.rag/benchmark-contexto-ponta-a-ponta.md`
  elege `RAG + grep` (6/6 tarefas, 13/13 fatos) contra RAG puro (1/6, 4/13), e `hibrido.js` foi
  desenhado sobre esse resultado. Mas o próprio relatório declara: *"casos cobrem governança e
  ferramentas, não bundles científicos"*. Que a vantagem sobreviva a um corpus 24x maior é
  **hipótese herdada**, não medição desta tarefa. Proposto em `propostas.md`.
- **Não medi degradação de ranking com o corpus maior**, que `OP-602` chama de risco central.
  O que existe é **um** caso (o critério de morte 1) que melhorou de "fora do top 10" para
  "1º e 3º". Um caso não é curva. `benchmark-rag-complexo.js` só sabe rodar contra
  `.rag/index.json` e os casos dele são de governança — rodá-lo contra o índice novo exigiria
  adaptá-lo, e isso é outra tarefa.
- **Não medi a qualidade da abstenção fora dos 20 controles**, e eles são meus.
- **Não reconferi os números de B1 e B2** (`benchmark-comparativo.md` e
  `benchmark-contexto-ponta-a-ponta.md`): são leitura de `OP-602`, citados como medição de
  terceiro. B3, B4 e B5 foram lidos integralmente nesta rodada.
- **Não resolvi a propriedade dos ponteiros.** Para entidade em fase `migrada`,
  `propriedade.md` diz que o lado `research/` é autoritativo, e este índice devolve o ponteiro
  **legado** porque `research/linhagens` ficou fora. Dívida declarada, proposta como tarefa.
- **Não toquei em `T-120`, `T-148`, `T-150` nem no lab de fine-structure.** Ordem do dono.
  `research/labs/unificacao-fine-structure-alpha/lab.md` aparece no top 10 do critério de
  morte 1 como **ponteiro**; nada foi lido dele nem afirmado sobre ele.
- **Esta entrega não promove claim.** `C-090` continua `reproducao_resultado_conhecido` com a
  classificação que já tinha; `OP-591` continua com a "Busca de duplicata" errada, e consertar
  aquilo é de `OP-595`, não desta tarefa.

---

## 9. A estrutura abstrata se aplica a outra frente?

**Sim.** A estrutura é: **um instrumento que nunca diz "não sei" produz falso negativo e falso
positivo pelo mesmo mecanismo — ausência de denominador.** `OP-598` mediu a metade literal (o
`grep` que aborta e devolve zero com exit 0, e o zero parece resposta); esta tarefa mediu a
metade semântica (o RAG que devolve seis arquivos para uma pergunta sobre algo que não existe,
e os seis parecem resposta). São o mesmo defeito com o sinal trocado.

**Frentes candidatas:** (a) o portão de precedência `portao-precedencia.js`, que já tem teto de
triagem e controle positivo mas cujo *zero* continua sendo "zero hits para estas consultas" —
o mesmo problema, já parcialmente resolvido ali por norma escrita e não por código; (b) o
`detector-tautologia-v2.js`, cujo veredito "não é tautologia" não distingue "testei e não é" de
"não soube testar"; (c) qualquer gate do harness que devolva booleano sem devolver a população
sobre a qual decidiu.

**Custo real de testar:** baixo para (a) e (b) — é acrescentar um campo de abstenção e um
controle negativo declarado, na forma que esta tarefa acabou de calibrar. **Risco de falsa
analogia: alto**, e está medido aqui mesmo — a regra de abstenção que funciona para busca
(cobertura de vocabulário) **não transfere** para um gate numérico, onde não há "termos da
consulta". A estrutura que transfere é *"publique o denominador e permita a recusa"*, não a
regra concreta.

---

## 10. Artefatos

| arquivo | o que é |
|---|---|
| `outbox/codigo/indexar-corpus.js` | o gerador: corpus decidido por censo, `.tex` incluído, float32 L2-normalizado, léxico invertido. Reaproveita `criarChunks` do piloto por `require` para que a chunkagem seja idêntica |
| `outbox/codigo/buscar-corpus.js` | a consulta, com abstenção e os cinco sinais candidatos publicados |
| `outbox/codigo/hibrido.js` | o encaixe com `busca-literal.js` de `T-150`: estágio semântico localiza, estágio literal confirma, abstenção propaga |
| `outbox/codigo/calibrar-e-testar.js` | calibração da abstenção + critério de morte 1, com conferência de vazamento do gabarito |
| `outbox/tabelas/vazao-ollama.txt` | a remedição, com estado de máquina e `cpu/parede` |
| `outbox/tabelas/censo-de-chunks.json` | censo exato por diretório |
| `outbox/tabelas/formato-json-vs-float32.txt` | contestação do argumento (a), com o custo de precisão |
| `outbox/tabelas/tamanho-e-latencia-do-indice.txt` | critério de morte 3, com a medição contaminada declarada |
| `outbox/tabelas/calibracao-abstencao.json` | 11 controles + critério de morte 1 no índice novo |
| `outbox/tabelas/estresse-abstencao-parafrase.txt` | os 9 controles que quebram a regra nos dois sentidos |
| `outbox/tabelas/linha-de-base-corpus-da-norma.json` | o "antes": mesmo motor, corpus de 0,7% |
| `outbox/tabelas/hibrido-caso-op-591.json` | os dois estágios no caso que motivou tudo |

O índice em si (`.rag/corpus-*`) **não é artefato versionado**: `.rag/` está no `.gitignore`
porque é projeção regenerável, e o comando que o regenera está no cabeçalho de cada tabela.
