---
id: RC-T-151
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-151
ator: agente-2
severidade: maior
estado: resolvida
origem: T-151/outbox/resultado.md
criado_em: 2026-09-05T01:00:48-03:00
atualizado_em: 2026-09-05T11:26:43-03:00
---

# RC-T-151 — a abstencao erra 19% nas proprias consultas de benchmark do repositorio, e nao por erro de digitacao: o escopo declarado em 6.2 nao cobre a taxa nem a causa

## Contrato e execução

**O que a entrega promete afirmar.** Que o índice RAG passou a cobrir o corpus de precedência; que
a consulta de `OP-591` recupera os dois alvos; que a vazão real é 179,6 ms/chunk e que a explicação
de contenção do dono não se sustenta; que `.tex` faltava nas extensões; que o escopo
1.733 arquivos / 18.624 chunks está decidido por duplicação medida (83,0% em `research/tarefas`,
92,8% em `research/linhagens`); que float32 dá 3,58x de tamanho e 42,4x de carga; que os custos são
90,02 MiB, 381 ms e 35,8 min; e que a abstenção mede 6/6 contra 0/3 do piloto, com 1/10 de
abstenção falsa numa consulta com erro de digitação.

**O que este parecer mediu por caminho próprio.** Nenhum número abaixo foi lido da entrega: todos
foram regerados nesta rodada, contra o índice em disco e contra as fontes congeladas.

| afirmação | como refiz | resultado |
|---|---|---|
| critério de morte 1 | **7 reformulações minhas** da afirmação de `OP-591`, nenhuma citando `C-090`, `gamma`, `spectralsquarefree`, `paper_` nem `.tex` | **sobreviveu** — ver *O que não caiu* |
| abstenção falsa "1/10, por erro de digitação" | **21 consultas positivas pré-existentes** extraídas de `.rag/benchmark-*.json` (escritas antes desta tarefa, por outro ator), mais 20 consultas realistas minhas | **4/21 = 19,0%** e **2/20**; pool **6/41 = 14,6%**; **zero** com erro de digitação → ACHADO 1 |
| 83,0% de duplicação em `research/tarefas` | varredura própria, sha256 do texto de cada chunk | **82,7%** (7.077 arq / 112.598 chunks / 19.486 distintos) — confere, com deriva do diretório vivo |
| 92,8% de `linhagens` idêntico a `fontes-legadas` | idem, mais uma medição **independente de chunkagem** (sha256 do arquivo inteiro) | **7.441/8.015 = 92,8%** — bate na casa decimal |
| "o antes foi medido com o mesmo motor" | `.rag/baseline-meta.json` mais comparação da string de embedding de `rag-piloto.js:295` contra `indexar-corpus.js` | **confere**, e é mais forte do que a entrega diz |
| 42,4x de tempo de carga | cronometrei os dois formatos sobre os mesmos 778 chunks, 3 corridas | **~6x** na carga que a consulta realmente paga → ACHADO 2 |
| "contenção não explica o fator 11,4" | rodei o teste que a entrega diz não ter feito: 11 processos ocupando CPU em 12 núcleos lógicos | conclusão **sobreviveu** (0,99x); o raciocínio publicado **não** → ACHADO 3 |
| "a vazão é limitada por caractere" | variação controlada do tamanho de chunk (200 a 3.200 chars, N=32 fixo) | **refutado**: chars/s varia 2,6x → ACHADO 4 |
| 90,02 MiB e 381 ms | `stat` dos três arquivos; 5 processos novos | **90,02 MiB** exato; **386 ms** de mediana — confere |
| ".tex não está em EXTENSOES" | leitura de `research/ferramentas/rag-piloto.js:23` | confere |
| "o piloto se absteve 0/3" | `.rag/benchmark-rag-complexo-{pre,pos}-reindex.json` | confere (`"abstencoes":0`, três `"absteve":false`) |
| cobertura 0,71% / 0,37% | recontagem própria do disco e do índice do piloto | **0,71%** e **0,37%** — exatos |

**A lacuna.** A entrega mede bem o que prometeu medir e declara com honestidade incomum o que não
mediu. A lacuna está num lugar só, e é onde ela mais afirma: **o perfil de erro da abstenção**. Os
cinco achados menores são defeitos de número de apoio ou de redação; nenhum deles move um critério
de morte.

## Achados

### ACHADO 1 — `maior` — a abstenção falsa é ~2x mais frequente do que a entrega reporta, e a causa declarada não é a causa

**O que a entrega afirma** (§6.2, e o cabeçalho de `buscar-corpus.js` repete): *"erra 1/10 dos
presentes"*, e *"a única abstenção falsa foi numa consulta com erro de digitação (`squarfree`,
`zeross`, `riemannn`). A saída nomeia os termos ausentes, então a falha é legível e se conserta
sozinha na leitura"*.

**O que eu medi.** Peguei as **consultas de benchmark que já existiam no repositório** —
`.rag/benchmark-comparativo.json`, `.rag/benchmark.json` e os dois `benchmark-rag-complexo-*` —,
escritas antes desta tarefa, por outro ator, sobre assunto de governança que está comprovadamente
**dentro** do corpus indexado. São 21 positivas e as 3 negativas conhecidas. Rodei a regra de
abstenção (`cobertura_lexical < 1,0`) sobre elas:

```
ABSTENCAO FALSA (positivos pre-existentes): 4/21 = 19,0%
ABSTENCAO CORRETA (negativos):              3/3
```

As quatro, com o termo que disparou cada uma:

| consulta pré-existente | termo ausente do corpus | erro de digitação? |
|---|---|---|
| *onde o recuperador impede **enviar** o corpus para um endereco remoto?* | `enviar` | **não** |
| *onde se explica por que redacao humana (…) **limitam** um veredito do grafo?* | `limitam` | **não** |
| *quais fontes **ligam** a regra abstrata de um unico escritor (…)?* | `ligam` | **não** |
| *onde esta o limite que torna **Graphify** opcional (…)?* | `graphify` | **não** |

Repeti com 20 consultas realistas de precedência escritas por mim, sem nenhum erro de digitação:
**2/20**, e de novo nenhuma por digitação — `estudou` (flexão verbal comum) e
`cartas`/`colecionaveis` (sinônimo legítimo de um assunto que **está** no acervo: o top-1
suprimido era
`fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5c_pressao_exclusao_colapso_beta.md`,
exatamente a linha H5 do déficit de cliques). Pool das duas amostras: **6/41 = 14,6%** contra
**1/10** reportado, e **0/6** com erro de digitação contra **1/1** declarado.

**Por que isso é `maior` e não `menor`.** Não é imprecisão de casa decimal: é a regra de severidade
da própria ferramenta. `absteve` esvazia a resposta (`buscar-corpus.js`:
`resultados: absteve ? [] : resultados`) e `hibrido.js` **propaga a abstenção e não roda o estágio
literal**. Uma abstenção falsa é, portanto, resposta **vazia** para pergunta cuja resposta existe —
o falso negativo de `OP-598` com outra causa, que é precisamente o defeito que a §9 da entrega
afirma estar curando. Em cerca de 1 a cada 5 perguntas realistas de precedência o instrumento
devolve nada. E a defesa publicada — *"a falha é legível e se conserta sozinha na leitura"* — vale
para um `squarfree` digitado errado e **não vale** para `enviar`, `limitam`, `ligam` ou `estudou`:
não há nada a corrigir, a palavra simplesmente não existe no vocabulário do corpus, e quem receber
*"termo ausente: ligam"* não tem para onde ir.

**Menor conserto**, e não exige reindexar nada: (a) trocar o número e a causa em §6.2 e no cabeçalho
de `buscar-corpus.js` pelo que a amostra maior mede — *"abstenção falsa medida em 14,6% (6/41),
tipicamente por flexão verbal ou sinônimo ausente do vocabulário, não por erro de digitação"*;
(b) tirar da saída a frase que promete legibilidade auto-corrigível. Conserto de código, se houver,
é de outra tarefa — mas registro que o limiar já é ajustável por `RAG_LIMIAR_COBERTURA` e que
`LIMIAR_COBERTURA = 1,0` (todo termo distinto tem de existir) é a escolha mais agressiva possível
do espaço que a própria ferramenta expõe.

### ACHADO 2 — `menor` — "42,4x de tempo de carga" compara coisas diferentes; a razão que a consulta paga é ~6x

A entrega chama a carga de *"a razão que decide"* (§4.1) e publica 68,2 ms contra 1,6 ms. Mas os
1,6 ms são **só o arquivo de vetores**, e `carregar()` em `buscar-corpus.js` também faz
`JSON.parse` de `corpus-meta.json` **e** de `corpus-lexico.json` a cada processo novo. Medido por
mim sobre os mesmos 778 chunks, três corridas idênticas:

```
JSON do piloto (indice inteiro):                52 / 57 / 54 ms
formato novo, vetores f32 apenas:                2 /  2 /  2 ms   -> 27x  (o numero da entrega)
formato novo, carga COMPLETA (f32+meta+lexico):  9 /  9 /  9 ms   -> ~6x  (o numero honesto)
```

A extrapolação que segue (*"float32 106 MiB e ~0,06 s de carga"*) é desmentida pela própria tabela
de latência da entrega, que registra `carga: 105 ms`, e pela minha, 107–174 ms. **Não muda a
conclusão:** o float32 continua certo e o critério de morte 3 passa com 26x de folga medidos por
mim. **Menor conserto:** publicar a razão de carga completa ao lado da razão de vetores, ou dizer
que os 42,4x são só do componente vetorial.

### ACHADO 3 — `menor` — a inferência "o processo é monothread" é falsa; a conclusão que ela sustenta, não

§7 anomalia 1 argumenta: *"se a causa fosse contenção, a razão cpu/parede seria baixa. O que foi
observado: ela é ~1, o processo é monothread e não disputa"*. Medido agora: **`llama-server`
(pid 10592) tem 19 threads**, em 12 processadores lógicos. `cpu/parede ~ 0,92` num processo
multithread é exatamente a assinatura de **inanição de CPU** — a observação é *compatível* com a
explicação do dono, não contraditória com ela. O raciocínio publicado não distingue as duas
hipóteses.

**Mas a conclusão sobrevive**, porque rodei o teste discriminante que a entrega declara não ter
feito (*"remedir com carga sintética controlada em N núcleos. Não foi feito."*): 11 processos
ocupando CPU em 12 núcleos lógicos, lote fixo de 58 chunks reais do corpus.

```
SEM carga sintetica:      111,6 / 107,1 ms/chunk   (e 109,6 depois, com a carga removida)
COM carga em 11 nucleos:  128,1 / 106,1 ms/chunk
razao (com / sem):        0,99x
```

Contenção de CPU **não** degrada a vazão do embedding nesta máquina. A afirmação *"a explicação do
dono não se sustenta"* passa a ter medição por trás — que ela não tinha. **Menor conserto:** trocar
o argumento do número de threads pelo experimento, ou recuar para *"não isolado"*, que é o que a
própria §7 diz duas frases adiante.

### ACHADO 4 — `menor` — "a vazão é limitada por caractere, não por chunk" é refutado por variação controlada

§7 anomalia 2 publica *"chars/s ficou estável em ~4.400–5.100 enquanto ms/chunk variou por 2,5x"* e
conclui que o invariante de projeto é `chars/s`. Variei o tamanho de chunk com N fixo em 32:

```
chunk=  200 chars    39,0 ms/chunk     5.124 chars/s
chunk=  400 chars    50,0 ms/chunk     8.005 chars/s
chunk=  800 chars    75,7 ms/chunk    10.574 chars/s
chunk= 1600 chars   128,0 ms/chunk    12.503 chars/s
chunk= 3200 chars   238,4 ms/chunk    13.424 chars/s
```

`chars/s` varia **2,6x** — tanto quanto o `ms/chunk` que a entrega rejeita. O custo é **afim**: da
ordem de 27 ms fixos por chunk mais 0,066 ms por caractere. A estabilidade observada em
4.400–5.100 é artefato de ter medido numa faixa estreita de tamanho (788 chars/chunk de média);
note que o meu ponto de 200 chars reproduz 5.124 chars/s. **Menor conserto:** publicar o modelo
afim, ou declarar que `chars/s` só é estável dentro da faixa medida.

### ACHADO 5 — `menor` — 987 arquivos dentro dos diretórios declarados como indexados ficam de fora, e a lista de exclusões não os declara

`listarArquivos()` em `indexar-corpus.js` filtra `!e.name.endsWith(".log.md")` e
`!/^benchmark-.*\.js$/i`. Contei dentro dos 15 diretórios que a entrega declara indexados:
**987 arquivos `.log.md` (1,67 MiB)** e 4 `benchmark-*.js`. Nem `corpus.nao_indexado` no meta nem o
campo `limite` da abstenção os mencionam — os dois declaram apenas `research/tarefas` e
`research/linhagens`. Isso importa porque `limite` é exatamente o texto que diz ao usuário *o que a
abstenção não prova*, e ele está incompleto. **Instância concreta, e é uma das quatro do ACHADO 1:**
`Graphify` existe no repositório **somente** em `research/MANIFESTO.log.md` e
`research/governanca/papeis/zelador.log.md`. A ferramenta abstém na pergunta sobre Graphify e
informa ao usuário que as exclusões são tarefas e linhagens. **Menor conserto:** acrescentar
`.log.md` e `benchmark-*.js` a `NAO_INDEXADO` e ao texto de `limite`.

### ACHADO 6 — `menor` — o critério de morte passa, mas só um dos dois alvos é robusto a paráfrase

Nas minhas 7 reformulações, `paper_spectralsquarefree.tex` aparece no top 10 em **6/7** (1º lugar em
4). `C-090` aparece em **2/7** — e são exatamente as duas que contêm o token literal `squarefree`
(a verbatim do dono, posição 3; e a minha curta, posição 2). Nas cinco que evitam a palavra,
`C-090` fica **fora do top 10**. O critério é disjuntivo (*"não trouxer `C-090` nem `paper_...`"*),
então **PASSOU**, e isso não está em disputa. Mas a narrativa da §0 — *"o modo de falha é de
notação (…) e embedding é insensível à grafia"* — está demonstrada para o preprint e **não** para
`C-090`, cuja presença no top 10 depende do casamento lexical. **Menor conserto:** uma frase em
§6.1 dizendo que a robustez a paráfrase foi verificada para um alvo, não para os dois.

## Explicação rival

**A rival que construí, e ela era boa.** O texto que vai para o embedding é
`arquivo + secao + texto` — **o caminho do arquivo entra no vetor**. A consulta do critério de morte
contém a palavra `squarefree`, que é substring do nome `paper_spectralsquarefree.tex`. Ou seja: o
critério proíbe citar o nome do arquivo, mas a consulta carrega um pedaço dele, e o 1º lugar
poderia ser casamento de **caminho**, não de **assunto**. É a pergunta 2 do papel — artefato de
implementação — e, se valesse, derrubaria o achado central.

**Excluída por medição.** Cinco das minhas sete reformulações **não usam a palavra `squarefree`**:
dizem *"inteiros sem fatores quadrados"*, *"livres de quadrados"*, *"quadrados livres"*,
*"densidade 6/pi^2"* e *"zeta(s) sobre zeta(2s)"*. Nelas o preprint ficou em **1º, 2º, 3º, 1º e 1º**.
A recuperação não depende do token do nome do arquivo. Confirmei também que o caminho não vaza pelo
lado lexical: `tokens()` casa `[a-z0-9][a-z0-9_.:/-]*`, então o caminho inteiro vira **um** token e
`squarefree` não bate nele.

**Segunda rival, descartada por raciocínio e não por medição.** O corpus agora contém `OP-591`,
`OP-595` e `OP-087`, escritos **depois** do erro e nomeando os dois alvos — gabarito dentro do
corpus. Não é confundidor: a similaridade é calculada por chunk, independentemente, e remover
concorrentes do ranking só pode **subir** a posição dos alvos. O efeito do gabarito, se houver, é
contra a entrega, não a favor.

## O que não caiu

Isto não é endosso. É o que restou depois de eu tentar derrubar.

- **O critério de morte 1 é o achado central e resistiu ao teste mais duro que eu soube desenhar.**
  Reformulei a afirmação de `OP-591` sete vezes, com vocabulário meu, conferindo em cada uma que
  não havia vazamento de gabarito. O preprint aparece no top 10 em **6/7**, em 1º lugar em 4. Em
  `R1` — *"oscilações no termo de erro da contagem de inteiros sem fatores quadrados e as
  frequências associadas aos zeros não triviais da função zeta"*, que não tem `FFT`, não tem
  `squarefree`, não tem `crivo` e não tem `Riemann` — ele veio em **1º**. Este é o caso que motivou
  `OP-602`, e ele está resolvido.
- **A única reformulação que falhou foi a que escrevi em inglês**, e o preprint declara
  `[portuguese]{babel}` com resumo em português: a falha é de língua do corpus, não do método.
  Registro por completude, não como achado.
- **O "antes" é legítimo, e por um motivo mais forte do que o declarado.** `.rag/baseline-meta.json`
  registra *"convertido de .rag/index.json (piloto)"*; conferi que `rag-piloto.js:295` e
  `indexar-corpus.js` embedam **a mesma string**, e o motor de consulta é o mesmo
  `buscar-corpus.js`. A atribuição da diferença ao corpus se sustenta. Registro um limite que a
  entrega não explicita: os dois alvos **não existem** no índice do piloto (conferi — nenhum dos 80
  arquivos é `C-090` nem o `.tex`), então *"fora do top 10"* é necessariamente verdadeiro, e o
  "antes" mede **cobertura**, não qualidade de ranking. A entrega já declara em §8 que não mediu
  degradação de ranking.
- **Os dois números que decidem o escopo sobrevivem a recontagem independente.**
  `research/linhagens`: 548 arquivos, 8.607 chunks, 8.015 textos distintos, **7.441 (92,8%)**
  idênticos a um chunk de `fontes-legadas` — bate na casa decimal. `research/tarefas`: **82,7%** de
  duplicação interna contra 83,0% declarados, diferença explicada pela deriva do diretório vivo
  entre a corrida deles (7.248 arquivos) e a minha (7.077). `fontes-legadas`: 8,2%, idêntico.
  **O corpus escolhido está certo.**
- **Precisão que a entrega acerta e o resumo dela borra.** Medi também no nível de **arquivo**
  inteiro, medição que não depende de chunkagem nenhuma: **0 de 1.096** arquivos de
  `research/linhagens` são byte a byte idênticos a um de `fontes-legadas`, porque cada um carrega
  cabeçalho de migração. A §4.3 diz corretamente *"idênticos a um **chunk** de fontes-legadas"*; a
  forma abreviada em §5 e em `NAO_INDEXADO` (*"92,8% idênticos a fontes-legadas"*) pode ser lida
  como nível de arquivo, e aí seria falsa. Não é achado — é a redação abreviada, e fica registrada.
- **Os três custos passam, medidos por mim.** Índice: 76.283.904 + 10.427.431 + 7.678.478 =
  **94.389.813 B = 90,02 MiB**, contra teto de 1 GB. Latência em 5 processos novos: mediana
  **386 ms** (359–471 depois da primeira corrida fria, de 1.256 ms), contra teto de 10 s.
  Indexação: `segundos_indexacao: 2147,68` no `corpus-meta.json` = **35,8 min**, contra teto de 24 h.
- **A abstenção nos negativos é real.** 3/3 nos três controles do piloto — os mesmos contra os quais
  `.rag/benchmark-rag-complexo-*.json` registra `"abstencoes":0` — e 9/10 nos meus dez negativos,
  incluindo assuntos técnicos plausíveis mas ausentes. O único escape foi *"algoritmo de Shor"*,
  exatamente o caso que a entrega já declarou.
- **As três afirmações de ausência foram conferidas contra o corpo da fonte, não contra impressão**
  (pergunta 9 do papel), e **as três procedem**: `.tex` fora de `EXTENSOES` em
  `research/ferramentas/rag-piloto.js:23`; nenhum caminho incremental em `rag-piloto.js` (as únicas
  rotinas de escrita do índice são `indexar()` e `carregarIndice()`); e `"abstencoes":0` com três
  `"absteve":false` em `benchmark-rag-complexo-{pre,pos}-reindex.json`.
- **A seleção de fontes do bundle não esconde nada que mudasse a conclusão** (pergunta 10).
  `prova-contexto.md` declara as exclusões em bloco com a consequência de cada uma, e as duas que
  poderiam decidir o escopo — `research/tarefas` e `research/linhagens`, excluídas da **leitura** e
  decididas por **censo** — eu refiz por conta própria, e confirmam. A montagem inclusive declara a
  máquina como **não quiescente** no congelamento, em vez de omitir.
- **Nenhum claim foi promovido, nada foi classificado, e o gate de tautologia não se aplica** — não
  há fórmula fechada sobre quantidade aritmética nesta entrega (`classe: plataforma`).
- **A entrega declara os próprios negativos sem ser obrigada:** que o sinal de contraste que ela
  projetou perdeu; que o híbrido nunca foi medido neste corpus; que a dívida de propriedade do
  ponteiro existe; e que consulta concorrente com reindexação chega a ~80% do teto de latência.
  Isso é o oposto do defeito que este parecer procura, e fica dito.

## Oportunidades

As cinco propostas da outbox foram decididas (`propor.js confirmar --aceitar 1,2,3,4,5`): criadas
`T-154` e `T-155`; encaminhadas como `OP-608` (só existe rebuild completo, o índice nasce
desatualizado), `OP-609` (`montar-contexto.js` recusa caminho nascido neste repositório) e `OP-610`
(a vantagem do híbrido nunca foi medida sobre corpus científico). Nenhuma foi recusada: as duas
tarefas têm critério de morte próprio, as cinco nascem do resultado desta rodada, e nenhuma
pertence a outro lab.

Deste parecer sai **um** achado que vale fora da pasta e que não é conserto de redação: a regra de
abstenção por cobertura lexical erra em ~15% das consultas realistas por **vocabulário**, e o erro
esvazia a resposta. Não o encaminho como oportunidade nova porque `OP-610` — medir o híbrido sobre
corpus científico com casos-oráculo — já é o lugar onde a calibração da abstenção tem de ser
refeita, e abrir um segundo item sobre o mesmo objeto duplicaria a fila. **Se o integrador entender
que o ACHADO 1 exige item próprio, ele é `defeito` / `conclusao-alem-da-amostra`.**

---

## Reconferência da reentrega — 2026-09-05, `agente-2`, `git 2aeafbda`

A entrega foi devolvida por **defeito formal** (evento `000010`, `sub-agente-1-s`, eixo rito) e
reentregue pelo executor original (evento `000013`). Esta seção registra o que eu remedi **nesta
rodada, por caminho próprio**, e por que este parecer **continua `aberta`**. Nada aqui rejulga o
mérito já julgado: os seis achados são os mesmos, e o que muda é o estado do conserto de cada um.

### Os quatro geradores novos: rodei os quatro

Descrição não é programa, e era esse o defeito F1. Os quatro existem, aceitam comando e regeneram:

| gerador | reproduz? | o que bateu, e o que não |
|---|---|---|
| `censo-de-duplicacao.js` | **sim** | 16 dos 17 diretórios **idênticos** ao publicado, incluindo `linhagens::fontes-legadas` = **7.441/8.015 = 92,838%** e o descarte por nome (**990** `.log.md` / 1.755.245 B, **4** `benchmark-*.js`). Só `research/tarefas` difere — 7.154/113.902/19.689 contra 7.147/113.826/19.618 —, e é o diretório vivo entre `63f54ca5` e `2aeafbda` |
| `medir-formato-indice.js` | **sim nos tamanhos** | 11.411.056 / 3.186.688 / 4.248.835 B, 14.667 / 4.096 / 5.461 B por chunk, extrapolação 260,5 / 72,8 / 97,0 MiB e erro f64→f32 de 7,44e-9 — **idênticos**. As razões de **carga** não: medi **37,1×** e **4,9×** contra 45,7× e 5,9× publicados |
| `auditar-abstencao.js` | **sim, exato** | **4/21 = 19,0%**, os mesmos quatro termos (`graphify`, `enviar`, `limitam`, `ligam`), **3/3** nos negativos, **zero** por digitação |
| `medir-vazao-ollama.js` | **sim** | mesma amostra determinística (60 arquivos / 649 chunks / 518.694 chars) **8 h depois**; 93,4 / 87,0 / 85,4 ms/chunk contra 87,1 / 82,2 / 82,6 |

### O "o censo não reproduz" é achado, e eu o reforcei

O executor declara que a linha de `research/tarefas` da **primeira** entrega (7.248 arquivos /
114.157 chunks / 19.439 distintos / 83,0%) não é recuperável por nenhuma população candidata.
**Confere, e o argumento é mais forte do que ele o deixou.** Testei **oito** regras de
elegibilidade sobre o mesmo diretório:

```
ALVO da 1a entrega:            7.248 arq   114.157 chunks   19.439 dist   83,0%
A  .md/.js/.json/.tex, s/ log   7.154        113.902          19.689       82,7%   <- o gerador publicado
B  A + .log.md                  7.421        114.703          20.461       82,2%
C  B + benchmark-*.js           7.425        114.733          20.483       82,1%
D  so .md, s/ .log.md           6.991        111.963          18.429       83,5%
E  so .md, c/ .log.md           7.258        112.764          19.201       83,0%   <- acerta a %, erra 1.393 chunks
F  .md/.tex, s/ .log.md         6.996        112.047          18.464       83,5%
G  .md/.tex, c/ .log.md         7.263        112.848          19.236       83,0%   <- idem, erra 1.309
H  .md/.json, s/ .log.md        7.003        112.077          18.543       83,5%
```

**Nenhuma fecha as duas colunas**, e há um sinal que ele não usou: 7.248 arquivos é **mais** do
que qualquer medição posterior da população A (7.077 às 04:00Z no meu parecer, 7.147 às 04:32Z,
7.154 às 13:20Z), num diretório que só cresce. Deriva não explica uma contagem que **cai** com o
tempo. A população daquele 83,0% não existe.

**E a decisão de escopo não se move.** Nas oito populações a duplicação interna de
`research/tarefas` fica na faixa **82,1%–83,5%** — 1,4 ponto de largura —, e os chunks exclusivos
ficam em ~13% do diretório para ~81% do custo de embedding. A escolha "não indexar
`research/tarefas`" é insensível à população, não só à deriva. **O que se perdeu na primeira
entrega foi a conferibilidade, não a conclusão**, e o `git_head` na saída nova conserta isso.

### As duas divergências do executor, julgadas

**Divergência 1 (F2, contra a sugestão não vinculante do integrador): ele está certo.** Trocar
`381` por `260` e parar ali teria consertado a aritmética e mantido a leitura errada, porque os
`0,04 s` da tabela são só `corpus-vetores.f32` e `carregar()` também faz `JSON.parse` de `meta` e
de `lexico` a cada processo novo. Publicar as **duas** razões — vetores e carga completa — e citar
a segunda na §4.1 é exatamente o **menor conserto** que o ACHADO 2 deste parecer pediu, escrito
antes da sugestão. Registro o resíduo: a razão de carga **varia entre corridas** (5,9× dele,
4,9× minha, ~6× no ACHADO 2), e `formato-json-vs-float32.txt` declara o método de cronometragem
mas não essa variação — ao contrário de `vazao-ollama.txt`, que declara. Não move nada: o critério
de morte 3 passa com 26× de folga medidos por mim.

**Divergência 2 (F3 em `hibrido.js`, achado do próprio executor): procede, e ninguém a tinha
nomeado.** Confirmei lendo a versão anterior no git (`0a2ca488^`): o ramo de abstenção de
`hibrido.js` tinha `limite` **próprio**, repetindo *"o corpus indexado exclui research/tarefas e
research/linhagens"* — a mesma lista incompleta do ACHADO 5, num segundo lugar que nem o meu
parecer nem a devolução nomearam. Importa porque o híbrido é o caminho recomendado e o ramo que
carregava o texto errado é justamente o de abstenção. Hoje ele propaga o texto do estágio 1: uma
lista só. Rodei a consulta do `Graphify` ponta a ponta por `hibrido.js` e o texto que o usuário lê
declara `*.log.md` (990) e `benchmark-*.js` (4), e a taxa de 19,0% com a causa medida.

### Estado dos seis achados, e a decisão

| achado | severidade | o menor conserto que eu pedi | estado |
|---|---|---|---|
| 1 — taxa e causa da abstenção falsa | `maior` | trocar número e causa em §6.2 e no cabeçalho; retirar a promessa de auto-correção | **aplicado**, e conferido ponta a ponta na saída que o usuário lê |
| 2 — "42,4× de carga" compara coisas diferentes | `menor` | publicar a razão completa ao lado da de vetores | **aplicado** (§4.1 cita a completa) |
| 3 — "o processo é monothread" | `menor` | trocar o argumento das threads pelo experimento, ou recuar para "não isolado" | **aplicado** (20 threads medidas; §2 e §7.1 recuam para "não isolada") |
| 4 — "a vazão é limitada por caractere, não por chunk" | `menor` | publicar o modelo afim, ou declarar `chars/s` estável só na faixa medida | **NÃO aplicado no relatório** |
| 5 — exclusão por nome não declarada | `menor` | acrescentar `.log.md` e `benchmark-*.js` a `NAO_INDEXADO` e ao texto de `limite` | **aplicado**, e estendido a `hibrido.js` pelo executor |
| 6 — robustez a paráfrase vale para um alvo, não dois | `menor` | uma frase em §6.1 | **NÃO aplicado** |

**O ACHADO 4 não caiu — remedi e ele ficou mais forte.** Variação controlada de tamanho de chunk,
`N = 32` fixo, texto real do corpus, melhor de 2 corridas por ponto:

```
chunk=  200 chars    32,9 ms/chunk     6.072 chars/s
chunk=  400 chars    46,9 ms/chunk     8.522 chars/s
chunk=  800 chars    74,7 ms/chunk    10.711 chars/s
chunk= 1600 chars   126,4 ms/chunk    12.658 chars/s
chunk= 3200 chars   237,8 ms/chunk    13.456 chars/s

chars/s varia 2,22x     ms/chunk = 19,3 + 0,0681 * chars   (R2 = 0,99983)
```

`chars/s` varia **2,22×** na faixa que o próprio indexador usa; o custo é **afim**, com ~19 ms
fixos por chunk. Isso reproduz o ajuste do ACHADO 4 (27 ms + 0,066 ms/char) com `R²` de cinco
noves. A afirmação *"a vazão é limitada por caractere, não por chunk"* continua publicada **em
negrito** na §2 e na §7 anomalia 2, sem ressalva — e a **saída bruta do próprio executor**
(`vazao-ollama.txt`, última linha) declara o contrário, citando este achado. Relatório que
contradiz a própria saída bruta é o defeito F2 da devolução com outro nome; a diferença é que aqui
a assimetria é deliberada e declarada (§ "o que esta reentrega não tocou"), com o executor dizendo
que julgar isso é do crítico. **Julgado: o achado procede.**

**O ACHADO 6 também não caiu:** a §6.1 continua sem a frase, e a §0 mantém *"o modo de falha
medido é de notação (…) e embedding é insensível à grafia"* como se valesse para os dois alvos,
quando `C-090` só entra no top 10 nas reformulações que carregam o token literal `squarefree`
(2/7 nas minhas sete).

### Por que este parecer **não** fecha

`resolver` afirma que o achado **caiu**, e quem assina responde pelo motivo. Quatro dos seis
caíram, incluindo o `maior` que dá título a este parecer — mas dois não, e um deles é uma
afirmação **falsa** ainda publicada em negrito no documento de entrega, refutada por medição minha
em duas rodadas independentes. Fechar seria pôr a minha assinatura em *"caiu"* sobre isso.

`retirar` está fora: os achados procedem.

Isto **não** é deixar aberto por precaução — o que a norma proíbe. O motivo é nomeado, medido e
tem conserto de uma frase cada: publicar o modelo afim (ou a faixa medida) na §2 e na §7 anomalia
2, e a ressalva de um-alvo na §6.1. Feitos os dois, este parecer fecha por `resolver`. E ele é
`maior`, não `bloqueante`: **não** barra `em_conformidade` pelo portão `PARECER_BLOQUEANTE_ABERTO`,
e a decisão de aceitar ou devolver de novo é do `revisor-integrador`, não minha.

### Regressão, conferida por caminho próprio depois das edições

Consulta verbatim de `OP-591`, sem citar `C-090`, `gamma/2` nem nome de arquivo:
`paper_spectralsquarefree.tex` em **1º**, `C-090` em **3º**, latência total **580 ms** contra teto
de 10 s. O critério de morte 1 continua passando depois de o executor editar `buscar-corpus.js` e
`hibrido.js`.

---

## Terceira reconferência e fechamento — 2026-09-05, `agente-2`, `git 8c0a1217`

**Este parecer fecha por `resolver`. Os seis achados caíram.** A seção anterior ("Por que este
parecer **não** fecha") vale para a **segunda** reentrega e fica no registro como estava; o que
mudou no mundo é a **terceira** (evento `000019`), que aplicou os dois consertos que faltavam.

### Antes de qualquer coisa: a barra que me parou na rodada anterior não existe

Escrevi, ao fim da segunda reconferência, que não transicionava porque eu havia aberto e fechado
o mérito nos eventos `000008`–`000009`. **Estava errado, e conferi o código antes de agir agora:**

- `tarefas.js:851` — `if ((status === "concluida" || status === "devolvida") && juizesDeMerito.includes(ator))`.
  A exclusão de juiz de mérito alcança **só** `concluida` e `devolvida`;
- `tarefas.js:848-850`, o comentário imediatamente acima, diz o porquê:
  *"`em_conformidade` e o critico FECHANDO o proprio parecer e passando a bola — proibi-lo ali
  deixaria a tarefa sem ninguem que pudesse move-la, que foi o que a primeira versao desta regra
  fez"*;
- `tarefas.js:881` — `if (status === "em_revisao" && devolveram.includes(ator))`. Barra de
  `em_revisao` apenas quem **devolveu**, que nesta tarefa é `sub-agente-1-s`;
- e `executoresDe(eventos)` não me contém: o executor de `T-151` é `agente-3`.

`resultado_entregue → em_revisao → em_conformidade` sempre esteve aberto para mim, e o §13 do
papel autoriza expressamente fechar o parecer que eu mesmo escrevi. O erro custou uma alocação de
`sub-agente-3-h`, que recusou assinar sobre a premissa falsa — e estava certo em recusar.

### O ACHADO 4 caiu

§2 e §7 anomalia 2 não afirmam mais que a vazão é limitada por caractere. As duas publicam o
modelo **afim** com três ajustes concordantes, a errata datada, e um parágrafo explícito de
limite de faixa. Refiz a aritmética **dos meus próprios cinco pontos** de remedição, sem reusar
número de ninguém:

```
AFIM   a = 19,3417   b = 0,06806   R² = 0,999827   SSE = 4,764
PROP   c = 0,07685   SSE = 820,98  →  SSE proporcional / SSE afim = 172,3×
chars/s  6.079 → 13.457   (variação 2,21×)
```

Reproduz `19,3 + 0,0681` com `R² = 0,99983` como publicado. Pelos coeficientes de `agente-1`
(`23,3542 + 0,06916`), o termo fixo a 800 chars/chunk dá `23,3542 / 78,682 = 29,7%`, exatamente
o publicado. O menor conserto que eu havia pedido — *"publicar o modelo afim, ou declarar
`chars/s` estável só na faixa medida"* — foi feito, e feito nos dois lugares.

### O ACHADO 6 caiu

§6.1 ganhou a frase que eu pedi e mais: a tabela das quatro amostras por ator, as consultas
verbatim, e a separação entre o **critério** de morte 1 (disjuntivo, e `PASSA` — li o verbatim na
`tarefa.md` e confirmo a disjunção) e o **mecanismo** pré-registrado, que vale para o preprint e
não para `C-090`. As somas fecham: 6+7+2+3 = **18 de 22** para o preprint, 2+1+0+0 = **3 de 22**
para `C-090`, e a linha atribuída a mim reproduz verbatim o ACHADO 6 (6/7 e 2/7). A §0 recebeu
errata datada **sem** reescrever o pré-registro — diff da seção inteira entre `7cd39142` e `HEAD`
devolve `12a13,20`, adição pura.

### A divergência do executor, julgada

Ele não reescreveu o bloco de pré-registro da §0, pondo a errata fora da faixa congelada, contra
a redação sugerida na devolução. **Está certo, e o julgo por leitura própria da norma:**
`agente-cientifico.md` §9.1 diz textualmente *"pré-registro congelado não se reescreve depois do
resultado (…) preserve os bytes e registre a correção como errata datada fora da faixa"*. A
errata **é** o remédio prescrito. E §9.1 abre com *"a devolução vincula o defeito demonstrado,
não uma redação sugerida"* — a própria devolução se declarou não vinculante na redação e pediu
remedição antes de aplicar, que foi o que ele fez.

### Estado final dos seis

| achado | estado |
|---|---|
| 1 — taxa e causa da abstenção falsa (`maior`) | **caiu** (2ª reentrega) |
| 2 — "42,4× de carga" (`menor`) | **caiu** (2ª reentrega) |
| 3 — "o processo é monothread" (`menor`) | **caiu** (2ª reentrega) |
| 4 — "limitada por caractere" (`menor`) | **caiu** (3ª reentrega, conferido acima) |
| 5 — exclusão por nome não declarada (`menor`) | **caiu** (2ª reentrega) |
| 6 — paráfrase vale para um alvo (`menor`) | **caiu** (3ª reentrega, conferido acima) |

`resolver` é honesto: os seis caíram, e assino pelo motivo.

### Um defeito novo, que não é destes seis

Achei, dentro do texto escrito para consertar o ACHADO 6, uma afirmação falsa: a §6.1 diz que
nenhuma das quatro paráfrases cita `gamma` e que *"o script confere isso antes de rodar"* —
`P1` cita `gamma/2`, e `buscar-corpus.js` não tem guarda nenhuma. Não o trato aqui, porque
reinterpretar o critério deste parecer depois de ver o resultado é o que o §10 do papel proíbe.
Ele está em **`RC-T-151-r2`**, severidade `menor`, aberto no mesmo ato — com a conclusão da §6.1
sobrevivendo, e o conserto sendo de uma frase.
