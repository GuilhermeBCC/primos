---
id: RES-T-148
tipo_documento: operacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-04
atualizado_em: 2026-09-04
tarefa_id: T-148
papel: agente-cientifico
ator: agente-2
bundle_id: bundle:eb1ca800-abd2-4a9b-aa3b-1b6af4bf3f8d
estado_execucao: inconclusivo
rigor: R2
---

# T-148 — os picos do erro k-livre caem em `gamma_n/k`: reproducao, ataque e limites

## 0. Uma linha

Reproduzi os dois geradores de `OP-591` em `N = 10^9`: os tres placares saem **identicos** aos
publicados, digito a digito. Ataquei o resultado por cinco frentes. **A tese central sobrevive**
— o divisor previsto vence em 20 de 20 variantes de parametro, nos dois `k` testados, e `8/8` em
`/2` para `k=2` e `6/8` em `/3` para `k=3` tem `p < 5e-6` e `p = 1e-5` contra tres nulos de
200.000 sorteios. **Mas quatro coisas quebraram:**

1. **metade do controle que `OP-591` apresenta como decisivo nao tem poder nenhum** — "em `k=3`
   os picos de `gamma/2` desaparecem" acontece por acaso em 64 % dos sorteios;
2. **o criterio de morte 1 dispara** sob a leitura literal do seu proprio texto, e tambem sob a
   leitura do codigo em 3 de 15 variantes de estimador;
3. **o caso `k=2` ja e claim confirmado deste projeto** (`C-090`, CONFIRMED, ja classificado
   `reproducao_resultado_conhecido`), ao contrario do que a "Busca de duplicata" de `OP-591`
   afirma;
4. **os dois `sha256` que `OP-591` publica como pino dos geradores nao reproduzem** em nenhuma
   de 7 formas de bytes.

**Nao promovo claim e nao decido o desfecho do lab.** A barra e `AGENTS.md` §2.5 e quem a
atravessa e o `revisor-integrador`; o merito e do `revisor-critico`.

---

## 1. Hipotese, predicao e criterios — pre-registrados, nao reescritos

Todos vieram congelados no bundle (`OP-591`, secao "Criterio de morte"), antes de qualquer
medicao minha. Nao alterei uma virgula deles.

- **Hipotese:** se os inteiros `k`-livres tem serie de Dirichlet `zeta(s)/zeta(ks)`, entao o erro
  `Q_k(x) - x/zeta(k)`, normalizado por `x^{1/(2k)}` e lido contra `u = log x`, oscila com
  frequencias `gamma_n/k` — porque os termos oscilatorios vem dos **zeros de `zeta(ks)`**, e
  `ks = 1/2 + i*gamma` da `s = 1/(2k) + i*gamma/k`.
- **Predicao:** no espectro, os maiores picos caem em `gamma_n/k` e **nao** em `gamma_n/j` para
  `j != k`.
- **Criterio de sucesso:** apoiada se os tres placares de `OP-591` se reproduzirem em `N = 10^9`.
- **Criterio de morte:** os quatro ramos de `OP-591`, respondidos um a um na §9.
- **Rigor pretendido:** R2 (medicao propria, reproduzida, com nulo declarado). **Nao R3**: o
  objeto ja tem claim confirmado (`C-090`) e nada aqui e original o bastante para subir.

---

## 2. Ambiente, e o que ele NAO autoriza a concluir

| item | valor | como foi obtido |
|---|---|---|
| maquina | 23,71 GB RAM, 8 nucleos / 12 logicos | `Get-CimInstance Win32_OperatingSystem` / `Win32_Processor` |
| memoria livre antes | 13,98 GB | idem, 2026-09-04T15:31:56-03:00 |
| carga de CPU antes | 31 % | `Win32_Processor.LoadPercentage` |
| pico de memoria do processo | 10,88 GB | `Get-Process python | WorkingSet64`, durante `k=2` |
| Python / NumPy | 3.14.7 / 2.4.4 | `python -c "import numpy,sys; print(...)"` |

**A maquina NAO estava quiescente.** Ha outras agendas autonomas rodando nos mesmos nucleos —
durante esta rodada havia de dois a quatro processos `python` simultaneos, contados por
`Get-Process python`. Por isso, e por `OP-440`:

- os tempos de parede abaixo sao **informativos**, nunca portao de aprovacao;
- **nao** publico `segundos_cpu_somada / segundos_parede`, porque nao instrumentei o consumo de
  CPU por processo — e sem esse numero o tempo de parede e "parede-de-uma-sessao-so". Quem for
  comparar custo com outra sessao nao pode usar estes segundos como denominador.

Tempos de parede medidos: `espectro-squarefree-gamma-meio.py` **153,5 s**;
`espectro-k-livre-gamma-sobre-k.py` **312 s** (`k=2` aos 72 s, `k=3` aos 160 s, `k=4` aos 312 s).
`OP-591` declara 161 s e 304 s em condicoes tambem nao quiescentes; as duas medicoes sao da mesma
ordem, e isso e tudo que se pode dizer delas.

---

## 3. Ground truth — antes de interpretar qualquer coisa

§3 do papel manda o programa se conferir contra tabela conhecida no proprio output. Os quatro
ancoramentos disponiveis, todos no output bruto:

| ancoramento | esperado | obtido | diferenca |
|---|---|---|---|
| densidade livre de quadrado | `1/zeta(2) = 0,607927102` | `0,607927124` | `+2,21e-08` |
| densidade livre de cubo | `1/zeta(3) = 0,831907373` | `0,831907372` | `-5,81e-10` |
| densidade livre de 4a potencia | `1/zeta(4) = 0,923938403` | `0,923938406` | `+3,08e-09` |
| regra de casamento transcrita | placar `/2 -> 8` nos 8 picos que `OP-591` publica para `k=2` | `{2: 8, 3: 0, 4: 0}` | exato |

**Declaracao exigida por `OP-447`** (grandeza nova ancorada em tabela de grandeza antiga): as
tres primeiras linhas exercitam `Q_k(N)/N`, que e **uma unica contagem no extremo do intervalo**.
A grandeza que este trabalho de fato le e a **posicao dos picos do espectro de
`E(x)/x^{1/(2k)}`**, funcao do interior do intervalo. Existe perturbacao que move a segunda e
deixa a primeira fixa — qualquer redistribuicao de `Q_k` que preserve `Q_k(N)` altera o espectro
e nao toca a densidade. Portanto o ancoramento aritmetico valida o **crivo**, nao o **espectro**;
o que valida a leitura espectral e a quarta linha (regra transcrita) mais a §4.

---

## 4. Reproducao — os tres placares saem identicos

Rodei os dois geradores **congelados**, sem editar uma linha. Os bytes vieram do `ANEXO A` das
instrucoes do bundle e o digest foi reconferido antes de rodar:

```
espectro-squarefree-gamma-meio.py   4958 bytes  sha256 fc92f775afdff1af...  PINO DO BUNDLE CONFERE
espectro-k-livre-gamma-sobre-k.py   4703 bytes  sha256 63e2758debf21e03...  PINO DO BUNDLE CONFERE
```

Saidas brutas: `outbox/tabelas/saida-squarefree-N1e9.txt` e
`outbox/tabelas/saida-k-livre-N1e9.txt`.

**Placar dos 8 maiores picos (`f` entre 4 e 30), `N = 10^9`:**

| `k` | `/2` | `/3` | `/4` | `OP-591` publica | confere? |
|---|---|---|---|---|---|
| 2 | **8** | 0 | 0 | 8 / 0 / 0 | sim |
| 3 | 0 | **6** | 0 | 0 / 6 / 0 | sim |
| 4 | 0 | 1 | **3** | 0 / 1 / 3 | sim |

A tabela de dez picos do gerador `k=2` tambem sai digito a digito igual a de `OP-591`
(`7,0706 / +0,007`; `10,5100 / -0,002`; `12,4997 / -0,013`; `15,2497 / +0,082`;
`16,4578 / -0,021`; `18,7957 / +0,006`; `23,9832 / -0,043`; `26,4845 / -0,001`;
`28,2184 / -0,010`; e o decimo, `34,7774`, sem par). **A reproducao e exata.** O que segue nao
questiona os numeros; questiona o que eles sustentam.

---

## 5. Ataque 1 — o placar depende dos parametros livres?

`espectro-k-livre-gamma-sobre-k.py` fixa sete escolhas sem justificar nenhuma: janela Hann,
`X_MIN = 10^3`, `M = 2^20`, `PAD = 2^26`, faixa de picos `(4, 30)`, remocao de media (nao detrend
linear) e uma lista de 20 zeros. Variei cada eixo **um de cada vez** a partir do baseline, com o
crivo recalculado do zero (`outbox/codigo/varredura-parametros.py`, saida em
`outbox/tabelas/varredura-parametros.txt`). A linha `baseline` reproduz o gerador congelado, o
que e o ground truth da propria varredura.

Separo as variantes em dois grupos, porque nao sao comparaveis: as **de estimador** (janela,
`X_MIN`, `M`, `PAD`, detrend) medem o mesmo objeto com outro instrumento; as **de definicao**
(faixa de picos, tamanho da lista de zeros) mudam o denominador e por isso mudam o placar por
construcao. Sao 15 variantes de estimador (incluindo o baseline) e 5 de definicao, por `k`.

**Placar de `k=2` (`/2` e o previsto):**

| variante | `/2` | `/3` | `/4` | grupo |
|---|---|---|---|---|
| baseline | **8** | 0 | 0 | estimador |
| janela=hamming | 7 | 0 | 1 | estimador |
| janela=blackman | 7 | 0 | 1 | estimador |
| janela=retangular | 5 | 1 | 0 | estimador |
| janela=kaiser8 | 7 | 0 | 1 | estimador |
| `X_MIN=1e2` | 8 | 0 | 0 | estimador |
| `X_MIN=1e4` | 7 | 1 | 0 | estimador |
| `X_MIN=1e5` | 5 | 2 | 1 | estimador |
| `M=2^18` / `2^19` / `2^21` | 8 / 8 / 8 | 0 | 0 | estimador |
| `PAD=2^24` / `2^25` / `2^28` | 8 / 8 / 8 | 0 | 0 | estimador |
| detrend=linear | 8 | 0 | 0 | estimador |
| faixa=(5,25) / (6,35) / (4,20) | 8 / 8 / 6 | 0 | 0 | definicao |
| zeros=10 / zeros=15 | 6 / 8 | 0 | 0 | definicao |

**Placar de `k=3` (`/3` e o previsto):**

| variante | `/2` | `/3` | `/4` | grupo |
|---|---|---|---|---|
| baseline | 0 | **6** | 0 | estimador |
| janela=hamming | **1** | 6 | 0 | estimador |
| janela=blackman | 0 | 4 | 0 | estimador |
| janela=retangular | 0 | 5 | 1 | estimador |
| janela=kaiser8 | 0 | 5 | 0 | estimador |
| `X_MIN=1e2` | **1** | 6 | 0 | estimador |
| `X_MIN=1e4` | 0 | 4 | 1 | estimador |
| `X_MIN=1e5` | **2** | **3** | 0 | estimador |
| `M=2^18` / `2^19` / `2^21` | 0 | 6 / 6 / 6 | 0 | estimador |
| `PAD=2^24` / `2^25` / `2^28` | 0 | 6 / 6 / 6 | 0 | estimador |
| detrend=linear | 0 | 6 | 0 | estimador |
| faixa=(5,25) / (6,35) / (4,20) | 0 | 7 / 6 / 7 | 0 | definicao |
| zeros=10 / zeros=15 | 0 | 5 / 6 | 0 | definicao |

### O que sobrevive

- **O divisor previsto vence em 20 de 20 variantes, nos dois `k`.** Nenhuma escolha de janela,
  janela temporal, resolucao ou detrend inverte a ordem. Este e o resultado robusto.
- **`M` e `PAD` nao importam.** Seis variantes de resolucao, placar identico ao baseline nos
  dois `k`. Isso responde diretamente a pergunta da tarefa sobre resolucao: o zero-padding de
  64x ja saturou, e `2^24` a `2^28` dao a mesma leitura.
- **O detrend linear nao muda nada.** Placar identico ao baseline nos dois `k`.

### O que NAO sobrevive, e o gerador nao avisa

- **O `0` de `gamma/2` em `k=3` nao e robusto a janela.** Ele vira `1` com Hamming, `1` com
  `X_MIN = 10^2` e `2` com `X_MIN = 10^5` — **3 de 15 variantes de estimador**. Sob a leitura A
  (a do codigo), o ramo 1 do criterio de morte **dispara em 3 das 15 variantes de estimador**,
  ainda que nao dispare no baseline.
- **`X_MIN = 10^5` derruba os dois `k` ao mesmo tempo:** `k=2` cai a `5/8` (o ramo 2 dispararia)
  e `k=3` cai a `3` em `/3` (a segunda metade do ramo 1 dispararia). O intervalo fica curto
  (`U = 9,21`, largura de lobulo `0,682`) e a tolerancia absoluta cresce junto — e o efeito e
  degradacao geral, nao inversao: `/3` continua sendo o divisor vencedor em `k=3`.
- **A janela retangular derruba `k=2` a `5/8`.** Leakage. E o unico caso em que `/3` marca ponto
  em `k=2`.

### Leitura conservadora

O **placar de `k`** — qual divisor vence — sobrevive a tudo que testei. O **valor exato** de cada
celula nao: ele se move de 8 para 5 e de 6 para 3 conforme a janela e o `X_MIN`, e os limiares
numericos do criterio de morte (`>= 7`, `< 4`, `>= 1`) foram fixados sobre uma unica escolha de
parametros que ninguem justificou. Um criterio de morte cujos limiares dependem da janela nao
esta pre-registrado no sentido forte.

---

## 6. Ataque 2 — quanto do placar e separacao, e quanto e desempate

A regra do gerador nao e "o alvo `gamma_n/j` esta perto do pico". E "entre os `j` cujo alvo mais
proximo esta a menos de 0,15 largura, vence o de **menor** erro". As duas coisas so coincidem
quando um unico divisor esta dentro da tolerancia.

**Geometria dos alvos** (`outbox/tabelas/nulo-do-placar.txt`), com largura de lobulo `0,454792` e
tolerancia `0,15 larg = 0,068219`:

| divisor | alvos na faixa (4,30) | cobertura da faixa |
|---|---|---|
| `/2` | 13 | 6,82 % |
| `/3` | 20 | 10,50 % |
| `/4` | 19 | 9,97 % |
| **total** | **52** | 27,29 % bruto, **24,05 % de uniao** |

**Sete pares de alvos de divisores diferentes colidem dentro da tolerancia** — isto e, estao mais
perto um do outro do que a tolerancia com que se decide a atribuicao:

```
gamma_2/3  =  7,0073  vs  gamma_1/2  =  7,0674   (0,132 largura)
gamma_10/4 = 12,4435  vs  gamma_3/2  = 12,5054   (0,136 largura)
gamma_3/2  = 12,5054  vs  gamma_6/3  = 12,5287   (0,051 largura)
gamma_14/4 = 15,2079  vs  gamma_4/2  = 15,2124   (0,010 largura)
gamma_6/2  = 18,7931  vs  gamma_12/3 = 18,8154   (0,049 largura)
gamma_8/2  = 21,6635  vs  gamma_15/3 = 21,7042   (0,089 largura)
gamma_9/2  = 24,0026  vs  gamma_18/3 = 24,0224   (0,044 largura)
```

**Quantos acertos sao decididos por desempate** (`outbox/tabelas/tolerancia-e-desempate.txt`):

| `k` | exclusivos | por desempate | sem nenhum divisor |
|---|---|---|---|
| 2 | 4 | **4** | 0 |
| 3 | 5 | **1** | 2 |
| 4 | 4 | 0 | 4 |

Metade do `8/8` de `k=2` e desempate. Mas os desempates sao **lopsided**, e isso importa: em
`k=2`, `/2` vence por `+0,007` contra `+0,139`, por `-0,013` contra `-0,064`, por `+0,082` contra
`+0,092`, por `+0,006` contra `-0,043`. Nenhum e apertado no sentido de "poderia ter ido para o
outro lado".

**O pico apertado de `k=3`, que a tarefa mandou atacar por nome:**

```
f = 7,0066
   alvo /2 mais proximo = 7,0674   erro -0,0608  (-0,1336 largura)  DENTRO da tolerancia 0,15
   alvo /3 mais proximo = 7,0073   erro -0,0007  (-0,0016 largura)  DENTRO da tolerancia 0,15
   |gamma_1/2 - gamma_2/3| = 0,0600 = 0,1320 largura
```

Os dois alvos estao **mais perto um do outro (0,132 larg) do que a tolerancia (0,150 larg)**. A
atribuicao a `/3` nao vem de separacao — vem de o erro para `/3` ser 84 vezes menor que o erro
para `/2`. Isso e forte como atribuicao **e vazio como exclusao**: nao existe resolucao que
separe dois alvos a 0,13 largura quando a tolerancia e 0,15. A pergunta da tarefa ("ela muda se
voce mudar a resolucao?") tem resposta medida na §5, e e **nao** — o que muda com resolucao e a
posicao do pico (que se move menos de 0,02 em `f` entre `PAD=2^24` e `PAD=2^28`), nao a distancia
entre os dois alvos, que e uma constante aritmetica.

**A consequencia disso para o criterio de morte 1 esta na §9, e nao e cosmetica.**

---

## 7. Ataque 3 — quantos casamentos o acaso produz com esta tolerancia

Este era, pela propria tarefa, "o buraco mais provavel". Medi a distribuicao nula do placar sob
**quatro** nulos independentes, sem tocar na regra de casamento (a funcao `placar()` e transcricao
literal do laco do gerador, e o ground truth dela esta na §3).

| nulo | o que sorteia | R |
|---|---|---|
| N1 | 8 frequencias iid uniformes em (4,30) | 200.000 |
| N2 | idem, com separacao minima de 1 largura de lobulo | 200.000 |
| N3 | 20 "zeros" falsos uniformes em `[14,13; 77,14]` + 8 picos uniformes | 50.000 |
| N4 | **pipeline inteiro**: sinal sintetico com 8 frequencias aleatorias, mesma janela, mesmo padding, mesma deteccao de pico | 3.000 |

`outbox/tabelas/nulo-do-placar.txt` e `outbox/tabelas/nulo-do-pipeline.txt`.

**Resultado (N1; N2, N3 e N4 concordam dentro de 0,01 nas medias):**

| divisor | media do nulo | p95 | p99 | observado | `P(X >= observado)` |
|---|---|---|---|---|---|
| `/2` | 0,433 | 2 | 2 | **8** (`k=2`) | **0** em 200.000 (`< 5e-6`) |
| `/3` | 0,742 | 2 | 3 | **6** (`k=3`) | **1e-5** |
| `/4` | 0,749 | 2 | 3 | 3 (`k=4`) | **0,032** |
| `/2` | 0,433 | — | — | **0** (`k=3`) | **1,000** |

E o nulo do pipeline inteiro (N4) da praticamente os mesmos numeros — media `0,424 / 0,753 /
0,758`, `P(/2 >= 8) = 0`, `P(/3 >= 6) = 0` em 3.000 —, o que significa que leakage, lobulos
laterais e a deteccao de maximo local **nao** inflam o placar. O nulo da regra e o nulo do
pipeline sao o mesmo nulo.

### O que isto confirma

- **`8/8` em `/2` no `k=2` nao e acaso.** Zero ocorrencias em 200.000 sorteios, nos tres nulos.
- **`6/8` em `/3` no `k=3` nao e acaso.** `p = 1e-5` (2 ocorrencias em 200.000), e `0` em 50.000
  no nulo de alvos embaralhados.

### O que isto DERRUBA, e e o achado desta secao

- **`P(placar de /2 == 0) = 0,64.`** "Em `k=3` os picos de `gamma/2` desaparecem por completo"
  — que `OP-591` apresenta como a parte que decide, e a que o criterio de morte 1 dedica metade
  do texto — **e o desfecho mais provavel do acaso**. Com 13 alvos cobrindo 6,8 % da faixa e 8
  picos, zero acertos acontece em quase dois tercos dos sorteios. **Esse numero nao informa
  nada**, e apresenta-lo como controle discriminante e erro de leitura, nao de medicao.
- **`3/8` em `/4` no `k=4` nao passa por multiplicidade.** `p = 0,032` isolado; mas o desenho
  testa 3 divisores em 3 valores de `k` — nove comparacoes. Sob Bonferroni o limiar seria
  `0,0056`, e `0,032` nao chega la. A propria `OP-591` ja declara `k=4` como fraco; o nulo
  quantifica **quanto**: e ruido pelo padrao do proprio desenho.

**Somando: dos quatro numeros que sustentam a tese, dois sao esmagadores, um e nulo e um e
ruido.** A tese continua de pe — mas de pe sobre dois numeros, nao quatro.

---

## 8. Ataque 4 — a derivacao de Perron localiza mesmo os polos em `s = 1/(2k) + i*gamma/k`?

Confira o argumento, nao os numeros. Aqui esta ele, com as hipoteses nomeadas.

**Passo 1 — a serie.** Para `Re(s) > 1`, com `q_k(n) = 1` se `n` e `k`-livre:

```
sum_{n>=1} q_k(n) n^{-s} = prod_p (1 + p^{-s} + ... + p^{-(k-1)s})
                         = prod_p (1 - p^{-ks})/(1 - p^{-s})
                         = zeta(s)/zeta(ks).
```

A soma geometrica finita por primo e exata; `Re(ks) = k*Re(s) > 1` para todo `k >= 2`, logo o
produto do denominador converge. **Este passo e identidade, nao aproximacao.**

**Passo 2 — Perron.** Para `c > 1`,

```
Q_k(x) = (1/2pi i) * integral_{c-i.inf}^{c+i.inf} [zeta(s)/zeta(ks)] * x^s/s ds.
```

**Passo 3 — os polos, deslocando o contorno para a esquerda.** O integrando
`F(s) = zeta(s) x^s / (zeta(ks) s)` tem:

| polo | origem | contribuicao |
|---|---|---|
| `s = 1` | polo simples de `zeta(s)` | `x/zeta(k)` — o termo principal |
| `s = 0` | o `1/s` de Perron | constante (residuo `zeta(0)/zeta(0) = 1`) |
| `s = rho/k`, `rho` zero nao-trivial de `zeta` | **zero de `zeta(ks)`** | oscilatorio |
| `s = -2m/k`, `m >= 1` | zeros triviais de `zeta(ks)` | real negativo, decai |

O terceiro e o que interessa. `zeta(ks) = 0` exige `ks = rho`, logo `s = rho/k`. Com
`rho = beta + i*gamma`:

```
s = beta/k + i*gamma/k,   e sob RH (beta = 1/2):   s = 1/(2k) + i*gamma/k.
```

O residuo em `s = rho/k`, para `rho` zero simples, e
`zeta(rho/k) * x^{rho/k} / [ (rho/k) * k * zeta'(rho) ]`, e o fator `x^{rho/k} = x^{beta/k} *
e^{i*(gamma/k)*log x}` da, em `u = log x`, **amplitude `e^{u*beta/k}` e frequencia `gamma/k`**.
Normalizando por `x^{1/(2k)} = e^{u/(2k)}` sob RH, sobra oscilacao pura de frequencia `gamma/k`.

**A localizacao esta certa. O criterio de morte 3 NAO dispara.** Mas quatro hipoteses foram
usadas, e tres delas a `OP-591` nao nomeia:

1. **RH e usada — e so para metade da previsao.** A **frequencia** `gamma/k` sai da parte
   *imaginaria* do zero e vale **com ou sem RH**. O **expoente** `1/(2k)` sai da parte *real* e
   so vale se `Re(rho) = 1/2`. Como `OP-591` testa posicao e nao amplitude, a parte que ela mede
   e justamente a **incondicional**; a parte condicional a RH e a que ela declara ter assumido.
   Isso e favoravel a tese, e vale registrar com clareza porque a OP nao faz essa separacao.
2. **Simplicidade dos zeros.** Zero multiplo daria polo de ordem maior e termos
   `u^{m} e^{i(gamma/k)u}` — a **frequencia nao muda**, so a envoltoria. Nao ameaca a previsao
   testada.
3. **`zeta(rho/k) != 0`.** Se `zeta` se anulasse tambem em `rho/k`, o polo seria cancelado e
   aquele `gamma` sumiria do espectro. Sob RH, `Re(rho/k) = 1/(2k) <= 1/4 < 1/2`, e `zeta` nao
   tem zero fora da linha critica — logo o polo existe. **Sem RH, este passo nao se fecha.**
4. **Convergencia do deslocamento de contorno — e este e o furo real.** O deslocamento exige
   controle de `1/zeta(ks)` a esquerda de `Re(ks) = 1`, e isso **nao e conhecido** com forca
   suficiente para transformar a soma sobre polos numa formula explicita convergente para
   `Q_k(x)`. E por isso que o termo de erro de `Q_2(x)` continua sendo problema classico em
   aberto. O que a derivacao entrega com rigor e **onde estao os polos**; a representacao de
   `E(x)` como soma literal sobre eles e **heuristica**.

**Leitura conservadora, que e a que o papel manda adotar em divergencia:** a atribuicao de causa
esta correta no que a medicao testa (posicao dos picos), e o mecanismo e classico. A palavra
"derivacao" em `OP-591` sugere mais rigor do que existe no passo 4, e a entrega nao deve herdar
essa sugestao.

---

## 9. Precedencia — o caso `k=2` ja e claim confirmado deste projeto

O portao de precedencia da montagem (`portao-precedencia.js buscar`, 12 termos, 5 raizes,
2 controles positivos — ambos passaram —, 95 hits; log em `outbox/tabelas/portao-precedencia.json`)
achou, em `fontes-legadas/brain/REGISTRY.md` linha 206:

> `C-090` | Ressonancias de Riemann na FFT do residuo de crivo squarefree normalizado
> `x^{-1/4}` | CONFIRMED | *"Tipo: verificacao numerica (freq. gamma/2 preditas a priori pela
> estrutura zeta(s)/zeta(2s) = formula de Weil), **nao teorema novo**"* | 30/mai

E o dossie `research/evidencias/brain/C-090/evidencia.md` ja o classifica
`tipo_enunciado: reproducao_resultado_conhecido`, `originalidade: conhecida`, `rigor: R3`.

**`OP-591` §"Busca de duplicata" afirma o oposto**: *"nenhum `C-ID` cobre os picos em `gamma/2`
do crivo squarefree"*. A afirmacao esta errada: `C-090` cobre o enunciado, a normalizacao
`x^{-1/4}` e o mecanismo `zeta(s)/zeta(2s)` — os tres.

Consequencia, pelo §0.2 do papel `agente-cientifico` (*"tema toca claim confirmado -> nao e
descoberta; a tarefa e validacao numerica de `<ID>`"*):

- o caso **`k=2` desta tarefa e validacao numerica de `C-090`**, com `N` mil vezes maior
  (`10^9` contra o que o legado usou) e nove picos em vez de um;
- o unico eixo desta medicao **nao** coberto por `C-090` e a **dependencia em `k`** (`k=3`,
  `k=4`). Isso nao o torna original: ver §10, ramo 4.

---

## 10. Criterio de morte, ramo por ramo

### Ramo 1 — `k=3` deve separar: `/2` com 0 acertos, `/3` com >= 4

**Este ramo nao esta bem definido, e sob a leitura literal do seu proprio texto ele DISPARA.**

O criterio diz: falha *"se `gamma/2` casar com **1 ou mais** dos 8 maiores picos em `k=3`"*, e o
ramo 2 define casar como *"dentro de 0,15 largura de lobulo"*. Mas o codigo que produz o placar
atribui cada pico ao divisor de **menor** erro entre os que estao dentro da tolerancia. As duas
regras divergem exatamente neste dado:

| leitura | `gamma/2` em `k=3` | ramo 1 |
|---|---|---|
| **A** — melhor divisor dentro da tolerancia (o que o codigo faz) | **0** | nao dispara |
| **B** — qualquer divisor dentro da tolerancia (a letra do criterio) | **1** | **DISPARA** |

O pico responsavel e o `f = 7,0066`: esta a `-0,134` largura de `gamma_1/2` — dentro da
tolerancia declarada — e a `-0,002` de `gamma_2/3`.

A segunda metade do ramo (`/3` com pelo menos 4) **nao dispara em nenhuma das duas leituras**:
`/3 -> 6` nas duas.

**Nao resolvo a ambiguidade a favor de nenhum lado, e nao devo.** Escolher a leitura depois de
ver o resultado e exatamente o que o pre-registro existe para impedir. Registro que o criterio
tem duas leituras, que elas discordam, e que quem tem autoridade para fixar a regra e decidir o
merito e o `revisor-critico`. Fica proposta a oportunidade correspondente.

Registro tambem, para nao esconder os dois lados que enfraquecem o proprio ramo:

- a metade "`/2` com 0 acertos" **nao teria poder mesmo se fosse inequivoca**, porque
  `P(X = 0) = 0,64` sob o nulo (§7);
- **mesmo sob a leitura A**, que e a que salva o criterio no baseline, ele **dispara em 3 das 15
  variantes de estimador** (§5): `/2 -> 1` com janela Hamming, `/2 -> 1` com `X_MIN = 10^2`,
  `/2 -> 2` com `X_MIN = 10^5`. O `0` publicado e do baseline, nao do fenomeno.

### Ramo 2 — `k=2` com menos de 7 dos 8 picos em `gamma_n/2`

**NAO dispara no baseline**, e nas duas leituras: `8/8` sob A e sob B, na tolerancia declarada.
Sustentado por `p < 5e-6` contra tres nulos (§7).

Mas **dispara em 2 das 15 variantes de estimador** (§5): janela retangular (`5/8`) e
`X_MIN = 10^5` (`5/8`). Nas duas, `/2` continua sendo o divisor vencedor — o que cai e a
contagem, nao a ordenacao. Se o ramo tivesse sido escrito sobre "qual divisor vence" em vez de
"quantos dos 8", nao dispararia em variante nenhuma.

### Ramo 3 — a derivacao de Perron nao localizar os polos em `s = 1/(2k) + i*gamma/k`

**NAO dispara.** A derivacao localiza (§8). Com a ressalva de que a frequencia e incondicional e
o expoente depende de RH, e de que a representacao de `E(x)` como soma sobre os polos e
heuristica, nao teorema.

### Ramo 4 — fonte publicada que ja enuncie a dependencia em `k`, **e** o lab encerrado como achado deste projeto

**NAO TESTAVEL nesta tarefa, e isto nao e desculpa — e limite declarado.** A etapa 1 do papel
`agente-cientifico` nao usa rede e o bundle nao contem literatura externa; a montagem registrou
isso em `Referencias nao resolvidas`. `OP-591` ja declarava a mesma lacuna (*"Nao busquei
literatura externa"*).

O que **e** testavel e foi testado: precedencia **interna**. E ela existe, para `k=2`
(§9, `C-090`). O ramo 4 tem duas condicoes ligadas por "e"; a primeira nao pude avaliar para
`k != 2`, e a segunda depende de um ato futuro (encerrar o lab) que nao e meu.

---

## 11. Anomalias e defeitos achados, reportados antes de interpretados

### 11.1 Os `sha256` que `OP-591` publica como pino nao reproduzem

`OP-591` §"Custo estimado" publica `dd93150e60c09ac0` (squarefree) e `aa90d070883d600a`
(k-livre). Recalculado sobre os bytes congelados no bundle
(`outbox/codigo/pino-op591.py`, saida em `outbox/tabelas/pino-op591.txt`), o digest e
`fc92f775afdff1af` e `63e2758debf21e03`, e **nenhuma de 7 formas de serializacao** reproduz os
publicados:

| forma | squarefree | k-livre |
|---|---|---|
| bytes do bundle (LF) | `fc92f775afdff1af` | `63e2758debf21e03` |
| CRLF | `ed3e1858352266c3` | `8ed6716340af959f` |
| sem quebra de linha final | `7378d28607c7d035` | `61fedd400d6a9993` |
| com quebra de linha extra | `dd6948e55d9f2e6d` | `4b4fd89ae7fa68ee` |
| com BOM UTF-8 | `fd51e89744243148` | `d15cae4f876e4249` |
| CRLF + BOM | `e221e7d6c06222ed` | `fa7ad442fd7492ed` |
| UTF-16LE com BOM | `38b32f65da2111b6` | `6f6b2c1e1049aa41` |

Na montagem (etapa 0, quando percorrer o repositorio e autorizado), `git log` mostrou **uma
unica versao commitada de cada arquivo** (`adaa9b6109053ad7338e15e28af2edcd8ba9439d`), cujo
digest e o medido — a divergencia nao e deriva posterior a OP. **O que era esperado:** um pino
que confere. **O que foi observado:** dois pinos que nao conferem em forma alguma. **Por que e
estranho:** os digests existem justamente para outro ator confirmar que roda o mesmo programa.
**Teste que distingue erro de fenomeno:** o proprio teste das 7 formas — se fosse questao de
fim de linha ou BOM, uma das formas bateria. Nenhuma bate.

### 11.2 A ferramenta de montagem nao consegue congelar `.py` de `research/`

`metadata.js` reconhece cabecalho de codigo so na forma `// research-meta`
(`RX_RESEARCH_META`, linha 149). Python comenta com `#`, entao os dois geradores — que carregam
o bloco `# research-meta` exigido pelo schema de cabecalho — devolvem `metadata.id` nulo e
`montar-contexto.js` os classifica `propriedade nao resolvida`. **O bundle so ficou executavel
porque a montagem transcreveu os bytes verbatim dentro das instrucoes (`ANEXO A`), com digest
pinado antes de medir, e declarou o conflito em `Referencias nao resolvidas` em vez de o
omitir.** E a mesma familia de `OP-141` (front matter em `.js`) e `OP-197` (prosa comentada em
`.c`). Oportunidade proposta.

### 11.3 A mediana agregada continua contradizendo a tese, e agora se sabe por que

`OP-591` ja declarava: em `k=2`, a altura mediana em `gamma_n/4` (`3,23x` o piso, percentil
`76,7`) ficou **acima** da de `gamma_n/2` (`3,01x`, percentil `72,7`). Reproduzi os dois numeros
exatamente. A §6 explica o mecanismo: `/4` tem 19 alvos contra 13 de `/2`, e sete pares de alvos
colidem dentro da tolerancia — muitos `gamma_n/4` caem por acaso perto de algum `gamma_m/2` e
herdam a altura dele. **A mediana mede cobertura de alvos, nao estrutura.** Quem ler so a
mediana conclui o oposto da tese, e a `OP-591` esta certa em avisar isso.

---

## 12. O que eu NAO medi

Lista exaustiva, para que nada aqui seja lido como coberto:

1. **Literatura publicada externa.** Sem rede na etapa 1. O ramo 4 do criterio de morte fica
   sem resposta para `k != 2`.
2. **O expoente de amplitude `x^{1/(2k)}`.** Assumido, como `OP-591` ja declarava. Testei
   posicao de pico, nunca amplitude. Proposta de tarefa registrada.
3. **`k >= 5`.** O gerador congelado so roda `k = 2, 3, 4`.
4. **A varredura de parametros para `k=4`.** Rodei `k=2` e `k=3`, os dois que o criterio de
   morte nomeia; `k=4` ficou de fora por custo de memoria (cada `k` custa ~9 GB de pico numa
   maquina disputada).
5. **Zeros alem do 20o.** A lista congelada tem 20 (o gerador `k=2` usa 15). Pude **reduzir** a
   lista como teste adversarial, nunca estende-la — estender exigiria dado que o bundle nao tem.
6. **O baseline legado** (pico `6,9786`, SNR `7,71` em `N = 2.10^6`). O lab legado
   `legacy/labs/unificacao_fine_structure_alpha/` **nao existe neste checkout** e nem
   `generate_plots.py`, o produtor declarado de `C-090`; ambos estao em `Referencias nao
   resolvidas` do manifesto. Logo `C-090` nao pode ser reproduzido byte a byte — so reconferido
   por implementacao independente, que e o que estes geradores fazem.
7. **`segundos_cpu_somada / segundos_parede`.** Nao instrumentado; ver §2.
8. **A afirmacao de `OP-591` sobre `artigos/INDEX.md`.** Nao reconferida — declarada como
   exclusao na montagem.

---

## 13. Estado de execucao e rigor

- **Estado: `inconclusivo`.** E deliberado, e a razao e a leitura conservadora que o papel manda
  adotar. A **reproducao** e conclusiva e exata (§4): os tres placares saem identicos. Mas o
  **veredito contra o criterio de morte** nao e: o ramo 1 esta ambiguo por defeito do proprio
  criterio (§10), e resolver a ambiguidade e escolher a regra **depois** de ver o resultado —
  precisamente o que o pre-registro existe para impedir. O ramo 4 e nao testavel neste bundle.
  Chamar isto de `passou` seria promover pela porta dos fundos: dois dos quatro ramos ficaram sem
  resposta, e nenhum deles ficou por falta de esforco meu.
- **Rigor: R2.** Medicao propria, reproduzida em duas implementacoes (as duas do lab), com nulo
  quantificado em quatro modelos e ground truth aritmetico em tres ancoramentos. Nao sobe a R3
  porque o objeto ja tem claim confirmado (`C-090`) e porque a atribuicao de causa depende de um
  passo (deslocamento de contorno) que e heuristico.
- **A transicao terminal nao e minha.** Se o `revisor-critico` fixar a leitura B, o ramo 1
  disparou e a saida e `falhou --por-criterio-de-morte`; se fixar a leitura A, os ramos 1, 2 e 3
  passam no baseline e sobra decidir o que fazer com as 3 variantes de estimador em que o ramo 1
  dispara mesmo sob A. Entrego em `resultado_entregue` e deixo o merito para quem julga merito.

---

## 14. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim.**

**A estrutura abstrata:** *quando um teste de casamento pontua "alvo previsto" contra "alvo de
controle" com uma tolerancia fixa, a taxa de acerto ao acaso e governada pela **cobertura** — numero
de alvos vezes a largura da tolerancia, sobre a largura da faixa — e nao pela plausibilidade da
teoria. Um placar so significa alguma coisa depois que essa cobertura e medida; e a metade do
placar que reporta **ausencia** de acerto quase nunca significa coisa alguma, porque ausencia e o
desfecho modal do acaso.* Aqui: `24 %` de cobertura de uniao, `P(zero acertos em /2) = 0,64`.

**Frentes candidatas.** A unica que posso nomear com evidencia dentro do bundle e a **regra geral
do §4 do papel `agente-cientifico`**, que ja proibe "comparar o valor medido com uma tabela de
constantes e escolher a mais proxima" — e o argumento de cobertura desta secao e exatamente a
aritmetica que explica *por que* essa proibicao existe, e da o numero que a torna operacional
(cobertura = alvos x 2 x tolerancia / faixa).

Existem no disco outros labs cujos nomes sugerem casamento de frequencia ou autovalor contra
lista teorica — vi a listagem de `research/labs/` na etapa 0 —, mas **nao li nenhum deles** e nao
os nomeio como candidatos: seria afirmar sobre conteudo que nao conferi. Quem for triar esta
transferencia deve varrer os labs procurando o padrao "placar de acertos contra lista de alvos
com tolerancia fixa", e o custo de decidir por lab e uma leitura.

**Custo real de testar:** baixo. `outbox/codigo/nulo-do-placar.py` roda o nulo N1/N2/N3 em
**50 segundos** para 200.000 sorteios; adaptar exige trocar a lista de alvos e a faixa. O nulo do
pipeline (N4) custa **743 s** para 3.000 sorteios e so vale a pena quando ha suspeita de que a
deteccao de pico, e nao a regra, esteja inflando o placar — aqui os dois deram o mesmo numero.

**Risco de falsa analogia:** o argumento de cobertura vale para casamento **posicional com
tolerancia**. Nao vale para teste que compara **forma** (uma curva inteira contra uma curva
prevista), onde o espaco nulo nao e "quanto da faixa esta coberta" e sim o espaco de funcoes —
e la a intuicao de cobertura da a resposta errada, geralmente otimista demais.

---

## 15. Artefatos regeneraveis

Todos em `research/tarefas/T-148/outbox/`:

| arquivo | o que e |
|---|---|
| `codigo/espectro-squarefree-gamma-meio.py` | gerador congelado, extraido do `ANEXO A` do bundle, digest conferido |
| `codigo/espectro-k-livre-gamma-sobre-k.py` | idem |
| `codigo/nulo-do-placar.py` | nulos N1, N2, N3 e a geometria dos alvos (§6, §7) |
| `codigo/nulo-do-pipeline.py` | nulo N4, pipeline inteiro (§7) |
| `codigo/varredura-parametros.py` | varredura de 20 variantes por `k` (§5) |
| `codigo/tolerancia-e-desempate.py` | exclusivo vs desempate, e as duas leituras do ramo 1 (§6, §10) |
| `codigo/pino-op591.py` | conferencia dos digests publicados (§11.1) |
| `tabelas/saida-squarefree-N1e9.txt` | saida bruta do gerador `k=2` |
| `tabelas/saida-k-livre-N1e9.txt` | saida bruta do gerador `k=2,3,4` |
| `tabelas/nulo-do-placar.txt` | saida bruta dos nulos N1/N2/N3 |
| `tabelas/nulo-do-pipeline.txt` | saida bruta do nulo N4 |
| `tabelas/varredura-parametros.txt` | saida bruta da varredura |
| `tabelas/tolerancia-e-desempate.txt` | saida bruta da analise de tolerancia |
| `tabelas/pino-op591.txt` | saida bruta da conferencia de digests |
| `tabelas/portao-precedencia.json` | saida bruta do portao de precedencia da montagem |
| `propostas.md` | 5 oportunidades e 1 tarefa propostas |

**Como regenerar**, a partir da raiz do repositorio:

```
python research/tarefas/T-148/outbox/codigo/espectro-squarefree-gamma-meio.py
python research/tarefas/T-148/outbox/codigo/espectro-k-livre-gamma-sobre-k.py
python research/tarefas/T-148/outbox/codigo/nulo-do-placar.py 200000
python research/tarefas/T-148/outbox/codigo/nulo-do-pipeline.py 3000
python research/tarefas/T-148/outbox/codigo/varredura-parametros.py 2 3
python research/tarefas/T-148/outbox/codigo/tolerancia-e-desempate.py
python research/tarefas/T-148/outbox/codigo/pino-op591.py
```

Os dois primeiros exigem ~9 GB de pico em `N = 10^9`. Os demais rodam em memoria trivial.
Todos usam apenas `numpy`.
