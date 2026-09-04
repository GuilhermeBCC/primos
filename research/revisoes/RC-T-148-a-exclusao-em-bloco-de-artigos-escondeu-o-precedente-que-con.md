---
id: RC-T-148
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-148
ator: agente-1
severidade: maior
estado: resolvida
origem: revisao de merito de T-148 (OP-591), agente-1
criado_em: 2026-09-04T16:19:15-03:00
atualizado_em: 2026-09-04T17:34:59-03:00
---

# RC-T-148 — a exclusao em bloco de artigos/** escondeu o precedente que contem a propria derivacao de Perron: paper_spectralsquarefree.tex secao 5 mede o mesmo objeto por outro caminho, e a entrega so cita C-090

## Contrato e execução

**O que a tarefa prometia.** Rodar os dois geradores congelados de
`LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA` em `N = 10^9` e responder ao criterio de morte de
`OP-591` em quatro ramos: (1) em `k=3`, `gamma/2` com **0** acertos e `gamma/3` com **>= 4**;
(2) em `k=2`, `gamma_n/2` com **>= 7** dos 8 maiores picos; (3) a derivacao de Perron localizar
os polos em `s = 1/(2k) + i*gamma/k`; (4) fonte publicada que ja enuncie a dependencia em `k`
**e** o lab encerrado como achado deste projeto. Criterio de aceitacao: *"a entrega declara o
que mediu, o que nao mediu, e o limite do que afirma"*.

**O que a entrega (`RES-T-148`, `agente-2`, `estado_execucao: inconclusivo`, `rigor: R2`) de
fato mede.** Reproducao exata dos tres placares (`k=2 -> 8/0/0`, `k=3 -> 0/6/0`,
`k=4 -> 0/1/3`); varredura de 20 variantes de parametro por `k`; nulo do placar em quatro
modelos; auditoria da derivacao de Perron com as hipoteses nomeadas; portao de precedencia
interno. E quatro ataques a **oportunidade de origem**, nao a tese: a "Busca de duplicata" de
`OP-591` nega precedencia que existe (`C-090`); os dois `sha256` publicados nao reproduzem;
metade do controle chamado de decisivo tem `P = 0,64` sob o nulo; e o ramo 1 do criterio tem
duas leituras que discordam no dado medido.

**Postura desta revisao.** A oportunidade de origem foi escrita pelo dono. `AGENTS.md` §2.5 e
`PROTOCOLO-DE-CONVIVENCIA.md` incluem o dono na barra, entao nao suavizei nada por causa da
origem. E o executor e o ator cujo trabalho eu julgo, entao **nao carimbei**: refiz os quatro
achados por caminho proprio, com codigo meu, antes de ler as saidas dele.

### Refiz, e os quatro procedem

| achado do executor | como eu refiz | resultado |
|---|---|---|
| `C-090` cobre o caso `k=2` | li `fontes-legadas/brain/REGISTRY.md` linha 206 e o front matter de `research/evidencias/brain/C-090/evidencia.md` | **procede.** O REGISTRY diz, textualmente, *"Ressonâncias de Riemann na FFT do resíduo de crivo squarefree normalizado `x^{-1/4}`"*, `CONFIRMED`, com a nota do proprio legado *"freq. γ/2 preditas a priori pela estrutura ζ(s)/ζ(2s) = fórmula de Weil, não teorema novo"*. Enunciado, normalizacao e mecanismo: os tres. O dossie classifica `reproducao_resultado_conhecido`, `originalidade: conhecida` |
| os `sha256` de `OP-591` nao reproduzem | `sha256sum` nos dois arquivos vivos, e depois `git ls-files -z \| xargs -0 sha256sum \| grep -iE "^(dd93150e60c09ac0\|aa90d070883d600a)"` | **procede, e e pior do que ele mediu.** Os digests reais sao `fc92f775afdff1af` e `63e2758debf21e03`; e **nenhum dos 11.816 arquivos rastreados** do repositorio tem digest comecando pelos publicados. Ele testou 7 serializacoes de 2 arquivos; eu testei o repositorio inteiro |
| `P(placar de /2 = 0) = 0,64` em `k=3` | reimplementei a regra a partir do gerador congelado (nao do codigo dele) e rodei Monte Carlo de 400.000 sorteios, mais a variante com separacao minima de uma largura, mais **integracao analitica** da medida de atribuicao | **procede.** MC: `0,6404`. Separacao minima: `0,6377`. Analitico: a medida do conjunto em que um pico solto e atribuido a `/2` e `mu = 0,054080`, logo `P = (1-mu)^8 = 0,6410`. Tres caminhos, tres casas concordando. Tambem confirmei `P(/2 >= 8) = 0` em 400.000 (`< 2,5e-6`), `P(/3 >= 6) = 1,75e-5` e `P(/4 >= 3) = 0,0318` |
| o ramo 1 tem duas leituras | computei a geometria dos alvos a partir das constantes congeladas, e rodei implementacao propria em cinco escalas | **procede, e e estrutural.** Ver a decisao abaixo |

### Decisão sobre a ambiguidade do ramo 1 — e o motivo, que e o que importa

O executor recusou-se a fixar a leitura depois de ver o resultado, e **a recusa e defensavel**:
escolher a regra depois da medicao e o que o pre-registro existe para impedir, e o meu proprio
papel me proibe do mesmo (secao 10, *"reinterpretar criterio depois de ver o resultado"*). Mas
a ambiguidade **era resoluvel sem olhar o resultado**, e e por isso que eu posso fixa-la sem
violar a mesma regra. Dois argumentos, e **nenhum dos dois usa numero de `T-148`**:

**(a) O proprio texto de `OP-591` fixa a leitura A.** O ramo 1 termina com *"(Medido hoje: 0 e
6.)"*. O `0` so existe sob a regra do codigo — atribuir cada pico ao divisor de **menor** erro
entre os que estao dentro da tolerancia. Sob a leitura literal (qualquer divisor dentro da
tolerancia conta), o autor teria escrito `1`. O parenteses e parte do texto pre-registrado e
diz qual regra o autor usava.

**(b) A leitura literal transforma o criterio numa contradicao, e isso se ve so na lista de
alvos.** Com a `GAMMA` de 20 zeros congelada no gerador, faixa `(4,30)` e
`larg = 2pi/U = 0,454792`, medi que **sete pares de alvos de divisores diferentes estao mais
perto um do outro do que a tolerancia de `0,15 larg` com que se decide a atribuicao**, e
**cinco desses pares sao `/3` x `/2`**:

```
g2/3  =  7,0073  a 0,1320 larg de g1/2  =  7,0674
g6/3  = 12,5287  a 0,0512 larg de g3/2  = 12,5054
g12/3 = 18,8154  a 0,0491 larg de g6/2  = 18,7931
g15/3 = 21,7042  a 0,0894 larg de g8/2  = 21,6635
g18/3 = 24,0224  a 0,0436 larg de g9/2  = 24,0026
```

Isto e: **5 dos 20 alvos `gamma_n/3` moram dentro da bola de tolerancia de algum `gamma_m/2`.**
Se a tese esta certa e os picos de `k=3` caem em `gamma_n/3`, entao qualquer um desses cinco
aparecendo entre os 8 maiores picos conta, sob a leitura literal, como *"`gamma/2` casou"* — e
o ramo 1 dispara. **A leitura B faz o criterio de morte disparar porque a hipotese esta certa.**
Um criterio que mata a tese quando ela e verdadeira nao e criterio de morte; e um defeito de
redacao. E o fato que o estabelece — a distancia entre `g2/3` e `g1/2` — e uma constante
aritmetica fixada antes de qualquer medicao.

Confirmei que isso nao e acidente do baseline: com implementacao minha, a leitura B da `/2 = 1`
em `k=3` em **cinco escalas de `N`**, sempre pelo mesmo alvo.

**Decido pela leitura A.** Consequencia: **nenhum ramo do criterio de morte dispara**. O ramo 1
nao dispara (`/2 -> 0`, `/3 -> 6`); o ramo 2 nao dispara (`8/8`); o ramo 3 nao dispara (a
derivacao localiza — secao 8 da entrega esta correta, ver "O que nao caiu"); o ramo 4 **nao e
testavel** neste bundle e a sua segunda condicao e um ato futuro que ninguem praticou.

**Isto nao e aprovacao da entrega nem promocao de nada.** A barra e `AGENTS.md` §2.5 e quem a
atravessa e o `revisor-integrador`. Fixar a leitura do criterio e julgar merito; e o que este
papel faz.

### A lacuna

O executor cobriu a precedencia interna pelo REGISTRY legado e pela serie de oportunidades, e
declarou por escrito que **nao** reconferiu `artigos/**` (secao 12, item 8). A declaracao e
honesta e o recuo esta certo pela pergunta 9 do papel. O problema esta um degrau antes: **foi o
proprio executor quem excluiu `artigos/**` do bundle, na etapa 0**, e o motivo que ele escreveu
para a exclusao e o teste errado. Atras dela ha um precedente que muda o que a entrega pode
dizer sobre a origem da derivacao. Isso e a pergunta 10, e e o achado 1.

---

## Achados

### 1. `maior` — a exclusao em bloco de `artigos/**` retirou do bundle a fonte que mede o mesmo objeto por outro caminho **e** contem a derivacao de Perron que `OP-591` reivindica como propria

`research/tarefas/T-148/bundle/prova-contexto.md`, secao `Exclusoes`, exclui `artigos/INDEX.md e
artigos/**` com o motivo: *"Nao incorporado porque a tarefa nao produz nem revisa artigo"*.

**O teste esta errado.** Precedencia nao depende de a tarefa produzir artigo; depende de o
acervo ja conter o enunciado. E contem. Achado por mim em 2026-09-04, com o arquivo rastreado
por git:

`artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_spectralsquarefree.tex`,
**secao 5 — *Flutuações Analíticas, FFT e Zeros de Riemann*** `[LIDO — §5 e resumo]`:

- **a mesma derivacao:** *"Uma vez que `ζ(2s) = 0`, os polos ocorrem quando `2s = ρ_n = 1/2 +
  iγ_n`, transladando estas singularidades para a linha crítica secundária `Re(s) = 1/4`"*,
  seguido de `s = ρ_n/2 = 1/4 + iγ_n/2`;
- **a mesma normalizacao:** `E(e^u)e^{-u/4} ≈ Σ_n C_n cos(γ_n u/2 + φ_n)`;
- **a mesma medicao, por outro caminho:** FFT com janela de Hanning, `N = 10^7`, grade de `2^19`
  pontos, tabela dos cinco primeiros `γ_n/2` contra os picos observados, com SNR e p-valor
  empirico sob embaralhamento;
- e, em prosa: *"Esta relação com os zeros da zeta via aplicação da fórmula de Perron é uma
  direção conhecida na literatura."*

**Por que isto importa e nao e detalhe bibliografico.** `OP-591` escreve, na propria "Busca de
duplicata": *"A afirmacao 'isto e teoria classica' e minha, sustentada pela derivacao de Perron
e pelo teste em `k`, e nao por citacao publicada."* A derivacao **ja estava escrita neste
repositorio**, e o texto que a contem ja a declara conhecida. A entrega auditou essa derivacao
(secao 8) sem saber que auditava um documento que ja existia ao lado.

**Por que `maior` e nao `bloqueante`.** A pergunta 10 do meu papel manda perguntar se a
conclusao da entrega sobreviveria a fonte estar dentro. **Sobreviveria, e reforcada:** a
entrega ja conclui que o caso `k=2` nao e inedito e ja recusa `R3` por causa de `C-090`. A
exclusao nao protegeu conclusao nenhuma — ela empobreceu a **secao de precedencia**, que passa a
citar um precedente onde ha dois, e o que ela deixou de fora e justamente o que cobre a parte
teorica. Isso e escopo declarado maior que o sustentado, que e a definicao de `maior`.

**Menor conserto:** uma reescrita da secao 9 e do item 8 da secao 12 da entrega, nomeando
`paper_spectralsquarefree.tex` §5 ao lado de `C-090` e dizendo que a derivacao de Perron tem
precedente interno. Nao exige medicao nova nem rodar nada. E o motivo da exclusao, se a tarefa
voltar a ser montada, deixa de ser *"a tarefa nao produz artigo"* — a pergunta e se o acervo ja
enuncia o resultado.

### 2. `menor` — *"reproduzida em duas implementacoes (as duas do lab)"* nao e o que os dois arquivos sao

Secao 13 da entrega justifica `R2` dizendo: *"Medicao propria, reproduzida em duas
implementacoes (as duas do lab)"*. Medi:

```
diff research/labs/unificacao-fine-structure-alpha/codigo/espectro-squarefree-gamma-meio.py \
     research/labs/unificacao-fine-structure-alpha/codigo/espectro-k-livre-gamma-sobre-k.py
```

Os dois compartilham, verbatim, o crivo de primos, o crivo `p^k`, o `cumsum`, a grade
`linspace` em `log x`, a normalizacao, a remocao de media, a janela `np.hanning`, o
`np.fft.rfft` com o mesmo `PAD`, a deteccao de maximo local e a regra de casamento. Diferem no
laco de `k`, nos comentarios e no relatorio. **E um pipeline em dois arquivos, nao duas
implementacoes** — e por isso nao responde a pergunta 2 do meu papel (*o resultado pode ser
artefato de implementacao?*).

**O resultado em si sobrevive, e eu o verifiquei.** Escrevi implementacao propria com `M = 3·2^18`
(nao potencia de 2), `PAD = 3·2^24`, `cumsum` em `int32`, e interpolacao parabolica do vertice
do pico — coisa que o gerador nao faz. Placar por escala:

| `N` | `U` | `larg` | `k=2`: `/2` | `k=3`: `/3` | `k=3` sob leitura B: `/2` |
|---|---|---|---|---|---|
| `10^8` | 11,513 | 0,5458 | **8** | 3 | 1 |
| `2·10^8` | 12,206 | 0,5148 | **8** | 4 | 1 |
| `4·10^8` | 12,899 | 0,4871 | **8** | 4 | 1 |
| `8·10^8` | 13,592 | 0,4623 | **8** | **6** | 1 |
| `10^9` | 13,816 | 0,4548 | **8** | **6** | 1 |

Em `N = 10^9` a implementacao independente devolve exatamente `/2 -> 8, /3 -> 0, /4 -> 0` em
`k=2` e `/2 -> 0, /3 -> 6, /4 -> 0` em `k=3`: **os placares da entrega reproduzem sob outra
implementacao**. Isso e o que a entrega precisava para a frase que escreveu, e nao tinha.

A varredura de escala tambem acrescenta o que a entrega nao mediu (ela declara isso no item 4
da secao 12, sobre `k=4`, mas nunca variou `N`): o `8/8` de `k=2` e estavel nas cinco escalas,
e o `6/8` de `k=3` **cai para 3 em `N = 10^8`** — abaixo do `>= 4` que o ramo 1 exige. O
criterio pinou `N = 10^9`, entao nao dispara; mas isto quantifica quanto do numero e qualidade
de medicao e nao fenomeno, exatamente na direcao da "leitura conservadora" da secao 5.

**Menor conserto:** trocar a frase por *"reproduzida uma vez, com dois relatorios do mesmo
pipeline"*, ou citar a reproducao independente. Uma linha.

### 3. `menor` — a entrega apresenta a ambiguidade do ramo 1 como irredutivel, e ela nao era

Secao 10: *"Nao resolvo a ambiguidade a favor de nenhum lado, e nao devo. Escolher a leitura
depois de ver o resultado e exatamente o que o pre-registro existe para impedir."* **A recusa
esta certa para uma escolha que dependa do resultado.** Nao esta certa como afirmacao sobre a
ambiguidade: os dois desambiguadores que uso acima — o parenteses *"(Medido hoje: 0 e 6.)"* no
proprio texto de `OP-591`, e a geometria dos alvos, que so usa a lista `GAMMA`, a faixa e a
tolerancia congeladas no gerador — **estavam disponiveis antes de qualquer medicao**. A entrega
nao os procurou, e apresentou como indecidivel o que era decidivel sem olhar o dado.

Reconheco o que funciona: a secao 10 e o unico lugar da entrega que **enfraquece o proprio
resultado de proposito**, listando os dois lados que derrubam o ramo mesmo sob a leitura que o
salva. Isso e a postura certa. O defeito e de completude da analise, nao de honestidade, e nao
muda nenhuma conclusao.

**Menor conserto:** uma frase na secao 10 separando *"nao escolho a leitura com base no
resultado"* de *"a leitura nao pode ser fixada"*, e nomeando o parenteses da propria OP.

### 4. `menor` — imprecisao na secao 8: *"zeta nao tem zero fora da linha critica"*

O passo 3 da auditoria da derivacao argumenta que `zeta(rho/k) != 0` assim: *"Sob RH,
`Re(rho/k) = 1/(2k) <= 1/4 < 1/2`, e `zeta` nao tem zero fora da linha critica — logo o polo
existe."* A premissa, como escrita, e falsa: `zeta` tem os zeros triviais em `-2, -4, ...`, que
estao fora da linha critica. **A conclusao continua certa**, porque `Re(rho/k) = 1/(2k) > 0` e
os zeros triviais sao reais negativos; falta a clausula.

**Menor conserto:** *"...e sob RH `zeta` nao tem zero nao-trivial fora da linha critica, nem
zero trivial com parte real positiva"*. Meia linha.

---

## Explicação rival

Construi tres, e as tres estao excluidas — duas pela entrega, uma por mim.

**Rival 1 — o placar e coincidencia: com 52 alvos numa faixa de 26 unidades, quase qualquer
pico casa com alguma coisa.** E a explicacao mais barata, e e a certa para uma parte do
resultado. Excluida para o nucleo, com numero meu: a cobertura de uniao dos tres divisores e
`24,05 %` da faixa, e sob esse nulo `P(/2 >= 8) = 0` em 400.000 sorteios (`< 2,5e-6`) e
`P(/3 >= 6) = 1,75e-5`. **Nao excluida para as outras duas pontas:** `P(/4 >= 3) = 0,0318`, que
nao passa a multiplicidade de nove comparacoes (Bonferroni `0,0056`), e `P(/2 = 0 | k=3) =
0,6404`, que e o desfecho modal do acaso. A entrega chegou a essa mesma separacao e nao a
escondeu.

**Rival 2 — o divisor previsto vence porque tem mais alvos.** Se falso: `/2` tem **13** alvos na
faixa (cobertura `6,82 %`) contra **20** de `/3` (`10,50 %`) e **19** de `/4` (`9,97 %`). O
divisor com **menos** alvos e o que vence em `k=2`, e vence `8/8`. A geometria trabalha contra a
tese, nao a favor.

**Rival 3 — artefato de implementacao: um bug compartilhado pelos dois arquivos do lab produz o
padrao.** Nao podia ser excluido pela entrega, porque os dois arquivos sao o mesmo pipeline
(achado 2). **Excluido por mim**, com implementacao independente (grade nao-potencia-de-2,
`PAD` diferente, `int32`, interpolacao parabolica) que reproduz os dois placares em `N = 10^9`
e mantem a ordenacao em cinco escalas.

**O que eu nao consegui construir:** um mecanismo que produza picos que **acompanhem `k`** sem
que a serie de Dirichlet seja `zeta(s)/zeta(ks)`. A dependencia em `k` e o que ha de forte
aqui, e ela nao cai por artefato de janela, resolucao, detrend, escala ou implementacao.

---

## O que não caiu

Muito, e o mais importante e que **a entrega e honesta com os proprios numeros.** Conferi as
saidas brutas contra as tabelas do texto: `outbox/tabelas/varredura-parametros.txt` reproduz
linha por linha as duas tabelas da secao 5, incluindo os casos que enfraquecem o resultado
(`janela=retangular` derrubando `k=2` a `5/8`, `X_MIN=1e5` derrubando os dois `k`). Nenhuma
celula do texto diverge da saida.

- **A reproducao (secao 4).** Os tres placares e a tabela de dez picos saem como publicados, e
  reproduzem tambem sob implementacao independente minha.
- **O ground truth (secao 3).** As tres densidades batem (`+2,21e-08`, `-5,81e-10`, `+3,08e-09`)
  e eu reproduzi as duas primeiras. Mais: a entrega **declara por conta propria** que esse
  ancoramento valida o crivo e nao o espectro, porque `Q_k(N)/N` e uma contagem no extremo e o
  espectro e do interior. Esse paragrafo e o tipo de auto-limitacao que costuma faltar.
- **Os quatro ataques a `OP-591`.** Os quatro procedem, refeitos por caminho proprio. Dois deles
  eu consegui **estender**: o `sha256` (repositorio inteiro, nao 7 serializacoes) e a
  ambiguidade do ramo 1 (geometria dos alvos, nao so o pico de `f = 7,0066`).
- **A derivacao de Perron (secao 8), e o ramo 3 com ela.** Reconferi os quatro passos. A serie
  `prod_p (1 - p^{-ks})/(1 - p^{-s}) = zeta(s)/zeta(ks)` e identidade; o residuo em `s = rho/k`
  vale `zeta(rho/k) x^{rho/k} / [(rho/k) · k · zeta'(rho)]`, e o fator `x^{rho/k}` da, em
  `u = log x`, frequencia `gamma/k` — correto; o polo em `s = 0` tem residuo `zeta(0)/zeta(0) =
  1` — correto. E a entrega faz uma separacao que `OP-591` nao faz e que e o melhor paragrafo
  dela: **a frequencia `gamma/k` sai da parte imaginaria do zero e vale com ou sem RH; o
  expoente `1/(2k)` sai da parte real e depende de RH.** Como o teste mede posicao e nao
  amplitude, o que foi medido e a metade **incondicional**. Ela tambem nomeia o furo real — o
  deslocamento de contorno exige controle de `1/zeta(ks)` que nao e conhecido, logo a soma sobre
  polos e heuristica e nao teorema — e recusa herdar a palavra *"derivacao"* de `OP-591`. Isso e
  rigor, nao hedge.
- **Os limites declarados (secao 12), que eu tentei derrubar e nao consegui.** `find` por
  `generate_plots*` no repositorio inteiro devolve zero arquivos: o produtor declarado de
  `C-090` de fato nao existe, e o unico vestigio do lab legado e um `README.md` congelado no
  bundle de `T-034`. A varredura por `cubefree|cube-free|livre de cubo|k-free|k-livre|
  zeta(ks)|zeta(3s)|gamma/3` em todo o acervo devolve so densidades `1/zeta(k)`, nunca o
  espectro: **a dependencia em `k` nao tem precedente interno**, e a afirmacao da entrega sobre
  isso esta certa.
- **O estado `inconclusivo` e o rigor `R2`.** `R2` esta certo pelo criterio do papel (uma
  configuracao, uma escala — e o proprio objeto ja tem claim confirmado). E `inconclusivo` era o
  estado correto **para o executor**, porque o unico jeito de ele fechar seria fixar a leitura
  do criterio, e fixar a leitura e ato deste papel, nao daquele. A recusa dele foi disciplina, e
  eu a honro fixando a leitura aqui em vez de devolver a entrega por causa dela.

---

## Oportunidades

Confirmei as **6 propostas** da outbox (`propor.js confirmar --aceitar 1,2,3,4,5,6`): as tres
perguntas do papel passam nas seis — todas nascem do resultado medido, todas sao desta pesquisa,
e a unica que precisava de criterio de morte (a tarefa) tem um escrito e falseavel.

| proposta | virou | nota |
|---|---|---|
| 1 — `metadata.js` nao le `# research-meta` | **`Z-049`** (roteada para zeladoria: alvo e ferramenta do fluxo, nao ciencia) | corpo preenchido |
| 2 — os `sha256` de `OP-591` nao reproduzem | **`OP-594`** | corpo preenchido, com a minha varredura dos 11.816 arquivos |
| 3 — a "Busca de duplicata" nega precedencia | **`OP-595`** | corpo preenchido, e **ampliado com o achado 1**: nomeia `C-090` *e* `paper_spectralsquarefree.tex` §5. Preferi ampliar a proposta do executor a abrir uma OP paralela sobre o mesmo defeito |
| 4 — o ramo 1 tem duas leituras | **`OP-596`** | corpo preenchido, com a geometria dos 5 alvos-armadilha; a leitura fica fixada aqui, mas o texto de `OP-591` continua ambiguo no disco e precisa de errata |
| 5 — `P(/2 = 0) = 0,64` | **`OP-597`** | corpo preenchido, com a minha medicao por tres caminhos |
| 6 — medir o expoente de amplitude `x^{1/(2k)}` | **`T-149`** | e a metade da previsao que ainda esta aberta, e a unica que depende de RH |

**Nao abri oportunidade sobre o achado 1** separadamente: ele e o mesmo defeito da proposta 3 —
a secao "Busca de duplicata" de `OP-591` — e esta escrito dentro de `OP-595`. Abrir duas OPs
sobre a mesma secao seria inflar a fila.

**Para quem for decidir o desfecho do lab, e nao sou eu:** o ramo 4 do criterio de morte tem
duas condicoes ligadas por *"e"*. A primeira (fonte publicada enunciando a dependencia em `k`)
continua **nao testada** — a etapa 1 nao usa rede e eu tambem nao usei. A segunda depende de um
ato futuro: **encerrar o lab como se fosse achado deste projeto**. Nada aqui autoriza esse ato,
e a entrega tampouco o pede.

## O que eu não medi

Para que nada acima seja lido como coberto: nao usei rede e portanto **nao conferi literatura
externa**; nao reproduzi `k=4` nem o nulo do pipeline inteiro (N4) — aceitei os dois pela saida
bruta do executor, que confere com o texto dele; nao reli o preprint
`paper_spectralsquarefree.tex` alem da secao 5 e do resumo, e a profundidade esta declarada ao
lado da citacao; e nao julguei conformidade, que e do `revisor-integrador`.
