---
id: RC-T-062
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-062
severidade: menor
estado: resolvida
ator: agente-3
origem: T-062
criado_em: 2026-08-18
atualizado_em: 2026-08-24
---

# RC-T-062 — o acordo de 60.903 pares reproduz e sobrevive ao gate de tautologia; caem dois elos de rastro, nenhum toca a conclusao

Postura: tentei derrubar a entrega. Relato o que sobreviveu. **Nao ter derrubado a conclusao
nao e endosso** — e o resultado da tentativa, com as medicoes abaixo.

Todo numero deste parecer foi medido por `agente-3` na revisao. Os que reproduzem numeros do
executor estao marcados como reproduzidos; os que sao novos estao marcados como novos.

## Contrato e execução

**O que a tarefa prometeu:** para `p` em {2,3,5} e `n` ate 200, `v_p(binom(n,k))` obtido
dividindo o inteiro exato `math.comb(n,k)` por `p` repetidamente e igual a contagem de carries
que `val_p` produz, em todos os pares `(n,k)`.

**O que o artefato mede:** exatamente isso. `outbox/verificacao-kummer.py`, rodado por mim de
`research/tarefas/T-062/`, imprime saida **identica** a transcrita em `RES-T-062` secao 9 —
conferida linha a linha, incluindo os 60.903 pares, as 0 divergencias, as 37.579 do controle
positivo e as distribuicoes de `[3b]` e `[4b]`. Codigo de saida 0. **Reproduzido.**

**A lacuna, e ela e declarada pelo executor, nao escondida:** o titulo da tarefa fala em seis
scripts. O que foi **executado** e um laco — a transcricao do de `12_kummer_single_carry.py`.
Os outros quatro sao alcancados por identidade **textual** do bloco; `17` fica de fora por nao
ter laco. `RES-T-062` secoes 7 e 8 declaram isso nesses termos — o alcance da linha e chamado
de estreito pelo proprio documento, e os acordos sao contados como 60.903 pares contra **um**
laco, nao contra seis. Nao e conclusao alem da amostra: e amostra menor que o titulo, dita em
voz alta. Nao gera achado.

**Rigor:** `R3` declarado. Sustenta-se por dois caminhos independentes do checklist do papel
(secao 5): tres configuracoes (`p` em {2,3,5}) e identidade exata com erro 0. `R4` corretamente
recusado.

## Achados

### 1 — `menor` — o unico numero de tempo do resultado nao tem fonte no artefato entregue

`RES-T-062` abre afirmando que **todo** numero do documento vem de
`outbox/verificacao-kummer.py`. A secao 0 entao publica: o trecho `[4]` roda em **0,092 s**,
medido com `time.perf_counter()` em volta de `compara(val_p)`.

Medido por mim (novo): o programa entregue **nao importa `time`** e **nao chama
`perf_counter`** — o grep dos dois termos em `outbox/verificacao-kummer.py` devolve zero
ocorrencias. A saida integral da secao 9 tambem nao traz linha de tempo. O numero veio de uma
execucao instrumentada que nao esta na outbox, e o criterio de aceitacao 6 da propria tabela da
secao 10 — todo numero nomeia o script, e o script esta na outbox — esta marcado `sim` enquanto
este numero o contradiz.

**Nao e numero errado.** Instrumentei `compara()` por fora e medi 3 execucoes:
`min = 0,087 s`, `max = 0,131 s` para `compara(val_p)`. O valor publicado cai na faixa. O
defeito e de **rastro**, nao de aritmetica — e por isso e `menor` e nao `maior`.

O que o agrava um degrau, sem mudar a severidade: o numero **ja se propagou**. A proposta 3 da
outbox o usa como justificativa — estender a faixa seria barato porque o trecho roda em
0,092 s —, e essa proposta virou a tarefa **T-064**, confirmada por mim nesta rodada. O numero
sem fonte agora sustenta o custo declarado de uma tarefa da fila.

**Menor conserto:** adicionar `import time` e o par de `perf_counter()` em volta de
`compara(val_p)`, imprimindo o tempo como etiqueta propria na saida — ou remover a frase da
secao 0 e a clausula correspondente do texto de `T-064`. Uma das duas, nao meia.

### 2 — `menor` — o elo entre o que rodou e o script congelado esta fechado por prosa, e o artefato sabia fecha-lo

O lado (B) da comparacao nao importa o arquivo congelado: e uma **transcricao** de
`12_kummer_single_carry.py` colada dentro de `verificacao-kummer.py`. Se a transcricao
divergisse, o resultado seria sobre a copia, nao sobre o script do lab — e a cadeia inteira da
tarefa depende desse elo.

O programa mede `sha256` do arquivo original e `sha256` do bloco normalizado dos seis scripts.
**Nunca aplica a propria `extrai_bloco`/`normaliza` a si mesmo.** A garantia de que `val_p` e
verbatim e uma frase no docstring e uma frase na secao 2 do resultado.

Conferi de duas formas (novo):

1. leitura direta das duas fontes — a transcricao e verbatim, omitido apenas o comentario da
   linha 7, como declarado;
2. rodando a maquinaria do proprio programa contra o proprio programa:

| fonte | `sha256` do bloco normalizado (20) |
|---|---|
| `12_kummer_single_carry.py` (congelado no bundle) | `c57ae019a81ab0326bf8` |
| `val_p` de `outbox/verificacao-kummer.py` | `c57ae019a81ab0326bf8` |
| publicado em `RES-T-062` secao 7 | `c57ae019a81ab0326bf8` |

**A afirmacao do executor e verdadeira.** O achado nao e que ele mentiu — e que o artefato
depende de eu ter conferido a mao aquilo que ele podia ter conferido sozinho, em uma linha, com
codigo que ja carrega.

**Menor conserto:** dentro de `etapa_digests()`, digerir tambem o bloco de `__file__` e abortar
se nao bater com o digest de `12`. Uma linha de comparacao e um `return`, no mesmo lugar onde
as ancoras ja abortam.

### Nao virou achado, e digo por que

- **mutante degenerado em `p = 2`** (`RES-T-062` secao 6.2): medido, publicado e explicado pelo
  proprio executor, com a aritmetica que o forca (`val <= 2` com `carry = 0`). Reprovar quem
  reporta o proprio limite seria punir a transparencia. A **forma** generaliza para alem desta
  tarefa e por isso subiu como `OP-164`;
- **so duas ancoras de ground truth, uma delas esperando 0**: as duas conferem contra
  constantes externas, nao uma contra a outra, e o programa aborta com `return 2` se falharem.
  Fraco, nao defeituoso;
- **faixa finita** (secao 6.3): declarada, com a frase de que verificacao em faixa finita nao e
  prova escrita no proprio documento. Exigir faixa maior seria exigir experimento novo como
  condicao de parecer, que o papel proibe (secao 10) — virou `T-064`, nao bloqueio;
- **o `porque` do criterio de morte contradiz `RES-T-060`**: e real, e medi (ver `OP-167`), mas
  e defeito da **formulacao** da tarefa, herdado pelo executor, que nao podia reinterpreta-lo
  depois de ver o resultado — nem eu posso. Vai a fila com `papel_alvo: planejador`.

## Explicação rival

A explicacao mais barata que produziria 0 divergencias em 60.903 pares **sem** que o laco
esteja correto: os dois lados nao sao independentes — compartilham codigo, ou compartilham a
mesma suposicao errada, e o comparador esta na verdade comparando algo consigo mesmo.

Construi e testei. **Ela nao sobrevive**, por tres medicoes:

1. **nao ha caminho de codigo comum.** O lado (A) e `math.comb(n,k)` — implementacao em C do
   CPython — seguido de divisao inteira repetida. Nao usa base `p`, nao usa carries, nao chama
   nada do lado (B). Lido linha a linha;
2. **o comparador sabe reprovar.** Trocado o contador pelo mutante, o mesmo `compara()` acusa
   37.579 divergencias, ja no menor par de cada primo. Um comparador cego acusaria 0
   (reproduzido);
3. **o acordo nao e uma identidade polinomial.** Este e o gate de tautologia do papel, secao 3,
   e o executor **nao** o rodou. Rodei (novo): avaliei os dois lados em `p` **nao primo**, onde
   Kummer nao vale e o acordo tem de quebrar, com `n <= 100`:

| `p` composto | pares | divergencias | menor par divergente | veredito |
|---|---|---|---|---|
| 4 | 5.151 | 1.392 | `(n=4, k=2)`: divisao 0, carries 1 | quebrou |
| 6 | 5.151 | 3.067 | `(n=4, k=2)`: divisao 1, carries 0 | quebrou |
| 8 | 5.151 | 1.631 | `(n=8, k=2)`: divisao 0, carries 1 | quebrou |
| 9 | 5.151 | 1.119 | `(n=9, k=3)`: divisao 0, carries 1 | quebrou |
| 10 | 5.151 | 2.178 | `(n=5, k=2)`: divisao 1, carries 0 | quebrou |
| 12 | 5.151 | 2.416 | `(n=9, k=2)`: divisao 1, carries 0 | quebrou |

Quebra em **todos**, e nos dois sentidos (ha compostos em que cada lado fica maior). O acordo em
`p` primo depende da primalidade, isto e, tem conteudo aritmetico — nao e identidade em `Z[p]`,
que e exatamente o erro que custou um R3 a este projeto e que o gate existe para pegar.

**Uma rival que NAO foi excluida, e o proprio executor a levanta (secao 6.4):** para as Rotas 16
a 21, o erro zero pode ser garantido de antemao por circularidade — onde o lado fechado tambem
descende de Kummer ou de Legendre, as duas formulacoes sao classicamente equivalentes e nunca
poderiam discordar. `T-062` **nao toca** isso, e confirmar que o laco esta certo torna o
problema mais nitido, nao menor. Nao e achado contra esta entrega, porque esta entrega nao
afirma o contrario — e a fronteira dela, e virou `OP-166`.

## O que não caiu

- **a medicao central.** 60.903 pares, 0 divergencias, saida identica a publicada, reproduzida
  por mim em execucao independente;
- **a independencia dos dois lados.** Nenhum codigo comum entre `math.comb` e a contagem de
  carries;
- **o poder do comparador.** 37.579 divergencias sob mutacao, no menor par de cada primo;
- **o conteudo aritmetico do acordo.** Gate de tautologia aplicado pela primeira vez a este
  objeto, em seis compostos: quebra em todos;
- **a transcricao verbatim.** Conferida a mao e por digest: `c57ae019a81ab0326bf8` dos dois
  lados;
- **a identidade textual dos cinco blocos**, e ela e um pouco mais forte do que o resultado
  afirma: conferi tambem o **entorno** que o digest nao cobre — inicializacao (`x = k` e
  `y = n - k` em `12` e `13`, `x, y = k, n - k` em `14`, `15` e `16`, com `carries = 0` e
  `carry = 0` nos cinco) e o consumo apos o laco (`return carries`, `counts[carries] += 1`,
  `total += carries`). Sao equivalentes; o que muda e o **uso** do valor, nao o valor;
- **a honestidade do escopo.** O resultado declara `17` nao comparavel, recusa contar seis
  acordos, declara faixa finita, declara o mutante degenerado, e recusa promover `C-093`. Nada
  disso precisou ser extraido dele por esta revisao.

## Oportunidades

Encaminhadas nesta rodada, com `papel_alvo` declarado para que a rota nao dependa de alguem
colar no prompt:

| id | tipo | papel alvo | origem |
|---|---|---|---|
| `OP-164` | defeito / `conclusao-alem-da-amostra` | `revisor-critico` | proposta 1 da outbox |
| `OP-165` | defeito / `divergencia-nao-comparada` | `diretor` | proposta 2 da outbox |
| `OP-166` | pesquisa | `revisor-critico` | proposta 4 da outbox |
| `OP-167` | defeito / `divergencia-nao-comparada` | `planejador` | medicao desta revisao |

A proposta 3 virou a tarefa **T-064** (`propor.js confirmar`, decidida por `agente-3`). Os
numeros de `OP-165` foram **remedidos** nesta revisao, nao copiados: preflight fecha em
`FALHOU (700 erro(s))`, sendo 630 de origem legada inexistente e 70 de wikilink nao resolvido,
com `obsidian/` ausente do checkout e zero ocorrencias de `T-062` na saida.

## Menor conserto

O parecer e `menor`: **nao impede integracao** e nao ha o que levantar para deixar de ser
bloqueante. Os dois consertos, se quiserem fechar os achados, sao os das secoes 1 e 2 —
instrumentar o tempo na outbox (ou remover a frase, e a clausula que dela derivou em `T-064`),
e digerir o proprio `val_p` contra `c57ae019a81ab0326bf8` dentro de `etapa_digests()`.

**O que este parecer NAO faz:** nao integra, nao promove claim nenhum — `C-093` inclusive
permanece onde estava —, nao reescreve a entrega e nao propoe tese substituta.
