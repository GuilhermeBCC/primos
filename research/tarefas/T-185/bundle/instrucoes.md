---
id: bundle:bf8c98b1-8b05-445b-83e5-aa2b81e7c76c:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:bf8c98b1-8b05-445b-83e5-aa2b81e7c76c
---

# Instrucoes

Proposta pelo executor de `T-125` (`PROP-T-125`, segunda entrada), confirmada por `agente-1` em
2026-09-10. Montagem (etapa 0 do papel `agente-cientifico`) por `agente-1` em 2026-09-23.

### 0. A ASSIMETRIA DESTA MONTAGEM, declarada antes de tudo

`agente-1` escreveu `RC-T-125` (parecer `menor`, **aberto**, contra `RES-T-125`), confirmou a
proposta que criou esta tarefa e abriu `OP-726`, que a ordem roteia para ca. Agora monta e vai
executar. Nao julguei `T-185`; julguei a entrega de onde ela nasceu. O que isso arrisca: eu ja
tenho uma leitura do caso `S22`/`G3` (achado 1 de `RC-T-125`) e da rival do empate de `A` em `G3`
(secao da explicacao rival de `RC-T-125`). Aquelas duas leituras foram medidas **na unidade de
celula ou de passagem acrescentada**, nunca por remocao de evento. **Nao as trate como predicao
confirmada**: sao hipoteses a medir, e o pre-registro diz que elas ja foram vistas.

### 1. CONTEXTO E ENTRADA UNICA

Use somente o bundle. Nao pesquise o repositorio, nao abra caminho externo, nao use rede. **Nao
leia a cadeia de eventos viva**: a unica entrada de dado autorizada e
`bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`, `sha256`
`af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, 57.505 B, 1.296 linhas
(`wc -l` na montagem). Confira o `sha256` antes de medir e aborte se divergir. Se faltar fonte,
devolva com ponto-alvo (papel secao 9): a falta e falha desta montagem, nao sua.

### 2. EDICAO AUTORIZADA

Escreva somente em `outbox/`. Obrigatoria: `resultado.md`. Opcionais autorizadas pelo papel:
`outbox/codigo/*.js`, `outbox/tabelas/*.txt|csv|tsv|json`, `outbox/propostas.md`.

**Voce nao conserta ferramenta nem criterio.** `C1`, o piso `10`, `mediana()`, `vazaoAsOf`,
`GRADE_W`, `GRADES`, `calcularA`, `calcularQ`, `ordenarPor` e `medirGrade` sao entradas fixas. Se
concluir que algum deles deveria ser outro, isso e PROPOSTA (papel secao 9.5), nunca edicao.

### 3. O INSTRUMENTO — copia verbatim; o codigo novo so remove linha e conta

`bundle/arquivos/research/tarefas/T-123/outbox/codigo/medir-empates-desempate.js` (`sha256`
`b949f6409d00ed36e1f2f3ad0aff5d2b794a2b9d3a2572cc819e698ab98cd8b4`, 49.268 B, `T-123`
`concluida`). Lendo o arquivo na montagem: `carregarCadeiaCongelada()` (linhas 143-155) devolve
`cadeias` agrupadas por `id` na ordem das linhas; `medirGrade(cadeias, instantes)` (linha 257)
recebe as cadeias **como argumento**, entao uma cadeia com uma linha a menos entra sem editar o
instrumento; `module.exports` comeca na linha 878.

- **Copie para `outbox/codigo/` sem editar um byte** e confira o `sha256` da copia. O `BUNDLE`
  dele resolve `__dirname/../../bundle`, que de `outbox/codigo/` aponta para este bundle, e a
  cadeia esta no caminho que ele espera — `RES-T-125` secao 2 fez o mesmo.
- O contador novo faz `require` da copia. **Nao reescreva funcao do nucleo** (`RES-T-118` secao
  2.1: a primeira versao de um programa desta linhagem falhou o ground truth, 21 de 82, por
  reescrever `vazaoAsOf`).
- `contar-piso-c1.js` de `T-125` (no bundle, `sha256` `87ab4dae...3f17`) tem `posCom`, a forma
  como a linhagem computa `POS_A`/`POS_Q` a partir de `medirGrade`, nas tres leituras (literal,
  nao-degenerada, guarda). Pode ser usado como referencia ou por `require` de copia verbatim;
  se reusar trecho, declare por `extrair-declaracao-js.js` (no bundle) que e verbatim.
- Resolucao: **1 casa** (`FATOR_S = FATOR_ORDEM = 10`), a publicada da linhagem e a de
  `RES-T-125`. Outras resolucoes estao fora.

### 4. AS AMBIGUIDADES DO OBJETIVO — declaradas aqui, resolvidas por voce no pre-registro

Resolva cada uma **por escrito, antes do primeiro numero**. Nao ha resposta minha a copiar.

**4.1 O que "remover uma linha" faz com a cadeia da tarefa.** Lendo `vazaoAsOf` (linhas 90-110
do instrumento): a passagem `i` tem estado `i === 0 ? "criada" : ev[i].destino` e dura
`ev[i+1].at - ev[i].at`; o estado final da tarefa e o `destino` da ultima linha, e so estado nao
terminal gera passagem aberta. Remover uma linha, portanto, nao e so "tirar um fechamento":
conforme a posicao da linha na cadeia da tarefa (primeira, do meio, ultima; unica linha da
tarefa), a remocao funde passagens, pode trocar o estado a que a duracao e atribuida, pode fazer
a linha seguinte virar a de indice 0, e pode trocar o estado final da tarefa (terminal <-> nao
terminal, com passagem aberta nova). Declare, **por classe de posicao**, o que a remocao faz, e
publique a contagem de remocoes e de inversoes **por classe**. Nao presuma que remocao so pode
baixar `n`: derive do codigo quais direcoes cada classe permite e confira no dado.

**4.2 Linhas que nao podem afetar nenhum instante.** `vazaoAsOf` filtra `e.at <= T`. Uma linha
posterior ao ultimo instante de todas as grades nao entra em nenhum replay. As 1.296 remocoes
sao o denominador do criterio de morte: **rode o replay completo das 1.296**, ou, se pular
alguma, prove no output que o pulo e equivalente (por exemplo, rodando o replay completo numa
amostra declarada das puladas e mostrando saida identica a base). Nenhum pulo silencioso.

**4.3 O que e "um veredito" e "inverter".** 50 vereditos = 25 grades x pertinencia a `POS_A` e
a `POS_Q` (definicoes: `RES-T-116` secao 1.4 e 3.1 para `A`; `RES-T-118` secao 1.3 para `Q`,
bordas em 1.5). Inverter = a pertinencia da grade muda em relacao a base, em qualquer direcao
(entra ou sai). `RES-T-125` secao 3.3 mediu que as leituras literal, nao-degenerada e com a
guarda coincidem **na base e no contrafactual de celula**; sob remocao de evento isso pode nao
valer. Declare qual leitura governa, e publique as outras ao lado. Publique tambem a intersecao
`POS_A` e `POS_Q`, **fora** dos 50.

**4.4 Os caminhos, e eles nao sao exclusivos.** O objetivo nomeia tres: `C1` do argmax mudou;
argmax mudou; gargalo mudou. Uma remocao pode exercer mais de um ao mesmo tempo, e uma troca de
gargalo em um instante pode ser a causa de uma troca de argmax. Declare antes de medir se
atribui um caminho unico (e por qual ordem de precedencia) ou se publica os tres como flags
independentes por inversao. Enumere tambem, pelas definicoes, caminho que o objetivo nao nomeia
(por exemplo, grade virar degenerada ou saturada, `Q` infinito ou nulo — `RES-T-118` 1.5), e
diga se ocorreu.

**4.5 `OP-726` — o aninhamento em `W` (no bundle, roteada pela ordem).** Lendo `vazaoAsOf`
linha 99, a condicao `fim > T - j.ms && fim <= T` e monotona em `W`. Para **cada remocao que
inverte veredito**, publique quais `(grade, W, instante)` mudaram de `n` e de `s` — uma coluna a
mais, custo computacional nulo. O criterio de morte de `OP-726` e dela, nao desta tarefa: diga
se ele disparou, sem decidir o destino da oportunidade.

**4.6 A comparacao com `RES-T-125`.** `RES-T-125` mede em unidade de celula: 5 vereditos a
`kappa = 1` (`G1`, `S11`, `S15`, `S17`, `S22`), `G3` a `kappa = 2`, e a secao 4.2 **le** (nao
mede) que um evento pode nao bastar para `G3`. Declare como compara os dois conjuntos (grades
que invertem com alguma remocao x grades de `kappa = 1`) antes de compara-los, por nome, com
intersecao e as duas diferencas, para `A` e para `Q`. A secao 7 de `RES-T-125` diz que `kappa`
nao e cota superior nem inferior do numero de eventos: nao presuma inclusao em nenhum sentido.

### 5. GROUND TRUTH E CONTROLES — obrigatorios e no `stdout` (papel secao 3)

1. o `sha256` da cadeia congelada e o numero de linhas (1.296);
2. `verificarGroundTruth` do instrumento (82 celulas), sobre a cadeia **inteira**;
3. a base: `POS_A` = 14 por nome (`RES-T-116` 3.1), `POS_Q` = 14 e intersecao = 12 por nome
   (`RES-T-118` secao 3), reproduzidos pelo seu contador;
4. **controle do laco de remocao**: o replay da cadeia reconstruida com zero remocoes (pelo
   mesmo caminho de codigo que remove) tem de dar os 25 x 7 `n` e `s` identicos aos da base;
5. **controle de efeito nulo**: ao menos uma remocao que a secao 4.2 declare sem efeito,
   rodada por replay completo, tem de dar saida identica a base.

Falhou qualquer um, **nenhum numero vale**. Corrija antes de interpretar.

**O ancoramento cobre a leitura antiga (papel secao 3, `OP-447`).** As 82 celulas e os
conjuntos por nome conferem `A`, `Q` e `C1` sobre a cadeia inteira. Nao conferem a semantica da
remocao (4.1). Diga isso ao lado do numero de celulas conferidas.

### 6. CONTROLES DO PAPEL SECAO 4

Esta tarefa conta, nao mede dependencia: shuffle, jitter e binning nao se aplicam, e voce diz
isso. Nao ha dado sorteado, entao nao ha seeds. Se voce interpretar alguma coincidencia (por
exemplo, a sobreposicao com o conjunto de `kappa = 1`) como nao-casual, publique a probabilidade
dela sob um nulo explicito e diga como a nao-independencia das grades `S` (fatias de `G3`,
`RES-T-125` 4.1) afeta o nulo. Se nao interpretar, publique so a contagem.

Benchmark e informativo, nao portao: parede, CPU somada e a razao entre elas (papel secao 5,
`OP-440`).

### 7. PRE-REGISTRO OBRIGATORIO

Antes do primeiro numero, em `outbox/tabelas/pre-registro.txt` com `sha256` publicado (LF,
papel secao 6): hipotese, predicao, criterio de sucesso, criterio de morte **literal** (o de
`tarefa.md`), rigor pretendido, as seis resolucoes da secao 4, e **o que voce ja viu** — este
manifesto, `RES-T-125` e `RC-T-125` contam o conjunto de `kappa = 1`, o caso `S22`/`G3` e a
rival do empate de `A`.

### 8. O QUE JA E SABIDO — nao apresente como achado novo

| o que | onde |
|---|---|
| 8 celulas a uma unidade do piso; 5 vereditos (`G1`, `S11`, `S15`, `S17`, `S22`) viram com uma celula, os mesmos em `A`, `Q` e intersecao; `G3:1d` a `kappa = 2` | `RES-T-125` secoes 3.2 a 3.4; `T-125` `medicao.txt`, `pares.csv` |
| `S15:3`, `S16:3`, `S17:3` giram no mesmo instante 16 de `W = 3d`; as 5 de `A` giram em no maximo 4 instantes `(W, t)` | `RES-T-125` secao 4.1 |
| leitura (nao medicao): um evento a mais so em `n` nao levaria `G3` a `10` | `RES-T-125` secao 4.2 |
| aninhamento em `W`; `S22:0,5d` e `G3:1d` compartilham o `9` do instante 25 | `RC-T-125` achado 1; `OP-726` |
| empate `A(1d) = A(2d) = A(3d) = 505` em `G3`, decidido por `C3`; a razao `50,5 / 0,1` | `RES-T-123` secao 3.3; `RC-T-125` explicacao rival |
| `POS_A` = 14, `POS_Q` = 14, intersecao = 12 na base | `RES-T-116` 3.1; `RES-T-118` secao 3 |

### 9. PARECERES CONTRA FONTES QUE VOCE USA

Abertos: `RC-T-125` (`menor`) contra `RES-T-125`; `RC-T-116` (`maior`) contra `RES-T-116`;
`RC-T-118` (`maior`) contra `RES-T-118`; `RC-T-123-r2` (`maior`) e `RC-T-123-r4` (`menor`) contra
`RES-T-123`. Todos no bundle. Declare os que tocam o seu numero; nao os resolva.

### 10. FONTES CONGELADAS DE TAREFA NAO CONCLUIDA

`RES-T-118` e artefato de tarefa `falhou`, congelado com `origem_estado`. As demais fontes de
outbox sao de tarefas `concluida` (`T-114`, `T-116`, `T-123`, `T-125`).

### 11. PORTAO DE PRECEDENCIA (papel secao 0.2) — o que a montagem rodou

Comando: `node research/ferramentas/portao-precedencia.js buscar`, em 2026-09-23, `--max-hits
2000`. Saida integral fora do bundle (scratchpad da sessao de montagem); resumo aqui.

- **consultas executadas** (original = efetiva; todos os code points em `U+0020`..`U+007A`, sem
  grafia Unicode ou LaTeX a normalizar): `remocao de um evento`, `remocoes de um unico evento`,
  `remocao de evento`, `leave-one-out`, `jackknife`, `replay por evento`, `de quantos eventos`,
  `remover um evento`;
- **raizes** (25): `research/revisoes`, `research/oportunidades`, `fontes-legadas/brain` e as
  outboxes de `T-106`, `T-107` e `T-110` a `T-129`. **Fora**: as outboxes de `T-108` e `T-109`,
  porque o portao recusou `.pyc` nao UTF-8 em `__pycache__` delas (primeira corrida, `exit 2`,
  `ARQUIVOS_IGNORADOS`); sao da linhagem de mutantes, sem relacao com a cadeia. 2.399 arquivos
  varridos;
- **controles positivos**, 2 de 2 reapareceram: `remocoes de um unico evento` em `T-125`
  `propostas.md`; `remocao de evento` em `RC-T-125`;
- **20 hits**, lidos por arquivo: 9 de `leave-one-out` em `fontes-legadas/brain` (`ROADMAP.md`,
  `coordenadas_primoriais`, `P-014`) — outra frente, ajuste de parametros, sem relacao com a
  cadeia; os outros 11 estao em `OP-726`, `RC-T-125`, `T-123` `propostas.md` (a proposta que
  virou `T-125`, com o titulo que pergunta *de quantos eventos*) e `T-125` `propostas.md` (a
  proposta que virou esta tarefa). Zero hits para `jackknife` e `remover um evento`.

Leitura: **o precedente e a propria linhagem**, e nenhum dos hits mede remocao de evento. Isto e
"zero medicoes por remocao de evento achadas por estas consultas nestas raizes", nao "zero
precedentes".

### 12. NUNCA

Promover claim; escrever fora de `outbox/`; ler a cadeia viva; editar o instrumento ou o
criterio; consultar fonte fora do bundle depois de aceito; tratar as leituras da secao 0 como
resultado sem medir.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
