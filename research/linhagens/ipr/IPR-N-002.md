---
id: IPR-N-002
tipo_documento: estudo.registro_execucao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-002-controle-de-mistura-k5-e-segundo-null.md`
> - **digest da origem:** `8dd2010e8db8332d…`
> - **o original declara:** *"Validade: 3 ciclos (Artigo 6.4 — depois disso, virar proposta ou arquivar)"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `resultado_computacional`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: B003-k5-e-controle-mistura.js, c5_final_verify.js

---
# N-002. Controle de mistura, terceiro ponto `δ₅`, e um segundo null — TCG_n e Paley P_q

Briefing de origem: B-003 (`pesquisa/lab/briefings/B-003-curva-de-pressao-k5-e-controle-de-mistura.md`)
Executada em: 2026-07-28
Validade: 3 ciclos (Artigo 6.4 — depois disso, virar proposta ou arquivar)

Script gerador (único) de TODOS os números computacionais desta nota:
`pesquisa/lab/scratch/B003-k5-e-controle-mistura.js`
Saída bruta / checkpoint: `pesquisa/lab/scratch/B003-parcial.json`
Log de console: `pesquisa/lab/scratch/B003-run.log`
Levantamento bibliográfico (item 2), registrado por extenso: `pesquisa/direcoes.md`, seção
"Levantamentos bibliográficos", entrada **L-001**.

Execução: node v22.20.0; **283,7 s de parede** (teto do briefing: 90 min — usado 5,3 %).
Os **4 itens do B-003 foram executados**. **Uma** escala pulada (Paley q=293 no item 3,
por teto de custo declarado — ver "Escalas puladas").

> **Os quatro itens rodaram porque o item 1 não vetou nada.** Se o item 1 tivesse
> acusado artefato de mistura no ramo Paley, o script pularia automaticamente os itens
> 3 e 4 do lado Paley (o gate está implementado em `B003-k5-e-controle-mistura.js`,
> funções `item3(pularPaley)` / `item4(pularPaley)`). Ele não acusou.

---

## 1. Ground truth (§30 / Artigo 4.3) — rodado ANTES de qualquer número novo

| item | o que foi conferido | resultado |
|---|---|---|
| **GT1** | contador de K₅ (bitset ancorado, 3 níveis de interseção de vizinhança) contra `K_10` = C(10,5) = **252** e `K_12` = C(12,5) = **792**; de bônus C(10,4)=210, C(12,4)=495, C(10,3)=120, C(12,3)=220 | **PASSOU** — 252/252, 792/792, e os 4 bônus exatos |
| **GT2** | `N₅(P_q)` por contagem direta contra a fórmula fechada do claim **C-075** (`c₅ = p(p−1)/40 · c₃(Γ)`, `3072·c₃(Γ) = pureP(p) + 12u(p−19) + 15·T₅`, `T₅ = Σχ(x)a_x² + (p−3)`, `a_x` traço de Frobenius de `Y²=z(z−1)(z−x)`; núcleo copiado de `labs_archive/ramsey_paley_clique/src/c5_final_verify.js`), em `q ∈ {13,17,29,53}` | **PASSOU** — P₁₃: 0=0; P₁₇: 0=0; P₂₉: 0=0; P₅₃: **1 378 = 1 378** |
| **GT3** | reprodução **bit-exata** de `delta4`, `N4`, `N3` e `⟨N₄(null)⟩` contra `pesquisa/lab/scratch/B002-parcial.json`, em TCG n=60 e Paley q=101, **com o contador já estendido para K₅** | **PASSOU — bit-exato** (ver abaixo) |

GT3, lado a lado (14 casas em `δ₄`; igualdade exata em `N₄`, `N₃` e `⟨N₄(null)⟩`):

| família | escala | δ₄ (reproduzido) | δ₄ (`B002-parcial.json`) | N₄ repro / B002 | ⟨N₄(null)⟩ repro / B002 |
|---|---:|---:|---:|---:|---:|
| TCG | n=60 | 0,84142143120268 | 0,84142143120268 | 59 502 / 59 502 | 70 716,05 / 70 716,05 |
| Paley | q=101 | 0,94231403181565 | 0,94231403181565 | 53 025 / 53 025 | 56 271,05 / 56 271,05 |

Isto é o que o B-003 pediu como teste do contador: estender o ancoramento para K₅ **não
alterou uma casa decimal** de `δ₄`. O null (`swapNull`) continua cópia literal do corpo de
`exp09.swapNullTriangles` / `exp07.nullTriangles`, mesmo consumo de RNG, mesmos seeds
(`1009 + 7919·i`, i=0..19, offset `escala·104729`), mesmo alvo `20·m` aceitos.

**Bônus (validação numérica de C-075, não achado deste lab):** `formulaOK_c5` deu
**verdadeiro em todas as escalas Paley medidas** — q ∈ {13, 17, 29, 53} do ground truth
**mais** q ∈ {101, 149, 197} do item 3, ou seja **7 escalas**. `formulaOK_c4` (C-074)
continua verdadeiro nas escalas reconferidas. Isso é validação independente dos claims
**C-074/C-075** (Artigo 5.3), e é a **única** coisa que as colunas `N₄(P_q)`/`N₅(P_q)`
desta nota significam.

---

## 2. ITEM 1 — CONTROLE DE MISTURA (o item que podia encerrar um ramo)

**Resultado: o déficit NÃO é artefato de mistura, nem no TCG nem no Paley.
Nenhum ramo é encerrado. E o argumento de direção da N-001 passa de argumento a medida.**

Protocolo idêntico ao B-002, variando **apenas** o alvo de swaps aceitos
(`swapMultiplier ∈ {20, 100, 400}`, 20 seeds cada, mesmo offset). O baseline pré-registrado
continua sendo `20·m`; `100·m` e `400·m` entram como **sensibilidade declarada, reportada
ao lado** — o null não foi alterado (LT-001/LT-002). Em **todas as 9 células** os aceitos
bateram o alvo (`minAccepted4 = targetAccepted4`), inclusive `8 555 600` aceitos por seed
em Paley q=293 ×400.

| escala | δ₄ (20·m) | δ₄ (100·m) | δ₄ (400·m) | drift \|δ₄(400)−δ₄(20)\| | déficit \|δ₄−1\| (20·m) | drift/déficit | erro-padrão da média (rel., 20·m) | drift / erro-padrão |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **TCG n=60** | 0,841421 | 0,839791 | 0,841879 | **4,58·10⁻⁴** | 0,158579 | **0,29 %** | 1,47·10⁻³ | **0,31** |
| **Paley q=197** | 0,975215 | 0,973336 | 0,971695 | **3,52·10⁻³** | 0,024785 | **14,2 %** | 9,70·10⁻⁴ | **3,63** |
| **Paley q=293** | 0,996400 | 0,995585 | 0,996313 | **8,79·10⁻⁵** | 0,003600 | **2,4 %** | 4,60·10⁻⁴ | **0,19** |

`δ₄(20·m)` reproduziu `B002-parcial.json` **bit-exatamente nas três escalas**
(`reproduzB002 = true`), o que fecha a reprodução exigida.

**Leitura contra o critério declarado antes de rodar** ("se `|δ₄(400·m) − δ₄(20·m)|` for da
ordem de `|δ₄−1|` em qualquer escala Paley, o déficit Paley é artefato de mistura"):

- **TCG n=60 — robusto, e o caso mais importante.** O drift é **0,29 % do déficit** e fica
  **abaixo do erro-padrão da média** (0,31 σ̄). O déficit de 13–27 σ do TCG **não se move
  com a mistura**. Este era o desfecho que abriria a nota como problema grave; não abriu.
- **Paley q=293 — robusto.** Drift 2,4 % do déficit, 0,19 σ̄, e **não monotônico**
  (0,996400 → 0,995585 → 0,996313): é ruído de seed, não deriva.
- **Paley q=197 — robusto, com uma ressalva honesta.** O drift é 14,2 % do déficit
  (longe de "da ordem de"), mas é **3,63×** o erro-padrão da média e é **monotônico**:
  0,975215 → 0,973336 → 0,971695. **A direção importa e é a favorável:** mais mistura
  torna o déficit **maior**, não menor. Sub-mistura não pode ter *criado* o déficit; ela
  o estava *subestimando*. O critério de morte do briefing exige o contrário (δ → 1 com
  mais mistura), e ele não ocorre em nenhuma escala.

**Consequência declarada:** a alínea (c) do pré-registro rascunhado na N-001 ("controle de
mistura obrigatório; se `δ₄` se mover materialmente, a pergunta morre ali") está
**medida e cumprida em exploração**, onde custava minutos — não dentro de uma confirmação.
O argumento de direção da N-001 (LD-003) fica confirmado como medida: **`δ₄` a `20·m` é um
limite superior conservador — o déficit real é igual ou maior.**

---

## 3. ITEM 2 — LITERATURA (o achado que vale mais que os números)

Texto completo, com citações verbatim e ficha bibliográfica, em `pesquisa/direcoes.md`,
entrada **L-001**. Método: PDF primário extraído (`pdftotext -layout`) e lido, **não**
resumo automático de busca — a precaução exigida pelo briefing e pela retratação anterior
do projeto.

**Fonte primária lida integralmente:** M. Krivelevich, B. Sudakov, *Pseudo-random graphs*,
Bolyai Society Mathematical Studies 15, Springer (2006), pp. 199–262; preprint
`arXiv:math/0503745`.

1. **(a) Quasialeatoriedade implica `δ_k(P_q) → 1` para todo k fixo? — SIM, no numerador,
   por teorema. Este é o achado central do item 2.**
   O **Teorema 2.6** daquele survey reproduz a lista de equivalências de
   **Chung–Graham–Wilson, *Quasi-random graphs*, Combinatorica 9 (1989), 345–362**,
   incluindo `P1(l)`: *"For a fixed `l ≥ 4`, for all graphs `L` on `l` vertices,
   `N*_G(L) = (1+o(1)) n^l p^{|E(L)|}(1−p)^{C(l,2)−|E(L)|}`"* — isto é, **a contagem de
   toda subestrutura fixa converge para o valor aleatório**, e é *equivalente* à
   quasialeatoriedade fraca. O mesmo survey estabelece (seção 3, exemplo 3) que `P_q` é
   fortemente regular `(q, (q−1)/2, (q−5)/4, (q−1)/4)` com segundo autovalor `(√q+1)/2`,
   logo é `(n,d,λ)`-grafo com `λ/d → 0`. E o **Teorema 4.10** (atribuído a N. Alon)
   dá a versão quantitativa: o número de cópias de `H` fixo (r arestas, s vértices, grau
   máximo Δ) num `(n,d,λ)`-grafo é `(1+o(1)) n^s/|Aut(H)| · (d/n)^r`, desde que
   `n ≫ λ(n/d)^Δ` — que para `P_q` e `H=K_k` vira **`q ≫ 4^{k−2}`**, satisfeita para todo
   k fixo quando `q → ∞`.
   **Consequência direta para o lab:** a pergunta que a N-001 queria pré-registrar como
   `IPR-P-001` (*"`|δ₄(P_q)−1|` decai a 0 ou satura em c>0?"*) **tem resposta "decai" na
   literatura**. Uma confirmação seria **validação numérica da literatura (Artigo 5.3)**,
   não descoberta. **A pergunta da N-001 mudou de categoria.** Isso vale mais que
   qualquer número do item 3, exatamente como o briefing previu.
2. **(b) Taxa de convergência do erro de tamanho finito em k e q? — NÃO ENCONTRADA.**
   O que a literatura dá é um **limiar**, não uma taxa: a hipótese `q ≫ 4^{k−2}` do
   Teorema 4.10 (= 4, 16, 64 para k = 3, 4, 5) — cresce **exponencialmente em k**. Isso é
   qualitativamente consistente com o dado do lab (o erro piora fortemente com a ordem do
   observável), e explica por que `q ≤ 197` já é regime pré-assintótico em k=5, mas **não
   é** uma expansão assintótica do erro. Não achar (§17) não prova que não exista.
3. **(c) Assintótica de `E[N_k]` em d-regular aleatório uniforme? — SIM para Paley,
   NÃO para TCG.** C. Greenhill, M. Isaev, B. D. McKay, *Subgraph counts for dense random
   graphs with specified degrees*, **Combinatorics, Probability and Computing 30 (2021),
   460–497** (`arXiv:1801.09813`; antecessor: McKay, `arXiv:1002.3018`, CPC 2011) dão
   expressões assintóticas para o número esperado de cópias de um grafo fixo em grafo
   aleatório uniforme com sequência de graus dada, na faixa
   `d_j = λn + O(n^{1/2+ε})`. **`P_q` cai exatamente nessa faixa** (`λ = 1/2`), logo
   `δ_k(P_q)` é razão de duas quantidades com assintótica conhecida e a pergunta Paley é
   **analítica, não numérica**. **O TCG está fora da faixa** — os graus do grafo de
   coprimalidade se afastam de `λn` por `Θ(n)` (`φ(n)/n` varia ~0,3–1), muito além de
   `O(n^{1/2+ε})`.

**A assimetria é o ponto:** a literatura **derruba o teto de recompensa do ramo Paley** e
**não toca o ramo TCG**.

**Ressalvas que assumo (§17):** (i) o original da Combinatorica é pago e **não foi
aberto** — `P1(l)` foi lida **citada** dentro do survey de Krivelevich–Sudakov, que é
fonte primária acessível dos próprios autores, com a ficha bibliográfica conferida na
lista de referências; (ii) **não extraí a constante explícita** de Greenhill–Isaev–McKay,
então "`δ_k(P_q) → 1` por teorema" está fechado no **numerador** e apoiado, mas não
verificado ponta a ponta, no **denominador**. O apoio numérico é forte —
`δ₃(P_q) = 1,00000` a 5 casas em q=101..389 (exp09/B-002) exigiria que as duas constantes
coincidissem — mas isso é consistência, não prova. Registro como o item que um próximo
ciclo fecharia lendo a fórmula de GIM.

---

## 4. ITEM 3 — TERCEIRO PONTO DA CURVA: k=5

Convenções (§43): `N5` é **contagem absoluta** de K₅; `null5Mean`/`null5Std` são
**média e desvio-padrão amostral sobre as 20 seeds** das contagens absolutas de K₅ no null;
`delta5 = N5/null5Mean` é **razão adimensional**; `absDev5 = |delta5 − 1|` é **diferença
absoluta da razão**. `minAccepted5 = targetAccepted5 = 20·m` em **todas** as 12 escalas
medidas (as 240 realizações do null atingiram o alvo).

### Tabela 1 — TCG_n: `δ₅` ao lado de `δ₄` e `δ₃`

| n | m | N₅(TCG) | ⟨N₅(null)⟩ ± σ (20 seeds) | min / max | **δ₅** | 1−δ₅ | δ₄ | 1−δ₄ | δ₃ | **(1−δ₅)/(1−δ₄)** | (1−δ₄)/(1−δ₃) |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 30 | 277 | 6 449 | 8 806,35 ± 213,48 | 8 408 / 9 174 | **0,732312** | 0,26769 | 0,859167 | 0,14083 | 0,951993 | **1,901** | 2,934 |
| 35 | 383 | 14 417 | 20 552,45 ± 403,03 | 19 984 / 21 375 | **0,701474** | 0,29853 | 0,837586 | 0,16241 | 0,942727 | **1,838** | 2,836 |
| 40 | 489 | 25 860 | 37 530,80 ± 647,71 | 36 070 / 38 663 | **0,689034** | 0,31097 | 0,828043 | 0,17196 | 0,938305 | **1,808** | 2,787 |
| 45 | 627 | 56 199 | 76 474,70 ± 1 161,73 | 74 299 / 78 831 | **0,734870** | 0,26513 | 0,853450 | 0,14655 | 0,947149 | **1,809** | 2,773 |
| 50 | 773 | 99 071 | 135 919,25 ± 2 020,90 | 132 136 / 139 246 | **0,728896** | 0,27110 | 0,851253 | 0,14875 | 0,946975 | **1,823** | 2,805 |
| 55 | 939 | 160 373 | 223 869,60 ± 2 953,34 | 218 634 / 229 822 | **0,716368** | 0,28363 | 0,843095 | 0,15691 | 0,943664 | **1,808** | 2,785 |
| 60 | 1 101 | 235 389 | 329 017,35 ± 4 724,87 | 322 455 / 341 847 | **0,715430** | 0,28457 | 0,841421 | 0,15858 | 0,942581 | **1,795** | 2,762 |

`δ₃` e `δ₄` desta tabela são reproduzidos pelo próprio script e batem bit-exatamente com
`B002-parcial.json` (`reproduzB002_delta4 = true` nas 7 escalas).

### Tabela 2 — Paley P_q: `δ₅` ao lado de `δ₄` e `δ₃`

| q | m | N₅(P_q) | C-075 ok? | ⟨N₅(null)⟩ ± σ (20 seeds) | min / max | **δ₅** | \|δ₅−1\| | δ₄ | δ₃ | (1−δ₅)/(1−δ₄) |
|---:|---:|---:|:---:|---:|---:|---:|---:|---:|---:|---:|
| 29 | 203 | 0 | ✓ | 34,60 ± 10,92 | 17 / 61 | **0,000000** ⚠ | 1,00000 | 0,880503 | 0,996319 | 8,368 ⚠ |
| 53 | 689 | 1 378 | ✓ | 1 475,35 ± 146,38 | 1 212 / 1 891 | **0,934016** | 0,06598 | 0,966312 | 0,999873 | 1,959 |
| 101 | 2 525 | 36 360 | ✓ | 56 161,80 ± 1 434,15 | 53 664 / 59 270 | **0,647415** | 0,35259 | 0,942314 | 0,999943 | 6,112 |
| 149 | 5 513 | 385 910 | ✓ | 451 368,80 ± 7 397,23 | 436 347 / 468 060 | **0,854977** | 0,14502 | 0,973352 | 1,000298 | 5,442 |
| 197 | 9 653 | 1 660 316 | ✓ | 1 946 067,20 ± 22 048,67 | 1 915 310 / 1 998 879 | **0,853165** | 0,14684 | 0,975215 | 1,000688 | 5,924 |

⚠ **q=29 é degenerado e NÃO deve ser lido como déficit graduado.** `N₅(P_29) = 0` porque
`P_29` simplesmente **não tem K₅** (`ω(P_29) = 4`); `δ₅ = 0` exatamente. É exclusão dura,
não pressão contínua — a linha está na tabela por completude e está **excluída de toda
leitura** abaixo. A coluna `N₅(P_q)` inteira é **validação numérica do claim C-075**
(confirmado no REGISTRY), não achado deste lab; a coluna nova é `δ₅`, a **razão**.

### Estrutura vs ruído — explícito (exigência do briefing)

σ **relativo por seed** do null em k=5 (`σ/⟨N₅(null)⟩`, a escala do ruído em `δ₅`) e
erro-padrão da média (`σ/√20`), com o veredito de separação:

| escala | \|δ₅−1\| | σ/seed | erro-padrão da média | separação (1 realização) | separação (média de 20 seeds) | veredito |
|---|---:|---:|---:|---:|---:|---|
| TCG n=30 | 0,26769 | 2,42 % | 0,542 % | **11,0 σ** | 49,4 σ̄ | estrutura |
| TCG n=35 | 0,29853 | 1,96 % | 0,438 % | **15,2 σ** | 68,1 σ̄ | estrutura |
| TCG n=40 | 0,31097 | 1,73 % | 0,386 % | **18,0 σ** | 80,6 σ̄ | estrutura |
| TCG n=45 | 0,26513 | 1,52 % | 0,340 % | **17,5 σ** | 78,1 σ̄ | estrutura |
| TCG n=50 | 0,27110 | 1,49 % | 0,332 % | **18,2 σ** | 81,5 σ̄ | estrutura |
| TCG n=55 | 0,28363 | 1,32 % | 0,295 % | **21,5 σ** | 96,2 σ̄ | estrutura |
| TCG n=60 | 0,28457 | 1,44 % | 0,321 % | **19,8 σ** | 88,6 σ̄ | estrutura |
| Paley q=53 | 0,06598 | 9,92 % | 2,218 % | **0,67 σ** | 2,97 σ̄ | **NÃO separa numa realização**; marginal mesmo na média |
| Paley q=101 | 0,35259 | 2,55 % | 0,571 % | **13,8 σ** | 61,8 σ̄ | estrutura |
| Paley q=149 | 0,14502 | 1,64 % | 0,366 % | **8,9 σ** | 39,6 σ̄ | estrutura |
| Paley q=197 | 0,14684 | 1,13 % | 0,253 % | **13,0 σ** | 58,0 σ̄ | estrutura |

Ou seja: em k=5 o ruído relativo do null **é maior** que em k=4 (TCG: 1,3–2,4 % contra
0,66–1,07 %; Paley: 1,1–9,9 % contra 0,11–8,56 %), como o briefing antecipou — mas o
déficit cresce mais rápido que o ruído, e a separação **melhora**, não piora. A única
escala que continua sem separar numa realização é **Paley q=53** (0,67 σ), e ela também
não separava em k=4 (0,98 σ). **q=53 não deve sustentar leitura alguma.**

### Contraste TCG vs Paley: k=3 → k=4 → k=5

Mesma definição de `exp09` e da N-001: déficit médio do TCG em n∈{50,55,60} dividido por
`|δ(Paley)−1|` na escala Paley indicada. Déficits TCG de referência (média em n=50,55,60):
**1−δ₃ = 0,05559**, **1−δ₄ = 0,15474**, **1−δ₅ = 0,27977**.

| q de referência | contraste **k=3** | contraste **k=4** | contraste **k=5** |
|---:|---:|---:|---:|
| 53 | 437,8× | 4,59× | **4,24×** |
| 101 | 976,6× | 2,68× | **0,79×** |
| 149 | 186,6× | 5,81× | **1,93×** |
| 197 | 80,8× | 6,24× | **1,91×** |

**Em q=101 o contraste passa de 1 (0,79×): o déficit de K₅ do Paley é MAIOR que o do TCG.**
O "discriminante de heterogeneidade aritmética" que valia 436× em k=3 não só colapsa em
k=4 (4,6×) como **se inverte em k=5** numa das escalas. Se `δ_k` fosse um detector de
heterogeneidade de graus, ele deixou de detectar em k=5.

### A razão bruta que o item 3 comprou, e o que ela NÃO autoriza

O briefing pediu `(1−δ₅)/(1−δ₄)` ao lado de `(1−δ₄)/(1−δ₃) ≈ 2,8`, **valores brutos e
para aí**. No TCG:

- `(1−δ₄)/(1−δ₃)` = **2,762 … 2,934** (7 escalas, variação 6,2 % ponta a ponta);
- `(1−δ₅)/(1−δ₄)` = **1,795 … 1,901** (7 escalas, variação 5,9 % ponta a ponta).

**A razão é tão estável quanto antes nas 7 escalas, e é um número diferente.** O ≈2,8
**não se repetiu**: caiu para ≈1,8. Portanto:

> **Os três números são `1−δ₃ ≈ 0,056`, `1−δ₄ ≈ 0,155`, `1−δ₅ ≈ 0,280` (TCG, n=50–60), e
> as duas razões consecutivas são 2,8 e 1,8. Isso não autoriza conclusão sobre "curva de
> pressão".** Três pontos em k não distinguem curva de sequência de três números
> (LT-007), e **não ajustei nada** — nem exponencial, nem potência, nem `2^{k(k−2)/2}` do
> C-079. O que o item 3 mede, e só isso: a razão consecutiva **não é constante em k**, o
> que remove a única leitura que dois pontos permitiam ("fator ~2,8 por nível").

No Paley (excluindo q=29 degenerado e q=53 que não separa), `(1−δ₅)/(1−δ₄)` = **6,11**
(q=101), **5,44** (q=149), **5,92** (q=197) — cerca de **3× a razão do TCG**. Consistente
com o limiar `q ≫ 4^{k−2}` da literatura (item 2): em k=5 o limiar é 64, e q=101–197 está
a 1,6–3,1× dele, ou seja **regime pré-assintótico**. Leio o déficit Paley em k=5 como
**efeito de tamanho finito previsto pela literatura**, não como estrutura aritmética.

---

## 5. ITEM 4 — SEGUNDO NULL INDEPENDENTE: circulante regular aleatório sobre Z_q

Null 2: `S ⊂ Z_q\{0}` simétrico, `(q−1)/4` pares `{x,−x}` sorteados uniformemente entre os
`(q−1)/2` disponíveis, `|S| = (q−1)/2` — **mesmo grau, mesma regularidade, mesmo número de
arestas** (conferido: `m(null) = m(P_q)` exatamente, 2 525 e 5 513), **sem** estrutura de
resíduos quadráticos. 20 seeds. `nullEnsemble: "circulante"`.

| q | δ₃ | δ₄ (circulante) | δ₄ (swap, B-002) | δ₅ (circulante) | σ/seed k=4 | σ/seed k=5 | separação k=4 | separação k=5 |
|---:|---:|---:|---:|---:|---:|---:|---|---|
| 101 | 0,998253 | **0,904237** | 0,942314 | **0,534085** | 16,43 % | 39,93 % | 0,58 σ / 2,61 σ̄ | 1,17 σ / 5,22 σ̄ |
| 149 | 0,997417 | **0,942675** | 0,973352 | **0,748555** | 8,82 % | 24,22 % | 0,65 σ / 2,91 σ̄ | 1,04 σ / 4,64 σ̄ |

**Leitura, com as ressalvas que ela exige:**

1. **O déficit sobrevive a um null construído por mecanismo completamente diferente**, com
   o **mesmo sinal** e magnitude **maior** (δ₄: 0,904 vs 0,942 em q=101). O Artigo 3.2
   exigirá 2 nulos distintos de qualquer proposta futura; agora existem dois, e eles
   concordam em sinal.
2. **Mas o ensemble circulante é MUITO mais ruidoso** — σ/seed de 8,8 % a 39,9 %, contra
   0,4–2,6 % do swap. **Nenhuma das 4 células separa do ruído numa única realização**
   (0,58–1,17 σ); só a média de 20 seeds separa (2,6–5,2 σ̄), e as duas células de k=4
   ficam abaixo de 3 σ̄. Pelo padrão que a N-001 aplicou a si mesma, **isto é evidência
   fraca**, e digo isso com todas as letras.
3. **Confundidor que NÃO controlei:** a distribuição de contagens sobre o ensemble
   circulante é fortemente assimétrica (q=101, k=5: média 68 079, σ 27 187 — σ/média ≈
   0,40), e uma cauda direita pesada **empurra a média para cima e portanto `δ` para
   baixo mecanicamente**. Comparar `N_k(P_q)` à *média* de um ensemble assimétrico não é
   a mesma medida que comparar à média de um ensemble concentrado. Não corrigi isso e não
   o considero resolvido.
4. **O que o item 4 NÃO responde.** A pergunta do briefing era *"o déficit é propriedade
   de `P_q` ou de qualquer grafo regular dessa densidade?"*. O desenho executado mede
   `P_q` **contra** o ensemble circulante; o controle que responderia a pergunta seria
   medir **um circulante aleatório contra o null de swap**. Não estava no escopo do item
   e não o rodei. **A pergunta continua aberta** e é barata.

---

## 6. Faixas de dados tocadas (contaminadas)

Tudo abaixo fica **CONTAMINADO** para confirmação futura.

- **TCG_n**, n ∈ **{30, 35, 40, 45, 50, 55, 60}** — item 3 (k=5) inteiro; n=60 também no
  item 1. Já contaminadas pelo B-002; nada novo se perdeu.
- **Paley P_q**, q ∈ **{29, 53, 101, 149, 197}** — item 3; **{197, 293}** — item 1;
  **{101, 149}** — item 4. Todas já contaminadas pelo B-002.
- **Ground truth:** grafos completos `K_10`, `K_12`; Paley q ∈ **{13, 17}** (exigidos
  nominalmente pelo GT2).
- **NÃO TOCADO, deliberadamente:** Paley `q ≥ 389` (em especial
  {461, 577, 701, 809, 929, 1069}) e TCG `n > 60` — o holdout permanece **intacto**.
  Não precisei dele em nenhum momento e não o toquei. O regime analítico `NS_ANALYTIC`
  do exp07 também não foi tocado.

### Escalas puladas, com motivo

| item | escala | motivo | número |
|---|---|---|---|
| 3 (k=5) | Paley **q=293** (opcional) | `wordOpsEstimadas` acima do teto de 1e9/escala declarado no briefing | **1,056·10⁹** > 1,0·10⁹ |

Nenhuma outra escala foi pulada; nenhuma escala **obrigatória** foi pulada. Custo máximo
efetivamente rodado: 1,518·10⁸ operações de palavra estimadas (Paley q=197, item 3);
tempo máximo por escala: 103,6 s (Paley q=293 ×400, item 1), contra o gatilho de 600 s.
O corte de q=293 em k=5 é por **1,056× o teto** — a escala caberia em tempo (estimativa
~10 s), mas o critério declarado é de operações estimadas e foi aplicado sem exceção,
para não abrir precedente de negociar teto depois de ver o número.

---

## 7. O que parece estrutura

1. **O déficit do TCG é imune à mistura da cadeia de swaps.** Drift de `δ₄` entre `20·m` e
   `400·m` = 4,58·10⁻⁴, **0,29 % do déficit** e **abaixo do erro-padrão da média**. O
   resultado mais forte do lab não é artefato do protocolo de randomização. *(item 1)*
2. **O TCG tem déficit em k=5, maior que em k=4, e ele é a 11–22 σ de uma única
   realização.** `δ₅(TCG)` = **0,689–0,735** em n=30..60, contra `δ₄` em 0,828–0,859 e
   `δ₃` em 0,938–0,952. *(item 3)*
3. **A razão consecutiva `(1−δ_{k+1})/(1−δ_k)` é estável em n mas NÃO é constante em k:**
   2,762–2,934 (k=3→4) e **1,795–1,901** (k=4→5), cada uma com < 6,3 % de variação nas 7
   escalas. Valor bruto observado; **nenhum ajuste**. *(item 3)*
4. **O contraste TCG-vs-Paley continua desabando com k e chega a se inverter:**
   436× (k=3) → 4,6× (k=4) → **1,9×** (k=5) na escala comparável, e **0,79×** em q=101
   (Paley com déficit maior que o TCG). *(item 3)*
5. **O déficit de `P_q` sobrevive a um segundo null, independente por construção**
   (circulante regular aleatório), com mesmo sinal — mas com separação fraca
   (2,6–5,2 σ̄, < 1,2 σ por realização). *(item 4)*
6. **C-074 e C-075 reproduzidos exatamente** em 7 escalas Paley cada. Validação numérica
   dos claims, não resultado novo.

## 8. O que parece ruído, transiente, ou já explicado pela literatura

1. **O déficit `δ₅(P_q)` é grande (14–35 %) mas está no regime pré-assintótico previsto.**
   O limiar do Teorema 4.10 para `K_5` em `P_q` é `q ≫ 4³ = 64`; q = 101–197 está a
   1,6–3,1× dele. Leio o déficit Paley em k=5 como **efeito de tamanho finito**, e não o
   apresento como estrutura aritmética. *(itens 2+3)*
2. **A não-monotonia de `|δ₅(P_q)−1|` em q** (0,066 → 0,353 → 0,145 → 0,147 em
   q=53,101,149,197) não tem explicação neste conjunto de dados. Não extrapolei e não
   ajustei; q=53 sequer separa do ruído.
3. **`δ₅(P_29) = 0` é degenerado** — `ω(P_29)=4`, não há K₅ para contar. Exclusão dura,
   não pressão graduada; excluído de toda leitura.
4. **O drift monotônico de `δ₄(P_197)` com a mistura** (3,63 σ̄) é real mas pequeno
   (14,2 % do déficit) e vai na direção que *aumenta* o déficit. Não é artefato; é
   evidência de que `20·m` subestima ligeiramente.
5. **A magnitude do déficit circulante (item 4) é suspeita de viés de assimetria**
   do ensemble (ver §5, ressalva 3). Não a uso como número.

## 9. Limitações e cautelas registradas

- **Não decompus o TCG por vértices universais** em k=5 (nem em k=4). Contei K₅ direto no
  grafo inteiro por bitset ancorado em 3 níveis. Nenhum número desta nota depende da
  decomposição de k=3.
- **Nenhum laço quíntuplo sobre adjacência.** O contador é extensão do K₄ ancorado do
  B-002 por mais uma interseção de vizinhança por bitset; custo ~`(m + #K₃ + #K₄)·W`
  palavras. A bit-exatidão do GT3 é a evidência de que a extensão não mexeu em `δ₄`.
- **Não persegui forma fechada de `δ_∞(k)`** por configuration model (Newman/Chung–Lu) —
  proibido, e beco sem saída já documentado.
- **Não estendi ao regime analítico** (`NS_ANALYTIC`, n até 1600) — fora do briefing.
- **Não toquei o holdout** `q ≥ 389` / `n > 60`, e **não precisei dele**.
- **§27 (controles estatísticos):** não calculei correlação, R², informação mútua nem
  qui-quadrado — só contagens e razões de contagens. §27 não se aplica; o controle
  exigível (permutação preservando a marginal = swap preservando a sequência de graus) **é**
  o desenho, e o item 4 acrescenta um segundo controle por ensemble independente.
- **§28:** 20 seeds em todas as 23 medições (9 do item 1, 12 do item 3, 2 do item 4),
  sempre com `⟨θ⟩ ± σ` **e** min/max reportados. Nenhuma conclusão de 1 realização — e as
  escalas onde 1 realização não bastaria (Paley q=53, item 4 inteiro) estão nomeadas.
- **§44 (gate de tautologia):** não escrevi nenhuma fórmula fechada nova. A única fórmula
  usada é a de C-075 (e C-074), que já passou pelo processo dela e aqui entrou apenas como
  oráculo. Nada a avaliar fora do domínio.
- **§30:** GT1/GT2/GT3 rodados e impressos antes de qualquer número novo, com PASSOU por
  item; o script aborta antes de medir se qualquer um falhar.
- **Item 2, ressalva de fonte:** originais pagos (Combinatorica 1989) lidos **citados**
  dentro do survey primário de Krivelevich–Sudakov; constante explícita de
  Greenhill–Isaev–McKay **não extraída** (ver §3).
- Faixa: `n ≤ 60`, `q ≤ 293`. Só k = 3, 4 e 5.

---

## 10. Recomendação

**Explorar mais (novo briefing) — mas com o alvo mudado, e o ramo Paley rebaixado.**
Não estou rodando veredito, não promovo nada e não escrevo proposta; a decisão é do diretor.

Justificativa, na ordem em que os itens mudaram o quadro:

1. **O item 2 é o que mais move a agulha, e move contra a `IPR-P-001`.**
   `δ_k(P_q) → 1` para todo k fixo é **corolário conhecido** (CGW `P1(l)` +
   Teorema 4.10 de Alon), e o denominador tem assintótica conhecida para o caso Paley
   (Greenhill–Isaev–McKay 2021). O teto de recompensa da pergunta "decai ou satura" é
   **validação numérica da literatura (Artigo 5.3)**. Recomendo **não gastar a tentativa
   restante do Artigo 6.3 no ramo Paley** — e o custo de descobrir isso foi uma busca
   bibliográfica, exatamente como o briefing apostou.
2. **O item 1 limpou o confundidor, e limpou a favor.** O déficit não é artefato de
   mistura em nenhuma das três escalas; no TCG o drift fica abaixo do erro-padrão da
   média. Isso **fortalece o ramo TCG** e retira da mesa a alínea (c) do pré-registro
   rascunhado na N-001.
3. **O item 3 comprou exatamente o que o briefing previu que compraria, e não mais.**
   A resposta é: **a razão ≈2,8 não se repete** — ela vira ≈1,8. Os três números não
   sustentam leitura de curva, e **digo isso em vez de construir narrativa sobre eles**.
   O achado utilizável é o outro: o contraste TCG-vs-Paley colapsa de 436× para ~1,9× e
   **se inverte** em q=101, o que sugere que `δ_k` deixa de ser discriminante de
   heterogeneidade aritmética assim que k cresce.
4. **O ramo TCG é o único que a literatura não alcança.** Greenhill–Isaev–McKay cobre
   `d_j = λn + O(n^{1/2+ε})`; o TCG viola isso por `Θ(n)`. Se há pergunta com teto de
   recompensa alto neste lab, ela está **no TCG**, não no Paley.

**Duas perguntas baratas que um próximo briefing de exploração caberia** (nenhuma delas é
proposta, e nenhuma precisa do holdout):

- **O controle que o item 4 não fez:** medir um **circulante regular aleatório contra o
  null de swap** (mesma densidade, mesma regularidade). Se ele exibir o mesmo déficit que
  `P_q` exibe, o "déficit Paley" é do ensemble, não de Paley — e isso encerra o ramo Paley
  por dentro, sem depender da literatura. Custa minutos.
- **A pergunta `D-001` do backlog, agora em k=4 e k=5:** preencher a célula
  "regular + exclusão" (coprimalidade restrita a `[n,2n]`). Com `δ₄` e `δ₅` na mão, o teste
  que separa "heterogeneidade de graus" de "restrição de exclusão" fica mais forte do que
  era em k=3 — e o colapso/inversão do contraste (item 3, §7.4) é exatamente o sintoma que
  esse teste explica ou não.

---

## Desfecho

**ARQUIVADA em 2026-07-30, por Artigo 6.4** (nota não convertida em proposta em 3 ciclos).
Registro retroativo de decisão **já tomada e documentada** — não é julgamento novo.

**Motivo:** os quatro itens desta nota fecharam questões em vez de abrirem uma pergunta
pré-registrável própria. O item 1 (mistura) **eliminou um confundidor** e não gera hipótese; o
item 2 (`L-001`) **encerrou o ramo Paley** como pesquisa (Artigo 5.3); o item 3 (k=5)
entregou o terceiro ponto e a nota **corretamente se recusou** a ajustar curva sobre três
pontos (`LT-007`); o item 4 (null circulante) declarou por escrito que **não respondia** a
pergunta que o motivou — o desenho correto (circulante *contra* o null de swap) foi executado
depois, no item 1 da `N-003`, e é o que encerrou o ramo por medida própria.

**O que da nota permanece válido e reutilizável:** o déficit do TCG **não é artefato de
mistura** (drift de `δ₄` entre `20·m` e `400·m` = 4,58·10⁻⁴, 0,29 % do déficit, abaixo do
erro-padrão da média) — este resultado é **carregado adiante** e sustenta o null
pré-registrado usado de `B-004` a `B-007`. Mais o levantamento `L-001` (em
`pesquisa/direcoes.md`) e as lições **`LT-010`** e **`LT-011`**.

**Pode reabrir?** A parte Paley, não (LOG "O que NÃO fazer" item 14). A parte TCG não foi
arquivada — ela continua viva na cadeia `N-003` → `N-004` → `N-005` → `B-007`, e é lá que
deve ser cobrada, não aqui.
