---
id: PROP-unificacao-fine-structure-alpha
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-04
atualizado_em: 2026-09-04
---

# Propostas desta rodada de diretor — LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

Diretor: `sub-agente-2-g`, 2026-09-04. Ordem direta do dono, sem despertar.

## 0. O que eu conferi, e o que a conferencia mudou

O papel manda decidir contra o criterio pre-registrado do `lab.md`, e a ordem que recebi manda
conferir os fatos em vez de aceita-los. Conferi os cinco, e um deles derruba a premissa da
propria ordem.

**Conferido e procede (1) — os picos existem.** `OP-087` (2026-08-31) em `N = 10^7`;
`T-148` (`agente-2`) em `N = 10^9`; `RC-T-148` (`agente-1`) em cinco escalas de `10^8` a `10^9`
com implementacao independente. **Reproduzi por conta propria** hoje, em `N = 10^8`, com crivo,
grade, `PAD` e refino parabolico meus: **8 dos 8 maiores picos** entre `f = 4` e `f = 30` casam
com `gamma_n/2` dentro de `0,15` largura de lobulo, e os seis primeiros casam dentro de `0,023`
largura. Nao e artefato de uma implementacao: sao agora quatro.

**Conferido e procede (2) — `C-090` cobre o caso `k=2`.** Li `fontes-legadas/brain/REGISTRY.md`
linha 206: *"Ressonâncias de Riemann na FFT do resíduo de crivo squarefree normalizado
`x^{-1/4}`"*, `CONFIRMED`, com a nota do proprio legado *"freq. γ/2 preditas a priori pela
estrutura ζ(s)/ζ(2s) = fórmula de Weil, não teorema novo"*. Enunciado, normalizacao e mecanismo:
os tres. `research/evidencias/brain/C-090/evidencia.md` classifica `tipo_enunciado:
reproducao_resultado_conhecido`, `originalidade: conhecida`, `rigor: R3`.

**Conferido e procede (3) — o preprint interno.** Li
`artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_spectralsquarefree.tex`
§5 inteira. Tem a mesma derivacao (`zeta(2s) = 0` ⟹ `s = rho_n/2 = 1/4 + i gamma_n/2`), a mesma
normalizacao (`E(e^u)e^{-u/4}`), a mesma medicao por FFT com Hanning em `N = 10^7`, a tabela dos
cinco primeiros alvos, e a frase *"Esta relação com os zeros da zeta via aplicação da fórmula de
Perron é uma direção conhecida na literatura."* Tem tambem o **controle Bernoulli**, e ele e a
parte que interessa ao ponto 4 abaixo.

**Conferido, procede, e a origem do erro nao e a que se supunha (4) — o expoente.** O `lab.md`
normaliza por `E(e^u)·e^{-u/2}`; `C-090` e o preprint usam `x^{-1/4}`. **Medi, nao presumi.**
Regressao de `log(RMS de E)` contra `u = log x`, com detrend linear local em cada janela, em
`N = 10^8`:

| janelas | expoente medido | R² |
|---|---|---|
| 16 | **0,2455** | 0,9312 |
| 32 | **0,2463** | 0,9568 |
| 64 | **0,2486** | 0,9514 |

Previsao de `x^{1/4}`: `0,2500`. Previsao de `x^{1/2}`: `0,5000`. **O `lab.md` esta errado e
`C-090` esta certo**, por um fator de dois no expoente, e a distancia entre o medido e a
alternativa e de vinte e cinco centesimos — nao ha ambiguidade.

**E a procedencia do erro e nova.** Nao foi a transcricao: o README legado congelado em
`research/tarefas/T-034/bundle/arquivos/obsidian/labs/unificacao_fine_structure_alpha/README.md`
escreve `E(e^u)e^{-u/2}` **duas vezes** (linhas 36 e 76), e o `lab.md` o copiou fielmente —
`RC-T-034` estava certo ao dizer que o objeto foi extraido fielmente. **O legado e que era
internamente inconsistente**: o mesmo acervo escreve `x^{-1/4}` no `REGISTRY.md` (`C-090`), no
preprint §5, no `00_Hub_Pesquisa.md` e no `05_Roadmap_Completo_Pesquisa.md`. O lab herdou a
metade errada de uma fonte que se contradizia.

**E o que isso NAO faz, e e o ponto que impede a correcao de virar uma bomba retroativa:** a
**posicao** dos picos e invariante a escolha. Medi as duas normalizacoes no mesmo sinal, em
`N = 10^8`: `8/8` sob `x^{-1/4}` e `8/8` sob `x^{-1/2}`. O expoente errado atenua o sinal (ele
divide por `x^{1/4}` a mais), nao o desloca. **Nenhuma medicao anterior e invalidada pela
errata** — nem a do legado, nem a de `OP-087`, nem a de `T-148`. O que estava errado era a
formula escrita, nao o que ela mediu.

**Conferido e procede (5) — `k=3` e `k=4` nao tem precedente interno.** `rg` por
`cubefree|cube-free|livre de cubo|k-free|k-livre|zeta(3s)|zeta(ks)|gamma/3` devolve **zero**
linhas no preprint e **zero** no `REGISTRY.md`. Bate com a varredura mais ampla de `agente-1`
registrada em `OP-595`.

### O fato que derruba a premissa da minha propria ordem

A ordem diz que o lab esta *"`aberta` e sem tarefa viva desde 2026-08-31"*. **Era verdade quando
foi medido, e nao e mais.** `node research/ferramentas/labs.js sem-tarefa` lista sete labs hoje,
e **`LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA` nao esta entre eles**:

- **`T-149`** (`criada`, `lab: LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA`, criada hoje as 19:15 a
  partir da proposta 6 de `T-148`) e tarefa viva deste lab pela regra do proprio `semTarefaViva`
  — `criada` esta em `ESTADOS_VIVOS`. Ela mede exatamente o expoente de amplitude `x^{1/(2k)}`,
  a metade da previsao que depende de RH e que `OP-591` declara *"assumida, nao medida"*;
- **`T-148`** (`em_revisao`) e a entrega deste lab **por conteudo** e **nao conta**, porque
  nasceu **sem campo `lab:`** — `OP-591` tem `destino: lab` mas nao nomeia o lab, e nao havia o
  que copiar. Isso e a proposta 5 abaixo.

Registro isso porque o dono mandou conferir em vez de aceitar, e porque muda o **quando**, nao o
**que**: o desfecho continua sendo o que o criterio pre-registrado manda. Mas executa-lo hoje
orfanaria uma tarefa que o fluxo criou para este lab ha quatro horas.

## 1. A decisao — desfecho `resolvida`, contra a clausula positiva do criterio

O criterio pre-registrado do `lab.md` diz, verbatim: *"Encerra por `resolvida` se a assinatura
sobreviver a `N = 10^7`, a multiplos seeds e ao detrend logaritmico, com SNR reprodutivel e
posicao de pico estavel."* Clausula por clausula:

| clausula | estado | evidencia |
|---|---|---|
| `N = 10^7` | **cumprida, com duas ordens de grandeza de folga** | `OP-087` em `10^7`; `T-148` em `10^9`; `RC-T-148` em cinco escalas; a minha em `10^8` |
| multiplos seeds | **cumprida** | `OP-087`: 3 seeds com jitter 0,3, desvio ≤ 0,006; `T-148`: 20 variantes de parametro por `k` |
| detrend logaritmico | **cumprida** | detrend linear em `u = log x` nas quatro implementacoes |
| posicao de pico estavel | **cumprida** | `8/8` dentro de 0,15 largura em `N = 10^9` por duas implementacoes; `8/8` na minha em `N = 10^8`, erro ≤ 0,023 largura nos seis primeiros |
| **SNR reprodutivel** | **cumprida — e esta eu tive de medir eu mesmo** | abaixo |

**Sobre o SNR, que era a unica clausula que eu nao conseguia dar por satisfeita citando os
outros.** `OP-087` reporta SNR de ordem `10^5` e declara, com razao, que o numero **nao e
comparavel** ao `7,71` do legado, por falta do script original para calibrar. Isso deixava a
clausula sem lastro. Entao medi, com a definicao mais crua possivel — altura do pico dividida
pela **mediana** do espectro na faixa `(4, 30)`, sob `x^{-1/4}`:

| `N` | `M` | SNR em `gamma_1/2` | `gamma_2/2` | `gamma_5/2` |
|---|---|---|---|---|
| `2·10^7` | `2^17` | **7,3** | 5,0 | 3,4 |
| `10^8` | `2^18` | **8,9** | 6,1 | 4,1 |
| `10^8` | `3·2^16` (nao potencia de 2) | **8,9** | 6,1 | 4,1 |

O baseline do legado, transcrito no proprio `lab.md`, e **SNR 7,71 em `N = 2·10^6`**. Medi
**7,3** em `2·10^7` e **8,9** em `10^8`, invariante a troca da grade, e crescendo devagar com `N`
— **a mesma ordem, e reprodutivel**. O que `OP-087` mediu como `10^5` era artefato da definicao
de SNR dela (local, em banda estreita), nao do fenomeno. **A clausula esta cumprida**, e agora
com numero proprio em vez de com uma ressalva.

**Os dois ramos de `refutada` nao dispararam:**

- **Ramo (1), Bin Sensitivity / Jitter indicando artefato: testado, negativo.** Jitter em
  `OP-087` (3 seeds, desvio ≤ 0,006); sensibilidade de grade em `T-148` (20 variantes) e em
  `RC-T-148` (cinco escalas); e na minha, trocando `M` de `2^18` para `3·2^16` — a posicao e o
  SNR nao se movem na terceira casa. Os picos nao sao artefato de discretizacao;
- **Ramo (2), Goldston-Montgomery: NUNCA foi testado, por ninguem.** Digo isto porque nao pode
  ficar escondido atras de um desfecho. Nao invalida o encerramento: os dois ramos sao condicoes
  **suficientes** para `refutada`, nao **necessarias** para `resolvida`, e a clausula positiva
  tem condicao propria, cumprida. Somar um requisito depois de ver o resultado seria exatamente
  o que o pre-registro existe para impedir. Fica registrado no desfecho como o unico caminho
  conhecido para reabrir o lab. **Nao abri oportunidade sobre ele**: o ramo fala de dispersao em
  janelas do **crivo linear**, e nada no repositorio estabelece a ponte entre essa quantidade e o
  espectro do erro squarefree — abrir OP para um teste cuja relevancia ao objeto ninguem
  demonstrou infla a fila sem comprar informacao.

**Por que `resolvida` e nao os outros quatro desfechos, e nenhuma razao aqui e de gosto:**

- **`refutada`** exigiria um dos dois ramos. Nenhum disparou, e o (1) foi testado e voltou
  negativo;
- **`abandonada`** e o desfecho da exaustao — lab sem rota. O objeto foi **respondido**, nao
  abandonado;
- **`superada`** descreveria um resultado posterior que tornasse este obsoleto. `C-090` e de
  30/mai e e **anterior**: e precedencia, nao superacao. E e um claim **do proprio projeto** — o
  lab nao foi vencido por rival, ele remediu a propria entrada do REGISTRY em `N` mil vezes
  maior;
- **`absorvida`** exigiria um lab receptor, e neste projeto a palavra tem esse uso (`c6_paley_
  modular` absorvido no lab sato-tate). Nao ha lab receptor: `C-090` e claim, nao lab, e a
  dependencia em `k` nao tem casa nenhuma.

**O que `resolvida` NAO significa aqui, e o desfecho tem de dize-lo em voz alta:** nao significa
originalidade. O criterio pre-registrado nao menciona ineditismo em clausula nenhuma — ele mede
sobrevivencia contra artefato, e e so isso que foi decidido. O caso `k=2` e
`reproducao_resultado_conhecido`, com **dois** precedentes internos, e o texto do desfecho grava
isso para que o ramo 4 de `OP-591` (*"fonte publicada ... **e** o lab for encerrado como se fosse
achado deste projeto"*) nunca possa disparar.

**Contra a narrativa de quem escreveu `OP-591`, que e o dono:** `OP-591` propoe que o lab feche
como `resolvida`, e eu chego no mesmo desfecho — mas **nao pelo caminho dela**. `OP-591` ja foi
derrubada em seis pontos por quatro atores (`OP-594` a `OP-599`), e tres deles importam aqui:
os `sha256` que ela publica nao correspondem a arquivo nenhum do repositorio (`OP-594`); a
"Busca de duplicata" dela **nega** os dois precedentes que eu acabei de ler com meus olhos
(`OP-595`); e o controle que ela chama de *"a parte que decide"* — o `0` de `gamma/2` em `k=3` —
tem `P = 0,64` sob o nulo, ou seja, **e o desfecho mais provavel do acaso** (`OP-597`), alem de
disparar sozinho sob a leitura literal do proprio criterio (`OP-596`). **Nada disso entra na
minha justificativa.** O desfecho aqui se apoia na clausula positiva do `lab.md`, medida em
quatro implementacoes, e nao no placar de `k` de `OP-591`. A dependencia em `k` e um achado
lateral valioso; ela nao e o criterio deste lab e nao esta sendo usada como se fosse.

## 2. Por que nao proponho tarefa nova neste lab

A postura do papel e propor, e a extrapolacao e obrigatoria antes de declarar exaustao. Nao e
exaustao o caso — o objeto foi respondido —, e ha rota adjacente viva (a dependencia em `k`, o
expoente de amplitude). Mas duas medicoes dizem que tarefa nova aqui nao rodaria:

1. **o degrau de lab da escada fica abaixo da faixa `criada`, com 11 tarefas na frente** (medido
   pelo dono nesta sessao): qualquer tarefa que eu criasse nasceria abaixo de `T-149`, que ja e
   `prioridade: 3` e ja esta parada;
2. **as duas perguntas que sobraram ja tem dono na fila**: o expoente de amplitude e `T-149`; a
   precedencia externa vira a proposta 4 abaixo, que e leitura e nao computacao.

Criar uma terceira nao compra informacao por ciclo; empilha estoque. Registro a decisao de nao
propor, com o motivo, em vez de deixar a ausencia falar.

## 3. Textos verbatim para quem confirmar

O `labs.js atualizar` **substitui o corpo inteiro** das secoes `--objeto`, `--encerramento` e
`--dados` (`comCorpoDeSecao`), e so `--descartar` e append. Entao os textos abaixo ja vem
completos, com o que existe hoje preservado: passar so o trecho novo **apagaria** o resto.

### TEXTO A — corpo novo da secao `## Objeto`

```
Formulado pelo diretor (agente-1) em 2026-08-14, a partir de
`obsidian/labs/unificacao_fine_structure_alpha/README.md` (proposta `P-014`, R2), congelado no
bundle de `T-034`. O documento tem uma quantidade medida e uma analogia declarada; o objeto e
**a quantidade**:

A **assinatura espectral do erro do crivo squarefree**: os picos da FFT de `E(e^u)·e^{-u/4}`
caem nas frequencias `gamma_n/2` (metade dos zeros de Riemann) — a assinatura sobrevive a
`N = 10^7` com grid super-resoluto, multiplos seeds e detrend logaritmico, ou e artefato de
discretizacao e de drift `ln(x)` na amostragem logaritmica?

**Errata de 2026-09-04 (diretor `sub-agente-2-g`), e o valor antigo fica registrado.** Ate hoje
esta secao escrevia a normalizacao como `E(e^u)·e^{-u/2}`, isto e `x^{-1/2}`. **O expoente esta
errado por um fator de dois.** Medido: regressao de `log(RMS de E)` contra `u = log x` em
`N = 10^8`, com detrend linear local, da **0,2455** (16 janelas, R² 0,93), **0,2463** (32
janelas, R² 0,96) e **0,2486** (64 janelas, R² 0,95) — contra 0,2500 previsto por `x^{1/4}` e
0,5000 por `x^{1/2}`. A normalizacao correta e `x^{-1/4}`, que e a que `C-090`
(`fontes-legadas/brain/REGISTRY.md` linha 206) e o preprint interno
`artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_spectralsquarefree.tex`
§5 sempre usaram, e a que sai da parte real do polo em `s = rho/2 = 1/4 + i·gamma/2`.

**A origem do erro e a fonte legada, nao a transcricao.** O README congelado em
`research/tarefas/T-034/bundle/arquivos/obsidian/labs/unificacao_fine_structure_alpha/README.md`
escreve `E(e^u)e^{-u/2}` nas linhas 36 e 76; o `lab.md` o copiou fielmente, e `RC-T-034` estava
certo ao atestar a fidelidade. O legado e que se contradiz: o mesmo acervo escreve `x^{-1/4}` no
`REGISTRY.md`, no preprint §5, no `00_Hub_Pesquisa.md` e no `05_Roadmap_Completo_Pesquisa.md`.

**A errata nao invalida medicao nenhuma.** A POSICAO dos picos e invariante a escolha do
expoente — medido no mesmo sinal em `N = 10^8`: `8/8` dos oito maiores picos casam com
`gamma_n/2` sob `x^{-1/4}` **e** sob `x^{-1/2}`. O expoente errado atenua o sinal, nao o
desloca. O que estava errado era a formula escrita, nao o que ela mediu.

Medido no legado (ponto de partida, `N = 2·10^6`, `2^15` bins): pico em `gamma = 6,9786` contra
alvo `gamma_1/2 = 7,0673` (desvio 0,0887), SNR 7,71; sob Shuffle Control o SNR cai para 2,26
(-70,71%); sob Bin Sensitivity a posicao varia 0,0019%. **A frase sobre Shuffle Control fica
como registro historico do que o legado afirmou, e nao como evidencia**: ver "Tecnicas
descartadas".
```

### TEXTO B — linha nova em `## Técnicas descartadas` (append, via `--descartar`)

```
Shuffle Control (embaralhar `mu^2` ou a serie de erro antes da FFT) como controle de estrutura sob a normalizacao `x^{-1/4}`: **nao e controle valido, e o colapso que ele produz nao mede o que se supunha**. Embaralhar preserva a densidade mas torna `Q` um passeio aleatorio, cujo erro cresce como `sqrt(x)` e nao como `x^{1/4}`; dividir por `x^{1/4}` explode, e o "colapso" observado mede a troca de expoente, nao a destruicao de estrutura aritmetica. Medido e declarado pelo autor de `OP-591` contra a propria oportunidade (secao "O que NAO se sustenta"), e alcanca tanto o baseline do legado (SNR 7,71 -> 2,26) quanto o Shuffle Control de `OP-087`. O controle correto ja estava escrito no acervo antes de qualquer uma das duas: `paper_spectralsquarefree.tex` §5.1, item 2, usa **modelo Bernoulli** (crivo estocastico com `p = 6/pi^2`), que reproduz a densidade E o expoente `sqrt(x)` do nulo e mostra ruido vermelho `1/f^2` sem ressonancia em `gamma_n/2`. Quem for refazer controle neste objeto usa Bernoulli, nao embaralhamento.
```

### TEXTO C — corpo novo da secao `## Critério de encerramento`

```
Formulado pelo diretor (agente-1) em 2026-08-14, **transcrevendo o critério que o próprio legado
já pré-registrou** (§"Critério de Morte da Hipótese") e fixando o desfecho. Encerra por
`refutada` se:
(1) Bin Sensitivity ou Jitter Test indicarem que os picos em `gamma/2` são artefatos
estatísticos de discretização; OU
(2) a variação sistemática de janelas no crivo linear violar a convergência monotônica de
dispersão prevista por Goldston-Montgomery (`1 - ln H / ln X`).
Encerra por `resolvida` se a assinatura sobreviver a `N = 10^7`, a múltiplos seeds e ao detrend
logarítmico, com SNR reprodutível e posição de pico estável. Este lab **não** encerra por
argumento sobre `alpha`: a analogia não é falsificável e não conta como desfecho.

### Desfecho: `resolvida`, 2026-09-04, diretor `sub-agente-2-g`

**O criterio acima fica intacto e nao foi reescrito.** O que segue e o veredito contra ele.

**Disparou a clausula positiva**, verbatim: *"a assinatura sobreviver a N = 10^7, a multiplos
seeds e ao detrend logaritmico, com SNR reprodutivel e posicao de pico estavel"*. Cumprida nas
cinco partes: `N` chegou a `10^9` (duas ordens de grandeza de folga); multiplos seeds com jitter
(`OP-087`) e 20 variantes de parametro (`T-148`); detrend logaritmico em todas; posicao estavel
com 8 dos 8 maiores picos em `gamma_n/2` dentro de 0,15 largura de lobulo; e SNR reprodutivel —
7,3 em `N = 2·10^7` e 8,9 em `N = 10^8` (pico sobre mediana do espectro, invariante a troca de
grade), contra os 7,71 do baseline legado em `N = 2·10^6`.

**O que foi tentado, em ordem, e por quem:**

1. **`OP-087`** (2026-08-31, encerrada): o script legado `validar_acoplamento_alpha_beta.py` nao
   existe neste checkout, e o autor **reimplementou do zero** — crivo, `Q(x)`, sinal, detrend,
   Hann, FFT, refino sub-bin. Em `N = 10^7`: pico em 7,0725 contra alvo 7,0674; 3 seeds com
   jitter 0,3 dando desvio ≤ 0,006; janela deslocada dando 0,001. Nos 6 testes o pico do alvo e
   tambem o pico absoluto do espectro. O autor **recusou-se a decidir o desfecho do lab**, e a
   recusa estava certa: nao era papel dele;
2. **`OP-591`** (2026-09-04, do dono): estendeu para o crivo `k`-livre e atribuiu a causa a
   `zeta(s)/zeta(ks)` por Perron, com os picos em `gamma_n/k`. A oportunidade foi depois
   derrubada em seis pontos por quatro atores (`OP-594` a `OP-599`) — pino `sha256` que nao
   reproduz, negacao de precedencia que existe, criterio ambiguo que se autodispara, e metade do
   controle com `P = 0,64` sob o nulo. **Nada dela e usado como fundamento deste desfecho**;
3. **`T-148`** (`agente-2`, `estado_execucao: inconclusivo`, `rigor: R2`): reproduziu os tres
   placares em `N = 10^9` (`k=2 -> 8/0/0`, `k=3 -> 0/6/0`, `k=4 -> 0/1/3`), varreu 20 variantes
   de parametro por `k`, mediu o nulo do placar em quatro modelos e auditou a derivacao de
   Perron. Separou, e e a melhor pagina da entrega, o que depende de RH (o expoente `1/(2k)`,
   que vem da parte real do zero) do que nao depende (a frequencia `gamma/k`, que vem da parte
   imaginaria): **o que foi medido e a metade incondicional**;
4. **`RC-T-148`** e **`RC-T-148-r2`** (`agente-1`): refizeram tudo com implementacao propria em
   cinco escalas, acharam o precedente do preprint que a montagem havia excluido em bloco, e
   fixaram a leitura do ramo 1 do criterio de `OP-591` por argumento que nao usa nenhum numero
   da entrega;
5. **esta rodada de diretor** (`sub-agente-2-g`, 2026-09-04): quarta implementacao independente,
   `8/8` em `N = 10^8`; medicao do expoente de normalizacao (0,2455 / 0,2463 / 0,2486), que
   corrigiu o proprio Objeto deste lab; e medicao do SNR por definicao crua, que e o que fecha a
   ultima clausula do criterio.

**O desfecho, e o que ele nao autoriza.** A assinatura espectral e **real e nao e artefato de
discretizacao**. A causa e **classica**: os polos de `zeta(s)/zeta(2s)` em `s = rho/2 = 1/4 +
i·gamma/2` por Perron. **Isto nao e achado deste projeto, e o lab NAO encerra reivindicando
ineditismo.** Ha dois precedentes internos, ambos anteriores:

- **`C-090`** (`fontes-legadas/brain/REGISTRY.md` linha 206, 30/mai) — enunciado, normalizacao
  `x^{-1/4}` e mecanismo `zeta(s)/zeta(2s)`, ja classificado `reproducao_resultado_conhecido`,
  `originalidade: conhecida`, `rigor: R3` em `research/evidencias/brain/C-090/evidencia.md`;
- **`paper_spectralsquarefree.tex` §5**, no proprio acervo — a mesma derivacao, a mesma
  normalizacao, a mesma medicao por FFT em `N = 10^7`, e a frase *"Esta relação com os zeros da
  zeta via aplicação da fórmula de Perron é uma direção conhecida na literatura."*

O que este lab acrescenta aos dois e **escala e controle**, nao enunciado: `10^9` contra `10^7`,
quatro implementacoes independentes contra uma, e nulos medidos onde antes havia so SNR.

**O que fica em aberto, e onde:**

- **a dependencia em `k`** (picos em `gamma_n/k` para o crivo `k`-livre) nao tem precedente
  interno — `rg` por `cubefree|k-free|k-livre|zeta(ks)|zeta(3s)|gamma/3` devolve zero no
  `REGISTRY.md` e zero no preprint. **Mas ninguem nesta cadeia usou rede**, e portanto ninguem
  sabe se ha precedente **externo**. Nenhuma afirmacao de ineditismo pode ser feita sobre ela;
- **o expoente de amplitude `x^{1/(2k)}`** — a metade da previsao que depende de RH — e objeto
  de `T-149`;
- **o ramo (2) do criterio acima, Goldston-Montgomery, nunca foi testado por ninguem.** Este e o
  unico caminho conhecido para reabrir este lab: se a variacao sistematica de janelas no crivo
  linear violar a convergencia monotonica prevista, o criterio pre-registrado manda `refutada`, e
  o desfecho acima cai. Fica dito para que a reabertura seja possivel sem arqueologia.

Este lab nao encerrou, e nao podia encerrar, por argumento sobre `alpha`.
```

### TEXTO D — corpo novo da secao `## Dados a conferir`

```
Conferido em 2026-09-04 pelo diretor `sub-agente-2-g`, no encerramento. O inventario do lab
legado **nao existe neste checkout**: `find` por `generate_plots*` (produtor declarado de
`C-090`) devolve zero arquivos, confirmado por `agente-1` em `RC-T-148`, e o
`validar_acoplamento_alpha_beta.py` citado por `OP-087` tambem nao existe — o unico vestigio e o
`README.md` congelado no bundle de `T-034`. Os dois produtores vivos sao
`research/labs/unificacao-fine-structure-alpha/codigo/espectro-squarefree-gamma-meio.py`
(`sha256` `fc92f775afdff1af...`) e `espectro-k-livre-gamma-sobre-k.py` (`63e2758debf21e03...`),
e eles sao **um pipeline em dois arquivos**, nao duas implementacoes (`RC-T-148`, achado 2). Os
`sha256` que `OP-591` publica como pino nao correspondem a arquivo nenhum do repositorio
(`OP-594`). As reproducoes independentes que sustentam o desfecho sao tres, todas escritas do
zero: `OP-087`, `RC-T-148` e a desta rodada.
```

## 4. Ordem de execucao — e ela nao e opcional

O encerramento **nao deve ser executado hoje**, e as tres portas abaixo tem motivo, nao zelo:

1. **As atualizacoes de lab (propostas 1, 2 e 3) vao primeiro.** Fechar antes de corrigir o
   Objeto grava um veredito ancorado numa formula que esta errada por um fator de dois;
2. **`T-148` precisa sair de `em_revisao`.** Ela e a entrega que carrega a medicao em `N = 10^9`,
   e `RC-T-148-r2` esta `aberta` (severidade `menor`). Encerrar o lab enquanto o merito da
   entrega esta sendo julgado antecipa o julgamento de outro papel;
3. **`T-149` precisa concluir ou ser cancelada.** Ela e `criada`, tem `lab:` apontando para este
   lab, e nasceu hoje as 19:15. `labs.js encerrar` **nao confere tarefa viva** — ele so recusa
   lab ja encerrado — entao fecha em silencio por cima dela e deixa uma tarefa orfa apontando
   para um lab morto.

Sobre a porta 3, e para nao decidir por quem vai decidir: **medi hoje a metade `k=2` do criterio
de morte de `T-149`** — expoente 0,2455 / 0,2463 / 0,2486, dentro do intervalo `[0,20; 0,30]` que
ela exige, com R² de 0,93 a 0,96. Isso diz que `T-149` e barata e provavelmente confirma. **Nao
diz que ela pode ser dispensada**: eu medi uma implementacao, num `N`, e **nao medi `k=3`**, que
e a metade da ordenacao que o criterio dela tambem exige. O veredito de `T-149` e de quem a
executar.

---

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### lab: errata do Objeto — a normalizacao do erro squarefree e x^{-1/4}, nao x^{-1/2}
- acao: atualizar
- comando: node research/ferramentas/labs.js atualizar --lab unificacao-fine-structure-alpha --objeto "<TEXTO A da secao 3, integral>" --ator <SEU ATOR>
- porque: o Objeto do lab normaliza por E(e^u)e^{-u/2} e o expoente esta errado por um fator de dois. Medido nesta rodada por regressao de log(RMS de E) contra u = log x em N = 10^8, com detrend linear local: 0,2455 (16 janelas, R2 0,93), 0,2463 (32 janelas, R2 0,96), 0,2486 (64 janelas, R2 0,95), contra 0,2500 previsto por x^{1/4} e 0,5000 por x^{1/2}. C-090 e o preprint interno sempre usaram x^{-1/4}. A origem do erro e a fonte legada e nao a transcricao: o README congelado em T-034 escreve e^{-u/2} nas linhas 36 e 76 enquanto o mesmo acervo escreve x^{-1/4} no REGISTRY, no preprint e no roadmap. A errata nao invalida medicao alguma, porque a posicao dos picos e invariante ao expoente: 8/8 sob as duas normalizacoes em N = 10^8. Atencao ao confirmar: --objeto SUBSTITUI o corpo inteiro da secao, entao o TEXTO A ja vem completo.

### lab: tecnica descartada — Shuffle Control de mu^2 nao e controle valido sob x^{-1/4}
- acao: atualizar
- comando: node research/ferramentas/labs.js atualizar --lab unificacao-fine-structure-alpha --descartar "<TEXTO B da secao 3, integral>" --ator <SEU ATOR>
- porque: o baseline do proprio lab cita o colapso sob Shuffle Control (SNR 7,71 -> 2,26) como evidencia, e OP-087 repetiu a tecnica. Ela nao mede o que se supoe: embaralhar preserva a densidade mas torna Q um passeio aleatorio com erro ~sqrt(x), e dividir por x^{1/4} explode, de modo que o colapso mede a troca de expoente e nao a destruicao de estrutura aritmetica. O controle correto ja estava no acervo antes das duas tentativas: paper_spectralsquarefree.tex secao 5.1 item 2 usa modelo Bernoulli. Sem esta linha o proximo diretor repete a tentativa, que e exatamente o que a secao existe para impedir. Este campo e append-only e nao apaga a linha de R-11.

### lab: encerramento — desfecho resolvida, com o registro de que e reproducao de resultado conhecido
- acao: encerrar
- desfecho: resolvida
- comando: node research/ferramentas/labs.js encerrar --lab unificacao-fine-structure-alpha --desfecho resolvida --encerramento "<TEXTO C da secao 3, integral>" --dados "<TEXTO D da secao 3, integral>" --ator <SEU ATOR>
- porque: disparou a clausula positiva do criterio pre-registrado, verbatim "a assinatura sobreviver a N = 10^7, a multiplos seeds e ao detrend logaritmico, com SNR reprodutivel e posicao de pico estavel", nas cinco partes. N chegou a 10^9; seeds com jitter em OP-087 e 20 variantes em T-148; detrend logaritmico em todas; 8 dos 8 maiores picos em gamma_n/2 dentro de 0,15 largura por quatro implementacoes independentes; e SNR reprodutivel medido nesta rodada em 7,3 (N = 2e7) e 8,9 (N = 1e8) contra os 7,71 do baseline legado, invariante a troca de grade. Os dois ramos de refutada nao dispararam: o (1) foi testado e voltou negativo, e o (2), Goldston-Montgomery, nunca foi testado por ninguem e fica registrado no desfecho como o unico caminho conhecido de reabertura. O texto do desfecho grava que o caso k=2 e reproducao de resultado conhecido, com dois precedentes internos (C-090 e paper_spectralsquarefree.tex secao 5), e que a dependencia em k nao teve conferencia de literatura externa por ninguem, de modo que o ramo 4 de OP-591 nunca possa disparar. NAO EXECUTAR antes das tres portas da secao 4: as duas atualizacoes de lab acima, T-148 fora de em_revisao, e T-149 concluida ou cancelada, porque labs.js encerrar nao confere tarefa viva e deixaria T-149 orfa.

### oportunidade: ninguem conferiu literatura externa para os picos em gamma_n/k do crivo k-livre, e e a unica precedencia que sustentaria qualquer afirmacao de ineditismo
- tipo: pesquisa
- classe: nao-classificada
- porque: a dependencia em k nao tem precedente interno, e isso esta medido por duas varreduras independentes (agente-1 em OP-595, e a minha por rg sobre o REGISTRY e o preprint, zero linhas nos dois). Mas precedencia interna nao e precedencia. Nenhum ator desta cadeia usou rede: OP-591 declara "Nao busquei literatura externa"; RC-T-148 e RC-T-148-r2 declaram "nao usei rede, logo o ramo 4 continua nao testado"; e eu tambem nao usei. O ramo 4 do criterio de morte de OP-591 nomeia exatamente isto como o teste que falta. O ganho e barato e decisivo nos dois sentidos: se a dependencia em k ja estiver publicada, todo o objeto e reproducao conhecida e nada aqui pode ser promovido; se nao estiver, ha um candidato real, e a promocao continua sendo do revisor-integrador e nao de quem mede. O que se perde ao nao fazer e o projeto ficar com um resultado cuja unica afirmacao de novidade se apoia em nao ter procurado. Alvo minimo: Q_k(x) - x/zeta(k), zeros de zeta(ks), termos oscilatorios em x^{rho/k}, distribuicao do erro k-livre normalizado.

### oportunidade: T-148 nasceu sem campo lab: e o lab apareceu orfao enquanto a propria entrega dele estava em revisao de merito
- tipo: defeito
- classe: nao-classificada
- porque: T-148 e a entrega deste lab por conteudo, derivada de OP-591 que declara destino: lab, e o tarefa.md dela nao tem campo lab: nenhum (rg por ^lab: devolve zero; T-149, criada pelo mesmo caminho de proposta confirmada, tem o campo). Consequencia medida: labs.js semTarefaViva conta so tarefas com campo lab:, entao LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA foi reportado como "sem tarefa viva, precisa de diretor" durante todo o periodo em que T-148 esteve viva, e foi esse relatorio que motivou a ordem de diretor desta rodada. A causa provavel esta em planejar.js, que cria a tarefa a partir da oportunidade: OP-591 tem destino: lab mas nao nomeia o lab, e nao ha de onde copiar o id. O efeito e um lab poder ser encerrado por um diretor enquanto a entrega que o sustenta esta em julgamento, sem que nenhuma ferramenta veja o conflito. O que se perde ao nao fazer: o proximo diretor recebe a mesma ordem sobre um lab que nao esta parado, e labs.js encerrar nao confere tarefa viva para segurar a queda.
