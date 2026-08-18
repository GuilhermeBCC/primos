# B-003. Curva de pressão `δ_k` até k=5, e o controle de mistura que pode matar o ramo Paley

Emitido em: 2026-07-28 (ciclo do diretor)
Executor: Sonnet
Entregável: nota `N-002` em `pesquisa/lab/notas/`
Origem: nota `N-001` (B-002), recomendação "explorar mais"

> **Este briefing NÃO é o que a N-001 propôs como próximo passo.** A N-001
> recomendou atacar `|δ₄(P_q)−1| → 0 ou → c>0` em escalas Paley novas
> (q ∈ {461…1069}). O diretor **adia** essa pergunta e explica por quê na seção
> "Por que não a pergunta da N-001, ainda". As escalas q ≥ 461 e n > 60 ficam
> **proibidas** aqui, deliberadamente, para preservá-las limpas.

---

## Declaração de consulta ao brain (pré-condição — `AGENTS.md` §1, protocolo)

Consultados neste ciclo: `brain/.research/STATE.md`, `brain/.research/RETRACTIONS.md`
(R-01…R-13) e `brain/REGISTRY.md`, este último por **termos técnicos exatos** e
não só por tema (LT-008).

| ID | status | relação com este briefing |
|---|---|---|
| **`C-075`** | ✅ CONFIRMADO (24/mai/2026) | **Fórmula fechada `c₅(P_p)` via Frobenius de curvas de Legendre** (`c₅ = p(p−1)/40·c₃(Γ)`, `T₅=Σχ(x)·a_x²`), verificada em **147/147 primos** (p≤1997), concordância inteira exata — `labs_archive/ramsey_paley_clique/src/c5_final_verify.js`. **A contagem `N₅(P_q)` já é quantidade confirmada do projeto.** Entra aqui como **oráculo de ground truth** (§30) e, se reportada, como "validação numérica de C-075" (Artigo 5.3) — **nunca** como achado deste lab |
| **`C-074`** | ✅ CONFIRMADO (23/mai/2026) | idem para `c₄(P_p)` (Somas de Jacobi, `c₄ = p·full_sum/1536`, 147 primos, `labs_archive/ramsey_paley_clique/src/c4_corrected.js`). Já usado como oráculo no B-002, com `formulaOK_c4` verdadeiro nas 7 escalas |
| `C-100`, `C-101`, `C-105` | ✅ CONFIRMADOS | espectro do **grafo de coprimalidade** (`λ₁/N → 0.67846226`, energia `6/π²`, gap `0.60902335`). Mesmo grafo, observável diferente (espectro, não contagem de clique). Adjacentes, não sobrepostos |
| `C-076`…`C-083` | ✅ CONFIRMADOS | fronteira F-09 (ω(P_p), poda, lei dimensional `R_k = 2^{k(k−2)/2}`, atualização incremental). Tratam de **cliques em Paley**; nenhum trata da **razão contra null grau-preservado** |
| R-01…R-13 | retratações | **nenhuma toca** coprimalidade, swap grau-preservado, β-model ou δ_k. R-13 (`c₅(Γ)`/`c₇`) é do lab `STV`, sobre um objeto **diferente** (`Γ`, não `P_q`) — não confundir com `C-075` (`c₅(P_p)`), que está confirmado |

**A quantidade nova deste lab continua sendo só a razão `δ_k = N_k/⟨N_k(null grau-preservado)⟩`.** Ela não aparece no REGISTRY sob nenhum dos termos buscados (`Paley`, `quasirand`, `coprimalidade`, `c₄`, `c₅`, `regular`) — ausência registrada; §17: não achar não prova originalidade.

> **Consequência direta e imediata para você, executor:** este lab já perdeu um
> oráculo de graça uma vez (o portão do B-001 viu a F-09 e descartou `C-074`).
> Agora são dois: `C-074` para k=4 e **`C-075` para k=5**. Não conte `N₅(P_q)`
> sem conferir contra `C-075`, e não escreva uma linha sequer que apresente
> `N₅(P_q)` como resultado.

---

## Pergunta aberta

O lab mediu `δ₃` (Exp07/Exp09) e `δ₄` (N-001). Os dois pontos dizem coisas
diferentes, e não há um terceiro:

- no **TCG**, o déficit relativo `(1−δ₄)/(1−δ₃) ≈ 2,76–2,93`, notavelmente estável nas 7 escalas;
- no **Paley**, o contraste TCG-vs-Paley desaba de **436× (k=3) para 4,6× (k=4)** na escala comparável.

**A pergunta deste briefing:** *`δ_k` é uma curva de pressão com comportamento
legível em k, ou os dois pontos que temos são um acidente de k=3 e k=4?* Um
terceiro ponto (k=5) é o menor experimento que distingue as duas leituras — e
ele vem com oráculo exato de graça no lado Paley (`C-075`).

**E, antes disso, uma pergunta que pode encerrar metade do assunto de graça:**
*o déficit medido sobrevive a uma cadeia de swaps mais longa?* A N-001 argumenta
por **direção** (sub-mistura empurraria δ **em direção a 1**, logo os déficits
seriam limites inferiores conservadores). O argumento é bom e provavelmente
certo — mas é argumento, não medição, e a própria nota o lista como
"confundidor não medido". Ele é barato de medir e é o item 1 aqui.

---

## Itens, em ordem obrigatória do mais barato para o mais caro

Ordem de execução é **normativa** (LT-009): o teto de tempo deve cortar a cauda
cara, nunca o corpo do resultado. Grave o checkpoint de cada `(item, família,
escala)` assim que terminar, antes de começar a próxima.

### Item 1 — CONTROLE DE MISTURA (obrigatório; pode matar o ramo Paley)

Repita o protocolo do B-002 variando **apenas** o alvo de swaps aceitos:
`swapMultiplier ∈ {20, 100, 400}` (o 20 é o pré-registrado e serve de
reprodução — deve bater com `B002-parcial.json`).

Escalas (todas **já contaminadas** pelo B-002, de propósito — controle não
precisa de faixa limpa):

- **Paley** `q ∈ {197, 293}` — o ramo sob suspeita;
- **TCG** `n = 60` — o ramo principal; se o déficit de 13–27σ do TCG se mover
  com a mistura, **isso é mais grave do que qualquer resultado deste briefing** e
  deve abrir a nota.

Reporte `delta4` para cada `(escala, swapMultiplier)` e a variação absoluta
entre `20·m` e `400·m`.

**Leitura, declarada antes de rodar:** se `|δ₄(400·m) − δ₄(20·m)|` for da ordem
do próprio déficit medido (`|δ₄−1|`) em qualquer escala Paley, o déficit Paley é
**artefato de mistura** e a pergunta da N-001 morre aqui — escreva isso na nota
com todas as letras e **não** siga para os itens 3 e 4 no lado Paley. Se a
variação ficar bem abaixo do erro-padrão da média das 20 seeds, o déficit é
robusto à mistura e o argumento de direção da N-001 passa de argumento a medida.

Isto **não** é enfraquecer nem fortalecer o null (proibido por LT-001/LT-002):
o null pré-registrado continua sendo `20·m`, e `100·m`/`400·m` entram como
**sensibilidade declarada**, reportada ao lado, nunca substituindo o baseline.

### Item 2 — LITERATURA (obrigatório; custo zero de computação)

Levantamento bibliográfico (Artigo 5), **com fontes primárias verificadas** —
não resumo automático de busca. Registre em `pesquisa/direcoes.md`, seção
"Levantamentos bibliográficos", e resuma na nota. Três perguntas:

1. **Quasialeatoriedade.** Chung–Graham–Wilson, *Quasi-random graphs*
   (Combinatorica 9 (1989) 345–362) e o status dos grafos de Paley como exemplo
   canônico: as propriedades equivalentes de quasialeatoriedade **implicam** que
   a contagem de **toda** subestrutura fixa `H` converge para o valor aleatório?
   Se sim, **`δ_k(P_q) → 1` para todo k fixo é corolário conhecido**, e a
   pergunta "decai ou satura" da N-001 tem resposta na literatura antes de
   qualquer confirmação — o que muda o teto de recompensa dela para "validação
   numérica da literatura" (Artigo 5.3). **Este é o achado que mais importa
   deste item; procure-o explicitamente.**
2. **Taxa de convergência.** Há expansão assintótica conhecida para o **erro de
   tamanho finito** da contagem de `K_k` em `P_q` (ou em grafos
   `(n,d,λ)`/Ramanujan) em função de `k` e `q`? O dado da N-001 sugere que o erro
   **cresce fortemente com a ordem do observável** — em q=389, `|δ₄−1|` é 180×
   `|δ₃−1|`. Se a literatura dá a taxa, o lab não precisa medi-la.
3. **Baseline do null.** Assintótica conhecida de `E[N_k]` em grafo **d-regular
   aleatório uniforme** com `d=(q−1)/2` (Bollobás; McKay; Wormald). É o
   denominador de `δ_k(P_q)`; se ele tem forma conhecida, `δ_k(P_q)` é razão de
   duas quantidades com forma fechada e a pergunta vira analítica, não numérica.

Se qualquer das três achar resposta, **diga na nota que a pergunta da N-001 mudou
de categoria** — e isso vale mais que os números do item 3.

### Item 3 — TERCEIRO PONTO DA CURVA: k=5 (obrigatório, truncável por custo)

Mesmo protocolo do B-002, sem nenhuma alteração no null (double-edge swap
grau-preservado, alvo `20·m` aceitos, 20 seeds `1009+7919·i`, offset
`escala·104729`).

**Ground truth antes de qualquer número novo** (§30 / Artigo 4.3) — se qualquer
um falhar, **pare e escreva a nota dizendo isso**:

- **GT1** — contador de K₅ contra `K_10`: C(10,5) = **252**; `K_12`: C(12,5) = **792**;
- **GT2** — `N₅(P_q)` contra a fórmula fechada do claim **`C-075`**
  (`labs_archive/ramsey_paley_clique/src/c5_final_verify.js`) em `q ∈ {13,17,29,53}`.
  Emita `formulaOK_c5`;
- **GT3** — reprodução **bit-exata** de `delta4` contra `B002-parcial.json` em
  pelo menos 2 escalas (TCG n=60 e Paley q=101). Se a extensão do contador para
  K₅ alterou `δ₄`, o contador está errado — pare.

Escalas:

- **TCG** `n ∈ {30,35,40,45,50,55,60}` — obrigatórias;
- **Paley** `q ∈ {29,53,101,149}` — obrigatórias;
- **Paley** `q ∈ {197,293}` — **opcionais**, só com orçamento sobrando.

**Antes de cada escala**, imprima `wordOpsEstimadas` e **pule a escala** cujo
custo estimado passe de `1e9` operações de palavra, registrando o motivo. Se uma
escala passar de 600 s de parede, aborte-a e siga (o checkpoint já tem as
anteriores).

O que reportar, por escala: `N5`, `null5Mean`, `null5Std`, `delta5`, `absDev5`,
`minAccepted5`, `targetAccepted5`, `formulaOK_c5`, e ao lado os `delta3`/`delta4`
já conhecidos. Reporte também o **σ relativo por seed** do null em k=5, como a
N-001 fez — a separação estrutura-vs-ruído piora com k e precisa ser explícita.

A leitura de interesse é a razão `(1−δ₅)/(1−δ₄)` no TCG, ao lado de
`(1−δ₄)/(1−δ₃) ≈ 2,8`. **Reporte os valores brutos e pare aí.** Três pontos em k
**não sustentam ajuste de nenhuma forma funcional** — nem exponencial, nem
potência, nem `2^{k(k−2)/2}` do `C-079`. Ajuste com 3 pontos é LT-007 com outro
nome; a nota deve dizer o que os números são, não que lei eles seguem.

### Item 4 — SEGUNDO NULL, INDEPENDENTE (opcional; só se sobrar orçamento)

O Artigo 3.2 vai exigir **2 modelos nulos distintos** de qualquer proposta futura
deste lab, e hoje existe um só. O candidato barato, no lado Paley: em vez de
randomizar `P_q` por swaps, gere um grafo **circulante regular aleatório** sobre
`Z_q` — conjunto de conexão `S ⊂ Z_q\{0}` simétrico (`S = −S`) escolhido
uniformemente entre os subconjuntos de `(q−1)/4` pares `{x,−x}`, dando
`|S| = (q−1)/2`, o mesmo grau de `P_q`. Mesma regularidade, mesma densidade,
**sem** estrutura de resíduos quadráticos.

Meça `delta4` e, se couber, `delta5` de `P_q` contra esse ensemble
(`nullEnsemble: "circulante"`) em `q ∈ {101,149}`, 20 seeds. A pergunta: o
"déficit Paley" é propriedade de `P_q`, ou propriedade de **qualquer** grafo
regular dessa densidade contra este null? Se o circulante aleatório exibir o
mesmo déficit, o déficit não é de Paley — é do ensemble.

Item opcional: se o orçamento acabar, **pule e diga que pulou**. Não é motivo de
falha.

---

## Faixas de dados autorizadas

Tudo abaixo fica CONTAMINADO para confirmação futura.

- **TCG_n**: `n ∈ {30,35,40,45,50,55,60}` — **já contaminadas** pelo B-002; nada novo se perde;
- **Paley P_q**: `q ∈ {13,17,29,53,101,149,197,293}` — 29..293 **já contaminadas** pelo B-002; 13 e 17 exigidos pelo ground truth;
- **Ground truth**: `K_10`, `K_12`.

### PROIBIDO tocar (preservação deliberada de faixa limpa)

- **Paley `q ≥ 389` novos, e em especial `q ∈ {461, 577, 701, 809, 929, 1069}`** —
  é o holdout que a `IPR-P-001` vai precisar. `q = 389` já está contaminado pelo
  B-002 e pode ser lido do checkpoint, mas **não** rode escala nova acima dele;
- **TCG `n > 60`** — mesma razão;
- o **regime analítico** do `exp07` (`NS_ANALYTIC`, n até 1600).

Tocar qualquer uma dessas queima a única faixa limpa que o lab tem. Se você
achar que precisa, **pare e escreva na nota que precisa** — não toque.

---

## Orçamento da exploração

- **Teto de parede: 90 minutos**, mesmo do B-002 (que gastou 0,7% dele);
- ao estourar, **PARE e escreva a nota a partir do checkpoint**. Nota parcial
  honesta é entrega válida; nota ausente não é (LT-009);
- checkpoint incremental obrigatório em `pesquisa/lab/scratch/B003-parcial.json`,
  gravado ao fim de cada `(item, família, escala)`, antes da próxima;
- scripts descartáveis **somente** em `pesquisa/lab/scratch/`;
- teto por escala: `1e9` operações de palavra estimadas; gatilho de aborto por
  escala: 600 s.

## Restrições de implementação (herdadas do que já custou caro)

1. **PROIBIDO laço quíntuplo sobre matriz de adjacência.** Foi o `O(q⁴)` ingênuo
   que matou a `T-001` com >6h e zero artefato. Use a infraestrutura que já
   existe: `popcount32`, `rows` como `Uint32Array`, `hasEdge`,
   `countTrianglesBitset` de `codigo/exp07_beta_model_core.js` (linhas ~52–98) e
   a extensão para K₄ já escrita em `pesquisa/lab/scratch/B002-k4-tcg-paley.js`.
   K₅ sai por extensão do K₄ ancorado, com interseção de vizinhanças por bitset.
2. **PROIBIDO escrever em** `codigo/`, `hipoteses.md`, `avancos.md`, `diario.md`,
   `LOG_PESQUISA.md`, `estado.md` (exceto marcar o status da tarefa) e qualquer
   arquivo de `_governanca/`. O diário e o LOG são do diretor.
3. **PROIBIDO forma fechada de `δ_∞(k)` via configuration model** (Newman /
   Chung–Lu). Dois becos sem saída já registrados (Exp06/Exp06b, LOG item 2).
4. **PROIBIDO ajuste de curva** em `δ_k` versus k, ou em `δ_k(q)` versus q
   (LT-007). Reporte razões brutas.
5. **PROIBIDO alterar o null pré-registrado.** O item 1 varia o alvo de swaps
   **como sensibilidade declarada e reportada ao lado**, não como novo baseline.
6. **§28:** 20 seeds, sempre, com `⟨θ⟩ ± σ` e min/max. Nenhuma conclusão de uma
   realização.
7. **§43:** todo número da nota nomeia o script que o gera e a quantidade exata
   (contagem absoluta vs razão adimensional), como a N-001 fez.

## Formato da nota esperada (`N-002`)

Siga `TEMPLATE-nota.md` e o padrão da `N-001`, que é bom. Obrigatórios:

- ground truth **primeiro**, antes de qualquer número novo, com PASSOU/FALHOU por item;
- resultado do **item 1 em destaque** — ele pode encerrar um ramo;
- estrutura **vs** ruído explícito: σ por seed **e** erro-padrão da média, por escala,
  com veredito de separação (a N-001 fez exatamente certo ao dizer que q=29 e q=53
  não separam numa realização);
- faixas tocadas e **escalas puladas com o motivo**;
- o que é **validação numérica de `C-074`/`C-075`** e o que é razão nova deste lab —
  separados, nomeando os claims;
- recomendação: descartar / explorar mais / propor.

Você **não** roda veredito, **não** promove nada e **não** escreve proposta.

---

## Por que não a pergunta da N-001, ainda

A N-001 recomendou `IPR-P-001` sobre `|δ₄(P_q)−1| → 0 ou → c>0`, com holdout em
`q ∈ {461…1069}`. A pergunta é boa e o pré-registro que a nota rascunhou é
sólido. O diretor adia por três razões, todas de alocação, nenhuma científica:

1. **O teto de recompensa pode ser baixo e ainda não sabemos.** Se
   quasialeatoriedade (Chung–Graham–Wilson) já implica `δ_k(P_q) → 1` para todo k
   fixo, a resposta é "decai" **por teorema**, e a confirmação seria validação
   numérica da literatura (Artigo 5.3) — não descoberta. Descobrir isso custa uma
   busca bibliográfica (item 2); descobrir depois custa a proposta inteira.
   Regra do Passo 5: *literatura antes de gastar o slot, não na promoção.*
2. **O confundidor de mistura está aberto** e é o item mais barato do lab. Se o
   déficit Paley for artefato de swaps, a proposta morre na alínea (c) do próprio
   pré-registro da N-001 — depois de gastar revisão adversarial e uma confirmação.
   Medir agora custa minutos.
3. **A linha tem 1 de 2 tentativas do Artigo 6.3 gastas** (timeout da T-001). A
   próxima falha arquiva a linha. Gastar a tentativa restante no ramo com menor
   teto de recompensa e com um confundidor conhecido em aberto é má alocação.

Se o item 1 passar e o item 2 não achar o corolário, a `IPR-P-001` volta à mesa
no próximo ciclo — com o confundidor medido, o teto de recompensa conhecido, e o
holdout `q ≥ 461` intacto, porque este briefing o protegeu.

## Fraqueza que o diretor levanta contra o próprio briefing

O item 3 (k=5) pode não informar nada. Com `δ₃`, `δ₄` e `δ₅` são **três pontos**,
e três pontos não distinguem "curva de pressão" de "sequência de três números" —
qualquer leitura que eu ou você faça deles é narrativa, não medida. O valor real
do item 3 é mais modesto do que o nome "curva de pressão" sugere: ele diz se
`(1−δ_{k+1})/(1−δ_k) ≈ 2,8` se repete uma vez ou não, e nada além disso.

Assumo o risco porque o ponto k=5 é barato, vem com oráculo exato de graça
(`C-075`) e é a única informação nova que o lab pode comprar nesta faixa sem
queimar o holdout. Mas se, ao escrever a nota, você concluir que o terceiro ponto
não sustenta leitura alguma, **diga isso** — "os três números são estes e não
autorizam conclusão" é uma entrega correta e útil, e é a única defesa contra o
lab construir uma narrativa de curva sobre três pontos.
