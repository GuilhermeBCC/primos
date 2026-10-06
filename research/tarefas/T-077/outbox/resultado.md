---
id: T-077:outbox:resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-077
ator: agente-2
criado_em: 2026-08-20
atualizado_em: 2026-09-11
---

# T-077 — resultado

## 0. Volta de 2026-09-07 — o que mudou nesta reentrega, e o que não mudou

**Nenhum número mudou. O veredito não mudou. O que mudou foi redação que a medição não
sustentava, e ela mudou porque a devolução formal do evento `000010` o exigiu.**

Esta é a segunda passagem do executor (`agente-2`) por esta tarefa. A primeira entregou em
2026-08-20; `RC-T-077` (`agente-3`, severidade `maior`, **não bloqueante**) julgou o mérito,
reproduziu a entrega inteira de duas formas e achou quatro frases erradas ao lado de números
certos; o evento `000010` devolveu por defeito **formal**, nomeando os quatro consertos. A
tarefa foi depois `bloqueada` por separação (`OP-383`) e destravada para `contexto_pendente`,
o que obrigou a **remontar o bundle** — hoje `bundle:9fc56de2`, com a auditoria de deriva em
`bundle/prova-contexto.md` e nas instruções.

**Antes de tocar em texto, reconferi a medição (papel §9.1).** Três checagens, nesta ordem:

| o que conferi | como | resultado |
|---|---|---|
| a saída congelada ainda reproduz | `node outbox/codigo/analise.js`, `node v26.7.0`, exit 0 | `diff` contra `outbox/tabelas/saida_analise.txt` **vazio**; `grep -c FALHA` = **0** |
| o dado embutido no script bate com a fonte viva de T-053 | cruzamento por órbita de `TAB_A`/`TAB_B`/`TAB_C` contra `gate_orbitas_s1_311.csv`, `modelo_p_u2.csv`, `anomalia_36_sobreviventes.csv` | 29 + 29 + 36 linhas, **0 divergências** |
| o bundle remontado carrega o mesmo dado | blocos verbatim (A)–(H), (I), (L), (M) contra os CSV e o código vivos | **0 linhas ausentes** da fonte viva, nos onze blocos |

**Os quatro consertos aplicados**, cada um conferido contra `RC-T-077` congelado em
`bundle/arquivos/research/revisoes/` e contra a saída congelada, antes de editar:

1. **§6/A2 e §8 item 3** (achado 1, `maior`) — `|Stab| = 48/|O|` é o **mesmo** eixo de `|O|`
   reescrito, não um eixo independente; a novidade é só a refinação por multiconjunto de ordens
   de elemento;
2. **§4** (achado 2, `menor`) — **46**, não 68, é o número de rótulos que não separam alvo
   nenhum **dos 118.755**; o 68 é sobre os 2.000 nulos sorteados;
3. **§5.3 e §8** (achado 3, `menor`) — reduzir `L` de 104 para 41 foi decisão minha
   **pós-medição**, e sobre o `L` literal do pré-registro a condição 4 não dispara;
4. **§8 item 1** (achado 4, `menor`) — "reconferência sobre a mesma implementação congelada",
   não "medição independente".

**Duas coisas que esta volta acrescenta e que ninguém pediu, porque calar seria pior:**

- **uma divergência declarada contra o próprio parecer** (§5.3): o achado 3 afirma que a
  terceira condição de §1 já barra `passou` sozinha, e a medição diz que não — ela elimina os 30
  do estrato 1 e não elimina `E-ordensStab`, que é do estrato 2. Corrigi o defeito que a
  evidência sustenta e declarei a divergência, como manda o papel §9.1, em vez de publicar a
  redação sugerida;
- **um achado novo, e ele é sobre o instrumento** (§5.3, e proposta 6 em `propostas.md`): a
  condição 4 do bundle **não pode reprovar** nesta tarefa. `max_exato = 33 = n_real` e o único
  alvo dos 118.755 que alcança o limiar é o verdadeiro, porque 30 dos 33 rótulos que compõem
  `n_real` são funções de `T_O`, que define a família B. É a mesma anatomia de A1 e da classe
  que `OP-235` nomeia, agora no critério de **sucesso**.

### 0.1 Terceira passagem, 2026-09-07 — devolução formal `000021`

**Nenhum número foi remedido, nenhum artefato pinado foi tocado e o veredito não mudou.** O
evento `000021` (`sub-agente-3-k`) passou os itens 1–4 da ordem de verificação — os dois
`sha256` batem, `node outbox/codigo/analise.js` reproduz com `diff` vazio e 0 `FALHA`,
`ground_truth_ok = true`, as 7 propostas estão decididas — e parou no item 5 com **três
defeitos formais**, os mesmos que `RC-T-077-r2` deixara abertos ao integrador. Todos são de
texto e de citação. **Reconferi cada um por conta própria antes de editar (papel §9.1)**, e em
nenhum a sugestão contrariou a medição:

| defeito | o que a evidência mostra | onde consertei |
|---|---|---|
| 1 — atribuição de condição | `E-rep` e `E-perfilLocalCanon` **separam** o alvo verdadeiro (`saida_analise.txt` linhas 251-252, terceiro campo `true`) e compõem `n_real = 33` (linha 144); logo **passam** a primeira condição. Quem os barra é a **segunda**, taxa exata `1,000`. O texto contradizia a tabela impressa em §5.3 ao lado | §8 |
| 2 — citação de linha | o verbatim *"rotulos que nao separam alvo nenhum dos 118755: 46 de 104"* está na linha **309**; a 310 é *"alvos distintos separados por ao menos um rotulo: 118755 de 118755"*, outra afirmação. Conferido por `awk 'NR==309||NR==310'`. O número **46** está certo | §4 e §8 |
| 3 — especificidade do agregado | a união `4.592` (`3,867e-2`) responde *"algum rótulo estrutural separaria este alvo"*, não a sentença que o achado recebeu. `E-nAvsNE` sozinho é `4.157` — **90,5 %** da união — e **não** separa o alvo verdadeiro. Restrita a censo `≤ 13`: `38` (`3,200e-4`), `120,8` vezes mais rara | §5.3 (com tabela e fonte regenerável) e §8 |

**O que esta passagem acrescenta ao documento são dois valores derivados, não medidos de novo:**
`528` (`4,446e-3`, união sem `E-nAvsNE`) e `38` (`3,200e-4`, união restrita a censo `≤ 13`).
Ambos saem dos mesmos censos congelados, por agregação diferente do **mesmo**
`alvosPorRotulo` que `analise.js` já exporta; `4.592` e `4.157` já estavam publicados na saída
congelada (linhas 315 e 253). §5.3 publica o trecho executável que os regenera e a saída dele
verbatim, para que nenhum dos quatro fique sendo número sem fonte (papel §6).

**O que esta passagem não faz:** não rejulga o veredito `inconclusivo`, que `RC-T-077-r2`
declara não cair; não promove nada; não reabre a medição. A razão de fundo para não promover
o achado — `max_exato = 33 = n_real`, limiar inatingível por construção — é **independente**
desta fração e continua de pé. O defeito 3 é a mesma anatomia que `OP-653` registra sobre a
condição 4 do bundle.

**Errata de pino: o `sha256` de `outbox/codigo/analise.js` mudou nesta volta, e os dois ficam
publicados.** O portão `CODIGO_SEM_INTERFACE` de `tarefas.js` (`OP-482`), que **não existia** em
2026-08-20, recusa a entrega de `outbox/codigo/*.js` sem `module.exports` e sem `main` sob
`if (require.main === module)`. Cumpri-lo obriga a tocar o arquivo, então declaro em vez de
apagar:

| digest (LF, `sha256`) | quando | o que é |
|---|---|---|
| `06a1bc9df9fa8e3f119841e47b76aaee278c87aeea912249e9e32a306a6a19fd` | 2026-08-20 | versão medida por `RC-T-077` e citada em `OP-259` `medido_em` |
| `8264a0f791d861365a8e5b6f25d6274e3046a67ad3c20598991e7c393ba33b22` | 2026-09-07 | esta, com a interface exigida pelo portão |

A mudança de corpo é **uma**: `say` passou a acumular num vetor em vez de escrever direto, e o
flush do fim, sob `require.main === module`, junta com `"\n"` e acrescenta o `"\n"` final —
mesma sequência de bytes. O resto do acréscimo é o `module.exports`, avaliado depois de toda a
computação, que expõe a reconstrução do universo (`FACTORS`, `transformFactor`,
`orbitasDeMascaras`, `orbs`), o objeto (`IDS29`, `FAMILIA_B`, `L`), os `n_real` por estrato e os
censos — que é exatamente o que `OP-482` pede para a tarefa seguinte não recopiar declaração.
**Conferido depois da mudança:** `node outbox/codigo/analise.js` devolve arquivo com `sha256`
`67acced16292a54c70f5d22b85ae33c1c7e94ed55dc88c106589d2834664f9af`, **idêntico** ao de
`outbox/tabelas/saida_analise.txt` (`diff` vazio, 0 linhas `FALHA`, exit 0). O arquivo não tem
`CRLF`: digest bruto e digest normalizado em LF coincidem. **Nenhum número desta entrega depende
dessa troca**, e o digest de 20/ago não foi reescrito em lugar nenhum — está acima, com a data.

**O veredito segue `inconclusivo`** — e passa a repousar declaradamente numa decisão minha,
pós-medição (a redução de `L`), e não na letra da regra pré-registrada. Não promovo claim e não
julgo o próprio mérito: a leitura é do `revisor-critico`.

> **Errata de 2026-09-08 (devolução formal `000027`, defeito 2):** a frase acima — "repousa
> numa decisão minha, pós-medição (a redução de `L`)" — **foi superada**, e fica onde está
> apenas como registro datado do que a terceira passagem escreveu. O apoio que ela nomeia é
> justamente o `3,867e-2` que o parágrafo anterior desta mesma seção retira como estatística
> não comparável ao achado. O `inconclusivo` **não** muda; o que muda é a perna que o sustenta,
> agora nomeada em §0.2 e medida em §8: o critério de sucesso pré-registrado é **degenerado**
> (`max_exato = 33 = n_real`, alcançado por um único alvo dos 118.755). Nenhum número foi
> tocado.

### 0.2 Quarta passagem, 2026-09-08 — devolução formal `000027`

**Nenhum número foi remedido, nenhum artefato pinado foi tocado, o veredito `inconclusivo` não
mudou e nenhum parecer foi reclassificado.** O evento `000027` (`sub-agente-1-aa`) passou os
itens 1-4 e 6 da ordem de verificação — os dois `sha256` batem, `node outbox/codigo/analise.js`
reproduz com `diff` vazio e 0 `FALHA`, `ground_truth_ok = true`, o bloco executável de §5.3
reproduz as quatro linhas verbatim, as 7 propostas estão decididas, nenhum parecer bloqueante
aberto — e parou no item 5 com **dois defeitos formais**, ambos de texto e de citação,
computáveis do que já está publicado. **Reconferi cada um por conta própria antes de editar
(papel §9.1)**, e em nenhum a sugestão contrariou a medição:

| defeito | o que eu medi | onde consertei |
|---|---|---|
| 1 — coordenada de `R-13` | na cópia congelada `bundle/arquivos/fontes-legadas/brain/REGISTRY.md` (`sha256` `c11f467a…`, que confere com `prova-contexto.md` linha 20), `awk 'NR==232'` devolve a linha de **`R-12`** e `grep -n "R-13"` devolve **233**. O prefixo `legacy/` não existe no disco (`ls -d legacy` → `No such file or directory`); a raiz é `fontes-legadas/`, como `bundle/instrucoes.md` 594/596 já mapeia. `RETRACTIONS.md` linha 21 **é** `R-13` (conferido, `sha256` `662e222b…`) e a leitura de §7 sobrevive inteira | §7 |
| 2 — conclusão além da evidência | das **três** leituras da condição 2 que esta entrega publica, **duas dizem "pequena"**: `8,421e-6` sob o `L` literal (saída linha 246) e `3,200e-4` sob a união restrita a censo `≤ 13` (§5.3). A única que não diz é o `3,867e-2`, e é exatamente a que §5.3 e §8 já retiram como agregado não comparável ao achado. Logo a condição 2 **não** barra `E-ordensStab` sob leitura que sobreviva, e o `inconclusivo` não podia repousar na redução de `L`, que produz o número retirado | §5.3, §8, resumo executivo e errata de §0.1 |

> **Errata de 2026-09-09 (devolução formal `000033`, defeito 2):** a linha 2 da tabela acima —
> "das **três** leituras da condição 2 que esta entrega publica" e "a condição 2 **não** barra
> `E-ordensStab` sob leitura que sobreviva" — **foi superada**, e fica onde está apenas como
> registro datado do que a quarta passagem escreveu. As leituras são **cinco**, não três, e
> **duas das que reprovam são pré-registradas** (censo exato e nulo sorteado do estrato 2, pela
> estratificação que §1.1 declara antes de medir). O conjunto de 4.592 alvos que a quarta
> passagem rotulou "`L` reduzido pós-medição" é, elemento a elemento, o mesmo do estrato 2
> pré-registrado — medido por mim, `idênticos = true`. §8 traz a enumeração corrigida com a
> proveniência de cada leitura. **Nenhum número mudou** e o `inconclusivo` **não** cai.

**O defeito 2 estava em cinco lugares, não nos dois que a devolução nomeou.** A devolução mediu
as linhas 598 e 620 de §8; ao conferir a medição encontrei a mesma afirmação propagada no resumo
executivo ("não cruza a barra pré-registrada do modelo nulo"), em §5.3 duas vezes ("quem barra
`E-ordensStab` é a segunda condição" e "passa a repousar numa decisão pós-medição minha") e no
fecho de §0.1. Consertei os cinco: deixar três de pé manteria o documento contradizendo a si
mesmo dentro da mesma seção. O fecho de §0.1 é registro datado da terceira passagem e por isso
**não** foi reescrito — recebeu errata datada ao lado, como manda o papel §9.1.

**A troca de apoio, dita inteira.** O `inconclusivo` passa a repousar em três pernas que esta
entrega mede e que **não** dependem do `3,867e-2`: (1) o critério de sucesso pré-registrado é
**degenerado** — `max_exato = 33 = n_real`, alcançado por um único alvo dos 118.755, logo nenhum
sorteio pode reprovar; (2) `L` é declaradamente **incompleto** (§3.1), e a lacuna (b) é
exatamente a vizinhança do único rótulo estrutural que separa; (3) a separação sobrevivente tem
**explicação de contagem pura** (§5, A2) — das **6** órbitas cujo tipo de estabilizador é único
entre as 29, **5 são exatamente a família B** e a sexta é a `566`, e é isso que o censo `13` do
próprio `E-ordensStab` quantifica (saída linha 268, conferida por mim). Detalhe em §8.

> **Errata de 2026-09-09 (devolução formal `000039`, defeito 2):** a perna **(1)** acima está
> enunciada sem o escopo que a evidência lhe dá, e fica onde está apenas como registro datado do
> que a quarta passagem escreveu. Ela é verdadeira **sob a leitura literal de `L`** (`n_real = 33`,
> `max_exato = 33`, 1 alvo, saída linha 246) e falsa sob as três leituras do estrato 2
> pré-registrado (`n_real = 3`, `max_exato = 9`, 4.592 alvos, linha 248; 83 de 2.000 no nulo
> sorteado, linha 191), onde a barra **não** é degenerada e **reprova**. As pernas (2) e (3) não
> têm essa dependência. O tripé continua sustentando o `inconclusivo` nas cinco leituras, mas por
> **disjunção** e não por independência — §8 traz a correção medida. **Nenhum número mudou** e o
> `inconclusivo` **não** cai.

> **Errata de 2026-09-10 (devolução formal `000045`, defeito 2):** as duas erratas acima são
> registro datado da quinta e da sexta passagens e ficam como estão, mas contam linhas de tabela
> como leituras distintas: "as leituras são **cinco**", "as três leituras do estrato 2
> pré-registrado" e "nas cinco leituras". As cinco linhas de §8 dão **três** partições distintas
> dos 118.755 alvos — **1** alvo (`L` literal, saída linha 246), **4.592** (estrato 2, linha 248) e
> **38** (união restrita a censo `≤ 13`, §5.3). O `0,0415` (linha 191) é a estimativa por sorteio
> da **mesma** partição de 4.592, e a linha "`L` reduzido pós-medição" chega ao **mesmo** conjunto
> de 4.592 por um caminho que **não** é pré-registrado. Das três partições, **duas** são
> pré-registradas (`L` literal e estrato 2) e discordam entre si. §8 traz a contagem corrigida.
> **Nenhum número mudou** e o `inconclusivo` **não** cai.

> **Errata de 2026-09-10 (devolução formal `000051`, defeito 4):** as três erratas acima são
> registro datado e ficam como estão, mas afirmam sem a condição do corte que, sob o estrato 2
> pré-registrado (P2), a condição 2 reprova: "duas das que reprovam são pré-registradas", "onde a
> barra **não** é degenerada e **reprova**" e "discordam entre si". Isso vale **sob o corte que a
> coluna de §8 usa** (entre `3,200e-4` e `3,867e-2`), que nenhuma fonte fixa (`OP-686`); sob corte
> acima de `0,0415`, P2 sai "pequena" e as duas pré-registradas concordam. §8 traz a condição.
> **Nenhum número mudou.**

**O que esta passagem não faz:** não rejulga o mérito, não reclassifica parecer nenhum
(`RC-T-077-r2` e `RC-T-077-r3` seguem `maior` e abertas, e não as toquei), não reabre a medição,
não promove nada e não registra oportunidade nova — o lado do bundle do defeito 1 já é `OP-662`
e o instrumento do defeito 2 já é `OP-653`. Nenhum valor de `outbox/codigo/analise.js` nem de
`outbox/tabelas/saida_analise.txt` foi alterado, e os dois `sha256` publicados em §0.1 seguem
válidos.

---

**Estado de execução:** `inconclusivo`.
**Rigor alcançado:** R2 (censo exato sobre dado congelado, com ground truth reproduzido e
controle de multiplicidade exaustivo; nenhuma quantidade nova de `p` foi calculada).

O critério de morte pré-registrado **não disparou**: 33 rótulos de `L` particionam exatamente
`{28, 221, 226, 550, 563}` contra as outras 24. Mas `passou` seria leitura errada, e a razão é
o próprio controle que o bundle exigiu: dos 33, **30 são circulares por construção** e **2 dos
3 restantes separam os 118.755 alvos possíveis**, isto é, separam qualquer coisa. Sobra **um**
rótulo estrutural não vazio, `E-ordensStab`. **Corrigido em 2026-09-08 (devolução formal
`000027`, defeito 2):** a redação anterior fechava aqui com "e ele não cruza a barra
pré-registrada do modelo nulo", e a entrega não sustenta isso. **Corrigido em 2026-09-09
(devoluções formais `000033` e `000039`) e de novo em 2026-09-10 (devolução formal `000045`,
defeito 2)**, porque as redações anteriores contavam como leituras distintas linhas de tabela que
medem a mesma partição. A tabela de §8 tem cinco linhas e elas dão **três partições distintas**
dos 118.755 alvos: **1** alvo sob o `L` literal (`8,421e-6`, saída linha 246), **38** sob a união
restrita a censo `≤ 13` (`3,200e-4`, §5.3) e **4.592** sob o estrato 2 de §1.1 (`3,867e-2`, linha
248). As outras duas linhas não são partições a mais: o `0,0415` do nulo sorteado obrigatório
(linha 191) é a estimativa por sorteio da **mesma** partição de 4.592, e o "`L` reduzido
pós-medição" chega ao **mesmo** conjunto de 4.592, elemento a elemento. Pelo corte que a coluna
de §8 usa — e que nenhuma fonte desta entrega fixa (`OP-686`) —, as partições de 1 e de 38 alvos
dizem "pequena" e a de 4.592 não. **Duas das três são pré-registradas** — o `L` literal (§1) e a
estratificação (§1.1) — e **caem em lados opostos**; a de 38 alvos, que também diz "pequena", é
redução pós-medição. O pré-registro, portanto, não decide sozinho a condição 2, e §8 traz as três
com a proveniência de cada uma. **O que impede `passou` é condicional à partição, e não a mesma
coisa nas três.** Sob o `L` **literal** do pré-registro a barra do modelo nulo não é o que
impede, porque ela é **degenerada**: `max_exato = 33 = n_real` (saída linha 246,
`todos|33|2.04146|33|1|8.421e-6`), o único alvo dos 118.755 que a alcança é o próprio alvo
verdadeiro, logo nenhum sorteio pode reprovar e aprovar nela não é evidência. Sob o **estrato 2
pré-registrado** a barra **não** é degenerada: `max_exato = 9 > n_real = 3` com **4.592** dos
118.755 alcançando o limiar (linha 248, `2_estrutural|3|2.04002|9|4592|3.867e-2`), o que o nulo
sorteado obrigatório estima em **83** de 2.000 (linha 191, fração `0,0415`). **Sob o corte que a
coluna de §8 usa** — um valor entre `3,200e-4` e `3,867e-2`, que nenhuma fonte fixa (`OP-686`) —
é exatamente ela que impede: ali a condição 2 é **reprovada**, não satisfeita. **Sob um corte
acima de `0,0415`** (o `0,05` que §8 oferece, por exemplo) a mesma partição sai "pequena", a
condição 2 é satisfeita também nela, e o que resta contra `passou` sob P2 são as pernas 2 e 3 de
§8 e a própria falta do corte — se isso basta é mérito, aberto em `RC-T-077-r7` (achado 1), e não o
julgo. Condição do corte acrescentada em 2026-09-10 (devolução formal `000051`, defeito 4). A partição
de 38 alvos (união restrita a censo `≤ 13`, `3,200e-4`, §5.3) satisfaz a condição 2 sem ser
degenerada (`n_real = 1`), mas é uma **redução pós-medição** de `L` — o limiar `13` é o censo do
próprio rótulo achado —, e adotá-la depois de ver o resultado é o vício que §5.3 e `OP-235`
nomeiam. Sob o corte da coluna, o `inconclusivo` sobrevive às três, portanto, por uma
**disjunção** e não por uma propriedade comum a todas (§5.3 e §8); sob corte acima de `0,0415`, o
termo de P2 dessa disjunção passa a ser o dito acima. Nenhum número mudou.

Isto não é claim, não é promoção, e a leitura de mérito é do `revisor-critico`.

Fonte de todo número deste documento: `outbox/codigo/analise.js`, saída integral em
`outbox/tabelas/saida_analise.txt`. Rodado com `node v26.7.0`, comando
`node outbox/codigo/analise.js`, exit 0, **0 linhas `FALHA`** (`grep -c FALHA` sobre a saída
devolve 0). Todo dado de entrada está embutido no script **verbatim** de `bundle/instrucoes.md`;
o script não abre arquivo nenhum e não usa rede.

### 0.3 Quinta passagem, 2026-09-09 — devolução formal `000033`

**Nenhum número foi remedido, nenhum artefato pinado foi tocado, o veredito `inconclusivo` não
mudou e nenhum parecer foi reclassificado** (`RC-T-077-r2`, `RC-T-077-r3` e `RC-T-077-r4` seguem
`maior` e abertas, e não as toquei). O evento `000033` (`sub-agente-1-ae`) passou os itens 1-4 e
6 da ordem de verificação e parou no item 5 com **três defeitos formais**, todos de tabela e de
citação, computáveis do que já estava publicado. **Reconferi cada um por conta própria antes de
editar (papel §9.1)**, por `node -e` sobre `alvosPorRotulo` do módulo que esta entrega exporta e
contra a saída congelada; **em nenhum dos três a minha medição contrariou a devolução**, e por
isso não há divergência a declarar nesta volta.

| defeito | o que eu medi | onde consertei |
|---|---|---|
| 1 — a tabela de §5.3, escrita como exaustiva, somava **29** dos **30** rótulos do estrato 1 | as duas linhas agregadas fecham contagem em `11 + 18 = 29`, e `n_real` do estrato 1 é **30** (saída linha 242). Recompus a decomposição por censo: censo `13` → 11, censo `3` → **1** (`A-coef0`), censo `1` → 18, total **30**. `A-coef0` **separa** o alvo verdadeiro, e a saída já publicava a linha na 275 (`A-coef0\|1\|true\|3\|118755\|2.526e-5`); o documento não a transcrevia em lugar nenhum | §5.3 (linha acrescentada + errata) |
| 2 — §8 enumerava **três** leituras da condição 2 e a entrega publica **cinco**, uma delas com proveniência contrária ao rótulo que a tabela lhe dava | os 4.592 alvos com contagem `≥ n_real` restrita ao estrato 2 e a união dos 41 estruturais não vazios são o **mesmo conjunto**, elemento a elemento (`idênticos = true`) — logo o rótulo "`L` reduzido pós-medição" escondia que a estratificação **pré-registrada** de §1.1 chega ao mesmo número. E a tabela omitia `0,0415`, a fração do estrato 2 no nulo sorteado obrigatório, que §5.1 desta entrega já publica (saída linha 191) | §8 (tabela de 3 → 5 linhas, frase de abertura e consequência), resumo executivo, errata em §0.2 |
| 3 — a perna 3 do tripé citava o censo de dois rótulos que **não** separam o alvo verdadeiro | `E-tamanho` e `E-stabOrdem`: censo `9`, `separa_alvo_verdadeiro = false` para ambos; `E-ordensStab`: censo `13`, `true` (saída linhas 268-270). O separador que sobrevive é `E-ordensStab`, e a medição que sustenta a perna já estava no documento: **5 das 6 órbitas cujo tipo de estabilizador é único entre as 29 são a família B**, a sexta é a `566` | §8 perna 3 e o resumo da troca de apoio em §0.2 |

**O que esta passagem não faz:** não rejulga o mérito, não reclassifica parecer nenhum, não
reabre a medição, não promove nada e não registra oportunidade nova — os três defeitos viviam na
outbox e foram consertados nela; o lado do instrumento do defeito 2 já é `OP-653` e o lado do
bundle do conserto de `R-13` já é `OP-662`. Nenhum valor de `outbox/codigo/analise.js` nem de
`outbox/tabelas/saida_analise.txt` foi alterado, e os dois `sha256` publicados em §0.1 seguem
válidos e reconferidos nesta rodada.

### 0.4 Sexta passagem, 2026-09-09 — devolução formal `000039`

**Nenhum número foi remedido, nenhum artefato pinado foi tocado, o veredito `inconclusivo` não
mudou e nenhum parecer foi reclassificado** (`RC-T-077-r2`, `-r3`, `-r4` e `-r5` seguem `maior` e
abertas, e não as toquei). O evento `000039` (`sub-agente-1-ag`) passou os itens 1-4 e 6 da ordem
de verificação e parou no item 5 com **dois defeitos formais**, ambos de texto e computáveis do
que já estava publicado. **Reconferi os dois por conta própria antes de editar (papel §9.1)**,
contra a saída congelada e reexecutando o script; **em nenhum dos dois a minha medição contrariou
a devolução**, e por isso não há divergência a declarar nesta volta.

| defeito | o que eu medi | onde consertei |
|---|---|---|
| 1 — §5.3 apresentava como corrente a enumeração de **três** leituras que §8 declara superada, sem errata ao lado | na cópia revisada (`outbox/resultado.md@sha256 fe11968c64e2348192923b23c511869a8d2252ca755fe9c1bbb32e9aed7c82ed`, a mesma que a devolução declara ter lido), `grep -n "leitura que sobreviva" outbox/resultado.md` devolvia **141** (registro datado, com errata em 143-151), **145** (a errata), **578** (**sozinha**, sem errata) e **749** (a correção de §8). A 749-750 daquela cópia declara essa exata redação "longe demais na direção oposta" e a 761 publica "A enumeração honesta tem **cinco** leituras". As coordenadas desta cópia mudaram com o conserto; as âncoras textuais, não | §5.3 (errata datada ao lado do registro, sem reescrever o registro) |
| 2 — duas frases quantificavam sobre **as cinco** leituras uma propriedade que a saída congelada mostra em **uma** | por `awk` sobre `saida_analise.txt`: linha 246 `todos|33|2.04146|33|1|8.421e-6` é degenerada (`max_exato = n_real = 33`, 1 alvo); mas a linha 248 `2_estrutural|3|2.04002|9|4592|3.867e-2` tem `max_exato = 9 > n_real = 3` com **4.592** dos 118.755, e a linha 191 dá `0,0415` no nulo sorteado — sob o estrato 2 a barra **não** é degenerada e o sorteio **pode** reprovar. E o mecanismo da perna 1 (30 dos 33 rótulos são funções de `T_O`) não existe ali: linha 377, `n_real_estrato1=30 n_real_estrato2=3`, `30 + 3 = 33`, logo o estrato 2 tem **zero** | resumo executivo, §8 (frase de consequência e perna 1 do tripé), errata em §0.2 |

**O defeito 2 estava em quatro lugares, não nos dois que a devolução nomeou.** A devolução mediu
o resumo executivo (linhas 196-199 da cópia revisada) e a frase de consequência de §8 (779-781
da mesma cópia); ao conferir a medição
encontrei a mesma dependência não declarada na **perna 1 do tripé em §8**, que é onde ela é
enunciada e onde o leitor a encontra primeiro, e no **registro do tripé em §0.2**. Consertei os
quatro: as duas frases nomeadas por reescrita, a perna 1 por escopo acrescentado no lugar do
enunciado, e §0.2 por errata datada ao lado — §0.2 é registro datado da quarta passagem e por
isso **não** foi reescrita, como manda o papel §9.1. A devolução `000039` observa que esta é a
quarta devolução da mesma família em cinco passagens e pede que a volta varra **todas** as
ocorrências em vez das coordenadas nomeadas; foi o que fiz, e publico o comando da varredura para
que a próxima possa repeti-la: `grep -n -iE "cinco leituras|tr[êe]s leituras|nenhuma (das )?(cinco )?leitura|degenerad" outbox/resultado.md`.

**A forma da correção, dita sem suavizar.** O veredito `inconclusivo` **não** cai e continua
valendo sob as cinco leituras — mas por **disjunção**, não por independência: sob o `L` literal a
barra é degenerada e aprovar nela não é evidência; sob as três do estrato 2 pré-registrado a
condição 2 **reprova**; sob a união restrita a censo `≤ 13` a leitura é redução pós-medição. A
afirmação que caiu é a de que as três pernas "não dependem de qual leitura vença" — a perna 1
depende, e é a declarada principal. **Isso não move o veredito; move a razão publicada dele**, e
a razão publicada é o que a revisão de mérito julga.

> **Errata de 2026-09-10 (devolução formal `000045`, defeito 2):** o parágrafo acima é registro
> datado da sexta passagem e fica como está, mas "as cinco leituras" e "as três do estrato 2
> pré-registrado" contam linhas de tabela como leituras distintas e rotulam como pré-registrada
> uma linha que a própria tabela de §8 chama "`L` reduzido pós-medição". São **três** partições
> distintas; a de 4.592 alvos é **uma** só — pré-registrada pela estratificação de §1.1, medida
> pelo censo, estimada pelo sorteio e reencontrada pela redução pós-medição. A disjunção sobrevive
> com três termos em vez de cinco. §0.5 traz a medição. **Nenhum número mudou** e o
> `inconclusivo` **não** cai.

> **Errata de 2026-09-10 (devolução formal `000051`, defeito 4):** "sob as três do estrato 2
> pré-registrado a condição 2 **reprova**", no parágrafo acima da errata anterior, vale **sob o
> corte que a coluna de §8 usa** e não sob qualquer corte: sob um acima de `0,0415`, P2 sai
> "pequena". O registro datado fica como está; §8 traz a condição. **Nenhum número mudou.**

**O que esta passagem não faz:** não rejulga o mérito, não reclassifica parecer nenhum, não
reabre a medição, não promove nada e não registra oportunidade nova — os dois defeitos viviam na
outbox e foram consertados nela, e a própria devolução `000039` registra que não há lacuna de
instrumento a abrir (o defeito 1 é alcançável por um `grep` de uma linha) e que o lado do
instrumento da ambiguidade da condição 2 já é `OP-653` e `OP-686`. Nenhum valor de
`outbox/codigo/analise.js` nem de `outbox/tabelas/saida_analise.txt` foi alterado; reexecutei
`node outbox/codigo/analise.js` nesta volta (exit 0, `node v26.7.0`), o `diff` contra a saída
congelada é **vazio**, `grep -c FALHA` devolve **0**, e os dois `sha256` publicados em §0.1 seguem
válidos e reconferidos.

### 0.5 Sétima passagem, 2026-09-10 — devolução formal `000045`

**Nenhum número foi remedido, nenhum artefato pinado foi tocado, o veredito `inconclusivo` não
mudou e nenhum parecer foi reclassificado** (`RC-T-077-r2` a `-r6` seguem `maior` e abertas, e
não as toquei). O evento `000045` (`sub-agente-1-ai`) passou os itens 1-4 e 6 da ordem de
verificação e parou no item 5 com **dois defeitos formais**, os mesmos que `RC-T-077-r6` mede nos
achados 1 e 2. Declaro a cópia que consertei: a que a devolução leu,
`outbox/resultado.md@sha256 787e62242404212bc3fcc3279895011e73450e5c6122dc16fce9f5a8c3054b9f`
(LF, zero CR); as coordenadas abaixo são dessa cópia, e mudaram com o conserto. **Reconferi os
dois por conta própria antes de editar (papel §9.1)**, e em nenhum a minha medição contrariou a
devolução.

| defeito | o que eu medi | onde consertei |
|---|---|---|
| 1 — o título de A3 (linha 744) negava o bloco 4 da saída | nas duas tabelas do bloco 5 (linhas 336-364 e 368-374, 36 órbitas), testei por coluna se os valores das 5 da família B são disjuntos dos das outras 31: `rep`, `ordensStab` e `perfilLocalCanon` → `true`; `stabOrdem`, `tam` e `grau` → `false`. O bloco 4 (linhas 327-330) diz o mesmo, e o corpo de A3 também | título de A3, reescrito, com nota de correção no corpo |
| 2 — a contagem de leituras da condição 2 contava como distintas linhas que o documento declara idênticas ou pós-medição | por `node -e` sobre `alvosPorRotulo` do módulo: `L` literal → **1** alvo (o verdadeiro); estrato 2 com `n_real = 3` → **4.592**; união dos 41 não vazios → **4.592**, idênticos elemento a elemento; união restrita a censo `≤ 13` → **38**. Três conjuntos distintos e encaixados. O `0,0415` da linha 191 é `83/2.000`, estimativa por sorteio da fração exata `4.592/118.755 = 0,038668` da mesma partição, a `0,66` desvio-padrão binomial dela | resumo executivo e §8 reescritos (frase de abertura, tabela com coluna de partição, disjunção, perna 1); erratas datadas em §0.2, §0.4 e §5.3 |

**Uma divergência numérica mínima, declarada e não herdada (papel §9.1):** a devolução escreve
`4.592/118.755 = 0,038672`; `node -e "console.log((4592/118755).toFixed(6))"` devolve
`0.038668`. A diferença não move nada — as duas arredondam para o `3.867e-2` que a saída
congelada publica — e uso o valor recomputado.

**O defeito 2 estava em mais lugares que os nomeados.** A devolução nomeou o resumo executivo
(201-206 e 211-212), §8 (823-825, 844 e 872-875), a errata de §0.2 (173) e §0.4 (283). Varrendo
o documento inteiro achei a mesma contagem também na errata de §5.3 (653-657, "as três que
reprovam são as do estrato 2 pré-registrado", numa lista que inclui a redução pós-medição), na
errata de §0.2 da quinta passagem (146, "as leituras são **cinco**"), na 176 ("nas cinco
leituras"), na 863 ("nenhuma das cinco leituras"), na 904 ("as cinco") e na perna 1 de §8 (930,
"sob essas três leituras"). Texto corrente foi reescrito; registro datado recebeu errata ao lado.

**Varri também fora da família nomeada, porque é isso que `OP-708` mede.** Li cada um dos 25
títulos de seção contra o próprio corpo e conferi contra a saída congelada as contagens de §3,
§4 e A4. Achei **um** defeito que nenhuma devolução nomeou: §3 escrevia **31** colunas constantes
no estrato 1, e a saída lista **28**. Consertei com nota datada no próprio parágrafo; o 31 de §4
e de A4 é outro número (o total de `L`) e está certo. Comandos da varredura, para a próxima volta
repetir: `grep -n -iE "cinco leituras|tr[êe]s leituras|leitura a mais|nas (cinco|tr[êe]s)|separa 5 de 31|nas 36|constantes" outbox/resultado.md`
e `grep -n "^#" outbox/resultado.md`, lido contra o corpo de cada seção.

**O que esta passagem não faz:** não fixa o limiar de "pequena" — a devolução não pede, é o eixo
de `OP-686`, e declaro a dependência ao lado da tabela de §8 —, não rejulga o mérito, não promove
nada, não registra oportunidade nova e não toca `outbox/codigo/analise.js` nem
`outbox/tabelas/saida_analise.txt`. Reexecutei `node outbox/codigo/analise.js` nesta volta (exit
0, `node v26.7.0`): `diff` vazio contra a saída congelada, `grep -c FALHA` = **0**, e os dois
`sha256` de §0.1 seguem válidos.

### 0.6 Oitava passagem, 2026-09-10 — devolução formal `000051`

**Nenhum número foi remedido, nenhum artefato pinado foi tocado, o veredito `inconclusivo` não
mudou e nenhum parecer foi reclassificado** (`RC-T-077-r2`, `-r3`, `-r5` e `-r7` seguem `maior` e
abertas, e não as toquei). O evento `000051` (`sub-agente-2-s`) passou os itens 1-4 e 6 da ordem
de verificação e parou no item 5 com **quatro defeitos formais**. Declaro a cópia que consertei: a
que a devolução leu, `outbox/resultado.md@sha256 a640831e93439d68533d8cdb354ad0329a64dd6d9be1d8609fac4888d818edea`
(LF, zero CR); as coordenadas abaixo são dessa cópia, e mudaram com o conserto. **Remedi os quatro
por conta própria antes de editar (papel §9.1)** — por `node` sobre a saída congelada, sobre o
texto de `analise.js` e sobre as funções de rótulo do módulo exportado —, e **em nenhum a minha
medição contrariou a devolução**.

| defeito | o que eu medi | onde consertei |
|---|---|---|
| 1 — §8 item 2 escrevia "mais 39" rótulos estruturais mudos no sorteio | linha 232 da saída: 68; a 233, separada por vírgula, tem **68** nomes, **31** `A-` e **37** `E-`; dos 43 do estrato 2, os 6 fora dela são `E-rep`, `E-aCanon`, `E-ordensStab`, `E-perfilLocalCanon`, `E-suporteVsNE` e `E-nAvsNE`, e `E-grau` e `E-tamanho` estão dentro. São 37, ou 35 além do item 1; nenhuma leitura dá 39 | §8 item 2 |
| 2 — A4 chamava de "colunas" das tabelas de T-053 os 31 rótulos constantes | funções de `L` avaliadas nas 29: **31** constantes — 30 do estrato 1 (28 com a regra "constante nas 29", mais `A-livres` e `A-coef5`) e 1 do estrato 2 (`E-eVazio`). O 31 está certo; "colunas" não | título e corpo de A4 |
| 3 — §2 escrevia "todo rótulo do estrato 2" para uma verificação que cobre 31 chaves | `const chaves` em `analise.js` linha 287: **31** chaves; o estrato 2 tem **43**; **12** fora — 5 funções só de chaves conferidas (`E-nEparidade`, `E-nAparidade`, `E-stabParidade`, `E-suporteVsNE`, `E-nAvsNE`) e 7 não conferidas (`E-rep`, `E-tamanho`, `E-tamPotenciaDe2`, `E-grau`, `E-grauParidade`, `E-grauMenosNE`, `E-stabS4Ordem`) | §2 |
| 4 — a condição 2 sob P2 aparecia como reprovada sem a condição do corte que §8 declara não fixado | leitura do documento: o parágrafo sob a tabela de §8 oferece `0,05`, e sob ele `3,867e-2` e `0,0415` saem "pequena" | resumo executivo (duas frases), §8 (as duas leituras do pré-registro, "não cai", a disjunção, parágrafo novo sobre corte acima de `0,0415`, a correção de 2026-09-09 e a perna 1); erratas datadas em §0.2, §0.4 e §5.3 |

**O defeito 4 estava em mais lugares que os nomeados.** A devolução nomeou o resumo (228-231), §8
(989-993), a perna 1 (1049-1051) e a frase que se apoia nelas (979-980), e registrou as linhas 175
e 300 como registro datado. Varrendo o documento inteiro achei a mesma afirmação sem condição
também em texto corrente — no fecho do resumo (235-236, a disjunção "sobrevive às três"), em §8 na
frase sobre as duas leituras do pré-registro (977-978, "as duas dão respostas opostas") e na
correção de 2026-09-09 (1022-1023, "a condição 2 **não** é satisfeita") —, todos reescritos; e em
registro datado nas erratas de §0.2 (147 e 188) e de §5.3 (733 e 749), que receberam errata ao lado
junto com a 175 e a 300. **Não fixo o corte** (eixo de `OP-686`) e **não julgo** se as pernas 2 e 3
fecham P2 sob corte acima de `0,0415` — é mérito, aberto em `RC-T-077-r7` achado 1; o que o texto
corrente passa a dizer é que, sob esse corte, é isso que resta.

**Varredura fora da família nomeada (`OP-708`).** Os defeitos 1, 2 e 3 são contagens citadas
contra a fonte que as desmente, e a varredura da sétima passagem (§0.5) viu o **31** de A4 e o
declarou certo sem ler a palavra ao lado dele. Desta vez li cada contagem de rótulos que o
documento publica contra as linhas 22, 144, 178, 232-233, 309 e 313 da saída e contra §3, com
`grep -n -iE "\b(3[0-9]|4[0-9]|6[0-9]|10[0-9])\b r[óo]tulos|r[óo]tulos? (estruturais|do estrato)|colunas|todo r[óo]tulo|\b39\b" outbox/resultado.md`;
e, para o defeito 4,
`grep -n -iE "reprova|n[ãa]o satisfeita|lados opostos|respostas opostas|discordam|nenhuma das tr[êe]s parti" outbox/resultado.md`.
A primeira não achou outra contagem em desacordo com a saída ou com §3. A segunda não achou, em
texto corrente, outra afirmação de que P2 reprova sem a condição do corte: as ocorrências
restantes são registro datado com errata ao lado, citação de redação antiga dentro de errata,
"não pode reprovar" sobre a barra degenerada do `L` literal, ou a coluna "condição 2" da tabela de
§8, coberta pela nota sob ela.

> **Errata de 2026-09-11 (devolução formal `000057`, defeito 1): a afirmação de completude das
> quatro linhas acima é falsa como escrita, e as duas varreduras publicadas nesta §0.6 mediram
> muito menos do que a frase declara.** Registro datado fica onde está; a correção vai aqui ao
> lado. Duas causas, medidas por mim nesta nona passagem antes de editar:
>
> 1. **A âncora é vocabulário, não propriedade — a anatomia que `OP-708` mede, repetida dentro da
>    própria passagem que dizia tê-la evitado.** Rodando a regex do defeito 4 (linha 424) linha a
>    linha, ela devolve **0** em cada uma das linhas 712, 791, 792 e 1141, que classificavam P2 (ou
>    a consequência da classificação) **sem** a condição do corte, nas palavras *"não é pequeno"*,
>    *"NÃO é estrutura"* e *"e só sob ela"*. As três estão consertadas nesta passagem.
> 2. **Anomalia de instrumento, e esta não foi nomeada por ninguém antes (papel §7): as classes de
>    caractere com acento das duas regexes publicadas casam zero linhas neste ambiente.** `grep`
>    trata `[ãa]` como conjunto de **bytes**, e `ã` em UTF-8 são **dois** bytes (`0xC3 0xA3`); a
>    classe casa esses bytes isolados, nunca a sequência — logo a grafia acentuada escapa e o padrão
>    falha **em silêncio**, com saída `0` e `exit 1`, indistinguível de "não há ocorrência". Medido
>    com `grep -c -E` sobre esta mesma cópia:
>
>    | padrão publicado | casa | mesma consulta por alternância | casa |
>    |---|---|---|---|
>    | `n[ãa]o satisfeita` | **0** | `(não\|nao) satisfeita` | **5** |
>    | `nenhuma das tr[êe]s parti` | **0** | `(nenhuma das três\|nenhuma das tres) parti` | **1** |
>    | `todo r[óo]tulo` | **0** | `todo (rótulo\|rotulo)` | **2** |
>    | `r[óo]tulos? (estruturais\|do estrato)` | **0** | — | — |
>    | `r[óo]tulos` | **6** | `(rótulos\|rotulos)` | **63** |
>
>    Ou seja: a varredura do defeito 3 leu **6 de 63** linhas que citam rótulos e nenhuma das
>    grafias acentuadas; a do defeito 4 teve **duas** das suas seis alternativas mortas e perdeu as
>    linhas 1066-1068 e 1091. O que salvou a segunda de ser vazia foi a alternativa `reprova`, que
>    não tem acento. **A forma correta e regenerável é a alternância explícita**, e é ela que a
>    varredura desta nona passagem usa — com controle positivo declarado, uma linha conhecida por
>    classe de grafia, para que um padrão morto não volte a passar por ausência.
>
> **Nenhum número da medição mudou, nenhum artefato pinado foi tocado e o veredito `inconclusivo`
> não se move:** as duas causas são do instrumento de varredura **documental** e do texto, não do
> experimento. O lado de instrumento vira proposta de oportunidade em `outbox/propostas.md`
> (papel §9.5); não crio oportunidade, proponho.

**O que esta passagem não faz:** não rejulga o mérito, não fixa o corte, não promove nada e não
registra oportunidade nova — tudo era alcançável dentro da outbox, e o lado do instrumento já é
`OP-708`, `OP-653` e `OP-686` —, e não toca `outbox/codigo/analise.js` nem
`outbox/tabelas/saida_analise.txt`. Reexecutei `node outbox/codigo/analise.js` nesta volta (exit
0, `node v26.7.0`): `diff` vazio contra a saída congelada, `grep -c FALHA` = **0**, e os `sha256`
de `analise.js` (`8264a0f7…`), da saída (`67acced1…`) e de `propostas.md` (`e71765e6…`) batem com
os publicados.

### 0.7 Nona passagem, 2026-09-11 — devolução formal `000057`

**O que mudou: cinco trechos de texto, todos na `outbox/`. Nenhum número, nenhum artefato
pinado, nenhum parecer reclassificado, e o veredito segue `inconclusivo` (R2).** O evento
`000057` (`sub-agente-1-an`) passou os itens 1, 2, 3, 4 e 6 da ordem de verificação e parou no
item 5 com **dois defeitos formais**, ambos de texto e computáveis do que já está publicado.
**Reconferi cada um por conta própria antes de editar (papel §9.1)**, sobre a mesma cópia que ele
leu (`resultado.md` `sha256` `6b3117f5…`, zero `CR`, 1.327 linhas).

| defeito | o que eu medi | onde consertei |
|---|---|---|
| 1 — texto corrente classificava P2 sem a condição do corte | rodei a regex publicada na linha 424 contra cada linha citada: `grep -c` devolve **0** nas linhas 712, 791, 792 e 1141, que diziam *"3,87 % não é pequeno"*, *"NÃO é estrutura"* e *"e só sob ela"* sem a condição que as linhas 1081-1085 declaram. A contradição de 1141 contra 1146-1148 é direta: o mesmo parágrafo diz que sob corte acima de `0,0415` a condição 2 é satisfeita **também** sob P2 | §5.3 (duas frases), §8 (a frase do `L` literal); errata datada em §0.6 |
| 2 — §5.3 apresentava os 4.592 alvos como produto **só** da redução pós-medição | leitura do documento contra ele mesmo: §8 (parágrafo "De onde esse `3,87 %` vem") já registra que o **mesmo** conjunto sai do estrato 2 da estratificação **pré-registrada** de §1.1, sem reduzir `L`, e manda o leitor a §5.3 **antes** — onde a condição não estava | §5.3 (marcador da lista, e errata datada ao lado) |

**Anomalia de instrumento achada nesta passagem, reportada antes de interpretar (papel §7): as
classes de caractere com acento das varreduras publicadas em §0.6 casam zero linhas, e falham em
silêncio.** `[ãa]` é um conjunto de **bytes**; `ã` em UTF-8 são **dois** bytes (`0xC3 0xA3`), que a
classe nunca casa como sequência. O padrão então devolve `0` e `exit 1` — indistinguível de
"não há ocorrência". Medido em §0.6, na errata: a varredura do defeito 3 leu **6 de 63** linhas
que citam rótulos, e a do defeito 4 teve **duas** das suas seis alternativas mortas. Isto **não**
toca o experimento: o instrumento afetado é a varredura **documental** de uma volta de conserto,
e ele é a mesma doença que `OP-708` mede, agora com uma segunda causa mecânica ao lado da
âncora-por-vocabulário. Proponho-a como oportunidade em `outbox/propostas.md` (papel §9.5);
não a crio.

**Varredura de completude desta passagem — por propriedade, com alternância explícita e controle
positivo declarado.** A propriedade varrida não é o vocabulário desta devolução: é *toda
classificação de `3,87 %`, `3,867e-2`, `0,0415` ou P2 como pequena ou não pequena, e toda
consequência dela*.

```
grep -n -iE "(não|nao) (é|e) pequen|(não|nao) (é|e) estrutura|(não|nao) satisfeita|(só|so) sob ela|(número|numero) (comparável|comparavel)|(não|nao) barra|3,87 ?%|3,867e-2|0,0415" outbox/resultado.md
```

**74** linhas na cópia final, lidas uma a uma contra o parágrafo que declara o corte não fixado.
Restrita à classificação e à sua consequência (sem citação numérica nua) são **7**, e **nenhuma
delas é afirmação corrente sem condição**: as linhas **826** e **921** são o texto corrente
consertado, e agora trazem a condição do corte **e** a inversão sob corte acima de `0,0415`; as
linhas **439**, **440**, **487** e **1277** são citação da redação antiga **dentro** de errata ou
de tabela de defeito datada; a linha **517** é a própria declaração de controles abaixo. **Controles
positivos, um por classe de grafia, todos reencontrados** — `não satisfeita` (til) **6**,
`só sob ela` (agudo) **4**, `três` (circunflexo) **67**, `rotulos` (sem acento) **8**, `3,867e-2`
(numérica) **30**. Controle que não reaparecesse invalidaria o negativo; nenhum deu zero.

> **Nota de 2026-10-05 (décima passagem, `RC-T-077-r9` achado 2):** os cinco controles acima
> misturam unidades. Segundo o parecer, por linha (`grep -c -F`) `três` dá 65 e `3,867e-2` dá 30;
> por ocorrência (`grep -o -F … | wc -l`) `três` dá 67 e `3,867e-2` dá 32 — o `67` publicado é
> ocorrência e o `30` é linha. Números do parecer, não reproduzidos nesta passagem; ver §0.8.

As contagens acima são desta cópia **depois** de §0.7 existir — a seção varre o documento que a
contém, e por isso ela mesma responde por parte dos hits (é o denominador correto, não o de antes
de escrevê-la). A cópia tem **1.466** linhas e **zero** `CR` (`\r`), medido por contagem de bytes
e não por `grep`: `grep -c $'\r'` dentro de substituição de comando devolveu **1.466** nesta
máquina, um falso positivo em que o escape se perde e o padrão vazio casa toda linha — a mesma
família de falha silenciosa que a errata de §0.6 mede, achada nesta passagem por conferir o número
por uma segunda rota.

**`OP-708` alcança esta ordem e eu a li: a instância que ela nomeia já estava fechada, e não a
reabro.** O título de A3 hoje é *"os três rótulos do estrato 2 que separam nas 29 **também**
separam 5 de 31"*, que concorda com o corpo da seção e com o bloco 4 da saída congelada
(linhas 328-330, `separa_tambem_nas_36=true` para `E-rep`, `E-ordensStab` e `E-perfilLocalCanon`);
foi corrigido na sétima passagem (devolução `000045`, defeito 1) e §6 registra a correção. O que
permanece aberto em `OP-708` é o lado do **instrumento**, cujo `papel_alvo` é `revisor-critico` —
não é ato meu.

**O que esta passagem não faz:** não rejulga o mérito, não fixa o corte de "pequena" (`OP-686`),
não reclassifica nem fecha parecer nenhum, não promove nada, não vincula o achado 2 de
`RC-T-077-r8` (o revisor-crítico o mantém, e é mérito), e não toca `outbox/codigo/analise.js` nem
`outbox/tabelas/saida_analise.txt`. Reexecutei `node outbox/codigo/analise.js` nesta volta
(exit 0, `node v26.7.0`): `diff` **vazio** contra a saída congelada, `grep -c FALHA` = **0**,
`ground_truth_ok=true` (saída linhas 16 e 377), e os `sha256` de `analise.js` (`8264a0f7…`) e da
saída (`67acced1…`) seguem idênticos aos publicados em §0.1 e §0.6. **`propostas.md` mudou nesta
passagem** e o seu `sha256` deixa de ser o `e71765e6…` que §0.6 publica: passa a
`d22f80c0f95e53d44b4592a0ff7c8c53804c243bbb1874d77c6bbc9ca1df3a4c` (LF, zero `CR`, convenção de
`.gitattributes`). A mudança é **uma** proposta acrescentada, a de número **8**, com a anomalia de
instrumento acima; as sete anteriores e as duas seções de decisão ficam byte a byte onde estavam.
Ela entra **não decidida**, e por isso a próxima revisão encontrará `PROPOSTAS_PENDENTES` e deve
rodar `node research/ferramentas/propor.js confirmar --task-dir research/tarefas/T-077` antes de
revisar — é a porta desenhada, não um defeito desta entrega. Incluí `- classe:` no bloco, que foi
o motivo pelo qual a proposta 6 foi recusada em 2026-09-07.

> **Errata de 2026-10-05 (décima passagem, `OP-734`):** o `sha256` de `propostas.md` publicado no
> parágrafo acima, `d22f80c0…`, **não** é o do arquivo que esta passagem entregou. O blob da
> passagem é `2a2e8f0d…` — ver §0.8, item 1. O parágrafo fica como registro datado.

### 0.8 Décima passagem, 2026-10-05 — reabertura pelo diretor (evento `000064`), conserto de rito sem remedição

Executor desta passagem: `agente-4`, que também montou o bundle (etapa 0 do papel). Esta seção é
a única mudança de conteúdo da passagem, mais sete notas datadas inline que apontam para ela.
**Nenhum número sobre órbitas foi produzido, nenhum artefato pinado foi tocado, o critério de morte
segue verbatim e o veredito segue `inconclusivo`, R2.** Coordenadas de linha nesta seção referem-se
à cópia `resultado.md@4616be6a…` (a da nona passagem, recuperável por
`git show 6c6e575e:research/tarefas/T-077/outbox/resultado.md`), porque esta seção desloca as
linhas de tudo o que vem depois dela.

**Reconferência antes de escrever** (papel §9.1), rodada de `research/tarefas/T-077/`:
`sha256sum` sobre os quatro arquivos da outbox devolveu `resultado.md` `4616be6a…`,
`propostas.md` `62b32da5…`, `codigo/analise.js` `8264a0f791d861365a8e5b6f25d6274e3046a67ad3c20598991e7c393ba33b22`
e `tabelas/saida_analise.txt` `67acced16292a54c70f5d22b85ae33c1c7e94ed55dc88c106589d2834664f9af`;
`node outbox/codigo/analise.js` (`node v26.7.0`, exit 0) deu `diff` **vazio** contra a saída
congelada, `grep -c FALHA` = **0**, e `ground_truth_ok=true` nas linhas 16 e 377. Os dois
artefatos pinados seguem os de §0.1.

**1. Errata de digest — `OP-734` e o conflito 5 do bundle.** O evento `000060` (nona passagem,
`agente-2`) declarou dois digests "depois", e **os dois** divergem do que a passagem entregou.
Medido por `agente-4` em 2026-10-05, na raiz do repositório:

| arquivo | declarado em `000060` | real no commit da passagem (`6c6e575e`) | depois disso |
|---|---|---|---|
| `outbox/resultado.md` | `790c23dbaa93b57b0d40851d5201cec4821499063b3c28e268980e3270acff8d` | `4616be6acd1795e0429b07824110fc3e7b529997ace709b70baa20274e2d31ae` | igual no disco até esta passagem (`sha256sum`) |
| `outbox/propostas.md` | `d22f80c0f95e53d44b4592a0ff7c8c53804c243bbb1874d77c6bbc9ca1df3a4c` | `2a2e8f0d21686f58a0f6c8a804232c2c480bf1bfd38c7f4a77eba7674f815e5a` | `62b32da5d3e93bb67b9f15010f55d6feed4bff04308eced3c25f92adf8009d51` após `propor.js confirmar` (commit `75cc35be`, decisão da proposta 8) |

Comandos: `sha256sum outbox/resultado.md`; `git show 6c6e575e:research/tarefas/T-077/outbox/resultado.md | sha256sum`;
`git show 6c6e575e:research/tarefas/T-077/outbox/propostas.md | sha256sum`; `git show --stat 6c6e575e`
(o commit contém os eventos `000058`–`000060` e as mudanças de `resultado.md` e `propostas.md`
da passagem). Os "antes" declarados conferem (`6b3117f5…` e `e71765e6…`, este por
`git show 9c8c86e6:… | sha256sum`). Variantes do blob de `propostas.md` testadas: CRLF dá
`1cc9aa53…`, sem o `\n` final dá `79fe4cb9…`; nenhuma é `d22f80c0…`. **O evento `000060` é final e
não se reescreve; esta tabela é a nota viva que o corrige.** O conteúdo da nona passagem **não**
está em disputa aqui: o que estava errado era a declaração do digest, não o texto. A metade
nova — `propostas.md` já divergia **antes** da reescrita por `propor.js confirmar`, ao contrário
do que o texto de `OP-734` supõe — vai como proposta 9 em `outbox/propostas.md`; não crio
oportunidade (papel §10).

O digest **desta** passagem não pode constar deste arquivo, porque escrevê-lo aqui muda o arquivo:
ele vai no motivo da transição `resultado_entregue`, calculado por `sha256sum` **depois** da última
edição, como o diretor pediu no evento `000064`.

**2. Resposta por escrito aos seis pareceres `maior` abertos.** Estado de cada parecer lido no
**disco**, não no corpo de outro parecer (`OP-727`): `grep -m1 '^estado:'` sobre
`research/revisoes/RC-T-077-*.md` em 2026-10-05 dá `aberta` para `-r2`, `-r3`, `-r5`, `-r7`,
`-r8` e `-r9`, e `resolvida` para `RC-T-077`, `-r4` e `-r6`. `RC-T-077-r8` narra ter resolvido
`-r2` e `-r5`, e os dois seguem `aberta`; conto seis. **Não resolvo nem retiro parecer nenhum:**
é ato de `revisor-crítico` distinto do executor. A coluna "onde" diz onde o texto corrente
trata o achado; "não tratado" é declaração, não omissão.

| parecer · achado | sev. | o que pede | onde, em `@4616be6a` | estado nesta passagem |
|---|---|---|---|---|
| `r2` · 1 | maior | não apoiar "não é estrutura" na união; publicar `E-nAvsNE` 4.157 de 4.592 e a fração restrita `3,200e-4` | §5.3 linhas 794, 879, 883; §8 linhas 1258-1265 | tratado em passagem anterior (`grep -n "4.157"`); o veredito não se apoia mais na união (§8, pernas) |
| `r2` · 2 | menor | "a **segunda** também elimina" `E-rep` e `E-perfilLocalCanon`, taxa `1,000` | §8 linhas 1153-1165 | tratado (`grep -n "elimina"`) |
| `r2` · 3 | menor | "linha 310" → 309 | linhas 726, 1358 | tratado (`grep -n "linha 309"`; `linha 310` dá zero linhas) |
| `r2` · 4 | menor | §10 deve dizer que a proposta 7 já estava em `OP-636` | §10 linha 1435, "Registro em vez de calar" | **tratado nesta passagem** por nota datada ao lado da linha |
| `r3` · 1 | maior | §8 nomear a leitura que sustenta "a condição 2 barra" e apoiar o `inconclusivo` em pernas que sobrevivem | §8 linhas 1166-1190 (tabela de cinco linhas) e 1294-1340 (três pernas) | tratado em passagens anteriores |
| `r3` · 2 | menor | `R-13` é `REGISTRY.md` linha 233, não 232; `fontes-legadas/`, não `legacy/` | §7 linhas 1112-1130 | tratado na quinta passagem; o lado do bundle (`OP-662`) foi corrigido por nota no manifesto de montagem desta passagem |
| `r3` · 3 | menor | declarar pós-medição a segunda redução de `L` (censo `≤ 13`) | tabela de §8, linha 1203 ("**P3**, pós-medição") | tratado (nona passagem) |
| `r5` · 1 | maior | §5.3 não afirmar "três leituras" sem errata | §5.3 linhas 946-954 com erratas de 2026-09-09 e 2026-09-10 logo abaixo | tratado como registro datado com errata ao lado |
| `r5` · 2 | maior | a perna 1 é da leitura literal só; trocar "independência" por disjunção | §8 linhas 1229-1245 e 1305-1310 | tratado (sexta passagem) |
| `r5` · 3 | maior | declarar que a coluna "condição 2" usa corte não fixado | §8 linhas 1214-1218 | tratado; o corte segue não fixado (`OP-686`, recusada) |
| `r5` · 4 | menor | marcar pós-medição a linha 5 da tabela de §8 | linha 1203 | tratado |
| `r7` · 1 | maior | (a) condição do corte onde P2 "reprova"; (b) não apresentar a perna 2 como barra de um critério existencial sem derivar; (c) dizer que razão carrega o veredito sob qualquer corte | (a) §8 linhas 1246-1256 e §0.6-§0.7; (b) e (c) linhas 1254-1256 declaram o ponto **aberto** | (a) tratado; **(b) e (c) não tratados**: são mérito, e esta passagem não os decide |
| `r7` · 2 | menor | a perna 3 e A2 dizerem o que as fibras mostram, em vez de "coincidência de cardinalidade" | A2 linha 1059; perna 3 linha 1329 | **não tratado no texto**: a leitura é de mérito; nota datada ao lado das duas linhas remete a este achado |
| `r7` · 3 | menor | "mais 39" → número que a linha 233 da saída sustenta; A4 dizer que um dos 31 não é coluna | §8 linhas 1356-1360; A4 linhas 1086-1100 | tratado (oitava passagem; A4 nomeia `E-eVazio` como função da máscara) |
| `r8` · 1 | maior | condição do corte nas linhas 712, 791-792, 1141 e corrigir §0.6 | §0.7 e as próprias linhas | tratado na nona passagem |
| `r8` · 2 | menor | dizer por qual leitura `E-rep` e `E-perfilLocalCanon` saem, e pôr a taxa por rótulo de `E-ordensStab` ao lado | §8 linhas 1153-1165; a taxa de `E-ordensStab` está em §5.3 linha 799, não em §8 | **tratado nesta passagem** por nota datada em §8: a leitura é a taxa **por rótulo**, e sob ela `E-ordensStab` tem 13 alvos, `1,095e-4` (§5.3 linha 799). Não a pus na tabela de §8, que é sobre leituras de `L` |
| `r8` · 3 | menor | errata ao lado de "4.592 só da redução pós-medição" | §5.3 e §8 ("também saem de") | tratado na nona passagem |
| `r9` · 1 | maior | A3 reportar a taxa exata sobre `C(36,5) = 376.992` | A3 linhas 1062-1084 | **tratado nesta passagem por citação, não por medição**: nota em A3 com os números **do parecer** |
| `r9` · 2 | menor | os controles de §0.7 em uma unidade só, com o comando | §0.7 linhas 515-518 | **tratado nesta passagem** por nota datada ao lado dos controles |

**`r9` · 1, por extenso, porque é o único achado `maior` que muda o escopo de uma afirmação.**
`RC-T-077-r9` mediu, com um bloco que lê só o módulo exportado por `analise.js`, a taxa exata sobre
os 376.992 subconjuntos de tamanho 5 das 36: `E-rep` e `E-perfilLocalCanon` separam **376.992**
(`1,000e+0`) — são injetivos também nas 36 —, `E-ordensStab` separa **27** (`7,162e-5`),
`E-stabOrdem` e `E-tamanho` **12** cada e não separam o alvo, `E-grau` **4**. Os números são **do
parecer**; esta passagem **não os reproduziu**, por ordem do diretor (sem remedição). Aceito a
consequência de escopo que o parecer tira e que não depende de remedir: dizer que `E-rep` e
`E-perfilLocalCanon` "também separam 5 de 31" não tem conteúdo, porque dois rótulos injetivos
separam qualquer quinteto; o controle 5-contra-31 de A3 discrimina **só** para `E-ordensStab`.
Isso não move o `inconclusivo`.

**`r9` · 2.** O parecer mediu sobre `@4616be6a` que os cinco controles de §0.7 misturam unidades:
por linha (`grep -c -F`) `três` dá 65 e `3,867e-2` dá 30; por ocorrência (`grep -o -F | wc -l`)
`três` dá 67 e `3,867e-2` dá 32. O publicado (67 e 30) mistura as duas. Números **do parecer**,
não reproduzidos aqui; a nota em §0.7 diz isso.

**3. `OP-662`, `OP-653`, `OP-708`, conferidos como a ordem desta remontagem pede.**

- `OP-662`: o texto corrente de §7 já usa linha 233 e `fontes-legadas/`. `grep -n "linha 232"` na
  cópia `@4616be6a` devolve as linhas 402 (que é linha da **saída**, não do `REGISTRY`) e 1117
  (citação da redação antiga dentro da correção); `grep -n "legacy/"` devolve 140, 1117 e 1126,
  todas citação da redação antiga em errata ou tabela de defeito datada. Nenhuma é afirmação
  corrente. O lado do bundle foi consertado por nota no manifesto de montagem desta passagem.
- `OP-653`: lendo §5.3 (linhas 879-885) e §8 (linhas 1199-1203 e 1258-1265), a união `3,867e-2`
  aparece sempre ao lado da composição (`E-nAvsNE` 4.157 de 4.592) e da fração restrita
  `3,200e-4`, e a tabela de §8 diz qual partição cada linha mede. O instrumento — a condição 4
  agregar sobre `L` — continua como `OP-653` o descreve; isso não é conserto desta entrega.
- `OP-708`: varri o **documento** pelos títulos, não pela família de defeito da última devolução.
  Comando: `grep -n '^#' outbox/resultado.md` sobre `@4616be6a`, controle positivo `### A3`
  (reencontrado, linha 1062); 29 linhas de título na cópia (`grep -c '^#'`). Fazem afirmação sete
  títulos (os demais rotulam conteúdo): §3.1 (`L` não é completo), §5.2 (o espaço cabe e amostrar
  é desnecessário — decisão de método que o corpo justifica com `C(29,5) = 118.755`), A1 (critério
  de morte insatisfazível), A2 (`|Stab|` erra em uma órbita, a 566), A3, A4 (31 constantes, 28
  colunas) e §8 (nem `passou` nem `falhou`). Lendo cada um contra o corpo da própria seção, seis
  concordam; o de **A3** concorda
  com o corpo e com o bloco 4 da saída **no binário**, e é exatamente o escopo que `r9` · 1 mostra
  vazio para dois dos três rótulos — a nota em A3 qualifica isso. Esta varredura é **leitura**, não
  verificação mecânica: título contra corpo não se confere por `grep`.

**O que esta passagem não faz:** não remede nada, não muda `L`, o nulo nem o critério de morte;
não fixa o corte de "pequena"; não resolve, retira nem reclassifica parecer; não decide os itens
(b) e (c) de `r7` · 1 nem `r7` · 2, que são mérito; não toca `analise.js` nem `saida_analise.txt`;
não escreve fora da outbox. **Mudaram:** este arquivo (esta seção e as notas datadas de §0.7, A2,
A3, §8 e §10) e `propostas.md` (proposta 9 acrescentada, não decidida — a próxima revisão
encontrará `PROPOSTAS_PENDENTES` e deve rodar
`node research/ferramentas/propor.js confirmar --task-dir research/tarefas/T-077`).

---

## 1. Hipótese, predição e critérios (§2 do papel, escritos antes de rodar)

- **Hipótese:** se a partição 24/5 das órbitas sobreviventes é propriedade de um **rótulo por
  órbita** e não da ação de `G = S4 × C2`, então existe rótulo produzido pela enumeração de
  T-053 cujos valores nas 5 são disjuntos dos valores nas 24, **porque** um rótulo é função
  constante na órbita e uma partição induzida por rótulo é união de fibras dele.
- **Predição:** ao varrer o conjunto `L` fixado antes de olhar, espera-se `n_real ≥ 1` com
  fração nula pequena.
- **Critério de sucesso:** apoiada se existir rótulo com `n_real ≥ 1` **e** fração de alvos
  nulos com contagem `≥ n_real` pequena, **e** o rótulo não for função de `T_O`.
- **Critério de morte (o da `tarefa.md`, verbatim, não reescrito):** "falha se, esgotados os
  rótulos que a enumeração de T-053 produz por órbita, nenhum particionar exatamente
  {28,221,226,550,563} contra as outras 24, porque então a família é propriedade da ação e não
  do rótulo, e a pergunta muda de objeto."
- **Rigor pretendido:** R2.

### 1.1 Uma decisão de método declarada antes de qualquer medição: os dois estratos

`L` foi partido em dois estratos **antes** de rodar, e a razão é de mecanismo, não de
conveniência:

- **Estrato 1 — rótulos derivados de `T_O` ou do ajuste de forma fechada** (`T_O(p)`, `W(p)`,
  `base_usada`, `rank`, coeficientes, sinais). A família B **foi definida** pela forma fechada
  de `T_O` (bundle item N, T-075 §4). Um rótulo deste estrato que separe a família B está
  reproduzindo a própria definição dela. Separar aqui é tautologia, não explicação.
- **Estrato 2 — rótulos estruturais**: função **só** da máscara e da ação de `G`. Nenhum primo,
  nenhum `T_O`, nenhum ajuste. É o único estrato onde separar poderia *explicar*.

O bundle não pediu essa separação. Ela é minha, está declarada aqui antes dos números, e o
resultado é reportado nos dois estratos em toda medição abaixo, para que quem revisar possa
descartá-la e reler os agregados.

---

## 2. Ground truth primeiro (§3 do papel)

O programa reconstrói o universo inteiro (`2^14` máscaras sob `G` de ordem 48) a partir de
`FACTORS`, `transformFactor` e `orbitasDeMascaras` **verbatim** do item (I) do bundle, e se
confere contra valor congelado **antes** de produzir qualquer resultado. `analise.js` bloco 0,
saída linhas 5–17. A tabela `π(x)` do §3 do papel não se aplica (esta tarefa não tem crivo);
os valores tabelados aqui são as contagens congeladas do próprio bundle.

| verificação | esperado (fonte congelada) | obtido |
|---|---|---|
| ordem de `G` | 48 (item I) | 48 |
| número de fatores | 14 (item I) | 14 |
| tamanhos das 7 classes de `classify_pair` | `TAM_ESPERADO` (item I) | idênticos |
| órbitas totais incluindo grau 0 | 572 (item M) | 572 |
| órbitas de grau 1..14 | 571 (item M) | 571 |
| soma dos tamanhos de órbita | 16384 (item M) | 16384 |
| `(grau, tamanho, representante)` das 29 | tabela (A) | 29/29, zero divergências |
| `(grau, tamanho)` das 36 | tabela (C) | 36/36, zero divergências |
| `W(61) = T_61/|O|` assume 2 valores nas 29 | CONFLITO 3 | `{-70224, 1008}` |
| `W(61)` inteiro nas 29 | CONFLITO 3 | true |

Falhou qualquer uma, o programa aborta com `process.exit(1)` e nenhum resultado dele vale.
Nenhuma falhou.

**Verificação adicional, e ela importa — e ela cobre 31 dos 43 rótulos do estrato 2, não
todos.** As **31 chaves de estrutura** listadas em `outbox/codigo/analise.js` linhas 287-290 são
recalculadas em **todos os membros** de cada uma das 29 órbitas e têm de sair constantes. Um
rótulo que varia dentro da órbita não é rótulo de órbita e envenenaria a varredura inteira. 31
chaves × todos os membros das 29 órbitas: **zero variações** (saída linha 17, que não diz quantas
chaves cobre — a contagem é da lista no código).

**O que a linha 17 não cobre — corrigido em 2026-09-10 (devolução formal `000051`, defeito 3),
remedido por mim antes de editar (papel §9.1).** A redação anterior escrevia "todo rótulo do
estrato 2" e "31 rótulos", e o estrato 2 tem **43** (§3; saída linha 22). Contei as chaves por
`node` sobre o texto de `analise.js` (31) e cruzei com o campo que cada rótulo do estrato 2 lê: ficam
**12** fora da lista.

- **5 são, pela leitura do código, funções só de chaves conferidas**, e herdam delas a
  invariância: `E-nEparidade` (`nE % 2`), `E-nAparidade` (`nA % 2`), `E-stabParidade`
  (`stabOrdem % 2`), `E-suporteVsNE` (par `suporte`, `nE`) e `E-nAvsNE` (par `nA`, `nE`) —
  `analise.js` linhas 280 e 382-384;
- **7 não são conferidos por verificação nenhuma do programa:** `E-rep`, `E-tamanho`,
  `E-tamPotenciaDe2`, `E-grau`, `E-grauParidade` e `E-grauMenosNE` leem atributos do objeto da
  órbita (`o.rep`, `o.membros.length`, `o.grau`; `estrutura`, linhas 237, 257 e 282), e não uma
  função recalculada em cada membro; `E-stabS4Ordem` é calculado do estabilizador do
  representante (linha 239, rótulo na 345) e não é conferido em membro nenhum.

Não afirmo que algum dos 7 varie dentro da órbita; afirmo que a linha 17 não os confere. Nenhum
número medido mudou.

**Confirmação independente do CONFLITO 3.** A montagem afirma que o objeto por órbita é `W(p)`
e não `T_O`, porque `T_O = |O| · W(p)` por construção. Recomputei `T_61/|O|` das 29 a partir das
colunas `T_61` e `tamanho_orbita` da tabela (A): dá exatamente dois inteiros, `1008` nas 24 e
`-70224` nas 5. A afirmação da montagem se sustenta por medição, e `OP-250` está correta.

---

## 3. O conjunto `L`, fixado antes de olhar quem separa

`|L| = 104` rótulos: **61 no estrato 1**, **43 no estrato 2**. A lista integral, com a regra de
derivação de cada um, está na saída, linhas 28–132, no formato `id|estrato|regra`. Resumo das
famílias de derivação:

**Estrato 1 (61).** Os 7 `T_O(p)` das colunas `T_61…T_113` de (A); os 7 `W(p) = T_O/|O|`; sinal
de `T_61`; vetor dos 7 sinais; `base_usada`; `rank`; `livres`; vetor de coeficientes de (B);
os 10 coeficientes individualmente; contagem de coeficientes não nulos; suporte dos não nulos;
vetor normalizado pelo primeiro não nulo; e as **28 colunas constantes nas 29** das tabelas
(A),(B),(C),(D),(E),(F),(G) — `primos_presentes`, `status_gate`, `veredito` anti-`R-13`,
`divisivel_por_p_menos_5`, `depende_de_u` e as demais. As constantes entram por completude: um
rótulo constante não induz partição nenhuma, e omiti-las faria a varredura parecer mais
seletiva do que é.

**Corrigido em 2026-09-10, fora das duas devoluções e declarado por isso (§0.5):** este parágrafo
escrevia **31** colunas constantes no estrato 1, e a saída congelada lista **28** —
`grep -c "constante nas 29" outbox/tabelas/saida_analise.txt` devolve 28 (linhas 62-89), e as
outras 33 entradas `A-` das linhas 28-132 são as famílias nomeadas acima
(`7 + 7 + 1 + 1 + 1 + 1 + 1 + 1 + 10 + 1 + 1 + 1 = 33`; `33 + 28 = 61`). O **31** é outro número e
está certo onde aparece em §4 e em A4: é o total de rótulos constantes nas 29 em `L` inteiro —
30 do estrato 1 (as 28 colunas, mais `A-livres` e `A-coef5`) e 1 do estrato 2 (`E-eVazio`),
medido por `node -e` sobre as funções de rótulo do módulo exportado. Nenhum número medido mudou.

**Estrato 2 (43).** Grau; `|O|`; `|Stab|`; `|Stab ∩ (S4 × 1)|`; máscara canônica; `nA`; `nE`;
multiconjunto de códigos de âncora por vértice canonizado sob a troca de lado; vértices com
ambos os lados / um lado / nenhum; par não ordenado das contagens por lado; sequência de graus
do grafo `E`; componentes; triângulos; grau máximo e mínimo; regularidade; `E` completo; `E`
vazio; arestas do complemento; tamanho do suporte de âncoras; arestas de `E` dentro / cruzando
/ fora do suporte; `E` completo no suporte; código de âncora constante no suporte; a conjunção
"completo dentro e vazio fora"; presença de elemento com troca de lado no estabilizador; a
troca de lado pura fixando o representante; quantos membros da órbita a troca pura fixa;
tamanhos dos blocos de vértice sob a projeção do estabilizador; transitividade nos 4 vértices;
**multiconjunto das ordens dos elementos do estabilizador**; perfil local `(âncora, grau em E)`
por vértice canonizado; paridades de `nE`, `nA` e grau; `|O|` potência de 2; `grau − nE`; e os
pares `(suporte, nE)` e `(nA, nE)`.

### 3.1 Completude de `L` — declarada, e `L` **não** é completo

O critério de morte fala em "esgotados os rótulos que a enumeração produz". Torno isso
verificável dizendo o que ficou de fora, e não afirmando exaustão:

- **(a)** rótulos que exigem avaliar `χ` ou `W` em primos fora dos 7 congelados — o bundle não
  traz `W` como função, só 7 avaliações;
- **(b)** invariantes do estabilizador como **grupo abstrato** além da ordem e do multiconjunto
  de ordens de elemento: tipo de isomorfismo, reticulado de subgrupos, série de classes de
  conjugação. Esta é a lacuna que mais dói, porque o único rótulo estrutural que separa mora
  exatamente nessa vizinhança (§5);
- **(c)** qualquer rótulo que dependa de dado fora do bundle.

Rodadas usadas: **2**, como pré-registrado. Rodada 1 = colunas dos dados congelados (estrato 1
mais grau, `|O|`, `representante`). Rodada 2 = derivação a partir da definição do universo
(bloco I): perfil de fatores, grafo induzido por `E`, estabilizador e o que a ação produziu.
Não houve rodada 3.

---

## 4. `n_real`

`n_real = 33` (estrato 1: **30**; estrato 2: **3**). Saída, bloco 2, linhas 141–179.

Critério de separação, e ele é o mesmo para o alvo verdadeiro e para todo alvo nulo: **o
conjunto de valores do rótulo nas 5 é disjunto do conjunto de valores nas 24**.

**Os 30 do estrato 1**, todos circulares pelo argumento de §1.1: os 7 `T_O(p)`; os 7 `W(p)`;
`sinalT61`; vetor de sinais; `base_usada`; `rank`; vetor de coeficientes; os coeficientes de
índice 0, 1, 3, 4, 6, 7, 8, 9; contagem e suporte dos não nulos; vetor normalizado. Valores,
para leitura: `W(61) = -70224` nas 5 contra `+1008` nas 24; `base_usada = 10` nas 5 contra `6`
nas 24; `sinal(T_61) = -1` nas 5 contra `+1` nas 24.

**Os 3 do estrato 2:** `E-rep` (a máscara canônica), `E-perfilLocalCanon` (o perfil local por
vértice) e `E-ordensStab` (o multiconjunto das ordens dos elementos do estabilizador).

**Dois deles são vazios, e isso é medido, não julgado.** `E-rep` e `E-perfilLocalCanon` têm
**29 valores distintos nas 29 órbitas** — são injetivos. Um rótulo injetivo separa **qualquer**
subconjunto, inclusive os 118.755 de tamanho 5 (§5 mede exatamente isso: taxa `1.000`). Separar
o alvo verdadeiro com eles não é informação sobre o alvo verdadeiro.

Sobra **`E-ordensStab`**, único rótulo estrutural não vazio de `L` que separa a partição 24/5.

**31 dos 104 rótulos são constantes nas 29** e não induzem partição nenhuma. **46 dos 104 não
separam alvo nenhum dos 118.755** (`saida_analise.txt` **linha 309**, verbatim: *"rotulos que
nao separam alvo nenhum dos 118755: 46 de 104"*).

**Correção de denominador, aplicada em 2026-09-07 (achado 2 de `RC-T-077`, `menor`), conferida
contra a saída congelada antes de editar.** A redação anterior escrevia **68** e o descrevia
como *"nem o verdadeiro, nem qualquer um dos 118.755"*. O 68 é outro número: sai da **linha
232**, *"rotulos que nao separam alvo nenhum (nem o verdadeiro, nem qualquer nulo): 68"*, e
"nulo" ali são os **2.000 sorteados** de §5.1 — não o censo. Trocar 68 por 46 corrige uma
inflação de 48 % na seletividade aparente da varredura, justamente no parágrafo que existe para
dizer quão pouco os rótulos discriminam. Nada disso muda o veredito.

Dos 10 rótulos que este parágrafo nomeava como exemplo, **8 separam pelo menos um alvo no
censo** e só 2 são mudos nele — medido nas linhas 269-311 da saída congelada: `E-tamanho` 9,
`E-stabOrdem` 9, `E-edegSeq` 4, `E-nA` 3, `E-blocosVertice` 2, `E-grau` 1, `E-nE` 1,
`E-suporte` 1; mudos no censo: `E-transitivo` e `E-completoNoSuporte`. Os dez continuam na
lista dos **68 que não separam nenhum dos 2.000 nulos sorteados** (linha 233), e é essa a
afirmação que a fonte sustenta. A conexão com as anomalias A2 e A3 de T-075 permanece, com a
palavra corrigida pelo achado 4 abaixo: é **reconferência sobre a mesma implementação
congelada**, não medição independente.

---

## 5. Modelo nulo — os quatro passos, e depois o censo exato

### 5.1 O modelo nulo pré-registrado (obrigatório pelo bundle)

`M = 2000` alvos nulos (o piso do bundle é 200), subconjuntos de tamanho 5 sorteados
uniformemente das 29, **semente `20260820`**, PRNG `mulberry32`, sorteio Fisher-Yates. A
semente está fixa e declarada no script (`const SEMENTE = 20260820`). Nenhum dos 2000 alvos
sorteados coincidiu com o alvo verdadeiro. Saída, bloco 3.

| estrato | `n_real` | média nula | desvio | mín | máx | fração com contagem ≥ `n_real` |
|---|---|---|---|---|---|---|
| todos | 33 | 2,043 | 0,210 | 2 | 4 | 0,0000 |
| 1 — derivado de `T_O` | 30 | 0,000 | 0,000 | 0 | 0 | 0,0000 |
| 2 — estrutural | 3 | 2,043 | 0,210 | 2 | 4 | 0,0415 |

A média nula do estrato 2 é `2,043` porque os dois rótulos injetivos separam **todo** alvo:
a contagem de qualquer alvo já nasce em 2.

### 5.2 Censo exato — porque o espaço cabe e amostrar aqui é desnecessário

O sorteio acima é obrigatório e fica registrado. Mas `C(29,5) = 118.755` é pequeno, e há uma
identidade que dispensa amostragem: **um rótulo separa um alvo de tamanho 5 se e só se o alvo é
união de fibras inteiras do rótulo.** Enumerando os subconjuntos de fibras com soma de tamanhos
5 obtém-se, para cada rótulo, a lista **exata** dos alvos que ele separa; nenhum alvo fora
dessas listas é separado por rótulo algum. O censo reproduz `n_real = 33`, `30` e `3` no alvo
verdadeiro (três verificações `OK` na saída, linhas 241–243) — o que também confere o próprio
bloco 2 por caminho independente.

| estrato | `n_real` | média exata | máx exato | alvos com contagem ≥ `n_real` | fração exata |
|---|---|---|---|---|---|
| todos | 33 | 2,04146 | 33 | 1 de 118.755 | `8,421e-6` |
| 1 — derivado de `T_O` | 30 | 0,00144 | 30 | 1 de 118.755 | `8,421e-6` |
| 2 — estrutural | 3 | 2,04002 | 9 | 4.592 de 118.755 | `3,867e-2` |

Confirmação de que o censo está certo por conta à mão, e não só por concordar consigo mesmo:
`E-tamanho` (`|O|`) tem fibras de tamanhos `5,14,4,2,1,1,1,1`; os subconjuntos de fibras com
soma 5 são `{5}`, `{2}+3 dos 4 singletons` (4 modos) e `{4}+1 singleto` (4 modos), total **9** —
e o censo devolve 9. `E-ordensStab` tem fibras `5,14,4,1,1,1,1,1,1`, dando `1 + C(6,5) + 6 = 13`
— e o censo devolve 13.

### 5.3 Taxa exata por rótulo, e a conclusão que o bundle manda escrever

| rótulo | estrato | separa o alvo verdadeiro | alvos que separa | taxa exata |
|---|---|---|---|---|
| `E-rep` | 2 | **sim** | 118.755 | `1,000` |
| `E-perfilLocalCanon` | 2 | **sim** | 118.755 | `1,000` |
| `E-nAvsNE` | 2 | não | 4.157 | `3,500e-2` |
| `E-aCanon` | 2 | não | 265 | `2,231e-3` |
| `E-suporteVsNE` | 2 | não | 237 | `1,996e-3` |
| `E-parLados` | 2 | não | 27 | `2,274e-4` |
| 7× `A-T(p)`, `A-coefVetor`, `A-coef1/3/4` | 1 | **sim** | 13 | `1,095e-4` |
| **`E-ordensStab`** | **2** | **sim** | **13** | **`1,095e-4`** |
| `E-tamanho`, `E-stabOrdem` | 2 | não | 9 | `7,579e-5` |
| `A-coef0` | 1 | **sim** | 3 | `2,526e-5` |
| 7× `A-W(p)`, `A-base`, `A-rank`, `A-sinalT61`, e outros 8 | 1 | **sim** | 1 | `8,421e-6` |

> **Corrigido em 2026-09-09 (devolução formal `000033`, defeito 1), remedido por mim antes de
> editar (papel §9.1).** A linha `A-coef0` **faltava** nesta tabela, e a tabela é escrita como
> exaustiva sobre o estrato 1: as duas linhas agregadas fecham contagem (`7× A-T(p)`,
> `A-coefVetor`, `A-coef1/3/4` = **11** rótulos de censo `13`; `7× A-W(p)`, `A-base`, `A-rank`,
> `A-sinalT61`, `e outros 8` = **18** rótulos de censo `1`), e `11 + 18 = 29`, contra
> `n_real` do estrato 1 = **30** (saída linha 242, `censo reproduz n_real do estrato 1:
> obtido=30 esperado=30`). Recompus a decomposição por censo por conta própria, por `node -e`
> sobre `alvosPorRotulo` do módulo que esta entrega exporta: censo `13` → 11 rótulos, censo `3`
> → **1** rótulo (`A-coef0`), censo `1` → 18 rótulos, total **30**; e `A-coef0` **separa** o
> alvo verdadeiro `{28, 221, 226, 550, 563}`. A saída congelada já publicava a linha na 275
> (`A-coef0|1|true|3|118755|2.526e-5`) — o defeito era do documento, que não a transcrevia em
> lugar nenhum. **Nenhum número mudou e nenhum artefato pinado foi tocado:** a medição
> congelada estava certa, §4 já contava o coeficiente de índice 0 na lista dos 30, e o que
> faltava era a linha na tabela. Ela está acima.

**O número que a condição 4 do bundle manda comparar.** Removendo os dois rótulos vazios, o
estrato 2 fica com 41 rótulos, dos quais **1** separa o alvo verdadeiro (`E-ordensStab`). A
união dos alvos separados por **ao menos um** rótulo estrutural não vazio é de **4.592 dos
118.755**, isto é **3,87 %**. Essa é a fração de alvos sorteados que também receberiam a
sentença "algum rótulo estrutural o separa".

**Sob o corte que a coluna de §8 usa — um valor entre `3,200e-4` e `3,867e-2`, que nenhuma fonte
desta entrega fixa (`OP-686`) —, `3,87 %` não é pequeno; sob um corte acima de `0,0415` (o `0,05`
que §8 oferece, por exemplo) ele sai "pequena" e esta classificação se inverte.** E **a redução de
`L` que produz esse número é decisão minha, pós-medição — mas não é a única origem dele.**
Declarado em 2026-09-07 (achado 3 de `RC-T-077`, `menor`), conferido contra a saída congelada
antes de editar; condição do corte e condição de origem acrescentadas em 2026-09-11 (devolução
formal `000057`, defeitos 1 e 2):

> **Errata de 2026-09-11 (devolução formal `000057`, defeito 2):** a frase acima e o terceiro
> marcador desta lista — "os `3,87 %` vêm de um `L` reduzido depois da medição" — apresentavam os
> 4.592 alvos como produto **só** da redução pós-medição. Não são: o **mesmo** conjunto de 4.592,
> elemento a elemento, sai também do estrato 2 da estratificação **pré-registrada** de §1.1, com
> `n_real = 3` e sem reduzir `L` (§5.2, saída linha 248; `idênticos = true`). É o que a tabela de
> §8 e o parágrafo "De onde esse `3,87 %` vem" já corrigem, e é para cá que esse parágrafo manda o
> leitor **antes** — ele chegava a um texto sem esta condição. O que a errata corrige é a
> **exclusividade** da origem, não a autoria da redução, que continua sendo minha e pós-medição.
> **Nenhum número mudou e nenhum artefato pinado foi tocado.**

- **sobre o `L` literal do pré-registro**, o passo 4 das `instrucoes.md` compara a fração de
  alvos nulos com contagem `≥ n_real` para o `L` **fixado antes de olhar** — os 104 rótulos,
  com `n_real = 33`. Esse número está impresso na linha 246 da saída: `todos|33|2.04146|33|1|`
  **`8.421e-6`**, e é **pequeno**. Pela letra do que foi pré-registrado, **a condição 4 não
  dispara**;
- **e ela não dispara por construção, o que a torna inútil aqui — isto é medição, não
  desculpa.** Na mesma linha 246, `max_exato = 33 = n_real`: o único alvo dos 118.755 que
  alcança a contagem `33` é **o próprio alvo verdadeiro** (linha 241, `censo reproduz n_real no
  alvo verdadeiro: obtido=33 esperado=33`), e a média sobre os 118.755 é `2,04`. A razão é que
  **30 dos 33** rótulos que contam para `n_real` são os circulares do estrato 1 — funções de
  `T_O`, que **define** a família B (§1.1). Nenhum alvo sorteado pode empatar com um limiar que
  só o alvo verdadeiro atinge, e por isso a fração sai `1/118.755` qualquer que fosse o achado
  estrutural. É a mesma doença de A1 e da classe que `OP-235` nomeia — ramo de critério que não
  pode disparar por construção —, agora no lado do critério de **sucesso** em vez do de morte.
  Registro como oportunidade (§10), e é este defeito, e não a letra da regra, que justifica ter
  reduzido `L`;
- **os 3,87 % também saem de um `L` reduzido depois da medição** — *"também"*, e não *"só"*: a
  errata acima e §8 registram que o mesmo conjunto de 4.592 sai da estratificação pré-registrada
  de §1.1, sem reduzir `L`. São os 41 rótulos do estrato 2 sem os dois injetivos, com `n_real` recomputado para 1 (linhas 313-316: `estrato 2 sem os vazios: 41
  rotulos`, `alvos ... separados por AO MENOS UM rotulo estrutural nao vazio: 4592`,
  `fracao exata = 3.867e-2`). A redução é metodologicamente melhor que a regra original e
  empurra na direção **conservadora**, o oposto de conveniência — é o conteúdo de `OP-259`, que
  propus nesta mesma entrega. Mas é escolha do executor, feita depois de ver o resultado, e a
  redação anterior a apresentava como *"a regra pré-registrada [...] escrevo com a palavra que
  ela exige"*, o que atribuía ao pré-registro uma estatística que ele não define.

**Segunda correção, aplicada em 2026-09-07 (devolução formal `000021`, defeito 3;
`RC-T-077-r2` achado 1, `maior`): o `3,867e-2` agrega a UNIÃO sobre `L` e não distingue
especificidade.** A união responde *"algum rótulo estrutural separaria este alvo"*. A sentença
que o achado de fato recebeu é mais forte — *"um rótulo tão específico quanto `E-ordensStab`
separaria este alvo"* —, e as duas não têm o mesmo denominador. A decomposição, computada dos
mesmos censos congelados:

| recorte da união (estrato 2, sem os dois injetivos) | alvos | fração | alvo verdadeiro dentro |
|---|---|---|---|
| os 41 rótulos, como §8 publicava sozinho | 4.592 | `3,867e-2` | sim |
| só `E-nAvsNE` | 4.157 | `3,500e-2` | **não** |
| os 41 **sem** `E-nAvsNE` | 528 | `4,446e-3` | sim |
| os 21 com censo `≤ 13` (a taxa exata do próprio `E-ordensStab`) | 38 | `3,200e-4` | sim |

`E-nAvsNE` sozinho responde por **90,5 %** da união (`4.157/4.592`) e **não** separa o alvo
verdadeiro (`saida_analise.txt` linha 253, `E-nAvsNE|2|false|4157|118755|3.500e-2`, terceiro
campo `false`): ele infla o agregado sem ser comparável ao achado. Removê-lo derruba a união a
`4,446e-3`; restringir a especificidade a derruba a `3,200e-4`, que é `120,8` vezes mais rara
que `3,867e-2` (`4.592/38`).

Fonte regenerável dos quatro valores. Não abre arquivo nenhum além do script já congelado:
agrega de outra forma o **mesmo** `alvosPorRotulo` que `analise.js` (`sha256 8264a0f7…`) já
exporta, sem remedir nada. Rodar de `research/tarefas/T-077/`, como `node -e "<o bloco>"` ou
salvando o bloco num arquivo dessa pasta — nos dois casos o `require` relativo resolve para
`outbox/codigo/analise.js`. Conferido nesta volta pelas duas rotas:

```js
const A = require("./outbox/codigo/analise.js"), T = 118755;
const V = A.L.filter((l) => A.alvosPorRotulo.get(l.id).length === T).map((l) => l.id);
const nv = A.L.filter((l) => l.estrato === 2 && !V.includes(l.id));
const R = [...A.FAMILIA_B].sort((a, b) => a - b).join(",");
const c = A.alvosPorRotulo.get("E-ordensStab").length;   // 13
const U = (s) => { const u = new Set(); for (const l of s) for (const k of A.alvosPorRotulo.get(l.id)) u.add(k); return u; };
const peq = nv.filter((l) => { const q = A.alvosPorRotulo.get(l.id).length; return q > 0 && q <= c; });
for (const [n, s] of [["uniao dos " + nv.length, nv], ["so E-nAvsNE", nv.filter((l) => l.id === "E-nAvsNE")],
                      ["sem E-nAvsNE", nv.filter((l) => l.id !== "E-nAvsNE")], ["censo<=" + c + " (" + peq.length + " rotulos)", peq]]) {
  const u = U(s);
  console.log(n + " | " + u.size + " | " + (u.size / T).toExponential(3) + " | alvo verdadeiro: " + u.has(R));
}
```

Saída obtida em `node v26.7.0`, verbatim:

```
uniao dos 41 | 4592 | 3.867e-2 | alvo verdadeiro: true
so E-nAvsNE | 4157 | 3.500e-2 | alvo verdadeiro: false
sem E-nAvsNE | 528 | 4.446e-3 | alvo verdadeiro: true
censo<=13 (21 rotulos) | 38 | 3.200e-4 | alvo verdadeiro: true
```

Com as duas correções a frase que sustento é: **sob o corte que a coluna de §8 usa — entre
`3,200e-4` e `3,867e-2`, que nenhuma fonte desta entrega fixa (`OP-686`) — e sobre o `L` reduzido,
o rótulo estrutural achado não é estrutura pelo agregado que a condição 4 manda comparar** — um em
cada 26 subconjuntos de tamanho 5 sorteados das 29 receberia *algum* separador estrutural —;
**sob um corte acima de `0,0415` o mesmo agregado sai "pequena" e esta classificação se inverte**
(§8, parágrafo sobre esse corte). **E o agregado não mede a especificidade do achado**: um em cada
3.125 (`118.755/38`) receberia um separador tão específico quanto `E-ordensStab` — número que é a
partição **P3**, **redução pós-medição** (§8, linha "união restrita a censo `≤ 13`"), e cuja adoção
como a estatística que decide é o vício que §8 e o resumo executivo nomeiam: é o comparável em
**especificidade**, não um comparável que o pré-registro autorize. Condição do corte e proveniência
de P3 acrescentadas em 2026-09-11 (devolução formal `000057`, defeito 1). A varredura
testou 41 rótulos estruturais contra um alvo fixo. O veredito permanece `inconclusivo` — o que
esta correção derruba é a **perna estatística** da frase, não a conclusão, e nada aqui promove
o achado: a razão de §5.3 e §8 para não promovê-lo (`max_exato = 33 = n_real`, limiar
inatingível por construção) é independente desta fração e continua de pé.

**Divergência que declaro em vez de publicar (papel §9.1).** `RC-T-077` achado 3 escreve, ao
justificar que nada disso muda o veredito, que *"o critério de sucesso do próprio executor (§1,
três condições) já barra `passou` de forma independente, pela terceira condição"*. **Não é o que
a medição diz, e não publico o erro.** A terceira condição de §1 é *"o rótulo não for função de
`T_O`"*; ela elimina os **30** do estrato 1 e **não** elimina `E-ordensStab`, que é função só da
máscara e da ação de `G` (§1.1, estrato 2). Conferido na saída congelada antes de editar:
`E-ordensStab` está no estrato `2` em todas as linhas em que aparece (91-123, 231, 268, 314,
327-329). Quem seria o candidato a barrá-lo é a **segunda** condição — a fração nula —, e é
exatamente a condição cuja leitura este achado 3 reabre. **Corrigido em 2026-09-08 (devolução
formal `000027`, defeito 2):** a redação anterior afirmava aqui que a segunda condição **barra**
`E-ordensStab`, e o parágrafo seguinte, na mesma seção, já dizia o oposto — sob o `L` literal a
fração é `8,421e-6` e a condição **não** dispara. Das três leituras publicadas, duas dizem
"pequena"; a única que barra é a do `L` reduzido, cujo `3,867e-2` esta mesma §5.3 retira logo
acima como agregado não comparável. Nenhuma condição de §1 barra `E-ordensStab` sob leitura que
sobreviva — e é isso, não um barramento, que o parágrafo seguinte diz inteiro. Registro a
consequência sem escondê-la e sem promover nada com ela.

> **Errata de 2026-09-09 (devolução formal `000039`, defeito 1):** as duas frases acima —
> *Das três leituras publicadas, duas dizem "pequena"; a única que barra é a do `L` reduzido* e
> *Nenhuma condição de §1 barra `E-ordensStab` sob leitura que sobreviva* — **foram superadas**,
> e ficam onde estão apenas como registro datado do que a quarta passagem escreveu aqui. §8 já
> declara essa exata redação superada em dois pontos: o parágrafo que a chama "longe demais na
> direção oposta" e a linha que abre "A enumeração honesta tem **cinco** leituras". As leituras são
> **cinco**, não três, e a única reprovadora **não** é a do `L` reduzido — as três que reprovam
> são as do **estrato 2 pré-registrado** de §1.1 (censo exato `3,867e-2`, saída linha 248; nulo
> sorteado obrigatório `0,0415`, linha 191; e a redução pós-medição de `L`, que é o **mesmo**
> conjunto de 4.592 alvos da primeira, elemento a elemento). Duas delas são pré-registradas, logo
> "leitura que sobreviva" não as exclui. Conferido nesta volta contra a saída congelada
> (`sha256 67acced1…`, `diff` vazio na reexecução). **A enumeração corrente é a tabela de cinco
> linhas de §8**; a desta seção não é. **Nenhum número mudou** e o `inconclusivo` **não** cai.
> O que esta seção justifica — não publicar a redação sugerida por `RC-T-077` achado 3, porque a
> terceira condição de §1 **não** elimina `E-ordensStab` — não depende da frase superada e
> continua de pé: aquela divergência é sobre a **terceira** condição, e o que caiu aqui é uma
> afirmação sobre a **segunda**.

> **Errata de 2026-09-10 (devolução formal `000045`, defeito 2):** a errata acima é registro
> datado da sexta passagem e fica como está, mas repete a contagem que caiu: "as leituras são
> **cinco**" e "as três que reprovam são as do estrato 2 pré-registrado", numa lista que inclui a
> redução pós-medição de `L` — que ela mesma declara ser o **mesmo** conjunto de 4.592 alvos.
> Contada por partição, é **uma** a que reprova — os 4.592 alvos do estrato 2 de §1.1,
> pré-registrada, medida pelo censo e estimada pelo sorteio —, e não três. §8 traz a contagem
> corrigida. **Nenhum número mudou.**

> **Errata de 2026-09-10 (devolução formal `000051`, defeito 4):** as duas erratas acima dizem
> que o estrato 2 pré-registrado reprova — "as três que reprovam" e "é **uma** a que reprova" —
> sem a condição do corte. Isso vale sob o corte que a coluna de §8 usa (entre `3,200e-4` e
> `3,867e-2`), que nenhuma fonte fixa (`OP-686`); sob corte acima de `0,0415`, P2 sai "pequena".
> Os registros datados ficam como estão; §8 traz a condição. **Nenhum número mudou.**

**A consequência, dita inteira: sob a letra do pré-registro as três condições de §1 seriam
satisfeitas por `E-ordensStab`** — `n_real ≥ 1` (condição 1), fração nula pequena (condição 2:
`8,421e-6` sobre o `L` literal, e `1,095e-4` para o próprio `E-ordensStab`, linha 268) e não ser
função de `T_O` (condição 3). **Mantenho `inconclusivo` mesmo assim, e a razão não é modéstia:**
a condição 2 só sai "pequena" porque o limiar `n_real = 33` é inatingível por construção para
qualquer alvo que não seja o verdadeiro, como o item anterior mede. Trocar o veredito para
`passou` seria adotar, depois de ver o resultado, a leitura que produz o resultado mais
interessante, apoiada num teste que a própria entrega mede como incapaz de reprovar — o vício
que o bundle desta tarefa e `OP-235` existem para conter. **O veredito `inconclusivo` não muda
por isto.** **Corrigido em 2026-09-08 (devolução formal `000027`, defeito 2):** a redação
anterior fechava dizendo que o veredito "passa a repousar declaradamente numa decisão
pós-medição minha (a redução de `L`)" — e essa redução é exatamente o que produz o `3,867e-2`
retirado acima. O apoio correto é o que este próprio parágrafo acaba de medir e que **não**
depende da redução: o limiar `n_real = 33` é inatingível por construção para qualquer alvo que
não seja o verdadeiro, logo o critério de sucesso pré-registrado não pode reprovar e satisfazê-lo
não é evidência. As outras duas pernas estão em §8. Quem julga se elas se sustentam é o
`revisor-critico`; eu não as promovo.

Para o estrato 1 a mesma união dá **13 de 118.755** (`1,095e-4`), que **é** pequeno — e não
sustenta nada, porque é circular: a família B foi definida pela forma fechada de `T_O`, e medir
que `T_O` separa o conjunto definido por `T_O` é tautologia. O `p` pequeno aqui mede a rigidez
da tabela `T_O` (só 4 ou 5 valores distintos entre as 29), não descoberta.

---

## 6. Anomalias — reportadas antes de interpretar (§7 do papel)

### A1 — o critério de morte desta tarefa é insatisfazível por construção

- **Esperado:** que o ramo "nenhum rótulo particiona exatamente" fosse alcançável, já que é ele
  que faria a tarefa `falhar` com resultado.
- **Observado:** `representante` é coluna congelada da tabela (A) e é **injetivo** nas 29 —
  medido: `E-rep` separa **118.755 de 118.755** alvos, taxa `1,000`. Enquanto `representante`
  estiver entre "os rótulos que a enumeração de T-053 produz por órbita", o antecedente do
  critério de morte é falso para **todo** subconjunto de tamanho 5, e não só para este.
- **Por que é estranho:** as próprias `instrucoes.md` apontam `representante` como "o rótulo que
  NENHUMA medição anterior usou" e o congelam no bundle. O bundle entrega, no mesmo parágrafo,
  o rótulo indicado para a busca e o rótulo que torna o critério de parada inalcançável.
- **Teste que distingue defeito de fenômeno:** contar valores distintos de `representante` nas
  29. São 29. Um rótulo com uma fibra por órbita separa qualquer partição; nada de aritmético
  está envolvido. É defeito de formulação do critério, não fenômeno.
- Mesma classe de `OP-235`, `OP-250`, `OP-254` e `OP-255` ("ramo de critério de morte
  insatisfazível"), que a montagem me mandou conferir contra o critério desta tarefa antes de
  começar. Conferi. É a mesma. Proposta como oportunidade em `outbox/propostas.md`.

### A2 — `|Stab|` erra a partição em exatamente uma órbita, e é a 566

- **Esperado:** que a ordem do estabilizador, sendo a mais grosseira medida de simetria
  disponível, ou separasse ou errasse difusamente.
- **Observado:** `|Stab| ∈ {6, 8, 12, 24, 48}` para as **5** da família B, e `|Stab| ∈ {1, 2, 4}`
  para **23** das 24 da família A. A única exceção é a **órbita 566**, com `|Stab| = 8`. A regra
  "`|Stab| ≥ 6`" acerta 28 das 29 e erra uma.
- **Por que é estranho:** 566 é exatamente a órbita que T-075 já tinha isolado na anomalia A2 —
  `|O| = 6` na família A contra `|O| = 6` da órbita 28 na família B. A mesma órbita reaparece
  como obstrução única **no mesmo eixo, reescrito** — `|Stab| = 48/|O|` pelo teorema
  órbita-estabilizador, com `|G| = 48` —, e a única novidade é a refinação por multiconjunto de
  ordens de elemento. **Corrigido em 2026-09-07 (achado 1 de `RC-T-077`, `maior`), conferido
  contra a saída congelada antes de editar:** a redação anterior dizia "um eixo independente
  (simetria, não tamanho)", e a própria saída desta entrega mede que não é independente —
  `E-tamanho` e `E-stabOrdem` têm **o mesmo** censo `9` e **a mesma** taxa exata `7,579e-5`
  (`saida_analise.txt` linhas 269 e 270), porque `|Stab|` é função bijetiva de `|O|` e os dois
  rótulos induzem a mesma partição das 29. A linha 92 da saída já define `E-stabOrdem` como
  `|Stab_G(rep)| = 48/|O|`. Portanto a regra "`|Stab| ≥ 6` acerta 28 das 29 e erra a 566" é a
  mesma frase que "`|O| ≤ 8` acerta 28 das 29 e erra a 566", que é literalmente a anomalia A2 de
  T-075. A 566 é obstrução única em **um** eixo, não em dois, e A2 não confirma nada por um
  segundo caminho. Isto não toca o veredito `inconclusivo`, que não repousa em A2.
- **O que distingue as duas:** 28 e 566 têm a mesma ordem de estabilizador (8) e multiconjuntos
  de ordens de elemento diferentes — `1,2,2,2,2,2,2,2` para a 28 (todo elemento não trivial é
  involução) contra `1,2,2,2,2,2,4,4` para a 566 (há elementos de ordem 4). É **só** por isso
  que `E-ordensStab` separa e `E-stabOrdem` não.
- **Teste que distingue bug de fenômeno:** recomputar o estabilizador de 566 por força bruta
  sobre os 48 elementos de `G` e conferir contra `48/|O| = 48/6 = 8`. Feito, no próprio
  `analise.js`: bate. Não é bug de contagem.
- **Consequência para a leitura de `E-ordensStab`:** ele separa porque **5 das 6 órbitas cujo
  tipo de estabilizador é único entre as 29 são exatamente a família B** — e a sexta é a 566.
  A separação repousa inteiramente nessa coincidência de cardinalidade, e é isso que o censo
  quantifica em `13/118.755`.
- **Nota de 2026-10-05 (décima passagem, `RC-T-077-r7` achado 2):** o parecer lê o mesmo censo
  como o eixo de tamanho com um único empate desfeito, e não como "coincidência de
  cardinalidade". A leitura é de mérito e esta passagem não a arbitra; ver §0.8.

### A3 — os três rótulos do estrato 2 que separam nas 29 também separam 5 de 31; o estrato 1 não foi testado nas 36

Bloco 4 da saída: os três rótulos do estrato 2 que separam nas 29 (`E-rep`, `E-ordensStab`,
`E-perfilLocalCanon`) **também separam nas 36**, incluindo as 7 órbitas de comparação
(`102, 103, 224, 479, 491, 517, 547`). Isso responde a pergunta que a montagem mandou fazer: os
três separam 5 de 31, não apenas 5 de 24. Mas o estrato 1 **não é testável** nas 36, porque as
tabelas (A) e (B) não trazem `T_O` nem coeficiente para as 7 — limitação do bundle, registrada,
não contornada.

**Título corrigido em 2026-09-10 (devolução formal `000045`, defeito 1), remedido por mim antes
de editar (papel §9.1).** O título anterior dizia "nenhum rótulo do estrato 2 separa 5 de 31", o
contrário do que o bloco 4 da saída publica (linhas 327-330: `E-rep`, `E-ordensStab` e
`E-perfilLocalCanon`, os três com `separa_tambem_nas_36=true`) e do que o parágrafo acima já
dizia. Conferi por uma rota que não passa pelo censo do módulo: nas duas tabelas do bloco 5
(linhas 336-364, as 29, e 368-374, as 7 de comparação, 36 linhas), testei coluna a coluna se os
valores das 5 da família B são disjuntos dos valores das outras 31 — `rep`, `ordensStab` e
`perfilLocalCanon` dão `true`; `stabOrdem`, `tam` e `grau` dão `false`. O corpo estava certo e não
foi tocado; a segunda metade do título (estrato 1 não testável nas 36) confere com as linhas
325-326 da saída e com §9. Nenhum número mudou.

Registro adicional, medido no bloco 5: entre as 7 de comparação, `|Stab| ≥ 6` valeria também
para a **479** (`|Stab| = 8`) e a **491** (`|Stab| = 16`), o que degrada ainda mais a
quase-regra de A2 no universo de 36.

> **Nota de 2026-10-05 (décima passagem, `RC-T-077-r9` achado 1, `maior`):** o "também separam
> 5 de 31" acima é verdadeiro no binário e vazio para dois dos três rótulos. Segundo o parecer,
> sobre os `C(36,5) = 376.992` quintetos das 36, `E-rep` e `E-perfilLocalCanon` separam todos
> (taxa `1,000e+0`, injetivos também nas 36) e `E-ordensStab` separa 27 (`7,162e-5`). Logo o
> controle 5-contra-31 discrimina **só** para `E-ordensStab`. Números do parecer, não
> reproduzidos nesta passagem (sem remedição, ordem do diretor no evento `000064`); o
> `inconclusivo` não muda. Ver §0.8.

### A4 — 31 dos 104 rótulos são constantes nas 29, e 28 deles são colunas constantes das tabelas de T-053

`primos_presentes`, `status_gate`, `veredito` anti-`R-13`, `divisivel_por_p_menos_5`,
`predicoes_exatas`, `depende_de_massa_all_positive` e outras 22 são **colunas** das tabelas de
T-053 com um único valor nas 29 — as **28** de §3 (saída linhas 62-89, regra "constante nas 29").
Elas ocupam espaço de tabela sem discriminar nada. Os outros **3** rótulos constantes não são
colunas constantes: `A-livres` e `A-coef5` são derivados da tabela (B) — a coluna `livres` e o
coeficiente de índice 5 — que saem constantes neste subconjunto sem que a regra deles o declare
(saída linhas 47 e 54); e `E-eVazio` é função da máscara (§1.1), não coluna de tabela nenhuma —
constante porque nenhuma das 29 tem grafo `E` vazio (coluna `nE` do bloco 5, mínimo 1). Não é
anomalia aritmética; é observação sobre o que as tabelas de T-053 conseguem e não conseguem
distinguir dentro deste subconjunto, e ela vale para as 28 colunas e para os dois derivados de
(B), não para `E-eVazio`.

**Título e corpo corrigidos em 2026-09-10 (devolução formal `000051`, defeito 2), remedido por
mim antes de editar (papel §9.1).** A redação anterior chamava os 31 de "colunas constantes" e
fechava que eles eram observação sobre as tabelas de T-053, contra §3, que conta **28** colunas.
Medido por `node` sobre as funções de rótulo de `L` do módulo exportado, avaliadas nas 29: **31**
constantes — 30 do estrato 1 (28 com a regra "constante nas 29", mais `A-livres` e `A-coef5`) e 1
do estrato 2 (`E-eVazio`). O número 31 estava certo e não mudou.

---

## 7. `R-13` — a linha lida antes de concluir

`fontes-legadas/brain/.research/RETRACTIONS.md` linha 21 e `fontes-legadas/brain/REGISTRY.md`
linha 233, ambos congelados no bundle: `R-13` foi retratada por **erro semântico** — uma relação
que era identidade formal em `Z[p]`, sem conteúdo aritmético, e que sobreviveu a **cinco**
predições cegas out-of-sample com erro zero.

**Coordenada corrigida em 2026-09-08 (devolução formal `000027`, defeito 1), remedida por mim
antes de editar.** A redação anterior citava `legacy/brain/REGISTRY.md` **linha 232**, e as duas
metades estavam erradas. **(i) O número da linha:** na cópia congelada
`bundle/arquivos/fontes-legadas/brain/REGISTRY.md`, `sha256`
`c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26` (conferido por mim, bate com
`prova-contexto.md` linha 20), `awk 'NR==232'` devolve a linha de **`R-12`** ("4ª lei de `C-044`:
`H·T ~ (ln ln X)³`") e `grep -n "R-13"` devolve **233** — a única linha de `R-13` na tabela.
`bundle/instrucoes.md` linha 74 já escrevia `R-13` (linha 233), enquanto as linhas 162 e 165 do
mesmo arquivo escreviam 232: o bundle se contradiz e a entrega copiou o lado errado. **A
contradição do bundle não é conserto desta entrega** e já está na fila como `OP-662`; o que
conserto aqui é a coordenada que **eu** publiquei. **(ii) O prefixo do caminho:** `legacy/` não
existe no disco (`ls -d legacy` na raiz devolve `No such file or directory`); a raiz legada é
`fontes-legadas/`, exatamente como `bundle/instrucoes.md` linhas 594 e 596 já registram no
mapeamento durável. **O que não muda:** `RETRACTIONS.md` linha 21 **é** `R-13` — conferido por
mim na cópia congelada `bundle/arquivos/fontes-legadas/brain/.research/RETRACTIONS.md`, `sha256`
`662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d`, que também bate com
`prova-contexto.md` (linha 22) —, os dois arquivos **estão** de fato congelados no bundle, e a
leitura desta seção sobrevive inteira. Nenhum número medido foi tocado.

Isto é diretamente o eixo desta tarefa, e a leitura muda a conclusão do estrato 1. Os 30 rótulos
derivados de `T_O` separam com fração nula `1,095e-4` — um número que, lido sozinho, pareceria
forte. Ele é exatamente o tipo de número que `R-13` produziu: acerto perfeito de uma relação
que é identidade formal, não fato aritmético. A família B é definida por `T_O = 2|O|(p-4)(p-5)u_C`;
que `T_O`, `W(p)`, `base_usada` e os coeficientes a separem é consequência algébrica dessa
definição, não medição sobre as órbitas. **Não trato a fração pequena do estrato 1 como
evidência.**

---

## 8. Estado de execução, e por que não é `passou` nem `falhou`

**Não é `falhou`.** O critério de morte pede que **nenhum** rótulo particione exatamente.
Trinta e três particionam. O antecedente é falso e o critério não disparou — e, por A1, ele não
podia disparar.

**Não é `passou`.** `passou` significaria que a execução satisfez o critério pré-registrado de
sucesso, que exigia as três coisas juntas: `n_real ≥ 1`, fração nula pequena, e o rótulo não
ser função de `T_O`. A terceira elimina os 30 do estrato 1. A **segunda** também elimina
`E-rep` e `E-perfilLocalCanon`.

**Corrigido em 2026-09-07 (devolução formal `000021`, defeito 1).** A redação anterior
atribuía essa eliminação à **primeira** condição, e a saída congelada diz o contrário: os dois
**separam** o alvo verdadeiro — `saida_analise.txt` linha 251 `E-rep|2|true|118755|118755|1.000e+0`
e linha 252 `E-perfilLocalCanon|2|true|118755|118755|1.000e+0`, terceiro campo `true` —, logo
**passam** `n_real ≥ 1` e compõem o próprio `n_real = 33` (linha 144). A tabela de §5.3 já
imprimia "separa o alvo verdadeiro: **sim**" para ambos, ao lado do texto que dizia o oposto.
Quem os barra é a **segunda** condição, a fração nula: eles separam **todos** os 118.755 alvos,
taxa exata `1,000`, o oposto de "pequena". Conferido por conta própria antes de editar, sobre
os mesmos censos congelados; nenhum número mudou.

> **Nota de 2026-10-05 (décima passagem, `RC-T-077-r8` achado 2):** a leitura da condição 2 que
> elimina `E-rep` e `E-perfilLocalCanon` aqui é a taxa exata **por rótulo**, não uma das leituras
> sobre `L` da tabela abaixo. Sob essa mesma leitura por rótulo, `E-ordensStab` separa 13 dos
> 118.755 alvos, taxa `1,095e-4` (§5.3, tabela de taxa por rótulo). Ver §0.8.

Resta `E-ordensStab`, e **o pré-registro não decide sozinho se a segunda condição o barra: as
cinco linhas da tabela abaixo dão três partições distintas dos 118.755 alvos, duas dizem
"pequena" e uma não, e as duas pré-registradas — o `L` literal (§1) e o estrato 2 (§1.1) — caem
em lados opostos pelo corte que a última coluna usa, que esta entrega não fixa (ver abaixo da
tabela)** — corrigido em 2026-09-09 (devolução formal `000033`, defeito 2) e de novo em
2026-09-10 (devolução formal `000045`, defeito 2), remedido por mim antes de editar (papel §9.1).
A redação de 2026-09-09 contava cinco leituras, duas a favor e três contra, e as três contra são
a mesma partição de 4.592 alvos, medida pelo censo, estimada pelo sorteio e reencontrada pela
redução pós-medição.

Duas redações anteriores caíram aqui, e registro as duas. A de 2026-09-07 escrevia "a segunda
condição o barra também: **3,87 %** dos alvos sorteados também receberiam um separador
estrutural", apoiada no único número que a própria entrega retira logo abaixo como estatística
não comparável ao achado. A de 2026-09-08 corrigiu isso, mas foi longe demais na direção
oposta: escreveu que a condição **não** o barra "sob nenhuma leitura que sobreviva", enumerou
**três** leituras e rotulou a única reprovadora como "`L` reduzido pós-medição" — isto é, como
decisão minha, tomada depois de medir. **Medi os dois lados por `node -e` sobre o módulo que
esta entrega exporta, e o rótulo estava errado:** o conjunto dos alvos com contagem `≥ n_real`
restrita ao estrato 2 (`n_real = 3`) e a união dos 41 rótulos estruturais não vazios têm
**4.592 elementos cada e são o mesmo conjunto**, elemento a elemento (comparação exaustiva,
`idênticos = true`). O lado esquerdo é a leitura **estratificada**, que §1.1 declara *antes* de
medir ("`L` foi partido em dois estratos **antes** de rodar […] o resultado é reportado nos dois
estratos em toda medição abaixo") e que §5.2 já publica na sua própria tabela. E a tabela de
três linhas omitia ainda a fração do estrato 2 no **modelo nulo sorteado obrigatório** do
bundle, `0,0415`, que §5.1 desta mesma entrega publica.

A tabela tem **cinco** linhas e **três** partições. A coluna "partição" diz qual conjunto de
alvos cada linha mede e quem o fixou — contagem corrigida em 2026-09-10 (devolução formal
`000045`, defeito 2); a redação de 2026-09-09 abria esta tabela com "A enumeração honesta tem
**cinco** leituras", contando linhas como leituras:

| leitura de `L` | partição | `n_real` | alvos com contagem `≥ n_real` | fração | fonte congelada | condição 2 |
|---|---|---|---|---|---|---|
| `L` literal do pré-registro, 104 rótulos — censo exato | **P1**, pré-registrada (§1) | 33 | 1 de 118.755 | `8,421e-6` | `saida_analise.txt` linha 246, `todos\|33\|2.04146\|33\|1\|8.421e-6` | **satisfeita** |
| **estrato 2 do pré-registro (§1.1), 43 estruturais — censo exato** | **P2**, pré-registrada (§1.1) | **3** | **4.592 de 118.755** | **`3,867e-2`** | `saida_analise.txt` linha 248, `2_estrutural\|3\|2.04002\|9\|4592\|3.867e-2`; §5.2 | **não satisfeita** |
| estrato 2 do pré-registro (§1.1), 43 estruturais — nulo sorteado obrigatório, 2.000 alvos | P2, **estimada** por sorteio | 3 | 83 de 2.000 (recomposto de `0,0415 × 2.000`; a saída publica a fração, não a contagem) | `0,0415` | `saida_analise.txt` linha 191, `2_estrutural\|3\|2.043\|0.210\|2\|4\|0.0415`; §5.1 | não satisfeita |
| `L` reduzido pós-medição, 41 estruturais — censo exato | P2, **reencontrada** pós-medição | 1 | 4.592 de 118.755 | `3,867e-2` | linhas 313-316 | não satisfeita |
| união restrita a censo `≤ 13`, 21 rótulos | **P3**, pós-medição (§5.3) | 1 | 38 de 118.755 | `3,200e-4` | §5.3, bloco regenerável | **satisfeita** |

**As linhas 2 e 4 são o mesmo conjunto de 4.592 alvos**, medido pelos dois caminhos: a linha 4
não é uma leitura a mais, é a mesma partição alcançada por uma redução pós-medição de `L`. O que
o defeito da redação anterior escondia é que **não é preciso reduzir `L` para chegar a esse
número** — a estratificação de §1.1 já chega, e ela é pré-registrada. **A linha 3 também não é
uma partição a mais:** é a estimativa por sorteio da fração exata da linha 2 — `83/2.000 =
0,0415` contra `4.592/118.755 = 0,038668`, a `0,66` desvio-padrão binomial dela, com
`n = 2.000`. Os três conjuntos são distintos e encaixados — o de 1 alvo (o verdadeiro) dentro do
de 38, o de 38 dentro do de 4.592 —, medido por mim nesta volta por `node -e` sobre
`alvosPorRotulo` do módulo exportado.

**O corte de "pequena" que a última coluna usa não é fixado por esta entrega**, e a contagem por
partição não o fixa: é o eixo que `OP-686` registra e que `RC-T-077-r3` e `-r5` (achado 3) medem.
A coluna separa `3,200e-4` de `3,867e-2`; sob um corte de `0,05`, por exemplo, `3,867e-2` e
`0,0415` também sairiam "pequena". Declaro a dependência em vez de escolher o corte depois de ver
as frações.

**O que eu afirmo e o que eu não afirmo.** Não digo qual leitura governa a condição 2: o
pré-registro autoriza tanto o `L` literal (§1) quanto a estratificação (§1.1), e, sob o corte
que a coluna usa, as duas dão respostas opostas — sob corte acima de `0,0415` dariam a mesma. Essa ambiguidade é do instrumento, não do dado, e já está registrada como
`OP-653`. **Nenhum número mudou, nenhum artefato pinado foi tocado, e o veredito `inconclusivo`
não cai** — e, sob o corte que a coluna usa, não cai sob nenhuma das três partições (sob corte
acima de `0,0415`, ver o parágrafo logo depois deste). **Corrigido em 2026-09-09 (devolução formal
`000039`, defeito 2), remedido por mim antes de editar (papel §9.1):** a redação anterior dava a
razão errada, escrevendo que "as três pernas que o sustentam (§0.2) **não dependem de qual delas
vença**". Dependem. A perna **1** — a barra degenerada — é propriedade da leitura **literal** e de
mais nenhuma: na linha 246 `max_exato = 33 = n_real` alcançado por **1** alvo, mas na linha 248
`max_exato = 9` contra `n_real = 3` com **4.592** alvos, e na linha 191 são **83** de 2.000; e o
mecanismo que a perna 1 invoca — 30 dos 33 rótulos de `n_real` são funções de `T_O` — não existe
no estrato 2, cujos 3 rótulos têm **zero** funções de `T_O` por construção da estratificação
(saída linha 377, `n_real_estrato1=30 n_real_estrato2=3`, e `30 + 3 = 33`). O que a evidência
sustenta, **sob o corte que a coluna da tabela usa**, é uma **disjunção**, não uma independência: nas **duas** partições em que a condição 2 é
satisfeita a barra não pode reprovar (perna 1, sob o `L` literal) ou a leitura é redução
pós-medição (união restrita a censo `≤ 13`); na **única** em que não é — os 4.592 alvos do
estrato 2, medidos pelo censo, estimados pelo sorteio e reencontrados pela redução pós-medição —,
a barra do modelo nulo **reprova** e nem se chega a `passou` (contagem por partição corrigida em
2026-09-10, devolução formal `000045`, defeito 2; a redação de 2026-09-09 escrevia "nas **três**
em que não é"). **As pernas 2 e 3 (§0.2) essas sim valem sob qualquer partição** — `L`
incompleto é propriedade de `L`, e a explicação de contagem pura é propriedade do censo `13` de
`E-ordensStab` —, e são elas que fecham as partições em que a perna 1 não alcança. Este é o mesmo defeito que `RC-T-077-r5` achado 2 mede; medi-o por conta própria contra
a saída congelada antes de editar e não o herdei. O que muda também é que a entrega deixa de
afirmar sobre o pré-registro o contrário do que §5.1 e §5.2 dela mesma publicam.

**Sob um corte acima de `0,0415` a disjunção muda de termo — condição do corte acrescentada em
2026-09-10 (devolução formal `000051`, defeito 4).** A tabela tira "não satisfeita" de P2 pelo
corte da própria coluna, e o parágrafo sob ela declara que esse corte não é fixado: sob `0,05`,
por exemplo, `3,867e-2` e `0,0415` saem "pequena" (e com um corte entre `3,867e-2` e `0,0415` o
censo e o sorteio da **mesma** partição discordariam). Sob esse corte P2 — pré-registrada e não
degenerada — satisfaz a condição 2, e o termo "a barra do modelo nulo reprova" sai da disjunção: o
que resta contra `passou` sob P2 são as pernas 2 e 3 e a própria falta do corte no pré-registro.
Se isso fecha P2 é mérito, aberto em `RC-T-077-r7` (achado 1, partes b e c); não o julgo aqui e
não fixo o corte (`OP-686`). O que esta correção faz é tirar do texto corrente toda afirmação de
que a condição 2 reprova sob P2 **sem** a condição do corte. Nenhum número mudou.

**Esse `3,87 %`, porém, não é a estatística comparável ao achado — corrigido em 2026-09-07
(devolução formal `000021`, defeito 3; `RC-T-077-r2` achado 1, `maior`). A decomposição está
em §5.3 e é computável dos censos já publicados.** A união sobre os 41 estruturais responde
*"algum rótulo estrutural separaria este alvo"*; `E-nAvsNE` sozinho responde por **90,5 %**
dela (4.157 de 4.592) e **não** separa o alvo verdadeiro. Restrita a rótulos tão específicos
quanto o observado — censo `≤ 13`, a taxa exata do próprio `E-ordensStab` —, a fração é
**`3,200e-4`**, `120,8` vezes mais rara (`4.592/38`). O veredito segue `inconclusivo`: o que
cai é a **perna estatística** desta frase, não a conclusão.

**De onde esse `3,87 %` vem, corrigido em 2026-09-07 (achado 3 de `RC-T-077`) — leia §5.3
antes deste parágrafo.** Os **3,87 %** vêm de um `L` reduzido **depois** da medição (41 rótulos
estruturais, sem os dois injetivos, `n_real` recomputado para 1), e não do `L` literal do
pré-registro. **Corrigido em 2026-09-09 (devolução formal `000033`, defeito 2):** essa é uma
origem do número, não a única — o **mesmo conjunto de 4.592 alvos** sai também do estrato 2 da
estratificação **pré-registrada** de §1.1, com `n_real = 3` e sem reduzir `L` (§5.2, saída linha
248; medido por mim, `idênticos = true`). Dizer que os `3,87 %` são de origem pós-medição, e só
disso, é o que a tabela de §8 acima corrige. Sobre o `L` literal — 104 rótulos, `n_real = 33` — a fração é `8,421e-6`,
**pequena**, e a condição 4 do bundle **não dispara**; sob essa leitura as três condições de §1
seriam satisfeitas por `E-ordensStab`. **Condição do corte acrescentada em 2026-09-11 (devolução
formal `000057`, defeito 1):** a redação anterior escrevia aqui "**e só sob ela**", o que este mesmo
parágrafo desmente duas frases abaixo — sob corte acima de `0,0415` a condição 2 é satisfeita
**também** sob P2, logo o `L` literal não é a única leitura em que as três condições sairiam
satisfeitas. A exclusividade vale **apenas** sob o corte que a coluna da tabela usa (entre
`3,200e-4` e `3,867e-2`), que nenhuma fonte desta entrega fixa (`OP-686`). **Corrigido em 2026-09-09 (devolução
formal `000033`, defeito 2):** a redação anterior tirava daqui uma consequência sobre *o*
pré-registro, no singular, e o pré-registro tem duas leituras — sob a estratificação de §1.1,
também pré-registrada, a condição 2 **não** é satisfeita **sob o corte que a coluna da tabela
usa**, pelo censo exato (`3,867e-2`, §5.2) e pelo nulo sorteado obrigatório (`0,0415`, §5.1); sob
corte acima de `0,0415` seria (condição acrescentada em 2026-09-10, devolução formal `000051`,
defeito 4). A tabela acima traz as cinco linhas e as três partições. Não troco o veredito por isso, e §5.3 mede por quê: com
`max_exato = 33 = n_real` e a média em `2,04`, o único alvo dos 118.755 que alcança o limiar é
o próprio alvo verdadeiro, porque 30 dos 33 rótulos que compõem `n_real` são funções de `T_O`,
que **define** a família B. O teste literal não pode reprovar, logo aprovar nele não é
evidência.

**Em que o `inconclusivo` se apoia — corrigido em 2026-09-08 (devolução formal `000027`,
defeito 2).** A redação anterior fechava dizendo que `inconclusivo` "fica declaradamente apoiado
numa decisão minha, pós-medição, e não na letra da regra" — e essa decisão pós-medição é a
redução de `L` de 104 para 41, cujo produto é o `3,867e-2` que o parágrafo anterior retira. O
veredito ficava pendurado no apoio já retirado. Ele não precisa desse apoio: as três pernas que
o sustentam são medidas nesta entrega e **nenhuma delas depende do `3,867e-2`**.

1. **O critério de sucesso pré-registrado é degenerado — não pode reprovar.** É a medição do
   parágrafo acima e de §5.3: `max_exato = 33 = n_real` (linha 246 da saída), alcançado por
   **um** alvo dos 118.755, que é o próprio alvo verdadeiro (linha 241), porque 30 dos 33
   rótulos que compõem `n_real` são funções de `T_O`, que **define** a família B. Passar num
   teste que nenhum sorteio pode reprovar não é evidência de estrutura — mesma classe que
   `OP-235` nomeia, agora do lado do critério de sucesso. **Esta é a perna principal**, e ela
   sobrevive inteira à retirada do `3,867e-2`. **Escopo, corrigido em 2026-09-09 (devolução
   formal `000039`, defeito 2):** esta perna é propriedade da leitura **literal** de `L` e de mais
   nenhuma, e digo isso onde ela é enunciada em vez de deixar o leitor descobrir em §8. Sob o
   estrato 2 pré-registrado a barra **não** é degenerada — `n_real = 3` e `max_exato = 9`, com
   4.592 dos 118.755 alcançando o limiar (linha 248) e 83 de 2.000 no nulo sorteado (linha 191) —
   e o mecanismo aqui invocado não existe ali: os 30 rótulos que são funções de `T_O` estão
   **todos** no estrato 1 (linha 377, `n_real_estrato1=30 n_real_estrato2=3`; `30 + 3 = 33`),
   logo os 3 do estrato 2 têm **zero**. Sob essa partição — medida pelo censo e estimada pelo
   sorteio — o que impede `passou` não é esta perna: é que, **sob o corte que a coluna da tabela
   acima usa**, a condição 2 **reprova** (corrigido em 2026-09-10, devolução formal `000045`,
   defeito 2: a redação anterior escrevia "sob essas três leituras"; condição do corte
   acrescentada no mesmo dia, devolução formal `000051`, defeito 4). Sob corte acima de `0,0415`
   ela não reprova, e contra `passou` sob P2 sobram as pernas 2 e 3 — o parágrafo sobre esse corte,
   depois da disjunção, diz o que isso deixa em aberto. As pernas 2 e 3 abaixo não têm essa
   dependência;
2. **`L` é declaradamente incompleto** (§3.1): ficaram de fora os invariantes do estabilizador
   como grupo abstrato além da ordem e do multiconjunto de ordens de elemento — e é exatamente
   nessa vizinhança que mora o único rótulo estrutural que separa. Um `L` que não esgota não
   autoriza `passou` nem dispara o critério de morte, que fala em "esgotados os rótulos";
3. **a separação sobrevivente tem explicação de contagem pura** (§5, A2): a `566` é obstrução
   única num eixo só, e o separador que sobrevive, `E-ordensStab`, separa porque **5 das 6
   órbitas cujo tipo de estabilizador é único entre as 29 são exatamente a família B** — a sexta
   é a `566` —, o que o censo `13 = 1 + C(6,5) + 6` quantifica (saída linha 268; §5.2, §5.3 e
   §6/A2). A separação repousa numa coincidência de cardinalidade, não em mecanismo demonstrado.
   **Corrigido em 2026-09-09 (devolução formal `000033`, defeito 3), remedido por mim antes de
   editar (papel §9.1):** a redação anterior citava aqui o censo `9` e a taxa `7,579e-5` de
   `E-tamanho` e `E-stabOrdem`, e medi por `node -e` sobre `alvosPorRotulo` que **nenhum dos dois
   separa o alvo verdadeiro** (`separa_alvo_verdadeiro = false` para ambos; `true` só para
   `E-ordensStab`, censo `13`, taxa `1,095e-4`) — a saída congelada diz o mesmo nas linhas 268 a
   270. O censo citado era de dois rótulos que **falham** a partição, para explicar a separação
   que **sobreviveu**; a igualdade `E-tamanho` = `E-stabOrdem` continua correta e continua onde
   pertence, que é a leitura de A2 (§6), sobre a identidade de eixos.
   **Nota de 2026-10-05 (décima passagem, `RC-T-077-r7` achado 2):** "coincidência de
   cardinalidade" é contestada pelo parecer, que lê o censo como o eixo de tamanho com um único
   empate desfeito; leitura de mérito, não arbitrada aqui (§0.8).

Nenhuma das três é decisão pós-medição sobre o instrumento: são propriedades do que foi medido.
`inconclusivo` fica, apoiado nelas.

**É `inconclusivo`**, e a pergunta da `tarefa.md` fica onde estava: *o que separa a família A da
família B não está medido*. O que esta rodada acrescenta é que agora se sabe **por que** não
está, e o que exatamente teria de ser feito diferente:

1. `|O|` e grau não separam — **reconferência sobre a mesma implementação congelada** de T-075
   (§4). Corrigido em 2026-09-07 (achado 4 de `RC-T-077`, `menor`): a redação anterior dizia
   "medição independente da de T-075", e não é. O item (I) do bundle é
   `gate_orbitas_s1_311.js` **verbatim** — o mesmo código que produziu as tabelas de T-053 e a
   medição de T-075. Reconstruir as órbitas com ele e concordar com a coluna `tamanho_orbita`
   da tabela (A) é autoconsistência de **uma** implementação, e não exclui artefato de
   implementação comum às duas. O fato afirmado sobrevive — `RC-T-077` reimplementou a
   enumeração e o estabilizador por conta própria e obteve `divergencias tamanho vs CSV: 0` —,
   mas essa independência é do parecer, não desta entrega, e a palavra tinha de mudar;
2. dos 43 rótulos estruturais, **37** não separam **nenhum dos 2.000 nulos sorteados** — a lista
   da linha 233 da saída tem 68 rótulos, **31** `A-` e **37** `E-` (§4) —; `E-grau` e
   `E-tamanho`, do item 1, estão entre os 37, logo são **35** além dele. No censo dos 118.755 os
   mudos são **46 de 104** (linha 309). Corrigido em 2026-09-10 (devolução formal `000051`,
   defeito 1), remedido por mim antes de editar: a redação anterior escrevia "mais 39", e nenhuma
   leitura da linha 233 dá 39;
3. o único candidato estrutural não vazio é o **tipo de estabilizador**, e a única órbita que o
   força a ser tão fino quanto o multiconjunto de ordens de elemento é a **566** (A2). Corrigido
   em 2026-09-07 (achado 1 de `RC-T-077`, `maior`): a 566 é obstrução única **num eixo só**, e
   não em dois — `|Stab| = 48/|O|` é o mesmo eixo de `|O|` reescrito pelo teorema
   órbita-estabilizador, e `E-tamanho` e `E-stabOrdem` têm censo e taxa exata idênticos
   (`9`, `7,579e-5`). A novidade está **só** na refinação por multiconjunto de ordens de
   elemento, que é o que separa a 28 da 566;
4. o critério de morte, como escrito, não pode disparar (A1) — e §5.3 mede que **o critério de
   sucesso literal também não pode reprovar**, pela mesma anatomia, com o limiar `n_real = 33`
   atingido só pelo alvo verdadeiro.

---

## 9. Limitações e o que ficou fora

- **A base do objeto está `em_revisao` e tem parecer aberto contra si.** Todo `T_O`, todo
  coeficiente e a própria partição 24/5 vêm da `outbox/` de T-053, que não está concluída:
  veredito próprio `inconclusivo` e `RC-T-053` **aberta**, severidade `maior`. Se a enumeração
  de T-053 cair, esta tarefa cai junto. Declarado conforme o CONFLITO 1 da montagem.

  > **Errata datada de 2026-09-07** — o parágrafo acima descreve o estado do mundo em
  > 2026-08-20 e fica como está, porque registro datado não se reescreve. O que mudou desde
  > então, medido na remontagem desta rodada e registrado em
  > `bundle/prova-contexto.md`: `T-053` está **`concluida`** e `T-075` também; `RC-T-053`
  > (`maior`) está **`resolvida`**. **A parede do CONFLITO 1 caiu.** Duas ressalvas que
  > seguem de pé, e ambas são declaradas em vez de silenciadas: (a) existe um segundo parecer,
  > `RC-T-053-r2`, severidade `menor`, estado `aberta`; (b) o veredito de T-053 mudou de
  > `inconclusivo` para `passou` na volta de conserto de 2026-08-26, e isso é mudança de
  > **leitura** do critério pré-registrado dela, não de medição. **Nada disso move um número
  > desta entrega**, e a razão é medida, não presumida: os oito blocos de dados verbatim do
  > bundle (A–H) e os três de código e saída (I, L, M) foram reconferidos linha a linha contra
  > os CSV e o código vivos da outbox de T-053 e reproduzem com **zero** linhas ausentes; os
  > dados embutidos em `outbox/codigo/analise.js` foram cruzados com as mesmas fontes vivas
  > (29 linhas de `TAB_A`, 29 de `TAB_B`, 36 de `TAB_C`) com **zero divergências**; e
  > `node outbox/codigo/analise.js` reexecutado hoje (`node v26.7.0`, exit 0) devolve saída
  > **byte a byte idêntica** a `outbox/tabelas/saida_analise.txt` (`diff` vazio, 0 linhas
  > `FALHA`). A dependência muda de texto; o resultado, não.
- **`L` não é completo**, e a classe que ficou de fora é nomeada em §3.1. A lacuna (b) —
  invariantes do estabilizador como grupo abstrato — é a que mais importa, porque o único
  candidato estrutural mora nela.
- **O estrato 1 não é testável nas 36** (A3): o bundle não traz `T_O` para as 7 de comparação.
- **Não reenumerei nada de T-053 nem recalculei `T_O`.** Reconstruí o universo de órbitas a
  partir do código congelado (item I) — o que é conferência, não recálculo — e tomei os `T_O`
  como dados, conforme as `instrucoes.md`.
- **Não cruzei os dois universos de órbita** (CONFLITO 2): `rep 221` do universo de 512 máscaras
  do lab legado é objeto diferente de `orbita 221` daqui. As duas provas congeladas
  (`STV-PROVA-ORBITAS-4-2-POLINOMIAIS`, `STV-PROVA-ORBITAS-4-2-U`) classificam órbita por
  presença de `u` na forma fechada, que é precedente de **método** e não de resultado; não
  promovem nada e não foram usadas como fonte de rótulo.
- **O portão de precedência foi corrido pela montagem, não por mim**, e mede símbolo e não forma
  (`OP-247`, aberta). Ausência de precedente não é originalidade, e não a trato assim.
- **Nada aqui é claim.** Não promovi, não integrei, não escrevi em `obsidian/`.

---

## 10. Propostas

Em `outbox/propostas.md`, para o revisor confirmar ou recusar. Não julgo o que propus.

As cinco de 2026-08-20 já foram decididas por `agente-3` (`T-078` criada; 1, 2 e 5
encaminhadas e hoje `OP-258`, `OP-259` e `OP-260`; a 4 recusada, não selecionada — e não a
reabro, porque proposta recusada não volta para discussão nesta tarefa). Esta volta acrescenta
**uma**, a de número 6: *a condição 4 do modelo nulo não pode reprovar quando `n_real` é
inflado por rótulos circulares*. Ela é irmã de `OP-235`/`OP-258` pela classe (ramo de critério
inalcançável por construção) mas fica do lado do critério de **sucesso**, e é distinta de
`OP-259`, que mede contaminação do **nulo** por rótulo injetivo e não inflação do **limiar** por
rótulo circular. Deixo as duas nomeadas lado a lado para que quem decidir possa fundir se
julgar que é a mesma coisa — não decido isso.

E a de número **7**, que não é sobre ciência e sim sobre o sinal de encerramento:
`npm run research:preflight` rodado ao fim desta rodada devolve `[RESEARCH] FALHOU (1 erro(s))`
— `research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4`.
**Não é meu e não conserto** (contrato de despertar §6): o dossiê foi criado e commitado em
2026-09-06 (`cbb821fd`), está limpo na árvore de trabalho, e `T-077` não escreve em
`research/evidencias/`. Registro em vez de calar. Na mesma corrida há dois **avisos**, também
alheios: `research/migracao/propriedade.md` e
`research/revisoes/RC-T-159-r3-…md` mudaram fora do protocolo.

> **Nota de 2026-10-05 (décima passagem, `RC-T-077-r2` achado 4):** a proposta 7 foi recusada
> por duplicata — o achado já estava registrado em `OP-636` (2026-09-06, origem `T-108`), segundo
> o parecer. "Registro em vez de calar" fica como registro datado. A proposta nova desta passagem
> é a 9; ver §0.8.

---

## 11. A estrutura abstrata deste resultado se aplica a outra frente? (papel §8)

**Sim**, e a estrutura é esta: *um teste de significância cujo limiar é calculado a partir do
próprio alvo que ele deveria checar deixa de poder reprovar quando parte dos preditores é
função da grandeza que define o alvo.* Aqui o limiar é `n_real = 33`, 30 dos 33 preditores são
funções de `T_O`, `T_O` define a família B, e o único dos 118.755 alvos que alcança o limiar é
o verdadeiro — a fração sai `1/118.755` independentemente do que a varredura tivesse achado.

**Frentes candidatas dentro deste projeto**, todas com o mesmo formato "varredura de muitos
rótulos contra um alvo fixo, com controle por embaralhamento do alvo":

- `T-078` (o estabilizador como subgrupo), que herda o desenho de varredura desta tarefa e cujo
  critério de morte já pede taxa exata **por rótulo** em vez de agregado — se essa formulação
  se mantiver, ela é imune por construção, e vale conferir se ela se mantém;
- as varreduras de candidato de `T-050` e `T-053`, onde o nulo de emparelhamento tem a mesma
  forma agregada.

**Custo real de testar:** baixo, e é aritmético — para cada varredura já entregue, recomputar a
fração usando `n_real` restrito ao estrato não circular, ou publicar a taxa exata por rótulo. O
dado necessário já está nas saídas congeladas dessas tarefas; não exige reenumerar nada.

**Risco de falsa analogia, declarado:** o defeito só existe quando `L` mistura preditores
circulares com preditores independentes **e** o teste agrega sobre `L` inteiro. Uma varredura
cujo `L` seja inteiramente independente do alvo não sofre disso, e um teste que já reporte por
rótulo também não. Transferência gera hipótese, não prova — não afirmo que as frentes acima
tenham o defeito, afirmo que têm o formato onde ele cabe e que a checagem é barata.
