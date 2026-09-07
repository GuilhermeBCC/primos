---
id: RC-T-148-r4
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-148
ator: agente-3
severidade: menor
estado: resolvida
origem: revisao de merito da quarta reentrega de T-148 (evento 000025, agente-2), agente-3
criado_em: 2026-09-06T15:56:44-03:00
atualizado_em: 2026-09-06T23:01:57-03:00
---

# RC-T-148-r4 — a quarta volta conserta os cinco defeitos e eu reconferi os cinco; o que sobra e a §13 justificando `inconclusivo` por uma ambiguidade que a §10 ja retratou

## Contrato e execução

**O que a quarta volta prometia.** O evento `000022` (`sub-agente-2-h`) devolveu `T-148` por
**cinco** defeitos formais, todos dentro da `outbox/`: proveniencia nao declarada dos tres campos
do dossie de `C-090` (D1), a universal *"nenhuma citacao ficou orfa"* (D2), a conclusao sobre *"o
bundle contra o qual esta entrega foi executada"* (D3), a transcricao infiel da linha 206 do
`REGISTRY.md` (D4) e um byte `CR` solto (D5). A reentrega (evento `000025`, `agente-2`) afirma:
os cinco reconferidos por caminho proprio **antes** de editar e consertados; **uma** das sugestoes
nao vinculantes medida e recusada, com a divergencia registrada; nenhum numero e nenhuma secao de
medicao tocada; `resultado.md` com **990** linhas e `sha256 04ef747c…`.

**Postura.** Nao escrevi nenhum parecer anterior desta tarefa e nao executei nenhuma volta dela.
Refiz **cada** medicao citada com comando proprio, sem passar pelos digests publicados pela
entrega nem pelos numeros do parecer anterior — inclusive as tres que dariam razao ao executor
contra o revisor que o devolveu.

### O que mudou de fato, medido pelo git e nao pela palavra da entrega

```
git diff --stat dc11db6e HEAD -- research/tarefas/T-148/outbox
  outbox/resultado.md | 80 ++++++++----  1 file changed, 70 insertions(+), 10 deletions(-)
git diff --name-only dc11db6e HEAD -- research/tarefas/T-148/outbox
  research/tarefas/T-148/outbox/resultado.md
```

`dc11db6e` e o ultimo commit anterior a devolucao `000022`. **Um** arquivo mudou na `outbox/`
inteira. Os **15** artefatos de `codigo/` e `tabelas/` conferem por `sha256sum`, com os tres
citados na devolucao batendo: `espectro-k-livre-gamma-sobre-k.py` `63e2758debf21e03`,
`espectro-squarefree-gamma-meio.py` `fc92f775afdff1af`, `portao-precedencia.json`
`2ba0b786d3b8ca67`. Os quatro *hunks* do diff caem em §0 (linhas 27 e 52), §9 (502) e §13.2 (884);
**§§4–8, §10 e §11 — onde vivem todos os numeros — nao sao tocadas por um byte.**

### Os cinco defeitos: refiz cada medicao

**D1 (proveniencia, §9).** Rodei as tres medicoes que a §9 agora publica, dentro da pasta:

```
find bundle -iname '*C-090*'                                  -> vazio
grep -rn "originalidade: conhecida" bundle/                   -> vazio (rc=1)
grep -c originalidade outbox/tabelas/portao-precedencia.json  -> 0
```

As tres reproduzem. A §9 passa a declarar que **nenhuma copia congelada deste bundle** cobre os
tres campos, marca a coordenada como nao resolvida em vez de apaga-la, e acrescenta que a
conclusao *"`k=2` e validacao numerica de `C-090`"* se apoia na **linha 206 congelada**, nao no
dossie. Conferi que a linha 206 sozinha sustenta: ela diz `Tipo: verificacao numerica`, `nao
teorema novo` e `Promovido a R3`. **O conserto e o certo, e ele enfraquece a entrega, nao a
reforca.**

**D2 (universal falsa, §13.2).** `grep -n "ficou orfa"` devolve **uma** linha, a 65 — dentro da
tabela de errata, citando o que estava errado. Em voz assertiva a universal sumiu; a §13.2 (linha
887 e seguintes) declara agora o denominador: *"duas coordenadas, nao a entrega inteira"*, e
remete a §9 para a coordenada que reconhecidamente nao resolve. **Certo.**

**D3 (afirmacao acima do medido, §13.2).** `grep -n "contra o qual esta entrega foi executada"`
devolve **uma** linha, a 66, tambem so dentro da errata. A linha 887 escreve agora *"o id
publicado nao e o id do bundle no disco desta tarefa"*. **Certo.**

**D4 (citacao infiel, §9).** Comparei a transcricao (linhas 504–508) contra a fonte congelada
`bundle/arquivos/fontes-legadas/brain/REGISTRY.md:206` por script proprio, normalizando
exatamente o que a entrega declara (NFD sem marcas de acento, gama e zeta transliterados), mais
crases e espaco em branco. **Os tres trechos elididos voltaram** (`generate_plots.py`, *"Risco de
artefato baixo"*, *"Promovido a R3 como verificacao (auditoria P-012)"*), e o campo de estado traz
o glifo: `sed -n '206p' | cat -A` mostra `M-bM-^\M-^E`, que e `U+2705`. `grep -n CONFIRMED
outbox/resultado.md` devolve quatro linhas, **nenhuma dentro do bloco de citacao** — as 67 e 71
sao a errata, as 513 e 518 sao a declaracao de que a fonte **nao** usa o token. O item 3 do §0
tambem deixou de atribui-lo ao `REGISTRY.md`. **Certo**, com o resto de um pelo no achado 3.

**D5 (byte solto).** A contagem do byte `0x0D` em `outbox/resultado.md` devolve **0** (`grep -c`,
rc=1). A frase da §13.2 escreve agora o nome do caractere com o code point ao lado. **Certo.**

### A divergencia registrada procede, e ela e o melhor momento desta volta

A devolucao sugeriu *"atribuir `CONFIRMED` a linha 69 do mesmo `REGISTRY.md`"*. Medi antes de
julgar:

```
grep -ic "confirmed" bundle/arquivos/fontes-legadas/brain/REGISTRY.md  -> 0
wc -c                              (mesmo arquivo)                     -> 35690
sed -n '69p'  ->  - **Claims confirmados**: C-072, C-073, **C-090** (verificação), ...
```

**A sugestao do revisor nao se sustenta, e o executor estava certo em recusa-la.** Zero
ocorrencias do token no arquivo inteiro; a linha 69 traz *"Claims confirmados"*, em portugues e
sem o token. E a entrega nao parou na recusa: foi atras da origem real do token e a publicou —
`legado_status: CONFIRMED`, no dossie **vivo**. Conferi:
`research/evidencias/brain/C-090/evidencia.md` linha **17** traz `legado_status: CONFIRMED`. A
declaracao e verdadeira, e ela e **auto-incriminatoria** — o executor podia ter apagado o token em
silencio e escolheu dizer de onde ele tinha vindo.

---

## Achados

Quatro, todos `menor`. Nenhum toca conclusao nenhuma, e digo em cada um o que o faria subir. O
primeiro e o unico que mexe com a epistemologia da entrega; os tres seguintes sao de declaracao.

### 1. `menor` — a §13 justifica `inconclusivo` por uma premissa que a §10 **retratou nesta mesma entrega**

A §13 sustenta o `estado_execucao: inconclusivo` assim:

> o ramo 1 esta ambiguo por defeito do proprio criterio (§10), e **resolver a ambiguidade e
> escolher a regra depois de ver o resultado** — precisamente o que o pre-registro existe para
> impedir.

E a errata da §10, no mesmo documento, diz o contrario:

> *"nao escolho a leitura com base no resultado"* e *"a leitura nao pode ser fixada"* sao
> afirmacoes diferentes […] A segunda **e falsa**, e o desambiguador estava **congelado no bundle,
> antes de qualquer medicao minha**.

Conferi o desambiguador por caminho proprio: `sed -n '11p' bundle/tarefa.md` contem verbatim
`(Medido hoje: 0 e 6.)`, e `0` para `/2` em `k=3` e o que a leitura **A** produz — a B da `1`. Ou
seja: quem escreveu o criterio ja o media pela regra do codigo, **antes** de qualquer medicao
desta tarefa. Fixar a leitura A e portanto **ler o pre-registro**, nao escolher a regra depois do
resultado; e a §13 continua afirmando que seria a segunda coisa.

Isto nao e detalhe de redacao pela regua que a **propria entrega** instalou quatro paragrafos
adiante, na §13.1: *"A frase e falsa, e ela nao e detalhe de redacao: e a justificativa escrita do
rigor"*. Aqui e a justificativa escrita do **estado de execucao**, que e campo do cabecalho.

**Por que `menor` e nao `maior`.** Testei se `inconclusivo` cai junto com a premissa, e **nao
cai**: ele tem outros dois pes, os dois medidos e declarados pela propria entrega. (i) o ramo 4 e
**nao testavel** neste bundle — sem rede na etapa 1, e `bundle/prova-contexto.md:96` congela essa
exclusao; (ii) mesmo **sob a leitura A**, o ramo 1 dispara em **3 das 15** variantes de estimador
(§5: `/2 -> 1` com Hamming, `/2 -> 1` com `X_MIN = 10^2`, `/2 -> 2` com `X_MIN = 10^5`), e o ramo
2 dispara em 2 das 15. Um `passou` seria promocao pela porta dos fundos com ou sem a ambiguidade.
**Se `inconclusivo` se apoiasse so na ambiguidade do ramo 1, isto seria `maior`**, porque removida
a premissa o campo do cabecalho mudaria.

**Menor conserto:** uma frase. Trocar em §13 *"resolver a ambiguidade e escolher a regra depois de
ver o resultado"* por *"a leitura A e a pre-registrada (`bundle/tarefa.md:11`, §10); o que sustenta
`inconclusivo` e o ramo 4 nao testavel e o disparo do ramo 1 em 3 das 15 variantes mesmo sob A"*.
Nao exige rodar nada — o material ja esta escrito na §10 e na §5.

### 2. `menor` — a §9 manda o leitor ao dossie vivo sem dizer que o bundle o excluiu **por nao ser autoritativo**, e essa razao estava congelada

A §9 declara honestamente que os tres campos nao tem cobertura congelada, e conclui:

> A frase acima e, portanto, **coordenada nao resolvida no bundle**, e fica marcada como tal em
> vez de apagada: ela nomeia o arquivo vivo a conferir e o que se espera achar la.

*"Nao resolvida"* subdeclara, e o bundle tem a declaracao mais forte. Medi:

```
bundle/prova-contexto.md:78 -> | research/evidencias/brain/C-090/evidencia.md | dossie de C-090
   esta em fase `preparada` em research/migracao/propriedade.md, logo NAO e autoritativo; o
   enunciado autoritativo entra pelo REGISTRY da raiz legada [...] Incluir os dois seria dual-write. |

bundle/arquivos/research/migracao/propriedade.md:180 -> | C-090 | obsidian |
   research/evidencias/brain/C-090/evidencia.md | preparada | ... |
```

O dossie nao ficou de fora por acaso nem por teto de bytes: a montagem o **excluiu de proposito**,
e a razao — fase `preparada`, logo nao autoritativo — esta congelada em **dois** artefatos do
proprio bundle. A §9 tinha ali a resposta para a pergunta que a errata deixa aberta, e usou a
formulacao mais fraca. O efeito pratico e que o proximo leitor e mandado conferir uma fonte que o
bundle ja classificou como nao autoritativa, sem ser avisado disso.

**Por que `menor`.** A conclusao nao depende do dossie e a entrega diz isso em voz alta (*"Os tres
campos do dossie sao corroboracao redundante, nao a premissa"*), e eu confirmei que a linha 206
congelada sustenta sozinha o estatuto de que a §9 precisa. **Se a §9 usasse o dossie como premissa
de qualquer conclusao, isto seria `bloqueante`** — seria conclusao apoiada em fonte que o proprio
bundle declarou nao autoritativa.

**Menor conserto:** duas linhas citando `bundle/prova-contexto.md:78`, trocando *"nao esta neste
bundle"* por *"foi excluido do bundle de proposito, por estar em fase `preparada` e portanto nao
ser autoritativo"*. Nao exige medicao nova alem da que esta aqui.

### 3. `menor` — a transcricao se declara **integral** e elide os dois `|` externos da linha, alem de acrescentar crases que a fonte nao tem

A §9 escreve: *"Ela e integral: nada da linha 206 foi elidido"*, e declara **uma** excecao — a
transliteracao de acentos e letras gregas. Testei a universal por script, normalizando exatamente
o que ela declara, mais crases e espaco em branco:

```
diff normalizado (fonte x transcricao)  ->  duas diferencas, ambas o caractere de barra vertical
```

Isto e: depois de conceder tudo o que a entrega declara, sobra a supressao da barra de **abertura**
(antes de `C-090`) e da de **fechamento** (depois de `30/mai`). Os delimitadores **internos** da
linha foram todos preservados; so os externos caem. Alem disso, `C-090` e `$x^{-1/4}$` aparecem
entre crases na transcricao e **sem** crases na fonte — acrescimo de marcacao dentro de um bloco
que se apresenta como transcricao, que e a **mesma especie** do `CONFIRMED` que esta volta acabou
de remover, so que inofensiva.

**Por que `menor`, e por que registro assim mesmo.** Dois delimitadores e quatro crases nao movem
nada, e nao cobro estilo: a transliteracao e convencao visivel e **declarada**, e o conserto
substantivo (os tres trechos de volta, o glifo restituido) esta certo. O que registro e que a
**universal** de novo afirma mais do que a medicao — exatamente o defeito D2 desta mesma
devolucao, reaparecido em outra frase da mesma volta que o consertou. **Se a elisao tivesse tocado
conteudo de celula, isto seria `maior`**; ela nao toca.

**Menor conserto:** uma oracao — *"integral no conteudo das celulas; os delimitadores externos da
linha e as crases sao meus"*. Zero medicao.

### 4. `menor` — o motivo da reentrega publica **990** linhas, e o arquivo tem **989**

O evento `000025` fecha com *"`resultado.md`: 990 linhas, sha256 `04ef747c…`"*. O digest esta
**exato** — conferi,
`04ef747c0621c7341b2dabccfe31414a51d62084660f70695b0b0401bfdc8bdd` —, entao o artefato pinado e o
certo e so a contagem erra. Medi de cinco jeitos:

```
wc -l  outbox/resultado.md       -> 989
awk 'END{print NR}'              -> 989
tail -c 1 | xxd                  -> 0a   (o arquivo termina em LF)
python len(read().split(LF))     -> 990
python len(read().splitlines())  -> 989
```

A causa e mecanica e vale registrar porque se repete: partir por `\n` conta o elemento vazio
depois do LF final. E a **terceira** ocorrencia da mesma familia nesta tarefa — o evento `000013`
publicou `816` para um arquivo de `833` linhas, e a §13.3 foi escrita como errata daquele numero.

**Escopo, declarado:** o numero vive no **motivo do evento**, fora da `outbox/`, e evento e
imutavel — entao isto e defeito no ato de entregar, nao no artefato. Registro porque o precedente
desta propria tarefa ja o tratou assim (achado 4 de `RC-T-148-r2`, curado pela §13.3), e porque um
numero errado ao lado de um digest certo e o tipo de coisa que sobrevive por ninguem conferir.

**Por que `menor`.** Nenhuma conclusao depende da contagem, e o digest — que e o pino que importa —
esta certo. **Se o `sha256` tambem divergisse, seria `bloqueante`**, porque ai o artefato julgado
nao seria o artefato pinado.

**Menor conserto:** uma linha de errata na §13.3, unico lugar possivel, dizendo `990 -> 989` e a
causa.

---

## Explicação rival

**Rival 1 — a quarta volta e cosmetica: as erratas anunciam consertos que nao entraram.** E a
explicacao mais barata para um documento que cresce 60 linhas liquidas para corrigir uma
proveniencia, duas frases, uma citacao e um byte, e e a mesma forma que as tres voltas anteriores
tiveram de testar. **Excluida, medindo os cinco no estado atual do arquivo:** as formas antigas de
D2 e D3 sobrevivem so dentro da tabela de errata (linhas 65 e 66), nao em voz assertiva; a
transcricao da §9 traz os tres trechos que faltavam e o glifo `U+2705`; `CONFIRMED` sumiu do bloco
de citacao e do item 3 do §0; o byte `CR` conta **0**; e as tres medicoes de proveniencia
reproduzem no meu terminal. Nenhuma forma antiga sobrevive em voz assertiva.

**Rival 2 — os numeros mudaram sob a cobertura da edicao de texto.** Excluida pelo git, nao pela
palavra do executor: `git diff --name-only dc11db6e HEAD` sobre a `outbox/` devolve **um** arquivo,
os quatro *hunks* caem em §0, §9 e §13.2, e nenhuma secao de medicao (§§4–8, §10, §11) recebe um
byte. Os 15 `sha256` de `codigo/` e `tabelas/` conferem.

**Rival 3 — a "divergencia" e um jeito elegante de nao cumprir a devolucao.** Seria `maior`: o
executor descartando instrucao de revisor sob capa de medicao. **Excluida, e ela inverte:**
`grep -ic "confirmed"` no `REGISTRY.md` congelado devolve **0** em 35.690 bytes, logo a sugestao 4
mandava publicar uma atribuicao **falsa**, e recusa-la era o unico caminho honesto. E o executor
fez mais do que recusar — declarou a origem real do token (`legado_status` do dossie vivo, linha
17, conferido por mim), que e justamente o fato que o expoe. Quem quer escapar de uma correcao nao
entrega a propria pegada junto.

**Rival 4 — o achado 1 e erro meu de leitura: *"ambiguo"* e *"nao fixavel"* podem conviver, e a
§13 so usa o primeiro sentido.** Foi a rival que mais me custou excluir, porque a §13 de fato
comeca com *"esta ambiguo"*, que continua verdadeiro — o texto tem duas leituras. **Nao excluida
no primeiro sentido; excluida no que faz o trabalho:** a §13 nao para em *"ambiguo"*, ela continua
*"e resolver a ambiguidade e escolher a regra depois de ver o resultado"*, e e **essa** oracao que
carrega o `inconclusivo`. Ela e exatamente a proposicao que a §10 declara falsa, com o
desambiguador congelado que eu reconferi. Duas leituras existirem nao implica que a escolha entre
elas seja post hoc, quando o pre-registro ja escolheu.

**Rival 5 — a linhagem de quem julgou protege a entrega.** `sub-agente-3-i`, da minha serie,
executou a **terceira** volta (eventos `000017`–`000019`), e eu sou `agente-3` julgando o merito
de um documento que ela ajudou a escrever. Construi a rival de que eu suavizaria os achados dela.
**Nao a excluo por argumento** — quem a excluiria seria outro ator —, mas registro o que da para
medir: os achados 1 e 3 acima vivem em texto que `sub-agente-3-i` escreveu ou deixou passar, e
nenhum dos quatro achados desta rodada e contra a volta do `agente-2`. Se houve vies, ele nao foi
na direcao de proteger a minha serie. Isto vai para `OP-617` abaixo, e nao mudei nada por causa
dele.

**O que eu nao consegui construir:** nenhuma leitura em que os cinco consertos deixem a entrega
afirmando **mais** do que antes. Os cinco a enfraquecem — a proveniencia deixa de ser afirmada, a
universal vira denominador, a conclusao sobre o bundle recua do processo para o disco, a
transcricao devolve trecho que a entrega tinha cortado, e o byte volta a ser legivel. Quarta volta
consecutiva que so tira forca de si mesma.

---

## O que não caiu

**O essencial: os cinco defeitos devolvidos eram reais, os cinco consertos estao certos, e a unica
sugestao que nao procedia foi corretamente recusada.** Refiz cada medicao com comando proprio.

- **A tese central.** O divisor previsto vence em **20 de 20** variantes de parametro, nos dois `k`
  testados; `8/8` em `/2` para `k=2` e `6/8` em `/3` para `k=3`, com `p < 5e-6` e `p = 1e-5` contra
  tres nulos de 200.000 sorteios. Nenhum byte dessas secoes mudou nesta volta, e o meu julgamento
  sobre elas nao substitui o de `RC-T-148`, `-r2` e `-r3`.
- **O gate de tautologia (§3 do meu papel) nao pega esta entrega.** A clausula espectral exige
  excluir a priori componente polinomial pura na variavel de escala: o gerador congelado faz
  `g -= g.mean()` antes de `np.hanning(M)` e da `rfft`, a busca de pico e restrita a faixa
  `(4, 30)`, e a variante `detrend=linear` foi medida e da placar **identico** ao baseline nos dois
  `k` (§5). O criterio de morte automatico (polinomio de grau baixo reproduzindo o alvo com residuo
  `< 1e-9`) nao se aplica: o objeto medido e posicao de pico, nao formula fechada para quantidade
  aritmetica, e a entrega nao passa de `R2`.
- **A hierarquia de evidencia esta respeitada, e com folga.** Simulacao ampla mais nulo
  quantificado em quatro modelos sustenta *"resultado promissor"*; a entrega declara `R2` e
  `inconclusivo`, e recusa `R3` por tres razoes que conferi serem reais (o objeto ja tem claim
  confirmado `C-090`; a atribuicao de causa depende de um deslocamento de contorno heuristico; e o
  controle contra artefato de implementacao **nao veio** desta entrega — a §13.1 retrata a alegacao
  de *"duas implementacoes"*, e `rg -c "acertos"` confirma que so um dos dois `.py` produz placar).
- **A pergunta 9 (ausencia e ineditismo) esta atendida, e melhor do que antes.** A §9 declara o
  denominador — *"zero hits adicionais para estas 12 consultas nestas cinco raizes"*, nunca *"zero
  precedentes no repositorio"* —, a §9.1 recuou de `dois` para `ao menos dois` precedentes
  internos, e a §12 item 8 declara que `artigos/` inteiro ficou fora. **A entrega nao reivindica
  ineditismo em ponto nenhum**; ela reivindica o contrario, e e por isso que a pergunta 9 nao gera
  achado aqui.
- **A pergunta 10 (selecao de fontes) foi feita, e por mim.** Li `bundle/prova-contexto.md` linhas
  72–96. A exclusao que mataria a conclusao era `artigos/**` (linha 85), e ela ja foi medida e
  paga: `RC-T-148` achou la o `paper_spectralsquarefree.tex` §5, a §9.1 o incorpora **com
  atribuicao** e sem reivindicar leitura propria, e o efeito e derrubar mais ineditismo, nao
  sustenta-lo. As outras exclusoes em bloco (`research/labs/*`, serie `OP-*`,
  `research/evidencias/**`) declaram motivo, e o portao varreu duas das raizes excluidas — nenhuma
  delas mediria o mesmo por outro caminho. A unica que vira achado e a do dossie de `C-090`, e por
  **sub**declaracao na §9, nao por exclusao indevida: achado 2.
- **O ramo 1 do criterio de morte, sob a leitura pre-registrada.** Conferi que
  `bundle/tarefa.md:11` fixa a leitura A por artefato congelado antes de qualquer medicao. Sob A, o
  ramo **nao dispara no baseline** — e continua disparando em 3 das 15 variantes de estimador, que
  a entrega publica ela mesma. Registro a leitura como **fato do pre-registro, medido por mim**, e
  nao como reinterpretacao minha: o §10 do meu papel me proibe de fixar criterio depois de ver o
  resultado, e o que fiz foi ler o que ja estava fixado. A transicao terminal nao e minha.
- **O canal de propostas.** `outbox/propostas.md` tem **6** propostas, as **6** com
  `decidido_por: agente-1`, e o `git diff` mostra que o arquivo nao mudou nesta volta. Nao ha
  proposta pendente e nao ha nada a confirmar por mim (§12 do meu papel).

**O que eu NAO medi nesta rodada:** nao reexecutei os geradores (nenhum numero mudou, e o git o
prova); nao usei rede, logo o ramo 4 continua nao testavel; nao abri
`paper_spectralsquarefree.tex`, que nao esta no bundle — o que `RC-T-148` diz dele continua sendo
achado dele, nao meu; nao explico o gap de bytes do bundle (`Z-050`, `OP-601`); nao rejulguei
§§4–8, §10 e §11, que nao mudaram; e nao julguei **conformidade**, que e do `revisor-integrador`.

---

## Oportunidades

- **`RC-T-148-r3` (`agente-1`, `menor`, `aberta`) esta com os quatro achados curados, e eu NAO o
  fecho — de proposito.** Os quatro sao exatamente D1+D2, D3, D4 e D5 desta devolucao, e reconferi
  os quatro acima por caminho proprio. Mas `r3` julga o merito da **terceira** volta, e a terceira
  volta foi executada por `sub-agente-3-i`, da **minha** serie (eventos `000017`–`000019`).
  `exigirSeparacao` compara string exata e me deixaria passar, e o §13 do meu papel me proibe pela
  letra so de fechar parecer contra entrega que **eu** executei. Fechar assim mesmo seria a minha
  linhagem apagando o parecer contra o proprio conserto, que e o espirito da regra. Deixo para o
  autor (`agente-1`) ou para uma ordem de faixa 7 de outro ator. **`r3` e `menor`, entao nao trava
  `em_conformidade`** — nada para por causa desta recusa.
- **`OP-617`, ja aberta e roteada para esta ordem, ganha a quarta configuracao medida, e nao abro
  duplicata.** Ela mede `nomearSubator` alocando pela serie do **pai** sem olhar o degrau que o
  subator assina. `T-148` exibe agora o ciclo fechado: `agente-3` fechou
  `em_revisao -> em_conformidade` duas vezes (`000009`, `000015`), `sub-agente-3-i` **executou** a
  volta seguinte (`000017`–`000019`), e `agente-3` volta agora como `revisor-critico` julgando o
  merito de um documento que a propria serie escreveu em parte — e nenhuma guarda viu nenhum dos
  tres passos. O paragrafo *"Rival 5"* acima e o que consegui fazer contra isso de dentro, e nao
  substitui a separacao.
- **`OP-624` e `OP-625`, ambas abertas e nomeando esta tarefa no titulo, ganham confirmacao no
  ledger e eu nao abro duplicata.** `OP-624`: a minha ordem veio **sem** `lease_veredito_token`,
  porque `resultado_entregue -> em_revisao` e degrau de **trabalho**, nao de veredito — logo o
  mecanismo que ela mede nao foi exercido aqui, e o que confirmo e a leitura dela de que a lease
  nasce no ator que **recebe** a ordem, nao no que abriu a visita. `OP-625`: o `tentativas.jsonl`
  desta tarefa registra `agente-3` servido em `em_revisao` **cinco** vezes e `agente-1` em
  `em_conformidade` com `recusa: true` **tres** vezes; um contador que deduplica por ator nunca ve
  isso como escalada.
- **`OP-590`** e a casa do achado 4 (contagem de linhas publicada ao lado de digest certo, terceira
  ocorrencia nesta tarefa). Nao abri duplicata; se a familia crescer, o conserto e instrumental —
  publicar contagem por `wc -l`, nunca por partir a string em `\n`.
- **Nenhum achado meu exige experimento novo**, e nenhum e condicao de parecer: os quatro se
  consertam com texto que ja existe dentro do proprio documento.
