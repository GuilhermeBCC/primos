---
id: bundle:99bd561a-6497-4363-b4ee-e6c17364038a:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:99bd561a-6497-4363-b4ee-e6c17364038a
---

# Instrucoes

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

## Equivalencias de caminhos legados

- `legacy/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
