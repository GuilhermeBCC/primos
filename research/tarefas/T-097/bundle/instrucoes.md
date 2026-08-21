---
id: bundle:ac6ab29c-439e-46f5-a9fa-ef28caad7b8f:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:ac6ab29c-439e-46f5-a9fa-ef28caad7b8f
---

# Instrucoes

Proposta pelo executor de T-094, confirmada por agente-3. Motivo declarado: T-094 mediu troca de sinal entre 10^6 (`+6.638792e-4`) e 10^7 (`-3.050803e-3`) sem nenhum ponto entre as duas escalas, e o unico evento estrutural conhecido nesse intervalo e a janela `[5M,50M]` passar de vazia a povoada (`n = 0` a 10^6, `n = 83` a 10^7, lidos das tabelas `M2` das duas saidas) CRITERIO DE MORTE: morre se as tres escalas intermediarias derem separacao de mesmo sinal que 10^6 (positiva) e a troca de sinal ficar confinada ao intervalo `(6e6, 1e7)` sem que `vv` mude nesse intervalo, porque entao a mudanca de `vv` nao e a causa NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto,
registre a lacuna sem pesquisar por conta propria.

### O objetivo completo, e o que `tarefa.md` corta

`tarefa.md` traz o objetivo inteiro — nao houve corte. O verbatim da **proposta 2** de
`research/tarefas/T-094/outbox/propostas.md` (congelada neste bundle), aceita por `agente-3` no
papel de `revisor-critico` em 2026-08-21 (`RC-T-094`, secao *Propostas do executor — decisao*,
tambem congelado):

> **objetivo:** medir `ambas - baseline` refinado em 3 escalas intermediarias entre 10^6 e 10^7
> (`2e6`, `3.16e6`, `6e6`), todas com `vv = 4` ou `vv = 5` declarado, para decidir se a troca de
> sinal e uma transicao suave ou coincide com a escala em que a quinta janela passa a ser
> povoada

> **morte:** morre se as tres escalas intermediarias derem separacao de mesmo sinal que 10^6
> (positiva) e a troca de sinal ficar confinada ao intervalo `(6e6, 1e7)` sem que `vv` mude
> nesse intervalo, porque entao a mudanca de `vv` nao e a causa

**Leia as quatro secoes seguintes antes de rodar qualquer coisa.** Duas medem problemas do
enunciado; duas pre-registram aritmetica que voce nao precisa descobrir rodando. Nenhuma delas
te autoriza a reescrever o criterio de morte.

### O que o criterio de morte de fato exige — a leitura, pre-registrada antes de qualquer corrida

O criterio tem duas clausulas, ligadas por `e`:

1. **as tres escalas intermediarias dao separacao positiva** (mesmo sinal que 10^6);
2. **a troca de sinal fica confinada a `(6e6, 1e7)` sem que `vv` mude nesse intervalo.**

**A clausula 2 e verdadeira por construcao, e isso e conferivel no fonte congelado sem rodar
nada.** `vv` e o numero de janelas povoadas (`m2_ec_logdetrend.cpp:270-273`), e as janelas sao
fixas em `wins[]` (`:251-254`):

```
{5e2,5e3} {5e3,5e4} {5e4,5e5} {5e5,5e6} {5e6,5e7} {5e7,5e8} {5e8,1e9}
```

**Nenhuma fronteira de janela cai dentro de `(6e6, 1e7)`** — a anterior e `5e6`, a seguinte e
`5e7`. Como o maior `X` amostrado e sempre menor que `MAX_P` (`:156-158`; medido: `9917759`
para `MAX_P=1e7`, `T-094:resultado` §6), toda escala em `(6e6, 1e7)` tem exatamente as mesmas
cinco janelas povoadas. Logo `vv = 5` em todo o intervalo, e a segunda metade da clausula 2 nao
pode falhar.

**Consequencia, e ela e o contrario da de `T-096`:** o criterio **e** satisfazivel — mas o
veredito repousa **inteiramente** na clausula 1, isto e, no sinal dos tres pontos
intermediarios. Nao ha aqui o defeito de `OP-347` (parentese que nomeia um padrao que nenhuma
medicao produz, e por isso nao pode disparar): aqui a clausula redundante e a que **sempre**
vale, e a que carrega o conteudo empirico e a primeira. Voce **nao reescreve** o criterio
(`montador-contexto.md` §4). Voce reporta o veredito da clausula 1 ponto a ponto e **declara**
que a clausula 2 foi conferida no fonte e nao na medicao, com a citacao de linha acima.

### `vv` por escala — pre-registrado aqui, para nao ser ajustado depois

A mesma aritmetica de `wins[]` fixa `vv` em cada escala **antes** de qualquer corrida. O ponto
mais alto amostrado fica em `~0.9917 x MAX_P` (o penultimo alvo log-espacado de 1200 pontos
entre `500` e `MAX_P`; medido: `993683` para `MAX_P=1e6` em `T-093:resultado` §12, `9917759`
para `MAX_P=1e7` em `T-094:resultado` §6):

| escala | `MAX_P` | topo amostrado previsto | janelas povoadas | **`vv` previsto** |
|---|---|---|---|---|
| 10^6 | `1000000` | `~9.92e5` | 4 primeiras | **4** (medido: 4) |
| `2e6` | `2000000` | `~1.98e6` | 4 primeiras | **4** |
| `3.16e6` | `3160000` | `~3.13e6` | 4 primeiras | **4** |
| `10^6.5` | `3162278` | `~3.14e6` | 4 primeiras | **4** |
| `6e6` | `6000000` | `~5.95e6` | 5 primeiras | **5** |
| 10^7 | `10000000` | `9917759` | 5 primeiras | **5** (medido: 5) |

**A transicao `vv = 4 -> 5` esta prevista em `MAX_P ~ 5.04e6`** (o `MAX_P` cujo topo amostrado
cruza `5e6`). Ela cai **entre `3.16e6` e `6e6`**, e nao dentro de `(6e6, 1e7)`.

Isto e **previsao**, nao medicao: **confira `vv` em cada corrida** lendo a coluna `n` da tabela
`M2` de cada saida (comando de `T-094:resultado` §10:
`sed -n '/M2 tabela/,/\[500M,1G\]/p' <saida> | awk '{print $1, $NF}'`). **Se algum `vv` medido
divergir da previsao, isso e resultado e vai em `resultado.md`** — a previsao esta escrita aqui
justamente para nao poder ser ajustada depois de vista.

**O que a previsao ja diz sobre o desenho da tarefa, e voce reporta sem contornar:** os pontos
`2e6`, `3.16e6` e `10^6` vem da **mesma** funcao objetivo (4 janelas); `6e6` e `10^7` vem de
**outra** (5 janelas). Comparar sinal entre os dois grupos e comparar entre funcoes objetivo
diferentes — que e exatamente o confundidor que `T-096` existe para controlar. Diga isso no
resultado ao apresentar a serie; **nao** conclua qual grupo esta certo.

### Defeito 1 — a tarefa nao controla o eixo do modo de detrending, e ha parecer bloqueante aberto sobre isso

`RC-T-094` (severidade `bloqueante`, estado `aberta`, congelado neste bundle) e `OP-345`
(`aberta`, `papel_alvo: diretor`, congelada) mediram, sobre as **mesmas** corridas de T-094 e
sem corrida nova, que o sinal de `ambas - baseline` **inverte com o modo de detrending**.
`OP-345` nomeia esta tarefa: *"as duas tarefas confirmadas na mesma rodada (`T-096`, `T-097`)
nasceram citando-a — e **nenhuma das duas controla o eixo do modo de detrending**"*.

Tabela reconferida **por esta montagem**, das linhas `REFINO` das saidas anexadas de T-094
(`.txt` fora do bundle; ver *O que ficou de fora*), coluna `alpha_refinado`
(`theta = alpha + 0.5`, e a subtracao nao muda):

| escala | `LINEAR` (o modo do criterio) | `LOG` | `LOGFIT` |
|---|---|---|---|
| 10^6 | **`+6.638792e-4`** | **nao medido no acervo** | **nao medido no acervo** |
| 10^7 | **`-3.050803e-3`** | `+4.658999e-4` | `+3.173213e-3` |
| 10^8 | `+1.833662e-3` | `-5.635755e-4` | `+1.644192e-3` |
| 10^9 | `+4.989895e-4` | `-5.103873e-4` | `+9.429141e-4` |

Aritmetica desta montagem para as duas linhas do meio, digito a digito, das linhas `:37`,
`:38` e `:39` de cada saida de T-094:

| escala / modo | `baseline` | `ambas` | `ambas - baseline` |
|---|---|---|---|
| 10^7 `LINEAR` | `0.466684837411` | `0.463634034457` | `-3.050802954e-3` |
| 10^7 `LOG` | `0.047925915559` | `0.048391815528` | `+4.65899969e-4` |
| 10^7 `LOGFIT` | `0.152394818948` | `0.155568032435` | `+3.173213487e-3` |
| 10^8 `LINEAR` | `0.336419592733` | `0.338253254687` | `+1.833661954e-3` |
| 10^8 `LOG` | `0.053680843672` | `0.053117268168` | `-5.63575504e-4` |
| 10^8 `LOGFIT` | `0.139799918077` | `0.141444110291` | `+1.644192214e-3` |

**Por que isso morde exatamente esta tarefa.** O titulo diz *"localizar a troca de sinal da
separacao entre 10^6 e 10^7"*. **Essa troca so existe sob `LINEAR`.** Sob `LOG` a serie e
positiva a 10^7 e so vira negativa depois, a 10^8; sob `LOGFIT` nao ha troca em nenhuma das
escalas medidas. A pergunta da tarefa e, portanto, uma pergunta sobre o par (modo, escala), e o
criterio de morte esta pre-registrado em `LINEAR`. **O criterio continua valendo como escrito** —
`LINEAR` e o modo de toda a serie de `T-093` e `T-094`, e o pre-registro nao se reescreve.

**A resposta e barata e por isso e obrigatoria: o programa ja imprime os quatro modos em toda
corrida** (`m2_ec_logdetrend.cpp:281-284`, e as quatro linhas `REFINO` do patch). Reportar a
tabela por modo **nao custa corrida nenhuma**. Os criterios de aceitacao abaixo a exigem, e
exigem tambem que o veredito do criterio de morte seja calculado **so** sobre `LINEAR`, com as
outras tres colunas ao lado como contexto.

**As suas corridas de 10^6 fecham as duas celulas vazias da tabela acima.** As saidas de 10^6 de
T-094 nao foram anexadas — a allowlist daquela outbox as recusava (`OP-344`, `aberta`,
`papel_alvo: montador-contexto`, congelada aqui; `T-094:resultado` §14 item 3). Custam `2.6s`
por corrida. Rodar 10^6 aqui e o que torna a serie inteira homogenea e o que faz `LOG` e
`LOGFIT` a 10^6 existirem no acervo pela primeira vez. **Isso e reportagem, nao conclusao.**

### Defeito 2 — `3.16e6` tem duas leituras, e esta montagem manda medir as duas em vez de escolher

O criterio nomeia a escala intermediaria do meio como `3.16e6`. Ha duas leituras defensaveis:

| leitura | `MAX_P` | de onde vem |
|---|---|---|
| **literal** | `3160000` | o que a linha `morte:` de `PROP-T-094` escreve, copiado verbatim para `tarefa.md` por `planejar.js` |
| **log-espacada** | `3162278` | `10^6.5`, o ponto medio geometrico de `[10^6, 10^7]`, que e o que as outras duas escalas (`2e6 ~ 10^6.30`, `6e6 ~ 10^6.78`) aproximam |

A diferenca e `0.072%` em `MAX_P`. **Esta e a mesma classe que `OP-342` mede em `T-094`**
(*"criterio de morte diz intervalo interpolado e as duas convencoes de interpolacao diferem"*) e
que `OP-347` mede em `T-096`: a letra do criterio admitindo mais de uma conta. `OP-342` esta
`aberta` e congelada aqui.

**Esta montagem nao escolhe, e nao reescreve o criterio: manda rodar as duas.** Um par de
corridas a mais custa `~14s` (aritmetica na secao de custo). As duas leituras caem do **mesmo
lado** da fronteira `5e6`, entao `vv = 4` nas duas e a escolha **nao pode** mudar `vv` — mas
pode, em principio, mudar o sinal, e e por isso que as duas sao medidas em vez de assumidas.

**Se as duas derem o mesmo sinal**, registre que a ambiguidade nao decidiu nada nesta tarefa
(como `T-094:resultado` §3 fez com `OP-342`) e use a **literal** (`3160000`) no veredito. **Se
derem sinais diferentes**, isso e o resultado: reporte as duas lado a lado, declare que o
veredito do criterio depende da convencao, e **nao escolha** — quem decide leitura de criterio
pre-registrado e o `revisor-critico`, nao voce.

### O que ja esta medido, e que voce **nao** remede

Numeros conferidos, com fonte congelada. Cite destes; nao os reproduza de memoria.

**A serie de quatro pontos sob `LINEAR`** (`T-094:resultado` §11, `PROP-T-094` *Material para
OP-332* item 1, os dois congelados):

| escala | `ambas - baseline` | `vv` | fonte |
|---|---|---|---|
| 10^6 | `+6.638792e-4` | 4 | `T-093:resultado` §12, reproduzido a 12 digitos por `T-094` §4 |
| 10^7 | `-3.050803e-3` | 5 | `T-094`, linhas `REFINO LINEAR` das duas saidas de 10^7 |
| 10^8 | `+1.833662e-3` | 6 | `T-094` §9 |
| 10^9 | `+4.989895e-4` | 7 | `T-093:resultado` §7.1 |

**Os `theta` refinados a 10^6** (`T-093:resultado` §12, as quatro variantes a 12 digitos):

| variante | amostras | intervalo | `theta` refinado |
|---|---|---|---|
| `baseline` | `1130` | `[503, 993683]` | `0.914918165457` |
| `grade` | `1130` | `[503, 993683]` | `0.914918161460` |
| `amostras` | `956` | `[503, 992429]` | `0.915582043206` |
| `ambas` | `956` | `[503, 992429]` | `0.915582044617` |

`0.915582044617 - 0.914918165457 = +6.63879160e-4`. **As suas duas corridas de 10^6 tem de
reproduzir estes dois numeros a 12 digitos** — e o controle de reproducao da cadeia
patch/`sed`/compilacao, o mesmo que `T-094` §4 fez. Se nao reproduzirem, **pare e reporte**: a
cadeia esta diferente e nenhum ponto novo pode ser lido.

**As sete contagens `n` por janela** (`T-094:resultado` §10, congelado), que dao os `vv` medidos:

| corrida | `[500,5K]` | `[5K,50K]` | `[50K,500K]` | `[500K,5M]` | `[5M,50M]` | `[50M,500M]` | `[500M,1G]` | `vv` |
|---|---|---|---|---|---|---|---|---|
| `baseline` 10^6 | 295 | 363 | 363 | 109 | 0 | 0 | 0 | 4 |
| `ambas` 10^6 | 260 | 303 | 302 | 91 | 0 | 0 | 0 | 4 |
| `baseline` 10^7 | 242 | 279 | 279 | 279 | 83 | 0 | 0 | 5 |
| `ambas` 10^7 | 212 | 232 | 232 | 233 | 69 | 0 | 0 | 5 |

**Os dois controles de nulidade a 10^7** (`T-094:resultado` §6): `baseline` vs `grade` =
`4.458e-9`; `amostras` vs `ambas` = `2.963e-9`; limiar `1e-6`. A 10^6, `3.997e-9`
(`T-093` §12); a 10^9, `1.679e-9` e `3.720e-10`. `RC-T-093` Achado 2 provou que a terceira
separacao e a **soma exata** das duas primeiras: sao **dois** nulos, nao tres — nao conte um
terceiro como medicao independente.

**A bit-identidade a montante** (`T-094` §6): `baseline` vs `grade` identicos por `diff -q`,
`amostras` vs `ambas` identicos, e `baseline` vs `amostras` **difere** (par de sanidade, que tem
de diferir, senao "identico" significaria que as trocas nao pegaram).

**`theta` RAW satura em todas as escalas ja medidas**: `REFINO RAW` traz `iters = 0` e
`SATURADO-NAO-REFINADO`, com `alpha_grade = 0.700000000000` na grade larga e
`0.600000000000` na estreita — os dois tetos de grade (`OP-318`, congelada). Escopo de `T-089`,
nao seu.

**A largura final do bracket NAO e barra de erro.** Ela vale `1.110223e-16` nas corridas de
10^7 — epsilon do `double`. `OP-339` (`papel_alvo: montador-contexto`, congelada) registra que
`T-093` recebeu essa instrucao errada; **este bundle nao a repete**. A largura vale como
diagnostico de que a secao aurea rodou (`iters = 60`, `estado = refinado`) e de mais nada.
`OP-340` (60 iteracoes sem criterio de parada) foi herdada **sem conserto**, de proposito, para
manter comparabilidade com `T-093` e `T-094`.

### A edicao — o unico `sed` novo e o de `MAX_P`

A cadeia e a de `T-094:resultado` §2, herdada de `T-093:resultado` §2. Nao ha edicao nova nesta
tarefa: as trocas `A` e `B` e o patch do refinador sao os mesmos, e so `MAX_P` muda.

1. **Fonte congelado** — `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp`,
   congelado neste bundle em `bundle/arquivos/`. Confira o `sha256` **antes** de cada bloco:
   `bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a`. **Nunca edite o original**
   — copie para diretorio de trabalho fora do repositorio;
2. **Patch do refinador** — transcrito **integral** na ultima secao deste briefing. Extraia-o do
   texto por script (`awk` sobre as cercas de codigo), **nao a mao**: foi assim que `T-094` §2
   evitou erro de copia. `sha256` do patch como `T-094` o gravou:
   `3d5596c998654ffea8c0fe27d194592345b757b613d697960da7d0b26bf19155`;
3. **Verificacao do patch, nos dois sentidos** — as marcas `cv_at`, `SATURADO-NAO-REFINADO` e
   `CURVA_CV_HEADER` tem de **existir**, e nenhum `printf` com `%.4f` pode sobreviver no bloco de
   `theta`;
4. **Troca A** (grade de busca em `alpha`, doada por `m2_ec_fast.cpp:273-274`), so em `grade` e
   `ambas`: `ti<4000` -> `ti<3000` e `alpha=-0.3+1.0*ti/3999.0` -> `alpha=-0.2+0.8*ti/2999.0`;
5. **Troca B** (numero de alvos de amostragem, doada por `m2_ec_fast.cpp:149-150`), so em
   `amostras` e `ambas`: `i<1200` -> `i<1000` e `*i/1199.0` -> `*i/999.0`;
6. **`MAX_P`** — `MAX_P=1000000000LL` -> `MAX_P=<N>LL`, com `<N>` inteiro literal da tabela de
   corridas abaixo. **Este e o unico grau de liberdade novo da tarefa**;
7. **Cada `sed` conferido nos dois sentidos** — a constante nova presente **e** a antiga ausente.
   Um `sed` que nao pega produz uma corrida silenciosamente errada, e foi por isso que `T-093` e
   `T-094` puseram o `grep` duplo em cada passo;
8. **Compilacao**, a linha do cabecalho do proprio fonte (`:11`):
   `g++ -O3 -march=native -std=c++17 -o m2log <fonte> -lm`;
9. **Execucao**, com `date +%s.%N` em volta, e no topo de cada saida: `sha256` do fonte
   congelado, `sha256` da copia editada compilada, versao do `g++`, linha de compilacao, escala
   e `MAX_P`; no rodape, `tempo_de_parede_s`.

O script de `T-094` (`outbox/codigo/medir-terceira-escala.sh`) ja faz exatamente estes nove
passos e ja recebe `MAX_P` e sufixo como argumentos — ele **nao** esta congelado (`.sh` sem
front matter; ver *O que ficou de fora*), mas os nove passos acima sao a sua ordem integral.
Se voce reescrever o script, publique-o em `codigo/medir-escalas-intermediarias.sh` (allowlist
opcional).

### As corridas — o que rodar, e por que cada uma

**Dezesseis corridas. Todas com o mesmo binario-base e o mesmo patch; so `MAX_P` e as trocas
mudam.**

| # | escala | `MAX_P` (literal para o `sed`) | sufixo do arquivo | variantes | por que |
|---|---|---|---|---|---|
| 1-2 | 10^6 | `1000000` | `1e6` | `baseline`, `ambas` | **ancora inferior e controle de reproducao**: tem de bater a 12 digitos com `T-093` §12. Fecha `LOG`/`LOGFIT` a 10^6, hoje ausentes do acervo (`OP-344`) |
| 3-6 | `2e6` | `2000000` | `2e6` | `baseline`, `grade`, `amostras`, `ambas` | **primeiro ponto intermediario** (`vv = 4`), com os **dois controles de nulidade** no regime de 4 janelas |
| 7-8 | `3.16e6` | `3160000` | `3p16e6` | `baseline`, `ambas` | **segundo ponto intermediario, leitura literal** (`vv = 4`) |
| 9-10 | `10^6.5` | `3162278` | `1e6p5` | `baseline`, `ambas` | **segundo ponto intermediario, leitura log-espacada** (`vv = 4`). Defeito 2 |
| 11-14 | `6e6` | `6000000` | `6e6` | `baseline`, `grade`, `amostras`, `ambas` | **terceiro ponto intermediario** (`vv = 5`), com os **dois controles de nulidade** no regime de 5 janelas — o primeiro ponto do outro lado da fronteira `5e6` |
| 15-16 | 10^7 | `10000000` | `1e7` | `baseline`, `ambas` | **ancora superior e controle de reproducao**: tem de bater com `-3.050803e-3` de `T-094` |

**Por que as duas ancoras rerodam, e nao sao apenas citadas.** Sao `~47s` dos `~2,5 min` totais.
Sem elas a serie de seis pontos mistura numeros de tres tarefas, tres blocos de compilacao e
tres sessoes de maquina; com elas, os seis pontos vem do **mesmo binario-base, na mesma maquina,
no mesmo bloco**, e as duas pontas sao **conferiveis** contra numeros ja publicados. Uma ancora
que nao reproduz e um resultado — reporte e pare.

**Por que os controles de nulidade rodam em `2e6` e `6e6`, e nao em todas.** Eles medem que o
refinador nao esta quebrado no regime de janelas em questao. Ha um regime de cada lado da
fronteira `5e6`, e um controle em cada um cobre os dois. Rodar em `3.16e6` tambem seria um
terceiro no mesmo regime de `2e6`: nao compra nada e custa `~14s` — se voce rodar assim mesmo, a
allowlist aceita (`tabelas/saida_baseline_extra.txt`, `tabelas/saida_ambas_extra.txt`), mas nao
e exigido.

### Custo, com a aritmetica para voce nao ter de adivinhar

**Medido** (`T-094:resultado` §13, `PROP-T-094` *Material para OP-341*, congelados; `date +%s.%N`
em volta de cada execucao, corridas em sequencia e sem concorrencia):

| escala | `tempo_de_parede_s` medido |
|---|---|
| 10^6 | `2.6` (duas corridas) |
| 10^7 | `18.7` a `22.7` (quatro corridas) |
| 10^8 | `208.7` a `223.0` (duas corridas) |

**Estimado por interpolacao entre os pontos medidos** — e marcado como estimativa, nao como
medicao:

| escala | corridas | estimativa por corrida | subtotal |
|---|---|---|---|
| 10^6 | 2 | `2.6s` (medido) | `~5s` |
| `2e6` | 4 | `~5s` | `~20s` |
| `3.16e6` | 2 | `~7s` | `~14s` |
| `10^6.5` | 2 | `~7s` | `~14s` |
| `6e6` | 4 | `~13s` | `~52s` |
| 10^7 | 2 | `~21s` (medido) | `~42s` |
| **execucao** | **16** | | **`~2,5 min`** |
| compilacao | 16 | `~3s` | `~1 min` |
| **total** | | | **`~3,5 min`** |

**Nenhuma corrida desta tarefa chega perto de 10^8.** Isto e o oposto de `T-096` (`~1h45m`,
dominada por duas corridas de 10^9) e o motivo pelo qual esta montagem pode exigir as duas
ancoras, as duas leituras de `3.16e6` e quatro controles de nulidade sem pesar. **Feche a tabela
de custo com os tempos medidos** — as linhas novas (`2e6` a `6e6`) sao material para `OP-341`,
que registra custo de corrida sem causa atribuida. Se a estimativa errar, diga por quanto: e
assim que `T-094` §13 fechou as linhas que o bundle dele marcava "nao medido".

### Portao de precedencia — o que esta montagem procurou, e o que achou

Busca por **constante e termo tecnico exato**, nao por tema, com as grafias corrigidas em nome de
`OP-074`, `OP-093` e `OP-253` (unicode, ASCII e LaTeX).

```
grep -rlF '3.16e6'   legacy/ research/
grep -rlF '3162277'  legacy/ research/
grep -rlF '6.638792' legacy/ research/
grep -rlF '3.050803' legacy/ research/
grep -rliE 'troca de sinal|sign change' legacy/ research/
grep -nE 'C-013|theta_EC|logdetrend' legacy/brain/.research/RETRACTIONS.md legacy/brain/REGISTRY.md
```

**`3.16e6` aparece em cinco arquivos e todos sao desta linhagem**: `PROP-T-094`,
`T-097/tarefa.md`, `T-099/tarefa.md` (a duplicata) e duas copias congeladas no bundle de
`T-096`. **`3162277` aparece uma vez, em
`legacy/labs/curvas_elipticas_schoof/codigo/modpolys/phi_103.txt`** — e coeficiente de polinomio
modular, sem relacao com escala de crivo; descartado por inspecao. **`6.638792` e `3.050803`
aparecem so** em `T-093`, `T-094`, `RC-T-093`, `RC-T-094`, `OP-342`, `OP-345` e bundles
congelados. **Nenhuma corrida de `m2_ec_logdetrend` entre 10^6 e 10^7 existe no acervo**: o
intervalo esta vazio, que e a premissa da tarefa, e ela confere.

Ausencia de precedente **nao** prova originalidade; prova so que ninguem mediu entre as duas
escalas.

**`troca de sinal` casa em outra linha de pesquisa** —
`legacy/labs/mertens_oscilacao_segunda_ordem/` (propostas `P-003`, `P-004`, diario) e
`legacy/labs/curvas_elipticas_schoof/LOG_PESQUISA.md`. Examinados: sao trocas de sinal de
**somatorios de Mertens** e de **contagens de cliques**, objetos sem relacao com o minimizador de
`CV` de `m2_ec_logdetrend`. **Casamento por tema, nao por objeto**; descartados, e registro que
olhei.

**O tema toca claim retratado, e por isso a secao de fronteiras abaixo e obrigatoria.**
`REGISTRY.md:22` lista `C-013` entre os **claims retratados** (`R-09`, `R-10`); `REGISTRY.md:101`
registra `θ_EC(Σa_p/√p, detrend linear) = 0.894` com marca `⚠️` e *"Drift residual é
logarítmico"*; `F-02_curvas_elipticas.md:7` traz `retracted: [C-012, C-013]` e `:30` retrata a
**interpretacao** (*"θ_EC = 0.894 mede GRH"*). Na divergencia entre `REGISTRY.md:101` (afirma o
valor) e `F-02:30` (retrata a interpretacao), **prevalece a leitura conservadora, a que nao
promove**: o valor e um numero que um programa imprime, a interpretacao esta morta, e esta tarefa
mede **em que escala um deslocamento de minimizador troca de sinal** — pergunta que sobrevive a
retratacao e nao a reabre.

**Nao ha retratacao que alcance a pergunta desta tarefa.** Registro que olhei, e registro que a
ausencia nao e prova de nada.

### As fronteiras que voce nao atravessa

1. **`R-09` retratou a soma.** `RETRACTIONS.md` retrata *"Σa_p/√p é soma correta para M₂ EC"*.
   Todo `theta` desta tarefa e calculado sobre essa soma. **Mais escalas nao promovem nada:**
   nada aqui conclui que a soma e a certa, que `theta_lin` perto de `0.89` mede GRH, ou que
   `0.503` esta ao alcance;
2. **`C-013` esta retratado e nao volta a valer aqui.** Ver o portao acima. Voce mede em que
   escala um deslocamento de minimizador troca de sinal, e so;
3. **`theta` RAW nao e desta tarefa.** `1.10` e `1.200` sao teto de grade (`OP-318`, congelada, e
   `OP-198`), e quantifica-los e `T-089`, na fila. O refinador vai marcar
   `SATURADO-NAO-REFINADO` com `iters = 0`, e **nao pode inventar digito**. Registre a marca e
   siga;
4. **`LOG` e `LOGFIT` sao contexto, e a reportagem e obrigatoria.** `cv_at` e a mesma funcao para
   os quatro modos, entao os quatro sao refinados de graca. **Voce reporta a tabela por modo**
   (defeito 1) e **nao conclui** qual modo e o certo: isso e `OP-304`, `T-087` e fronteira
   alheia. O veredito do criterio de morte sai **so** de `LINEAR`;
5. **A dependencia de escala e `OP-332`**, congelada aqui e `aberta`, `papel_alvo: curador`. Todo
   numero seu sobre comparacao **entre** escalas — a serie de seis pontos, a forma da transicao,
   qualquer tendencia — e **material para `OP-332`** e vai por `outbox/propostas.md`. **Nao abra
   oportunidade nova sobre dependencia de escala.** Sobre o modo de detrending, `OP-345` ja esta
   aberta pelo mesmo motivo: e material dela, **nao** oportunidade nova;
6. **Nao ajuste lei de escala.** Seis pontos com dois `vv` distintos nao sustentam `s ~ N^-g`, e
   propor formula fechada aciona o gate de tautologia, que nesta tarefa nao tem objeto e deve
   continuar sem ter. **Localizar onde o sinal troca nao e ajustar uma curva** — reporte o
   intervalo entre dois pontos medidos consecutivos, e nao uma raiz interpolada;
7. **Nao promova claim.** A barra e `AGENTS.md` §2.5 e quem a atravessa e o `revisor-integrador`,
   nao voce;
8. **Nao escreva em `legacy/`.** O `obsidian/` que a instrucao herdada de `planejar.js` cita
   **nao existe mais**: o commit `425706c` (2026-08-18) o renomeou para `legacy/` sem mover
   conteudo (`OP-170`, `OP-233`, as duas ja abertas — **nao registre de novo**). A proibicao vale
   para o caminho novo. Escreva **so** na `outbox/`;
9. **Nao reescreva o criterio de morte, em nenhuma das duas frentes** (a clausula `vv`, e a
   ambiguidade de `3.16e6` do defeito 2). Criterio alterado depois de a tarefa existir nao e
   pre-registro. O que voce faz e **medir as duas leituras e reportar lado a lado**.

### Criterios de aceitacao

A entrega e recusavel se faltar qualquer um destes. Todos sao produziveis com as 16 corridas
acima e nada mais.

1. **`vv` medido de cada uma das 16 corridas**, lido da coluna `n` da tabela `M2`, com as sete
   contagens por janela, **e a comparacao explicita com a previsao** da tabela de `vv` deste
   briefing. Divergencia, se houver, e resultado;
2. **A serie de `ambas - baseline` sob `LINEAR`** nas seis escalas, a 12 digitos, com `vv` ao
   lado de cada ponto e a fonte de cada um;
3. **A tabela `ambas - baseline` por modo** (`LINEAR`, `LOG`, `LOGFIT`) nas seis escalas — as
   celulas de 10^6 sao novas no acervo;
4. **O veredito do criterio de morte**, calculado **so** sobre `LINEAR`, com as duas clausulas
   separadas: a clausula 1 (sinal dos tres pontos intermediarios) medida, e a clausula 2
   declarada **conferida no fonte** (`wins[]`, `m2_ec_logdetrend.cpp:251-254`) e nao na medicao;
5. **As duas leituras de `3.16e6` lado a lado** (`3160000` e `3162278`), com a declaracao de se a
   ambiguidade mudou ou nao o veredito;
6. **O controle de reproducao das duas ancoras**: 10^6 contra `T-093` §12 a 12 digitos, e 10^7
   contra `-3.050803e-3` de `T-094`. Se qualquer um nao reproduzir, isso e o resultado principal
   e a tarefa para ali;
7. **Os dois controles de nulidade em `2e6` e em `6e6`** (`baseline` vs `grade`, `amostras` vs
   `ambas`), contra o limiar `1e-6`, com a comparacao aos valores ja medidos (`3.997e-9` a 10^6,
   `4.458e-9` e `2.963e-9` a 10^7). **Dois nulos por escala, nao tres** (`RC-T-093` Achado 2);
8. **A bit-identidade a montante por `diff -q`** em `2e6` e `6e6`, **incluindo o par de sanidade**
   `baseline` vs `amostras`, que **tem** de diferir;
9. **A barra de erro NAO derivada da largura do bracket** (`OP-339`). Se voce publicar barra de
   erro, derive-a da curvatura pela receita de `T-094:resultado` §7; se nao publicar, diga que
   nao publicou e por que. A largura do bracket entra so como diagnostico de `iters = 60`;
10. **O intervalo onde o sinal troca, expresso como par de pontos medidos consecutivos** — nunca
    como raiz interpolada (fronteira 6);
11. **A tabela de custo medido** das 16 corridas, material para `OP-341`;
12. **A declaracao explicita de qual comparacao cruza a fronteira de funcao objetivo**: quais
    pontos tem `vv = 4`, quais tem `vv = 5`, e que comparar sinal entre os dois grupos e comparar
    entre funcoes objetivo distintas;
13. **`sha256` do fonte congelado e da copia editada no topo de cada uma das 16 saidas**, e a
    verificacao nos dois sentidos de cada `sed` registrada;
14. **Nenhuma conclusao sobre modo de detrending, sobre lei de escala, sobre GRH ou sobre
    `C-013`.** Material vai para `outbox/propostas.md` enderecado a `OP-332` (escala) e `OP-345`
    (modo), sem abrir oportunidade nova sobre nenhum dos dois eixos.

### A outbox, e por que ela e larga

`OP-344` (`aberta`, `papel_alvo: montador-contexto`, congelada aqui) mediu o defeito que esta
allowlist existe para nao repetir: a outbox de `T-094` enumerava saidas **por escala** — dez
entradas, todas `*_1e7` ou `*_1e8` — e quando o executor cumpriu `agente-cientifico.md` §5 e
rodou o controle de reproducao a 10^6, **a allowlist recusava o `stdout` desse controle**. As
saidas de 10^6 de T-094 nao existem por isso.

Esta allowlist enumera **todas as 16 saidas** mais um par `extra`, as extracoes de curva, as
tabelas de sintese, o script e o patch. **Obrigatorias** sao `resultado.md` e as 12 saidas
`baseline`/`ambas` das seis escalas. Todo o resto e **opcional** — inclusive as quatro saidas de
controle de nulidade, que os criterios de aceitacao 7 e 8 exigem no texto do resultado mas que
nao devem bloquear a **entrega** se uma corrida falhar (`OP-249` mede o caso oposto, em que a
allowlist negou o que o integrador precisava).

Se voce precisar de uma saida que a allowlist nao tem, **isso e lacuna de montagem, nao sua**:
registre no resultado e devolva.

### Dois defeitos de rito que voce herda, e que nao sao seus

1. **`T-099` e byte a byte identica a esta tarefa.** `propor.js confirmar` nao e idempotente: as
   propostas de `T-094` foram confirmadas por `agente-3` e de novo por `agente-2` com `4m28s` de
   intervalo, e nasceram quatro tarefas onde deviam nascer duas — `T-098` = `T-096` e
   **`T-099` = `T-097`**, com objetivo e `criterio_de_morte` identicos byte a byte. Medido e
   registrado em `OP-348` (`aberta`, `papel_alvo: revisor-critico`, congelada aqui). **Nao rode
   `T-099`**, e nao registre isso de novo: quem decide qual par cancelar e o `diretor`;
2. **O carimbo de `papel`, `classe` e `prioridade` de `tarefa.md` nao foi escolhido por ninguem.**
   `propor.js confirmar` grava `agente-cientifico`, `pesquisa` e `3` em toda tarefa criada
   (`OP-212`, `aberta`). Aqui o carimbo **calha de estar certo** — a tarefa e de execucao
   cientifica —, mas nao o leia como decisao.

### Conflitos registrados por esta montagem

`montador-contexto.md` §5: conflito e objeto, nao obstaculo. Registro, e nao omito para
destravar.

| # | conflito | onde | como o bundle trata | oportunidade |
|---|---|---|---|---|
| 1 | a tarefa nao controla o eixo do modo de detrending, e o sinal que ela vai localizar so existe sob `LINEAR` | `RC-T-094` Achado 1; `OP-345`, que nomeia `T-097` | tabela por modo obrigatoria (criterio 3), veredito so sobre `LINEAR` (criterio 4), material para `OP-345` | **`OP-345`, ja aberta.** Nao abro nova |
| 2 | `3.16e6` admite duas leituras que diferem em `0.072%` de `MAX_P` | `tarefa.md`; `PROP-T-094`, linha `morte:` da proposta 2 | as duas sao **medidas** (corridas 7-10) e reportadas lado a lado (criterio 5); nenhuma e escolhida pela montagem | **classe de `OP-342`, ja aberta.** Nao abro nova: o bundle neutraliza o defeito medindo as duas por `~14s`, e a fila tem 118 achados abertos. **Se o `revisor-critico` discordar, o registro esta aqui para ele reverter** |
| 3 | a segunda clausula do criterio (`sem que vv mude` em `(6e6,1e7)`) e verdadeira por construcao de `wins[]` | `tarefa.md`; `m2_ec_logdetrend.cpp:251-254` | declarada conferida no fonte, nao na medicao (criterio 4); o veredito repousa na clausula 1 | **nenhuma.** A clausula redundante e a que **sempre** vale — o criterio continua falseavel pela clausula 1, ao contrario de `OP-347`/`OP-250`, onde a clausula redundante e a que **nunca** vale |
| 4 | `LOG` e `LOGFIT` a 10^6 nao existem no acervo porque a allowlist de `T-094` recusou o `stdout` | `T-094:resultado` §14 item 3; `OP-344` | corridas 1-2 os produzem por `~5s`; allowlist larga (secao acima) | **`OP-344`, ja aberta**, e `papel_alvo` e este papel |
| 5 | `T-099` duplica esta tarefa byte a byte | `OP-348` | o bundle diz para nao roda-la; a decisao e do `diretor` | **`OP-348`, ja aberta** |
| 6 | as `.txt` de `T-094` nao entram no bundle porque `montar-contexto.js` so resolve fonte com front matter | `OP-174` | as 12 linhas `REFINO` de que a tarefa precisa estao **transcritas integrais** acima, extraidas por `grep -n` | **`OP-174`, ja aberta** |

**Nenhum destes bloqueia a montagem** pelos criterios de `montador-contexto.md` §5: nao ha fonte
critica ausente, hash divergente, conflito de propriedade nem referencia nao resolvida. O
`sha256` do fonte a rodar confere com o digest que `T-094` gravou no topo das oito saidas
(`bcedb551...`), e todas as fontes deste bundle resolveram.

### O que ficou de fora do bundle, e por que

Ver a tabela `## Exclusoes` abaixo. Em uma frase: as saidas `.txt` e os artefatos `.sh`/`.patch`
de `T-093` e `T-094` nao tem front matter e `montar-contexto.js` nao os resolve (`OP-174`),
entao **os numeros de que voce precisa deles estao transcritos integrais neste briefing** — as
12 linhas `REFINO`, as sete contagens por janela, os `theta` a 12 digitos de 10^6, os nulos, os
tempos e o patch inteiro. Nada foi truncado em silencio.

### O patch do refinador, integral

Extraia por script sobre as cercas de codigo; nao transcreva a mao.

```diff
--- m2_ec_logdetrend.cpp	2026-08-21 12:08:18.294912900 -0300
+++ m2_ec_logdetrend_refinado.cpp	2026-08-21 12:09:22.560475100 -0300
@@ -254,44 +254,122 @@
                 {5e8,1e9,"[500M,1G]"}};
     int NW=7;
 
-    // Find theta for each method
-    auto find_theta = [&](int mode) -> pair<double,double> {
+    // === FUNCAO OBJETIVO EXTRAIDA (T-093) ===
+    // Corpo verbatim do laco original de find_theta (linhas 262-276 do fonte
+    // congelado bcedb551...), agora funcao de (alpha, mode). O ramo `vv<4`
+    // devolve 1e30, que reproduz exatamente o `continue` original: com bc
+    // iniciando em 1e30 e comparacao estrita `d<bc`, o ponto nunca e escolhido.
+    auto cv_at = [&](double alpha, int mode) -> double {
+        double mv[7]={};int cc[7]={};
+        for(auto&s:ds){
+            double val;
+            switch(mode){case 0:val=s.raw;break;case 1:val=s.lin;break;
+                         case 2:val=s.logg;break;default:val=s.logfit;}
+            val=val*val/pow(s.X,2*alpha);
+            for(int w=0;w<NW;w++)if(s.X>=wins[w].lo&&s.X<=wins[w].hi){mv[w]+=val;cc[w]++;}
+        }
+        double m=0;int vv=0;
+        for(int w=0;w<NW;w++)if(cc[w]>0){mv[w]/=cc[w];m+=mv[w];vv++;}
+        if(vv<4)return 1e30;
+        m/=vv;
+        double d=0;for(int w=0;w<NW;w++)if(cc[w]>0)d+=(mv[w]-m)*(mv[w]-m);
+        d=sqrt(d/vv)/(m+1e-30);
+        return d;
+    };
+
+    // === REFINAMENTO LOCAL (T-093) ===
+    // Estagio 1: a varredura original, intacta, produz o bracket.
+    // Estagio 2: secao aurea sobre [alpha_{i-1}, alpha_{i+1}], padrao de
+    //            legacy/labs/curvas_elipticas_schoof/codigo/zeros_LE_v2.cpp:176-190.
+    // Argmin no extremo da varredura NAO tem bracket: marcado saturado e
+    // devolvido com o valor da grade, sem refinar (OP-318 / OP-198).
+    struct ThetaRes {
+        double theta, cv;        // valores publicados
+        double a_grid, a_ref;    // alpha vencedor da grade, alpha refinado
+        double bracket, step;    // largura final do bracket, passo da grade
+        int iters; bool saturated;
+    };
+    auto find_theta = [&](int mode) -> ThetaRes {
         // mode: 0=raw, 1=lin, 2=log, 3=logfit
-        double ba=0, bc=1e30;
+        double ba=0, bc=1e30; int bi=-1;
+        vector<double> ga, gc;
         for(int ti=0;ti<4000;ti++){
             double alpha=-0.3+1.0*ti/3999.0;
-            double mv[7]={};int cc[7]={};
-            for(auto&s:ds){
-                double val;
-                switch(mode){case 0:val=s.raw;break;case 1:val=s.lin;break;
-                             case 2:val=s.logg;break;default:val=s.logfit;}
-                val=val*val/pow(s.X,2*alpha);
-                for(int w=0;w<NW;w++)if(s.X>=wins[w].lo&&s.X<=wins[w].hi){mv[w]+=val;cc[w]++;}
-            }
-            double m=0;int vv=0;
-            for(int w=0;w<NW;w++)if(cc[w]>0){mv[w]/=cc[w];m+=mv[w];vv++;}
-            if(vv<4)continue;m/=vv;
-            double d=0;for(int w=0;w<NW;w++)if(cc[w]>0)d+=(mv[w]-m)*(mv[w]-m);
-            d=sqrt(d/vv)/(m+1e-30);
-            if(d<bc){bc=d;ba=alpha;}
+            double d=cv_at(alpha,mode);
+            ga.push_back(alpha); gc.push_back(d);
+            if(d<bc){bc=d;ba=alpha;bi=ti;}
+        }
+        int NT=(int)ga.size();
+        double step=(NT>1)?(ga[1]-ga[0]):0.0;
+        if(bi<=0||bi>=NT-1){
+            // saturado: sem ponto a direita (ou a esquerda) para fechar o intervalo
+            return {ba+0.5, bc, ba, ba, step*2.0, step, 0, true};
         }
-        return {ba+0.5, bc};
+        double lo=ga[bi-1], hi=ga[bi+1];
+        double gr=(sqrt(5.0)-1)/2;
+        int iter=0;
+        for(;iter<60;iter++){
+            double d=hi-lo;
+            double t1=hi-gr*d, t2=lo+gr*d;
+            double f1=cv_at(t1,mode), f2=cv_at(t2,mode);
+            if(f1<f2)hi=t2;else lo=t1;
+        }
+        double aref=(lo+hi)/2;
+        double cref=cv_at(aref,mode);
+        return {aref+0.5, cref, ba, aref, hi-lo, step, iter, false};
     };
 
-    auto [t_raw,cv_raw] = find_theta(0);
-    auto [t_lin,cv_lin] = find_theta(1);
-    auto [t_log,cv_log] = find_theta(2);
-    auto [t_logfit,cv_logfit] = find_theta(3);
+    ThetaRes r_raw    = find_theta(0);
+    ThetaRes r_lin    = find_theta(1);
+    ThetaRes r_log    = find_theta(2);
+    ThetaRes r_logfit = find_theta(3);
+    double t_raw=r_raw.theta,       cv_raw=r_raw.cv;
+    double t_lin=r_lin.theta,       cv_lin=r_lin.cv;
+    double t_log=r_log.theta,       cv_log=r_log.cv;
+    double t_logfit=r_logfit.theta, cv_logfit=r_logfit.cv;
 
     printf("============================================================\n");
     printf("  RESULTADO: theta_EC por metodo de detrending\n");
     printf("============================================================\n");
-    printf("  %-18s  theta     CV\n","Metodo");
-    printf("  %-18s  %.4f    %.4f\n","RAW (nenhum)",t_raw,cv_raw);
-    printf("  %-18s  %.4f    %.4f\n","LINEAR (mu*pi)",t_lin,cv_lin);
-    printf("  %-18s  %.4f    %.4f\n","LOG (C*lnX)",t_log,cv_log);
-    printf("  %-18s  %.4f    %.4f\n","LOGFIT (A*lnX+B)",t_logfit,cv_logfit);
-    printf("  %-18s  %.4f    (referencia)\n\n","theta_Riemann",0.503);
+    printf("  %-18s  theta           CV\n","Metodo");
+    printf("  %-18s  %.10f    %.10f\n","RAW (nenhum)",t_raw,cv_raw);
+    printf("  %-18s  %.10f    %.10f\n","LINEAR (mu*pi)",t_lin,cv_lin);
+    printf("  %-18s  %.10f    %.10f\n","LOG (C*lnX)",t_log,cv_log);
+    printf("  %-18s  %.10f    %.10f\n","LOGFIT (A*lnX+B)",t_logfit,cv_logfit);
+    printf("  %-18s  %.10f    (referencia)\n\n","theta_Riemann",0.503);
+
+    // --- T-093: diagnostico do refinamento, por modo ---
+    // Sem estes quatro numeros nao ha como distinguir "convergiu no mesmo ponto"
+    // de "nao mexeu em nada", nem conferir que o refinamento convergiu.
+    {
+        const char* nm[4]={"RAW","LINEAR","LOG","LOGFIT"};
+        ThetaRes rr[4]={r_raw,r_lin,r_log,r_logfit};
+        printf("  REFINO  passo_da_grade = %.12e\n", r_lin.step);
+        printf("  %-8s %-18s %-18s %-14s %-6s %s\n",
+               "modo","alpha_grade","alpha_refinado","bracket_final","iters","estado");
+        for(int i=0;i<4;i++){
+            printf("  REFINO %-8s %.12f %.12f %.6e %5d %s\n",
+                   nm[i], rr[i].a_grid, rr[i].a_ref, rr[i].bracket, rr[i].iters,
+                   rr[i].saturated ? "SATURADO-NAO-REFINADO" : "refinado");
+        }
+        printf("  REFINO  deslocamento LINEAR (refinado - grade) = %.12e\n",
+               r_lin.a_ref - r_lin.a_grid);
+        printf("\n");
+    }
+
+    // --- T-093: varredura densa de CV(alpha) na bacia do theta LINEAR ---
+    // argmin da grade +/- 3 passos, 200 pontos por passo (1201 pontos).
+    // Unica evidencia que separa "a grade mudou a funcao objetivo" de
+    // "a bacia nao e unimodal". Custo: 1201 avaliacoes de um modo so.
+    {
+        printf("  CURVA_CV_HEADER modo=LINEAR argmin_grade=%.12f passo=%.12e pontos=1201 raio=3passos\n",
+               r_lin.a_grid, r_lin.step);
+        for(int j=-600;j<=600;j++){
+            double alpha=r_lin.a_grid + j*(r_lin.step/200.0);
+            printf("  CURVA_CV %+5d %.15f %.15e\n", j, alpha, cv_at(alpha,1));
+        }
+        printf("  CURVA_CV_END\n\n");
+    }
 
     // Print M2 table for LOGFIT (the theoretically correct one)
     double alphas[]={0.00,0.10,0.20,0.30,0.40,0.50};
```

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
