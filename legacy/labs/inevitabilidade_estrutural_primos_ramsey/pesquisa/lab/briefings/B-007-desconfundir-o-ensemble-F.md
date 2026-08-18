# B-007. Desconfundir o ensemble `F`: a viabilidade de produto ou a estrutura de graus?

Emitido em: 2026-07-29 (ciclo 7 do diretor)
Tipo: **exploração** (não é confirmação; nada aqui promove nada)
Origem: `N-005` §7.3 (limitação declarada pelo próprio executor) e §13 item 3
Linha: **a mesma `δ_k`** — não é linha nova (Artigo 6.3; ver "Orçamento")
Nota esperada: `pesquisa/lab/notas/N-006-*.md`

---

## O que este briefing existe para decidir

A `N-005` fechou a escada do `B-006` sem uma única exceção: o `TCG_n` fica **fora** da
faixa do ensemble `R` (margens de incidência preservadas) em **12/12** células, com
`zTriagem_k` = +2,159 a +4,295, e **dentro** da faixa do ensemble `F` (`R` + `∏ primos ≤
n`) em **12/12**, com `|zTriagem_k|` = 0,826 a 1,539. A leitura obrigatória da tabela é
*"o resíduo é a viabilidade de produto — restrição de tamanho, não estrutura
multiplicativa fina"*, e o executor a entregou sem reescrevê-la, como devia.

**O executor também declarou, na §7.3, por que essa frase ainda não é uma atribuição
medida** — e a declaração está certa. Ao impor `∏ primos ≤ n`, o ensemble `F` restaura
**quatro** coisas ao mesmo tempo:

| # | o que `F` restaura | medido na `N-005` | `R` faz? |
|---|---|---|---|
| (i) | viabilidade de produto | `radicalMaximoEnsemble` cai de 1 001–10 387 para **exatamente** `radicalMaximoTCG` (30/39/47/59) | **não** |
| (ii) | `nUniversais` | **exato**: 5/5/7/8, mín = máx em 80/80 realizações | não (2,15–2,75) |
| (iii) | densidade | desvio relativo ≤ **0,72 %** | pior (1,05–2,86 %) |
| (iv) | `cvGraus` | 1,78–2,60 % relativos | pior (8,21–10,30 %) |

Logo o "dentro da faixa" do item 3 do `B-006` **não isola (i)**. Este briefing constrói o
degrau que falta e mede as duas coisas que decidem se a frase da escada sobrevive.

**Este briefing NÃO autoriza escrever proposta, NÃO gasta a tentativa restante do Artigo
6.3 e NÃO abre faixa limpa nenhuma.**

---

## Declaração de consulta ao brain (pré-condição — `AGENTS.md` §1, protocolo)

Consultados neste ciclo, na íntegra: `obsidian/brain/.research/STATE.md`,
`obsidian/brain/.research/RETRACTIONS.md` (R-01..R-13) e `obsidian/brain/REGISTRY.md`,
este último por **termos técnicos exatos** (LT-008) escolhidos pelos objetos **novos**
deste briefing: `Erdos`/`Kac`, `Ryser`, `marge`, `conting`, `incid`, `bipartid`,
`radical`, `universal`, `viabil`, `log log`/`ln ln`, `aditiv`, `omega`/`ω(`, além de
`coprimalidade`, `coprime`, `clique`, `disjun`, `sistema de conjuntos`, `Kneser`, `swap`,
`null`/`nulo`.

**Ausências registradas (§17 — não achar não prova originalidade):** zero ocorrências de
`Erdos`/`Kac` como teorema de função aditiva, `Ryser`, `marge`, `conting`, `incid`,
`radical`, `viabil`, `Kneser`, `disjun`, `sistema de conjuntos`. `ln ln` aparece **1×**
(`C-044`, 4 leis termodinâmicas primoriais — `H·T ~ (ln ln X)²` após a retratação parcial
**R-12**), e é **objeto diferente** (termodinâmica primorial, não distribuição de `ω(N)`
sobre `{1..n}`): registrado para que a colisão de vocabulário não confunda um ciclo
futuro. `universal` aparece **1×** (`C-011`, `Δ=1 universal` na transição NP×CM) — **não**
é vértice universal de grafo.

**Colisões já desambiguadas nos ciclos 5 e 6, mantidas válidas:** `swap` (`C-078`/`C-080`)
é **edição determinística de uma aresta em grafo de Paley**, não o double-edge swap como
ensemble nulo; `bipartid` (`C-091`) é **fatoração de `C(2n,n)` em dois fatores inteiros**,
não grafo bipartido nem matriz de incidência.

**Nada retratado é reutilizado** (nenhuma das 13 retratações toca coprimalidade, swap
grau-preservado, β-model ou contagem de clique em grafo de disjunção) e **nada confirmado
é re-pesquisado**. Precedente interno mais próximo, citado como tal e **não** re-medido:
`C-100`/`C-101`/`C-105` — espectro do **mesmo** grafo de coprimalidade (`λ₁/N →
0.67846226`, energia `6/π²`); **observável diferente**.

**Teto de recompensa declarado ANTES de gastar o slot (Artigo 5.3), e ele ficou mais baixo
que no ciclo anterior.** A `L-004` (d) estabeleceu que o **acordo de 1ª ordem** entre o
`TCG_n` e um sistema de conjuntos de mesmas margens é **Erdős–Kac (1940)** — literatura
desde antes do projeto. Portanto: (1) nada de 1ª ordem medido aqui é achado; (2) o único
conteúdo possível é o **resíduo de 2ª ordem** e a **atribuição** dele; (3) o próprio
método (swap bipartido de margens fixas) é padrão, com irredutibilidade por **Ryser
(1957)** — **nenhum número deste briefing é candidato a "método novo"**. O item 3 existe
justamente para fechar o teto do que sobra **antes** da leitura.

---

## Item 1 — DESLOCAMENTO E MISTURA DAS TRÊS CADEIAS (obrigatório; rode PRIMEIRO)

**Por que primeiro, e não é por ser barato:** se a cadeia restrita do `F` mal se move, as
realizações de `F` ficam perto do próprio `B(n)` — e "o `TCG_n` cai dentro da faixa de
`F`" seria **quase tautológico**, porque a faixa seria uma vizinhança do próprio objeto. A
`N-005` mediu **0,65–0,82 rejeições por troca aceita** só por viabilidade de produto, o
que torna a hipótese plausível e **não** a testa. Enquanto isto não estiver medido, a
leitura da escada do `B-006` não é interpretável — nem a favor, nem contra.

1. **Deslocamento, nas 4 escalas, para `R`, `F` e `M`** (o `M` é o do item 2; meça-o aqui
   quando ele existir): emitir `fracIncidenciasMudadas` = fração das incidências de `B(n)`
   que **diferem** na realização, por **comparação posicional** da matriz `pres` contra
   `base.pres` (não de multiconjunto), média ± σ e min/máx sobre as 20 realizações; mais
   `nIncidenciasMudadas` (**contagem absoluta**) e o total de incidências de `B(n)`
   (43/60/77/96 em n=30/40/50/60, conferidos na `N-005` §1.3).
2. **Drift de mistura em `n ∈ {30, 60}`** (só duas escalas, de propósito), para `R`, `F` e
   `M`: repetir a medição com `alvoSwapsBipartido` = **`100 ·` incidências** em vez de
   `20 ·`, **mesma família de seeds**, e emitir `driftDelta_k` = `deltaTriagemMedio_k(100·)
   − deltaTriagemMedio_k(20·)`, mais o mesmo drift em unidades de **erro-padrão da média**
   do braço `20·`. É a forma **exata** do item 1 da `N-002` (drift entre `20·m` e `400·m`
   no null de swap) — reusar a apresentação.

**Leitura declarada ANTES de rodar, por célula (LT-010), e ela vale para cada ensemble
separadamente:**

- `fracIncidenciasMudadas` de `F` **da mesma ordem** que a de `R` (digamos, ≥ ½ dela) e
  `driftDelta_k` **abaixo do erro-padrão da média** ⟹ a cadeia de `F` explora, o "dentro"
  da `N-005` **não** é sub-mistura, e a escada segue interpretável;
- `fracIncidenciasMudadas` de `F` **muito menor** que a de `R` (< ¼) **ou** `driftDelta_k`
  monotônico e acima de 2 erros-padrão ⟹ **a leitura da escada do `B-006` está
  comprometida por sub-mistura**; escrever isso em negrito, medir o item 2 assim mesmo, e
  **não** tratar nenhum "dentro da faixa" como resultado. Este desfecho **não** é falha da
  tarefa: é o achado.
- misto entre escalas ou entre ensembles ⟹ declarar **por célula** e **não agregar**.

Este item **não** exige contagem de clique nova além das já previstas; o custo dele é
cadeia de swap, que é a parte barata.

---

## Item 2 — ENSEMBLE `M`: universais e densidade casados, SEM viabilidade de produto (obrigatório; é a decisão deste briefing)

Construtor: **exatamente** o `swapBipartido` de `B006-triagem-incidencia.js` (linha 383),
com `restringirProduto = false` e **uma** restrição nova no lugar dela — rejeitar a troca
que **altere o número de vértices universais** do estado corrente. A cadeia parte de
`B(n)`, onde `nUniversais` **é** o do `TCG_n`, logo o invariante nasce casado e a
aceitação o mantém. Um vértice é universal quando **todo** primo que ele carrega tem
multiplicidade 1 na sua coluna (nenhum outro vértice o carrega) — e o vértice sem primo
nenhum é universal por vacuidade; o construtor pode manter esse booleano por vértice de
forma incremental, porque **cada troca mexe em exatamente duas linhas e duas colunas**.

**PORTÃO OBRIGATÓRIO, emitido ANTES de qualquer leitura de `δ`** — `TCG_n` e `M` na mesma
tabela, exatamente como a `N-005` §3.1 fez para `R`: `m`, `densidade`, `grauMedio`,
`grauMin`, `grauMax`, `cvGraus`, `nUniversais`, `cvOmega`, `radicalMaximoEnsemble`, mais
`desvioRelDensidade` e `comparacaoConfundidaComDensidade` (limiar de 5 %, o mesmo). E
**duas condições que decidem se o item vale**:

- `nUniversaisCasadoM` — `nUniversais` da realização **igual** ao do `TCG_n` em **20/20**
  realizações de **cada** escala. Se falhar, o construtor está errado: **PARE o item e
  diga**;
- `viabilidadeNaoRestauradaM` = `radicalMaximoEnsemble > n`. **Tem de ser `true`.** Se for
  `false`, o ensemble `M` colapsou sobre o `F` — ele não é um degrau intermediário, não
  desconfunde nada, e o item **PARA** e diz. (Esperado `true`: casar universais não impõe
  restrição de tamanho nenhuma sobre os vértices não universais.)

Depois do portão, medir contra o **null de swap grau-preservado pré-registrado e
INALTERADO** (`medirContraSwap`, linha 261 — 20 seeds `1009 + 7919·i`, alvo `20·m`
aceitos, offset `escala·104729`), com os papéis nomeados com estas palavras (LD-005): a
**realização de `M`** é o **grafo REAL**; o **swap grau-preservado** é o **null**; o
`TCG_n` entra **só como valor de referência**, medido pelo mesmo caminho de código.
Emitir a bateria padrão: `deltaTriagemMedio_k`, `deltaTriagemStd_k`, `deltaTriagemMin_k`,
`deltaTriagemMax_k`, `zTriagem_k`, `tcgDentroDaFaixa_k`, em `k = 3, 4, 5`, nas 4 escalas.

**LEITURA DECLARADA ANTES DE RODAR — e as duas saídas são informativas, o que é o ponto:**

| resultado de `M` | o que fica estabelecido | consequência para a frase da `N-005` |
|---|---|---|
| **fora** da faixa (como `R`), `|zTriagem_k| > 2`, sinal consistente | casar universais/densidade **não** fecha a faixa; o que fecha é a viabilidade de produto | a frase *"o resíduo é a viabilidade de produto"* ganha a atribuição que lhe faltava |
| **dentro** da faixa (como `F`), `|zTriagem_k| < 2` | o "dentro" do `F` é obtido **sem** restrição de tamanho nenhuma | a frase da `N-005` **não isola** viabilidade e tem de ser requalificada; o resíduo do item 1 do `B-006` é, em boa parte, estrutura de graus/universais |
| misto entre `k` ou entre escalas | leitura **por célula**; **não** agregar (LT-010) | nada se conclui globalmente; escrever a tabela |

**Ressalva que o executor deve carregar até o fim, e ela é minha:** se o portão mostrar que
`M` casa `nUniversais` mas **não** traz a densidade para a faixa do `F` (≤ ~1 % relativo),
então um "fora" de `M` **não** distingue (i) de (iii) — declare a leitura como **parcial
nesse eixo**, com o número da densidade ao lado, em vez de reivindicar a atribuição
inteira. Melhor um "desconfundi (ii), não desconfundi (iii)" escrito do que uma frase
limpa que a revisão adversarial derruba.

Sensibilidade obrigatória (LT-011 / LOG item 13): emitir `null_kMedian`, `delta_kMediana`
e `assimetriaNull_k` **ao lado**, como sensibilidade declarada. **O baseline
pré-registrado continua sendo `delta_k` pela MÉDIA e não muda.**

---

## Item 3 — LITERATURA (obrigatório; custo zero de computação; registrar como `L-005`)

Fontes **primárias** verificadas; marcar o que foi **lido** e o que é **ficha conferida,
conteúdo não lido**, exatamente como a `L-004` fez. Ausência também se registra (§17).

- **(a) A restrição quebra a irredutibilidade da cadeia?** O teorema do intercâmbio de
  **Ryser (1957)** garante que duas matrizes 0-1 com as **duas margens** iguais estão
  conectadas por intercâmbios 2×2 — mas isso é sobre o espaço **sem** restrição adicional.
  Sob restrição (`∏ primos ≤ n` no `F`, `nUniversais` fixo no `M`), o subespaço pode ficar
  **desconexo**, e aí a cadeia **não** amostra uniformemente o conjunto restrito. Há
  tratamento publicado? O vocabulário provável é **tabelas de contingência com zeros
  estruturais** (*structural zeros*), *restricted swap / switch Markov chains*, e
  amostragem por importância sequencial (Chen–Diaconis–Holmes–Liu). **Se a resposta for
  "pode desconectar e não há garantia", isso é uma limitação do `B-006` e deste briefing,
  e tem de ser escrita na nota como tal** — não como defeito de execução, mas como o que
  o método pode e não pode prometer.
- **(b)** Existe modelo publicado de **sistema de conjuntos aleatório com margens fixas
  mais restrição multiplicativa/de tamanho** (o que o `F` é)? Se existir, ele nomeia o
  ensemble e fixa mais um pedaço do teto.
- **(c) O resíduo de 2ª ordem já é literatura?** A `L-004` (d) fixou a 1ª ordem em
  Erdős–Kac. A pergunta que sobra, e é a que decide o teto do que este lab pode alegar:
  há resultado publicado sobre **correlações de ordem superior** dos eventos `p | N` em
  `{1..n}` — momentos conjuntos, modelo de **Kubilius**, distribuição conjunta de `ω` — que
  quantifique o desvio de 2ª ordem, ou que dê contagem de subgrafos/cliques do grafo de
  disjunção associado? **Se sim, é ele que mata ou reduz o resíduo do item 1 do `B-006`,
  e tem de ser dito com todas as letras.**

---

## Ground truth (§30 / Artigo 4.3) — ANTES de qualquer número novo

O script **aborta** antes de qualquer medição se `GT1`–`GT3` falharem. `GT4` e `GT5`
bloqueiam **só** o item a que pertencem, por escala.

- **GT1** — `countK3K4K5Bitset` (**cópia literal** de `B006-triagem-incidencia.js` linha
  132) contra `K_10` (**120**/**210**/**252**) e `K_12` (**220**/**495**/**792**).
  *Critério de PASS, por extenso (LT-014):* igualdade **inteira exata** nas 6 contagens.
- **GT2** — reprodução **bit-exata** do `B-006` com os **mesmos seeds** (`5003 + 7919·j`)
  e alvo `20 ·` incidências, contra `pesquisa/lab/scratch/B006-parcial.json`:
  `reproduzB006_R_delta3/4/5` e `reproduzB006_F_delta3/4/5` em **n=60** (bloqueante), com
  n ∈ {30,40,50} conferidas como reforço. *Critério de PASS, por extenso (LT-014) — três
  variáveis por `k`, e não o rótulo:* `|deltaTriagemMedio_k(repro) − (B006)| < 1e−12`,
  `|deltaTriagemStd_k(repro) − (B006)| < 1e−12`, e `zTriagem_k` reproduzido a `1e−9`.
  Conferência à mão (`n=60`): `R` = 0,873149 / 0,654827 / 0,421054; `F` = 0,929781 /
  0,809748 / 0,665172, em k = 3/4/5.
- **GT3** — `incidenciaReproduzTCG`: a disjunção das linhas de `B(n)` **sem nenhum swap** é
  idêntica a `tcgEdges(n)` **aresta por aresta** nas 4 escalas; emitir `mIncidencia` e
  `mTcg` (conferência à mão: `m = 1101` em `n = 60`). Se falhar, **PARE** — nada mais vale.
  Emitir também o `TCG_n` de referência bit-exato contra `B004-parcial.json`
  (`0,94258107965713` / `0,84142143120268` / `0,71543035648424` em n=60), com `N_k` por
  igualdade **inteira exata** (10287 / 59502 / 235389).
- **GT4** — `margensPreservadas` **posicional** (`ω(i)` vértice a vértice **e**
  multiplicidade primo a primo) em **todas** as realizações de `R`, `F` e `M`, nos dois
  alvos; emitir `swapsAceitosBipartido` e `alvoSwapsBipartido` e **dizer** se o primeiro
  ficar aquém do segundo.
- **GT5** (específico do item 2) — `nUniversaisCasadoM = true` em 20/20 por escala **e**
  `viabilidadeNaoRestauradaM = true`. Qualquer um `false` ⟹ **PARE o item 2 e diga.**

---

## Nomes exatos das métricas (conferidos no código-fonte — LT-006)

**Reusar sem renomear** tudo que `B006-triagem-incidencia.js` já emite:
`medirContraSwap` (linha 261) → `delta_k`, `N_k`, `null_kMean`, `null_kStd`,
`null_kMedian`, `delta_kMediana`, `assimetriaNull_k`, `sigmaRelPorSeed_k`,
`maiorKComN_kPositivo`; `grausDe` (244) → `grauMedio`, `grauMin`, `grauMax`, `cvGraus`,
`nUniversais`; `estimaWordOps` (305) → `wordOpsEstimadas`; `recDeMedicao` (313);
`swapBipartido` (383) → `accepted`, `attempts`, `trocasRejeitadasPorProduto`;
`triagem` (575) → `deltaTriagemMedio_k`, `deltaTriagemStd_k`, `deltaTriagemMin_k`,
`deltaTriagemMax_k`, `zTriagem_k`, `tcgDentroDaFaixa_k`, `desvioRelDensidade`,
`comparacaoConfundidaComDensidade`, `cvGrausMedioEnsemble`, `nUniversaisMedioEnsemble`,
`nUniversaisMaxEnsemble`, `radicalMaximoEnsemble`, `radicalMaximoTCG`, `cvOmegaTCG`,
`cvOmegaEnsemble`, `alvoSwapsBipartido`, `swapsAceitosBipartido`, `margensPreservadas`,
`puladas`. Infraestrutura a copiar **literalmente**: `incidenciaB` (343), `masksDe` (357),
`arestasDisjuncao` (364), `arestasIguais` (369), `radicaisDe` (356), `omegaDe` (354),
`multiplicidadesDe` (355), `swapNull` (219), `tcgEdges` (198), `coprimeEdgesPorGcd` (211),
`rowsFromEdges` (118), `mulberry32` (96), `median` (86), `skewness` (88).

**Novas deste briefing** (nomes obrigatórios, não renomear): `fracIncidenciasMudadas`,
`nIncidenciasMudadas`, `nIncidenciasTotal`, `driftDelta_3`, `driftDelta_4`,
`driftDelta_5`, `driftDeltaEmErrosPadrao_3/4/5`, `alvoLongo`, `nUniversaisCasadoM`,
`viabilidadeNaoRestauradaM`, `trocasRejeitadasPorUniversais`, `ensembleTriagem` (valores
`"R"`, `"F"`, `"M"`), `familiaReal` (`"incidenciaR"`, `"incidenciaF"`,
`"incidenciaM"`).

**Seeds — famílias disjuntas, e isso é aritmética, não confiança.** `M` usa
`7013 + 7919·j` (j = 0..19) + offset `escala·104729`. Diferenças para as quatro famílias
já usadas: `7013−1009 = 6004` (null), `7013−3001 = 4012` (realização do `B-005`),
`7013−5003 = 2010` (`R`/`F`), `7013−6007 = 1006` (`W`) — **nenhuma é múltiplo de 7919**.
As re-rodadas de `R` e `F` usam **exatamente** `5003 + 7919·j`, nos **dois** alvos: é o que
torna o braço `20·` reproduzível bit-exato (`GT2`) e o drift comparável ao da `N-002`.

---

## Faixas de dados — este briefing NÃO abre faixa nova

Escalas: **`n ∈ {30, 40, 50, 60}`, todas já contaminadas** desde o `B-002`/`B-003`/
`B-004`/`B-005`/`B-006`. Os três ensembles são **derivados** de `B(n)` nessas mesmas
escalas. **Zero faixa limpa consumida.**

### PROIBIDO TOCAR

`INT`/`COMP` com `n ∈ {80, 100, 120}` (**o holdout — intacto desde 28/jul**); `INT`/`COMP`
com `n ∈ 62..79`; `COMP[61,122]`; `TCG` com `n > 60`; **qualquer grafo de Paley** (ramo
encerrado, LOG item 14); as famílias `K(P,2)`/`K(P,3)`; o regime `NS_ANALYTIC` do `exp07`.

### PROIBIDO FAZER

Alterar o null pré-registrado (`swapNull`/`medirContraSwap`); usar o ensemble `W` como
evidência a favor ou contra qualquer hipótese (LT-004 — ele nem aparece aqui); **qualquer
ajuste de curva** em `δ_k`, `zTriagem_k`, `driftDelta_k` contra `k`, `n`, `densidade` ou
`cvGraus` (LT-007 — são 4 pontos); **agregar células de `k` diferentes num único número**
(LT-010); laço quíntuplo sobre adjacência (usar `countK3K4K5Bitset`); configuration model
**de grafo** (Newman/Chung–Lu) ou qualquer perseguição de forma fechada de `δ_∞(3)` (LOG
itens 2 e 3); tratar universais probabilisticamente (LOG item 4); rotina de clique máxima;
reusar as famílias de seeds `1009+7919·i`, `3001+7919·j` ou `6007+7919·j` para o ensemble
novo; escrever em `codigo/`, `hipoteses.md`, `avancos.md`, `diario.md`, `LOG_PESQUISA.md`,
`propostas/fila.md`, `estado.md`, `direcoes.md` ou `_governanca/`.

**Chamar o resultado de "aritmética" sem qualificador continua PROIBIDO**, nos dois
desfechos do item 2 — a proibição do `B-006` não expira com este briefing.

---

## Orçamento da exploração

Teto de parede **90 min**, com **checkpoint incremental obrigatório** (LT-009) em
`pesquisa/lab/scratch/B007-parcial.json` ao fim de cada **(item, ensemble, escala,
alvo)**. Ao estourar, **PARAR e escrever a nota a partir do checkpoint — nota parcial
honesta é entrega válida; nota ausente não é.**

Referência honesta de custo: o `B-006` inteiro custou **396,4 s** (4 escalas × 3 ensembles
× 20 realizações × 20 seeds). Aqui há um ensemble novo (`M`, ~⅓ do custo do `B-006`) mais
o braço de alvo longo em **duas** escalas para três ensembles — o esperado é **10–25 min**.
**Se passar de 45 min, algo está errado: imprima onde.**

Teto por escala `1e9` operações de palavra estimadas (imprimir `wordOpsEstimadas` **antes**
de cada uma e pular registrando o motivo em `puladas`); aborto por escala em **600 s**.
Faltando orçamento, **cortar escala, nunca seeds nem null** (LT-009), nesta ordem:
(1) braço `alvoLongo` em `n=30` → (2) braço `alvoLongo` inteiro → (3) `n=60` do item 2 →
(4) `n=50` do item 2. **O item 3 nunca corta** (custo zero de computação). **Mínimo
entregável: item 2 em `n ∈ {30, 40, 50}` mais o `fracIncidenciasMudadas` do item 1 nas
mesmas escalas** — abaixo disso a nota não decide nada, e é melhor dizer isso.

Script descartável **somente** em `pesquisa/lab/scratch/` (nome sugerido
`B007-desconfundir-F.js`). Gravar a nota em `pesquisa/lab/notas/N-006-*.md` seguindo
`TEMPLATE-nota.md` e o padrão da `N-005`, com a seção de literatura (`L-005`) **dentro da
nota** — o diretor a transcreve para `direcoes.md`, como fez com a `L-004`.
**Não rodar veredito, não promover nada, não escrever proposta.**

---

## Fraqueza que o diretor levanta contra o próprio briefing

1. **O item 2 pode não desconfundir nada, e o motivo seria mecânico.** Casar `nUniversais`
   por rejeição talvez arraste a densidade e o `cvGraus` junto — e, se arrastar tudo menos
   a viabilidade, ótimo (é exatamente o degrau desejado); mas se **não** arrastar a
   densidade, o `M` fica a meio caminho e um "fora" dele não separa (i) de (iii). Por isso
   o portão emite os quatro números **antes** de qualquer `δ` e a leitura já está declarada
   como **parcial nesse eixo**. Assumo o risco de o item voltar com meia resposta escrita
   por extenso — e prefiro isso a uma resposta inteira que não estava medida.
2. **O item 1 pode derrubar o ciclo anterior inteiro.** Se a cadeia de `F` estiver
   sub-misturada, o "dentro em 12/12" da `N-005` perde valor probatório e o lab volta a ter
   só o resíduo do ensemble `R` — cujo teto a `L-004` (d) já fixou em "2ª ordem, e só".
   Encomendo assim mesmo, e primeiro, porque descobrir isso agora custa minutos e
   descobrir depois custaria a proposta.
3. **A restrição pode quebrar a irredutibilidade da cadeia, e nem o `B-006` nem eu tínhamos
   notado.** Ryser garante conectividade **sem** restrição; `F` e `M` restringem. Se o
   espaço restrito for desconexo, os dois ensembles amostram uma componente, não o
   conjunto — e a palavra "ensemble" nos dois briefings estaria maior que o medido. É o
   item 3 (a), e é a razão de ele existir num briefing que, sem ele, seria só computação.
4. **Nenhum desfecho deste briefing escreve proposta.** O único que destravaria a
   `IPR-P-002` seria `R` fora **e** `F` fora, e ele **já não ocorreu** na `N-005`. Este
   ciclo compra **atribuição** e **validade de método**, não promoção — e isso está
   declarado antes de gastar, para ninguém ler a nota esperando outra coisa.
