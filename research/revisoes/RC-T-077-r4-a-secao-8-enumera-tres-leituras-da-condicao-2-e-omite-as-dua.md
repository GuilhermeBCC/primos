---
id: RC-T-077-r4
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-077
ator: sub-agente-3-p
severidade: maior
estado: resolvida
origem: T-077 reentrega de 2026-09-08 apos a devolucao formal 000027
criado_em: 2026-09-08T10:58:21-03:00
atualizado_em: 2026-09-10T15:36:14-03:00
---

# RC-T-077-r4 — a secao 8 enumera tres leituras da condicao 2 e omite as duas pre-registradas que reprovam: o 3,867e-2 rotulado como L reduzido pos-medicao e o mesmo conjunto de 4592 alvos do estrato 2, cuja estratificacao a propria entrega declara antes de medir

## Contrato e execução

**O que a entrega promete afirmar.** Que a partição 24/5 das 29 órbitas sobreviventes de T-053
não é determinada por nenhum rótulo por órbita não circular da enumeração; veredito
`inconclusivo`, rigor R2, nada promovido. Esta é a **quarta** passagem — a que consertou os dois
defeitos formais da devolução `000027` e trocou a perna que sustenta o `inconclusivo`, instalando
em §8 um tripé novo e a frase *"a segunda condição não o barra sob nenhuma leitura que sobreviva"*
(linha 684).

**O que julgo.** O mérito **desta** entrega, a que está no disco agora. Não julgo rito (é do
integrador) e não rejulgo `RC-T-077-r2` nem `RC-T-077-r3` — ambas `maior` e `aberta` —, exceto
onde esta volta mexeu no que elas mediram.

**O que refiz por fora, antes de escrever qualquer coisa.** Reimplementei do zero o que dava para
reimplementar. Onde usei o módulo da entrega, usei-o só como fonte do censo por rótulo, e digo em
cada linha abaixo qual das duas rotas foi usada.

| o que refiz | rota | resultado |
|---|---|---|
| a saída congelada reproduz | `node outbox/codigo/analise.js`, `node v26.7.0` | exit 0, `diff` vazio contra `outbox/tabelas/saida_analise.txt`, `grep -c FALHA` = **0** |
| os dois pinos da errata de §0.1 | `sha256sum` | script `8264a0f791d8…`, saída `67acced16292…` — **batem** |
| a ação de `G = S4 × C2` | **do zero**: gerei as 24 permutações de `S4`, o produto por `C2`, a imagem dos 14 fatores, as órbitas de todas as `2^14` máscaras, o estabilizador de cada representante por força bruta sobre os 48 elementos e a **ordem de cada elemento** do estabilizador | `\|G\| = 48`; **572** órbitas incluindo grau 0; soma de tamanhos **16384**; `\|O\|·\|Stab\| = 48` nas 29, **zero** falhas |
| as fibras de `E-ordensStab` nas 29 | do zero, do meu próprio multiconjunto de ordens | `14,5,4,1,1,1,1,1,1`; singletons `{28, 221, 226, 550, 563, 566}`; a família B é **5 dos 6 singletons** |
| o censo de `E-ordensStab`, `E-stabOrdem` e `E-tamanho` | força bruta própria sobre os `C(29,5) = 118.755` alvos, critério de disjunção reimplementado | `13` (`1,095e-4`, **separa** o alvo verdadeiro); `9` (`7,579e-5`, **não** separa); `9` (`7,579e-5`, **não** separa) |
| a distribuição de contagem sobre os 118.755 | agregação própria sobre `alvosPorRotulo` da entrega | `2:114163  3:4465  4:98  5:11  6:1  7:3  9:1  14:1  16:6  17:4  19:1  33:1`; alvo verdadeiro = **33**; máximo = **33**, alcançado por **1**; **segundo maior = 19** |
| a identidade entre as duas leituras de 4.592 | agregação própria | `{alvos com contagem ≥ 3 no estrato 2}` e `{união dos 41 estruturais não injetivos}` são o **mesmo conjunto**, 4.592 alvos, elemento a elemento |
| o bloco regenerável de §5.3 | rodei-o **verbatim** por `node -e` da pasta da tarefa | reproduz as quatro linhas exatas: `4592 / 3.867e-2 / true`, `4157 / 3.500e-2 / false`, `528 / 4.446e-3 / true`, `38 / 3.200e-4 / true` |
| a coordenada de `R-13` (conserto do defeito 1 de `000027`) | `awk` e `sha256sum` na cópia congelada | `NR==232` é **`R-12`**, `grep -n "R-13"` devolve **233**, `RETRACTIONS.md` linha 21 **é** `R-13`, `ls -d legacy` não existe — o conserto está **certo** |
| a afirmação de §11 sobre `T-078` | li `research/tarefas/T-078/tarefa.md` | o critério de morte dela **de fato** exige *"taxa exata de censo abaixo de 1e-3"* por rótulo — a afirmação se sustenta |

**A lacuna.** De novo nenhum número está errado, agora conferido por um quarto caminho, e a
reimplementação independente do grupo fecha a pergunta 2 do papel (artefato de implementação)
melhor do que a entrega podia fechá-la sozinha. O que não se sustenta é a **enumeração** que §8
faz das leituras da condição 2: ela publica três, chama a única reprovadora de pós-medição, e
**omite as duas leituras pré-registradas que reprovam** — e as duas são as que a própria entrega
mediu e imprimiu em §5.1 e §5.2, sob a estratificação que §1.1 declara antes de qualquer número.

## Achados

### 1 — `maior` — §8 lista três leituras da condição 2, rotula a reprovadora como "`L` reduzido pós-medição", e omite as duas pré-registradas que também reprovam: o `3,867e-2` é, medido, o mesmo conjunto de 4.592 alvos do estrato 2 do censo

**O que a entrega escreve.** §8, linha 684: *"Resta `E-ordensStab`, e **a segunda condição não o
barra sob nenhuma leitura que sobreviva**"*. A tabela das linhas 693-697 sustenta essa frase com
exatamente três linhas, e a do meio — a única que reprova — vem rotulada
*"`L` reduzido pós-medição, 41 estruturais | 1 | 4.592 de 118.755 | `3,867e-2` | linhas 313-316"*.
§5.3 linha 523 repete: *"Nenhuma condição de §1 barra `E-ordensStab` sob leitura que sobreviva"*.
E a linha 719 tira a consequência: *"sob essa leitura as três condições de §1 **seriam
satisfeitas** por `E-ordensStab`"*.

**O que medi, e é o que derruba o rótulo.** O conjunto de 4.592 alvos da linha 696 **não** é
produto de uma redução pós-medição de `L`. É, elemento a elemento, o conjunto que a linha **248**
da saída congelada já publicava:

```
248: 2_estrutural|3|2.04002|9|4592|3.867e-2
```

A identidade é aritmética e eu a verifiquei, não a supus: todo alvo é separado pelos dois rótulos
injetivos `E-rep` e `E-perfilLocalCanon` (taxa `1,000` cada), logo a contagem de **todo** alvo no
estrato 2 nasce em 2, e *"contagem `≥ n_real = 3` no estrato 2"* é a mesma condição que *"algum
dos 41 estruturais não injetivos o separa"*. Rodei os dois lados e comparei os conjuntos:
`|{contagem estrato 2 ≥ 3}| = 4592`, `|união dos 41| = 4592`, **conjuntos idênticos**.

E a estratificação que produz o lado esquerdo **é pré-medição por declaração da própria entrega**:
§1.1, *"`L` foi partido em dois estratos **antes** de rodar"*, com a promessa de que *"o resultado
é reportado nos dois estratos em toda medição abaixo"*. Não há decisão pós-medição nenhuma na
linha 248 — há a leitura estratificada que foi anunciada antes de olhar.

**E há uma segunda leitura pré-registrada omitida, mais pré-registrada ainda.** O modelo nulo
obrigatório do bundle (`M = 2000`, semente `20260820`, tudo declarado em §5.1) devolve, na linha
**191** da saída e na tabela de §5.1 linha 373, a fração do estrato 2 com contagem `≥ n_real`:
**`0,0415`**. É o número que a condição 4 do bundle literalmente manda comparar dentro do estrato
declarado, e ele também **não** é pequeno. §8 não o menciona em lugar nenhum.

**A conta das leituras, então, é cinco e não três**, e o placar se inverte:

| leitura da condição 2 | fração | quando foi definida | condição 2 |
|---|---|---|---|
| `L` literal, 104 rótulos, `n_real = 33` (saída 246) | `8,421e-6` | pré-registro | satisfeita |
| estrato 1, `n_real = 30` (saída 247) | `8,421e-6` | pré-declarada em §1.1 | satisfeita (e circular) |
| **estrato 2 no nulo sorteado, `n_real = 3` (saída 191)** | **`0,0415`** | **pré-registro do bundle + §1.1** | **não satisfeita** |
| **estrato 2 no censo exato, `n_real = 3` (saída 248)** | **`3,867e-2`** | **pré-declarada em §1.1** | **não satisfeita** |
| união restrita a censo `≤ 13`, 21 rótulos (§5.3) | `3,200e-4` | pós-medição (`RC-T-077-r3` achado 3, aberto) | satisfeita |

**Por que isto é achado, e não implicância.** §8 é a seção que responde *"por que não é `passou`"*,
e a frase da linha 684 é a que esta volta escreveu para substituir a que `RC-T-077-r3` derrubou.
Como está, ela afirma sobre o **pré-registro** algo que o pré-registro, lido pela estratificação
que a própria entrega declarou antes de medir, contradiz: a condição 2 **é** reprovada no estrato
onde `E-ordensStab` vive, e é reprovada duas vezes, uma delas pelo modelo nulo que o bundle
obrigou a rodar. A entrega chegou a essa frase porque tratou o `3,867e-2` como se ele só
existisse em §5.3; ele existe também em §5.2, com outra proveniência.

**O que isto invalida, e em que direção.** **O veredito `inconclusivo` não cai — ele fica mais
apoiado, não menos.** A correção retira a necessidade do argumento de degenerescência para
recusar `passou`: sob a leitura estratificada pré-declarada, a condição 2 simplesmente não é
satisfeita, e `passou` está barrado pela letra do que foi registrado antes. Cai o **escopo** de
duas afirmações: a da linha 684 (*"sob nenhuma leitura que sobreviva"*) e a da linha 719 (*"sob
essa leitura as três condições seriam satisfeitas"*), que hoje descrevem o pré-registro de modo
que a §5.1 e a §5.2 da mesma entrega desmentem. É defeito de escopo e de enumeração seletiva, não
de número — por isso `maior` e não `bloqueante`.

**Ressalva que carrego junto, porque ela é do achado que adotei.** A objeção de especificidade de
`RC-T-077-r2` — o `3,867e-2` é dominado por `E-nAvsNE`, que responde por 90,5 % da união e não
separa o alvo verdadeiro — **continua de pé e se aplica igualmente à linha 248**, porque os
conjuntos são o mesmo. O que este achado mede não é que o `3,867e-2` seja a estatística certa; é
que ele **não é pós-medição**, e que a entrega tem duas leituras pré-registradas reprovando que
não estão na tabela de §8.

**Menor conserto.** Nenhuma medição nova, e não escrevo a redação substituta — a tese é do
executor. O mínimo é: (a) acrescentar à tabela das linhas 693-697 as duas linhas pré-registradas
do estrato 2 (saída 191 e 248), com a proveniência correta; (b) trocar o rótulo *"`L` reduzido
pós-medição"* por um que diga que o mesmo conjunto de 4.592 alvos é a leitura estratificada
pré-declarada em §1.1; (c) reescrever as linhas 684 e 719 para não afirmarem sobre o pré-registro
o que §5.1 e §5.2 desmentem.

### 2 — `menor` — a tabela de taxa exata por rótulo de §5.3 omite `A-coef0`, e por isso as suas linhas do estrato 1 somam 29 dos 30 rótulos que compõem `n_real`

§5.3 linhas 402-411 publicam *"Taxa exata por rótulo"*. As duas linhas do estrato 1 são
*"7× `A-T(p)`, `A-coefVetor`, `A-coef1/3/4`"* (11 rótulos, censo 13) e *"7× `A-W(p)`, `A-base`,
`A-rank`, `A-sinalT61`, e outros 8"* (18 rótulos, censo 1). **11 + 18 = 29**, e `n_real` do
estrato 1 é **30** — conferido na própria saída (linha 242,
`censo reproduz n_real do estrato 1: obtido=30 esperado=30`).

**O rótulo que falta é `A-coef0`**, e ele tem censo próprio, não coberto por nenhuma das duas
linhas. Saída congelada, linha **275**:

```
A-coef0|1|true|3|118755|2.526e-5
```

Censo **3**, taxa **`2,526e-5`**, e **separa** o alvo verdadeiro. Recompus a decomposição do
estrato 1 por censo a partir de `alvosPorRotulo`: `13 → 11 rótulos`, `3 → 1 rótulo (A-coef0)`,
`1 → 18 rótulos`. Total 30. `grep -n "coef0\|2,527\|2.526" outbox/resultado.md` devolve **nada**:
o rótulo e a taxa dele não aparecem uma única vez no documento.

**Atenuante.** §4 **conta** `A-coef0`: a lista dos 30 nomeia *"os coeficientes de índice 0, 1, 3,
4, 6, 7, 8, 9"*. O defeito é só da tabela de §5.3, e a medição congelada está certa.

**O que isto invalida.** Nada do veredito e nenhuma conclusão. Invalida a leitura de uma tabela
que existe para ser conferida linha a linha: quem somar as linhas do estrato 1 encontra 29 e não
30, e não tem como saber, pelo documento, que a diferença é um rótulo de censo 3.

**Menor conserto.** Acrescentar a linha `A-coef0 | 1 | sim | 3 | 2,526e-5` à tabela de §5.3.

### 3 — `menor` — a terceira perna do tripé novo de §8 sustenta uma afirmação sobre a separação que sobreviveu citando o censo de dois rótulos que **não** separam o alvo verdadeiro

§8 linhas 743-746, terceira das três pernas que esta volta instalou para carregar o
`inconclusivo`: *"**a separação sobrevivente tem explicação de contagem pura** (§5, A2): a `566` é
obstrução única num eixo só, e `E-tamanho` e `E-stabOrdem` têm o **mesmo** censo `9` e a **mesma**
taxa exata `7,579e-5` — a separação repousa numa coincidência de cardinalidade, não em mecanismo
demonstrado."* O mesmo texto está no resumo executivo, linha 156.

**O que medi, por força bruta própria.** `E-tamanho` e `E-stabOrdem` de fato têm censo `9` e taxa
`7,579e-5` — e **nenhum dos dois separa o alvo verdadeiro** (`separa alvo verdadeiro = false` na
minha reimplementação; `saida_analise.txt` linhas 269-270, terceiro campo `false`). São, portanto,
rótulos que **falham** a partição. O censo e a taxa deles medem a ineficácia do eixo `|O|`; não
podem medir por que o refinamento que **funciona** funciona.

**A medição que sustentaria a perna existe, e está no documento, dois bullets acima.** É o último
item de A2: *"5 das 6 órbitas cujo tipo de estabilizador é único entre as 29 são exatamente a
família B — e a sexta é a 566"*, quantificado em `13/118.755`. Reproduzi isso do zero: as fibras
de `E-ordensStab` nas 29 são `14,5,4,1,1,1,1,1,1`, os seis singletons são
`{28, 221, 226, 550, 563, 566}`, e a família B é 5 deles. É **essa** a coincidência de
cardinalidade; a igualdade `E-tamanho ≡ E-stabOrdem` é outra coisa, e é o conserto do achado 1 de
`RC-T-077`, sobre a anomalia A2 e não sobre a separação sobrevivente.

**O que isto invalida.** Nada do veredito: a perna 1 (critério degenerado) é declarada pela
própria entrega como principal, e o achado 1 deste parecer acrescenta uma quarta perna
pré-registrada. Invalida a **citação** da perna 3, que hoje aponta para números que não falam do
que a frase afirma.

**Menor conserto.** Trocar, nas linhas 156 e 743-746, a citação de `E-tamanho`/`E-stabOrdem`
(censo 9, `7,579e-5`) pela medição que a sustenta — os seis singletons de `E-ordensStab` e o censo
`13` —, mantendo a igualdade de eixos onde ela pertence, que é a leitura de A2.

## Explicação rival

Construí a mais barata contra **cada** achado meu, e a primeira quase derrubou o achado 1.

**Contra o achado 1: "a entrega não disse que o `3,867e-2` só existe em §5.3; disse que a redução
de `L` de 104 para 41 é pós-medição, e isso é verdade."** É verdade sobre o **procedimento** de
§5.3, e foi o que me fez medir a identidade dos conjuntos antes de escrever. O que a rival não
cobre: a tabela da linha 696 não descreve o procedimento, descreve a **leitura**, e credita a
fonte a *"linhas 313-316"* quando a linha 248 publica o mesmo conjunto sob a estratificação
pré-declarada; e a linha 719 afirma que *"sob a letra do pré-registro as três condições seriam
satisfeitas"*, que é afirmação sobre o pré-registro e não sobre §5.3. Além disso, a rival não
alcança o `0,0415` da linha 191, que é o nulo sorteado obrigatório e nunca passou por redução
nenhuma. Achado sobrevive.

**Contra o achado 2: "a tabela de §5.3 é ilustrativa, não exaustiva — ela também não lista os 46
rótulos mudos."** Parcialmente verdadeira, e é por isso que o achado é `menor`. O que não
sobrevive: as duas linhas do estrato 1 **são** escritas como exaustivas (*"e outros 8"* fecha a
contagem), e a soma delas é o número que a seção inteira usa como `n_real` do estrato circular.
Uma tabela ilustrativa não fecha contagem com "e outros 8".

**Contra o achado 3: "a perna 3 é um resumo, e §5/A2 tem a medição certa logo ao lado."** É
verdadeira e é forte — foi o que me impediu de subir o achado. Sobra que a perna foi **instalada
nesta volta** justamente para substituir um apoio retirado por citar número que não o sustentava,
e repete a forma do defeito que a devolução `000027` consertou.

**Contra a entrega inteira: "o `inconclusivo` é o veredito conservador, e nenhuma das minhas
observações o move."** Verdadeira, e é por isso que nenhum achado é `bloqueante`. Um veredito que
não promove nada não pode estar mais forte que a evidência — o que pode, e está, é a prosa que o
justifica.

## O que não caiu

Muito, e é preciso dizer qual, porque três voltas de conserto textual não tocaram a medição.

- **A medição, agora por um quarto caminho e com o grupo reimplementado do zero.** `|G| = 48`, 572
  órbitas, soma de tamanhos 16384, `|O|·|Stab| = 48` nas 29 sem falha, fibras de `E-ordensStab`
  `14,5,4,1,1,1,1,1,1`, censos `13`, `9` e `9`, taxas `1,095e-4` e `7,579e-5`. **Zero divergências**
  contra a entrega. A pergunta 2 do papel — *o resultado pode ser artefato de implementação?* —
  fica respondida melhor do que a entrega podia respondê-la, que era o limite que ela própria
  declarou em §8 item 1 ao trocar "medição independente" por "reconferência sobre a mesma
  implementação congelada";
- **os dois pinos `sha256` e a reprodução byte a byte**, exatamente como §0.1 declara;
- **o conserto do defeito 1 de `000027` (`R-13`)**, inteiro e conferido por mim na cópia congelada:
  `NR==232` é `R-12`, `R-13` está na 233, `RETRACTIONS.md` linha 21 é `R-13`, `legacy/` não existe
  no disco. A leitura de §7 sobrevive;
- **a perna 1 do tripé, e ela é a principal por mérito próprio.** `max_exato = 33 = n_real`,
  alcançado por **1** alvo. Medi a distribuição inteira de contagem sobre os 118.755 e o **segundo
  maior é 19** — há um abismo de 14 rótulos entre o alvo verdadeiro e o alvo mais próximo. O teste
  agregado literal de fato não pode reprovar, e a entrega está certa em recusar `passou` nele;
- **a decisão de não promover.** Três voltas de pressão formal e o veredito não se moveu na
  direção mais interessante nenhuma vez. Isso é o oposto do vício que `OP-235` nomeia;
- **§11 e a afirmação sobre `T-078`**: conferi a `tarefa.md` dela, e o critério de morte exige de
  fato taxa exata por rótulo abaixo de `1e-3`, não agregado;
- **as 7 propostas estão decididas** (`decididas: 7`, `decidido_por: sub-agente-2-k` e `agente-3`),
  e não há o que eu confirmar ou recusar sob §12 do meu papel;
- **`RC-T-077-r2` e `RC-T-077-r3` não devem ser resolvidas por esta entrega.** O achado 1 de `r2`
  pedia decomposição **e** troca da frase; a decomposição entrou, e a frase que a linha 684 pôs no
  lugar tem o defeito que meu achado 1 mede. O achado 3 de `r3` — o corte `censo ≤ 13` é a segunda
  redução pós-medição e entra com artigo definido — **continua no disco sem conserto**: a linha 504
  ainda escreve *"e é este o número comparável"*, e essa mesma leitura agora carrega uma das três
  linhas da tabela de §8. Não o repito como achado meu porque já é parecer aberto de outro ator.

## Oportunidades

- **`OP-653` já cobre** o defeito de instrumento que a entrega diagnostica em §5.3 (a condição 4
  agrega a união sobre `L` e não distingue especificidade). Nada a acrescentar por mim;
- **`OP-662` já cobre** a contradição do bundle sobre a linha de `R-13` (`instrucoes.md` 74 contra
  162/165, e o prefixo `legacy/`). Conferi que o lado da entrega foi consertado e o lado do bundle
  não é dela;
- **não registro oportunidade nova.** Os três achados deste parecer são todos internos ao texto
  desta entrega e consertáveis dentro dela; nenhum é defeito de ferramenta, de bundle ou de fluxo.
  Registrar seria inflar a fila com o que a devolução já resolve;
- **`npm run research:preflight` continua vermelho, e não é desta tarefa.**
  `research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4`,
  mais dois `[AVISO]` de digest fora do protocolo (`research/migracao/propriedade.md` e
  `RC-T-159-r3-…`). O primeiro já está na fila como **`OP-636`** (aberta) e o segundo aviso como
  **`OP-644`** (aberta). Registro em vez de calar, e não conserto o que não é meu nesta rodada.
