---
id: T-044-resultado
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-16
atualizado_em: 2026-08-16
tarefa_id: T-044
papel: agente-cientifico
ator: agente-3
bundle_id: bundle:31a567e0-7ab9-47ad-8293-b996240a02fa
tipo_enunciado: resultado_negativo
estado_epistemico: apoiado
estado_execucao: passou
rigor: R2
originalidade: nao_avaliada
desenho_estudo: verificacao_exaustiva
fase_estudo: confirmatorio
---

# T-044 — a coluna Motivo de `R-06`: fecha pelo ramo (iii), e a evidencia disponivel nao sustenta nenhuma das tres causas declaradas

**Veredito em uma linha.** Fecho pelo **ramo (iii)** do criterio de morte: nenhum script ou log
que produza `5.38M` foi localizado, e as duas fontes congeladas que poderiam abrigar a troca de
logaritmo **nao derivam contagem de logaritmo nenhum** — em `sonda_rh_janela.cpp` e
`sonda_rh_ultra.cpp` a contagem sai do crivo, e `log()` so aparece no fit assintotico. Logo o
ramo (i) nao tem lastro e o ramo (ii) **tambem nao**: nem o mecanismo que `P-018` propoe esta
instanciado nos programas do bundle. A coluna Motivo so pode afirmar *causa indeterminada*.

Nao promovo, nao retrato, nao reclassifico e nao acuso. `5.38M` continua retratado por este
documento. `R-06` continua retratada.

---

## 0. Universo medido, e universo nao medido

**Universo medido:** os **41 arquivos** congelados em `research/tarefas/T-044/bundle/arquivos/`,
com os 11 `sha256` que uso reconferidos um a um contra `bundle/prova-contexto.md` (§1), **mais
uma computacao propria** executada nesta rodada (§5, programa no Apendice).

**Universo NAO medido — enumerado, nao implicito:**

| nao medido | por que |
|---|---|
| o repositorio fora do bundle | proibido pelo papel (§10) e pelo briefing (§3). A varredura e do montador; eu a **julgo** (§7), nao a refaco |
| `obsidian/data/brain.db`, `index.html`, `data/graph.json` | fora do bundle. Onde os cito, e sempre citando `P-018`, nunca leitura propria |
| o historico do Git | fora do bundle. A arqueologia esta na §6 do briefing e entra aqui como **medicao do montador**, nao minha |
| o artefato de "Aceleracao" a que `README.md:207` se refere | **nao esta no bundle.** Ver §2.3 — e por isso que a terceira redacao nao pode ser avaliada no merito |
| o programa que gerou a linha `10⁶` de `resultado_sonda_rh_janela.md` | ver §6: a linha nao e reproduzivel pelo codigo congelado, e o codigo que a produziu nao esta aqui |
| se houve ou nao ma conduta | fora de qualquer medicao possivel neste bundle, e fora do meu papel |

**Limite do que este documento afirma.** Onde escrevo *"nao existe"*, leia sempre *"nao aparece
em nenhuma das 41 fontes congeladas"*. Onde escrevo *"nao sustenta"*, leia *"a evidencia
disponivel nao a sustenta"* — nao *"e falso"*, e em particular **nao** *"houve inocencia"* nem
*"houve culpa"*.

---

## 1. Aceite (papel §1)

Conferi com `sha256sum` as 11 fontes que uso, contra `bundle/prova-contexto.md`: **11/11
conferem** — os dois `.cpp` (`90f863ab…`, `eb911f7a…`), os dois `resultado_sonda_rh_*`
(`746576c1…`, `e0c3e772…`), `RETRACTIONS.md` (`662e222b…`), `REGISTRY.md` (`6b62cde3…`),
`README.md` (`1d12a42a…`), `revisao_completa.md` (`bb822e0a…`), `P-018` (`a81b626e…`),
`T-033-resultado` (`bd8c7c80…`) e `REV-T-033` (`3ab7a20c…`).

Objetivo unico, criterio de morte presente e com os tres ramos explicitos, outbox declarada
(`resultado.md`, `propostas.md`). **Aceito.**

---

## 2. As tres redacoes, verbatim, e sobre que objeto cada uma fala (criterio 1)

### 2.1 O ledger — `RETRACTIONS.md:9` e `REGISTRY.md:225`

    R-06 | mai/2026 | "5.38M primos em 10¹²" | Fabricado — correto: 3.62M

— `obsidian/brain/.research/RETRACTIONS.md:9`

    | R-06 | "5.38M primos em 10¹²" | mai | Fabricado — correto: 3.62M | — |

— `obsidian/brain/REGISTRY.md:225` (coluna Evidencia em `—`)

**Objeto: ambiguo, e internamente incoerente.** A frase *"primos em 10¹²"* le como **contagem
cumulativa**, isto e `π(10¹²)`. Mas o valor que a propria linha declara correto — `3.62M` — nao
e `π(10¹²)`: e `π` numa **janela de 10⁸ centrada em 10¹²**. Medi a janela (§5): **3.619.576**,
que arredonda para `3.62M`. Se o objeto fosse cumulativo, a linha estaria dizendo que o valor
correto de `π(10¹²)` e 3,62 milhoes, quando `P-018` §2.1 registra `π(10¹²) = 37.607.912.018` —
quatro ordens de magnitude acima. **A linha do ledger nao e consistente com nenhuma leitura
unica de objeto**: o enunciado retratado le como cumulativo, e a correcao e de janela.

### 2.2 A terceira redacao — `revisao_completa.md:206`

    | "5.38M primos em 10¹²" | Fabricado — correto: **3.62M** (auditado)                             |

— `obsidian/brain/pesquisas/ponte_mat_cs/revisao_completa.md:206`

**Objeto: o mesmo do ledger**, com a mesma ambiguidade. O acrescimo material e a palavra
`(auditado)`, que **afirma uma auditoria**. Nenhuma das 41 fontes congeladas documenta essa
auditoria: nao ha relatorio, log, data, autor nem metodo. Registro o fato, e nao concluo dele
que a auditoria nao ocorreu — concluo que **ela nao esta no universo medido**.

### 2.3 `README.md:207` — outro objeto e outro mecanismo

    | 6 | "Aceleração obteve 5.38M primos filtrados nos primeiros $10^{12}$" | Contagem inválida devido a sobreposição CRT local. O valor correto e revisado foi **3.62M**. |

— `obsidian/brain/README.md:207`

**Objeto: candidatos sobreviventes de um filtro** (*primos filtrados*), produzidos por um
artefato de **"Aceleração"** — nao `π`, nem cumulativo nem em janela. E um **terceiro objeto**, e
o artefato que o produziria **nao esta no bundle**. Nao posso avaliar o mecanismo que essa linha
nomeia, e digo isso em vez de o julgar por analogia.

O que **posso** dizer, e limito-me a isso: `sobreposicao CRT local` nao descreve nenhum estagio
dos dois programas congelados. Ambos sao crivos segmentados com roda `mod 30`
(`RES[8]={1,7,11,13,17,19,23,29}`, `sonda_rh_janela.cpp:21`), sem estagio de candidatos
filtrados cuja sobreposicao pudesse inflar contagem: a marcacao e num bitset, e marcar duas
vezes o mesmo composto nao o conta duas vezes. **Isso nao refuta a linha do README** — ela fala
de outro artefato. Refuta apenas a tentacao de transportar o mecanismo dela para estes dois.

### 2.4 As tres sao mutuamente compativeis? **Nao.**

| # | fonte | objeto | mecanismo declarado |
|---|---|---|---|
| 1 | `RETRACTIONS.md:9`, `REGISTRY.md:225` | enunciado le como `π` cumulativo; a correcao e `π` em janela de 10⁸ | **fabricacao** (ma conduta) |
| 2 | `revisao_completa.md:206` | idem #1 | **fabricacao**, mais afirmacao de auditoria nao documentada |
| 3 | `README.md:207` | **candidatos filtrados** de um artefato de "Aceleracao", ausente do bundle | **sobreposicao CRT local** (defeito de algoritmo) |

Fabricacao e defeito de algoritmo sao **causas materialmente distintas para o mesmo fato**, e os
objetos tambem divergem. As tres nao podem ser todas verdadeiras. E nenhuma das tres traz
evidencia: `REGISTRY.md:225` tem a coluna Evidencia literalmente em `—`, e nem `RETRACTIONS.md`
nem `README.md` nem `revisao_completa.md` citam script, log ou data de execucao.

---

## 3. Qual logaritmo cada `.cpp` usa, e para que (criterio 2)

**`sonda_rh_janela.cpp` — a contagem nao passa por logaritmo.**

- a coluna `pi_janela` e impressa em `:156-158` como `(int)primes.size()`, onde `primes` vem de
  `sieve_window(lo, actual_window, small_primes)` (`:139`), um **crivo segmentado** com roda
  `mod 30` (`:31-79`). Nenhum logaritmo participa;
- `log()` aparece em **quatro** lugares, todos dentro dos modelos de fit assintotico: `:179`
  (`pred = L - a/log(x)`, Modelo 1), `:191` (extrapolacao do Modelo 1), `:227`
  (`pred = L - a/log(log(x))`, Modelo 4) e `:239` (extrapolacao do Modelo 4). O Modelo 3 usa
  `pow(...,-alpha)` (`:203`, `:216`), nao `log`;
- `sqrt()` aparece em `:109` (limite do crivo base) e em `:185`, `:210`, `:233` (RMSE). Nao e
  logaritmo e nao toca a contagem.

**`sonda_rh_ultra.cpp` — identico na estrutura.**

- a coluna `pi_janela` e `gs.n_primes` (`:193`), incrementado uma vez por primo sobrevivente do
  crivo (`:74`), dentro de `sieve_and_measure` (`:37-87`);
- `log()` aparece em `:209`, `:216`, `:225`, `:230`, `:231` — **todos** no fit `R vs 1/ln(x)` e
  nas extrapolacoes. `sqrt()` em `:100` e `:219`.

**Confirmo a leitura da §6 do briefing** (*"`pi_janela` vem de `sieve_window(...)`; `log()` so
nos modelos de fit"*) e a estendo ao `ultra.cpp`, que o briefing nao detalhava.

**Consequencia que muda o desenho do problema, e que nem `OP-032` nem `P-018` nomeiam.** A
hipotese de `P-018` §2.2 — *"usar o log da JANELA em vez do log do CENTRO"* — exige um programa
que **derive uma contagem de um logaritmo**, isto e, que calcule algo da forma `10⁸/ln(·)`.
**Nenhum dos dois programas congelados tem esse caminho de codigo.** Eles contam primos; nunca
estimam contagem. Se a troca de logaritmo ocorreu, ela **nao pode ter ocorrido dentro destes
dois programas** — teria de ter ocorrido em prosa, em conta de cabeca, ou num terceiro artefato
ausente do bundle.

Isso nao mata a hipotese do erro honesto. **Mata a possibilidade de fecha-la pelo ramo (ii)
usando estas fontes**, que era a rota que o criterio de morte previa.

---

## 4. A aritmetica recomputada (criterio 3)

Programa no Apendice, `node`, `Math.log` (double IEEE-754). Cada valor vem do bloco
`=== ARITMETICA ===` da saida.

| quantidade | valor recomputado | `P-018` §2.1-2.2 | `T-033-resultado` §2.3 | confere? |
|---|---|---|---|---|
| `ln(10¹²)` | `27,631021116` | — | — | — |
| `ln(10⁸)` | `18,420680744` | — | — | — |
| `10⁸/ln(10¹²)` | `3.619.120,7` (`3,6191M`) | `3.619M` | `3,619M` | **sim** |
| `10⁸/ln(10⁸)` | `5.428.681,0` (`5,4287M`) | `5.429M` | `5,429M` | **sim** |
| `5,38/3,62` | `1,486188` | `1,486` | `1,4862` | **sim** |
| `ln(10¹²)/ln(10⁸)` | `1,500000` | `1,500` | `1,5000` | **sim** |

Derivados, com a quantidade nomeada (papel §6):

- **desvio relativo de `5,4287M` a `5,38M`**, tomando `5,38M` como referencia:
  `(5,428681 − 5,38)/5,38 = +0,905 %` → `0,905` pontos percentuais. `P-018` §2.2 reporta `0,9%`;
  `T-033-resultado` §2.3 reporta `0,90 pontos percentuais`. **Confere com os dois**;
- **desvio relativo da razao observada a razao prevista**, tomando `1,5` como referencia:
  `(1,486188 − 1,5)/1,5 = −0,921 %` → `0,921` pontos percentuais. `T-033-resultado` §2.3 reporta
  `gap de 0,92 pontos percentuais`. **Confere.**

`ln(10¹²)/ln(10⁸) = 12/8 = 1,5` e **exato** por construcao (razao de logaritmos de mesma base), e
nao um valor ajustado — registro porque um `1,500000` que sai exato costuma parecer suspeito, e
aqui e trivialmente exato.

**Toda a aritmetica de `P-018` §2.1-2.2 e de `T-033-resultado` §2.3 confere.** O que nao se
sustenta e a inferencia pendurada nela — §5 e §7.

---

## 5. Medicao propria: as linhas da tabela sao contagens reais? (adicao ao escopo, declarada)

**Declaro a extensao antes do resultado.** O briefing §2 autoriza *recomputar a aritmetica* e
*ler os `.cpp`*; nao pede contagem propria. Rodei uma assim mesmo, porque o criterio 4 pede o
ramo do criterio de morte e o criterio 6 pede o limite do que afirmo, e sem saber se `3.62M` e
**medicao** ou **estimativa** eu nao conseguia declarar nenhum dos dois com lastro. `P-018` §2.1
escreve *"`10⁸/ln(10¹²) = 3.619M` ✓ bate com o medido"* — isso confronta o medido com a
**aproximacao do TNP**, nao com uma contagem. **O revisor pode descontar esta secao inteira**:
nenhum dos criterios 1-4 depende dela, e o ramo (iii) da §8 fecha sem ela.

**Ground truth primeiro (papel §3), no output e nao em teste separado.** O programa confere
tabela conhecida antes de produzir qualquer numero novo, **com a mesma base de crivo** usada
depois:

    pi(1e6) = 78498      esperado 78498      OK
    pi(1e8) = 5761455    esperado 5761455    OK
    pi(1e9) = 50847534   esperado 50847534   OK

E o metodo de janela e validado por **rota independente** (contagem direta na janela × diferenca
de duas contagens cumulativas):

    pi(1.5e8) - pi(5e7) = 8444396 - 3001134 = 5443262    (janela direta: 5443262)

⚠️ **Registro um erro meu, porque silencia-lo seria o defeito que o papel §7 proibe.** A primeira
execucao usou base de crivo ate `10⁵`, insuficiente para a janela em `10¹²` (precisa ate
`√(10¹²+5·10⁷) ≈ 10⁶`), e devolveu `4,8350M` para aquela janela. O ground truth inicial **nao
pegou o erro**, porque `π(10⁶)`, `π(10⁷)` e `π(10⁸)` sao todos verificaveis com base `10⁵`.
Corrigi a base para `10⁶+100` e **reexecutei o ground truth com a base corrigida**, incluindo
`π(10⁹)`, que exercita o regime da base grande. Os numeros abaixo sao os da execucao corrigida.
A licao cabe numa linha: *ground truth so cobre o regime que ele exercita*.

**Resultado — contagem exata de `π` nas janelas da regra do codigo congelado
(`lo = centro − 5·10⁷`, largura `10⁸`; `sonda_rh_janela.cpp:134` e `:105`):**

| janela | contagem exata minha | linha da tabela congelada | confere? |
|---|--:|---|---|
| `[5·10⁷ , 1,5·10⁸)` (centro `10⁸`) | **5.443.262** (`5,4433M`) | `resultado_sonda_rh_janela.md:15` declara `5.44M` | **sim** |
| `[10¹²−5·10⁷ , 10¹²+5·10⁷)` (centro `10¹²`) | **3.619.576** (`3,6196M`) | `:19` declara `3.62M`; `resultado_sonda_rh_ultra.md:17` declara `3.62M` | **sim** |

**`3.62M` e uma contagem real, confirmada de primeira mao.** Isto e mais forte do que `P-018`
§2.1 e `T-033-resultado` §2.3 tinham: os dois conferiram `3.62M` contra a **estimativa**
`10⁸/ln(10¹²) = 3,6191M`. Eu confiro contra a **contagem** `3.619.576`. As duas rotas concordam
em quatro algarismos significativos, o que era esperado e agora esta medido.

**E o `5.38M`?** Nenhuma janela de `10⁸` centrada num alvo dos dois programas produz `5.38M`. Os
alvos de `sonda_rh_janela.cpp:90-103` sao `10⁹` a `10¹⁹`; os de `sonda_rh_ultra.cpp:132-143` sao
`10¹⁰` a `10¹⁹`. Pelo TNP — **estimativa, nao contagem** — uma janela de `10⁸` que devolvesse
`5,38M` estaria centrada perto de `1,2×10⁸`, que nao e alvo de nenhum dos dois.

Distancia dos candidatos a `5,38M`, cada um nomeado pela quantidade que e:

| candidato | quantidade | valor | distancia relativa a `5,38M` |
|---|---|--:|--:|
| `10⁸/ln(10⁸)` | estimativa TNP com log da **largura** da janela | `5,4287M` | `+0,90` p.p. |
| `π[5·10⁷ , 1,5·10⁸)` | **contagem** na janela do alvo `10⁸` | `5,4433M` | `+1,18` p.p. |
| `10⁸/ln(10¹²)` | estimativa TNP com log do **centro** | `3,6191M` | `−32,73` p.p. |
| `π` na janela de `10¹²` | **contagem** | `3,6196M` | `−32,72` p.p. |

**Os dois primeiros candidatos ficam ambos a cerca de 1 p.p. de `5,38M`, e nenhum bate.** A
aritmetica de `P-018` **nao discrimina** entre *"trocou o logaritmo"* e *"leu a linha errada da
propria tabela"* — e a segunda hipotese nao aparece em `OP-032` nem em `P-018`, embora o briefing
§6 tenha registrado o fato bruto (*a linha `10⁸` mede `5,44M`*) e deixado o peso comigo. Este e o
peso: **a proximidade de ~1 p.p. sustenta a familia "erro de leitura ou de conta", nao um membro
especifico dela**. Concordo com o red team do proprio `P-018` §4 (*"outras origens produzem
valores proximos e nao foram descartadas"*), e discordo do enquadramento de `OP-032`, que formula
a questao como escolha entre **duas** causas: sao pelo menos tres, e nenhuma esta instanciada em
fonte.

---

## 6. Anomalia, reportada antes de interpretar (papel §7)

**Esperado:** que `resultado_sonda_rh_janela.md` fosse saida de `sonda_rh_janela.cpp`, como a
linha `:4` do proprio documento declara (*"**Código:** `codigo/sonda_rh_janela.cpp`"*).

**Observado:** a tabela de `:14-21` tem oito linhas, `10⁶` a `10¹⁴`. O codigo congelado tem
**onze alvos, `10⁹` a `10¹⁹`** (`:90-103`, `n_targets = 11`). As linhas `10⁶` e `10⁸` **nao sao
alvos do programa congelado**, e os alvos `10¹⁵`-`10¹⁹`, que o programa produziria, **nao estao
na tabela**. Alem disso `:25` diz *"Fit assintotico com **9 pontos** (10⁶ a 10¹⁴)"* sobre uma
tabela de **8 linhas**.

**Por que e estranho:** o documento nomeia um codigo que nao produz aquela tabela.

**O teste que distingue bug de fenomeno, e que eu rodei.** Se a linha `10⁶` viesse da regra do
codigo congelado, o centro `10⁶` cairia no ramo `lo = 7` (`:134`, porque `centro < WINDOW/2`) e a
janela seria `[7 , 10⁸+7)`. Contei: **5.761.452** primos, isto e `5,76M`, com gap medio
`≈ 17,36`. A tabela declara `5.10M` e gap medio `17,66`. **Nao bate.**

Testei entao a leitura alternativa: a linha e a contagem em `[10⁷ , 10⁸]`. Da tabela conhecida,
`π(10⁸) − π(10⁷) = 5.761.455 − 664.579 = 5.096.876`, que e **`5,10M`**; e o gap medio implicado e
`9·10⁷/5.096.876 = 17,658`, que arredonda para **`17,66`**. **Bate nos dois campos, e o gap medio
e o que discrimina** entre as duas leituras.

**Conclusao da anomalia:** a linha rotulada `10⁶` da tabela congelada **nao e `π` numa janela em
torno de `10⁶`** — e `π` em `[10⁷ , 10⁸]`, faixa de largura `9·10⁷` e nao `10⁸`. As demais linhas
que consegui conferir (`10⁸`, `10¹²`) sao janelas centradas de largura `10⁸` e conferem.

**O que isso muda para `R-06`, e o que nao muda.** Nao produz `5.38M` e **nao e** a origem
procurada. O que muda e o peso de uma premissa: o artefato de onde `3.62M` vem **contem, medido,
uma linha cujo rotulo de escala nao corresponde a quantidade que a linha traz** — exatamente a
anatomia que `P-018` §2.1 atribui a redacao de `R-06` (*"numero certo, rotulo errado"*), agora
demonstrada dentro da propria tabela em vez de inferida. **Isso nao prova nada sobre `R-06`** e
eu nao o promovo a prova: e um deslocamento de plausibilidade, declarado como tal, e um defeito
documental proprio, que proponho como oportunidade.

---

## 7. Julgamento da varredura da §6 do briefing (criterio 5)

**Nao a repeti** — o briefing proibe e o papel tambem. Julgo o metodo.

**O que sustenta.** O desenho e melhor do que o negativo que ele precisa sustentar:

- **os tres padroes (A, B, D) atacam o mesmo alvo por vias diferentes** — grafia, valor cru, e o
  valor rival. Um negativo por lista de termos numa grafia so seria propriedade da lista
  (`OP-074`, `OP-093`); este nao e;
- **o padrao B e o que carrega o peso**, e esta certo em desenho: um crivo imprime `5382417`, nao
  `5.38M`. Buscar o inteiro numa faixa de ±1,5% e a unica forma de alcancar saida de execucao;
- **os 261 arquivos UTF-16 decodificados explicitamente** fecham um buraco real (`OP-098`) que
  `grep` puro deixaria aberto em silencio — e 250 deles serem `resultados/` de um lab e
  exatamente onde um log estaria;
- **a arqueologia de Git corrige `P-018` §4 num numero e preserva a conclusao** — 133 commits e
  nao 15, mas o baseline de 14/jul/2026 e posterior a `R-06` de mai/2026 de qualquer modo. E a
  marca de uma medicao honesta: contradiz a fonte e diz onde a fonte ainda vale. Fecha tambem a
  marca de segunda mao que `T-033-resultado` §2.4 deixou aberta;
- **nenhum `.cpp`, `.py` ou `.js` jamais deletado sob `ponte_mat_cs`** exclui a hipotese mais
  obvia de desaparecimento (remocao versionada).

**Uma parte eu pude conferir pelo bundle, e ela confere.** A afirmacao da §6 sobre
`sonda_rh_janela.cpp` — contagem por `sieve_window`, `log()` so no fit `172-239` — esta
**correta**; verifiquei linha a linha (§3) e estendi ao `ultra.cpp`. Nao encontrei nada na §6 que
o bundle contradiga.

**Qual dos tres limites declarados pesa mais: o primeiro, e com folga — e ele e decisivo, nao
gradual.** O baseline e de 14/jul/2026 e `R-06` e de mai/2026. Nao existe **nenhum** estado
versionado anterior ao texto do ledger. Portanto:

> nenhuma varredura do repositorio, por melhor que seja, pode distinguir *"o script nunca
> existiu"* de *"o script existiu e foi descartado antes de 14/jul/2026"*.

A consequencia e sobre o **criterio de morte**, e nao sobre a varredura: os ramos (i) e (ii)
exigiam **localizar** um artefato de mai/2026 num universo que so comeca em jul/2026. **Eram
insatisfaziveis desde a formulacao**, quaisquer que fossem os achados. O ramo (iii) nao foi o
resultado da busca — era o unico resultado que a busca podia ter. Um criterio de morte com tres
ramos dos quais dois nao podem ser satisfeitos **parece** discriminar e nao discrimina; e a mesma
forma que `OP-118` mede num modelo nulo (§9). Proponho como oportunidade de processo
(`outbox/propostas.md`), com destino declarado ao `planejador`.

O limite **2** (`brain.db` nao aberto) pesa pouco: e regenerado do `REGISTRY` por `rebuild_db.js`
(`P-018` §3.6), logo e copia, e copia nao e a fonte que o criterio pede. O limite **3**
(arredondamento/notacao) pesa medio: o padrao B o cobre pelo valor, mas so em linha que
**tambem** cite termo de primo — um log cru de duas colunas (`x  count`) escaparia. E um buraco
estreito e real.

**O que ainda faltaria para fechar a questao, e que nenhum agente alcanca:** o log de execucao da
sonda de mai/2026, ou a anotacao de quem a rodou. Se nao estao no repositorio, estao fora de
qualquer varredura possivel, e a pergunta *"por que se escreveu 5.38M"* nao tem resposta
recuperavel por medicao. **Registrar isso como limite permanente e mais util do que manter a
tarefa aberta esperando medicao que nao existe.**

**Onde discordo do briefing.** Em nada factual. Discordo de uma enfase: a §6 apresenta o achado
da linha `10⁸` (`5,44M`) como *"uma leitura que o bundle permite"* e deixa o peso comigo. Meu
peso esta na §5 — ela nao e uma **quarta hipotese** a somar as tres; e a demonstracao de que a
aritmetica de ~1 p.p. **nao seleciona hipotese nenhuma**, o que e um resultado sobre o metodo de
`P-018`, nao sobre `R-06`.

---

## 8. O ramo do criterio de morte (criterio 4)

**Fecho pelo ramo (iii): nenhuma das causas e sustentavel na evidencia disponivel.**

| ramo | condicao | estado |
|---|---|---|
| (i) | script/log existe e usa `ln(10¹²)` | **nao satisfeito.** Nenhum artefato de execucao produzindo `5.38M` no universo varrido; e nos dois programas congelados a contagem nao passa por logaritmo nenhum |
| (ii) | script/log existe e usa `ln(10⁸)` | **nao satisfeito, e por motivo mais forte que a ausencia**: os dois programas congelados **nao tem caminho de codigo que derive contagem de logaritmo** (§3). O mecanismo de `P-018` nao esta instanciado em fonte alguma do bundle |
| **(iii)** | **nao existe nenhum dos dois** | **satisfeito** |

Logo, o que a coluna Motivo pode afirmar com lastro e: **causa indeterminada**. Nao *"fabricado"*
(sem lastro: `REGISTRY.md:225` tem Evidencia `—` e nenhuma das 41 fontes traz artefato), nao
*"erro de logaritmo"* (sem lastro: nenhum programa do bundle calcula contagem por logaritmo), e
nao *"sobreposicao CRT local"* (sem lastro **avaliavel**: o artefato de que a linha fala nao esta
no bundle).

`R-06` **continua retratada** e `5.38M` **continua invalido**. O que este documento mede e **por
que** se disse que estava errado, e a resposta e: nao se sabe, e a evidencia para saber nao
existe no universo alcancavel.

**A enacao e do dono.** `P-018` §3 ja pede exatamente a redacao *"causa INDETERMINADA"* e aguarda
aprovacao explicita desde 02/ago/2026. Nao escrevi em `obsidian/`, nao alterei rigor nem estado
de `R-06`, `R-05` ou de qualquer outro, e nao acuso ninguem de nada — inclusive nao afirmo
inocencia, que ultrapassaria a medicao tanto quanto a acusacao.

---

## 9. `OP-118`, que a ordem roteou para este papel

`OP-118` mede a forma *"nulo entra como controle sem que ninguem meca o poder dele contra os
candidatos que deveria testar"*. O briefing §8 declara que **nao ha modelo nulo** nesta tarefa,
deliberadamente, porque a medicao e documental e aritmetica exata. **Confirmo: nao rodei nulo
nenhum e nao contei controle nenhum no rigor declarado.** `OP-118` nao tem instancia aqui.

O que **tem** instancia e a forma abstrata dela, noutro instrumento: um **criterio de morte**
cujos ramos (i) e (ii) eram insatisfaziveis por construcao (§7) e um **modelo nulo de poder zero**
sao o mesmo defeito — instrumento pre-registrado que nao podia produzir outra resposta, e cuja
resposta e depois lida como se discriminasse. Registro a ligacao e proponho a oportunidade
correspondente com `papel-alvo: planejador`.

---

## 10. Classificacao da saida (papel §8)

- **estado de execucao: `passou`.** A execucao satisfez o criterio pre-registrado: o ramo (iii)
  esta explicitamente previsto pelo briefing §9 como **resultado**, nao como falha. Nao usei
  `--por-criterio-de-morte`, porque a tarefa foi decidida, e por um ramo previsto;
- **rigor alcancado: `R2`.** Medicao documental exata e verificavel, mais contagem propria com
  ground truth conferido e metodo validado por rota independente. Nao sobe de R2 porque a
  pergunta central — a origem de `5.38M` — fecha por **ausencia** num universo que a §7 mostra
  ser estruturalmente incapaz de conte-la, e ausencia nao sobe rigor;
- `passou` **nao** significa hipotese provada nem claim confirmado. Nao promovo nada. Quem julga
  merito e o `revisor-critico`; quem integra e o `revisor-integrador`.

**O que ficou fora do escopo, alem da §0:** nao avaliei `R-05`; nao avaliei se `P-018` deve ser
aprovado (decisao do dono); nao contei quantas copias de "Fabricado" existem no repositorio
(numero da §6 do briefing, nao meu); nao abri o Git; nao executei nenhum dos dois `.cpp`.

---

## Apendice — programa da §5 e §6, para regeneracao

Executado com `node` (`Math.log`, double IEEE-754): crivo simples + crivo segmentado. Base de
crivo `10⁶+100` para a janela de `10¹²` (`√(10¹²+5·10⁷) ≈ 1.000.000,03`); base `10⁵` para as
janelas ate `1,5·10⁸`. Ground truth conferido **com a base efetivamente usada** — ver o aviso da
§5.

```js
'use strict';
function simpleSieve(n){                        // primos ate n
  const c = new Uint8Array(n+1), o = [];
  for (let i=2;i<=n;i++){ if(!c[i]){ o.push(i); for(let j=i*i;j<=n;j+=i) c[j]=1; } }
  return o;
}
function countWindow(lo, hi, base){             // conta primos em [lo,hi)
  const SEG = 1<<22; let t = 0;
  for (let s=lo; s<hi; s+=SEG){
    const e = Math.min(s+SEG, hi), len = e-s, seg = new Uint8Array(len);
    for (const p of base){
      if (p*p >= e) break;
      const st = Math.max(p*p, Math.ceil(s/p)*p);
      for (let m=st; m<e; m+=p) seg[m-s] = 1;
    }
    for (let i=0;i<len;i++){ if (s+i >= 2 && !seg[i]) t++; }
  }
  return t;
}
const baseSmall = simpleSieve(100000);          // cobre topo ate 1e10
const baseBig   = simpleSieve(1000100);         // cobre topo 1e12+5e7

// --- GROUND TRUTH (papel §3), com a base grande ---
for (const [x,esp] of [[1e6,78498],[1e8,5761455],[1e9,50847534]])
  console.log(`pi(${x.toExponential(0)}) = ${countWindow(2,x+1,baseBig)}  esperado ${esp}`);
// pi(1e+6) = 78498 OK   pi(1e+8) = 5761455 OK   pi(1e+9) = 50847534 OK

// --- validacao do metodo de janela por rota independente ---
console.log(countWindow(2,1.5e8,baseBig) - countWindow(2,5e7,baseBig));  // 8444396-3001134 = 5443262

// --- ARITMETICA (§4) ---
const L12 = Math.log(1e12), L8 = Math.log(1e8);
console.log(1e8/L12, 1e8/L8, 5.38/3.62, L12/L8);
// 3619120.7   5428681.0   1.486188   1.500000

// --- CONTAGENS EM JANELA (§5) e a anomalia (§6) ---
console.log(countWindow(5e7, 1.5e8, baseSmall));              // 5443262 -> 5.44M  (linha 10^8)
console.log(countWindow(1e12-5e7, 1e12+5e7, baseBig));        // 3619576 -> 3.62M  (linha 10^12)
console.log(countWindow(7, 1e8+7, baseSmall));                // 5761452 -> 5.76M  (regra do codigo p/ 10^6)
// linha 10^6 da tabela = pi(1e8)-pi(1e7) = 5761455-664579 = 5096876 -> 5.10M, gap 9e7/5096876 = 17.658
```
