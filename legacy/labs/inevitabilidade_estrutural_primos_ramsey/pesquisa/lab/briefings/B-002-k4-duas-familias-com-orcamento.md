# B-002. k=4 nas duas familias (TCG e Paley) — reemissao com orcamento de custo

Emitido em: 2026-07-27
Executor: Sonnet
Entregavel: nota N-001 em `pesquisa/lab/notas/`

> **Supersede o B-001** (`B-001-k4-duas-familias.md`), cuja tarefa T-001 foi
> reivindicada em 2026-07-26T20:24 e marcada `falhou (timeout)` em
> 2026-07-27T18:58, **sem nenhum artefato entregue** — nem nota, nem parcial em
> `scratch/`. A pergunta cientifica e identica; o que muda e o **orcamento de
> custo, o algoritmo obrigatorio e a exigencia de checkpoint**. Ver secao
> "Diagnostico do timeout".
>
> **Artigo 6.3 — leitura conservadora:** o timeout consumiu **1 das 2
> tentativas** desta linha. Uma segunda falha arquiva a linha k=4 com nota. Por
> isso este briefing prefere **cobertura parcial entregue** a cobertura completa
> arriscada.

## Consulta ao portao do brain (obrigatoria — AGENTS.md §1, protocolo.md, LT-008)

Consultados nesta ordem, neste ciclo (2026-07-27):

1. `obsidian/brain/.research/STATE.md` (snapshot 17/mai) — nada sobre deficit de
   cliques condicionado a null grau-preservado;
2. `obsidian/brain/.research/RETRACTIONS.md` (**R-01..R-13**) — **nenhuma**
   toca coprimalidade, double-edge swap (Maslov-Sneppen), beta-model ou razao
   contra null. A mais proxima, **R-13**, e erro *semantico* em formula fechada
   (`c₅(Γ)/c₇`); nao se aplica a `δ_k`, que e razao empirica combinatoria, sem
   ingrediente aritmetico alegado (item 7 do LOG do lab);
3. `obsidian/brain/REGISTRY.md` — grep pelos **termos tecnicos exatos**, nao so
   pelo tema (LT-008): `coprimal`, `clique`, `Paley`, `Maslov`, `Sneppen`,
   `grau-preserv`, `beta-model`, `configuration model`, `deficit`, `graphon`,
   `swap`, `0.929`, `heterogene`, `Erdős 1962`, `Tóth`.

**Achados, com ID:**

- **`C-074` (✅ CONFIRMADO, 23/mai)** — *"Formula fechada `c₄(P_p)` via Somas de
  Jacobi: polinomial em `(p, u)` onde `p = a² + b²`"*, evidencia
  `c5_frobenius_verify.js`, **147 primos**; derivacao em
  `labs_archive/ramsey_paley_clique/src/c4_corrected.js`
  (`c₄ = p·full_sum/1536`, `full_sum = (p−1)(p−2)(p−3) − 15(p−1)(p−3) + 30(p−1) + S₄`).
  **Consequencia direta e obrigatoria para este briefing:** a **contagem
  `N_4(P_q)` do lado Paley e quantidade ja CONFIRMADA no projeto.** Ela NAO e
  achado deste lab e nao pode ser apresentada como tal — entra como **ground
  truth independente** (§30 / Artigo 4.3) e, se reportada, como *"validacao
  numerica do claim C-074"* (Artigo 5.3). Isto e exatamente o buraco que o
  B-001 nao viu: aquele portao concluiu "F-09 trabalha formula fechada, pergunta
  diferente" e **descartou** a F-09, em vez de notar que ela entrega um oraculo
  de graca.
- `C-075`, `C-078`, `C-079`, `C-080`, `C-083` (F-09, todos ✅) — algebra de
  cliques em Paley (formulas fechadas, atualizacao incremental, repulsao). Sao
  o **contador**, nao a **razao**; nao respondem `δ_4`.
- `C-100`, `C-101` (✅, 16/jul) — limite espectral e estruturacao espectral **do
  grafo de coprimalidade** (`λ₁(A_N)/N → 0.67846226`, energia `6/π²`). Mesmo
  grafo deste lab, **observavel diferente** (espectro, nao contagem de cliques
  condicionada a null). Nenhum trabalho a re-fazer; serve de aviso: qualquer
  frase futura sobre "o grafo de coprimalidade e pouco estudado neste projeto"
  esta errada.
- **`δ_k = N_k/⟨N_k(null grau-preservado)⟩` nao aparece** no REGISTRY sob
  nenhum dos termos acima. Registrado — **ausencia nao prova originalidade**
  (§17).

Nenhum claim **RETRATADO** e reutilizado. O unico claim **CONFIRMADO** tocado
(`C-074`) entra declaradamente como oraculo, nao como pergunta.

## Diagnostico do timeout de T-001 (leia antes de escrever codigo)

Nao ha nota nem scratch para inspecionar, entao a causa e inferida do custo dos
scripts que o B-001 mandava reaproveitar — e ela e suficiente para explicar
horas de execucao:

`codigo/exp09_paley_discriminante.js` conta triangulos com `countTriangles`
(linhas 57–61): tripla aninhada sobre `adj[i]` do tipo `Uint8Array`, `O(q³)`.
Em `q=389` isso ja e ~9,8·10⁶ operacoes por realizacao — aceitavel. **Trocar
"K3 por K4" nessa estrutura vira `O(q⁴)`**: ~9,5·10⁸ quadruplas por realizacao,
vezes 21 realizacoes (1 real + 20 nulls) por escala, vezes 7 escalas. Ordem de
10¹¹ operacoes. Nao termina em janela util, e como nada era gravado ate o fim,
o timeout produziu **zero informacao**.

## Pergunta aberta (identica ao B-001)

Em k=3, sob o MESMO protocolo (swap grau-preservado, 20 seeds):
`δ_∞(3)`(TCG) ≈ 0,929 (Exp07) e `δ_∞(3)`(Paley) → 1,0000 (Exp09), contraste de
436×. Isso se estende a k=4?

- `N_4(TCG_n)/⟨N_4(null grau-preservado)⟩` converge para algo < 1, como k=3?
- `N_4(Paley_q)/⟨N_4(null grau-preservado)⟩` converge para 1, como k=3?
- O contraste TCG-vs-Paley de k=3 (436×) cresce, encolhe ou se mantem em k=4?

Sem hipotese de valor fixada — item 1 do ranking em `../../LOG_PESQUISA.md`,
continuacao de H5d/H5g.

## Algoritmo obrigatorio (esta secao nao e sugestao)

1. **PROIBIDO** contar K4 por laco quadruplo sobre adjacencia `Uint8Array`
   (o `countTriangles` de `exp09` estendido ingenuamente). Foi o que matou T-001.
2. **Use bitset ancorado em triangulo.** A infraestrutura **ja existe neste
   lab**: `codigo/exp07_beta_model_core.js` tem `popcount32` (linhas ~52–58),
   `rows` como `Uint32Array` de `W` palavras (linhas ~64–75), `hasEdge`
   (linha 76) e `countTrianglesBitset` (linhas 77–98). Adapte por leitura:
   para cada triangulo `i<j<k` ja encontrado, faca mais um `AND` de linhas e um
   `popcount` da mascara `> k`. Custo ≈ `#triangulos × W` palavras — em `q=389`,
   `#triangulos = q(q−1)(q−5)/48 ≈ 1,2·10⁶` e `W = 13`: ~1,6·10⁷ operacoes de
   palavra por realizacao, **~60× mais barato** que a versao ingenua.
3. O null continua sendo o **double-edge swap grau-preservado** de
   `exp09.swapNullTriangles` (linhas 62–81), alvo `SWAP_FACTOR·m = 20·m`
   aceitos, mesmos `SEEDS` (20, `1009 + 7919·i`). **So a contagem muda**;
   o gerador do null nao.
4. **Estimativa de custo impressa ANTES de cada escala.** Antes de rodar
   `(familia, escala)`, imprima `#vertices`, `m`, `W`, `#triangulos` estimado e
   o produto. Se a estimativa passar de **~10⁹ operacoes de palavra por escala**
   ou a escala anterior tiver levado mais de **10 min**, **pule a escala e
   registre** — nao improvise aproximacao nao pre-registrada.

## Checkpoint incremental — requisito de entrega, nao de estilo

Grave o resultado de **cada** `(familia, escala)` em
`pesquisa/lab/scratch/B002-parcial.json` **assim que a escala terminar**,
antes de comecar a proxima. Um timeout com 5 escalas gravadas e um resultado;
um timeout com 12 escalas na memoria e nada. Foi literalmente o que aconteceu.

**Se o teto de tempo estourar, PARE e escreva a nota a partir do arquivo de
checkpoint**, declarando exatamente ate onde foi. Nota parcial honesta e
entrega valida deste briefing. Nota ausente nao e.

## Faixas de dados autorizadas (ordem de execucao obrigatoria: barato → caro)

| ordem | familia | escalas | obrigatoriedade |
|---|---|---|---|
| 1 | ground truth (abaixo) | — | **obrigatorio, antes de tudo** |
| 2 | `TCG_n` | `n ∈ {30,35,40,45,50,55,60}` (`NS_EMPIRICAL` de exp07) | obrigatorio |
| 3 | `Paley P_q` | `q ∈ {29,53,101,149,197}` | obrigatorio |
| 4 | `Paley P_q` | `q ∈ {293,389}` | **opcional** — so se sobrar orcamento de tempo apos o item 3, e so uma de cada vez, com checkpoint entre elas |

- Extensao ao "regime analitico" (`NS_ANALYTIC` de exp07, n ate 1600) **fica
  fora deste briefing**: `E[K4]` sob o beta-model e soma sobre quadruplas, nao
  `tr(P³)/6`, e nao ha orcamento para isso aqui. Se quiser registrar a
  dificuldade na nota, registre — nao a resolva.
- **PROIBIDO** perseguir forma fechada de `δ_∞(4)` via configuration model
  (Newman esparso / Chung–Lu denso) — 2 becos sem saida documentados para k=3
  (item 2 do "O que NAO fazer").
- Tudo que for tocado fica **CONTAMINADO** para confirmacao futura.

## Ground truth obrigatorio (§30 / Artigo 4.3) — antes de qualquer numero novo

1. **Contador de K4 correto:** conferir em grafo completo `K_10`
   (`C(10,4) = 210`) e em `K_12` (`C(12,4) = 495`).
2. **Oraculo independente do lado Paley:** conferir `N_4(P_q)` contra a formula
   fechada **`C-074`** para pelo menos `q ∈ {13, 17, 29}` — derivacao e codigo
   em `labs_archive/ramsey_paley_clique/src/c4_corrected.js`
   (`c₄ = p·full_sum/1536`). Se a formula divergir da contagem direta,
   **a contagem direta manda** e a divergencia vai para a nota como achado
   (seria evidencia contra um claim ✅ do REGISTRY — nao a esconda, mas tambem
   nao a "corrija").
3. **Protocolo reproduz k=3:** rodar o pipeline com k=3 em `q ∈ {29,53}` e
   `n ∈ {50,55}` e conferir contra os valores ja publicados do lab —
   `delta` de `validacoes/exp09_paley_discriminante_resultado.json` e
   `delta_emp` de `validacoes/exp07_beta_model_core_resultado.json`. Se k=3 nao
   reproduzir, **pare**: o problema esta no seu pipeline, nao no k=4.

## Metricas: nomes exatos a emitir (Passo 5.2 / LT-006)

Nomes **ja emitidos** hoje, para reuso e comparacao (conferidos no fonte, nao
na memoria):

- `exp09` (linhas 124–130): `q`, `m`, `d`, `T`, `formulaOK`, `nullMean`,
  `nullStd`, `minAccepted`, `targetAccepted`, `delta`, `absDev`, `ETbeta`,
  `ratio_beta_null`, `runtimeSeconds`;
- `exp07` (linhas 294–302): `delta_emp`, `delta_beta`, `delta_core_emp`,
  `delta_core_beta`, `ratio_total`, `ratio_core`, `ETcoreBeta`, `ETtotalBeta`.

**Nenhum script do lab emite metrica de k=4 hoje.** O script descartavel deve
emitir, com estes nomes exatos (uma proposta futura vai pre-registrar contra
eles):

`N4`, `null4Mean`, `null4Std`, `delta4`, `absDev4`, `minAccepted4`,
`targetAccepted4`, `formulaOK_c4` (so Paley, contra `C-074`), `runtimeSeconds`,
e, por escala, `seeds` e `wordOpsEstimadas`.

## Orcamento da exploracao

- **Teto de tempo total: 90 minutos de parede.** Estourou, para e escreve a nota
  do checkpoint.
- Scripts descartaveis **SOMENTE** em `pesquisa/lab/scratch/`
  (ex.: `B002-k4-tcg-paley.js`). **NAO** escrever em `codigo/` — promover a
  script permanente e papel do executor de confirmacao.
- **NAO** promover nada em `hipoteses.md` / `avancos.md`; **NAO** escrever em
  `diario.md` nem em `LOG_PESQUISA.md` (sao do diretor).
- ≥ 20 seeds por escala, reportando `media ± desvio` (§28 / orcamento global).

## Formato da nota esperada

- Tabela `δ_4(TCG_n)` e `δ_4(Paley_q)` por escala, **lado a lado com os `δ_3`
  correspondentes** (exp07/exp09), para comparacao direta.
- Contraste TCG vs Paley em k=4 (fator de razao) comparado ao **436×** de k=3.
- **Estrutura vs ruido, explicito:** desvio-padrao das 20 seeds vs a diferenca
  observada entre as familias. Se a diferenca nao superar o proprio desvio, diga
  isso — e o resultado.
- Ground truth: os tres itens acima, com PASSOU/FALHOU cada um.
- Faixas efetivamente tocadas e escalas puladas, **com o motivo e o custo
  estimado** que motivou pular.
- Recomendacao explicita: **descartar / explorar mais / propor** — e, se propor,
  qual pergunta a `IPR-P-001` pre-registraria, lembrando que o lado Paley da
  contagem ja e `C-074` e portanto a novidade so pode estar na **razao**, nunca
  na contagem.

## Cautelas obrigatorias (`../../LOG_PESQUISA.md`, "O que NAO fazer" + licoes globais)

1. Nao tratar excesso/deficit vs `G(n,p)` como evidencia — condicionar SEMPRE ao
   null grau-preservado (item 1 do LOG; **LT-004**; custo real: H5b refutada com
   **reversao de sinal**).
2. Nao perseguir forma fechada de `δ_∞(4)` via configuration model — falhou 2×
   em k=3, nas duas direcoes (item 2 do LOG).
3. Nao tratar vertices universais (grau `n−1`) probabilisticamente, e **nao
   assumir que a decomposicao exata de k=3** (`C(u,3) + C(u,2)·n_c + u·m_c +
   T_core`) **vale em k=4 sem rederivar** — os termos cruzados universais×core
   mudam de forma (item 4 do LOG). Se nao quiser rederivar, conte K4 direto no
   grafo inteiro e diga que nao decompos.
4. Gate de tautologia (§44) **nao se aplica** a `δ_∞(k)`: e razao empirica
   combinatoria, nao formula fechada alegando conteudo aritmetico (item 7 do
   LOG). **Mas se aplica** a qualquer formula fechada que voce venha a escrever
   para `N_4` — inclusive a de `C-074`, que ja passou pelo processo dela.
5. **LT-007 (ajuste saturado):** nao ajustar curva em `δ_4(n)` ou `δ_4(q)` com 5
   a 7 pontos e chamar de lei. Com 7 escalas, qualquer ajuste de 3+ parametros
   nao informa nada. Reporte os valores; deixe a curva para uma proposta com
   holdout.
6. **LT-001/LT-002:** este desenho ja nasce com poder discriminante por
   construcao — o null absorve a sequencia de graus, que e a estrutura obvia.
   Nao troque o null por um mais fraco "para ficar mais rapido"; se precisar
   economizar, corte **escalas**, nunca o null.
