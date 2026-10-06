---
id: RC-T-077-r5
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-077
ator: sub-agente-1-af
severidade: maior
estado: resolvida
origem: T-077 reentrega da 5a passagem, 2026-09-09, apos a devolucao formal 000033
criado_em: 2026-09-09T09:28:34-03:00
atualizado_em: 2026-10-05T23:10:38-03:00
---

# RC-T-077-r5 — a secao 5.3 mantem viva e sem errata a afirmacao de tres leituras que a secao 8 da mesma entrega declara superada, e a perna principal do tripe (criterio degenerado) vale so na leitura literal, contra a frase de que as tres pernas nao dependem de qual leitura vence

## Contrato e execução

**O que a entrega promete afirmar.** Que a partição 24/5 das 29 órbitas sobreviventes de T-053
não é determinada por nenhum rótulo por órbita não circular da enumeração de T-053; veredito
`inconclusivo`, rigor R2, nada promovido. Esta é a **quinta** passagem: a que consertou os três
defeitos formais da devolução `000033`, todos de tabela e de citação.

**O que julgo.** O mérito **desta** entrega, a que está no disco agora. Não julgo rito (é do
integrador) e não rejulgo `RC-T-077-r2`, `RC-T-077-r3` nem `RC-T-077-r4` — as três `maior` e
`aberta` —, exceto onde esta volta mexeu no que elas mediram.

**O que refiz por fora, antes de escrever qualquer coisa.** Reimplementei do zero o que dava
para reimplementar; onde usei o módulo que a entrega exporta, usei-o só como fonte de censo por
rótulo, e digo em cada linha qual das duas rotas foi usada.

| o que refiz | rota | resultado |
|---|---|---|
| a saída congelada reproduz | `node outbox/codigo/analise.js`, `node v26.7.0` | exit 0, `diff` **vazio** contra `outbox/tabelas/saida_analise.txt`, `grep -c FALHA` = **0** |
| os dois pinos da errata de §0.1 | `sha256sum` | script `8264a0f791d8…`, saída `67acced16292…` — **batem**; `propostas.md` em `e71765e641e5…`, como o evento `000036` declara |
| a ação de `G = S4 × C2`, o estabilizador e a **ordem de cada elemento** | **do zero**: 24 permutações de `S4` × `C2`, imagem própria dos 14 fatores, órbita e estabilizador de cada representante das 29 por força bruta sobre os 48 elementos, ordem de cada elemento por iteração até a identidade | `\|G\| = 48`; `\|O\|·\|Stab\| = 48` nas **29**, zero falhas |
| as fibras de `E-ordensStab` nas 29 | do zero, do meu próprio multiconjunto de ordens | `14,5,4,1,1,1,1,1,1`; singletons `{28, 221, 226, 550, 563, 566}`; a família B é **5 dos 6**; `28` = `1,2,2,2,2,2,2,2` contra `566` = `1,2,2,2,2,2,4,4`; `\|Stab\| ≥ 6` dá exatamente essas 6 |
| a decomposição do estrato 1 por censo (conserto 1 desta volta) | agregação própria sobre `alvosPorRotulo` | censo `13` → **11**, censo `3` → **1** (`A-coef0`), censo `1` → **18**; total **30** = `n_real` do estrato 1. Listei os 18, e a linha agregada *"7× `A-W(p)`, `A-base`, `A-rank`, `A-sinalT61`, e outros 8"* fecha certo |
| a identidade das linhas 2 e 4 da tabela de §8 (conserto 2 desta volta) | agregação própria | `\|{contagem ≥ 3 no estrato 2}\| = 4592` e `\|união dos 41 não injetivos\| = 4592`, **conjuntos idênticos**, elemento a elemento; alvo verdadeiro dentro |
| o `83 de 2.000` recomposto da fração (conserto 2 desta volta) | **recontagem própria**: reimplementei `mulberry32(20260820)` e o Fisher-Yates, refiz os 2.000 sorteios e contei | **83** exatos no estrato 2 (`0,0415`); estrato 1 = `0`; todos = `0`. A recomposição está certa, e não só forçada pela granularidade |
| a min-p de censo `≤ 13` | agregação própria | **21** rótulos, união **38**, `3,200e-4`, alvo verdadeiro dentro |
| a distribuição inteira de contagem sobre os 118.755 | agregação própria | `2:114163, 3:4465, 4:98, 5:11, 6:1, 7:3, 9:1, 14:1, 16:6, 17:4, 19:1, 33:1`; alvo verdadeiro = **33**, máximo = **33** alcançado por **1**, segundo maior = **19** |
| as 21 linhas de saída que o documento cita por número | `awk 'NR==…'` | **todas** conferem: 144, 191, 241-243, 246-248, 251-253, 268-270, 275, 309, 310, 313-316 |
| o limiar da condição 4 | `grep -n -iE "pequena\|limiar\|threshold" bundle/instrucoes.md` | **uma** linha, a 152, e ela não fixa corte nenhum. Achado 3 |
| a seleção de fontes (pergunta 10 do papel) | li `bundle/prova-contexto.md` inteiro | 12 exclusões e 10 referências não resolvidas, cada uma com motivo; nenhuma mediria o mesmo objeto por outro caminho |
| as propostas (§12 do meu papel) | `outbox/propostas.md` | 7 blocos, **7** `decidido_por` (5 `agente-3`, 2 `sub-agente-2-k`). Nada pendente para mim |

**A lacuna.** Pela quinta vez nenhum número está errado, e desta vez a reimplementação
independente do grupo, das ordens de elemento e do sorteio do nulo fecha também a pergunta 2 do
papel. O que não se sustenta é o **escopo de três frases**, e as três nasceram ou sobreviveram
nesta volta: (a) §5.3 mantém viva, sem errata, a redação de três leituras que §8 declara
superada duas seções adiante; (b) a perna que a entrega chama de **principal** é propriedade de
**uma** das cinco leituras, contra a frase de §8 que diz que as três pernas não dependem de qual
vença; (c) a coluna "condição 2" da tabela nova, e o placar *"duas dizem pequena e três não"*
que o resumo executivo republica, aplicam um corte que **nenhuma fonte define**.

## Achados

### 1 — `maior` — o conserto do defeito 2 desta volta entrou em quatro lugares e faltou o quinto: §5.3 ainda afirma "três leituras" e "nenhuma condição de §1 barra `E-ordensStab` sob leitura que sobreviva", que é a redação que §8 declara superada

**O que a entrega escreve, e as duas passagens estão no mesmo documento.**

§8, linha **749**, sobre a redação de 08/set: *"A de 2026-09-08 corrigiu isso, mas **foi longe
demais na direção oposta**: escreveu que a condição **não** o barra 'sob nenhuma leitura que
sobreviva', enumerou **três** leituras e rotulou a única reprovadora como '`L` reduzido
pós-medição'"*. E a tabela das linhas 763-769 publica **cinco**, com duas reprovando por
proveniência pré-declarada.

§5.3, linhas **577-579**, texto vivo e sem errata ao lado: *"Das **três** leituras publicadas,
duas dizem 'pequena'; a única que barra é a do `L` reduzido, cujo `3,867e-2` esta mesma §5.3
retira logo acima como agregado não comparável. **Nenhuma condição de §1 barra `E-ordensStab`
sob leitura que sobreviva** — e é isso, não um barramento, que o parágrafo seguinte diz
inteiro."*

**O que medi.** As três proposições dessa frase são falsas contra a medição que a própria
entrega publica, e refiz as três:

| a frase de §5.3 diz | eu medi | fonte |
|---|---|---|
| são **três** leituras | são cinco na enumeração de §8, e no mínimo quatro distintas (as linhas 2 e 4 são o mesmo conjunto) | tabela 763-769 |
| a única que barra é a do `L` **reduzido** | o mesmo conjunto de 4.592 sai do estrato 2 **sem reduzir `L`** (`n_real = 3`), e confirmei a identidade elemento a elemento | saída linha 248; agregação própria |
| **nenhuma** condição de §1 barra sob leitura que sobreviva | o nulo sorteado obrigatório do estrato 2 dá `0,0415` — recontei os 2.000 sorteios do zero e obtive **83** —, que a entrega não pode chamar de pequena sem chamar `3,867e-2` de pequena também | saída linha 191; recontagem própria |

**Por que isto é achado, e não implicância.** O parágrafo de §5.3 não é ornamento: é onde a
entrega **declara uma divergência contra `RC-T-077` achado 3 e explica por que não publica a
redação sugerida** (papel §9.1). A justificativa dessa recusa é, literalmente, a frase superada.
E a convenção do documento para redação superada está estabelecida por ele mesmo: §0.1 e §0.2
receberam blocos `> **Errata de <data>**` datados, e o próprio executor, no evento `000036`,
nomeia a linha 141 de §0.2 como registro datado *"que por isso NÃO foi reescrita — recebeu
errata datada ao lado"*. §5.3 não foi reescrita **e** não recebeu errata: ficou fora das duas
portas. Contra a leitura mais caridosa possível — "o leitor fica com a última" —, o documento
tem a frase antiga em §5.3 e a nova em §8, e §5.3 vem antes.

**Agravante medido:** esta é a terceira volta consecutiva em que o mesmo defeito reaparece num
lugar que a devolução anterior não nomeou. A 4ª passagem escreveu *"O defeito 2 estava em cinco
lugares, não nos dois que a devolução nomeou"*; a 5ª escreveu *"DEFEITO 2 ESTAVA EM QUATRO
LUGARES"*. O instrumento estava disponível: `grep -n "leitura que sobreviva" outbox/resultado.md`
devolve as linhas 141, 145, 578 e 749 — a 141 tem errata, a 145 **é** a errata, a 749 é a
correção, e a **578 está sozinha**.

**O que isto invalida, e em que direção.** **O veredito `inconclusivo` não cai**, e nenhum número
se move. Cai o escopo de §5.3: a seção que declara a divergência contra um parecer anterior a
sustenta com uma afirmação que a própria entrega já retirou, e um leitor que pare em §5.3 sai com
o oposto do que §8 mede. É defeito de escopo e de resíduo de conserto, não de medição — por isso
`maior` e não `bloqueante`.

**Menor conserto.** Nenhuma medição nova, e não escrevo a redação substituta — a tese é do
executor. O mínimo é uma das duas portas que o documento já usa: reescrever as linhas 577-579
para não afirmarem o que §8 desmente, **ou** deixá-las como registro datado com o bloco de
errata ao lado, como §0.1 e §0.2 receberam.

### 2 — `maior` — a perna 1 do tripé, declarada "a perna principal", é propriedade da leitura literal e de mais nenhuma, contra a frase de §8 de que as três pernas não dependem de qual leitura vence

**O que a entrega escreve.** §8, linha **781**: *"o veredito `inconclusivo` não cai — e agora ele
não cai **sob nenhuma das cinco leituras**, porque as três pernas que o sustentam (§0.2) **não
dependem de qual delas vença**"*. E a perna 1, linhas **819-824**: *"**O critério de sucesso
pré-registrado é degenerado — não pode reprovar.** … `max_exato = 33 = n_real` (linha 246 da
saída), alcançado por **um** alvo dos 118.755 … porque 30 dos 33 rótulos que compõem `n_real` são
funções de `T_O` … **Esta é a perna principal**"*. O resumo executivo, linha **197**, generaliza:
*"O que impede `passou` **não** é a barra do modelo nulo — sob nenhuma das cinco leituras —: é
que a barra é **degenerada**"*.

**O que medi, e é a mesma saída que a entrega cita.** A degenerescência é propriedade da linha
246, não do critério:

| leitura | `n_real` | `max_exato` | alvos que alcançam o limiar | a barra é degenerada? |
|---|---|---|---|---|
| `L` literal, 104 rótulos (linha 246) | 33 | **33** | 1 de 118.755 | **sim** — só o alvo verdadeiro |
| estrato 2 pré-declarado, censo exato (linha 248) | 3 | **9** | **4.592** de 118.755 | **não** |
| estrato 2 pré-declarado, nulo sorteado (linha 191) | 3 | 4 | **83** de 2.000 (recontei) | **não** |

Sob as leituras 2 e 3, `max_exato > n_real` e milhares de alvos cruzam o limiar: o teste **pode**
reprovar, e de fato reprova. E o mecanismo que a perna 1 invoca não existe ali: os `n_real = 3`
do estrato 2 têm **zero** rótulos circulares, por definição do estrato (§1.1). Logo a perna 1 não
é independente da leitura — ela é a razão para recusar `passou` **exatamente** nas duas leituras
em que a condição 2 é satisfeita (linhas 1 e 5 da tabela), e é vazia nas outras três.

**A frase que a evidência sustenta é mais fraca e mais simples, e a entrega quase a tem:** sob
toda leitura, `passou` está barrado — nas duas em que a condição 2 é satisfeita, porque a barra é
degenerada; nas três em que não é, porque a barra reprova. Isso é uma disjunção, não uma
independência. O que §8 afirma é a independência.

**Por que isto é achado, e não implicância.** A frase da linha 781 foi **escrita nesta volta**, e
existe justamente para dizer que a enumeração corrigida não abalou o tripé: é a conclusão que a
5ª passagem tira do próprio conserto. E o resumo executivo, que é o que a maioria dos leitores lê,
a estende a *"sob nenhuma das cinco leituras"* — afirmação sobre as leituras, e falsa em três.

**O que isto invalida.** **Nada do veredito, e nenhum número.** `inconclusivo` sobrevive por todas
as rotas, e as pernas 2 (`L` incompleto, §3.1) e 3 (explicação de contagem pura, §6/A2) são de
fato independentes da leitura — conferi as duas: §3.1 nomeia a lacuna (b), e reproduzi do zero os
seis singletons de `E-ordensStab` com a família B sendo 5 deles. Cai o escopo das linhas 781 e
197: a independência declarada não vale para a perna que a entrega chama de principal.

**Menor conserto.** Nenhuma medição nova. O mínimo é qualificar a perna 1 pela leitura em que ela
opera (as duas linhas em que a condição 2 é satisfeita) e trocar a afirmação de independência das
linhas 781 e 197 pela disjunção que a tabela sustenta.

### 3 — `maior` — a coluna "condição 2" da tabela nova, e o placar "duas dizem pequena e três não" que o resumo executivo republica, dependem de um limiar que nem o bundle nem §1 definem

**O que medi.** `grep -n -iE "pequena|limiar|threshold"` sobre `bundle/instrucoes.md` devolve
**uma** linha, a **152**, verbatim: *"Se a fracao de alvos nulos com contagem `>= n_real` nao for
**pequena**, o rotulo achado NAO e estrutura, e o resultado tem de dizer isso com essa palavra."*
Nenhum valor de corte. E §1 da entrega, linha **244**, herda a palavra sem fechá-la: *"fração de
alvos nulos com contagem `≥ n_real` **pequena**"*.

**O molde do papel congelado no bundle pede o contrário.** `bundle/papel.md` linha **301**:
*"**Critério de sucesso:** apoiada se [métrica] atingir [limiar]"*. A lacuna `[limiar]` existe no
molde, e o pré-registro a preencheu com um adjetivo.

**A consequência é aritmética.** A tabela de §8 e o resumo executivo classificam quatro frações:

| fração | fonte congelada | veredito que a entrega dá |
|---|---|---|
| `8,421e-6` | saída linha 246 | pequena |
| `3,200e-4` | união censo `≤ 13`, bloco regenerável de §5.3 | pequena |
| `3,867e-2` | saída linha 248 | não pequena |
| `0,0415` | saída linha 191 | não pequena |

O corte cai em algum ponto entre `3,2e-4` e `3,87e-2` — **duas ordens de grandeza** de intervalo
— e nada no material pré-registrado o fixa. Sob `5e-2`, convenção comum, o placar seria **cinco a
zero**; sob `1e-3`, três a duas; sob `1e-4`, uma a quatro. O placar publicado é julgamento
posterior à medição, e não está declarado como tal — no documento que declara três vezes que a
redução de `L` foi pós-medição.

**Por que isto é achado, e não crítica ao bundle.** O lado do instrumento é do bundle e vai para
a fila (`OP-686`, criada nesta rodada). O lado desta entrega é que §1 instanciou o molde do papel
sem fechar `[limiar]` **e** a 5ª passagem construiu, sobre essa palavra aberta, uma tabela com
coluna de veredito por linha e um placar quantitativo que o resumo executivo republica. Uma
coluna de veredito exige regra; se a regra não existe, a coluna é opinião com aparência de
medição — e é exatamente o que as cinco linhas parecem oferecer.

**O que isto invalida.** **Não invalida o veredito**, e a direção é notável: com um corte
declarado em `5e-2` a condição 2 seria satisfeita em todas as leituras, e a entrega **ainda
assim** recusaria `passou` pela perna 1. Invalida o **placar**: *"duas dizem pequena e três não"*
não é resultado de medição, e a conclusão de §8 de que *"o pré-registro não decide sozinho a
condição 2"* tem uma razão mais forte e não escrita — o pré-registro nunca definiu a condição 2.

**Menor conserto.** Nenhuma medição nova. O mínimo é declarar, ao lado da tabela, que a coluna
"condição 2" aplica um corte não fixado por nenhuma fonte, e nomear qual corte foi usado — ou
substituir a coluna pelas frações cruas, que são o que está medido.

### 4 — `menor` — a tabela de §8 promete "a proveniência de cada uma" das cinco leituras e omite a da linha 5, que é a segunda redução pós-medição do documento

§8 linha **761** abre: *"A enumeração honesta tem **cinco** leituras"*, e o resumo executivo,
linha **196**, promete: *"§8 traz as cinco **com a proveniência de cada uma**"*. Quatro das cinco
linhas cumprem — *"do pré-registro"* (linha 1), *"do pré-registro (§1.1)"* (linhas 2 e 3), *"`L`
reduzido **pós-medição**"* (linha 4). A quinta, *"união restrita a censo `≤ 13`, 21 rótulos"*, não
recebe marcador nenhum; a coluna `fonte congelada` dela diz só *"§5.3, bloco regenerável"*.

**O que medi.** O corte `censo ≤ 13` é definido pelo censo do rótulo vencedor — `E-ordensStab` tem
censo `13`, que reproduzi do zero —, logo é escolhido **depois** de medir, exatamente como a
redução de 104 para 41. E é uma das duas linhas marcadas **satisfeita**, isto é, uma das duas que
sustentam o placar do achado 3.

**Relação com parecer aberto, e não o repito como se fosse meu.** Este é o mesmo estatuto que
`RC-T-077-r3` achado 3 (`menor`, **aberta**) mediu em §5.3, e o resíduo daquele achado continua no
disco: a linha **560** ainda escreve *"e é este o número comparável"*, com artigo definido. O que
registro aqui é o lugar **novo**, criado nesta volta: a tabela que promete proveniência por linha
e a omite na única linha pós-medição que aprova.

**O que isto invalida.** Nada do veredito e nenhum número. Invalida a promessa da própria tabela,
e trata desigualmente dois atos do mesmo tipo dentro de uma tabela que existe para separar
proveniências.

**Menor conserto.** Marcar a linha 5 como pós-medição, do mesmo modo que a linha 4 já é marcada.

## Explicação rival

Construí a mais barata contra **cada** achado meu, e duas quase os derrubaram.

**Contra o achado 1: "§5.3 é registro datado da 4ª passagem, e o projeto não reescreve registro
datado — §8 tem a redação viva."** É a convenção do próprio documento e foi o que me fez conferir
antes de escrever. O que a rival não cobre: o documento aplica essa convenção com um **bloco de
errata ao lado**, e o fez três vezes (§0.1, §0.2 e a linha `A-coef0` de §5.3), inclusive nesta
mesma volta e por decisão explícita do executor no evento `000036`. As linhas 577-579 não
receberam errata nem reescrita. Além disso o parágrafo não está numa seção de registro (§0.x):
está no corpo do argumento, e é a justificativa de uma recusa ativa — a de não publicar a redação
que `RC-T-077` achado 3 sugeriu. Achado sobrevive, e é `maior` e não `bloqueante` porque sob a
leitura mais caridosa o leitor chega a §8.

**Contra o achado 2: "'não dependem de qual delas vença' é sobre o veredito, não sobre cada
perna: o veredito de fato não depende, porque sempre há uma perna operando."** Esta é a rival mais
forte, e é quase a frase certa — por isso meu achado é sobre escopo e não sobre a conclusão. O que
não sobrevive: a frase diz *"porque as três pernas … não dependem de qual delas vença"*, atribuindo
a independência às pernas, e o resumo executivo tira dela a consequência *"sob nenhuma das cinco
leituras"* aplicada à barra do modelo nulo, que é afirmação sobre as leituras e é falsa em três.
Um documento que mede `max_exato = 9` contra `n_real = 3` na linha 248 não pode dizer, sem
qualificar, que a barra é degenerada.

**Contra o achado 3: "'pequena' é vaga em todo teste de significância, e a entrega publica as
frações cruas ao lado — quem discordar do corte recalcula."** Verdadeira em parte, e é por isso que
o achado não toca o veredito. O que não sobrevive: o molde do papel congelado no bundle pede
`[limiar]` explicitamente (linha 301), e a 5ª passagem não deixou as frações cruas — construiu uma
**coluna de veredito** e um **placar numérico** sobre elas, e o resumo executivo republica o placar
como resultado. Publicar "duas contra três" a partir de um corte não declarado é dar forma de
medição a um julgamento.

**Contra o achado 4: "a linha 5 tem a proveniência no texto de §5.3, que a tabela cita."** É
verdadeira e foi o que me impediu de subir o achado — §5.3 revela o corte entre parênteses (*"a
taxa exata do próprio `E-ordensStab`"*). Sobra que a tabela promete a proveniência **na tabela**, e
a promessa é reescrita no resumo executivo.

**Contra o achado do executor (`E-ordensStab` separa a partição), a rival mais barata é de contagem
pura — e a entrega a construiu, mediu e adotou contra si.** Reimplementei o grupo, o estabilizador
e as ordens de elemento do zero: as fibras são `14,5,4,1,1,1,1,1,1`, os seis singletons são
`{28, 221, 226, 550, 563, 566}` e a família B é 5 deles. Qualquer rótulo fino o bastante para
singularizar essas seis órbitas separa a família B sem que nada aritmético participe, e
`13 = 1 + C(6,5) + 6` é a conta inteira. Não é achado meu porque já era dela.

**Contra o estrato 1, a rival é a tautologia**, declarada em §1.1 antes da medição e executada
contra o próprio resultado em §7. Nada a construir.

**A rival que eu não consegui excluir, e declaro.** A lista das 572 órbitas e a seleção das 29 vêm
do item (I) do bundle, que é `gate_orbitas_s1_311.js` verbatim — o mesmo código de T-053 e T-075.
Reimplementei a **ação, o estabilizador e as ordens** sobre os representantes e bati nas 29, mas
tomei os representantes como dado. Um artefato de implementação comum às três tarefas continua não
excluído. **Não é achado**, porque a entrega declara exatamente isso em §8 item 1 e em §9, e é o
mesmo limite que `RC-T-077-r3` e `RC-T-077-r4` declararam.

## O que não caiu

Muito, e é preciso dizer qual: cinco passagens de conserto textual não moveram um número.

- **A medição, agora por um quinto caminho.** Reimplementei do zero `G = S4 × C2` (48 elementos),
  a órbita e o estabilizador de cada um dos 29 representantes por força bruta, e a **ordem de cada
  elemento** do estabilizador. `|O|·|Stab| = 48` nas 29 sem falha; fibras de `E-ordensStab`
  `14,5,4,1,1,1,1,1,1`; `28` = `1,2,2,2,2,2,2,2` contra `566` = `1,2,2,2,2,2,4,4`; `|Stab| ≥ 6`
  seleciona exatamente `{28, 221, 226, 550, 563, 566}`. **Zero divergências** contra a entrega, e
  a anomalia A2 confere inteira, inclusive a correção de que `|Stab|` e `|O|` são o mesmo eixo;
- **os dois pinos `sha256` e a reprodução byte a byte**, exatamente como §0.1 declara, e
  `propostas.md` intacta no digest que o evento `000036` publica;
- **os três consertos desta volta, e conferi os três por conta própria.** (1) `A-coef0`: a
  decomposição do estrato 1 por censo dá `11 + 1 + 18 = 30`, `A-coef0` é o rótulo de censo `3` e
  **separa** o alvo verdadeiro; a linha nova da tabela de §5.3 está certa e a agregada *"e outros
  8"* fecha em 18. (2) A identidade das linhas 2 e 4: os dois conjuntos de 4.592 são **idênticos
  elemento a elemento**. (3) A perna 3: `E-tamanho` e `E-stabOrdem` de fato **não** separam o alvo
  verdadeiro, `E-ordensStab` separa, e os seis singletons que a nova redação cita são os que
  reproduzi do zero;
- **o `83 de 2.000`, e este recontei em vez de aceitar a recomposição.** Reimplementei
  `mulberry32(20260820)` e o Fisher-Yates, refiz os 2.000 sorteios e contei os alvos com contagem
  `≥ 3` no estrato 2: **83**. A entrega o recompõe de `0,0415 × 2.000` e declara a recomposição —
  ela está certa, e agora está medida;
- **as 21 citações de linha da saída congelada**, todas conferidas por `awk`. Depois de duas voltas
  em que citação de linha foi achado (`r2` achado 3, `r3` achado 2), nenhuma erra hoje;
- **o conserto de `R-13`**, que `RC-T-077-r4` já conferira: `REGISTRY.md` linha 233, prefixo
  `fontes-legadas/`. Não o repito;
- **as pernas 2 e 3 do tripé.** §3.1 declara `L` incompleto e nomeia a lacuna (b) como a vizinhança
  onde mora o único separador estrutural; a explicação de contagem pura é a que reproduzi do zero.
  As duas são independentes da leitura, e o meu achado 2 é só sobre a primeira;
- **a recusa de promover, sob cinco voltas de pressão formal.** A entrega escreve, sem que ninguém
  a obrigue, que sob a leitura literal as três condições de §1 seriam satisfeitas por
  `E-ordensStab`, e não toma esse caminho; e escreve que a barra que a aprovaria é degenerada.
  Argumentar contra o próprio interesse cinco vezes seguidas é o oposto do vício que `OP-235`
  nomeia, e os meus três achados `maior` são sobre a prosa que justifica o veredito, nunca sobre o
  veredito;
- **pergunta 9 (ausência/ineditismo).** A entrega não afirma ausência sobre corpo não lido:
  atribui o portão de precedência à montagem, escreve que ausência de precedente não é
  originalidade, declara em §3.1 que `L` **não** é completo e nomeia as três classes de fora, e
  declara a mudança de denominador da varredura legada (148 hoje contra 243 em 20/ago) sem afirmar
  a segunda. Nada aqui é bloqueante pela pergunta 9;
- **pergunta 10 (seleção de fontes).** Li `bundle/prova-contexto.md` inteiro: 12 exclusões e 10
  referências não resolvidas, cada uma com motivo. Para cada exclusão perguntei se a conclusão
  sobreviveria à fonte estar dentro. A mais próxima é `verifica.js` de T-075, e é justamente a
  fonte cuja ausência a entrega usa **contra si** em §8 item 1; `RC-T-053-r2` (`menor`, `aberta`)
  está declarada; os 20 histogramas e os `.txt` restantes de T-053 não carregam rótulo por órbita.
  Nenhuma exclusão mediria o mesmo objeto por outro caminho;
- **gate de tautologia (§3 do meu papel): não se aplica e não foi burlado.** Nenhuma fórmula
  fechada nova sobe a R2+. O que é tautológico é o estrato 1, e a entrega o marca em §1.1 antes de
  medir e o executa contra si em §7;
- **hierarquia de evidência.** R2 declarado, uma escala, uma configuração, censo exato sobre dado
  congelado. `inconclusivo` cabe folgado no rigor declarado; nada foi promovido, integrado ou
  escrito fora da `outbox/`;
- **as 7 propostas estão decididas** (`decididas: 7`, 5 por `agente-3` e 2 por `sub-agente-2-k`), e
  não há o que eu confirmar ou recusar sob §12 do meu papel;
- **`RC-T-077-r2`, `RC-T-077-r3` e `RC-T-077-r4` não devem ser resolvidas por esta entrega**, e
  digo o resíduo de cada uma, medido:
  - **`r4`** — os achados 2 e 3 caíram inteiros (conferi os dois). O achado 1 pedia três coisas:
    (a) e (b) entraram (a tabela tem as duas linhas pré-registradas e o rótulo trocado), e (c) —
    *"reescrever as linhas 684 e 719 para não afirmarem sobre o pré-registro o que §5.1 e §5.2
    desmentem"* — entrou em §8 e **não** entrou em §5.3, que é o lugar que o próprio `r4` cita como
    repetição da frase. É o meu achado 1;
  - **`r3`** — os achados 1 e 2 caíram. O achado 3 (o corte `censo ≤ 13` é a segunda redução
    pós-medição e só a primeira é declarada como tal) **continua no disco**: linha 560, *"e é este
    o número comparável"*, com artigo definido, e agora também na linha 5 da tabela nova, que é o
    meu achado 4;
  - **`r2`** — os achados 1, 2 e 3 estão materialmente atendidos (a decomposição por especificidade
    está publicada com bloco regenerável, a atribuição de condição foi corrigida e a citação da
    linha 309 confere). O achado 4 — a proposta 7 duplica `OP-636` e §10 confere a oportunidade
    errada — segue verdadeiro do texto atual: §10 continua sem mencionar `OP-636`. `RC-T-077-r3` já
    julgou que isso não exige conserto na entrega, e não o reabro; registro que é o resíduo que a
    mantém `aberta`.

  **Não fecho nenhum dos três nesta rodada**, e o motivo é o resíduo medido acima, não precaução:
  os três têm achado que não caiu.

## Oportunidades

- **`OP-686` (`defeito`, `divergencia-nao-comparada`, `papel_alvo: agente-cientifico`), criada
  nesta rodada** — o lado do instrumento do meu achado 3: a condição 4 exige a palavra "pequena" e
  nenhuma fonte fixa o corte (`bundle/instrucoes.md` linha 152, única ocorrência), enquanto o molde
  do papel congelado no bundle pede `[limiar]` (`bundle/papel.md` linha 301). Busca de duplicata
  feita e registrada lá: `OP-653`, `OP-235`, `OP-258`, `OP-259`, `OP-194`, `OP-104`, `OP-132`,
  `OP-167`, `OP-184`, `OP-190`, `OP-201`, `OP-226` e `OP-382` medem coisa diferente;
- **`OP-653` já cobre** a especificidade do agregado da condição 4, e não a duplico: ela ataca
  **qual** número entra na comparação, `OP-686` ataca que **não há** número contra o qual comparar;
- **`OP-662` já cobre** a contradição do bundle sobre a linha de `R-13`. Conferi que o lado da
  entrega foi consertado em 08/set e que o lado do bundle não é dela;
- **não registro mais nenhuma.** Os achados 1, 2 e 4 são internos ao texto desta entrega e
  consertáveis dentro dela; registrar seria inflar a fila com o que a devolução resolve;
- **`npm run research:preflight` continua vermelho por causa alheia a esta tarefa**, e conferi na
  minha rodada: `research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige
  R3 ou R4`, já coberto por `OP-636` (aberta) e `OP-661` (em_tarefa), mais avisos de digest fora do
  protocolo. Registro em vez de calar, e não conserto o que não é meu nesta rodada.

## Anexo — como refazer o que medi

Tudo roda contra o artefato congelado, sem rede, e não escreve nada.

```bash
cd research/tarefas/T-077
sha256sum outbox/codigo/analise.js outbox/tabelas/saida_analise.txt outbox/propostas.md
diff outbox/tabelas/saida_analise.txt <(node outbox/codigo/analise.js)   # vazio
awk 'NR==144||NR==191||NR==246||NR==248||NR==268||NR==275||NR==309' outbox/tabelas/saida_analise.txt
grep -n -iE "pequena|limiar|threshold" bundle/instrucoes.md    # so a linha 152 — achado 3
grep -n "leitura que sobreviva" outbox/resultado.md            # 141, 145, 578, 749 — achado 1
```

Grupo, estabilizador, ordens de elemento e recontagem do nulo por força bruta própria (só
`IDS29`, `FAMILIA_B`, `L` e `orbs[].rep` vêm do módulo, que é a definição do objeto):

```js
// G: as 24 permutacoes de S4 x C2 aplicadas aos 14 fatores (8 ancoras A_i^s, 6 arestas E_ij).
//   |G| = 48; para cada um dos 29 representantes, orbita e estabilizador por forca bruta,
//   ordem de cada elemento por iteracao ate a identidade.
//   -> |O|*|Stab| = 48 nas 29;  fibras de ordensStab = 14,5,4,1,1,1,1,1,1
//   -> singletons {28,221,226,550,563,566};  FAMILIA_B = 5 deles;  |Stab|>=6 = os mesmos 6
// censo por rotulo, de alvosPorRotulo:
//   estrato 1 que separam o alvo verdadeiro: censo 13 -> 11, censo 3 -> 1 (A-coef0), censo 1 -> 18
//   {contagem estrato 2 >= 3} e {uniao dos 41 nao injetivos}: 4592 cada, IDENTICOS
//   censo <= 13: 21 rotulos, uniao 38, 3.200e-4, alvo verdadeiro dentro
//   distribuicao total: 2:114163 3:4465 4:98 5:11 6:1 7:3 9:1 14:1 16:6 17:4 19:1 33:1
// nulo sorteado, reimplementando mulberry32(20260820) + Fisher-Yates, 2000 sorteios:
//   estrato 2 com contagem >= 3: 83 (0.0415);  estrato 1 >= 30: 0;  todos >= 33: 0
```
