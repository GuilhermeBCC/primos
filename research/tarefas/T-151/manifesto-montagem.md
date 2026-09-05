---
id: montagem:T-151:cc1e0327-597a-4972-93ab-5604c2f14d32
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-04
atualizado_em: 2026-09-04
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-151
papel: agente-cientifico
tarefa_sha256: d0b733526e1858848c9fd0da07a96d96bb4f17f61584cf11f08aa8a6f4ca8b10
tarefa_contrato_sha256: df849e7f5b22da51cc5c96eab1bbaf3cf643b64fca0966b8e6d8b974143b6d22
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano de contexto — T-151

## Instrucoes

ORIGEM: `OP-602` (aceita pelo planejador em 2026-09-04), dirigida a `agente-3` por ordem direta
do dono em 2026-09-04. A irma e `T-150` (`OP-598`, o lado literal), entregue no mesmo dia por
`agente-2` e ja em `resultado_entregue`. As duas sao **um sistema so**, e a razao esta medida no
ANEXO B: entre nove metodos comparados, o vencedor e o hibrido `RAG + grep local`.

PORTAO DE PRECEDENCIA (§0.2 do papel) — NAO SE APLICA, E A RAZAO FICA ESCRITA. Esta tarefa e
`classe: plataforma`. O objeto e a cobertura de um indice de busca desta maquina e a vazao de um
servidor local de embeddings. Nao ha claim cientifico a reivindicar, nem constante, nem termo
tecnico do acervo. Os dois documentos cientificos que entram no bundle (`C-090` e o preprint
`paper_spectralsquarefree.tex`) entram como **ALVO DE RECUPERACAO** do criterio de morte 1 — a
pergunta e "a busca os encontra?", nunca "o que eles afirmam e verdade?". Esta tarefa nao
classifica, nao promove e nao reabre nenhum dos dois.

O que substitui o portao e a REPRODUCAO DA MEDICAO DE COBERTURA, feita ANTES deste congelamento e
transcrita no ANEXO C. A ordem do dono exigiu explicitamente que a cobertura de 0,7% fosse
reproduzida e nao aceita de segunda mao. Foi, e ela confere — com **tres correcoes** que mudam o
desenho e estao no ANEXO C.

### O que a etapa 1 tem de fazer, nesta ordem

1. **REMEDIR A VAZAO DO OLLAMA.** A projecao de `OP-602` (2.048 ms/chunk, ~13 h para 2.333
   arquivos) foi medida com subagentes rodando e e teto pessimista declarado pela propria
   oportunidade. O criterio de morte 2 existe para reescopar se a remedicao mudar a conta.
   **A maquina NAO esta quiescente** — ver ANEXO D, medido no congelamento: 70% de carga de CPU e
   um jogo (`underlords`, 1,2 GB de working set) em execucao. Publique, junto do tempo de parede,
   o estado da maquina e a razao `segundos_cpu / segundos_parede`, como §5 do papel manda desde
   `OP-440`. Um numero de parede sem isso nao e denominador.
2. **CONTESTAR OS DOIS ARGUMENTOS DE ENGENHARIA DO DONO.** `OP-602` os declara argumentos, nao
   medicoes, e manda contesta-los: (a) que float32 binario e melhor que float em JSON; (b) que
   `research/tarefas` nao deve ser indexado. Ambos podem estar certos — mas a entrega tem de dizer
   **medido** ou **argumentado**, nunca deixar a fronteira implicita.
3. **DECIDIR O ESCOPO E DIZER POR QUE.** O ANEXO C traz o censo por diretorio, em arquivos e em
   bytes. `OP-602` declara explicitamente que **nao propoe corpus final** e que incluir ou nao
   `research/linhagens` e "decisao com dado que eu nao tenho". O dado esta no ANEXO C.
4. **O CRITERIO DE MORTE 1 E O TESTE QUE IMPORTA.** Consulta pela afirmacao de `OP-591`
   (*"picos da FFT do erro do crivo squarefree em metade dos zeros de Riemann"*), **sem** citar
   `C-090`, `gamma/2` nem nome de arquivo, tem de trazer `C-090` ou `paper_spectralsquarefree.tex`
   entre os 10 primeiros. Se o conserto nao resolve o caso que o motivou, nao serve.
5. **SE A INDEXACAO NAO COUBER NUMA RODADA, ENTREGUE A DECISAO MEDIDA E O GERADOR, e diga que a
   indexacao fica para outra.** Ordem direta do dono. Escopo estourado para parecer completo e
   defeito, nao virtude.

### RESTRICOES DE DESENHO QUE JA ESTAO MEDIDAS, E NAO SAO NEGOCIAVEIS

**R1 — O RAG NUNCA SE ABSTEM, E ISSO E REQUISITO, NAO ENFEITE.** ANEXOS B3, B4 e B5, secao
"Controles inexistentes": **abstencoes 0/3**, identico nos tres benchmarks. Perguntado por um
marcador que **nao existe** no corpus, o `rag-piloto` devolve seis arquivos assim mesmo. Para
busca de precedencia isso e tao enganoso quanto o zero silencioso do `grep` que `OP-598`/`T-150`
consertaram, so na direcao oposta: a pergunta *"alguem ja afirmou isto?"* precisa poder responder
**nao**. Um indice 145x maior que nunca se abstem produz seis ponteiros plausiveis e errados para
toda pergunta, e o custo de conferir cada um cai sobre quem perguntou. A entrega tem de tratar
abstencao como requisito de primeira classe.

**R2 — O RAG LOCALIZA, NAO EXTRAI.** ANEXO B2: entre nove metodos, `RAG + grep local` faz 6/6
tarefas e 13/13 fatos-oraculo; RAG puro faz 1/6 e 4/13 (30,8%). Consequencia de desenho: o lado
semantico entrega **caminhos**, e o lado literal le. `T-150` construiu `busca-literal.js` com um
parametro `arquivos` feito exatamente para receber os caminhos que um lado semantico indicar
(esta no bundle). As duas metades encaixam ali, e nao em outro lugar.

**R3 — PROFUNDIDADE SATURA, E HA UMA CLASSE QUE ELA NUNCA ALCANCA.** ANEXO B5: cobertura de
requisitos 52,9% @3, 58,8% @6, 70,6% @12. Subir k ajuda e da retorno decrescente. Mas o caso
`projecao-e-motivo` fica em **0% ate @12**: existe classe de pergunta que o ranking nao alcanca
com profundidade nenhuma. Nao trate `top` como botao que conserta recall.

**R4 — REINDEXAR NAO MUDA RANKING.** ANEXOS B3 e B4 sao o **mesmo corpus** antes e depois de uma
reindexacao que corrigiu a integridade (6 arquivos divergentes -> 0). Os numeros de recuperacao
sao **identicos**: 4/8 casos completos, 10/17 (58,8%) de requisitos, 0/3 abstencoes. Reindexar
conserta o **ponteiro** (hash divergente torna a linha obsoleta), nao a **qualidade**. Ninguem
pode prometer que reindexar melhora recall — foi medido que nao melhora.

**R5 — OS BENCHMARKS MEDIRAM O RAG DENTRO DOS 0,7% QUE ELE INDEXA.** Limite declarado por eles
proprios: *"casos cobrem governanca e ferramentas, nao bundles cientificos"*. Nenhum testou
precedencia sobre corpus de claims — que e o caso que falhou. Como o ranking degrada com corpus
145x maior e **risco nao medido**, e a entrega nao pode afirma-lo resolvido sem medir.

**R6 — `rg` NAO EXISTE COMO BINARIO NESTA MAQUINA.** Medido por `agente-2` em `T-150` e
transcrito no ANEXO B6: `spawnSync("rg")` de Node devolve `ENOENT`; o que responde num shell
interativo e uma funcao do harness que despacha para `claude.exe` via `ARGV0`. Um script Node nao
a enxerga. `research/ferramentas/benchmark-busca-contexto.js:183` chama `spawnSync("rg", ...)` e
estoura — o arquivo esta no bundle e a linha e conferivel. Nenhuma parte da entrega desta tarefa
pode depender de `rg`.

**R7 — O `.tex` NAO SERIA INDEXADO NEM COM `artigos/` NA LISTA.** Achado desta montagem, nao de
`OP-602`. `rag-piloto.js:23` declara `EXTENSOES = new Set([".md", ".js", ".json"])`. `.tex` **nao
esta na lista**. `paper_spectralsquarefree.tex` — um dos dois alvos do criterio de morte 1 — e
invisivel ao indexador por extensao, antes e independentemente de qualquer decisao de diretorio.
"E so mudar a lista de diretorios" nao passa, e agora ha uma segunda razao medida para isso.

### LEITURA DE CORPUS NA ETAPA 1 — a fronteira, declarada

O papel proibe consultar fonte fora do bundle depois do congelamento (§10). Esta tarefa constroi
um **indexador**, e indexar e ler o corpus. A fronteira que esta montagem declara, e que a
revisao deve cobrar:

- **PERMITIDO**: o gerador percorrer o disco e ler arquivos como **BYTES A EMBUTIR** e como
  **POPULACAO A CONTAR**. Isso e o objeto da tarefa, do mesmo jeito que `T-150` varreu o acervo
  para contar ocorrencias sem ler os arquivos um a um.
- **PROIBIDO**: qualquer **conclusao** desta entrega apoiada no conteudo de arquivo que nao esta
  no bundle. Se um resultado de busca apontar para um arquivo fora do bundle, a entrega registra o
  **ponteiro** (que e o que `rag-piloto` produz por desenho: *"a saida nunca inclui o corpo dos
  trechos"*), nunca o que o arquivo diz.
- Para o criterio de morte 1 especificamente: os dois alvos (`C-090` e o preprint) estao **no
  bundle**, justamente para que julgar o acerto da recuperacao nao exija ler nada de fora.

### ANEXO A — `paper_spectralsquarefree.tex`, §5, transcrito

Fonte: `artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_spectralsquarefree.tex`,
sha256 `625d154837c4150fec47a9918c1a983fb3bb561cfd144123ab450141fc31d8d0` (bytes brutos, 34.621 B).
TRUNCAGEM DECLARADA: transcrita a §5 (linhas 304-355 de 17 secoes). As outras 16 secoes NAO estao
no bundle; a lista delas esta abaixo para que a exclusao seja legivel. Este e o ALVO 2 do criterio
de morte 1: o bundle precisa dele para julgar se a recuperacao acertou, nao para usar a matematica.

Secoes do arquivo: Classificacao do Programa; 1 Introducao; 2 Densidade Squarefree; 3 Grafo de
Coprimalidade e Conjectura Espectral (+3 subsecoes); 4 Teorema da Particao Aditiva Squarefree
(+2 subsecoes); **5 Flutuacoes Analiticas, FFT e Zeros de Riemann** (+1 subsecao); 6 Conclusoes;
Agradecimentos; 7 Suite de Experimentos Reprodutiveis; 8 O Triangulo Primorial Amortecido;
9 Modelo p-adico auxiliar.

> \section{Flutuações Analíticas, FFT e Zeros de Riemann}
> \textbf{[Evidência experimental]}
>
> O termo de erro $E(x) = Q(x) - \frac{x}{\zeta(2)}$ abriga oscilações estruturadas subjacentes. A função geradora de Dirichlet para $\mu^2(n)$ possui singularidades no plano complexo correspondentes aos zeros não-triviais da função zeta de Riemann no denominador. Uma vez que $\zeta(2s) = 0$, os polos ocorrem quando $2s = \rho_n = \frac{1}{2} + i\gamma_n$, transladando estas singularidades para a linha crítica secundária $\Re(s) = 1/4$:
> \begin{equation}
> s = \frac{\rho_n}{2} = \frac{1}{4} + i\frac{\gamma_n}{2}
> \end{equation}
>
> Uma vez que estes polos residem em $\Re(s) = 1/4$, as oscilações esperadas no termo de erro são de ordem $x^{1/4}$. Assim, para ``achatar'' esta flutuação e isolar as frequências, a normalização no domínio logarítmico $u = \log x$ deve ser feita dividindo pelo fator $x^{1/4} = e^{u/4}$:
> \begin{equation}
> E(e^u)e^{-u/4} \approx \sum_n C_n \cos\left( \frac{\gamma_n}{2} u + \phi_n \right) + \text{termos secundários}
> \end{equation}
>
> Esta relação com os zeros da zeta via aplicação da fórmula de Perron é uma direção conhecida na literatura. Para testar essa correspondência, realizamos uma Transformada Rápida de Fourier (FFT) no sinal de erro empírico normalizado $E(e^u)e^{-u/4}$ até $N = 10^7$ com grid de amostragem uniforme de $2^{19}$ pontos e aplicação de janela de Hanning. O espectro resultante revelou um conjunto de picos de ressonância no erro das contagens squarefree.
>
> Os picos observados constituem \textbf{evidência experimental compatível} com as frequências logarítmicas teóricas $\gamma_n/2$ dos zeros de Riemann. Registramos na Tabela~\ref{tab:riemann} os alvos teóricos contra os picos detectados no espectro de potência (Figura~\ref{fig:fft}), apresentando a razão sinal-ruído (SNR, calculada em relação ao nível de mediana de poder do espectro) e o p-valor empírico sob testes de embaralhamento:
>
> | Zero (n) | Target (gamma_n/2) | Pico Observado | Erro Relativo | SNR | p-valor empirico |
> |---|---|---|---|---|---|
> | rho_1 | 7.0673 | 7.0947 | 0.39% | 58.3 | < 0.01 |
> | rho_2 | 10.5110 | 10.3692 | -1.35% | 25.5 | < 0.01 |
> | rho_3 | 12.5054 | 12.5522 | 0.37% | 6.7 | < 0.01 |
> | rho_4 | 15.2124 | 15.2810 | 0.45% | 3.8 | < 0.01 |
> | rho_5 | 16.4675 | 16.3725 | -0.58% | 12.0 | < 0.01 |
>
> A detecção consecutiva de múltiplos picos espectrais com erros relativos inferiores a $1.5\%$ e alto nível de significância estatística fornece evidência experimental de que o ruído das contagens squarefree discretas é modulado pelas ressonâncias da função Zeta.
>
> \subsection{Testes de Significância Estatística e Hipóteses Nulas}
> 1. \textbf{Embaralhamento (Signal Shuffle)}: ... o espectro de potência entra em colapso. O pico principal em $\gamma \approx 7.09$ desaparece completamente, a potência máxima cai por 4 ordens de magnitude e a SNR cai para $4.47$ ... $p < 0.01$ sob 100 permutações.
> 2. \textbf{Modelo Bernoulli Aleatório}: ... probabilidade constante $p = 6/\pi^2$ ... A série reescalada por $x^{-1/4}$ diverge ... ruído vermelho ($1/f^2$) ... sem qualquer ressonância pontual estruturada em $\gamma_n/2$.
> 3. \textbf{Invariância de Parâmetros}: Hamming, Blackman e retangular; grids $2^{18}, 2^{19}, 2^{20}$; $N \in [10^6, 10^7]$ ... estabilidade e invariância dos picos.

### ANEXO B — os cinco benchmarks do `.rag/`, transcritos

Os cinco vivem em `.rag/`, fora de `research/`, e sao REFERENCIA NAO RESOLVIDA pela ferramenta de
montagem (ver tabela homonima). Entram por transcricao com sha256 pinado antes de qualquer
medicao desta rodada. `OP-602` declara ter lido **dois** dos cinco (B1 e B2) e nao os outros tres;
a ordem do dono manda ler os tres. Foram lidos nesta montagem e estao abaixo.

**B1 — `.rag/benchmark-comparativo.md`**, sha256 `2005ba7216d4a3b2c917496868d48d39ae3ed497512c2e50a55a56566c8b124a`,
2.141 B. Numeros que `OP-602` extraiu dele: 12 casos, 3 repeticoes; ao LOCALIZAR arquivo,
hit@1 grep guiado 0,333 contra RAG local **0,667**; MRR@6 0,538 contra **0,788**. NAO
RECONFERIDO NESTA MONTAGEM — o arquivo esta no disco e o executor pode abri-lo; o que fica
declarado e que os numeros acima sao LEITURA DE `OP-602`, nao remedicao.

**B2 — `.rag/benchmark-contexto-ponta-a-ponta.md`**, sha256
`65857c52072a91bcaece8e99766a538e1bfabe6c9760753e9962c10486c59994`, 2.598 B. 6 tarefas, 13
fatos-oraculo, 3 repeticoes, nove metodos. Tarefas respondiveis: grep guiado **6/6**, RAG local
1/6, `RAG + grep` **6/6**. Fatos-oraculo presentes: **13/13**, 4/13 (30,8%), **13/13**. Bytes
medianos entregues: 798, 8.845, 3.877. Mesma ressalva de B1: leitura de `OP-602`.

**B3 — `.rag/benchmark-rag-complexo-pre-reindex.md`**, sha256
`adbc2aba1b5ba1d9cbe00b4b7451170f5380762ea23654db44f3f024e4fc4c12`, 3.706 B. LIDO INTEGRALMENTE
NESTA MONTAGEM. Integridade: **nao integra**, 80/80 arquivos, 6 divergentes. Casos multiarquivo:
**4/8** completos no top 6; cobertura de requisitos **10/17 (58,8%)**; latencia mediana 307,22 ms.
Por caso: `tres-atores-entrega` 0/3; `controles-veredito-harness` 2/2; `projecao-e-motivo` 0/2;
`congelamento-e-montagem` 1/2; `achado-sem-agenda` 2/2; `escritor-e-lease` 1/2;
`fonte-externa-e-critica` 2/2; `legado-sem-usurpacao` 2/2. **Controles inexistentes: abstencoes
0/3** — `decisao-inexistente`, `comando-inexistente` e `papel-inexistente`, os tres com marcador
declaradamente ausente do corpus, e nos tres o sistema devolveu cinco arquivos em vez de se
abster.

**B4 — `.rag/benchmark-rag-complexo-pos-reindex.md`**, sha256
`770b70c6b2be8872cde5ef40c43bfd6f8d72c5f4412181f05aa830114b363ffb`, 3.669 B. LIDO INTEGRALMENTE.
Integridade: **integro**, 0 divergentes. Casos multiarquivo: **4/8**; requisitos **10/17
(58,8%)**; latencia mediana 363,16 ms. **Abstencoes 0/3.** Os oito casos devolvem exatamente a
mesma cobertura de B3, caso a caso (0/3, 2/2, 0/2, 1/2, 2/2, 1/2, 2/2, 2/2), com pequenas trocas
de ordem entre os arquivos retornados. **E de onde sai R4.**

**B5 — `.rag/benchmark-rag-complexo-profundidade.md`**, sha256
`c9ed3d92fd226f353e0ad411abc0cae98f674b996ddea68cf487bb1adcb7d930`, 5.650 B. LIDO INTEGRALMENTE.
Integro. top 3: **3/8** completos, **9/17 (52,9%)**, saida mediana 713 B. top 6: **4/8**,
**10/17 (58,8%)**, 1.406 B. top 12: **4/8**, **12/17 (70,6%)**, 2.820 B. Latencia mediana
347,38 ms. `projecao-e-motivo` fica **0% em @3, @6 e @12**. `tres-atores-entrega` vai de 0% @6 a
67% @12. **E de onde saem R3 e o unico dado que existe sobre custo de profundidade.**

**B6 — `rg` nesta maquina.** Medicao de `agente-2` em `T-150`, transcrita: `which rg` ->
`no rg in (PATH)`; `type rg` -> `rg is a function` injetada pelo harness, executando
`ARGV0=rg $CLAUDE_CODE_EXECPATH`; `spawnSync("rg")` de Node -> `ENOENT`; `where.exe rg` -> nao
encontrado; `Get-Command rg` em PowerShell -> nao reconhecido. MEDICAO DE TERCEIRO, nao refeita
nesta montagem; o arquivo que quebra por causa dela (`benchmark-busca-contexto.js`) esta no
bundle e a linha 183 e conferivel.

### ANEXO C — censo de cobertura, REPRODUZIDO nesta montagem

Ordem direta do dono: *"Reproduza a medição de cobertura antes de agir. Não aceite de mim."*
Reproduzido em 2026-09-04, ANTES deste congelamento, por varredura recursiva em Node lendo
`.rag/index.json` e o disco. Script no scratchpad da sessao; regeneravel em ~5 linhas
(`JSON.parse` do indice + `readdirSync` recursivo).

**Dentro do indice** (`.rag/index.json`, gerado 2026-08-30T20:33:45.936Z, modelo
`qwen3-embedding:0.6b`, `dimensoes: 1024`, `conteudo_fonte_persistido: false`):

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

CONFERE com a tabela de `OP-602`, chunk a chunk. Tamanho medido: 11.411.056 B = **10,88 MB**
(`OP-602` diz "11,4 MB", que e o valor em MB decimais — 11,41 MB; as duas leituras sao do mesmo
numero de bytes, e a diferenca e MiB contra MB).
Densidade: **14.667,2 bytes/chunk**; **9,72 chunks/arquivo**.

**Fora do indice** (varredura recursiva, exclui `.git`, `.rag`, `node_modules`, `.claude`):

| diretorio | arquivos .md/.tex |
|---|--:|
| research/tarefas | 7.312 |
| research/oportunidades | 1.214 |
| research/linhagens | 1.096 |
| fontes-legadas | 616 |
| research/revisoes | 268 |
| research/evidencias | 188 |
| research/zeladoria | 100 |
| research/governanca | 50 (parcialmente indexado) |
| artigos | 49 |
| research/migracao | 48 |
| research/labs | 37 |
| research/projecoes | 31 |
| research/entregas | 24 |
| research/schemas | 18 (indexado) |
| primesieve_src | 10 |
| research/taxonomia | 10 (indexado) |
| raiz + contexto + ferramentas + MANIFESTO | 12 |
| **TOTAL .md/.tex** | **11.083** |

**COBERTURA REPRODUZIDA — e as tres correcoes:**

1. **A cobertura de 0,7% CONFERE, no denominador que o indexador aceita.** Sobre
   `.md/.js/.json/.tex`: 11.304 arquivos no repo, 80 indexados, **0,71%**. `OP-602` diz 0,7%.
   Confere.
2. **Sobre `.md`/`.tex` sozinhos a cobertura e MENOR: 41 de 11.083 = 0,37%.** O indice tem 80
   arquivos, mas 39 deles sao `.js` e `.json` (`research/ferramentas` e `package.json`). Do corpus
   textual — que e onde mora a precedencia — o indice cobre **0,37%**, nao 0,7%. `OP-602` mistura
   os denominadores. A direcao do erro e a favor da tese dela, nao contra.
3. **`OP-602` conta 10.842 fora; hoje sao 11.042.** O repositorio cresceu entre a redacao da
   oportunidade (2026-09-04) e esta montagem: `research/tarefas` 7.252 -> 7.312 (+60),
   `research/oportunidades` 1.212 -> 1.214 (+2). O corpus se move enquanto se discute indexa-lo,
   e um indice sem reindexacao incremental nasce desatualizado. Nao muda a conclusao; muda a
   arquitetura, porque `rag-piloto.js` so tem `indexar` (full rebuild) e nenhum caminho
   incremental.

**Censo em BYTES do escopo proposto por `OP-602`** (o dado que ela declara nao ter):

| diretorio | arquivos .md/.tex | bytes |
|---|--:|--:|
| research/oportunidades | 1.214 | — |
| fontes-legadas | 616 | — |
| research/revisoes | 268 | — |
| research/evidencias | 188 | — |
| artigos | 49 | — |
| **escopo `OP-602` somado** | **2.335** | **11,3 MB** (media 5.087 B/arquivo) |
| research/linhagens (a duvida declarada) | 1.096 | 5,5 MB |
| research/tarefas (a exclusao recomendada) | 7.312 | **92,6 MB** |

**ISTO MUDA A CONTA DO DONO, e e o achado quantitativo desta montagem.** `OP-602` projeta
~22.700 chunks para os 2.333 arquivos usando 9,72 chunks/arquivo — a densidade medida no indice
ATUAL, cujo corpus e `research/ferramentas` (arquivos `.js` grandes) e `research/governanca`
(normas longas). O escopo de precedencia tem media de **5.087 B/arquivo**, e
`MAX_CARACTERES_EMBEDDING` e 3.200. Extrapolar a densidade de um corpus para outro de tamanho
medio muito diferente e o erro que a §3 do papel chama de ancorar grandeza nova em tabela de
grandeza antiga. **A etapa 1 tem de MEDIR o numero de chunks rodando `criarChunks` (exportado por
`rag-piloto.js`) sobre o escopo, sem embutir nada — e barato e nao gasta Ollama.**

Observe tambem que `research/tarefas` e 66% dos arquivos mas **89% dos bytes** (92,6 de 104,4 MB).
O argumento do dono para exclui-lo e "duplicacao de conteudo"; o dado diz que o motivo mais forte
e outro e e maior.

### ANEXO D — estado da maquina no congelamento

Medido por `Get-CimInstance` em 2026-09-04, imediatamente antes deste congelamento:

```
CPU_load_pct       = 70
MemLivreMB         = 12.324
MemTotalMB         = 24.280
LogicalProcessors  = 12
processos por working set: Memory Compression 1.281 MB; underlords 1.222 MB (CPU 11.191 s);
claude 504/328/288 MB; MsMpEng 413 MB; chrome 382/217 MB; node 287 MB; steamwebhelper 277 MB
```

**A MAQUINA NAO ESTA QUIESCENTE.** A ordem do dono afirma *"Nenhum outro agente está rodando
agora"*, e isso pode ser verdade — mas ha um jogo (`underlords`) com 1,2 GB residentes e 11.191
segundos de CPU acumulados, alem de Chrome e do antivirus. O criterio de morte 2 fala em
*"maquina quiescente"*, e esta nao esta. A etapa 1 tem de remedir o estado no momento da medicao
de vazao e publicar `segundos_cpu / segundos_parede` ao lado da parede; se a maquina continuar
carregada, o numero e teto, exatamente como o de `OP-602` era — e a entrega diz isso em vez de
apresentar um teto como medicao limpa.

### ANEXO E — o que `rag-piloto.js` faz, lido nesta montagem

O arquivo esta congelado no bundle; isto e roteiro de leitura, nao substituto. Pontos que a etapa
1 vai bater de frente:

- `EXTENSOES = new Set([".md", ".js", ".json"])` — sem `.tex`. Ver R7.
- `ARQUIVOS_RAIZ` e `DIRETORIOS` (linhas 24-25) declaram o corpus; `PREFIXOS_EXCLUIDOS` tira
  `papeis/aposentados/` e `harness/versoes/`.
- `MAX_CARACTERES_EMBEDDING = 3200`, `MAX_LINHAS = 80`, `SOBREPOSICAO_LINHAS = 6`,
  `BATCH_EMBEDDINGS = 16`, `RRF_K = 60`.
- `criarChunks` e **exportado** e nao toca a rede: da para contar chunks de qualquer corpus sem
  gastar um unico embedding.
- `indexar()` escreve `documentos` com `embedding` como **array de numeros JSON** e apaga
  `chunk.texto` antes de gravar (`conteudo_fonte_persistido: false`). E full rebuild: nao ha
  caminho incremental.
- `buscar()` limita `top` a **`Math.min(12, ...)`** e a **2 chunks por arquivo**. O criterio de
  morte 1 pede top 10, que cabe.
- `consultaExata`: se a consulta contem `T-NNN`/`OP-NNN`/`C-NNN` ou um token com `/` ou terminado
  em `.md`/`.js`/`.json`, o vetor de consulta e **zerado** e a busca vira puramente lexical. A
  consulta do criterio de morte 1 nao dispara isso — mas note que uma consulta de precedencia que
  mencione um nome de arquivo por acaso perde o lado semantico inteiro, sem aviso.
- `fundirRankings` roda BM25 recomputando `frequencias(chunk.termos)` **por chunk e por consulta**,
  e faz `rankingDescendente` duas vezes sobre a lista inteira. E O(N) com alocacao por chunk: a
  latencia de consulta cresce linear no tamanho do corpus, e o criterio de morte 3 (10 s) morde
  ali.
- `carregarIndice()` faz `JSON.parse` do arquivo inteiro a cada consulta.

Nada disso e conclusao da tarefa: e leitura de codigo feita na montagem, declarada como leitura.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa; alvo 1 do criterio de morte 1 mora na linha 206 |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | 66d0a5a69e26451cc32d4a24c953225d34ff1dce0eabb32ab04adc03531dc977 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 1926a3d00a022fe9f5412e0716cde1942bb2780e8ead31800b3f1bd99bd3f112 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | a29dadf6408b456db895fa289c860dbb88066f60ae88150a8cc4929e96d024dd | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 3aa7ad8aa3ffea22c53efd0cf20823835e6cef833c2e917e42243a2f2647fc5c | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | b688137baad8a4b9521353845070149b6cc1137e5425b75cc25a58924a2f0e76 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | b05a40715a870ab759a85ba8079c4ab80660a45a37aa1b3c77be18a9c2002bd5 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| OP-602 | research/oportunidades/OP-602-a-busca-semantica-existe-funciona-e-cobre-0-7-do-repositorio.md | 6cbb8eb56f8084194a9377712c938485a8d061dd204e0b0ea083c08bb632e0e7 | oportunidade de origem: a medicao de cobertura, os dois argumentos de engenharia a contestar, o criterio de morte pre-registrado e a secao "O que NAO se sustenta" |  |
| OP-591 | research/oportunidades/OP-591-picos-de-fft-do-erro-k-livre-caem-em-gamma-k-nao-so-gamma-2-.md | 4a700a5d77e11143d10948d6dc600eb93c95a34e3c1b74025081264dec141cd6 | o caso que falhou: a secao "Busca de duplicata" que negou precedencia existente. E a CONSULTA do criterio de morte 1 |  |
| OP-595 | research/oportunidades/OP-595-a-busca-de-duplicata-de-op-591-nega-precedencia-que-existe-c.md | cc44b0c5c7ce4a22d8a717179963d69c5569b4ee7b14cc71d19ab667ba774aea | o parecer que localizou os DOIS precedentes e explica por que a busca falhou (conferir indice nao e conferir corpo). Define o gabarito do criterio de morte 1 |  |
| EVD-A-BRAIN-C-090 | research/evidencias/brain/C-090/evidencia.md | fb284453f1e6c45b1b5a718c62b37e8d6d5b9ab9e7fb50d2ca62c4b99f34a0d1 | ALVO 1 do criterio de morte 1. Entra para que julgar o acerto da recuperacao nao exija ler nada fora do bundle |  |
| research.ferramenta.rag-piloto.v1 | research/ferramentas/rag-piloto.js | 182c4cf854b9a8848200e4385fe255d2615dc8f378fa1304bf6757e9c9b9c4d8 | O OBJETO DA TAREFA. Corpus declarado nas linhas 24-25, EXTENSOES na 23, formato do indice em indexar(), teto de top e 2-por-arquivo em buscar() |  |
| research.ferramenta.rag-orquestrador-local.v1 | research/ferramentas/rag-orquestrador-local.js | 11608a8a367a968b83c8c58c163dca16c35d21c4f18bd4857ad50adde7c7ed58 | o consumidor do piloto: como a busca e orquestrada hoje, e onde uma abstencao teria de aparecer |  |
| research.ferramenta.benchmark-rag-complexo.v1 | research/ferramentas/benchmark-rag-complexo.js | 95214703402a6356107341853282a94dce253ec07e85ad60468f3d62494f7841 | o codigo que produz B3, B4 e B5. Define o que "abstencao" e "cobertura de requisitos" MEDEM, e sem ele os numeros do ANEXO B sao opacos |  |
| research.ferramenta.benchmark-contexto-ponta-a-ponta.v1 | research/ferramentas/benchmark-contexto-ponta-a-ponta.js | 9cefd1dd7e837a68966a278a5e21d0eb0adc4300431a98d1bb0f1c45339130a6 | o codigo que produz B2, o benchmark que elege o hibrido. Define o que "fato-oraculo" mede |  |
| research.ferramenta.benchmark-busca-contexto.v1 | research/ferramentas/benchmark-busca-contexto.js | b9ff75924a6786c62dcef0dcf26fb79470102080ac02225dcc0b14aa83da5c10 | o dano vivo de R6: chama spawnSync("rg", ...) na linha 183. Conferivel |  |
| research.teste.rag-piloto.v1 | research/testes/rag-piloto.test.js | 7e62097cd2c0d345df71993e14544438426536b3b353fbfe5775839a47bd47f0 | convencao de teste da casa (node:test), para que teste proposto entre no formato certo |  |
| research.ferramentas.busca-literal | research/tarefas/T-150/outbox/codigo/busca-literal.js | 0ebc499fad0fd45e6cd94b6cc62898f0cdddbf9c7c2c13736ccf2d8f9743320d | A METADE LITERAL DO SISTEMA. Tem o parametro `arquivos` feito para receber caminhos que o lado semantico indicar, e a guarda de "zero so sai com atestado". O ponto de encaixe de R2 | resultado_entregue |
| T-150-resultado | research/tarefas/T-150/outbox/resultado.md | 3b17a2c31355d40c1ee251de5268ba2a8bb81c572aa9ae40f02190709ee6ef30 | o que a irma mediu e entregou, incluindo a medicao de `rg` (R6) e o contrato da interface que esta tarefa tem de honrar | resultado_entregue |

## Exclusoes

| caminho | motivo |
|---|---|
| .rag/index.json | 11.411.056 B medidos: sozinho estoura 11x o teto de 1.000.000 B do bundle. E o OBJETO da medicao, nao um documento a ler. FOI LIDO NA MONTAGEM por `JSON.parse` e o censo integral esta no ANEXO C, com o metodo declarado e regeneravel. CONSEQUENCIA DECLARADA: a etapa 1 pode reler o indice como DADO (contar chunks, medir bytes, rodar consulta), e nao pode extrair dele nenhuma afirmacao sobre CONTEUDO do corpus — os `documentos` guardam so termos e ponteiros, e `conteudo_fonte_persistido: false`. |
| .rag/benchmark-*.json, .rag/benchmark.json, .rag/harness-piloto/ | EXCLUSAO EM BLOCO. Os `.json` sao a forma-maquina dos mesmos cinco relatorios `.md` transcritos no ANEXO B; `harness-piloto/` e o piloto de harness, objeto de outra frente. CONSEQUENCIA DECLARADA: a entrega cita os numeros do ANEXO B com a granularidade do `.md`, e nao pode afirmar nada por caso/repeticao individual que so o `.json` traria. |
| research/tarefas/** exceto T-150/outbox/{codigo/busca-literal.js,resultado.md} e a propria T-151 | EXCLUSAO EM BLOCO de 7.312 arquivos .md/.tex sob 151+ pastas T-NNN (92,6 MB, medido por varredura recursiva em Node; 2 incorporados). Sao 89% dos bytes do corpus e a decisao de indexa-los ou nao e objeto da etapa 1 — que a toma pelo CENSO do ANEXO C, medindo a populacao, nao lendo os arquivos um a um. Os dois incorporados sao a entrega da tarefa irma, em estado vivo `resultado_entregue`, declarado na coluna `origem_estado`. |
| research/tarefas/T-120/**, research/tarefas/T-148/** e research/labs/unificacao-fine-structure-alpha/** | ORDEM DIRETA DO DONO nesta rodada: nao tocar. O conteudo de T-148 que importa a esta tarefa — os dois precedentes que a busca nao achou — chega por `OP-595`, que ESTA no bundle. Nenhuma afirmacao desta tarefa depende de ler T-120, T-148 ou o lab no disco. |
| research/oportunidades/OP-*.md e OP-*.log.md (1.214 arquivos .md no disco, medido por varredura recursiva; 3 incorporados) | EXCLUSAO EM BLOCO da serie, inclusive os `.log.md` das tres incorporadas (historico de arquivo: registra quem editou, nao o objeto). As tres incorporadas sao a origem (OP-602), o caso que falhou (OP-591) e o gabarito (OP-595). A varredura de duplicata que OP-602 declara ter feito sobre este diretorio NAO FOI REFEITA nesta montagem e fica declarada como nao reconferida. |
| research/linhagens/** (1.096 arquivos, 5,5 MB) | EXCLUSAO EM BLOCO. E o diretorio sobre o qual `OP-602` declara nao ter dado para decidir. O dado que faltava — contagem e bytes — esta MEDIDO no ANEXO C; ler o conteudo dos 1.096 nao acrescentaria a decisao de escopo, que e de custo e de cobertura, nao de semantica. CONSEQUENCIA DECLARADA: a etapa 1 decide sobre `linhagens` por CUSTO medido, e nao pode afirmar nada sobre o que eles contem. |
| research/evidencias/** exceto brain/C-090/evidencia.md (188 arquivos; 1 incorporado) | EXCLUSAO EM BLOCO. So o alvo do criterio de morte 1 entra. O resto e corpus a indexar, nao contexto a ler — e le-lo aqui seria confundir os dois papeis. |
| research/revisoes/**, research/zeladoria/**, research/entregas/**, research/projecoes/**, research/contexto/**, primesieve_src/** | EXCLUSAO EM BLOCO (268 + 100 + 24 + 31 + 4 + 10 arquivos, medidos). Corpus candidato a indexacao, contado no ANEXO C. Nenhum e contexto normativo nem cientifico desta tarefa. |
| artigos/** exceto paper_spectralsquarefree.tex (49 arquivos .tex/.md no disco; 1 transcrito no ANEXO A, e so a §5) | EXCLUSAO EM BLOCO dos 48 restantes, `artigos/INDEX.md` inclusive. Esta tarefa nao produz nem revisa artigo. O unico transcrito e ALVO 2 do criterio de morte 1. Registro relevante: foi exatamente conferir `artigos/INDEX.md` e concluir sobre `artigos/**` que fez `OP-591` errar (`OP-595`), e esta exclusao e em bloco e declarada justamente para nao repetir a forma do erro. |
| fontes-legadas/** exceto as 3 entidades nucleo (616 arquivos .md; 3 incorporados) | EXCLUSAO EM BLOCO. As tres entidades nucleo entram por `CORE_ENTITIES` da ferramenta de montagem. O resto e corpus a indexar. |
| research/ferramentas/** exceto os 5 incorporados, e research/testes/** exceto rag-piloto.test.js | EXCLUSAO EM BLOCO. Incorporados: `rag-piloto.js` (o objeto), `rag-orquestrador-local.js` (o consumidor), os dois `benchmark-rag-*`/`benchmark-contexto-*` (o codigo que define o que os numeros do ANEXO B medem), `benchmark-busca-contexto.js` (o dano vivo de R6) e `extrair-declaracao-js.js` (normativo do papel). `operacao.test.js` sozinho tem 368.102 B e consumiria 37% do teto sem acrescentar convencao nova. |
| research/governanca/DESPERTAR.md, FLUXO.md | Nao sao wikilink normativo do papel, e o papel e autossuficiente por construcao (§3 do contrato de despertar). O rito de transicao foi executado na etapa 0 pelo mesmo ator que executa, desde a aposentadoria do montador-contexto em 2026-08-25. |
| AGENTS.md e package.json | `DESPERTAR.md` §3 manda o agente do fluxo nao ler `AGENTS.md`; o perfil normativo chega por `research/MANIFESTO.md` e pelo papel congelado. Ambos estao no indice atual e sao contados no ANEXO C como corpus, nao como contexto. |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_spectralsquarefree.tex | CONFLITO DECLARADO, NAO OMITIDO. Entidade AUSENTE de `research/migracao/propriedade.md` e caminho FORA da raiz legada `fontes-legadas/`. Pelo §0.1 do papel isso e referencia nao resolvida, e `resolveSources` a recusa pelo mesmo motivo. RESOLUCAO, e ela e estreita: entra por transcricao (ANEXO A, §5 apenas) como ALVO DE RECUPERACAO do criterio de morte 1, com sha256 pinado antes de qualquer medicao. A autoridade CIENTIFICA dele continua NAO RESOLVIDA e esta tarefa nao a reivindica — a pergunta e "a busca o encontra?", nunca "o que ele afirma e verdade?". Mesma resolucao que `T-150` deu ao mesmo arquivo. |
| .rag/benchmark-comparativo.md, .rag/benchmark-contexto-ponta-a-ponta.md, .rag/benchmark-rag-complexo-pre-reindex.md, .rag/benchmark-rag-complexo-pos-reindex.md, .rag/benchmark-rag-complexo-profundidade.md | Mesma recusa, mesma classe: fora de `research/`, ausentes de `propriedade.md`, sem cabecalho `research-meta`. Transcritos no ANEXO B (B3, B4 e B5 integralmente; B1 e B2 pelos numeros que `OP-602` extraiu) com sha256 pinado. Sao artefatos NASCIDOS neste repositorio, nao entidades em migracao, e o manifesto de propriedade nunca teve linha para eles — a irresolucao e da FERRAMENTA, nao um conflito de posse real. Mesma familia que `T-150` registrou. Vale propor como oportunidade. |
| .rag/index.json | Mesma classe (fora de `research/`, ausente de `propriedade.md`). NAO transcrito: 11.411.056 B contra teto de 1.000.000 B. O que dele importa a esta tarefa e ESTRUTURA e CONTAGEM, ambas medidas e publicadas no ANEXO C com metodo regeneravel. Nao e conflito de posse: e projecao regeneravel, declarada como tal pelo cabecalho do proprio `rag-piloto.js`. |
| "maquina quiescente", do criterio de morte 2 e 3 | NAO SATISFEITA NO CONGELAMENTO, e por isso declarada aqui e nao omitida. ANEXO D: 70% de carga de CPU, `underlords` com 1,2 GB residentes, Chrome e antivirus ativos. O criterio de morte pede numeros de maquina parada; a etapa 1 tem de remedir o estado no instante da medicao e publicar `segundos_cpu/segundos_parede` (§5 do papel, `OP-440`). Se a maquina nao estiver quiescente, o numero e TETO e a entrega diz isso — nao apresenta teto como medicao limpa. |
| vazao do Ollama em maquina quiescente | NAO MEDIDA NA MONTAGEM, DE PROPOSITO: medir e experimento, e experimento e etapa 1 (§0.6 do papel proibe executar experimento enquanto monta). O que a montagem fez foi conferir LIVENESS: `GET /api/tags` em `http://127.0.0.1:11434` responde 200 e lista `qwen3-embedding:0.6b` (595,78M parametros, Q8_0, `embedding_length: 1024`, `capabilities: [embedding]`) e `qwen3:0.6b`. O servidor esta de pe e o modelo instalado, como `OP-602` afirma. A VAZAO e o primeiro item da etapa 1. |
