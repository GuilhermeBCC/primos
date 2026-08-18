# B-009 — Portão de literatura do denominador (Isaev–McKay, arXiv:2508.18731) e ALVO DE MISTURA CONVERGIDO do ensemble `F`

Emitido em: 2026-08-02 (ciclo 10). Origem: **`PP-001`**, o pré-parecer da `T-009` (passo 3b do
`protocolo.md`), que respondeu *"o esboço de `IPR-P-002` seria DEVOLVIDO?"* com **sim** e nomeou
o menor conserto. Este briefing **é** esse conserto mínimo, na ordem que ele fixou, e nada além.

> **Ciclo 2 dos 3 do teto do dono foi o despacho deste briefing. Resta 1.** Todos os desfechos
> abaixo são **terminais**: cada um leva a `IPR-P-002` escrita **ou** ao arquivamento da linha
> `δ_k`. Nenhum leva a "explorar mais" — ver "Leitura pré-declarada".

## 1. Declaração de consulta ao brain (`AGENTS.md` §1) — feita pelo diretor em 2026-08-02

Termos buscados nos três: `Isaev`, `McKay`, `enumerat`, `degree sequence`, `grau-preserv`,
`coprimal`, `delta_k`/`δ_k`, `mixing`, `swap`, `mistura`.

- **`STATE.md`** — nenhuma fronteira cobre `δ_k`, o grafo de coprimalidade como razão
  real/nulo, ou enumeração assintótica de grafos com graus dados;
- **`RETRACTIONS.md`** (R-01..R-13, integral) — **nenhuma retratação toca** o objeto. `R-04`
  (`C_k = O(k)`) é homônimo do lab `GRC`; `R-13` é `c₅(Γ)`/`c₇` do `STV` — objetos diferentes;
- **`REGISTRY.md`** — **zero hits** exceto `coprimal`, que devolve `C-100` (limite espectral
  λ₁/N do grafo de coprimalidade, ✅ 16/jul) e `F-03`/`P-005`: **objetos distintos** (espectro,
  não razão de contagens contra nulo). **`δ_k` não aparece no REGISTRY sob nenhum nome.**

**Nenhum claim CONFIRMADO cobre o objeto deste briefing; nenhum claim RETRATADO é reutilizado.**
A ausência de precedente interno **não prova originalidade** (§17, `LT-008`) — está registrada
porque olhar é obrigatório, não porque conclui algo. Os oráculos `C-074`/`C-075` (Paley) não se
aplicam aqui e **nenhum número deste briefing é contagem de Paley** (item 10 do "O que NÃO fazer").

**Teto de recompensa já rebaixado por literatura, e isto é material da futura proposta:** o
**numerador** de `δ_k` é fórmula fechada publicada (Tóth 2002, produto de Euler `A_k`, já
citada em `codigo/exp03_euler_product_dk.js` linhas 8 e 11) e a 1ª ordem é Erdős–Kac 1940.
**Todo o resíduo possível vive no denominador** — que é exatamente o que o item 0 audita.

---

## 2. Faixas — o que este briefing pode e não pode tocar

- **PODE:** as escalas **já contaminadas** `n ∈ {30, 40, 50, 60}` do `TCG_n`, com as famílias
  de seeds **já fixadas** (nulo: `1009 + 7919·i`, i=0..19, **PRÉ-REGISTRADO E INALTERADO**;
  realizações `R`/`F`: `5003 + 7919·j`; `M`: `7013 + 7919·j`). **Zero seed novo.**
- **NÃO PODE, e a proibição é dura:** a faixa limpa `INT`/`COMP` com `n ∈ {80, 100, 120}` e o
  `TCG_n` com `n > 60`. **Continuam INTACTOS e este briefing não os abre.** É o recurso mais
  escasso do lab e gastá-lo antes de fixar o alvo de mistura produziria resultado
  não-interpretável (`PP-001`, item 5 do conserto: não se saberia se mediu o objeto ou o
  comprimento da cadeia).

---

## 3. Item 0 — **PORTÃO DE LITERATURA. Custo ZERO de computação. É a PRIMEIRA coisa, e pode encerrar o briefing sozinho.**

**Leia o enunciado do(s) teorema(s) principal(is) de:**

> Isaev & McKay, *"Asymptotic enumeration of graph factors by cumulant expansion"*,
> **arXiv:2508.18731** (26/ago/2025).

**Responda, por extenso e citando o enunciado verbatim, uma pergunta só:**

> A assintótica desse artigo cobre o regime do `TCG_n`?

O regime do `TCG_n`, com os números que este lab já mediu e a fonte de cada um: densidade
`ρ` = **0,6220–0,6368** e `cvGraus` ≈ **0,39** (`N-006` §5.1); `‖Δ‖_∞/n` = (`grauMax` −
grau médio)/n = **0,351–0,372**, **não decrescente** em `n` (`N-003`/`OP-037`); escalas
`n ∈ {30,40,50,60}`.

**Contexto obrigatório, para não repetir trabalho (`AGENTS.md` §1):** os outros dois candidatos
**já foram lidos e fecharam NEGATIVO**, por mecanismos diferentes — **NÃO OS RELEIA**:
**arXiv:1801.09813** (Greenhill–Isaev–McKay), cuja condição (1.2) exige `‖Δ‖_∞ ≤ n^{1/2+ε}`
(teto de 0,183–0,129 contra os 0,351–0,372 medidos — `L-002`/`N-003`, `OP-037`); e
**arXiv:2510.24276** (arestas proibidas), cujos autores declaram a exclusão por escrito
(§2.1: *"Their results cover dense degree sequences which our theorems do not cover"* —
`N-007`). O artigo do item 0 é o **terceiro**, e o único cujo abstract reivindica *"dense
graph … the variation in degrees can be very large"* — **a conjunção exata que os outros dois
excluem**.

### Condição de ABORTO — declarada antes de ler

- **Se COBRE** (o teorema se aplica ao regime da tabela acima, ou dele se deduz a assintótica
  de `⟨N_k⟩` para a sequência de graus do `TCG_n`): **PARE AQUI. NÃO execute os itens 1, 1b e
  2.** Escreva a nota só com o item 0, transcrevendo o enunciado e as hipóteses, e
  **recomende o arquivamento da linha `δ_k`** — o denominador passa a ser literatura, o
  numerador já é (Tóth 2002), e o teto da linha vai a zero (Artigo 5.3: o que sobra é
  "validação numérica da literatura", nunca descoberta). Isso é **resultado**, não fracasso.
- **Se NÃO COBRE:** registre **por qual hipótese exata** ela falha (densidade, variação de
  graus, esparsidade, tipo de fator) e **prossiga para o item 1**.
- **Se NÃO FOR POSSÍVEL DECIDIR** com o enunciado (p. ex. o resultado é sobre fatores
  `f`-regulares e a redução a `⟨N_k⟩` não é imediata): **diga isso com todas as letras, não
  chute**, registre o que faltaria, e **prossiga para o item 1** — ele é útil nos dois mundos.

**Não invente cobertura nem não-cobertura a partir do abstract** (`LT-014`): o que vale é o
**enunciado do teorema e suas hipóteses**, verbatim. Se só o abstract estiver acessível,
declare isso e trate como "não foi possível decidir".

## 4. Item 1 — ALVO DE MISTURA CONVERGIDO do ensemble `F` (só se o item 0 não abortar)

**O que medir, exatamente:** `zTriagem_k` e `tcgDentroDaFaixa_k` do ensemble **`F`** em
**`n = 60`**, **`k ∈ {3,4,5}`**, nos alvos de swaps bipartidos **`500·`** e **`2 500·`**
incidências (`fatorAlvo` = 500 e 2500), com 20 realizações por célula, contra o mesmo nulo de
swap grau-preservado pré-registrado.

**Reuso obrigatório:** parta do `pesquisa/lab/scratch/B007-desconfundir-F.js`. Ele já
implementa `swapBipartido(base, seed, targetAccepted, restringirProduto, restringirUniversais)`,
o `fatorAlvo` já é parâmetro da função `triagem(ensemble, n, fatorAlvo)`, e os ground truths
`GT2`/`GT3`/`GT4` já existem. **Não reescreva o construtor.** Copie para
`B009-alvo-convergido.js` e mude o laço de alvos.

**Ground truth de partida, obrigatório antes de qualquer número novo** (Artigo 4.3, §30):
reproduza **bit-exato** a célula `F`, `n = 60`, `fatorAlvo = 20`, e confira contra
`B006-parcial.json`/`B007-parcial.json` pelas **três** variáveis por `k` (não pelo rótulo):
`deltaTriagemMedio_k` (< 1e-12), `deltaTriagemStd_k` (< 1e-12), `zTriagem_k` (< 1e-9).
**Falhou ⟹ ABORTE e reporte** — é defeito FORMAL, não conta como tentativa (Artigo 6.3).

**Métricas a emitir, com os nomes EXATOS que o `B007-desconfundir-F.js` já usa** (conferidos
no fonte pelo diretor, `LT-006`) — por `(ensemble, escala, alvo)`:

`zTriagem_3/_4/_5` · `tcgDentroDaFaixa_3/_4/_5` · `deltaTriagemMedio_k` ·
`deltaTriagemStd_k` · `deltaTriagemMin_k` · `deltaTriagemMax_k` ·
`erroPadraoMediaTriagem_k` · `deltaTcgReferencia_k` · `fracIncidenciasMudadas` ·
`densidadeMediaEnsemble` · `cvGrausMedioEnsemble` · `nUniversaisMedioEnsemble` ·
`radicalMaximoEnsemble` · `margensPreservadas` · `incidenciaReproduzTCG`

E, por par de alvos consecutivos: `driftDelta_k` e **`driftDeltaEmErrosPadrao_k`**.

**Sensibilidade obrigatória (`LT-011`, item 13 do "O que NÃO fazer"):** emitir também
`delta3Mediana`/`delta4Mediana`/`delta5Mediana` e `assimetriaNull3/4/5` ao lado da média.
**Como sensibilidade declarada — o baseline pré-registrado continua sendo a média.**

### Critério de convergência — **PRÉ-DECLARADO AQUI, ANTES DE MEDIR** (Artigo 3.3)

A cadeia de alvos consecutivos é **`100· → 500· → 2 500·`** (o `100·` de `F`, `n=60` **já está
medido** na `N-006` §4.2 e entra como primeiro elo, sem recomputar — mas confira que o valor
lido do JSON bate com o do `B007-parcial.json`).

> **O ALVO DE OPERAÇÃO é o MENOR alvo `A` da cadeia tal que
> `|driftDeltaEmErrosPadrao_k| < 1` para TODOS os `k ∈ {3,4,5}` na passagem do alvo anterior
> para `A`.**

- Se nenhum dos dois satisfizer, **declare "não convergiu em 2 500·"** e reporte a sequência
  inteira. **Não extrapole**, não ajuste curva, não escolha alvo por conveniência.
- `driftDeltaEmErrosPadrao_k` usa `erroPadraoMediaTriagem_k` do alvo **anterior** como
  denominador — mesma convenção do `B007-desconfundir-F.js`, para o número ser comparável ao
  da `N-006` §4.2. Declare a convenção na nota.

## 5. Item 1b — o ensemble `R` no mesmo eixo (condicional ao teto de parede)

**Mesma medida, mesmo `n = 60`, mesmos alvos, ensemble `R`.** Não é objeto novo, ensemble novo,
invariante nova nem seed novo: `R` já está na escada e já foi medido a `20·` e `100·`. **Por que
entra:** a leitura binária da escada é *"`R` fora E `F` dentro"*; se o alvo de operação muda,
muda para os **dois** lados, e medir só o `F` deixaria metade da leitura pendurada no alvo `20·`
que este briefing declara não-convergido. **`R` é o ÚLTIMO da fila:** se o teto de parede
cortar, **corte o `R`**, registre em `puladas` com motivo e entregue o `F` completo. **Nunca
corte seeds, nunca corte `k`, nunca corte o nulo** (`LT-009`, risco de falsa analogia).

## 6. Item 2 — reconciliação de `grauMin(TCG_n)` (custo ~segundos, e destrava a proposta)

A `N-005` §3.1 dá `grauMin(TCG_n)` = **8/10/14/16** e a `N-006` §5.1 dá **7/9/11/13** para
`n = 30/40/50/60` — **diferentes em 4/4**, com todas as outras colunas do mesmo portão
coincidindo. Duas notas ACEITAS do próprio lab discordando no mesmo objeto e nas mesmas
escalas. É **trava declarada da `IPR-P-002`** (`N-007`, achado não previsto (B)).

**Recontagem direta:** para `n ∈ {30,40,50,60}`, construa o `TCG_n` e emita `grauMin`,
`grauMax`, `cvGraus`, `nUniversais` e `densidade` do grafo **real**, por contagem inteira
exata. Diga qual das duas notas está certa e **por qual definição** (candidato mais provável:
convenção sobre o vértice `1` e/ou sobre o inteiro sem primo nenhum — verifique, não presuma).

## 7. Teto de parede, ordem de execução e checkpoint (`LT-009`)

**Ordem obrigatória, do barato para o caro:**
`item 0` (leitura) → `item 2` (~s) → ground truth `F` `n=60` `20·` (~18 s) →
`F 500·` → `F 2 500·` → `R 500·` → `R 2 500·`.

**Teto de parede: 1 800 s (30 min).** Dimensionamento, **declarado como dimensionamento e não
como lei** (mesma ressalva da `N-006` §10): a célula `F` `n=60` custou **18,3 s** a `20·` e
**26,1 s** a `100·` (`N-006` §10, medido) — ~0,098 s por unidade de fator, porque o gargalo são
as 420 contagens de clique e não a cadeia. Daí ~65 s a `500·` e ~260 s a `2 500·` por ensemble;
`F` + `R` ≈ 650 s, folga de ~2,8×.

**Checkpoint obrigatório:** grave `B009-parcial.json` **após CADA `(item, ensemble, escala,
alvo)`**, antes de começar o próximo, e imprima a estimativa de custo antes de cada célula,
pulando (com motivo em `puladas`) a que estourar o teto. *Custo real de não fazer isto: a
`T-001` deste lab rodou >6 h e entregou zero artefato — nem nota, nem parcial — consumindo 1
das 2 tentativas do Artigo 6.3.*

---

## 8. Leitura PRÉ-DECLARADA — todas as bifurcações, e TODAS são terminais

Escrita antes de rodar, para que o ciclo 3 (o último do teto do dono) não reabra julgamento.
**Leia por célula, nunca agregando `k`** (`LT-010`).

| # | desfecho | leitura obrigatória | o que o diretor faz no ciclo 3 |
|---|---|---|---|
| **A** | item 0 = **COBRE** | o denominador de `δ_k` é literatura; com o numerador (Tóth 2002) também, o resíduo da linha é zero | **arquiva a linha `δ_k`** com nota (Artigo 6.4). Registra como validação numérica da literatura (Artigo 5.3) se algum número for reaproveitado |
| **B** | item 0 = NÃO COBRE **e** `F` sai da faixa (`tcgDentroDaFaixa_k = false`) no alvo de operação, com sinal consistente | o *"dentro em 12/12"* da `N-005` **era sub-mistura**; a `LT-012` ganha resposta positiva pela 1ª vez nesta linha | **escreve `IPR-P-002`**, classe declarada, tese = o **binário** `tcgDentroDaFaixa_k(F)` no alvo pré-registrado, por célula. SEM bloco de critérios (Artigo 1.1). Despacha revisão adversarial |
| **C** | item 0 = NÃO COBRE **e** `F` continua **dentro** da faixa no alvo convergido | a leitura da `N-005` fica **firme**: `δ_k` **não separa** o `TCG_n` de um sistema de conjuntos genérico com a mesma incidência + viabilidade de produto. A linha **está fechada por medida** | **arquiva a linha `δ_k`** com nota. É um negativo limpo e é resultado (`protocolo.md`: refutação pré-registrada é ganho) |
| **D** | item 0 = NÃO COBRE e **não convergiu** em `2 500·` | o alvo de operação não é alcançável ao custo do lab; toda leitura numérica desta escada é **condicional ao comprimento da cadeia** | **arquiva a linha `δ_k`** com nota, declarando o motivo como **limitação de método, não do objeto**, e registra a pergunta no `ROADMAP` |
| **E** | ground truth `GT2`/`GT3`/`GT4` falha | nenhum número do briefing vale | defeito **FORMAL** (prefixo `FORMAL:`), **não conta como tentativa** do Artigo 6.3; redespacha só o construtor |

**A, C e D levam ao mesmo lugar por motivos diferentes, de propósito.** Só `B` abre a proposta.
**Nenhuma linha desta tabela diz "explorar mais".**

**Proibições de leitura que continuam ativas e nada aqui afrouxa:** não chamar o resíduo de
"aritmética" sem qualificador (itens 15/16 do "O que NÃO fazer"); não enunciar *"δ discrimina
heterogeneidade aritmética de graus"* (item 12, **refutado por medida** na `N-004`); não ler o
par (fora, dentro) como atribuição causal (`LT-016`); não apresentar número Paley como efeito
(item 14).

---

## 9. Fraqueza que o diretor levanta contra o próprio briefing

**A mais provável de matar isto: o item 1 pode confirmar exatamente o que a `PP-001` prevê
por extrapolação, e aí eu terei comprado uma resposta que já estava na mesa.** A tabela de
(i) da `PP-001` extrapola `z(F)` a `2 500·` em ≈ 1,85 / 2,12 / 2,42 (k=3/4/5) — isto é,
**a inversão `z(F) > z(M)` e a saída da faixa caem justamente entre os dois alvos que mando
medir**. Se o desfecho for `B`, um revisor pode dizer que o alvo foi escolhido *sabendo* onde
o efeito apareceria.

**Por que despacho assim mesmo:** (a) a extrapolação é de **dois pontos** e a própria `N-006`
§10 a declarou *"não é lei, é dimensionamento"* — e o critério que pré-registro **não é** "onde
`z` passa de 2", é `|drift| < 1` erro-padrão, um critério de **convergência da cadeia**, não de
magnitude do efeito, que pode selecionar `500·` mesmo que o efeito só apareça em `2 500·`;
(b) os dois alvos estão fixados **neste documento, antes de rodar**, e são exatamente os que a
`N-006` §10 dimensionou em 30/jul. **Executor: se você achar que o critério de convergência
favorece um desfecho, diga isso na nota, com números.**

**Segunda fraqueza, menor:** o `M` fica de fora, deliberadamente — ele está estável em `n=60`
(|drift| ≤ 0,470 e.p. em 3/3, `N-006` §4.2) e a `LT-016` já registrou que não é degrau puro.
Incluí-lo seria acrescentar objeto, que é a esteira de confundidores.

## 10. PROIBIDO neste briefing

Abrir a faixa limpa (`INT`/`COMP` `n ∈ {80,100,120}`; `TCG_n` `n > 60`) · criar seed novo,
ensemble novo (`M2`, `W2`, …), invariante nova ou escala nova — o eixo deste briefing é **um
só**, o alvo de mistura · escrever bloco de critérios ou qualquer arquivo em `propostas/`
(Artigo 1) · agregar células de `k` ou reportar média sobre `k` (`LT-010`) · substituir o
baseline da média pela mediana (ela entra só como sensibilidade) · **rodar o item 1 antes de
decidir o item 0**.

## 11. Onde gravar

nota `pesquisa/lab/notas/N-008-portao-de-literatura-e-alvo-de-mistura-convergido.md` · script
`pesquisa/lab/scratch/B009-alvo-convergido.js` · checkpoint `.../B009-parcial.json` · log
`.../B009-run.log`.

**Seção obrigatória na nota: "Achado não previsto"** (`protocolo.md`) — se nada aparecer,
escreva "nenhum"; a seção não pode faltar. **Declare também:** faixas tocadas, tempo de parede
por célula, células puladas com motivo, e a convenção usada em `driftDeltaEmErrosPadrao_k`.
