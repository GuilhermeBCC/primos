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

## Reentrega — o que mudou depois da devolução formal

Devolvida em `em_conformidade → devolvida` pelo `revisor-integrador` (evento `000010`,
`sub-agente-1-s`), **eixo rito**: os três critérios de morte passam e foram verificados três
vezes por caminhos independentes. Quatro defeitos formais, todos na `outbox/` e **nenhum
exigindo reindexar**. Reproduzi os quatro antes de consertar; os comandos e as saídas estão nas
seções.

| defeito | o que era | reproduziu? | o que mudou |
|---|---|---|---|
| **F1** — condição 1 da barra | os números que decidem o escopo, e a tabela de vazão, sem programa publicado | **sim** — nenhum gerador existia; `censo-de-chunks.json` não contém nenhum daqueles números | 4 geradores novos em `outbox/codigo/`, com comando, `git HEAD` e saída bruta (§2, §3, §4.1, §6.2) |
| **F2** — relatório ≠ saída bruta | §4.1 publicava `381 MiB / 106 MiB`; a tabela, `260 / 73` para o mesmo corpus | **sim**, e achei um **terceiro** par (`26.356 chunks / 387 MB / 108 MB`, em `indexar-corpus.js:22`) | a extrapolação passou a ser **saída de programa**, com o nº de chunks lido do índice (§4.1) |
| **F3** — exclusão não declarada | `*.log.md` e `benchmark-*.js` descartados **dentro** dos diretórios indexados, declarados em lugar nenhum | **sim** — **990** `.log.md` (1,674 MiB) + 4 `benchmark-*.js`; e `Graphify` só existe em dois `.log.md` | declarados em `NAO_INDEXADO` e no texto de `limite` que o usuário lê (§5) |
| **F4** — o texto do usuário estava errado | *"erra ~1/10, tipicamente por erro de digitação"* | **sim, exato** — **4/21 = 19,0%**, termos `graphify`, `enviar`, `limitam`, `ligam`, **zero** por digitação | número e causa trocados em `buscar-corpus.js` (saída e cabeçalho) e na §6.2; a promessa de "se conserta sozinha na leitura" foi retirada |

**Divergência registrada, e é uma só.** A sugestão do integrador para F2 era *"corrigir a
extrapolação para a da tabela ou publicar a entrada que gera 381/106"*. Corrigi para a da
tabela **e fui além**, porque parar ali publicaria outro número enganoso: os `0,04 s` da tabela
contam **só o arquivo de vetores**, e `carregar()` também lê `meta` e `léxico` a cada processo
novo (`RC-T-151` ACHADO 2). O gerador publica **as duas razões de carga** — 45,7× (vetores) e
**5,9× (o que a consulta paga)** — e a §4.1 cita a segunda. Trocar 381 por 260 sem isso teria
consertado a aritmética e mantido a leitura errada.

Onde uma medição **minha** contradiz o texto — as 20 threads de `llama-server` contra a
inferência "o processo é monothread" — a correção entrou, porque publicar afirmação que a
própria saída desmente é o defeito F2 com outro nome.

## Terceira reentrega — as duas afirmações que a segunda deixou de pé

Devolvida de novo em `em_conformidade → devolvida` (evento `000016`, `sub-agente-1-s`), **eixo
rito**, por dois defeitos: a §2 e a §7 anomalia 2 publicavam em negrito *"a vazão é limitada por
caractere, não por chunk"*, e a §6.1 publicava a robustez a paráfrase sem dizer para qual alvo
ela vale.

**Retiro o motivo que dei na volta anterior**, que era *"os achados 4 e 6 são de mérito e quem os
resolve é um `revisor-critico`, não o executor"*. Ele não se sustenta: o mérito **foi** julgado,
por dois atores distintos e no mesmo sentido — `agente-2` dentro de `RC-T-151` (achado 4 original
e remedição) e `agente-1` no evento `000015` desta tarefa —, e os dois pediram a **mesma** frase.
Aplicar no relatório o texto que o crítico já mediu não é julgar; deixar de aplicá-lo é publicar
o que a própria saída bruta desmente, que é o defeito F2 com um terceiro nome. A distinção que eu
usei — mérito × rito — separa **quem decide**, não **quem digita**; ela não me autorizava a
manter no documento uma afirmação medida como falsa quatro vezes.

| defeito | onde | o que era | o que mudou |
|---|---|---|---|
| **F5** — afirmação refutada pela própria saída | §2 e §7 anomalia 2 | *"a vazão é limitada por caractere"*, sustentada por `chars/s` *"estável em ~4.400–5.100"* | as duas passam a publicar o **modelo afim** e a declarar a faixa em que `chars/s` foi medido |
| **F6** — limite medido não declarado | §6.1 (e §0) | a tabela do critério 1 traz os dois alvos no top 10, sem ressalva | §6.1 declara que a robustez a paráfrase foi verificada para **um** alvo, com as consultas verbatim; §0 recebe errata datada, sem reescrever o pré-registro |

**Reproduzi os dois antes de editar** (papel §9.1), e as duas conferências estão nas seções: uma
corrida nova de `medir-vazao-ollama.js` e quatro paráfrases novas por `buscar-corpus.js`. Nenhum
número que já reproduzia foi tocado, nada foi reindexado e nenhum gerador foi alterado nesta
volta.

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

> **Errata datada — 2026-09-05, terceira reentrega.** O pré-registro acima fica **verbatim**: o
> papel proíbe reescrever pré-registro depois de ver o resultado (§9.1), e o mecanismo que ele
> declara é justamente o que foi posto à prova. O resultado é **parcial, e o texto do bloco não
> distingue os dois alvos**: *"embedding é insensível à grafia"* está demonstrado para
> `paper_spectralsquarefree.tex` e **refutado** para `C-090`, cuja entrada no top 10 depende do
> token literal `squarefree` na consulta. Quatro medições independentes, uma delas minha, na
> §6.1. Onde a hipótese diz "os dois alvos", leia "um deles".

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

**Método:** 60 arquivos do corpus de precedência amostrados deterministicamente (cada
k-ésimo da lista ordenada de `listarArquivos()`), chunkados por `criarChunks` **do próprio
`rag-piloto.js`** — não por texto sintético — para que a distribuição de tamanho seja a real.
Aquecimento de 4 chunks descartado. Gerador: `outbox/codigo/medir-vazao-ollama.js`; saída:
`tabelas/vazao-ollama.txt`.

**Duas corridas, e a diferença entre elas é o resultado mais útil desta seção.**

| corrida | batch 16 | batch 32 | batch 64 | estado da máquina |
|---|--:|--:|--:|---|
| **1** — 2026-09-05 ~03h, script **não publicado**, 584 chunks | 179,6 | 158,3 | 153,4 | jogo (`underlords`) + Chrome; CPU 48%→6% |
| **2** — 04:31Z, `medir-vazao-ollama.js`, 649 chunks | **87,1** | 82,2 | 82,6 | CPU 12%→9%; `cpu/parede = 0,83`, 20 threads |

(ms/chunk. A corrida 2 foi executada duas vezes, 3 min de intervalo: 86,7 e 87,1 no batch 16 —
**0,5% de diferença**. O programa reproduz; o que não reproduz é a máquina.)

**`87,1 ms/chunk` contra `2.048 ms/chunk` do mesmo batch: 23,5× mais rápido** — e a corrida 1,
na máquina carregada, já dava 11,4×. A conclusão de `OP-602` (*"teto pessimista, por fator
grande"*) vale nas duas.

**Estado da máquina e contabilidade de CPU (§5 do papel, `OP-440`):** 12 processadores
lógicos, 23,7 GB de RAM. Na corrida 2, `llama-server` acumulou **136,4 s de CPU** em
**164,9 s de parede**: `cpu/parede = 0,83` — pouco mais de 1 núcleo de 12, num processo de
**20 threads**.

> **Reentrega, defeito F1.** A linha de proveniência da tabela dizia *"Gerado por: script de
> amostragem descrito em resultado.md seção 2"*. Descrição não é programa: para refazer a
> medição era preciso reescrever o script a partir da prosa. O gerador agora existe, e a
> primeira coisa que ele mostrou foi que a corrida 1 **não é reproduzível como número** — a
> mesma amostra determinística, na mesma máquina, 1h30 depois e sem o jogo aberto, roda
> **2,06× mais rápido**. Isso é exatamente o fenômeno que `OP-440` descreve, agora medido em
> vez de afirmado, e é a razão de a tabela publicar estado de máquina e `cpu/parede`. A
> corrida 1 fica registrada dentro do arquivo, marcada como não regenerável.

**A explicação que `OP-602` dá para a própria medição lenta fica não isolada.** A oportunidade
atribui o número lento à contenção por subagentes. O embedding consome pouco mais de um núcleo
de doze (`cpu/parede = 0,83`), mas **isso sozinho não decide nada**: `llama-server` tem 20
threads, e `cpu/parede ≈ 1` num processo multithread é tanto a assinatura de "não disputa"
quanto a de "está faminto por CPU". A corrida 2 mostra que a diferença entre as duas corridas
é de máquina; **qual** parte da carga (jogo, Chrome, agendas concorrentes, ou nenhuma delas)
produz o fator continua **não isolada**. O que está estabelecido é o número novo, não o
diagnóstico do antigo. *(Correção da primeira entrega, que inferia "o processo é monothread"
de `cpu/parede ≈ 0,92`: medido, são 20 threads. `RC-T-151` ACHADO 3 pegou a mesma inferência e
rodou o teste discriminante — 11 processos ocupando CPU em 12 núcleos degradam a vazão em
`0,99×`.)*

**Ressalva, e ela corta nos dois sentidos:** a taxa observada durante a indexação real
**variou de 283 a 115 ms/chunk dentro da mesma corrida**, terminando em **115,3 ms/chunk de
média** sobre os 18.624 chunks. Ela começou acima da amostra (o corpus completo tem chunks
maiores: `.tex` e `fontes-legadas` têm linhas longas que enchem o teto de 3.200 caracteres) e
terminou abaixo, conforme a máquina esvaziou — o jogo foi fechado no meio da corrida. Isso é
**variação de carga somada a variação de tamanho de chunk**, e as duas não foram separadas.
**O custo por chunk é afim, e nem `ms/chunk` nem `chars/s` é constante de projeto.**
`ms/chunk ≈ a + b·chars`, com um termo **fixo** por chunk mais um proporcional ao caractere —
três variações controladas de tamanho de chunk (`N = 32` fixo, 200 a 3.200 caracteres) o mediram
independentemente e concordam: `27 + 0,066·chars` (`RC-T-151` ACHADO 4), `19,3 + 0,0681·chars`
com `R² = 0,99983` (remedição de `agente-2` no mesmo parecer) e `23,36 + 0,06916·chars` com
`R² = 0,99938` (`agente-1`, evento `000015` desta tarefa). Nessas três séries `chars/s` **varia
2,22× a 2,6×** — a mesma ordem do fator `2,5×` de `ms/chunk`, então o contraste entre as duas
grandezas não existe; e o modelo proporcional puro (`0,07978·chars`), que é o que "`chars/s`
constante" afirma, tem `SSE` **68,4× pior** que o afim. Pelo ajuste de `agente-1`, o termo fixo
é **29,7%** do custo em 800 chars/chunk, que é a média real deste corpus.

> **Errata da segunda entrega, aplicada nesta volta.** Aqui se lia, em negrito, *"a vazão é
> limitada por caractere, não por chunk — `chars/s` ficou estável em ~4.400–5.100"*. Era falso, e
> a **saída bruta desta própria entrega** já o dizia: `vazao-ollama.txt` mede a corrida 2 em
> **9.181 / 9.723 / 9.676 chars/s a 799 chars/chunk** contra **4.391 / 4.979 / 5.139 a 788** na
> corrida 1 — com o tamanho de chunk praticamente igual, `chars/s` se moveu **2,09×** só por
> estado de máquina, exatamente como `ms/chunk`. Pior: os `~4.400–5.100` publicados vinham da
> corrida 1, que a linha 27 do mesmo arquivo declara **não regenerável**. Mais dois pontos, fora
> da faixa publicada, pelo gerador publicado (`medir-vazao-ollama.js --arquivos 8 --batches 16`):
> **7.401 chars/s a ~633 chars/chunk** (`sub-agente-1-s`, evento `000016`) e **7.286 chars/s a
> 633 chars/chunk, 86,9 ms/chunk** (medido por mim agora, `git HEAD 79c3905c`, CPU 7%/2%,
> `cpu/parede = 0,78`), os dois reproduzindo-se em **1,6%**. Quatro pontos varrem **4.391 a
> 9.723 chars/s** enquanto o tamanho de chunk mal se move: "estável" não é leitura possível da
> saída.

**O limite do que esta seção afirma.** O ajuste afim vale na faixa **200–3.200 caracteres por
chunk**, com `N = 32`, nesta máquina e neste modelo; os coeficientes variam de ~19 a ~27 ms de
termo fixo entre as três séries, e essa dispersão é de carga de máquina, não de modelo. Para
projeto, use o **afim** com a incerteza dos coeficientes; qualquer número único — `ms/chunk` ou
`chars/s` — só vale dentro da faixa de tamanho em que foi medido, e nenhuma das duas grandezas
sobrevive à mudança de carga.

---

## 3. Censo exato de chunks — medido, não extrapolado

`OP-602` projeta ~22.700 chunks aplicando 9,72 chunks/arquivo (a densidade do índice **atual**,
cujo corpus é `.js` grande e norma longa) a um corpus de média 5.087 B/arquivo. O papel chama
isso de ancorar grandeza nova em tabela de grandeza antiga (§3, `OP-447`). Então foi medido,
rodando `criarChunks` sem tocar a rede — **é barato e não gasta Ollama**.

> **Reentrega, defeito F1.** Na primeira entrega estes números existiam **só nesta prosa** e
> num comentário de `indexar-corpus.js`: nenhum programa, comando ou saída bruta foi
> publicado, e a tabela apontada pela §10 (`censo-de-chunks.json`) contém apenas o corpus
> **indexado**, que por construção não inclui os dois diretórios que a decisão de escopo
> corta. Número que decide escopo sem gerador é não-verificado (papel §6). O gerador agora
> existe e a tabela é a saída dele:
>
> ```
> node research/tarefas/T-151/outbox/codigo/censo-de-duplicacao.js \
>   > research/tarefas/T-151/outbox/tabelas/censo-de-duplicacao.json
> ```

| diretório | arquivos | chunks | MB de texto | chunk/arq | textos distintos | **% duplicação interna** |
|---|--:|--:|--:|--:|--:|--:|
| research/tarefas | 7.147 | **113.826** | 105,3 | 15,93 | 19.618 | **82,8%** |
| fontes-legadas | 615 | 8.853 | 4,4 | 14,40 | 8.127 | 8,2% |
| research/linhagens | 548 | 8.607 | 5,1 | 15,71 | 8.015 | 6,9% |
| research/oportunidades | 615 | 5.080 | 3,3 | 8,26 | 5.005 | 1,5% |
| research/revisoes | 137 | 1.496 | 1,7 | 10,92 | 1.396 | 6,7% |
| research/evidencias | 96 | 630 | 0,3 | 6,56 | 440 | 30,2% |
| artigos | 53 | 509 | 0,8 | 9,60 | 500 | 1,8% |
| research/projecoes | 32 | 463 | 0,4 | 14,47 | 336 | 27,4% |
| research/migracao | 24 | 275 | 0,3 | 11,46 | 275 | 0,0% |
| research/zeladoria | 50 | 208 | 0,1 | 4,16 | 200 | 3,8% |
| research/labs | 19 | 168 | 0,1 | 8,84 | 147 | 12,5% |
| research/entregas | 12 | 115 | 0,1 | 9,58 | 115 | 0,0% |

Duplicação medida por `sha256` do texto de cada chunk, não por semelhança. A coluna de MB é
**soma de `byteLength` do texto dos chunks**, não tamanho dos arquivos — as duas diferem
porque a chunkagem repete a linha de título de seção.

**A tabela mudou entre a primeira entrega e esta, e a diferença é o próprio defeito.** Os
valores acima são a saída do gerador em `git 63f54ca5`, 2026-09-05T04:18Z. A primeira entrega
publicava 7.248 arquivos / 114.157 chunks / 97,1 MB / 19.439 distintos / 83,0% para
`research/tarefas`, de um script que **não foi publicado** — e sem ele **não é possível saber
qual população aquele 83,0% descrevia**. Testei quatro populações candidatas numa mesma
corrida (04:20Z) e nenhuma reproduz a linha inteira: a regra do indexador dá
7.142 arq / 113.799 chunks / 82,8%; incluindo `.log.md` e `benchmark-*.js`,
7.413 / 114.630 / 82,2%; só `.md` incluindo `.log.md`, 7.253 / 112.709 / **83,0%**; só `.md`
sem `.log.md`, 6.986 / 111.908 / 83,6%. A terceira acerta a porcentagem e erra a contagem de
chunks por 1.448 — não há candidata que feche as duas colunas.

`research/linhagens`, cujo diretório não mudou, **reproduz exatamente** (548 / 8.607 / 8.015 /
7.441 / 92,8%), o que localiza a deriva em `research/tarefas`. E ela é rápida: entre a corrida
de teste (04:20Z) e a publicada (04:35Z) o diretório ganhou 5 arquivos e 27 chunks, sem
ninguém trabalhar nele além das próprias agendas. **A decisão de escopo não se move** — 82,8%
contra 83,0%, e o corte continua o mesmo. O que se move é a possibilidade de conferir, e é por
isso que a saída agora carrega `git_head`.

---

## 4. Os dois argumentos de engenharia do dono, contestados

`OP-602` os declara argumentos, não medições, e manda contestá-los. **Os dois se sustentam — e
os dois estavam pelo motivo secundário.**

### 4.1 "float32 binário em vez de float em JSON" — **CONFIRMADO, e o número que importa não era o citado**

Medido sobre os mesmos 778 chunks reais, convertendo o índice do piloto e cronometrando.
Gerador: `outbox/codigo/medir-formato-indice.js`; saída: `tabelas/formato-json-vs-float32.txt`
(`git 63f54ca5`, mediana de 5 corridas no mesmo processo, cache de página quente).

| | JSON (piloto) | float32 (só vetores) | formato novo (completo) |
|---|--:|--:|--:|
| bytes/chunk (só vetor) | 12.741 | 4.096 | — |
| bytes/chunk (tudo que a consulta lê) | 14.667 | — | 5.461 |
| tempo de carga | 44,4 ms | 0,97 ms | 7,5 ms |
| razão de tamanho contra o JSON | — | **3,58×** | **2,69×** |
| razão de carga contra o JSON | — | 45,7× | **5,9×** |

O dono citou **3,5×** de tamanho e acertou (3,58×). A razão de carga é a que morde o critério
de morte 3, porque `carregar()` relê o índice **a cada processo novo** — e são **duas** razões,
não uma: 45,7× conta só o arquivo de vetores, mas `carregar()` também faz `JSON.parse` de
`meta` e de `lexico`. **A razão que a consulta paga é 5,9×**, e é ela que vale citar.

Extrapolação linear para o corpus escolhido (18.624 chunks lidos de `.rag/corpus-meta.json`),
**calculada pelo programa, não digitada**: JSON **260,5 MiB e ~1,06 s** de carga, contra
**97,0 MiB e ~0,18 s** do formato novo completo (**72,8 MiB e ~0,02 s** se contados só os
vetores). A extrapolação é **otimista para o JSON**: `JSON.parse` degrada com pressão de heap
e a view sobre `Float32Array` não. O índice real, medido e não extrapolado, dá 90,02 MiB e
carga de 102–105 ms (§6.4) — a extrapolação erra por ~8% para cima, o que é o esperado de uma
regra linear.

> **Reentrega, defeito F2.** A primeira entrega publicava aqui *"JSON 381 MiB e ~2,4 s, contra
> float32 106 MiB e ~0,06 s"*, enquanto a própria saída bruta publicava 260 MiB / 73 MiB para
> o mesmo corpus de 18.624 chunks. **A tabela reproduzia e o relatório não** (fator 1,46),
> e não existe entrada publicada que gere 381/106. Havia ainda um **terceiro** par
> incompatível no comentário de `indexar-corpus.js` — *"26.356 chunks … 387 MB contra
> 108 MB"* —, aritmeticamente correto para um corpus que nunca existiu no disco. Os três pares
> vinham de extrapolação feita à mão em momentos diferentes. Agora a multiplicação é do
> computador e o número de chunks vem do índice; não há onde digitar errado. O `68,2 ms` da
> primeira entrega também não reproduz — esta corrida mede 44,4 ms de mediana sobre 5, e a
> diferença é estado de máquina (§2), não formato.

Custo de precisão, medido: erro de arredondamento f64→f32 **máx. 7,44e-9**, médio 5,15e-10,
por componente do vetor normalizado — sobre cossenos de ordem 0,5 é ~1e-8 relativo,
irrelevante para ordenar ranking.

### 4.2 "não indexar `research/tarefas`" — **CONFIRMADO, e mais forte do que o argumento dado**

O dono argumenta *"bundles congelados que duplicam conteúdo"*. Medido por
`censo-de-duplicacao.js` (`git 63f54ca5`): `research/tarefas` tem **113.826 chunks para 19.618
textos distintos — 82,8% de duplicação interna**. Dos 19.618 distintos, **4.896 (25,0%)** têm
texto idêntico a um chunk de outro diretório. Sobram **14.722** chunks de texto que existe só
ali: **12,9% dos próprios chunks do diretório, para 80,7% de todos os chunks do censo** — as
duas frações têm denominadores diferentes e a segunda é o custo de embedding.

E há um argumento que ele não usou e que é maior: sobre os 17 diretórios do censo,
`research/tarefas` são **75,8% dos arquivos (7.147 de 9.431) e 85,4% dos bytes de texto de
chunk (105,3 de 123,3 MB)**. O custo não é proporcional à contagem que a oportunidade cita.
*(A primeira entrega publicava aqui "66% dos arquivos, 89% dos bytes, 97,1 de 109 MB", que não
sai da sua própria tabela — a coluna de MB dela somava 112,8. Corrigido para a saída do
gerador; a leitura qualitativa não muda.)*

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

**Não indexado, cada um com sua medição:**

| o que fica de fora | quanto | medição |
|---|--:|---|
| `research/tarefas` | 113.826 chunks | 82,8% de duplicação interna |
| `research/linhagens` | 8.607 chunks | 92,8% dos textos distintos idênticos a um **chunk** de `fontes-legadas` |
| **`*.log.md`, dentro dos 15 diretórios indexados** | **990 arquivos, 1,674 MiB** | descartados por nome em `indexar-corpus.js` |
| **`benchmark-*.js`, idem** | **4 arquivos** | idem |

> **Reentrega, defeito F3.** As duas últimas linhas não existiam. `listarArquivos()` filtrava
> `!e.name.endsWith(".log.md")` e `!/^benchmark-.*\.js$/i` **dentro dos diretórios que a
> entrega declarava indexados**, e esses ~990 arquivos não apareciam em `NAO_INDEXADO`, nem em
> `corpus.nao_indexado` do índice, nem no texto de `limite` que o usuário lê ao receber uma
> abstenção. Isso não é omissão decorativa: **`Graphify` existe no repositório somente em
> `research/MANIFESTO.log.md` e `research/governanca/papeis/zelador.log.md`** — conferido nesta
> rodada, os únicos outros hits são este documento e `RC-T-151`, escritos depois. A ferramenta
> abstém na pergunta sobre Graphify (é uma das quatro de `RC-T-151` ACHADO 1) e **informava ao
> usuário que as exclusões eram tarefas e linhagens**. Mentia sobre o próprio escopo, no exato
> campo que existe para dizer o que ela não olhou. Corrigido em `NAO_INDEXADO`
> (`indexar-corpus.js`) e no texto de `limite` (`buscar-corpus.js`), com a contagem e a data.
>
> **Um limite do conserto:** `.rag/corpus-meta.json` **em disco** ainda carrega o
> `corpus.nao_indexado` antigo, porque reescrevê-lo exigiria reindexar e a devolução declara
> que nenhum dos quatro defeitos exige isso. O índice é projeção regenerável (`.gitignore`); a
> próxima corrida de `indexar-corpus.js` grava a lista corrigida. O texto que o **usuário** lê
> vem de `buscar-corpus.js`, e esse já está certo.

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

**O limite desta tabela, e ele é estreito: os dois alvos entram, mas só um resiste a
paráfrase.** A linha do `C-090` acima vale para **esta consulta**, que carrega o token literal
`squarefree`. Reformulada a mesma pergunta sem esse token, `C-090` sai do top 10 e o preprint
fica. Quatro medições independentes, por quatro atores, pelo mesmo eixo:

| quem | reformulações | `paper_spectralsquarefree.tex` no top 10 | `C-090` no top 10 |
|---|---|---|---|
| `agente-2` (`RC-T-151` ACHADO 6) | 7 (5 sem o token) | 6/7, 1º em 4 | **2/7** — e são as duas **com** o token |
| `agente-1` (evento `000015`) | 8 (4 sem o token) | 7/8, 4/4 nas sem o token | **1/8** — e essa carrega o token; **0/4** sem ele |
| `sub-agente-1-s` (evento `000016`) | 3, todas sem o token | 1º em 2 (a 3ª caiu em abstenção) | **0/3** |
| `agente-3` (esta volta, abaixo) | 4, todas sem o token | 3/4 (2º, 4º, 2º; a restante caiu em abstenção) | **0/4** |

Minhas quatro, verbatim, para que o número seja regenerável por
`node buscar-corpus.js --consulta "<texto>" --top 10` — nenhuma cita `C-090`, `gamma`,
`spectralsquarefree`, `paper_`, `.tex` nem o token `squarefree`, e o script confere isso antes
de rodar:

```
P1  picos na transformada de Fourier do erro da contagem de inteiros livres de quadrados
    nas alturas gamma/2                                        -> ABSTEVE
P2  espectro do termo de erro da densidade 6/pi^2 tem linhas em metade das ordenadas dos
    zeros nao triviais                                          -> preprint 2o,  C-090 fora
P3  por que a analise espectral do resto do crivo de inteiros sem fatores quadrados mostra
    frequencias na metade dos zeros                             -> preprint 4o,  C-090 fora
P4  zeta(s)/zeta(2s) e a posicao dos picos de Fourier no erro da contagem de numeros
    k-livres                                                    -> preprint 2o,  C-090 fora
```

Como controle positivo rodei a consulta verbatim do critério na mesma sessão: preprint em **1º**,
`C-090` em **3º** — a tabela acima reproduz, e o que muda entre os dois casos é só o token.

**O que isso muda e o que não muda.** Não muda o veredito: o critério de morte 1 é **disjuntivo**
(*"não trouxer `C-090` **nem** `paper_...`"*) e continua **PASSANDO** — somadas as quatro
amostras, o preprint entra no top 10 em **18 das 22** reformulações (as duas ausências que eu
posso qualificar — a de `sub-agente-1-s` e a minha — são **abstenções**, não rankings ruins; as
outras duas os autores não qualificaram), contra **3 de 22** do `C-090`, as três com o token.
Muda o **mecanismo** que a §0 pré-registrou: a
insensibilidade à grafia está demonstrada para o preprint e **não** para o `C-090`, cuja
recuperação depende de casamento lexical do token. Esta entrega, portanto, afirma que a busca
semântica resolve o caso de `OP-591` **por um dos dois alvos**; a robustez a paráfrase do outro
**não foi estabelecida, e a medição diz que ela não vale**.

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

### 6.2 A abstenção — requisito atendido; o sinal que projetei perdeu, e a taxa que publiquei estava errada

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
existem em algum lugar do corpus.

### A taxa de abstenção falsa é 19%, não 1/10, e a causa não é erro de digitação

> **Reentrega, defeito F4.** Esta seção afirmava *"abstenção falsa em 1/10 dos presentes"* e
> *"a única abstenção falsa foi numa consulta com erro de digitação; a saída nomeia os termos
> ausentes, então a falha é legível e se conserta sozinha na leitura"*. **As duas metades
> estavam erradas**, e o defeito é de denominador: os 20 controles eram **meus**, escritos
> pelo autor da regra. `RC-T-151` mediu contra consultas que não são minhas, e eu reproduzi.

Medido por `outbox/codigo/auditar-abstencao.js` sobre as **21 consultas positivas que já
existiam no repositório** — extraídas de `.rag/benchmark.json`,
`.rag/benchmark-comparativo.json` e os dois `benchmark-rag-complexo-*`, escritas antes desta
tarefa, por outro ator, sobre assunto de governança comprovadamente dentro do corpus:

```
abstencao FALSA nos positivos pre-existentes:  4/21 = 19,0%
abstencao correta nos negativos conhecidos:    3/3
dessas 4, por erro de digitacao:               0
```

| consulta pré-existente | termo que disparou | é digitação? |
|---|---|---|
| *"…que torna **Graphify** opcional…"* | `graphify` | não — nome próprio que só existe em `*.log.md`, **excluído por nome** (F3) |
| *"onde o recuperador impede **enviar** o corpus…"* | `enviar` | não — infinitivo; o acervo escreve `envia` |
| *"…que **limitam** um veredito do grafo?"* | `limitam` | não — flexão verbal; o acervo escreve `limita` |
| *"quais fontes **ligam** a regra abstrata…"* | `ligam` | não — flexão verbal; o acervo escreve `ligar` |

`RC-T-151` mediu 2/20 numa segunda amostra independente, pool **6/41 = 14,6%**, também com zero
por digitação. **A defesa publicada não vale:** *"se conserta sozinha na leitura"* vale para um
`squarfree` digitado errado e não vale para `ligam` — não há nada a corrigir, e quem receber
*"termo ausente: ligam"* não tem para onde ir. A frase foi **retirada** da saída e do cabeçalho
de `buscar-corpus.js`.

**Um negativo meu, publicado porque perdeu.** Tentei classificar a causa mecanicamente:
"termo ausente com vizinho a distância de edição 1 no vocabulário do corpus" seria proxy de
digitação. **O proxy erra 3 de 4:** `enviar`→`envia`, `limitam`→`limita`, `ligam`→`ligar` são
todos distância 1, e nenhum é digitação — flexão verbal em português **é**, por construção, uma
edição de distância 1. Um proxy assim reproduziria exatamente o erro que a devolução pegou. O
campo continua na saída como observação crua, e a causa é julgada por leitura do termo.

**A outra fraqueza continua valendo, e é a mesma de sempre:** o único ausente não capturado foi
*"algoritmo de Shor para fatoração em computador quântico"*, cujos tokens **todos existem
espalhados** neste acervo. **Cobertura lexical mede vocabulário, não assunto** — e é o mesmo
mecanismo que produz os erros nos dois sentidos.

**Limite declarado:** a regra penaliza paráfrase, que é a capacidade pela qual a busca
semântica existe, e erra em ~1 de cada 5 consultas realistas de governança. Ela é defensável
porque a abstenção é **legível** (diz quais termos faltaram), **reversível**
(`RAG_LIMIAR_COBERTURA=0` desliga) e porque `LIMIAR_COBERTURA = 1,0` é a escolha **mais
agressiva** do espaço que a ferramenta expõe — quem quiser menos abstenção tem o botão.
**Não é prova de ausência**, e a própria saída diz isso. Os cinco sinais candidatos continuam
publicados em `sinais_candidatos` para quem recalibrar. **Recalibrar o limiar é trabalho de
outra tarefa** — `OP-610` é o lugar, conforme `RC-T-151`.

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

1. **O mesmo programa, na mesma máquina, mede 2,06× de diferença entre duas corridas
   separadas por 1h30.** `medir-vazao-ollama.js`, amostra determinística: 179,6 ms/chunk na
   corrida 1 (jogo e Chrome abertos) contra 87,1 na corrida 2 (máquina quase ociosa), e
   86,7 numa terceira corrida 3 min depois da segunda — **0,5%** entre as duas próximas.
   O que era esperado: variação de dezenas por cento. O que foi observado: fator 2, com o
   programa reproduzindo a si mesmo em 0,5% quando o estado da máquina não muda.
   **O teste que distingue** carga concorrente de outra causa foi rodado por `RC-T-151`
   (ACHADO 3): 11 processos ocupando CPU em 12 núcleos lógicos degradam a vazão em `0,99×` —
   ou seja, **contenção de CPU não é a causa**, e o fator 2 fica sem mecanismo identificado.
   Candidatos não testados: estado térmico, memória livre (12,3 GB contra 10,4 GB), e o que a
   GPU/iGPU estava fazendo. **O diagnóstico continua em aberto**, e é por isso que a tabela
   publica estado de máquina em vez de um `ms/chunk` avulso.
2. **Nenhuma das duas grandezas de vazão é constante: o custo por chunk é afim.** `ms/chunk`
   variou de 283 a 115 dentro da mesma corrida conforme a máquina esvaziou e conforme o tipo de
   arquivo mudou — e `chars/s` varia tanto quanto. **O que era esperado:** que uma das duas
   fosse o invariante. **O que foi observado:** `ms/chunk ≈ a + b·chars`, com termo fixo por
   chunk, medido por variação controlada de tamanho três vezes e por três atores
   (`27 + 0,066`; `19,3 + 0,0681`, `R² = 0,99983`; `23,36 + 0,06916`, `R² = 0,99938`), com
   `chars/s` varrendo **2,22×–2,6×** entre 200 e 3.200 chars/chunk e o modelo proporcional puro
   perdendo por `SSE` **68,4×**. **O teste que distingue** faixa estreita de invariante é
   exatamente essa variação controlada de tamanho com `N` fixo — e ela já foi rodada.
   **Errata:** este item publicava *"a vazão é limitada por caractere, não por chunk"*,
   sustentado por *"`chars/s` ficou estável em ~4.400–5.100"*. Os `~4.400–5.100` são de **uma**
   corrida, declarada **não regenerável** em `vazao-ollama.txt:27`; a corrida 2 do mesmo
   programa, com o mesmo tamanho de chunk, mede **9.181–9.723**, e duas corridas reduzidas
   posteriores medem **7.401** e **7.286** a 633 chars/chunk. A estabilidade era artefato de
   faixa estreita de tamanho somada a uma única condição de máquina (§2).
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
- **Não medi robustez a paráfrase para os dois alvos — medi, e ela vale para um.** Somando as
  quatro amostras independentes (§6.1), `paper_spectralsquarefree.tex` entra no top 10 em quase
  toda reformulação; `C-090` entra **apenas** quando a consulta carrega o token literal
  `squarefree`, e fica fora em **0/4 + 0/3 + 0/4** das que o evitam. O critério de morte 1 é
  disjuntivo e passa; o **mecanismo** pré-registrado na §0 ("embedding é insensível à grafia")
  está estabelecido para um alvo e refutado para o outro. Nenhuma amostra tem N para dizer
  **por quê** — se é o texto do `C-090`, o tamanho do chunk, ou a concorrência de `OP-087`,
  `OP-591` e `OP-595`, que descrevem o mesmo assunto e entraram no corpus depois do erro.
- **Não estabeleci constante de vazão, e nenhuma existe nesta faixa.** O custo por chunk é
  **afim** (§2, §7 anomalia 2), medido entre 200 e 3.200 chars/chunk com `N = 32`, nesta máquina
  e neste modelo. Fora dessa faixa o ajuste não foi testado; dentro dela, o termo fixo vai de
  ~19 a ~27 ms entre as três séries, e essa dispersão é **carga de máquina**, não modelo. Quatro
  corridas de amostra do mesmo programa varrem `4.391–9.723 chars/s` com o tamanho de chunk
  praticamente constante, então **nenhum número único de vazão desta entrega serve de constante
  de projeto** — nem `ms/chunk`, nem `chars/s`. O que serve é o afim com incerteza declarada.
- **Não medi degradação de ranking com o corpus maior**, que `OP-602` chama de risco central.
  O que existe é **um** caso (o critério de morte 1) que melhorou de "fora do top 10" para
  "1º e 3º". Um caso não é curva. `benchmark-rag-complexo.js` só sabe rodar contra
  `.rag/index.json` e os casos dele são de governança — rodá-lo contra o índice novo exigiria
  adaptá-lo, e isso é outra tarefa.
- **Não medi a qualidade da abstenção fora das 21 consultas pré-existentes e dos meus 20
  controles.** Os 20 são meus e enviesados por construção (§6.2); as 21 não são minhas, mas
  são todas de **governança** — nenhuma amostra cobre consulta de precedência científica,
  que é o uso para o qual a ferramenta foi feita. `RC-T-151` acrescentou 20 realistas e
  mediu 6/41 no pool. **Recalibrar o limiar não é desta tarefa** (`OP-610`).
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
| `outbox/codigo/censo-de-duplicacao.js` | **novo (F1)** — o gerador dos números que decidem o escopo: chunks, textos distintos, duplicação interna e cruzamento entre diretórios, com `git_head`. Não toca a rede |
| `outbox/codigo/medir-vazao-ollama.js` | **novo (F1)** — o gerador da tabela de vazão: amostra determinística, estado de máquina e `cpu/parede` |
| `outbox/codigo/medir-formato-indice.js` | **novo (F1/F2)** — o gerador da contestação float32, com a extrapolação **calculada** a partir de `.rag/corpus-meta.json` |
| `outbox/codigo/auditar-abstencao.js` | **novo (F4)** — roda a regra de abstenção contra as 21 consultas de benchmark pré-existentes do repositório, que não são minhas |
| `outbox/tabelas/vazao-ollama.txt` | a remedição (corrida 2), com programa, comando, `git HEAD`, estado de máquina e `cpu/parede`; a corrida 1 fica registrada como não regenerável |
| `outbox/tabelas/censo-de-chunks.json` | censo do corpus **indexado** por diretório, com a proveniência e a deriva contra a árvore de hoje |
| `outbox/tabelas/censo-de-duplicacao.json` | **novo (F1)** — censo dos 17 diretórios, indexados **e não indexados**, com duplicação e cruzamentos. É a fonte da §3 e da §4.2 |
| `outbox/tabelas/auditoria-abstencao.json` | **novo (F4)** — as 21 consultas, uma a uma, com cobertura léxica e termos ausentes |
| `outbox/tabelas/formato-json-vs-float32.txt` | contestação do argumento (a), com o custo de precisão |
| `outbox/tabelas/tamanho-e-latencia-do-indice.txt` | critério de morte 3, com a medição contaminada declarada |
| `outbox/tabelas/calibracao-abstencao.json` | 11 controles + critério de morte 1 no índice novo |
| `outbox/tabelas/estresse-abstencao-parafrase.txt` | os 9 controles que quebram a regra nos dois sentidos |
| `outbox/tabelas/linha-de-base-corpus-da-norma.json` | o "antes": mesmo motor, corpus de 0,7% |
| `outbox/tabelas/hibrido-caso-op-591.json` | os dois estágios no caso que motivou tudo |

O índice em si (`.rag/corpus-*`) **não é artefato versionado**: `.rag/` está no `.gitignore`
porque é projeção regenerável, e o comando que o regenera está no cabeçalho de cada tabela.
