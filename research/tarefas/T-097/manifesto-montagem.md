---
id: montagem:T-097:493e4189-4038-44ee-9c46-9dddf5755c5d
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-21
atualizado_em: 2026-08-21
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-097
papel: agente-cientifico
tarefa_sha256: 46dfe8b3b657f10433619867e81eb1137466fafc5dd7ca9699560891c2dc556d
outbox: [resultado.md, tabelas/saida_baseline_1e6.txt, tabelas/saida_ambas_1e6.txt, tabelas/saida_baseline_2e6.txt, tabelas/saida_ambas_2e6.txt, tabelas/saida_baseline_3p16e6.txt, tabelas/saida_ambas_3p16e6.txt, tabelas/saida_baseline_1e6p5.txt, tabelas/saida_ambas_1e6p5.txt, tabelas/saida_baseline_6e6.txt, tabelas/saida_ambas_6e6.txt, tabelas/saida_baseline_1e7.txt, tabelas/saida_ambas_1e7.txt]
outbox_opcional: [propostas.md, codigo/medir-escalas-intermediarias.sh, codigo/find_theta_refinado.patch, tabelas/saida_grade_2e6.txt, tabelas/saida_amostras_2e6.txt, tabelas/saida_grade_6e6.txt, tabelas/saida_amostras_6e6.txt, tabelas/saida_grade_1e7.txt, tabelas/saida_amostras_1e7.txt, tabelas/tabela_serie.txt, tabelas/tabela_por_modo.txt, tabelas/tabela_censo_janelas.txt, tabelas/tabela_nulos.txt, tabelas/tabela_diffs.txt, tabelas/tabela_custos.txt, tabelas/curva_cv_2e6.txt, tabelas/curva_cv_3p16e6.txt, tabelas/curva_cv_1e6p5.txt, tabelas/curva_cv_6e6.txt, tabelas/saida_baseline_extra.txt, tabelas/saida_ambas_extra.txt]
---

# Plano de contexto — T-097

## Instrucoes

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


## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | legacy/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | legacy/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| research.manifesto | research/MANIFESTO.md | bd653976788a6836a9930af55b3a951609d752e89f1e9ecb7dca0391d1c6b653 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | c0eae04d9ac7282f204d5297631b5d9852fe181d8d4326cd82420301aa053ae1 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 66a2fc0d49eca0ff1044cb763f7f240fbc4e929ec5138ff223935dcad9562864 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | 7d48ba5dcc613a7e44342ae89e4d8f56b92d2254e5de90b935cf7866b6f3d4ff | perfil normativo e papel |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 46d1d07e25884b403c8c3e936591cafd7c88a70686b76a48b84fad3856d3bae3 | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | e6b7c219f8fe63518706e3c2a08d814f11d41e3f36edf808346758da50e260c0 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 7fcd35698fcbd69100190abe21508e97d8cab19254d9bd5f69c38a0c9ab13e80 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 6107f18ff7e9f251bfda77aab1bdd6710c756fa4625070c65fc77d3ae940ab92 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 130ccb3ac16d3025155666d66e90ea13584025ae2aa6de26c5328db6f8c730ce | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| PSQ-CODIGO-M2-EC-LOGDETREND | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp | bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a | o programa a rodar. wins[] em :251-254 (as sete janelas, e a prova de que nenhuma fronteira cai em (6e6,1e7)); NW=7 em :255; find_theta e o CV em :257-279, com o ramo if(vv<4)continue em :273; alvos de amostragem log-espacados em :156-158 (de onde sai o topo ~0.9917*MAX_P); as quatro linhas de modo em :281-284; a tabela M2 de censo em :299-308 (a coluna n de onde se le vv); MAX_P em :138, o unico sed novo desta tarefa |
| PSQ-CODIGO-M2-EC-FAST | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e | doador das duas trocas que definem baseline x ambas: amostragem em :149-150 (troca B) e grade de busca em alpha em :273-274 (troca A) |
| SRC-BRAIN-FRONTEIRA-F-02 | legacy/brain/fronteiras/F-02_curvas_elipticas.md | 9dc44baf573f0e3f93f9629ced987ba9234aee10eedcf5d12e99744df9d67ae7 | portao de precedencia: retracted: [C-012, C-013] em :7, e a retratacao da INTERPRETACAO de C-013 em :30, que esta fora do ledger de RETRACTIONS |
| T-094:resultado | research/tarefas/T-094/outbox/resultado.md | 08ff571dabb670982bb4853774a93ca169154e750dd7cb52334ec2bbc04d2f4a | a entrega imediatamente anterior e a fonte dos dois pontos que esta tarefa vai interpolar: secao 2 (ambiente, digest do fonte, a cadeia de nove passos), secao 4 (o controle de reproducao a 10^6), secao 6 (os dois nulos, a bit-identidade e o topo amostrado 9917759), secao 10 (vv e as sete contagens por janela), secao 11 (a serie de quatro pontos), secao 12 (a anomalia e a tabela de testes que RC-T-094 mede como incompleta), secao 13 (o custo medido), secao 14 item 3 (as saidas de 10^6 que nao foram anexadas). FONTE DE NUMERO, NAO DE TESE: tarefa bloqueada, com parecer bloqueante aberto |
| PROP-T-094 | research/tarefas/T-094/outbox/propostas.md | e88d968428d113f21641bfc2c81263930566d8209a070505d965b013e71d9d3f | a proposta 2, verbatim: o objetivo e o criterio de morte integrais desta tarefa, e a linha morte: onde 3.16e6 aparece pela primeira vez (defeito 2). Tambem o Material para OP-332 (a serie e o array wins[] escrito para MAX_P=1e9) e o Material para OP-341 (o custo por escala) |
| T-093:resultado | research/tarefas/T-093/outbox/resultado.md | a5b1e9123137f44258e115fe7686546b3cb71895e2139cfac1fc3650ea307662 | a ancora inferior: secao 12 (10^6, as quatro variantes a 12 digitos, os intervalos [503, 993683] e [503, 992429], e o nulo 3.997e-9 que as suas corridas 1-2 tem de reproduzir), secao 7 e 7.1 (10^9 LINEAR), secao 11 (10^9 LOG e LOGFIT), secao 9 (a barra de erro pela curvatura) |
| T-090:resultado | research/tarefas/T-090/outbox/resultado.md | 5d4c09553b08685b3d3b30be5fb4ff3adfbdebfbb1525bca1f488ff867f13a3f | o ambiente e a linha de base do custo: secao 2 (maquina, linha de compilacao, custo medido a 10^9), secao 4.1 e 4.2 (as quantidades a montante e os pontos de rede que T-093 refinou) |
| RC-T-094 | research/revisoes/RC-T-094-o-sinal-de-ambas-menos-baseline-a-10-7-depende-do-modo-de-de.md | 8be2b19c3b219df691823ca7f1d311518c49ffabfca0796897550df515294d78 | parecer de merito de T-094, bloqueante e ABERTO: Achado 1 (a tabela ambas-baseline por modo, o confundidor que esta tarefa nao controla), Achado 2 (por que predicar monotonia da escala nao cabia), e a ressalva declarada ao confirmar esta tarefa |
| RC-T-093 | research/revisoes/RC-T-093-a-entrega-se-sustenta-e-o-revisor-reproduziu-a-pre-checagem-.md | 5fd824cea0ef788c7ac829f7271b8ba88aaee6b02cf6044320af170498744009 | parecer de merito de T-093: Achado 1 (a janela da curvatura tem de ser fixa em alpha, e nao em numero de pontos), Achado 2 (as separacoes de nulidade sao duas e nao tres, por identidade — criterio de aceitacao 7) |
| RC-T-090 | research/revisoes/RC-T-090-a-decomposicao-se-sustenta-e-foi-reconferida-pelo-revisor-na.md | ede04194b72c65460caf7a0063ec56abe8395b1e4dab4ba0b63d5e0a1a467449 | parecer de merito de T-090: os sete n de janela conferidos a 10^9, que e a fonte de vv=7 e a prova de que as sete janelas so estao todas povoadas nessa escala; e a bit-identidade a montante conferida por diff |
| OP-345 | research/oportunidades/OP-345-entrega-de-t-094-conclui-sobre-a-escala-enquanto-as-mesmas-c.md | 1f9e3ac7c96338d0b8da787ea68ad4a36a1df9d0b516f60455be1de922597921 | o confundidor do modo de detrending, ABERTA e citada no bloqueio de T-094, e ela NOMEIA esta tarefa: destino de todo material seu sobre modo x escala. Defeito 1 e fronteira 5 |
| OP-347 | research/oportunidades/OP-347-o-parentese-do-criterio-de-morte-de-t-096-e-t-098-da-o-sinal.md | 66c3226eb1f97af6ba2709bd325edea6c9bbc99c6ec972a2cb6199879fbcaeda | o achado irmao sobre o criterio de morte de T-096: clausula que NUNCA pode disparar. O contraste com o conflito 3 desta montagem, onde a clausula redundante e a que SEMPRE vale |
| OP-348 | research/oportunidades/OP-348-propor-js-confirmar-nao-e-idempotente-por-proposta-e-cria-a-.md | fa2ac494767ef78dbb4a6cd4131d5f3d5b1627b95aa4be0e8caa005845e87fff | a duplicata T-099, byte a byte igual a esta tarefa: por que voce nao a roda, e por que quem decide cancelar e o diretor |
| OP-344 | research/oportunidades/OP-344-a-allowlist-da-outbox-de-t-094-enumera-saidas-por-escala-e-r.md | 39f0f972cd723a2c1bbf81d9ab7a46c562868782c7c9966452de1a842ca93384 | papel_alvo montador-contexto: a allowlist por escala que recusou o controle de reproducao a 10^6 de T-094 e apagou LOG/LOGFIT daquela escala. O defeito que a outbox desta montagem existe para nao repetir |
| OP-332 | research/oportunidades/OP-332-a-separacao-entre-m2-ec-fast-e-m2-ec-logdetrend-e-8e-4-a-10-.md | 0d99f3c86b0422887e6208ff7703d8426934696057d4fba5a0d5284ebedbecc3 | a pergunta que esta tarefa serve: a dependencia de escala, ABERTA, papel_alvo curador. Fronteira 5, e o destino de todo material sobre comparacao entre escalas |
| OP-342 | research/oportunidades/OP-342-criterio-de-morte-de-t-094-diz-intervalo-interpolado-e-as-du.md | 702b6c261a7ba85bdf15a1ba0f78fabdaed2d3ead52b6ebd4ccab7e6b442c0d6 | a classe do defeito 2: a letra de um criterio de morte desta linhagem admitindo mais de uma conta. E o precedente de como T-094 secao 3 tratou o caso — medindo as duas leituras e declarando que nao decidiram |
| OP-330 | research/oportunidades/OP-330-criterio-de-morte-de-t-090-pede-theta-em-0-8938-1e-4-e-o-pas.md | f9b6b55d67a95ba5ecf9016dc2cd2ce070661ab9080bce8b36907ef696f3bdb2 | tolerancia de criterio abaixo do quantum do instrumento: por que criterio pre-registrado nao se reescreve depois de ver o resultado |
| OP-339 | research/oportunidades/OP-339-bundle-de-t-093-manda-ler-a-largura-final-do-bracket-como-ba.md | 9538f16e2bd46c3ecc28e73b41c3b0a3684b225b159828ceda113f200bf0fefb | papel_alvo montador-contexto: a instrucao de barra de erro que T-093 recebeu errada e que este bundle NAO repete. Criterio de aceitacao 9 |
| OP-340 | research/oportunidades/OP-340-secao-aurea-de-find-theta-e-de-zeros-le-v2-cpp-roda-60-itera.md | 6525e6954314e7e42b9e3ff2c7b4f709d9c3124e11ac2dd9c35282bd77f1b56e | 60 iteracoes sem criterio de parada: herdada sem conserto, de proposito, para manter comparabilidade com T-093 e T-094 |
| OP-341 | research/oportunidades/OP-341-corridas-de-10-9-de-m2-ec-logdetrend-levaram-3322-6s-a-3339-.md | 2759b8063ea62f61a58d9d26d67a7373939247da27df96f29729f603a342c0d0 | o custo de corrida sem causa atribuida: as suas 16 corridas sao pontos novos dessa comparacao. Criterio de aceitacao 11 |
| OP-318 | research/oportunidades/OP-318-theta-ec-raw-de-1-10-e-1-200-e-o-teto-da-grade-de-busca-em-a.md | 69f65d87a62007c37f2acbd92211030c640de50049a354315edebf60ed0b83b3 | o teto da grade que satura o theta RAW: fronteira 3, e o caso de argmin de extremo que o refinador recusa com SATURADO-NAO-REFINADO |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-094/outbox/tabelas/saida_baseline_1e7.txt | montar-contexto.js so resolve fonte com front matter, e .txt nao tem (OP-174, ja aberta). As linhas REFINO de que a tarefa precisa estao transcritas INTEGRAIS na secao Instrucoes, extraidas por grep -n e reconferidas por subtracao nesta montagem |
| research/tarefas/T-094/outbox/tabelas/saida_ambas_1e7.txt | idem |
| research/tarefas/T-094/outbox/tabelas/saida_baseline_1e8.txt | idem |
| research/tarefas/T-094/outbox/tabelas/saida_ambas_1e8.txt | idem |
| research/tarefas/T-094/outbox/tabelas/saida_grade_1e7.txt | idem; e as duas variantes de controle de 10^7 nao entram no criterio desta tarefa, cujos nulos sao medidos em 2e6 e 6e6 |
| research/tarefas/T-094/outbox/tabelas/saida_amostras_1e7.txt | idem |
| research/tarefas/T-094/outbox/tabelas/curva_cv_1e7.txt | idem: 137 KB de curva densa de 10^7, que esta tarefa reproduz por conta propria nas escalas novas |
| research/tarefas/T-094/outbox/codigo/find_theta_refinado.patch | idem: .patch sem front matter (OP-174). O diff esta transcrito INTEGRAL na secao Instrucoes, inserido por concatenacao de arquivo e nao a mao; o sha256 do original esta declarado ali |
| research/tarefas/T-094/outbox/codigo/medir-terceira-escala.sh | idem: .sh sem front matter (OP-174). A ordem dos nove passos esta descrita integral na secao A edicao |
| research/tarefas/T-093/outbox/tabelas/ | idem (OP-174): as cinco saidas de 10^9 somam 589 KB para dar numeros que T-093:resultado secoes 7, 7.1, 9, 11 e 12 e RC-T-093 ja carregam conferidos |
| research/tarefas/T-093/outbox/codigo/ | idem: o patch e byte a byte o mesmo de T-094 (sha256 3d5596c9... nos dois), e ja esta transcrito |
| research/tarefas/T-096/ | tarefa irma, viva e reivindicada por outro ator. O que dela importa aqui — o defeito do parentese e a tabela por modo — chega por OP-347 e OP-345, congeladas. Congelar o bundle dela convidaria a executa-la |
| research/tarefas/T-099/ | duplicata byte a byte desta tarefa (OP-348, congelada). Congela-la convidaria a executar a mesma medicao duas vezes |
| research/tarefas/T-089/tarefa.md | a tarefa do eixo RAW, declarada fora do escopo pela fronteira 3; congela-la convidaria a executa-la |
| research/tarefas/T-087/outbox/resultado.md | T-090 secao 4.3.1 rerodou o baseline e reproduziu os quatro numeros de T-087 exatamente; T-090:resultado, T-093:resultado, RC-T-090 e RC-T-093 ja carregam a linha de base inteira |
| legacy/brain/concluidas/coordenadas_primoriais/resultados/c40_horizonte_memoria_temporal_200m_2026-05-13.md | precedente de metodo de "janelas comuns", que e a tecnica de T-096 e nao desta tarefa: aqui as janelas nao sao restringidas, e o que muda entre pontos e MAX_P |
| legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend_v3.cpp | ancora da atribuicao de 0.8934, pergunta ja respondida por T-087 e reconfirmada por T-090 |
| legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp | ancora do 0.894 antigo; mesma pergunta de atribuicao, ja respondida |
| legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_detrended.cpp | variante que nenhuma das duas trocas toca e que nenhuma medicao desta linha usa; e OP-288 ja registra defeito proprio dela |
| legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend_v2.cpp | idem |
| legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_logdetrend_scale10.cpp | idem |
| legacy/labs/curvas_elipticas_schoof/codigo/zeros_LE_v2.cpp | precedente de metodo da secao aurea, ja citado por :176-190 dentro do proprio patch transcrito neste briefing |
| legacy/labs/curvas_elipticas_schoof/codigo/modpolys/phi_103.txt | acerto do portao de precedencia para a constante 3162277, examinado e descartado: e coeficiente de polinomio modular, sem relacao com escala de crivo |
| legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md | usa theta RAW como linha de base, e RAW e escopo de T-089 e de OP-318/OP-198, nao desta tarefa |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

Nenhuma. As tres entidades que o plano automatico reportou como ausentes de `propriedade.md`
(`PSQ-CODIGO-M2-EC-LOGDETREND`, `PSQ-CODIGO-M2-EC-FAST`, `SRC-BRAIN-FRONTEIRA-F-02`) foram
resolvidas pela regra de `montador-contexto.md` §1: entidade ausente do manifesto permanece
legada, e as tres tem caminho **dentro da raiz legada** `legacy/`, entao a resolucao e certa e
nao ha dual-write contra o que proteger. Os tres `sha256` foram conferidos contra o disco nesta
montagem, e o do `m2_ec_logdetrend.cpp` bate com o digest que `T-094` gravou no topo das oito
saidas dele.
