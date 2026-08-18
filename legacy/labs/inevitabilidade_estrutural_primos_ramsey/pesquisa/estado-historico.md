# Estado — HISTORICO do loop (IPR)

> Movido de `estado.md` em 2026-08-02 (ciclo 10) para cumprir o teto de 150 linhas do
> `_governanca/protocolo.md` ("Tetos de tamanho"). **Texto integral, verbatim, sem uma
> palavra reescrita** (§43: registro datado se clarifica com nota, nao se reescreve).
> Contem: historico de tarefas encerradas T-001..T-008, os achados nao previstos ja
> enderecados, e a secao "Primeiro passo sugerido ao proximo diretor" da epoca da `N-005`
> (superada pela do `estado.md` atual).

---

## Historico de tarefas encerradas (continuacao — T-008, PROCESSADA em 2026-08-01)

**T-008** — exploracao, referencia B-008, encerrada `concluida`, entregue
`pesquisa/lab/notas/N-007-teto-de-literatura-do-denominador-arestas-proibidas.md`.
**Nota ACEITA integralmente e recomendacao ACATADA.** Custo zero de computacao, nenhuma
faixa de dados tocada, faixa limpa intacta.

- **Item 0 fechou "NAO COBRE"**, e por um motivo mais forte que o previsto: os proprios
  autores declaram a exclusao por escrito (§2.1, *"Their results cover dense degree sequences
  which our theorems do not cover"*), e o `TCG_n` e denso (0,6220-0,6368, `N-006` §5.1).
- **Correcao factual a premissa do meu proprio briefing, registrada e aceita:** o
  arXiv:2510.24276 **nao e extensao** do arXiv:1801.09813 — o artigo de 2021 nem consta da
  lista de referencias dele; ele estende a linhagem esparsa (Gao-Ohapkin 2023, McKay
  1981/2010). A pergunta "essa extensao relaxa a (1.2)?" estava mal-posta no briefing, e a
  nota corrigiu em vez de responder ao pe da letra. **Isso e o comportamento certo** e fica
  registrado como tal.
- **`OP-037` intacta:** o vao do denominador continua exatamente onde estava, agora com dois
  artigos que o excluem por mecanismos diferentes.
- **Decisao:** passo 1 do plano do dono ("DECISAO DE ESCOPO", 30/jul) esta **cumprido**.
  Vai para o passo 2, **pre-parecer** — `T-009` acima. Nenhuma computacao nova autorizada.

### Achado nao previsto da `N-007` — enderecado por escrito (obrigatorio)

**(A) Terceiro candidato de literatura para o denominador: arXiv:2508.18731** (Isaev-McKay,
*"Asymptotic enumeration of graph factors by cumulant expansion"*, 26/ago/2025), achado na
lista de referencias do artigo lido. O abstract reivindica *"dense graph … the variation in
degrees can be very large"* — a conjuncao exata que os outros dois excluem.
**ACATADO, e a decisao e nao gastar um ciclo com ele agora.** Motivo: o plano do dono fixa
a ordem (1) bibliografia → (2) pre-parecer → (3) conserto ou arquivamento, e o passo 1 esta
cumprido; abrir uma quarta rodada bibliografica aqui seria **repetir o passo 1**, que e
exatamente a esteira de confundidores que o teto de 3 ciclos existe para cortar. Em vez
disso, o achado entra **dentro** da `T-009` como a quarta pergunta obrigatoria ao revisor:
*"o esboco e devolvivel so por declarar um teto que depende de uma referencia que ele mesmo
nomeia e nao leu?"*. Assim o custo e zero e a resposta vem com o parecer, nao antes dele.
Registrado tambem no `ROADMAP.md`, `OP-037`, coluna Notas — sem apagar o anterior.
**Se o parecer disser que e fatal**, o passo 3 do plano do dono e ler o enunciado do
teorema de arXiv:2508.18731, e essa leitura fecha a linha ou a libera.

**(B) Discrepancia numerica entre duas notas ACEITAS, no mesmo objeto e nas mesmas escalas.**
`grauMin(TCG_n)` em n = 30/40/50/60: **`N-005` §3.1 da 8/10/14/16**; **`N-006` §5.1 da
7/9/11/13**. Diferentes em **4/4**, com todas as outras colunas do mesmo portao coincidindo
em todas as casas. **ACATADO como defeito aberto, e vira TRAVA da proposta, nao do parecer.**
A `N-007` contornou usando o valor que mais favorece a cobertura, de modo que a conclusao
dela **nao depende** de qual esta certo — logo o parecer tambem nao depende, e a `T-009`
segue. Mas **`IPR-P-002` nao pode citar `grauMin` enquanto isto nao for reconciliado**: um
criterio pre-registrado apoiado num numero que duas notas do proprio lab dao diferente e
inexequivel (mesma familia de defeito da `LT-006`/`LT-014` — o numero tem de nomear a fonte
regeneravel, §43). A reconciliacao e barata (uma recontagem em 4 escalas) mas **e
computacao**, e o plano do dono nao tem ciclo sobrando para ela; portanto: **ou a proposta
nao usa `grauMin`, ou a reconciliacao entra como item 0 da confirmacao**. Registrado aqui
para que o proximo diretor nao descubra tarde.

### T-008 — texto integral do despacho, preservado (§43: nao se reescreve)

**T-008** — tipo: exploracao, referencia B-008
(`pesquisa/lab/briefings/B-008-teto-de-literatura-do-denominador-e-braco-longo-condicional.md`)
- instrucoes: **CORRIGIDO ao despachar, apos a "DECISAO DE ESCOPO" do dono aparecer no topo
  deste arquivo (mesmo ciclo) com um plano fechado de 3 ciclos para a linha `δ_k`.** Executar
  o item 0 (OBRIGATORIO, custo ZERO de computacao — o paper-base Greenhill-Isaev-McKay
  arXiv:1801.09813 JA FOI CONFERIDO pelo lab em 28-29/jul e ja fechou negativo por medida
  (`OP-037`, `‖Δ‖_∞/n` do `TCG_n` = 0,351-0,372 nao decrescente contra o teto 0,183-0,129
  exigido pela condicao 1.2) — NAO reler; ler **so** a extensao mais recente arXiv:2510.24276
  e responder por extenso se ela relaxa a condicao o suficiente para cobrir o regime do
  `TCG_n`, ρ ≈ 0,62, `cvGraus` ≈ 0,39, k=3,4,5). Se concluir "cobre", recomendar arquivamento
  da linha na nota (fecha a linha inteira, sem gastar os 2 ciclos restantes do plano). Se
  concluir "nao cobre", **NAO rodar computacao nova** (o item 1 do rascunho original do
  briefing, braco longo do `F`, foi RETIRADO — fora do plano de 3 passos do dono, que vai
  direto para pre-parecer): escrever, dentro da propria nota, um esboco de 1 pagina para
  `IPR-P-002` (tese, quantidade medida, faixa limpa disponivel, nulo previsto, reusando
  numeros ja existentes de N-005/N-006) e recomendar que o proximo passo seja **pre-parecer**
  (`tipo: pre-parecer`, protocolo.md 3b), nao mais exploracao. Gravar a nota em
  `pesquisa/lab/notas/N-007-*.md`. **Nao rodar veredito, nao promover nada, nao escrever
  proposta.**
- status: concluida
- resultado: pesquisa/lab/notas/N-007-teto-de-literatura-do-denominador-arestas-proibidas.md

## Historico de tarefas encerradas (continuacao — T-007)

**T-007** — exploracao, referencia B-007, encerrada `concluida`. Processada pelo diretor em
2026-07-30 (ciclo 8): nota **N-006 aceita integralmente**. Quatro resultados: (i) a cadeia do
`F` explora de verdade no eixo de deslocamento (`fracIncidenciasMudadas` 0,904-0,964 da do `R`,
4/4 escalas) mas dispara o alerta de drift monotonico pre-declarado em 4/6 celulas (`|drift| >
2` erros-padrao, sinal que AFASTA o ensemble do `TCG_n`) — a leitura BINARIA da `N-005`
sobrevive (`tcgDentroDaFaixa_k` inalterado em 6/6 ao ir de `20·` para `100·`) mas o numero de
`δ_k` NAO esta convergido; (ii) o ensemble `M` (casa `nUniversais` exato + quase toda a
densidade, SEM viabilidade de produto) fica FORA da faixa em 10/12 celulas
(`zTriagem_k` = +1,567 a +2,861) contra `F` dentro em 12/12, com ordenacao estrita `z(R) >
z(M) > z(F)` em 12/12 celulas (satisfaz LT-015 pela 1a vez); (iii) a atribuicao fica PARCIAL:
o `M` desconfunde `nUniversais` e densidade mas NAO o `cvGraus` (fica a meio caminho entre `R`
e `F`); (iv) achado de literatura que baixa o teto de novo: o NUMERADOR de `δ_k`
(`N_k(TCG_n)`) ja e formula fechada publicada (L. Toth, 2002, produto de Euler `A_k`), citada
no proprio codigo do lab desde antes deste ciclo — o resto do residuo so pode viver no
DENOMINADOR. **A propria nota tratou o denominador como literatura nao conferida, mas o
diretor achou, ao consultar `OP-037` do ROADMAP, que o paper-base (Greenhill-Isaev-McKay,
arXiv:1801.09813) ja tinha sido conferido pelo lab em 28-29/jul e ja fechou negativo por
medida** — correcao aplicada antes de despachar B-008 (ver ciclo 8 acima). Recomendacao da
nota: **explorar mais** (NAO propor — a condicao que destravaria `IPR-P-002`, `R` fora E `F`
fora, nao ocorreu; a atribuicao esta parcial no eixo `cvGraus`; o teto de recompensa caiu de
novo). **Consequencias aplicadas neste ciclo:** (a) `L-005` (o levantamento bibliografico do
item 3 do B-007, sobre irredutibilidade da cadeia sob restricao de padrao de linha —
resposta: "pode quebrar, sem garantia publicada para este caso") **transcrita** para
`pesquisa/direcoes.md`; (b) `B-008` despachado executando uma versao corrigida da Pergunta 0
da `N-006` (verificar **so** a extensao arXiv:2510.24276, ja que o paper-base esta fechado,
custo zero) antes de qualquer computacao nova, com a Pergunta 1 (braco longo do `F`) como
item condicional; (c) **debito do Artigo 6.4 corrigido**: `N-003` estava aberta ha 3
notas posteriores (aviso do preflight de 30/jul) sem que nenhum ciclo anterior tivesse
preenchido seu `## Desfecho` apesar de seu conteudo ja estar redirecionado desde o ciclo 5 —
arquivada nesta rodada, com motivo completo no proprio arquivo da nota. `N-004` e `N-005`
continuam abertas (2 e 1 notas posteriores — ainda dentro da validade de 3, nao acionam o
gatilho mecanico ainda). Instrucoes originais: nao arquivadas aqui de proposito — integras em
`pesquisa/lab/briefings/B-007-desconfundir-o-ensemble-F.md`, cumprido na integra (170,9 s de
parede, 3,2% do teto, zero celulas puladas, GT1-GT5 todos PASSOU).

## Historico de tarefas encerradas (T-006 e anteriores)

- id: T-007 — resumo completo no bloco "Historico de tarefas encerradas (continuacao — T-007)"
  acima. Instrucoes originais nao duplicadas aqui de proposito (evita a bloatagem que o
  `estado.md` ja tem — ver tetos de tamanho do protocolo): integras em
  `pesquisa/lab/briefings/B-007-desconfundir-o-ensemble-F.md`, cumprido na integra.

## Historico de tarefas encerradas

> Fora da secao viva de proposito: o executor le a PRIMEIRA tarefa da secao
> acima, e historico misturado com tarefa viva ja quase fez um diretor
> reprocessar veredito emitido (`verificar-loop.js` acusa como erro).

**T-006** — exploracao, referencia B-006, encerrada `concluida`. Processada pelo diretor
em 2026-07-29 (ciclo 7): nota **N-005 aceita integralmente**, recomendacao "explorar mais"
**acatada** com o conteudo **redirecionado** (item 11 do "O que NAO fazer": nota de
exploracao nao e decisao de direcao). O que a tarefa entregou: 4/4 itens na ordem
normativa, ground truth **GT1-GT5 todos PASSOU** (GT2 bit-exato em 12/12 razoes contra
`B004-parcial.json`; GT3 `incidenciaReproduzTCG = true` em 4/4 escalas, `m = 1101` em
n=60), **396,4 s** de parede contra teto de 90 min (7,3 %), **zero escalas puladas, zero
faixa limpa gasta**. Resultados: ensemble `R` (margens de incidencia preservadas)
`tcgDentroDaFaixa_k = false` em **12/12** celulas, `zTriagem_k` = **+2,159 a +4,295**,
sinal positivo em 12/12 ⟹ **residuo detectado**; ensemble `F` (`R` + `∏ primos <= n`)
`tcgDentroDaFaixa_k = true` em **12/12**, `|zTriagem_k|` = 0,826-1,539, com
`radicalMaximoEnsemble` = `radicalMaximoTCG` exatamente; ensemble `W` (nulo fraco, so
diagnostico) 12/12 dentro, `|zTriagem_k|` **8,7x-20,5x MENOR** que o de `R` — oposto do
padrao antecipado, medido, escrito e **nao usado como evidencia**. Escada `R` fora + `F`
dentro em 12/12 pares, sem mistura e sem o caso incoerente ⟹ leitura fixada pelo briefing:
*"o residuo e a viabilidade de produto — restricao de tamanho, NAO estrutura multiplicativa
fina"*, com a proibicao de chamar isso de "aritmetica" sem qualificador. Sensibilidade
LT-011 (mediana vs media) concorda em **36/36** celulas. **Consequencias aplicadas no ciclo
7:** (i) `L-004` **transcrita** para `pesquisa/direcoes.md` (o executor nao escreve naquele
arquivo) — Ryser (1957) como fonte canonica do swap bipartido e **Erdos-Kac (1940)** como
teto de recompensa do item 1; (ii) o desfecho que destravaria a `IPR-P-002` (`R` fora **e**
`F` fora) **NAO ocorreu** ⟹ **nenhuma proposta escrita** e a tentativa restante do Artigo
6.3 **continua nao gasta**; (iii) a limitacao que o proprio executor registrou na §7.3 (`F`
restaura **quatro** coisas ao mesmo tempo e a nota nao as desconfunde) virou o **B-007**,
junto com o risco de sub-mistura da cadeia restrita e a pergunta de irredutibilidade que
nem o briefing anterior nem o diretor tinham notado. Instrucoes originais: **nao
arquivadas aqui de proposito** — estao integras em
`pesquisa/lab/briefings/B-006-triagem-do-TCG-randomizar-a-aritmetica.md`, cumprido na
integra, que e a fonte autoritativa (evita duplicar 130 linhas dentro do `estado.md`).

**T-005** — exploracao, referencia B-005, encerrada `concluida`. Processada pelo
diretor em 2026-07-29 (ciclo 6): nota **N-004 aceita integralmente**, recomendacao
"explorar mais" **acatada** com o conteudo **redirecionado**. Consequencias aplicadas
neste ciclo: (i) **o zero de `δ_k` esta MEDIDO e no lugar** (12/12 celulas a <= 1,00
erro-padrao da media de 1) — bifurcacao 1 NAO disparou, nenhum `δ_k` anterior precisa de
correcao; (ii) **a celula "regular + exclusao" do `D-001` esta PREENCHIDA** e a resposta
disparou a **bifurcacao 2** — exclusao dura sozinha, com `cvGraus = 0` exato, produz
deficit (17,7-51,9 σ), logo a frase *"δ discrimina heterogeneidade aritmetica de graus"*
**nao pode mais ser enunciada sem qualificador** (item 12 do "O que NAO fazer"
atualizado); (iii) **bifurcacao 5** disparou — no par casado em densidade o regular tem
deficit MAIOR, e o `δ₄` da `COMP` sai da lista de resultados interessantes;
(iv) **bifurcacao 6** disparou — `N₅(COMP[61,122]) = 336 > 0`, predicao pre-registrada
bateu, **um** ponto, nao extrapolado; (v) **bifurcacao 3 NAO ocorreu** — a unica que
destravaria a `IPR-P-002` —, logo **nenhuma proposta escrita** e a tentativa restante do
Artigo 6.3 **continua nao gasta**; (vi) **B-006 despachado** com a triagem `LT-012` do
`TCG_n` (randomizar a aritmetica preservando a incidencia), que o lab nunca fez no seu
unico ramo vivo; o dial de `G(n,m,p)` que a nota recomendou foi **adiado** com motivo
escrito. Instrucoes originais (arquivadas): executar o briefing B-005 **na integra**, nos **cinco itens, na ordem
  dada** (do mais barato para o mais caro — LT-009). **Item 1 (CALIBRACAO DO ZERO,
  o mais barato, rode primeiro):** medir **uma realizacao do null de swap
  grau-preservado do `TCG_n` COMO GRAFO REAL** contra um **null de swap fresco**,
  em `n ∈ {30,40,50,60}`. Papeis nomeados com estas palavras (LD-005): a realizacao
  do null e o **grafo REAL**; o swap fresco e o **null**. 20 realizacoes com seeds
  `3001+7919·j` (j=0..19) + offset `escala·104729` — familia **disjunta** da do null
  (`1009+7919·i`; diferenca constante 1992 mod 7919, nunca colidem), para o grafo
  real nunca coincidir com uma amostra do proprio null. Protocolo do null
  **inalterado** (`20·m` aceitos, 20 seeds, mesmo offset). Reportar
  `deltaCalibMedio_3/4/5` e `deltaCalibStd_3/4/5` sobre as 20 realizacoes, com
  min/max. Ground truth do item: `grausIdenticosAoTCG` deve ser `true` em toda
  escala — se falhar, PARAR o item e dizer. Leitura declarada antes de rodar:
  `⟨δ_k⟩` a menos de 1 erro-padrao da media de 1 ⟹ o zero da estatistica esta no
  lugar; afastado por mais de 2 erros-padrao com sinal consistente ⟹ **o estimador
  tem vies** e todo `δ_k` ja reportado pelo lab precisa ser corrigido por esse
  deslocamento — escrever o numero, **nao** interpretar, **nao** propor correcao,
  **nao** alterar baseline. **Item 2 (LITERATURA, custo zero de computacao, fontes
  primarias verificadas, registrar em `pesquisa/direcoes.md` como entrada `L-003`):**
  (a) ha literatura de **contagem de cliques** em grafos de Kneser `K(P,r)`, e a
  identificacao "clique de `K(P,2)` = emparelhamento parcial de `K_P`" e padrao?
  (b) **random intersection graphs** (Karonski–Scheinerman–Singer-Cohen e
  sucessores) tem resultado de contagem de subgrafos que **antecipe** o item 3?
  (c) a familia "coprimalidade sobre livres de quadrados com exatamente `r` fatores
  primos" — que e `K(P,r)` com primos como rotulos — tem nome publicado? (d)
  confirmar na fonte primaria ja lida na `L-002` que grafo **exatamente regular**
  satisfaz a condicao (1.2) de Greenhill-Isaev-McKay com `‖Δ‖_∞ = 0`, o que poe o
  **denominador** do item 3 dentro da faixa coberta pela literatura. Ausencia
  tambem se registra (§17). **Item 3 (MAIOR VALOR — a celula do `D-001` por
  construcao):** grafo de **Kneser `K(P,2)`**, `P ∈ {9,10,11,12}`
  (|V| = 36/45/55/66, grau = 21/28/36/45, densidade = 0,600/0,636/0,667/0,692 —
  casada com a do `TCG_n`, 0,622–0,637; `P=10` e a melhor casada). **PORTAO
  OBRIGATORIO antes de qualquer contagem de clique:** emitir `cvGraus`, `grauMedio`,
  `grauMin`, `grauMax`, `nUniversais`, `densidade`, `grauTeorico`, `grauRegularOK`.
  `cvGraus` tem de ser **0** e `grauRegularOK` tem de ser `true` (a familia e
  vertice-transitiva); se nao for, o construtor esta errado — PARAR e dizer.
  **Degenerescencia declarada ANTES, nao descoberta depois** (licao que a `COMP`
  cobrou na N-003): `omegaTeorico = ⌊P/2⌋` = 4/5/5/6, logo em `P=9` **`N₅ = 0` e
  `delta5` e DEGENERADO** — excluir da leitura; k=5 so e legivel em `P ≥ 10`.
  Depois, medir contra o null de swap **inalterado** e emitir a bateria padrao.
  Leitura declarada: `δ_k ≈ 1` ⟹ **Explicacao A** (heterogeneidade) confirmada,
  exclusao dura sem heterogeneidade nao gera deficit; `δ_k < 1` com separacao clara
  ⟹ **Explicacao B viavel**, exclusao sozinha basta e a formulacao do lab nao pode
  mais ser "heterogeneidade aritmetica" sem qualificador. **RESTRICAO DE LEITURA
  OBRIGATORIA (LT-010): a MAGNITUDE de `δ_k(K(P,2))` NAO e comparavel a do `TCG_n`**
  — a exclusao do Kneser e muito mais dura (so `P` rotulos, cada vertice consome 2;
  a coprimalidade em `{1..n}` tem `π(n)` primos). O entregavel e a **resposta
  binaria** (ha deficit sem heterogeneidade? sim/nao) mais o sinal. **PROIBIDO**
  concluir "o deficit do TCG e X% exclusao e Y% heterogeneidade" a partir daqui.
  **Item 4 (DESCONFUNDIR DENSIDADE):** **Kneser `K(P,3)`**, `P ∈ {10,11,12}`
  (|V| = 120/165/220, grau = 35/56/84, densidade = 0,294/0,342/0,384 — casada com a
  da `COMP[n,2n]`, 0,33–0,38, que a N-003 §7 declarou confundida com densidade e nao
  desconfundiu). Mesmo portao e mesma bateria. **Degenerescencia declarada antes:**
  `omegaTeorico = ⌊P/3⌋` = 3/3/4 ⟹ `N₅ = 0` nas tres escalas e `N₄ = 0` em
  `P ∈ {10,11}` — emitir, marcar como degenerados e **nao ler**; o item e sobre
  **k=3** (k=4 so em `P=12`). Leitura declarada: comparar `δ₃(K(11,3))` (regular,
  exclusao, ρ=0,342) com `δ₃(COMP[n,2n])` (heterogeneo, exclusao, ρ=0,33–0,38, ja
  medido: 0,613–0,629) — e o par casado em densidade que faltava; declarar como
  **observacao, nao decisao** (as familias diferem tambem em |V| e no mecanismo).
  **Item 5 (o `N₅=0` que a N-003 declarou e nao pode medir):** `COMP[61,122]` —
  **`n = 61` fica AUTORIZADO, e somente 61**; `n ∈ 62..79` continua PROIBIDO e o
  holdout `n ∈ {80,100,120}` continua intocavel. Protocolo padrao, portao de graus,
  `delta3/delta4/delta5`. **Predicao pre-registrada:** todo composto de `[n,2n]` tem
  fator primo `≤ √(2n)` e compostos dois a dois coprimos consomem primos-minimos
  distintos, logo `ω(COMP[n,2n]) ≤ π(√(2n))`; em `n ≤ 60` isso da 4 (2,3,5,7) e a
  N-003 mediu exatamente 4; em `n = 61`, `√122 = 11,045` da `π = 5` e o limite e
  **atingivel** (`{64,111,115,119,121}` = `{2⁶, 3·37, 5·23, 7·17, 11²}`, todos em
  `[61,122]`, dois a dois coprimos). Predicao: `N₅(COMP[61,122]) > 0` e
  `maiorKComN_kPositivo ≥ 5`. Reportar se bateu; **nao ajustar nada, nao extrapolar
  para outros `n`**. **GROUND TRUTH antes de qualquer numero novo** (o script aborta
  se GT1–GT3 falharem; GT4 bloqueia so o item 1): **GT1** `countK3K4K5Bitset` (copia
  literal de `B004-heterogeneidade-vs-exclusao.js` linha 102) contra `K_10`
  (120/210/252) e `K_12` (220/495/792); **GT2** reproducao **bit-exata** de
  `delta3/delta4/delta5` contra `B004-parcial.json` em `TCG n=60` e `COMP n=60`
  (`reproduzB004_delta3/4/5`) — garante `swapNull`, seeds e alvo `20·m` inalterados;
  **GT3** construtor de Kneser por tres caminhos independentes: (i) `K(5,2)` e o
  grafo de **Petersen** (|V|=10, |E|=15, 3-regular, **livre de triangulos**,
  `N3 = 0`) — emitir `petersenOK`; (ii) regularidade exata (`grau = C(P−r,r)` em toda
  escala dos itens 3 e 4) — `grauRegularOK`; (iii) **oraculo fechado**
  `N_k = P!/((P−2k)!·2^k·k!)` para `r=2` e `N_k = P!/((P−3k)!·(3!)^k·k!)` para `r=3`
  (zero quando `rk > P`), conferido contra o contador por bitset em **todas** as
  escalas — `formulaMatchingN3/N4/N5`, `formulaMatchingOK`, `gt3KneserOK`. Valores
  para conferencia a mao: `N₃(K(9,2))=1260`, `N₄(K(9,2))=945`, `N₅(K(9,2))=0`,
  `N₅(K(10,2))=945`, `N₅(K(12,2))=62370`. **E identidade combinatoria, nao formula
  empirica — o gate do §44 nao dispara.** **GT4** `grausIdenticosAoTCG = true` em
  toda escala do item 1. **NOMES EXATOS DAS METRICAS** na secao homonima do
  briefing, conferidos no codigo-fonte (LT-006): reusar sem renomear tudo que
  `medirContraSwap` (linha 329), `grausDe` (linha 309) e `estimaWordOps` (linha 372)
  ja emitem; as **novas** que o script tera de emitir sao `familiaReal`,
  `nullEnsemble`, `kneserP`, `kneserR`, `densidade`, `grauTeorico`, `grauRegularOK`,
  `omegaTeorico`, `maiorKComN_kPositivo`, `petersenOK`, `formulaMatchingN3/N4/N5`,
  `formulaMatchingOK`, `gt3KneserOK`, `reproduzB004_delta3/4/5`,
  `grausIdenticosAoTCG`, `nRealizacoes`, `deltaCalibMedio_3/4/5`,
  `deltaCalibStd_3/4/5`. Mediana/assimetria continuam **sensibilidade declarada ao
  lado** (LT-011); o baseline pre-registrado e `delta_k` pela **MEDIA** e nao muda.
  **PROIBIDO TOCAR:** `INT`/`COMP` com `n ∈ {80,100,120}` (holdout), `INT`/`COMP`
  com `n ∈ 62..79`, `TCG n > 60`, **qualquer grafo de Paley** (o ramo esta encerrado
  e nenhum item precisa dele), e o regime `NS_ANALYTIC` do `exp07`. **PROIBIDO
  FAZER:** laco quintuplo sobre adjacencia (usar `countK3K4K5Bitset`), configuration
  model, **qualquer ajuste de curva** em `δ_k` contra `k`, `P`, `n`, `densidade` ou
  `cvGraus` (LT-007 — sao 4 pontos), alterar o null pre-registrado, tratar
  universais probabilisticamente, rotina de clique maxima, escrever em `codigo/`,
  `hipoteses.md`, `avancos.md`, `diario.md`, `LOG_PESQUISA.md`, `propostas/fila.md`,
  `estado.md` ou `_governanca/`. Teto de parede 90 min com **checkpoint incremental
  obrigatorio** em `pesquisa/lab/scratch/B005-parcial.json` ao fim de cada (item,
  familia, escala); ao estourar, PARAR e escrever a nota a partir do checkpoint —
  **nota parcial honesta e entrega valida; nota ausente nao e**. Teto por escala
  `1e9` operacoes de palavra estimadas (imprimir `wordOpsEstimadas` antes de cada uma
  e pular registrando o motivo); aborto por escala em 600 s. Faltando orcamento,
  **cortar escala, nunca seeds nem null** (LT-009), na ordem: `P=12` do item 4 →
  item 4 inteiro → item 5 → `P=12` do item 3. Script descartavel **somente** em
  `pesquisa/lab/scratch/` (nome sugerido `B005-celula-por-construcao.js`). Gravar a
  nota em `pesquisa/lab/notas/N-004-*.md` seguindo `TEMPLATE-nota.md` e o padrao da
  N-003. **Nao rodar veredito, nao promover nada, nao escrever proposta.**
- resultado: `pesquisa/lab/notas/N-004-calibracao-do-zero-e-celula-do-D001-por-construcao.md`.
  Ground truth 4/4 PASSOU (GT1 K10/K12 exatos 6/6; GT2 delta3/4/5 bit-exatos contra
  B004-parcial.json em TCG n=60/COMP n=60; GT3 petersenOK/grauRegularOK/formulaMatchingOK/
  gt3KneserOK todos true; GT4 grausIdenticosAoTCG=true 4/4 escalas). 52,8s de parede
  (1,0% do teto de 90min), wordOpsEstimadas maximo 6,972e7 (<< teto 1e9), zero escalas
  puladas, zero cortes. Item 1 (calibracao do zero): (⟨δ_k⟩) fica a <=1,00 erro-padrao
  de 1 em 12/12 celulas (max 0,998 erros-padrao) — **zero da estatistica confirmado no
  lugar, nenhum δ_k anterior do lab precisa de correcao**. Item 2 (L-003, registrado em
  pesquisa/direcoes.md): definicao/ω(K(P,r)) publicados (Merino-Mutze-Namrata STOC 2023);
  N_k(Kneser) como objeto de artigo NAO encontrado; random intersection graphs nao
  antecipam o item 3; nome publicado para a familia "coprimalidade squarefree com r
  fatores" NAO encontrado; condicao (1.2) de Greenhill-Isaev-McKay confirmada na fonte
  primaria (tem duas metades — achado novo vs L-002). Item 3 (K(P,2), maior valor):
  portao aprovado 4/4 (cvGraus=0 exato); **resposta binaria: SIM, ha deficit sem
  heterogeneidade nenhuma** (delta3=0,868-0,933; delta4=0,442-0,715; delta5 DEGEN/0,112-
  0,345; separacao 15,4-51,9σ) — aciona a bifurcacao 2 ("Explicacao B viavel", a frase
  "δ discrimina heterogeneidade aritmetica" deixa de poder ser enunciada sem
  qualificador). Item 4 (K(P,3)): portao aprovado 3/3; δ₃(K(11,3))=0,5455 (ρ=0,342) vs
  δ₃(COMP)=0,613-0,629 (ρ=0,331-0,382) — mesma ordem e o regular tem deficit MAIOR,
  registrado como observacao (bifurcacao 5). Item 5 (COMP[61,122]): predicao
  pre-registrada bateu — N5=336>0, maiorKComN_kPositivo=5 (bifurcacao 6). Bifurcacoes
  NAO acionadas: 1 (zero no lugar), 3 (unico desfecho que destravaria proposta — nao
  ocorreu), 4 (portao passou). Nenhum impedimento; duas observacoes menores registradas
  na nota (alvo de swaps da realizacao do item 1 nao especificado no briefing — usado
  20·m padrao, declarado; duas fontes do item 2 nao abriram, autenticacao/HTTP 429,
  registradas como ficha conferida nao lida). Nenhum arquivo protegido tocado
  (confirmado por timestamp): apenas pesquisa/lab/scratch/{B005-celula-por-construcao.js,
  B005-parcial.json, B005-run.log}, pesquisa/lab/notas/N-004-*.md, e apendice L-003 em
  pesquisa/direcoes.md. Faixa proibida intacta (INT/COMP n∈62..79 e {80,100,120}, TCG
  n>60, Paley, NS_ANALYTIC). Nenhum veredito rodado, nenhuma promocao, nenhuma proposta
  escrita.

**T-004** — exploracao, referencia B-004, encerrada `concluida`. Processada pelo
diretor em 2026-07-29: nota **N-003 aceita**, recomendacao "explorar mais, no TCG,
com a celula atacada por construcao sintetica" **acatada integralmente**.
Consequencias aplicadas neste ciclo: (i) **ramo Paley encerrado por medida propria**
(item 1: `δ_k` nao separa `P_q` de circulante regular aleatorio em k=4,5, 6/6 celulas
dentro da faixa do ensemble) e os numeros Paley da N-002 rebaixados a ruido de
ensemble no `LOG_PESQUISA.md`; (ii) **recorte aritmetico declarado esgotado** para o
`D-001` (INT e COMP reprovam o portao de `cvGraus` em 8/8, por mecanismos opostos);
(iii) **B-005 despachado** atacando a celula por **construcao** (Kneser
vertice-transitivo), mais a calibracao do zero de `δ` que o lab nunca mediu, mais o
desconfundimento de densidade da `COMP` e o `n=61` que a nota declarou precisar e nao
tocou. Instrucoes originais (arquivadas): executar o briefing B-004 **na integra**,
nos **quatro itens, na
  ordem dada** (do mais barato para o mais caro — LT-009). **Item 1** (obrigatorio,
  minutos): o controle que a N-002 §5.4 declarou nao ter feito — medir o
  **circulante regular aleatorio como grafo REAL** (construtor `circulantNull`,
  `B003-k5-e-controle-mistura.js` linha 240) **contra o null de swap
  grau-preservado**, protocolo pre-registrado inalterado (`20·m`, 20 seeds
  `1009+7919·i`, offset `escala·104729`); **20 realizacoes do circulante x 20
  seeds do null**, reportando `⟨δ_k⟩ ± σ` sobre as realizacoes; `q=101`
  obrigatoria, `q=149` opcional. Leitura declarada antes de rodar: se
  `δ_k(circulante vs swap) ≈ δ_k(P_q vs swap)`, o "deficit Paley" e do ensemble e
  nao de `P_q`, e o ramo Paley se encerra por dentro. **Em TODOS os itens**,
  corrigir o confundidor de assimetria que a N-002 §5.3 levantou e nao corrigiu:
  emitir mediana e assimetria do null ao lado da media — `null3Median`,
  `null4Median`, `null5Median`, `delta4Mediana`, `delta5Mediana`,
  `assimetriaNull4`, `assimetriaNull5`. A versao pela mediana e **sensibilidade
  declarada, reportada ao lado**, NUNCA novo baseline. **Item 2** (obrigatorio,
  custo zero de computacao, **fontes primarias verificadas**, registrar em
  `pesquisa/direcoes.md` como entrada **L-002**): (a) o grafo de coprimalidade
  restrito a `[n,2n]` tem literatura (Erdos 1962; Erdos-Sarkozy-Szemeredi sobre
  conjuntos coprimos em intervalos)? se ja e familia estudada, dizer o nome dela;
  (b) existe assintotica de `E[N_k]` em grafo aleatorio uniforme cuja sequencia
  de graus se afasta de `λn` por `Θ(n)` — o buraco que Greenhill-Isaev-McKay
  (CPC 30 (2021) 460-497) deixa e onde o TCG cai? ausencia tambem se registra.
  **Item 3** (obrigatorio, maior valor — e o `D-001`): preencher a celula
  "regular + exclusao" com duas familias candidatas, `INT[n,2n]` (coprimalidade
  sobre os inteiros de `[n,2n]`) e `COMP[n,2n]` (sobre os **compostos** de
  `[n,2n]`), `n ∈ {30,40,50,60}`, k=3,4,5, null de swap inalterado. **PORTAO
  OBRIGATORIO: medir o achatamento ANTES do deficit** — emitir `cvGraus`,
  `grauMin`, `grauMax`, `grauMedio`, `nUniversais` para cada familia **e tambem
  para `TCG_n` e `P_q` comparaveis, na mesma tabela**. Familia cujo `cvGraus` nao
  for materialmente menor que o do `TCG_n` **nao preenche a celula** — escrever
  que a celula continua vazia e NAO ler `δ_k` como se preenchesse. O diretor
  preve que a `INT[n,2n]` pode reprovar o portao (primos em `(n,2n]` nao tem
  outro multiplo no intervalo, logo sao universais, `≈ n/ln n` deles); confirmar
  ou refutar com `nUniversais`, nao com o argumento. Se preencher: `δ_k ≈ 1` ⟹
  Explicacao A (heterogeneidade) confirmada; `δ_k < 1` com separacao clara ⟹
  Explicacao B (exclusao), e a formulacao do lab muda de "heterogeneidade
  aritmetica" para "restricao de exclusao" — os numeros continuam validos, a
  interpretacao muda. **Item 4** (obrigatorio, pre-requisito do Artigo 3.2):
  **segundo null para o TCG** — ensemble canonico de maxima entropia (β-model),
  distinto do swap por construcao (canonico vs microcanonico). Usar a
  infraestrutura existente: `peelUniversals` (`codigo/exp07_beta_model_core.js`
  linha 101 — universais tratados **exatamente**, nunca probabilisticamente) e
  `betaSolve` (linha 123); amostrar 20 realizacoes com `p_ij = x_i x_j/(1+x_i x_j)`
  no core e contar K3/K4/K5 no grafo inteiro; `n ∈ {30,40,50,60}`,
  `nullEnsemble: "beta"`. Ground truth do proprio ajuste: `betaFitMaxErroGrauRel`
  < 1e-6, senao PARAR o item e dizer. Registrar na nota que o β-model **nao e**
  teste independente do mesmo tipo que o circulante foi para o Paley — ele mede
  canonico-vs-microcanonico. **Ground truth antes de qualquer numero novo:** GT1
  contador contra `K_10` (120/210/252) e `K_12` (220/495/792); GT2 reproducao
  **bit-exata** de `delta3/delta4/delta5` contra `B003-parcial.json` em TCG n=60 e
  Paley q=101 (`reproduzB003_delta4`, `reproduzB003_delta5`); GT3 construtores
  novos conferidos contra forca bruta por `gcd` em `INT[30,60]`/`COMP[30,60]`
  (`gt3ConstrutorOK`); GT4 o do item 4. Qualquer GT falhando: PARAR e escrever a
  nota dizendo qual. **PROIBIDO tocar** o holdout NOVO `INT[n,2n]`/`COMP[n,2n]`
  com `n ∈ {80,100,120}`, Paley `q ≥ 389` novos (em especial
  `{461,577,701,809,929,1069}`), TCG `n > 60`, e o regime `NS_ANALYTIC` do exp07.
  PROIBIDO laco quintuplo sobre adjacencia (usar `countK3K4K5Bitset`,
  `B003-k5-e-controle-mistura.js` linha 133), PROIBIDO configuration model
  (Newman/Chung-Lu — o β-model do item 4 **nao e** configuration model), PROIBIDO
  ajuste de curva em `δ_k` vs k, vs n ou vs `cvGraus` (LT-007), PROIBIDO alterar o
  null pre-registrado, PROIBIDO tratar universais probabilisticamente, PROIBIDO
  escrever em `codigo/`, `hipoteses.md`, `avancos.md`, `diario.md`,
  `LOG_PESQUISA.md` ou `_governanca/`. Teto de parede 90 min com checkpoint
  incremental obrigatorio em `pesquisa/lab/scratch/B004-parcial.json` ao fim de
  cada (item, familia, escala); ao estourar, PARAR e escrever a nota a partir do
  checkpoint — **nota parcial honesta e entrega valida; nota ausente nao e**. Teto
  por escala `1e9` operacoes de palavra estimadas (imprimir `wordOpsEstimadas`
  antes de cada uma e pular registrando o motivo); aborto por escala em 600 s.
  Faltando orcamento, **cortar escala, nunca seeds nem null** (LT-009), na ordem:
  `q=149` do item 1 → `n=60` do item 4 → `n=60` do item 3. Nomes exatos das
  metricas novas na secao "Nomes exatos das metricas" do briefing (conferidos no
  codigo-fonte — LT-006). Gravar a nota em `pesquisa/lab/notas/N-003-*.md`
  seguindo `TEMPLATE-nota.md` e o padrao da N-002. Nao rodar veredito, nao
  promover nada, nao escrever proposta.
- resultado: `pesquisa/lab/notas/N-003-celula-vazia-do-D001-e-segundo-null-do-TCG.md`.
  4 itens executados, zero escalas puladas, 32,8s de parede (0,6% do teto de
  90min); wordOpsEstimadas maximo 8,079e8 (< teto 1e9). Ground truth 4/4 PASSOU
  (GT1 K10=120/210/252 e K12=220/495/792 exatos; GT2 delta3/4/5 bit-exatos
  contra B003-parcial.json em TCG n=60 e Paley q=101; GT3 construtores
  INT[30,60]/COMP[30,60] conferidos por gcd; GT4 betaFitMaxErroGrauRel maximo
  4,201e-10, teto 1e-6). Item 1 (circulante vs swap): ensemble NAO tem deficit
  (delta medio 1,002/1,043/1,213 em q=101, todos >=1), e P_101/P_149 caem
  DENTRO da faixa do ensemble em 6/6 celulas (0,05-1,17 sigma) — delta_k NAO
  separa P_q de um circulante aleatorio em k=4,5; ramo Paley nao sobrevive a
  triagem. Item 2 (L-002, registrado em pesquisa/direcoes.md): TCG_n tem nome
  publicado com a MESMA notacao (Banerjee, arXiv:2506.10583v2); restricao
  [n,2n] como grafo induzido NAO encontrada na literatura (coprime mappings
  classicos sao dominio igual, observavel diferente); assintotica
  microcanonica na faixa Theta(n) do TCG nao existe e o atalho canonico esta
  provado nao servir (Squartini et al., PRL 115, 268701 (2015)); TCG viola
  Greenhill-Isaev-McKay por fator medido ||Delta||_inf/n = 0,351-0,372. Item 3
  (D-001, maior valor): celula "regular + exclusao" CONTINUA VAZIA — INT e
  COMP reprovam o portao do cvGraus em 8/8 celulas (nunca materialmente menor
  que TCG); previsao do diretor confirmada por medida (nUniversais(INT) =
  pi(2n)-pi(n) exatamente); COMP reprova pelo motivo oposto (grauMin cai a
  1-3) e e degenerada (omega=4, N5=0 nas 4 escalas). delta_k emitido mas
  marcado explicitamente como nao-leitura da celula. Item 4 (segundo null
  TCG, beta-model): GT4 passou; deficit sobrevive ao canonico e e 16,9-18,8%
  maior que no microcanonico em n in {40,50,60}; ressalva de limitacao
  (canonico-vs-microcanonico, nao aritmetica-vs-acaso) registrada na nota
  como exigido; TCG n=30 nomeada como escala que nao separa numa realizacao
  (1,5 sigma). Faixa proibida intacta; nota registra que precisou de
  INT/COMP em n=61 e nao foi. 5 arquivos tocados (nota N-003, checkpoint
  B004-parcial.json, script B004-heterogeneidade-vs-exclusao.js, B004-run.log,
  entrada L-002 em direcoes.md), nenhum arquivo protegido tocado (codigo/,
  hipoteses.md, avancos.md, diario.md, LOG_PESQUISA.md, _governanca/,
  propostas/fila.md). Nenhum veredito rodado, nenhuma promocao, nenhuma
  proposta escrita. Recomendacao da nota: explorar mais, no TCG, atacando a
  celula por construcao sintetica (recorte aritmetico esgotado).

**T-003** — exploracao, referencia B-003, encerrada `concluida`. Processada pelo
diretor em 2026-07-28: nota **N-002 aceita**, recomendacao "explorar mais com o
alvo mudado" **acatada integralmente**. Consequencias aplicadas neste ciclo:
(i) **`IPR-P-001` retirada** (bifurcacao 2 do ciclo anterior disparou — item 2
achou o corolario de quasialeatoriedade); (ii) ramo Paley rebaixado a validacao
numerica da literatura (Artigo 5.3); (iii) B-004 despachado atacando so o ramo
TCG, com o controle que a N-002 declarou nao ter feito (§5.4), o confundidor de
assimetria que ela levantou e nao corrigiu (§5.3), a celula vazia do `D-001` e o
segundo null que o TCG nao tem (Artigo 3.2). Instrucoes originais (arquivadas):
executar o briefing B-003 **na integra**, nos **quatro itens, na
  ordem dada** (do mais barato para o mais caro — LT-009). Item 1 CONTROLE DE
  MISTURA: repetir o protocolo do B-002 variando so `swapMultiplier ∈ {20,100,400}`
  em Paley `q ∈ {197,293}` e TCG `n=60` (todas ja contaminadas); se
  `|δ₄(400·m) − δ₄(20·m)|` for da ordem de `|δ₄−1|` em escala Paley, o deficit
  Paley e artefato de mistura — escrever isso e NAO seguir para os itens 3/4 no
  lado Paley. Item 2 LITERATURA (custo zero de computacao, **fontes primarias
  verificadas**, registrar em `pesquisa/direcoes.md`): (a) Chung–Graham–Wilson
  1989 — quasialeatoriedade implica `δ_k(P_q) → 1` para todo k fixo? (b) taxa de
  convergencia conhecida do erro de tamanho finito em k e q? (c) assintotica de
  `E[N_k]` em d-regular aleatorio uniforme (Bollobas/McKay/Wormald)? Item 3 k=5:
  ground truth ANTES de qualquer numero novo — GT1 `C(10,5)=252` e `C(12,5)=792`;
  GT2 `N₅(P_q)` contra a formula fechada do claim **`C-075`**
  (`labs_archive/ramsey_paley_clique/src/c5_final_verify.js`) em `q ∈ {13,17,29,53}`,
  emitindo `formulaOK_c5`; GT3 reproducao **bit-exata** de `delta4` contra
  `B002-parcial.json` em TCG n=60 e Paley q=101. Se qualquer GT falhar, PARAR e
  escrever a nota dizendo isso. Escalas obrigatorias: TCG `n ∈ {30,35,40,45,50,55,60}`
  e Paley `q ∈ {29,53,101,149}`; opcionais `q ∈ {197,293}`. Item 4 (OPCIONAL, so
  com orcamento sobrando): segundo null independente — circulante regular
  aleatorio sobre `Z_q` com conjunto de conexao simetrico de tamanho `(q−1)/2`,
  em `q ∈ {101,149}`, `nullEnsemble: "circulante"`.
  Metricas com nomes exatos, seguindo a convencao ja emitida por
  `pesquisa/lab/scratch/B002-k4-tcg-paley.js` (`N4`, `null4Mean`, `null4Std`,
  `delta4`, `absDev4`, `minAccepted4`, `targetAccepted4`, `formulaOK_c4`, `N3`,
  `null3Mean`, `delta3`, `seeds`, `wordOpsEstimadas`, `runtimeSeconds`): as
  **novas** sao `N5`, `null5Mean`, `null5Std`, `delta5`, `absDev5`,
  `minAccepted5`, `targetAccepted5`, `formulaOK_c5`, `swapMultiplier`,
  `nullEnsemble`. O script de exploracao tera de emiti-las com estes nomes.
  Null inalterado no baseline: double-edge swap grau-preservado, alvo `20·m`
  aceitos, 20 seeds `1009+7919·i`, offset `escala·104729`.
  **PROIBIDO tocar** Paley `q ≥ 461` (em especial `{461,577,701,809,929,1069}`) e
  TCG `n > 60` — e o holdout limpo que a `IPR-P-001` vai precisar; tambem
  proibido o regime analitico `NS_ANALYTIC` do exp07. PROIBIDO laco quintuplo
  sobre adjacencia (usar bitset ancorado, `exp07` linhas ~52-98 + a extensao K4
  ja escrita no scratch do B-002), PROIBIDO configuration model, PROIBIDO ajuste
  de curva em `δ_k` (3 pontos — LT-007), PROIBIDO alterar o null pre-registrado
  (o item 1 e sensibilidade declarada ao lado, nao novo baseline), PROIBIDO
  escrever em `codigo/`, `hipoteses.md`, `avancos.md`, `diario.md`,
  `LOG_PESQUISA.md` ou `_governanca/`. Teto de parede 90 min com checkpoint
  incremental obrigatorio em `pesquisa/lab/scratch/B003-parcial.json` ao fim de
  cada (item, familia, escala); ao estourar, PARAR e escrever a nota a partir do
  checkpoint — **nota parcial honesta e entrega valida; nota ausente nao e**.
  Teto por escala `1e9` operacoes de palavra estimadas (imprimir
  `wordOpsEstimadas` antes de cada uma e pular registrando o motivo); aborto por
  escala em 600 s. Gravar a nota em `pesquisa/lab/notas/N-002-*.md` seguindo
  `TEMPLATE-nota.md` e o padrao da N-001. Nao rodar veredito, nao promover nada,
  nao escrever proposta.
- resultado: `pesquisa/lab/notas/N-002-controle-de-mistura-k5-e-segundo-null.md`.
  4 itens executados, 283,7s de parede (5,3% do teto de 90min); 1 escala pulada
  (Paley q=293 no item 3, wordOpsEstimadas=1,056e9 > teto 1e9). Ground truth
  3/3 PASSOU (GT1 K5 em K10=252/K12=792; GT2 N5(P_q) bate C-075 em
  q∈{13,17,29,53}; GT3 delta4 bit-exato contra B002-parcial.json em n=60/q=101).
  Item 1 (mistura): NAO e artefato — drift 0,29% do deficit em TCG n=60 (0,31
  erros-padrao), 14,2%/2,4% em Paley q=197/293 (3,63/0,19 erros-padrao), e na
  direcao que AUMENTA o deficit (sub-mistura subestimava). Nenhum ramo
  encerrado por este item. Item 2 (literatura): achado central — Krivelevich-
  Sudakov (fonte primaria, PDF verificado) confirma que quasialeatoriedade
  (Chung-Graham-Wilson 1989) implica delta_k(P_q)->1 para todo k fixo por
  teorema (via (n,d,lambda)-graphs, Alon Teorema 4.10, condicao q>>4^(k-2));
  denominador coberto por Greenhill-Isaev-McKay 2021 na faixa que Paley
  satisfaz e o TCG NAO satisfaz (graus TCG desviam Theta(n)). Conclusao: a
  pergunta original da N-001 sobre o ramo Paley mudou de categoria para
  "validacao numerica da literatura" (Artigo 5.3); o ramo TCG nao e alcancado
  pela literatura e continua aberto. Taxa de convergencia (pergunta b) nao
  encontrada. Item 3 (k=5): TCG delta5=0,7154-0,7349 (separacao 11-22 sigma);
  Paley delta5 = 0,9340(q=53, so 0,67 sigma, NAO separa), 0,6474(q=101),
  0,8550(q=149), 0,8532(q=197); q=29 degenerado (N5=0), excluido. Razao bruta
  (1-delta5)/(1-delta4) = 1,795-1,901 nas 7 escalas TCG — NAO repete o ~2,8 de
  (1-delta4)/(1-delta3). Contraste TCG-vs-Paley colapsa mais: 436x(k=3) ->
  4,6x(k=4) -> 1,9x(k=5), e inverte para 0,79x em q=101 (deficit Paley maior
  que TCG). Nenhum ajuste de curva feito. Item 4 (null circulante, opcional):
  medido em q=101/149, mesmo sinal de deficit mas ensemble 4-20x mais ruidoso,
  nenhuma celula separa numa realizacao (0,58-1,17 sigma) — nota registra que
  o item nao responde a pergunta "e de Paley ou de qualquer regular" (precisaria
  medir circulante CONTRA o null de swap, nao Paley contra circulante) como
  pendencia para o proximo ciclo. Holdout intacto: nenhum Paley q>=389 nem
  TCG n>60 tocado; NS_ANALYTIC nao tocado. Nenhum arquivo protegido tocado
  (codigo/, hipoteses.md, avancos.md, diario.md, LOG_PESQUISA.md, estado.md,
  _governanca/); item 2 registrado em pesquisa/direcoes.md (entrada L-001).
  Recomendacao da nota: explorar mais, com alvo mudado — ramo Paley rebaixado
  pela literatura, ramo TCG fortalecido pelo item 1 e nao alcancado pela
  literatura. Nenhuma promocao, nenhum veredito rodado, nenhuma proposta
  escrita.

**T-002** — exploracao, referencia B-002, encerrada `concluida`. Processada pelo
diretor em 2026-07-28: nota **aceita**, recomendacao "explorar mais" **acatada**,
conteudo **redirecionado** (ver B-003, secao "Por que nao a pergunta da N-001,
ainda"). Resultado: `pesquisa/lab/notas/N-001-k4-duas-familias-delta4.md`. Executado sem
  impedimentos, 39,6s de parede contra teto de 90min; nenhuma escala pulada
  (incluindo as opcionais q=293,389). Ground truth: 3/3 PASSOU (K4 em
  K_10=210/K_12=495; N4(P_q) bate C-074 nas 7 escalas Paley; reproducao de
  k=3 bit-exata contra exp07/exp09). `δ_4(TCG_n)` = 0,828-0,859 (vs `δ_3`
  0,938-0,952; deficit relativo ~2,8x maior, estavel nas 7 escalas).
  `δ_4(Paley_q)` = 0,880 a 0,996, **nunca 1,0000** como em k=3. Contraste
  TCG-vs-Paley **colapsa**: 436x (k=3,q=53) -> 4,6x (k=4); mesmo em q=389,
  1802x -> 27,8x. Em q=29,53 a separacao e de apenas 1,4σ/0,98σ por seed —
  so a media de 20 seeds separa, registrado explicitamente na nota. Nenhum
  ajuste de curva feito (LT-007), nenhuma forma fechada perseguida, null
  inalterado. Nota recomenda **explorar mais** (nao propor ainda): a
  pergunta pre-registravel seria se `|δ_4(P_q)-1|` decai a 0 ou satura em
  c>0, com holdout e controle de mistura do null. Nenhum arquivo protegido
  tocado (verificado por mtime); nenhuma promocao; nenhum veredito rodado.
Briefing B-002 cumprido na integra; instrucoes originais em
`pesquisa/lab/briefings/B-002-k4-duas-familias-com-orcamento.md`.

**T-001** — exploracao, referencia B-001, encerrada `falhou (timeout)`.
Reivindicada em 2026-07-26T20:24:19-03:00, nunca fechada; encontrada ainda "em
execucao" ha >6h no despertar de 2026-07-27T18:58 UTC-3 do executor, que a
marcou falhou (timeout) pelo Passo 1 da SKILL. **Nenhum artefato entregue** —
nem nota em `pesquisa/lab/notas/`, nem parcial em `pesquisa/lab/scratch/`.
Processada pelo diretor em 2026-07-27: conta como **1 tentativa do Artigo 6.3**
(protocolo, regra de coordenacao 2), causa provavel diagnosticada (custo
`O(q^4)` da contagem K4 ingenua em `q=389`, ~10^11 operacoes no total) e linha
redespachada como T-002/B-002 com orcamento de custo e checkpoint.

## Primeiro passo sugerido ao proximo diretor

Depende do que a **N-005** trouxer. As bifurcacoes ficam decididas de antemao, para
que o proximo ciclo nao reabra o julgamento — foi o que funcionou nos quatro ciclos
anteriores. **A escada `R`/`F` do B-006 tem quatro combinacoes e todas estao cobertas
abaixo**, inclusive a incoerente:

1. **Itens 1 e 3: `tcgDentroDaFaixa_k = true` nos DOIS ensembles** (`R` e `F`), na maioria
   das celulas, com `|zTriagem_k| < 2` → **SEM RESIDUO. E o desfecho de maior
   consequencia, e o mais provavel** (ver "Fraqueza" do B-006: a heuristica CRT preve que
   a divisibilidade seja indistinguivel de sorteio com margens fixas **em primeira
   ordem**). Leitura obrigatoria: o deficit do `TCG_n` e **combinatoria de incidencia**,
   nao aritmetica, e a linha `δ_k` **deixa de ter alegacao aritmetica a fazer**. Isso
   **nao invalida numero nenhum** do lab — os `δ_k` continuam corretos e reproduziveis; o
   que cai e o significado. Acao do proximo diretor: registrar no `LOG_PESQUISA.md`,
   **arquivar a linha `δ_k` como alegacao aritmetica** (Artigo 6.4 — a N-004 vence em 3
   ciclos), e **escalar ao dono** se a leitura implicar encerrar o unico ramo vivo, porque
   isso e decisao de escopo do lab e nao de direcao de ciclo. **NAO** despachar proposta.
2. **Item 1 fora da faixa, item 3 DENTRO** (`|zTriagem_k(R)| > 2`, `tcgDentroDaFaixa_k(F)
   = true`) → **o residuo e a VIABILIDADE DE PRODUTO**, isto e, o fato de que todo inteiro
   `<= n` tem radical `<= n`. E restricao de tamanho, nao estrutura multiplicativa fina.
   **PROIBIDO chamar isso de "aritmetica" sem qualificador** — e a mesma classe de erro do
   item 12 do "O que NAO fazer". Acao: registrar com o nome exato do mecanismo; o dial de
   `G(n,m,p)` (adiado neste ciclo) passa a ser o proximo candidato natural, porque agora
   haveria algo definido para decompor.
3. **Itens 1 e 3 os DOIS fora da faixa**, com sinal consistente nas 4 escalas →
   **RESIDUO SOBREVIVE AO NULO MAIS FORTE.** E o **primeiro dado positivo do lab** que
   passa por um nulo que absorve a estrutura de incidencia inteira, e **o unico desfecho
   que abre caminho para a `IPR-P-002`**. Condicoes que ja estao satisfeitas: o zero da
   estatistica esta medido (N-004 item 1), o TCG tem dois nulls (N-003 item 4, Artigo 3.2
   na letra) e o holdout `n ∈ {80,100,120}` esta **intacto**. Antes de escrever a
   proposta: reler **LT-007** (features vs pontos — sao 4 escalas), **LT-010** (declarar
   em que `k`, e **nao** agregar celulas), e **LT-012** (a estatistica separa?). E o
   unico desfecho que autoriza gastar a tentativa restante do Artigo 6.3.
4. **Item 1 DENTRO e item 3 FORA** → **incoerente com a escada**, porque `F ⊂ R` em
   liberdade de sorteio. Isso e **bug de construtor**, nao resultado: **nao ler `δ_k`
   nenhum**, redespachar so o construtor com o `GT3` (`incidenciaReproduzTCG`) e o `GT4`
   (`margensPreservadas`) como ground truth. **Defeito FORMAL — nao conta como tentativa
   de merito** (protocolo, "Falha FORMAL nao conta como tentativa do Artigo 6.3").
5. **`GT3` (`incidenciaReproduzTCG`) falhou** → a matriz de incidencia nao reproduz o
   `TCG_n`, logo **nenhum numero do briefing vale**. Defeito FORMAL, redespachar o
   construtor. E a razao de o `GT3` abortar o script.
6. **Item 4 (`W`): `|zTriagem_k(W)|` muito maior que `|zTriagem_k(R)|`** → esta **medido**,
   dentro do proprio lab, que nulo fraco demais fabrica diferenca aparente — a `LT-004` em
   numeros. Registrar em `direcoes.md` ("Licoes de desenho"); **NAO** usar como evidencia
   a favor ou contra hipotese nenhuma, e **nao** promover.
7. **Portao de comparabilidade reprovado** (`densidadeMediaEnsemble` a mais de 5 % da
   `densidade(TCG_n)`) → a comparacao esta **confundida com densidade**, o defeito que a
   `COMP` ja custou uma vez (`N-003` §7). Ler os `δ_k` **so** com a ressalva declarada, e
   nao usar a triagem como decisiva naquela escala.

Em qualquer dos casos, conferir antes a secao **"O que NAO fazer"** do
`../LOG_PESQUISA.md`, hoje com 15 itens, e lembrar que **a tentativa restante do
Artigo 6.3 so deve ser gasta pelo desfecho 3**.

---

## [movido em 2026-08-02, ciclo 10 — 2a passada] Decisoes de direcao dos ciclos 4-8 e portoes do brain dos ciclos 4-7

Verbatim, sem reescrita (§43).

## ⚠️ Decisao de direcao de 2026-07-30 (ciclo 8) — o degrau intermediario confirma parte da atribuicao, mas o teto caiu de novo por literatura

**Chamado de emergencia do executor:** este ciclo foi disparado fora do despertar natural de
6h porque o executor (varredura horaria) encontrou T-007 `concluida` sem veredito/decisao do
diretor. Processado imediatamente, conforme protocolo.

A `N-006` foi **aceita integralmente** e sua recomendacao ("explorar mais") foi **acatada**.
Quatro consequencias, aplicadas neste ciclo:

1. **O ensemble `M` (casa `nUniversais` exatamente + quase toda a densidade, SEM viabilidade
   de produto) fica FORA da faixa em 10/12 celulas** (`zTriagem_k` = +1,567 a +2,861, sinal
   positivo em 12/12), contra `F` dentro em 12/12. **Ordenacao estrita `z(R) > z(M) > z(F)`
   em 12/12 celulas** — satisfaz a `LT-015` pela primeira vez nesta linha (a variavel nomeada
   como mecanismo ORDENA o efeito, nao so contrasta dois pontos).
2. **A atribuicao fica PARCIAL, e isto e medida, nao cautela.** O `M` desconfunde (ii)
   `nUniversais` e (iii) densidade do (i) viabilidade de produto — mas NAO desconfunde (iv)
   `cvGraus` (fica a 3,06-5,04% relativos do `TCG_n`, contra 1,78-2,60% do `F`, cerca de
   metade do caminho). O "fora" do `M` portanto **nao distingue** (i) de (iv).
3. **Achado que baixa o teto de recompensa de novo, por FONTE PRIMARIA (Artigo 5, item 4 do
   Passo 5 do diretor):** o NUMERADOR de `δ_k` (`N_k(TCG_n)`) ja e formula fechada publicada
   — produto de Euler `A_k` de **L. Toth (2002)**, e ja estava citado no proprio codigo do
   lab (`codigo/exp03_euler_product_dk.js`) desde antes deste ciclo. Isso significa que
   **todo o residuo possivel vive no DENOMINADOR** (contagem de clique do null de swap
   grau-preservado). **Correcao ao processar a nota, antes de despachar B-008:** a `N-006`
   tratou o candidato de literatura do denominador (Greenhill-Isaev-McKay, arXiv:1801.09813)
   como nao conferido, mas esse artigo **ja foi lido, citado verbatim e medido contra o
   `TCG_n` pelo proprio lab em 28-29/jul** (`L-002`/`N-003`, formalizado em `OP-037` do
   `brain/ROADMAP.md`) — e o resultado ja e negativo: a condicao (1.2) exige
   `‖Δ‖_∞ ≤ n^{1/2+ε}` e o `TCG_n` mede `(grauMax-grauMedio)/n` = 0,351-0,372 (nao
   decrescente) contra o teto 0,183-0,129 que a condicao pede. **Este paper nao cobre o
   regime do `TCG_n`, e isso ja estava registrado — nao precisava ser re-perguntado.** O que
   genuinamente falta e uma extensao mais recente, arXiv:2510.24276 (arestas proibidas), que
   `OP-037` nao examinou. `ROADMAP.md` (`OP-037`, `OP-041`) atualizado neste ciclo com esta
   ligacao entre a `N-006` e o achado ja registrado.
4. **O desfecho que destravaria a `IPR-P-002` (`R` fora E `F` fora) CONTINUA nao ocorrendo.**
   `F` permanece dentro em 12/12 no baseline e em 6/6 no braco longo (`100·`). Nenhuma
   proposta escrita; a tentativa restante do Artigo 6.3 continua nao gasta.

**Debito do Artigo 6.4 corrigido neste ciclo.** O preflight de 30/jul (`verificar-loop.js`)
sinalizou aviso: `N-003` estava aberta ha 3 notas posteriores (`N-004`, `N-005`, `N-006`) sem
`## Desfecho` preenchido, apesar de seu conteudo ja estar redirecionado desde o ciclo 5 —
violacao acumulada de "emitir briefing novo nao fecha a nota anterior" que os ciclos 5-7 nao
corrigiram. **Arquivada nesta rodada** com motivo completo no proprio arquivo da nota
(`N-003-celula-vazia-do-D001-e-segundo-null-do-TCG.md`). `N-004` e `N-005` continuam
legitimamente abertas (2 e 1 notas posteriores — dentro da validade de 3, mesmo tratamento
dado a elas nos ciclos 6 e 7).

**B-008 despachado** executando uma versao CORRIGIDA da Pergunta 0 da `N-006`: o paper-base
(Greenhill-Isaev-McKay, arXiv:1801.09813) ja foi conferido e ja fechou negativo (acima); o
item 0 do B-008 verifica **so** a extensao mais recente (arXiv:2510.24276, custo ZERO de
computacao) antes de qualquer computacao nova, com a Pergunta 1 (braco longo condicional do
`F`, so se a extensao tambem der "nao cobre") como item sequenciado. **Nota de correcao de
processo:** o `B-007` estava sem a secao "Achado nao previsto" (exigida desde 30/jul);
corrigido no `B-008`, sem necessidade de retrabalho na
`N-006` (a secao e aditiva).

**Transferencia entre frentes (AGENTS.md §15 / protocolo "Memoria entre labs"), avaliada por
escrito, como exige o Passo 6:** a estrutura abstrata deste ciclo — "antes de gastar um ciclo
de computacao, verificar se o DENOMINADOR de uma razao candidata (nao so o numerador) ja e
literatura fechada" — **nao se aplica diretamente** a `STV` nem a `MER` neste momento. `STV`
trabalha com contagens de clique em grafos de Paley via somas de caracteres (Frobenius,
Legendre), onde numerador E denominador ja tem tratamento fechado proprio do lab (nao ha
"null de swap" la); `MER` mede residuo de Mertens contra modelos nulos parametricos simples
(nao ha razao numerador/denominador com literatura assintotica separada). Registrado que
avaliei e por que nao transfere — nao e "nao avaliar".

**Achado nao previsto (da `N-006`), endereçado por escrito:** a nota nao tinha secao formal
"Achado nao previsto" (gap de template corrigido acima), mas o achado mais forte fora das
bifurcacoes pre-decididas do `B-007` e o item 3 acima (numerador ja e Toth 2002) — **acatado**
integralmente: e o que motiva o item 0 do `B-008` ser literatura, nao computacao.

**Nota de coordenacao (concorrencia real, nao hipotetica):** ao editar este arquivo, uma
secao "DECISAO DE ESCOPO" apareceu no topo (inserida por outro processo — a `constituicao.md`
foi bumped para v2.1.0 no mesmo intervalo, aprovacao do dono, `_autoavaliacao/
REGISTRO-MUDANCAS.md` `MU-003`), impondo um teto de **3 ciclos nao-ociosos a partir de 30/jul**
para a linha `δ_k` produzir `IPR-P-002` ou ser arquivada, com ordem fechada: (1) extensao
bibliografica → (2) pre-parecer → (3) conserto/arquivamento. **Coincide** com a correcao que
eu ja tinha feito de forma independente sobre o `OP-037` (boa validacao cruzada), mas
**diverge** do meu rascunho original de item 1 do `B-008` (que planejava braco longo
computacional do `F` como fallback). **Corrigi o `B-008` e o `T-008` para seguir o plano do
dono** (item 1 agora e esboco para pre-parecer, nao computacao) antes de encerrar este ciclo.
Nenhuma colisao de escrita ocorreu na secao "Tarefa delegada" (o outro processo escreveu
antes de "Onde este lab esta"; eu escrevi depois) — verificado linha a linha apos os dois
conjuntos de edicoes.

A `N-005` foi **aceita integralmente** e sua recomendacao ("explorar mais") foi
**acatada**, com o **conteudo redirecionado** (item 11 do "O que NAO fazer"). Cinco
consequencias, aplicadas neste ciclo:

1. **A triagem `LT-012` do lado TCG esta FEITA, e ela devolveu o desfecho que o briefing
   considerava improvavel.** O `TCG_n` fica **fora** da faixa de 20 realizacoes do
   ensemble `R` em **12/12** celulas (4 escalas × k=3,4,5), `zTriagem_k` = **+2,159 a
   +4,295**, **sinal positivo em 12/12** — o deficit do `TCG_n` **nao** e o de um sistema
   de conjuntos generico com a **mesma matriz de incidencia** (as duas margens exatas,
   posicionalmente). **Direcao registrada porque ninguem a previu:** o `TCG_n` tem deficit
   **MENOR** que o do ensemble de mesmas margens.
2. **O residuo cai dentro da faixa do nulo mais forte.** Ensemble `F` (`R` + `∏ primos <=
   n`): `tcgDentroDaFaixa_k = true` em **12/12**, `|zTriagem_k|` = 0,826-1,539. A escada do
   briefing tem uma leitura unica para o par (fora, dentro), e o executor a entregou sem
   reescreve-la: *"o residuo e a viabilidade de produto — restricao de tamanho, NAO
   estrutura multiplicativa fina"*. **A proibicao de chamar isso de "aritmetica" sem
   qualificador continua valendo e foi carregada para o `B-007`.** O caso incoerente
   (`R` dentro + `F` fora ⟹ bug de construtor) **nao** ocorreu.
3. **O desfecho que destravaria a `IPR-P-002` (`R` fora E `F` fora) NAO ocorreu.**
   Nenhuma proposta foi escrita e **a tentativa restante do Artigo 6.3 continua nao
   gasta**. Despachar proposta hoje seria devolucao garantida: a revisao adversarial a
   mataria com a §7.3 da propria nota.
4. **`L-004` transcrita para `direcoes.md`** (o executor de exploracao nao escreve naquele
   arquivo, e a nota pediu a transcricao com todas as letras). Dois achados que **baixam o
   teto de recompensa do lab** e ficam registrados antes de qualquer gasto futuro:
   **Ryser (1957)** e a fonte canonica do swap bipartido de margens fixas (o metodo e
   padrao ⟹ **nenhum numero do `B-006` e candidato a "metodo novo"**), e **Erdos-Kac
   (1940)** e o enunciado publicado da 1a ordem (⟹ todo o acordo de 1a ordem entre `TCG_n`
   e `R` — densidade a 1,05-2,86 %, `cvOmega` coincidente — **e literatura, nao achado**;
   so o residuo de 2a ordem e conteudo possivel).
5. **O que este ciclo mandou medir, e por que nao e o que a nota sugeriu.** A `N-005` §13
   nomeou como lacuna um ensemble intermediario entre `R` e `F`. **Acatado** — e o item 2
   do `B-007` (ensemble `M`: `nUniversais` casado por construcao, **sem** restricao de
   produto), porque `F` restaura **quatro** coisas ao mesmo tempo ((i) viabilidade,
   (ii) `nUniversais` **exato** 5/5/7/8 em 80/80, (iii) densidade a <= 0,72 %,
   (iv) `cvGraus` a 1,78-2,60 %) e o "dentro" nao isola nenhuma delas. **Mas o ciclo
   acrescentou dois itens que a nota nao pediu e que vem ANTES por valor:** (a) o
   **diagnostico de deslocamento e mistura** — a cadeia de `F` rejeita 0,65-0,82 trocas por
   troca aceita, e se ela mal se move as realizacoes ficam perto do proprio `B(n)`, o que
   tornaria "o `TCG_n` cai dentro da faixa de `F`" **quase tautologico**; (b) a pergunta de
   **irredutibilidade** — Ryser garante conectividade do espaco **sem** restricao, e nem o
   `B-006` nem eu tinhamos notado que `F` e `M` restringem, podendo desconectar o
   subespaco. Se (a) ou (b) der contra, a leitura do ciclo anterior perde valor probatorio
   — e descobrir isso agora custa minutos.

**O que este ciclo NAO fez, e por que:** nao promoveu nada (`hipoteses.md` e `avancos.md`
intocados — faixa contaminada nao promove), nao escreveu proposta (bifurcacao ausente,
item 3 acima), nao rodou nenhum script de experimento (regra de ouro — so o preflight),
nao autorizou faixa nova nenhuma (holdout `n ∈ {80,100,120}` **intacto**), nao tocou o
`STV` nem o `MER` (um lab por despertar).

## ⚠️ Decisão de direção de 2026-07-29 (ciclo 6) — a célula do `D-001` está preenchida, e a resposta retira a leitura publicável do lab

A `N-004` foi **aceita integralmente** e sua recomendação ("explorar mais") foi
**acatada**, com o **conteúdo redirecionado** (o item 11 do "O que NÃO fazer" existe para
isto: nota de exploração não é decisão de direção). Quatro consequências, aplicadas neste
ciclo:

1. **O zero de `δ_k` está MEDIDO e no lugar — e isso valida quatro ciclos de números em
   vez de corrigi-los.** `⟨δ_k⟩` de uma realização do null de swap medida contra um null
   fresco fica a **≤ 1,00 erro-padrão da média** de 1 em **12/12 células**
   (`n ∈ {30,40,50,60}` × k=3,4,5; máximo `|desvioEmErrosPadrao_k| = 0,998`). A
   **bifurcação 1 do ciclo anterior NÃO disparou**: nenhum `δ_k` já reportado pelo lab
   precisa de deslocamento corretivo. O viés é `+6,4·10⁻³` no pior caso, positivo em
   12/12, e vai na direção que **aumentaria** os déficits — registrado como número, não
   interpretado.
2. **A célula "regular + exclusão" do `D-001` está PREENCHIDA, por construção, e a
   resposta é a que o lab não queria.** `K(P,2)` passou o portão com `cvGraus = 0`
   **exato** e `grauRegularOK = true` em 4/4 escalas — a primeira família do lab a passar
   o portão que `INT` e `COMP` reprovaram em 8/8 — e tem `δ_k < 1` com separação de
   **17,7 a 51,9 σ** em k=3,4 e **15,4 a 44,7 σ** em k=5. **Disparou a bifurcação 2:
   "Explicação B viável"** — exclusão dura **sozinha**, sem heterogeneidade nenhuma,
   produz déficit. A frase *"o déficit `δ` é assinatura de heterogeneidade aritmética de
   graus"* (Exp09) **deixa de poder ser enunciada sem qualificador**; o item 12 do
   "O que NÃO fazer" foi atualizado com a medida. **Nenhum número do lab é invalidado —
   muda o que eles podem significar.**
3. **`cvGraus` não ordena o déficit, e agora há um par casado em densidade que mostra
   isso.** Disparou a **bifurcação 5**: `δ₃(K(11,3)) = 0,5455` (ρ = 0,342,
   `cvGraus = 0`) contra `δ₃(COMP[40,80]) = 0,6133` (ρ = 0,331, `cvGraus = 0,632`) — mesma
   ordem, e o **regular tem o déficit MAIOR**. O `δ₄` da `COMP` (0,126–0,187), que era "o
   maior efeito do lab", sai da lista de resultados interessantes. Registrado como
   observação (as famílias diferem também em `|V|`, 165 contra 31); **não promovido**.
4. **A bifurcação 3 — a ÚNICA que destravaria a `IPR-P-002` — NÃO ocorreu.** Ela exigia
   `δ_k(K(P,2)) ≈ 1`. Nenhuma proposta foi escrita, e **a tentativa restante do Artigo 6.3
   continua não gasta.** Despachar proposta hoje seria devolução garantida na revisão
   adversarial, pelo argumento do próprio item 2 acima.

**Bifurcação 6 também disparou, e é menor:** `N₅(COMP[61,122]) = 336 > 0` e
`maiorKComN_kPositivo = 5` — a predição pré-registrada bateu no ponto de transição
aritmético previsto (`ω(COMP[n,2n]) ≤ π(√(2n))`, `π(√122) = 5`). **É um ponto**, não foi
extrapolado, e a generalização segue sendo do curador (`OP-038`).

**O que este ciclo redirecionou, e por quê.** A `N-004` §13 recomendou como lacuna um
**dial de força de exclusão a densidade fixa** (via `G(n,m,p)`, porta bibliográfica já
achada na `L-003` b). **Adiado.** O dial serve para *decompor* o déficit do `TCG_n`; mas
o lab nunca testou se **há** algo do `TCG_n` a decompor além da combinatória de
incidência. O `TCG_n` **é** um grafo de disjunção (vértice `i` ↔ conjunto de primos que
dividem `i`), e toda a aritmética dele está em **qual primo cai em qual inteiro**. A
triagem `LT-012` — trocar exatamente isso por sorteio, mantendo as duas margens da matriz
de incidência — é mais barata, vem antes, e é o controle que **encerrou o ramo Paley em
17,9 s** e que o lab **nunca fez no lado TCG**. Despachado como `B-006`, com escada de
três ensembles (`W` fraco / `R` correto / `F` com viabilidade de produto) e leitura
pré-declarada por célula. **Este briefing não abre faixa limpa nenhuma** — só usa
`TCG_n`, `n ≤ 60`, já contaminada.

## ⚠️ Decisão de direção de 2026-07-29 (ciclo 5) — o ramo Paley acabou por medida, e a célula do `D-001` só se preenche por construção

A `N-003` foi **aceita integralmente** e sua recomendação ("explorar mais, no TCG,
atacando a célula por construção sintética") foi **acatada**. Três consequências,
aplicadas neste ciclo:

1. **O ramo Paley está encerrado por medida do próprio lab, não só pela
   literatura.** O item 1 da `N-003` mediu o circulante regular aleatório **como
   grafo REAL** contra o null de swap: o ensemble **não tem déficit** (⟨δ₃⟩=1,002,
   ⟨δ₄⟩=1,043, ⟨δ₅⟩=1,213 em q=101, todos ≥1), e `P_101`/`P_149` caem **dentro** da
   faixa dele em **6/6 células** (0,05–1,17 σ). Ou seja `δ_k` **não separa** `P_q` de
   um circulante genérico em k=4,5. **Os números `δ₄(P_101)=0,942` e
   `δ₅(P_101)=0,647` da `N-002` ficam rebaixados a ruído de ensemble** em qualquer
   texto futuro — correção registrada no `LOG_PESQUISA.md`. Nenhum item do `B-005`
   toca Paley.
2. **O recorte aritmético do domínio está esgotado como caminho para o `D-001`.**
   `INT[n,2n]` e `COMP[n,2n]` reprovaram o portão de `cvGraus` em **8/8** células, por
   mecanismos **opostos** (INT ganha universais, `nUniversais = π(2n)−π(n)` **exato**
   em 4/4 escalas; COMP ganha párias de grau 1–3). A célula "regular + exclusão"
   **continua vazia** e os `δ_k` dessas famílias **não** a leem. O `B-005` a ataca por
   **construção**: grafo de Kneser `K(P,r)`, vértice-transitivo (`cvGraus = 0`
   exatamente) e com exclusão dura por definição.
3. **O TCG tem dois nulos e isso NÃO foi contado como segunda evidência
   independente.** O β canônico dá déficit 16,9–18,8 % maior que o swap
   microcanônico em n ∈ {40,50,60}; a `L-002` mostrou que a diferença é
   não-equivalência de ensembles provada (Squartini et al., PRL 115, 268701 (2015)),
   não bug. O Artigo 3.2 está satisfeito **na letra**; a própria nota declara que
   canônico-vs-microcanônico não é aritmética-vs-acaso, e essa ressalva foi mantida.

**Buraco novo que este ciclo nomeou e mandou medir:** o lab nunca mediu **o zero da
própria estatística**. Toda leitura sua supõe que `δ_k = 1` quando não há sinal, e a
suposição é testável de graça — item 1 do `B-005`, que mede uma realização do null de
swap **como grafo real** contra um null fresco de seeds disjuntos.

## ⚠️ Decisão de direção de 2026-07-28 (ciclo 4) — o ramo Paley está fechado como pesquisa

O item 2 da `N-002` (levantamento `L-001`, fonte primária lida em PDF) achou o
corolário que o `B-003` mandou procurar: **`δ_k(P_q) → 1` para todo `k` fixo é
consequência conhecida de quasialeatoriedade** — lista de equivalências de
Chung–Graham–Wilson (Combinatorica 9 (1989) 345–362), propriedade `P1(l)`,
reproduzida como Teorema 2.6 do survey Krivelevich–Sudakov (`arXiv:math/0503745`),
mais o Teorema 4.10 (Alon) para `(n,d,λ)`-grafos, que em `P_q` com `H=K_k` dá o
limiar `q ≫ 4^{k−2}`. E o **denominador** tem assintótica conhecida na faixa em que
`P_q` cai: Greenhill–Isaev–McKay, CPC 30 (2021) 460–497 (`d_j = λn + O(n^{1/2+ε})`,
`λ = 1/2`).

Consequência aplicada, sem negociação (bifurcação 2 já estava decidida no ciclo
anterior, exatamente para não reabrir julgamento agora):

1. **`IPR-P-001` RETIRADA** — a pergunta "`|δ₄(P_q)−1|` decai ou satura?" tem
   resposta "decai" por teorema. Confirmá-la seria validação numérica da
   literatura (Artigo 5.3), nunca descoberta, e gastaria a **última** tentativa do
   Artigo 6.3 da linha. Registro em `propostas/fila.md`;
2. **o ramo TCG é o que sobra, e sobra fortalecido** — o item 1 da `N-002` mostrou
   que o déficit do TCG **não é artefato de mistura** (drift de `δ₄` entre `20·m` e
   `400·m` = 4,58·10⁻⁴, **0,29 % do déficit**, abaixo do erro-padrão da média), e a
   faixa de graus do TCG está **fora** da cobertura de Greenhill–Isaev–McKay
   (`φ(n)/n` varia ~0,3–1, desvio `Θ(n)` contra `O(n^{1/2+ε})`);
3. **a leitura publicável do lab está sob suspeita e não foi promovida.** O
   contraste que sustenta *"δ discrimina heterogeneidade aritmética"* cai de
   **436× (k=3) → 4,6× (k=4) → 1,9× (k=5)** e **se inverte** em `q=101` (0,79×,
   Paley com déficit MAIOR que o TCG). Nada disso entrou em `hipoteses.md` nem em
   `avancos.md` — faixa contaminada não promove.

## ⚠️ Portao do brain (ciclo do diretor, 2026-07-29, ciclo 7)

Consultados `STATE.md`, `RETRACTIONS.md` (R-01..R-13) e `REGISTRY.md` por **termos
tecnicos exatos** (LT-008), escolhidos pelos objetos **novos** do B-007:
`Erdos`/`Kac`, `Ryser`, `marge`, `conting`, `incid`, `bipartid`, `radical`, `universal`,
`viabil`, `log log`/`ln ln`, `aditiv`, `omega`/`ω(`, alem de `coprimalidade`, `coprime`,
`clique`, `disjun`, `sistema de conjuntos`, `Kneser`, `swap`, `null`/`nulo`.

**Duas colisoes de vocabulario novas, achadas e desambiguadas:**

1. **`ln ln` aparece 1× e e `C-044`** — 4 leis termodinamicas primoriais, `H·T ~
   (ln ln X)²` **apos a retratacao parcial R-12** (o expoente 3 estava errado). E
   **objeto diferente** do `log log n` de Erdos-Kac (variancia de `ω(N)` sobre `{1..n}`).
   Registrado para que um ciclo futuro nao cruze os dois. **R-12 nao e reutilizada aqui —
   nada deste lab depende dela.**
2. **`universal` aparece 1× e e `C-011`** (`K_crit(R)=4, K_crit(N)=3, Δ=1 universal`,
   transicao NP×CM) — **nao** e vertice universal de grafo.

**Ausencias registradas (§17):** **zero** ocorrencias de `Erdos`/`Kac` como teorema de
funcao aditiva, `Ryser` (0), `marge` (0), `conting` (0), `incid` (0), `radical` (0),
`viabil` (0), `Kneser` (0), `disjun` (0), `sistema de conjuntos` (0). Mantidas validas as
desambiguacoes dos ciclos 5 e 6: `swap` (`C-078`/`C-080`) e edicao deterministica de
aresta em Paley; `bipartid` (`C-091`) e fatoracao de `C(2n,n)` em dois fatores inteiros.

**Nada retratado e reutilizado** e **nada confirmado e re-pesquisado.** `C-100`/`C-101`/
`C-105` seguem sendo o precedente interno mais proximo (mesmo grafo, observavel diferente:
espectro), citados como tal e **nao** re-medidos.

**Teto de recompensa declarado ANTES de gastar o slot (Artigo 5.3), e ele BAIXOU neste
ciclo — por fonte, nao por cautela.** A `L-004` (b) fixou o metodo como padrao (Ryser
1957) e a `L-004` (d) fixou a 1a ordem como literatura (Erdos-Kac 1940). Logo: nenhum
numero de 1a ordem e achado, nenhum aspecto do metodo e novo, e **o unico conteudo
possivel do lab nesta linha e o residuo de 2a ordem mais a atribuicao dele**. O item 3 do
`B-007` existe para fechar tambem esse resto (correlacoes de ordem superior, modelo de
Kubilius) **antes** da leitura.

## ⚠️ Portão do brain (ciclo do diretor, 2026-07-29, ciclo 6)

Consultados `STATE.md`, `RETRACTIONS.md` (R-01..R-13) e `REGISTRY.md` por **termos
técnicos exatos** (LT-008), escolhidos pelos objetos **novos** do B-006:
`incidenc`/`incidên`, `bipartid`, `radical`, `ω(`/`omega`, `set system`, `sistema de
conjuntos`, `rótulo`/`rotulo`, `configuration model`, `divisor`, `swap`, `null`/`nulo`,
além de `Kneser`, `exclus`, `regular`, `coprimalidade`, `coprime`, `clique`, `grafo`.

**Duas colisões de vocabulário achadas e desambiguadas — é o valor deste portão:**

1. **`swap` aparece 2× no REGISTRY, e em nenhuma delas é o nosso swap.** `C-078` (padrão
   P1: "1 swap quebra `ω`") e `C-080` (atualização incremental do polinômio de cliques,
   `O(p³)`/swap) tratam de **edição determinística de uma aresta em grafo de Paley**, não
   do double-edge swap grau-preservado de Maslov–Sneppen usado como ensemble nulo.
   Mesma palavra, objetos diferentes.
2. **`bipartid` aparece 2×, e é `C-091`** — *fatoração bipartida de `C(2n,n)` = `A_n B_n`*,
   decomposição de um inteiro em dois fatores. **Não** é grafo bipartido nem matriz de
   incidência. Não é precedente do swap bipartido do B-006.

**Ausências registradas (§17):** **zero** ocorrências de `incidenc` (0), `radical` (0),
`set system` (0), `sistema de conjuntos` (0), `rótulo`/`rotulo` (0),
`configuration model` (0), `divisor` (0), `null`/`nulo` (0), `Kneser` (0), `exclus` (0),
`regular` (0). `ω(`/`omega` aparece 4× (todas `ω(P_p)`, número de clique de Paley —
`C-076`/`C-078`/`C-083` e "próximos passos" de F-03) e `coprimalidade` 4× (todas
espectro, `C-100`/`C-101`).

**Nada retratado é reutilizado** e **nada confirmado é re-pesquisado.** `C-100`/`C-101`/
`C-105` seguem sendo o precedente interno mais próximo (mesmo grafo, observável
diferente: espectro).

**Teto de recompensa declarado ANTES de gastar o slot (Artigo 5.3):** o ensemble do B-006
é, em estrutura, um **configuration model bipartido** — técnica **padrão** de análise de
redes. **Nenhum número do B-006 é candidato a "método novo"**; o que pode ser novo é
exclusivamente o *resultado* (o `TCG_n` difere ou não de um sistema de conjuntos genérico
de mesma incidência). O item 2 do briefing existe para fechar esse teto **antes** da
leitura. Declarado no briefing para o executor não descobrir depois.

## ⚠️ Portão do brain (ciclo do diretor, 2026-07-29, ciclo 5)

Consultados `STATE.md`, `RETRACTIONS.md` (R-01..R-13) e `REGISTRY.md` por **termos
técnicos exatos** (LT-008), com os termos que os objetos **novos** do B-005 exigem:
`Kneser`, `intersec`, `hipergrafo`/`hypergraph`, `sintétic`, `bloco`/`block design`,
`Steiner`, `Latin`, `regular`, `exclus`, `sequência de graus`, `circulante`,
`cvGraus`.

**Ausências registradas (§17):** **zero** ocorrências de `Kneser`, `intersec`,
`hipergrafo`, `sintétic`, `block design`/`Steiner`/`Latin`, `regular`, `exclus`,
`circulante`, `cvGraus` e `sequência de graus` no `REGISTRY.md`. `coprimalidade`
aparece 4× (todas espectro, `C-100`/`C-101`) e `clique` 12× (todas F-09, Paley).

**Nada retratado é reutilizado** e **nada confirmado é re-pesquisado.** `C-021`
(isomorfismo crivo↔clique) é adjacente conceitual sem quantidade compartilhada.

**Teto de recompensa declarado ANTES de gastar o slot (Artigo 5.3):** o grafo de
Kneser é objeto clássico; `N_k(K(P,2))` tem forma fechada elementar (emparelhamentos
parciais de `K_P`) e o denominador é coberto por Greenhill–Isaev–McKay, porque
`K(P,r)` é **exatamente regular** (`‖Δ‖_∞ = 0`) — a mesma faixa que cobre `P_q` e
exclui o TCG. **Nenhum número da família Kneser é candidato a descoberta deste lab.**
Ela entra como **objeto de controle** do `D-001`; o valor do item é decisional, não
numérico. Declarado no briefing para o executor não descobrir isso depois.

## ⚠️ Achado do portão do brain (ciclo do diretor, 2026-07-28, ciclo 4)

Consultados `STATE.md`, `RETRACTIONS.md` (R-01..R-13) e `REGISTRY.md` por **termos
técnicos exatos** (LT-008), com os termos **novos** que os objetos do B-004 exigem:
`[n,2n]`, `intervalo`, `Bertrand`, `d-regular`, `grafo aleatorio`, `circulante`,
`configuration model`, `livres de quadrados`, `squarefree`, `graphon`, `Greenhill`.

**Ausências registradas (§17 — não achar não prova originalidade):** zero
ocorrências de grafo de coprimalidade **restrito a intervalo** `[n,2n]`, de
**ensemble circulante regular aleatório**, e da razão `δ_k` sob qualquer notação.

**Adjacências que NÃO são precedente, registradas para um ciclo futuro não as
confundir:** `C-073`, `C-090`, `C-092`, `C-094` tratam de **densidade squarefree**
(trinomiais, binomiais, crivo) — densidades aritméticas, **não grafos**; não cobrem
"grafo de coprimalidade restrito a livres de quadrados", que é candidato do `D-002`.
`C-100`/`C-101`/`C-105` continuam sendo o precedente mais próximo (espectro do
mesmo grafo, observável diferente).

## ⚠️ Achado do portão do brain (ciclo do diretor, 2026-07-28) — segundo oráculo

Grep por termos técnicos exatos no `REGISTRY.md` (não só por tema — LT-008)
achou, um degrau acima do `C-074`:

**`C-075` (✅ CONFIRMADO, 24/mai/2026): fórmula fechada `c₅(P_p)` via Frobenius
de curvas de Legendre**, `c₅ = p(p−1)/40·c₃(Γ)` com `T₅ = Σχ(x)·a_x²`,
**147/147 primos** (p≤1997) com concordância inteira exata —
`labs_archive/ramsey_paley_clique/src/c5_final_verify.js`.

Ou seja: assim como `N₄(P_q)` (claim `C-074`), **`N₅(P_q)` também já é
quantidade confirmada do projeto.** Não é achado deste lab e não pode ser
reportada como tal. Entra no B-003 como **oráculo de ground truth** (§30) e, se
reportada, como "validação numérica de `C-075`" (Artigo 5.3). A novidade
possível continua sendo **só a razão** `δ_k = N_k/⟨N_k(null)⟩`.

⚠️ **Não confundir com R-13.** A retratação R-13 é do lab `STV` e diz respeito a
`c₅(Γ)`/`c₇` — objeto **diferente** (`Γ`, não `P_q`), retratado por erro
semântico. `C-075` (`c₅(P_p)`) está confirmado e não foi tocado por nenhuma das
13 retratações.

Também revisto: `C-076`…`C-083` (F-09 — `ω(P_p)`, lei dimensional
`R_k = 2^{k(k−2)/2}`, atualização incremental) tratam de cliques em Paley, mas
nenhum trata da **razão contra null grau-preservado**. `δ_k` como razão continua
ausente do REGISTRY — ausência registrada (§17: não achar não prova
originalidade).

## ⚠️ Achado do portão do brain (ciclo do diretor, 2026-07-27)

Consultados `brain/.research/STATE.md`, `brain/.research/RETRACTIONS.md`
(R-01..R-13) e `brain/REGISTRY.md` — este último com grep pelos **termos
técnicos exatos** e não só pelo tema (LT-008).

**`C-074` (✅ CONFIRMADO, 23/mai/2026): fórmula fechada `c₄(P_p)` via Somas de
Jacobi**, `c₄ = p·full_sum/1536`, verificada em 147 primos
(`labs_archive/ramsey_paley_clique/src/c4_corrected.js`). Ou seja: **a contagem
`N_4(Paley_q)` já é quantidade confirmada do projeto.** Não é achado deste lab e
não pode ser reportada como tal — entra como **oráculo de ground truth** (§30) e,
se reportada, como "validação numérica de C-074" (Artigo 5.3). A novidade
possível deste lab está só na **razão** `δ_4 = N_4/⟨N_4(null)⟩`, que não aparece
no REGISTRY sob nenhum dos termos buscados (ausência registrada; §17 — não achar
não prova originalidade).

Também confirmados e **adjacentes**: `C-100`/`C-101` (limite espectral e
estruturação espectral **do grafo de coprimalidade**, `λ₁/N → 0.67846226`,
energia `6/π²`). Mesmo grafo, observável diferente. Nenhuma das 13 retratações
toca coprimalidade, swap grau-preservado ou β-model.

O portão do B-001 (26/jul) viu a F-09, concluiu "formula fechada é pergunta
diferente" e **descartou** — em vez de notar que ela entrega um oráculo de graça.
Corrigido no B-002.

## Por que este lab é bom candidato ao loop

Ele já pratica, informalmente, o que a constituição exige: hipóteses registradas
**antes** do experimento (H5b–H5g em `hipoteses/`), critérios de morte
explícitos, e modelos nulos próprios (Maslov–Sneppen grau-preservado). O Exp04
foi uma refutação de predição pré-registrada, aceita sem reinterpretação — que é
exatamente o comportamento que o Artigo 2.3 protege.

**O que o loop acrescenta:** pré-registro legível por máquina + veredito
mecânico inapelável. Hoje as conclusões são julgadas por leitura; sob o loop,
uma proposta `IPR-P-NNN` teria bloco `criterios` escrito por revisor adversarial
em contexto limpo e o veredito sairia de script.



---

## [movido em 2026-08-02, ciclo 10] Tarefa T-009 (pre-parecer) — texto integral do despacho, PROCESSADA

## Tarefa delegada

- id: T-009
- tipo: pre-parecer
- referencia: o **esboco de 1 pagina** que esta DENTRO da nota
  `pesquisa/lab/notas/N-007-teto-de-literatura-do-denominador-arestas-proibidas.md`,
  secao "ESBOCO DE 1 PAGINA PARA `IPR-P-002`" (linhas ~296-362). **Nao existe arquivo de
  proposta e nao deve existir** — o esboco e o objeto da revisao.
- instrucoes: **Voce e o revisor adversarial, em contexto limpo, no modo pre-parecer do
  `_governanca/protocolo.md` passo 3b.** Leia a secao "ESBOCO DE 1 PAGINA PARA `IPR-P-002`"
  da `N-007` e responda **DUAS perguntas, e so essas duas**:
  **(1) este esboco seria DEVOLVIDO numa revisao adversarial? Por que?** — nomeie o defeito
  mais grave com o nome dele, e diga se ele e fatal ou corrigivel.
  **(2) qual e o MENOR conserto que o tornaria aprovavel?** — o menor, nao o melhor: se o
  conserto for "medir mais uma coisa", diga exatamente qual e por que ela e a menor.
  **PROIBIDO, e o executor que violar isso invalida o proprio parecer:** escrever bloco
  ```json criterios``` (Artigo 1.1 — quem propoe nao escreve criterio, e pre-parecer nao e
  revisao); aprovar ou reprovar formalmente; criar arquivo em `propostas/`; rodar QUALQUER
  computacao (esta tarefa e de leitura, custo zero, e a nota que ela revisa tambem foi);
  tocar `pesquisa/dados/` ou qualquer faixa limpa. A **faixa limpa `INT`/`COMP` com
  n ∈ {80,100,120} e o `TCG_n` com n > 60 continuam INTACTOS** e esta tarefa nao os abre.
  **Responda OBRIGATORIAMENTE, alem das duas perguntas, as tres que o proprio esboco faz no
  item (8):** (i) trocar o alvo de "`F` fora" para a ordenacao `z(R) > z(M) > z(F)` e
  legitimo ou e mover o gol depois do chute? (ii) o drift monotonico do `F` (−2,730 a −1,563
  erros-padrao da media, 4/6 celulas, `N-006` §4.2) mata a proposta sozinho? (iii) a ausencia
  de garantia de irredutibilidade sob restricao de padrao de linha (`N-006` §7a) mata a
  proposta sozinha?
  **E responda uma quarta, que e do diretor e nao do esboco:** o item (7) do esboco declara o
  teto de recompensa apoiado em "o denominador continua sem cobertura publicada". A propria
  `N-007` registra, no "Achado nao previsto (A)", um **terceiro** candidato de literatura
  **nao examinado** — Isaev-McKay, *"Asymptotic enumeration of graph factors by cumulant
  expansion"*, **arXiv:2508.18731** (26/ago/2025), cujo abstract reivindica *"dense graph …
  the variation in degrees can be very large"*, isto e, exatamente a conjuncao que os outros
  dois artigos excluem. **Pergunta:** o esboco e devolvivel **so por isso** — por declarar um
  teto que depende de uma referencia que ele mesmo nomeia e nao leu? E se sim, o menor
  conserto e ler o enunciado do teorema desse artigo **antes** de escrever a proposta, ou ha
  conserto menor (por exemplo, reescrever o item (7) para nao depender de ausencia de
  cobertura)? **Nao leia o artigo nesta tarefa** — a pergunta e sobre o desenho do esboco.
  **Declaracao de consulta ao brain (AGENTS.md §1), feita pelo diretor em 2026-08-01:**
  consultados `brain/.research/STATE.md`, `brain/.research/RETRACTIONS.md` (R-01..R-13) e
  `brain/REGISTRY.md`, com grep por `coprimal`, `clique`, `grau-preserv`, `degree sequence`,
  `Paley`, `δ_k`. **Nenhuma retratacao toca `δ_k`, o grafo de coprimalidade ou o null
  grau-preservado** — R-04 (`C_k = O(k)`) e objeto homonimo do lab `GRC`, sem relacao.
  **Nenhum claim confirmado cobre `δ_k`**: a fronteira F-09 tem os `c_k` de Paley (C-074,
  C-075), que sao contagem de cliques em Paley e nao razao real/nulo; F-03 tem coprimalidade
  espectral (P-005), objeto diferente. **`δ_k` nao aparece no REGISTRY sob nenhum nome** —
  ausencia registrada, que **nao** prova originalidade (§17, `LT-008`). O teto de recompensa
  da linha ja esta rebaixado por literatura em dois pontos, e isso e material da revisao: o
  **numerador** e formula fechada publicada (Toth 2002, produto de Euler `A_k`, ja citado em
  `codigo/exp03_euler_product_dk.js` linhas 8 e 11) e a 1ª ordem e Erdos-Kac 1940.
  **Licoes transferiveis vinculantes para este parecer:** `LT-001` (ajuste bom nao e
  evidencia), `LT-010` (contraste e especifico da ordem `k` — o esboco ja separa por celula,
  confira se mantem), `LT-011` (razao contra media de nulo assimetrico), `LT-012` (a
  estatistica separa?), `LT-015` (a variavel nomeada ORDENA o efeito?), `LT-016` (restricao
  arrasta varias invariantes juntas — e o defeito conhecido do ensemble `F`/`M`).
  **Onde gravar:** `pesquisa/lab/notas/PP-001-pre-parecer-esboco-ipr-p-002.md`. Nao e nota de
  exploracao e **nao** deve receber numero `N-NNN` (nao conta no Artigo 6.4).
  **Este pre-parecer NAO consome tentativa do Artigo 6.3** (protocolo 3b) e **nao** consome
  ciclo de exploracao.
- status: concluida
- resultado: pesquisa/lab/notas/PP-001-pre-parecer-esboco-ipr-p-002.md

---

## Ciclos 11–12 — `B-009`, `T-010`/`T-011` e arquivamento da linha `δ_k`

- `T-010` foi marcada como timeout pelo vigia, mas a auditoria do disco encontrou
  `B009-parcial.json` e `B009-run.log` completos. Foi reclassificada como falha
  formal de entrega, sem consumir tentativa científica (`LT-020`).
- `T-011` redigiu, sem computação nova, a nota
  `lab/notas/N-008-portao-de-literatura-e-alvo-de-mistura-convergido.md`.
- Em 2026-08-03 o diretor aceitou o desfecho C pré-registrado: o portão de
  literatura não cobre o regime, mas `tcgDentroDaFaixa_k(F) = true` para
  `k=3,4,5` no alvo de mistura convergido, conforme
  `lab/scratch/B009-alvo-convergido.js` e `B009-parcial.json`.
- Decisão: linha `δ_k` arquivada por medida como negativo limpo; `IPR-P-002` não
  aberta; tentativa restante do Artigo 6.3 não gasta; holdout intacto;
  `N-006`, `N-007` e `N-008` fechadas pelo Artigo 6.4.
- A tarefa viva foi esvaziada. O próximo ciclo do lab é passe de consolidação,
  sem delegação.

---


