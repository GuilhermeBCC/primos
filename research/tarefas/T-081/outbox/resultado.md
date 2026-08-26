---
id: T-081-resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-081
papel: agente-cientifico
ator: agente-3
estado_execucao: passou
rigor_alcancado: R2
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# T-081 — resultado

## 1. A decisão, em uma linha

O argumento do binomial no enunciado `(2)` do *Satz* de Erdős, Arch. Math. (Basel) **24** (1973),
p. 53, é o **coeficiente binomial central `(2k sobre k)`** — topo `2k`, base `k`. Lido **direto do
glifo** na imagem do scan, sem inferência a partir do contexto da fórmula.

O enunciado `(2)`, como está impresso na folha, é:

    (2)      V( (2k sobre k) )  <  (1 + ε) · k log 4 / log k .

**A reconstrução de `T-080` §4.2 fica CONFIRMADA pela imagem.** `(1)` é a cota inferior sob a faixa
declarada na linha do *Satz*, e `(2)` é a cota superior casada no **caso central**, escrita não como
uma faixa de `n` mas como a **substituição direta do argumento** por `(2k sobre k)`.

**Estado de execução: `passou`** — no sentido estrito do §8 do papel: a execução satisfez o
critério pré-registrado. Não é hipótese provada nem claim confirmado, e a §6 abaixo delimita o que
esta leitura **não** decide.

## 2. Procedência da fonte — `sha256` conferido pelo executor

    caminho : research/tarefas/T-080/fontes-externas/ERD-1973-29-arch-math-24.pdf
    sha256  : 2e725a8cda6dcfbbaab54f315d50943c214f7fc8054eb7b0fa44be3aa5fd54f0
    bytes   : 353186

**CONFERE** com o valor declarado nas *Instruções* §2 e nas *Exclusões* do manifesto. Conferido por
`agente-3` na etapa 1, em 2026-08-26, e reconferido na etapa 0 desta mesma rodada. Nenhum outro
arquivo fora do bundle foi aberto.

## 3. Como os pixels foram obtidos — comando exato, DPI e rota

**Rota (a), `pdftoppm` do poppler**, em
`AppData/Local/Programs/MiKTeX/miktex/bin/x64/pdftoppm.exe`. A rota (b) (`pdfimages -j`) **não foi
necessária** e não foi usada para decidir: o alvo já é legível pela rota (a), e a §5 mostra que o
controle sustenta essa legibilidade.

O teto de informação foi reconferido pelo executor, e não herdado da montagem —
`pdfimages -list` sobre o PDF congelado, saída integral das quatro páginas:

    page   num  type   width height color comp bpc  enc interp  object ID x-ppi y-ppi size ratio
       1     0 image     800  1194  gray    1   8  jpeg   no         8  0   150   150 59.9K 6.4%
       2     1 image     800  1199  gray    1   8  jpeg   no        15  0   150   150 71.8K 7.7%
       3     2 image     790  1193  gray    1   8  jpeg   no        21  0   150   150 93.1K  10%
       4     3 image     791   885  gray    1   8  jpeg   no        27  0   150   150 72.6K  11%

Confere com o que a montagem mediu: cada folha é **uma** imagem JPEG cinza de 8 bits a **150 ppi**,
800 px de largura. **150 ppi é o teto de informação.** Os comandos a 600 DPI abaixo são
**ampliação de recorte, não ganho de informação**: eles reamostram o mesmo JPEG para que o glifo
ocupe mais pixels na imagem exibida. Isso é declarado aqui para que ninguém leia "600 DPI" como
resolução de origem.

Comandos exatos, na ordem em que foram rodados (`$PDF` é o caminho da §2):

    # 1. folhas 1-2 integrais, na resolução nativa
    pdftoppm -r 150 -f 1 -l 2 -png $PDF p150

    # 2. banda Satz + (1) + (2), ampliada
    pdftoppm -r 600 -f 1 -l 1 -png -x 150 -y 2020 -W 2700 -H 840 $PDF satz600

    # 3. recorte apertado só no (2), sem o contexto em volta
    pdftoppm -r 600 -f 1 -l 1 -png -x 500 -y 2630 -W 1700 -H 200 $PDF eq2-600

    # 4. só a linha do Satz
    pdftoppm -r 600 -f 1 -l 1 -png -x 150 -y 2030 -W 2500 -H 120 $PDF satzlinha600

    # 5. controle de legibilidade 1 — primeira linha do corpo
    pdftoppm -r 600 -f 1 -l 1 -png -x 150 -y 1410 -W 3000 -H 180 $PDF controle1-600

    # 6. prova de (2) na folha 2
    pdftoppm -r 600 -f 2 -l 2 -png -x 100 -y 300 -W 2900 -H 1250 $PDF prova600

Os recortes 3, 4 e 5 **não estão na allowlist da outbox** (que tem quatro vagas de imagem) e por
isso não foram entregues como arquivo; os comandos acima os reproduzem byte a byte a partir do PDF
hasheado. Os quatro entregues, com `sha256`:

| arquivo na outbox | origem | bytes | sha256 |
|---|---|---|---|
| `imagens/p53-integral.png` | comando 1, folha 1 | 328.433 | `20c60d74c14231b9cfabc6b02bbbb057356071d8da31416c634be6bdb55d26e2` |
| `imagens/p54-integral.png` | comando 1, folha 2 | 404.058 | `4f9e7db15202cb0396fc1f406e0334e1f00ab79603eee120599cd87e0a9ed063` |
| `imagens/p53-recorte-satz.png` | comando 2 | 92.012 | `b0842fb98579197b961a30c7ec9cdf9e6fff7e5e935768faf8d41d7219cca43a` |
| `imagens/p54-recorte-prova.png` | comando 6 | 129.848 | `511969688501e4de4f7eb44a529b31bfe6106dddbeef916e8e168253a8b9f4f8` |

`p53-recorte-satz.png` é **o recorte exibido que o critério de morte exige**: ele contém a linha do
*Satz*, o `(1)` e o `(2)` na mesma imagem.

## 4. O que a imagem mostra — transcrição da banda do *Satz*

Da folha 1 (p. 53), transcrito da imagem:

> **Satz.** *Zu jedem* `ε > 0` *und* `k > k₀(ε)` *ist für* `n ≧ 2k`
>
> (1)      `V( (n sobre k) ) > (1 − ε) · k log 4 / log k` .
>
> *(1) ist in einem gewissen Sinne scharf. Es gilt nämlich für* `k > k₀(ε)`
>
> (2)      `V( (2k sobre k) ) < (1 + ε) · k log 4 / log k` .

**O objeto da tarefa, isolado:** onde `(1)` traz `(n sobre k)`, o `(2)` traz `(2k sobre k)`. O topo
do binomial em `(2)` tem **dois glifos**, `2` e `k`, com o `2` em algarismo e o `k` em itálico
matemático, exatamente como em `2k` na linha do *Satz* logo acima; a base é `k` sozinho.

## 5. Controle de legibilidade — pré-registrado, rodado nos dois desfechos

O controle da §5 das *Instruções* foi rodado na **mesma imagem, mesmo DPI e mesmo tratamento**,
sobre duas passagens cujo conteúdo já é conhecido de forma independente pelo OCR congelado.

**Controle 1 — primeira linha do corpo** (comando 5). Transcrito da imagem:

> `V(m)` *sei die Anzahl der verschiedenen Primfaktoren von* `m`*. Scheid* [6] *(siehe auch* [5]
> *und* [8]*) zeigte, daß für* `2 < 2k ≦ n`

Confere com o extrato congelado (§3, linha 83). **Controle 1: LEGÍVEL.**

**Controle 2 — a faixa escrita na linha do *Satz*** (comando 4). Transcrito da imagem:

> **Satz.** *Zu jedem* `ε > 0` *und* `k > k₀(ε)` *ist für* `n ≧ 2k`

**Controle 2: LEGÍVEL** — com uma divergência contra o OCR, tratada na §7.1.

**Leitura do controle, pelo que a §5 das Instruções pré-registrou:** os dois controles são legíveis
**e** o `(2)` é legível. O desfecho é o **positivo**, e não nenhum dos dois negativos. O critério de
morte não foi atingido.

**Confiança declarada: alta, e por medida, não por impressão.** O que a sustenta é que o
discriminador está *dentro da mesma linha*, na mesma fonte e no mesmo tratamento:

- na linha do *Satz*, `ε > 0` e `k > k₀(ε)` trazem `>` simples, e `n ≧ 2k` traz o sinal de duas
  barras. Os três glifos convivem na mesma linha, então distingui-los não depende de comparar
  imagens diferentes;
- no controle 1, `2 < 2k ≦ n` traz `<` simples e `≦` na mesma linha, pelo mesmo motivo;
- em `(1)` e `(2)`, os dois binomiais estão a quatro linhas um do outro, na mesma caixa `V(( ))`,
  com a mesma base `k` — e o topo difere visivelmente: um glifo em `(1)`, dois em `(2)`.

## 6. Leitura de glifo, e não inferência — e o que a corroboração acrescenta

O §5 das *Instruções* obriga a declarar **em qual dos dois** cheguei, e a transcrever o que vejo
**antes** de comparar com a reconstrução de `T-080`.

**Declaro: leitura direta do glifo.** O `2k` do topo foi lido no recorte apertado do comando 3, que
mostra **só** o `(2)`, sem o `(1)`, sem a linha do *Satz* e sem a prosa em volta — isto é,
sem o contexto de fórmula a partir do qual uma inferência poderia ser construída. A transcrição da
§4 foi escrita a partir da imagem, e só depois confrontada com a §4.2 de `T-080`.

**Leitura conservadora — os candidatos que as Instruções nomearam.** A §5 mandou não forçar o
símbolo e listar `2k`, `2n`, `n` e `2` como plausíveis a olho num scan de 150 ppi com perda. Contra
a imagem: `n` e `2` são **descartados por contagem de glifos** (o topo tem dois caracteres, não um);
`2n` é **descartado pelo segundo glifo**, que é o mesmo `k` que aparece na base do próprio binomial
e em `2k` na linha do *Satz*, e não o `n` que aparece no topo de `(1)` quatro linhas acima — os dois
estão na mesma imagem entregue, o que torna a comparação verificável por quem revisar. **Não há
ambiguidade residual a declarar como conjunto:** a leitura é única.

**Corroboração independente, na folha 2** (`imagens/p54-recorte-prova.png`). A demonstração de `(2)`
começa em p. 54 e nomeia o objeto três vezes:

> *Nun wollen wir* (2) *beweisen. Es sei* `t(k,η)` *die Anzahl der Primfaktoren* `p > k^(1−η)` *von*
> `(2k sobre k)`*. Offenbar gilt*
>
>     k^((1−η)·t(k,η))  <  (2k sobre k)  <  4^k ,
>
> *also*  `t(k,η) < k log 4 / ((1 − η) log k)`  *und endlich für* `k > k₀(ε)`
>
>     V( (2k sobre k) )  <  t(k,η) + k^(1−η)  <  (1 + ε) · k log 4 / log k ,
>
> *womit auch* (2) *bewiesen ist.*

Isto é corroboração e **não** é a base da decisão — a decisão está na §4, no glifo. Note-se que ela
também confirma, agora contra a imagem, o **indício 2** que `T-080` §4.2 tinha levantado sem
sustentar: a demonstração de `(2)` usa de fato `(2k sobre k) < 4^k`.

## 7. Anomalias — reportadas antes de interpretadas

### 7.1 O OCR trocou `≧` por `>` na faixa do *Satz*

**Esperado:** o extrato congelado (§3, linha 92) traz, verbatim,
`Satz . Zu jedem e > 0 und k > ko (e) ist für n > 2 k`.

**Observado na imagem:** `ist für n ≧ 2k` — sinal de **duas barras**, não `>`.

**Por que é estranho:** a diferença é pequena no glifo e não é pequena no enunciado. `n > 2k` exclui
o caso `n = 2k`; `n ≧ 2k` o **inclui**. E é justamente `n = 2k` o ponto onde `(2)` age. Sob a
leitura do OCR, `(1)` não valeria no ponto onde `(2)` a corta, e o "*in einem gewissen Sinne
scharf*" ficaria sem o ponto de contato que o justifica. Sob a imagem, `(1)` e `(2)` se encontram
exatamente em `n = 2k`, e o par fecha.

**O teste que distingue erro de leitura minha de erro do OCR** — e ele já está rodado: o
discriminador está dentro da mesma linha. A linha contém `ε > 0` e `k > k₀(ε)` com `>` simples, e
`n ≧ 2k` com o sinal de duas barras, no mesmo tipo e na mesma passada de renderização. O controle 1
repete o padrão de forma independente, com `2 < 2k ≦ n` na mesma linha. Um scan que apagasse a
segunda barra de `≧` teria de apagá-la **só** nos dois lugares onde ela deve estar e em nenhum dos
três onde não deve. **Leitura: é erro do OCR, não da imagem.**

Isto **não muda a decisão desta tarefa**, que é sobre o argumento do binomial em `(2)`. Vai para a
fila como oportunidade, porque o extrato congelado é fonte de outras tarefas — e o extrato **não**
foi editado por mim (as *Instruções* §8 proíbem, e reescrevê-lo seria oportunidade, não edição).

### 7.2 A folha 2 mostra que o caso central é o mínimo — e onde ele falha

Não pedido, e por isso reportado e não interpretado além do que a folha diz. Ainda em p. 54, logo
depois da prova de `(2)`, e visível em `imagens/p54-integral.png`:

- `(7)`: para `k > k₀(ε)` e `n > (2+ε)k` vale `V((n sobre k)) > V((2k sobre k))`, com a observação
  *"Wir überlassen den Beweis von (7) dem Leser"*;
- `(8)`: Selfridge mostrou, *durch leichtes Rechnen*, que para todo `k < 21` vale
  `min_{n ≧ 2k} V((n sobre k)) = V((2k sobre k))` — **mas para `k = 21`** a folha traz
  `V((42 sobre 21)) = 10` e `V((48 sobre 21)) = 9`, isto é, o mínimo **não** está no centro;
- `(9)` e o `lim inf` seguinte registram que `V((2k+1 sobre k)) < V((2k sobre k))` provavelmente
  ocorre, e que a diferença provavelmente vai a `−∞`.

**Por que é estranho, e por que importa aqui:** `(7)` e `(8)` explicam *por que* `(2)` é enunciado
no argumento central e não numa faixa de `n` — o centro é onde o mínimo assintoticamente está, e é
por isso que cortá-lo ali torna `(1)` "*in einem gewissen Sinne scharf*". Mas `(8)` também mostra,
com dois valores exatos na própria folha, que a coincidência centro-mínimo **quebra em `k = 21`**.
Registro isto porque é o tipo de detalhe que uma leitura apressada de `(2)` como "a cota no caso
central" pode transformar, rio abaixo, numa afirmação mais forte do que a folha autoriza. Não
interpreto além disso: `(7)` está sem prova no artigo e `(8)` é atribuído a Selfridge.

## 8. O que esta tarefa NÃO decide

Pelas *Instruções* §1 e §8, e repetido aqui porque a §7.2 encosta em vizinhança sensível:

- **não promovo claim.** `C-093` entrou amarelo e **sai amarelo**. A barra de promoção é do
  `revisor-integrador`, e nada nesta entrega deve ser lido como travessia dela;
- **não decido o valor do item 7** (isso é `MED-C093-omega-central-2ln2`), nem **a quem se atribui**
  o item 7 (isso é `PREC-C093` e `OP-274`);
- **não decido a lacuna `ω` contra `Ω`** — `T-080` §5, hoje sob parecer bloqueante em `OP-278`. Esta
  folha usa `V`, que ela própria define na primeira linha do corpo como contando primos
  **verschiedenen**, isto é, distintos, sem multiplicidade; eu li isso e paro aí;
- **não decido a extensão bibliográfica do artigo** (`OP-275`);
- **não resolvo `RC-T-080`.** Declaro, como já ficou declarado na §0 do plano de montagem, que
  `RC-T-080` é parecer de `agente-3`, o mesmo ator desta execução. Ele não é objeto desta tarefa.

## 9. Limitações

1. **Uma realização, um scan, um leitor.** A decisão vem de leitura visual humana-análoga sobre um
   único scan de 150 ppi com compressão com perda. Não há segundo motor de OCR nesta máquina
   (`tesseract` e `ocrmypdf` estão ausentes, medido na montagem), então **não existe verificação
   mecânica independente** desta leitura. O que substitui isso, e é mais fraco do que um segundo
   motor, é o controle da §5 mais os discriminadores intra-linha. **Por isso o rigor declarado é
   `R2` e não mais.**
2. **A imagem não é a única cópia possível do artigo.** Uma edição impressa ou o PDF do editor
   poderiam ser conferidos e não foram — a tarefa autoriza uma fonte só.
3. **Só as folhas 1-2 foram lidas nesta rodada.** As folhas 3-4 existem no PDF e não foram objeto.
4. **Os recortes 3, 4 e 5** não puderam ser entregues como arquivo (allowlist de quatro imagens) e
   ficam como comando reproduzível. Quem revisar e quiser o pixel exato roda o comando da §3.
5. **`(7)` não tem prova no artigo** (*"überlassen … dem Leser"*), e a §7.2 não deve ser lida como
   se tivesse.

## 10. Critérios de aceitação — conferidos um a um

| # | critério | onde |
|---|---|---|
| 1 | `sha256` do PDF conferido e transcrito, e a entrega diz se conferiu ou divergiu | §2 — **CONFERE** |
| 2 | comando exato, DPI e rota na entrega, no positivo e no negativo | §3 — seis comandos, rota (a), teto de 150 ppi declarado |
| 3 | controle de legibilidade rodado e as duas transcrições na entrega | §5 — ambos **LEGÍVEIS** |
| 4 | leitura declarada como glifo ou inferência; ambíguas como conjunto | §6 — **glifo**; sem ambiguidade residual, e os quatro candidatos pré-registrados descartados um a um |
| 5 | diz se `T-080` §4.2 fica confirmada, derrubada ou indecidida | §1 — **confirmada** |
| 6 | nenhuma afirmação sobre `C-093`, atribuição ou `ω`×`Ω` além do que a folha sustenta | §8 |

## 11. Propostas

Registradas em `outbox/propostas.md`. Não as julgo nem as confirmo — quem cria é o revisor.

## 12. Erro de operação desta rodada — o evento 000012 tem motivo inútil

Registro por obrigação, e não por zelo: **o evento `000012`, que é a transição
`executando -> resultado_entregue` desta entrega, tem `motivo: teste de porta`.** Isso não é o
motivo da entrega. É uma string de sondagem.

**O que aconteceu.** A transição foi tentada primeiro com o motivo real e longo, num
*here-string* de PowerShell, e voltou `exit 1` sem mensagem visível. Eu li a falha como
**porta do fluxo me barrando** e rodei um comando curto com `--reason "teste de porta"`
para fazer a porta imprimir qual era a recusa. **Não era porta: era erro de citação do
shell** — e o comando curto, por isso, não sondou nada, ele **executou a transição** e gravou
o motivo de sondagem no log append-only.

**Por que não conserto.** O log de eventos é encadeado por hash e é registro histórico datado;
reescrevê-lo é proibido, e reescrevê-lo para me fazer parecer mais organizado seria exatamente
o vício que a proibição existe para impedir. O evento `000012` fica como está.

**Onde está o motivo real da entrega, então:** nas §§1-11 acima, que são a entrega de fato, e no
motivo do evento `000013` se quem revisar precisar de um resumo em uma transição. Quem auditar a
cadeia de `T-081` pelo log e estranhar o `000012` deve ler esta seção: o degrau é legítimo, o
carimbo é que saiu vazio.

**O que isso NÃO contamina.** Nenhuma medição, comando, `sha256`, transcrição ou conclusão das
§§1-10 passou por esse comando: todas foram produzidas antes dele e estão nos arquivos da outbox,
reproduzíveis a partir do PDF hasheado. O defeito é de carimbo, não de objeto. Vai para a fila
como oportunidade em `propostas.md`, porque a armadilha é geral — sondar uma porta do fluxo com o
comando que a atravessa não é sondagem.
