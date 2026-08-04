# LOG DE PESQUISA — Inevitabilidade Estrutural: Primos, Ramsey e Grafos

> **Regra:** todo agente DEVE ler este arquivo ANTES de propor qualquer
> experimento neste lab (`AGENTS.md` §1 e §45.3).
> **Relação com `LOG.md`:** aquele é o diário **cronológico** (484 linhas, uma
> entrada por sessão, com anomalias §35 e explorações §34). Este é o índice
> **curado**: o que já sabemos, o que não repetir e o que vem a seguir.
> **Código:** `codigo/` · **Hipóteses:** `hipoteses/` · **Validações:** `validacoes/`

---

## Onde a pesquisa realmente está

O lab nasceu de uma intuição ampla (primos e Ramsey como "estruturas
inevitáveis") e convergiu para um objeto concreto e mensurável: o déficit

```
δ_graus(k,n) = N_k(TCG_n) / ⟨N_k(null grau-preservado)⟩
```

no grafo de coprimalidade `TCG_n`. Toda a atividade de jul–ago/2026
(Exp04–Exp09 e `N-001`–`N-008`) girou em torno dele. A linha **H5 foi arquivada
por medida em 2026-08-03**, no desfecho C pré-registrado da `N-008`: no alvo de
mistura convergido, `δ_k` não separou o `TCG_n` do componente `F`. As hipóteses
H1, H2 e H4 continuam **R0 pendentes**, nunca testadas.

---

## Inventário de hipóteses

| # | Hipótese | Nível | Status |
|---|---|:---:|:---:|
| H1 | Primos como forma básica de inevitabilidade | R0 | 🟡 pendente, nunca testada |
| H2 | Aritmética codificada no Grafo de Cayley | R0 | 🟡 pendente, nunca testada |
| H3 | Polinômio de clique = Binômio de Newton | R0→R1 | ✅ identidade verificada (`C(K_n,x)=(1+x)^n`) |
| H4 | Distribuição de cliques controlada por Ramsey | R0 | 🟡 pendente, nunca testada |
| H5 | Indexação combinádica de cliques / linha `δ_k` | R0→R2 histórico | 🗄️ **ARQUIVADA POR MEDIDA** (`N-008`, desfecho C; sem promoção) |
| H5b | Excesso de cliques é k-ádico | R1 | ❌ **REFUTADA com reversão de sinal** (Exp04) |
| H5c | Pressão de exclusão colapsa sob reescala | R1 | ⚠️ inconclusiva; achado maior no lugar (Exp05) |
| H5d | Limite pontual δ_∞(k) | R1 | 🗄️ arquivada com a linha H5; Exp06/06b fecharam a rota de forma fechada |
| H5e | Universais exatos + β-model no core | R2 | ✅ **PASSOU** (Exp07) |
| H5f | Colapso grafônico em φ(n)/n | R1 | ✅ PASSOU (Exp08) |
| H5g | δ discrimina heterogeneidade aritmética | R1 forte | 🗄️ **ARQUIVADA/REFUTADA COMO LEITURA**. O contraste cai 436×→4,6×→1,9× (k=3→4→5), inverte em q=101 e a `N-004` mede déficit com `cvGraus = 0` exato. Os números exploratórios seguem válidos; o enunciado causal, não |

---

## O arco em uma página

**1. O excesso que não era.** Exp01/Exp02 mostraram que `TCG_n` tem mais
cliques que `G(n,p)` (20 seeds, R2). Parecia estrutura aritmética.

**2. A reversão (Exp04, 17/jul).** Contra um null que **preserva a sequência de
graus** (double-edge swap Maslov–Sneppen), o resultado inverteu: o null tem
**mais** cliques que o TCG em todo k≥3 (razão 0,454 → 0,168 conforme n=30→50;
z até −24). O excesso do Exp02 era atribuível aos **graus** (vértice 1
universal + hubs primos), não à restrição k-ádica. Condicionada aos graus, a
coprimalidade age como **déficit**: a regra "no máximo 1 múltiplo por primo"
proíbe combinações que o null empilha livremente.

Robustez conferida: razão estável de 0,5m a 250m swaps aceitos — não é
sub-mistura; ground truth (K4, ω=π(n)+1) passou; graus idênticos em todas as
realizações.

**3. O objeto novo.** O déficit δ virou o observável. Exp05 buscou colapso de
escala e deu **inconclusivo pelo critério pré-registrado** — mas achou algo
melhor: δ(k,n) é **quase invariante em n** a k fixo (δ(3)=0,938–0,952 em 7
escalas), e k*≈6,3–6,8 é **plano** enquanto ω cresce de 11 para 18. Estrutura
fina: salto não-monotônico de δ em k≥7 entre n=40→45, coincidindo com a entrada
dos primos 41 e 43.

**4. Dois becos sem saída (Exp06, Exp06b).** Forma fechada via configuration
model falhou **nas duas direções**: Newman esparso subcorrige (δ→0,82), Chung–Lu
denso sobrecorrige (δ→3,0). O valor empírico δ_emp(3)≈0,945 sobreviveu a ambos.

**5. O impasse resolvido (Exp07, R2).** Duas correções estruturais: (i) vértices
de grau n−1 ({1} ∪ primos em (n/2,n]) são universais em **toda** realização e
exigem tratamento **exato**, não probabilístico — decomposição
`T = C(u,3) + C(u,2)·n_c + u·m_c + T_core`, conferida em 140/140 realizações;
(ii) no core, o β-model `p_ij = x_i x_j/(1+x_i x_j)` (máxima entropia, saturação
correta no regime denso) captura `E[T_core]`. Resultado:
**δ_∞(3) ≈ 0,9293** (n=1600), com `E[T]_β/⟨null⟩ ∈ [1,006, 1,012]` decrescente.

**6. Redução dimensional (Exp08).** Os multiplicadores `x_i` colapsam numa
função `ξ(g)` com `g = φ(i)/i` (CV intra-bin 0,04–0,05): δ_∞(3) é funcional só
da distribuição de φ(n)/n, via β-graphon — de matriz n×n para integral 1D.

**7. δ como discriminante (Exp09, R1 forte).** Em grafos de Paley `P_q`
(aritméticos mas **regulares**), δ = 0,9963 (q=29) → **1,0000 ± 0,0007** (q≥53),
com a fórmula exata `T = q(q−1)(q−5)/48` conferida em 7 escalas. **Contraste de
436×** com o déficit do TCG. Conclusão: **o déficit é assinatura de
heterogeneidade aritmética de graus, não de aritmética em si.**

---

**8. O contraste não sobrevive intacto um degrau acima (N-001, 27/jul, k=4).**
Primeiro resultado do lab sob o loop. Ground truth 3/3 (K₄ em `K_10`/`K_12`;
`N₄(P_q)` bate `C-074` nas 7 escalas; k=3 reproduzido **bit-exato** contra
exp07/exp09), 14 escalas, 39,6 s de parede contra teto de 90 min.

- **TCG:** `δ₄ = 0,828–0,859` (n=30..60) contra `δ₃ = 0,938–0,952`. O déficit
  relativo `(1−δ₄)/(1−δ₃) = 2,76–2,93` é estável nas 7 escalas (< 6 % ponta a
  ponta). Separação: 13–27σ de uma realização → **estrutura**.
- **Paley:** `δ₄` **nunca é 1,0000** — `|δ₄−1|` entre 0,0036 e 0,1195, de 36× a
  1013× maior que `|δ₃−1|` na mesma escala. Nas duas menores escalas (q=29, 53)
  o "déficit" é **menor que o σ de uma única realização** (1,4σ e 0,98σ): só a
  média de 20 seeds o separa. É o caso didático de por que o §28 existe.
- **O contraste TCG-vs-Paley colapsa:** 436× (k=3, q=53) → **4,6×** (k=4);
  1802× → 27,8× mesmo em q=389. A leitura do Exp09 ("δ discrimina
  heterogeneidade aritmética") é **dependente da ordem do observável** e não
  pode ser enunciada sem dizer em que k foi medida.
- **Ambiguidade central, não resolvida:** `|δ₄(P_q)−1| → 0` devagar, ou satura
  em `c > 0`? Nenhum número da nota decide. Confundidor conhecido e **não
  medido**: sensibilidade ao comprimento da cadeia de swaps.

**9. O ramo Paley saiu da pesquisa por leitura, não por medida (N-002, 28/jul).**
Segundo resultado do lab sob o loop. Os **4 itens** do `B-003` rodaram, ground
truth 3/3 (K₅ em `K_10`=252/`K_12`=792; `N₅(P_q)` bate `C-075` em q∈{13,17,29,53};
`δ₄` reproduzido **bit-exato** contra `B002-parcial.json`), 283,7 s contra teto de
90 min, **1** escala pulada por teto de custo declarado (`P_293`, k=5,
`wordOpsEstimadas` = 1,056·10⁹ > 1·10⁹ — e o executor **não negociou o teto depois
de ver o número**, o que é o comportamento certo).

- **Item 1 (mistura) — o déficit NÃO é artefato de swap, e o TCG é o caso limpo.**
  Drift de `δ₄` entre `20·m` e `400·m`: **4,58·10⁻⁴** no TCG n=60, **0,29 % do
  déficit** e **abaixo do erro-padrão da média** (0,31 σ̄). Em Paley q=197 o drift é
  14,2 % do déficit e monotônico (3,63 σ̄), mas **na direção que aumenta o
  déficit** — sub-mistura estava *subestimando*, não *criando*. O critério de morte
  pré-declarado exigia o contrário e não ocorreu em nenhuma escala.
- **Item 2 (literatura) — o achado que vale mais que os números.**
  `δ_k(P_q) → 1` para todo `k` fixo é **corolário conhecido** de
  quasialeatoriedade (Chung–Graham–Wilson `P1(l)`, via Teorema 2.6 do survey
  Krivelevich–Sudakov `arXiv:math/0503745`; Teorema 4.10 de Alon dá o limiar
  `q ≫ 4^{k−2}`), e o denominador tem assintótica conhecida na faixa de `P_q`
  (Greenhill–Isaev–McKay, CPC 30 (2021) 460–497). **A pergunta do ramo Paley mudou
  de categoria para validação numérica da literatura (Artigo 5.3)** — e o TCG
  está **fora** dessa faixa (graus desviam `Θ(n)` contra `O(n^{1/2+ε})`), logo
  intocado pela literatura.
- **Item 3 (k=5) — o terceiro ponto, e o que ele não autoriza.** TCG:
  `δ₅ = 0,689–0,735` (n=30..60), 11–22 σ de **uma** realização. A razão consecutiva
  `(1−δ₅)/(1−δ₄) = 1,795–1,901` é tão estável em `n` quanto a anterior
  (`(1−δ₄)/(1−δ₃) = 2,762–2,934`) — **e é um número diferente.** O ≈2,8 **não se
  repetiu**. Nenhum ajuste foi feito, corretamente: três pontos em `k` não
  distinguem curva de sequência de três números (LT-007).
- **O contraste TCG-vs-Paley se INVERTE.** 436× (k=3) → 4,6× (k=4) → **1,9×**
  (k=5), e **0,79×** em q=101 — o déficit de K₅ do Paley fica **maior** que o do
  TCG. Se `δ_k` fosse detector de heterogeneidade de graus, ele deixou de detectar
  em k=5. A leitura publicável do lab (Exp09) está **sob suspeita** e não foi
  promovida.
- **Item 4 (segundo null, circulante) — sinal certo, evidência fraca, e um
  confundidor não corrigido.** O déficit de `P_q` sobrevive a um ensemble
  construído por mecanismo totalmente diferente, com mesmo sinal e magnitude maior
  (`δ₄`: 0,904 vs 0,942 em q=101), **mas** o ensemble é 4–20× mais ruidoso e
  **nenhuma das 4 células separa numa realização** (0,58–1,17 σ). A nota declara
  isso com todas as letras, e declara também que o desenho **não responde** a
  pergunta que motivou o item — para isso seria preciso medir o circulante
  **contra o null de swap**, não `P_q` contra o circulante.

**10. O ramo Paley morreu por medida própria, e a célula do `D-001` não é
alcançável por recorte (N-003, 28/jul).** Terceiro resultado do lab sob o loop. Os
**4 itens** do `B-004` rodaram, **zero escalas puladas**, 32,8 s contra teto de
90 min (0,6 %), ground truth **4/4** (K₃/K₄/K₅ em `K_10`/`K_12`; `δ₃`/`δ₄`/`δ₅`
reproduzidos **bit-exatos** contra `B003-parcial.json` em TCG n=60 e Paley q=101;
construtores `INT`/`COMP` conferidos contra força bruta por `gcd`;
`betaFitMaxErroGrauRel` máximo 4,201·10⁻¹⁰ contra teto 1·10⁻⁶).

- **Item 1 (triagem) — `δ_k` NÃO separa `P_q` de um circulante regular aleatório.**
  Medido o circulante **como grafo REAL** contra o null de swap: o ensemble **não tem
  déficit nenhum** (⟨δ₃⟩ = 1,002, ⟨δ₄⟩ = 1,043, ⟨δ₅⟩ = 1,213 em q=101, **todos ≥ 1**),
  o que **refuta o desfecho (a)** pré-declarado pelo briefing. E `P_101`/`P_149` caem
  **dentro** da faixa do ensemble em **6/6 células**, a **0,05–1,17 σ** da média dele:
  um circulante sorteado tem `δ₅` entre 0,429 e 1,964 em q=101, e `δ₅(P_101) = 0,647`
  é um sorteio comum. **Correção da nota anterior:** `δ₄(P_101) = 0,942` e
  `δ₅(P_101) = 0,647` da `N-002` são **ruído de ensemble**, não efeito. O ramo Paley
  está encerrado por **medida do próprio lab**, concordando com a literatura da
  `L-001` por mecanismo independente.
- **Item 3 (o `D-001`, maior valor) — negativo limpo: a célula continua vazia.** As
  **duas** famílias candidatas **reprovam o portão de `cvGraus`** em **8/8** células,
  e por mecanismos **opostos**: `INT[n,2n]` é *mais* heterogênea que o TCG
  (razão 1,048–1,101) porque todo primo de `(n,2n]` é universal —
  **`nUniversais(INT) = π(2n) − π(n)` exatamente** nas 4 escalas, previsão do diretor
  confirmada **por medida**; `COMP[n,2n]` é pior ainda (1,36–1,65) porque remover os
  hubs **não regulariza, cria párias**: `grauMin` cai a 1/2/2/3. E no único par bem
  casado em densidade (`TCG` × `INT`), **`cvGraus` não ordena o déficit** — o sinal de
  Δcv é constante em 4/4 e o de Δdéficit concorda em **1/4**.
- **Item 2 (literatura) — o vão ficou mais estreito e melhor definido.** `TCG_n` tem
  **nome e notação publicados, idênticos aos do lab** (Banerjee, `arXiv:2506.10583v2`,
  família atribuída a Erdős, *Mat. Lapok* 12 (1961)); a restrição a `[n,2n]` como
  grafo induzido **não** existe na literatura (o que existe é *coprime mappings*,
  Pomerance–Selfridge 1980 / Daykin–Baines 1963 — mesmo domínio, observável
  diferente); e o vão de Greenhill–Isaev–McKay é **microcanônico**, porque o atalho
  canônico está **provado não servir** (Squartini et al., PRL 115, 268701 (2015)). A
  violação virou medida: `‖Δ‖_∞/n` = 0,351–0,372, **não decrescente**.
- **Item 4 (segundo null) — o TCG tem dois, e a diferença é esperada.** O déficit
  sobrevive ao β canônico com o mesmo sinal e **16,9–18,8 % maior** em n ∈ {40,50,60}.
  O Artigo 3.2 está satisfeito **na letra** — e a própria nota declara que
  canônico-vs-microcanônico **não** é aritmética-vs-acaso, logo isto **não** conta
  como segunda evidência independente. O null β é **5,5–8,5× mais ruidoso** que o
  swap e **não** deve substituí-lo como baseline.

**11. A célula do `D-001` foi preenchida por construção — e a resposta retirou a leitura
publicável do lab (N-004, 29/jul).** Quarto resultado do lab sob o loop. Os **5 itens** do
`B-005` rodaram, **zero escalas puladas, zero cortes**, 52,8 s contra teto de 90 min
(1,0 %), `wordOpsEstimadas` máximo 6,972·10⁷ contra teto 1·10⁹, ground truth **4/4**
(GT1 `K_10`/`K_12` exatos 6/6; GT2 `delta3/4/5` **bit-exatos** contra `B004-parcial.json`
em `TCG n=60` e `COMP n=60`, com o critério de PASS declarado por extenso — cinco
variáveis por `k`, LT-014; GT3 construtor de Kneser por **três** caminhos independentes,
`petersenOK`/`grauRegularOK`/`formulaMatchingOK` todos `true`, 21/21 contagens exatas;
GT4 `grausIdenticosAoTCG = true` em 4/4 escalas × 20 realizações).

- **Item 1 (calibração do zero) — o zero de `δ_k` está no lugar, e isso VALIDA quatro
  ciclos de números em vez de corrigi-los.** `⟨δ_k⟩` de uma realização do null de swap
  medida **como grafo real** contra um null fresco de seeds disjuntos fica a
  **≤ 1,00 erro-padrão da média** de 1 em **12/12 células** (`n ∈ {30,40,50,60}` ×
  k=3,4,5; máximo `|desvioEmErrosPadrao_k| = 0,998`, e ≤ 0,22 σ de **uma** realização).
  **Nenhum `δ_k` já reportado pelo lab precisa de deslocamento corretivo.** O viés é
  positivo em 12/12 mas no máximo `+6,4·10⁻³`, indistinguível de zero no protocolo, e vai
  na direção que **aumentaria** os déficits. Custou **49,6 s dos 52,8 s** de parede e
  fechou o cenário de maior consequência do briefing.
- **Item 3 (a célula, por construção) — HÁ déficit sem heterogeneidade nenhuma.**
  `K(P,2)`, `P ∈ {9,10,11,12}`, passou o portão com **`cvGraus = 0` EXATO** e
  `grauRegularOK = true` em **4/4** escalas, `nUniversais = 0`, densidade 0,600–0,692
  casada com a do `TCG_n` (0,622–0,637). É a **primeira família deste lab a passar o
  portão** que `INT` e `COMP` reprovaram em 8/8 — e passa **por construção**
  (vértice-transitividade), não por sorte. Medido: `delta3` = 0,868–0,933,
  `delta4` = 0,442–0,715, `delta5` = 0,112–0,345 (degenerado em `P=9`, **pré-declarado**),
  com separação de **17,7–51,4 σ** (k=3), **18,1–51,9 σ** (k=4) e **15,4–44,7 σ** (k=5) de
  **uma** realização. **A magnitude NÃO é comparável à do `TCG_n` e a nota não a comparou**
  — a exclusão do Kneser é muito mais dura (`ω = ⌊P/2⌋ ∈ {4,5,6}`).
- **Item 4 (desconfundir densidade) — `cvGraus` não ordena o déficit.** `K(P,3)`,
  `P ∈ {10,11,12}`, portão aprovado 3/3. No par **melhor casado em densidade** que o lab
  já teve: `δ₃(K(11,3)) = 0,5455` (ρ = 0,342, `cvGraus = 0`) contra
  `δ₃(COMP[40,80]) = 0,6133` (ρ = 0,331, `cvGraus = 0,632`) — **mesma ordem, e o REGULAR
  tem o déficit MAIOR**. Em `P=12` (ρ = 0,384) o Kneser dá 0,6376 contra 0,6190 da
  `COMP[50,100]` (ρ = 0,382). **A heterogeneidade da `COMP` não sobra como explicação do
  `δ₃` dela.** Declarado como **observação**, não decisão: as famílias diferem também em
  `|V|` (120–220 contra 24–49) e no mecanismo de exclusão, e a nota **não desconfundiu
  tamanho**.
- **Item 5 (`COMP[61,122]`) — predição pré-registrada bateu.** `N₅ = 336 > 0` e
  `maiorKComN_kPositivo = 5`, no ponto de transição previsto pela aritmética
  (`ω(COMP[n,2n]) ≤ π(√(2n))`; `√122 = 11,045` ⟹ `π = 5`, atingível por
  `{64,111,115,119,121}`). `δ₃/δ₄/δ₅` = 0,6766 / 0,2696 / 0,0400. **É um ponto**, não
  extrapolado.
- **Item 2 (`L-003`) — o teto de recompensa do Kneser se confirmou.** `ω(K(P,r)) = ⌊P/r⌋`
  está publicado (Merino–Mütze–Namrata, STOC 2023, citado verbatim); `N_k(K(P,r))` é
  **identidade combinatória** e foi usada só como ground truth; **`N_k` de Kneser como
  objeto de artigo NÃO foi encontrado** (ausência, §17); random intersection graphs
  **não** antecipam o item 3 (medem outro objeto: aleatório, aresta por interseção **não
  vazia**, regime esparso); e a condição (1.2) de Greenhill–Isaev–McKay tem **duas
  metades** — achado novo em relação à `L-002` —, com o grafo exatamente regular
  satisfazendo a primeira (`‖Δ‖_∞ = 0`) e a segunda sendo sobre **densidade**, também
  satisfeita. **Nenhum número da família Kneser é candidato a descoberta deste lab.**
- **Consequência de direção, e é a que importa:** a **bifurcação 3 — a única que
  destravaria a `IPR-P-002` — NÃO ocorreu**; a **bifurcação 2 ocorreu**. Nada promovido,
  nenhuma proposta escrita, tentativa restante do Artigo 6.3 **não gasta**.
  **Zero faixa limpa consumida além das três famílias novas declaradas** (`K(P,2)`,
  `K(P,3)`, `COMP[61,122]`); holdout `n ∈ {80,100,120}` **intacto**.

**12. A triagem `LT-012` do lado TCG foi feita, achou resíduo — e o nulo mais forte o
absorveu (N-005, 29/jul).** Quinto resultado do lab sob o loop. Os **4 itens** do `B-006`
rodaram na ordem normativa, **zero escalas puladas, zero faixa limpa gasta**, 396,4 s
contra teto de 90 min (7,3 %), `wordOpsEstimadas` máximo 6,168·10⁷ contra teto 1·10⁹,
ground truth **GT1–GT5 todos PASSOU** (GT2 bit-exato em **12/12** razões contra
`B004-parcial.json`, com o critério de PASS declarado por extenso — cinco variáveis por
`k`, LT-014; GT3 `incidenciaReproduzTCG = true` em 4/4 escalas por **três** caminhos
independentes, `mIncidencia = mTcg = 1101` em n=60; GT4 `margensPreservadas` posicional em
**160/160** realizações; GT5 em 80/80).

- **Item 1 (ensemble `R`, o nulo certo pela `LT-002`) — RESÍDUO DETECTADO.** Medido o
  sistema de conjuntos genérico com **as duas margens de `B(n)` exatas e posicionais**
  (swap bipartido) **como grafo real** contra o null de swap: `tcgDentroDaFaixa_k = false`
  em **12/12** células, `zTriagem_k` = **+2,159 a +4,295**, **sinal positivo em 12/12**. É
  o primeiro dado positivo do lab que sobrevive a um nulo que absorve a estrutura de
  incidência inteira. **Direção que ninguém previu:** o `TCG_n` tem déficit **MENOR** que o
  do ensemble de mesmas margens — é *mais* parecido com o próprio null grau-preservado do
  que um sistema de conjuntos aleatório é do dele.
- **Item 3 (ensemble `F` = `R` + `∏ primos ≤ n`) — o resíduo desaparece.**
  `tcgDentroDaFaixa_k = true` em **12/12**, `|zTriagem_k|` = 0,826–1,539, e não "dentro por
  pouco": a menos de 1,6 σ da média em todas as células. A restrição morde forte e está
  quantificada — 0,65–0,82 rejeições por troca aceita, e `radicalMaximoEnsemble` cai de
  1 001–10 387 (33–176× `n`) para **exatamente** `radicalMaximoTCG` (30/39/47/59).
- **A escada, lida na tabela do briefing e não escolhida pelo executor:** `R` fora + `F`
  dentro em **12/12 pares**, sem mistura entre `k` e sem o caso incoerente (`R` dentro +
  `F` fora ⟹ bug de construtor) ⟹ **"o resíduo é a viabilidade de produto — restrição de
  tamanho, NÃO estrutura multiplicativa fina"**, e é **proibido** chamar isso de
  "aritmética" sem qualificador.
- **Item 4 (ensemble `W`, nulo fraco declarado) — o oposto do padrão antecipado.**
  `|zTriagem_k(W)|` = 0,157–0,359, ou seja **8,7× a 20,5× MENOR** que o de `R`, célula por
  célula: o nulo fraco é o que **menos** separa. Medido, escrito, e **não usado como
  evidência** (LT-004).
- **Item 2 (`L-004`) — o teto de recompensa baixou por fonte primária, e é o achado mais
  duradouro da nota.** (i) **Ryser (1957)**, teorema do intercâmbio, é a fonte canônica que
  torna o swap bipartido de margens fixas correto **e padrão** ⟹ nenhum número do `B-006` é
  candidato a "método novo"; (ii) **Erdős–Kac (1940)** é o enunciado publicado da 1ª ordem
  (independência assintótica dos eventos `p | N`, desvio pelo TCL, `log log n`) ⟹ **todo o
  acordo de 1ª ordem entre `TCG_n` e `R`** — densidade a 1,05–2,86 %, `cvOmega` coincidente
  em todas as casas — **é literatura, não achado**; só o resíduo de 2ª ordem é conteúdo
  possível; (iii) o `TCG_n` é um Kneser **não uniforme** com multiplicidades `⌊n/p⌋` e
  **não há nome publicado localizado** para essa variante (ausência, §17); (iv) nada na
  literatura **antecipa** a triagem. Transcrito para `pesquisa/direcoes.md` pelo diretor.
- **Limitação que o próprio executor declarou (§7.3), e é ela que define o ciclo
  seguinte:** `F` restaura **quatro** coisas ao mesmo tempo — viabilidade de produto,
  `nUniversais` **exato** (5/5/7/8, mín = máx em 80/80), densidade (≤ 0,72 %) e `cvGraus`
  (1,78–2,60 %) — logo o "dentro" **não isola** a viabilidade como causa. Sensibilidade
  LT-011 (mediana vs média): concorda em **36/36** células.
- **Consequência de direção:** o desfecho que destravaria a `IPR-P-002` (`R` fora **e** `F`
  fora) **não ocorreu**. Nada promovido, nenhuma proposta escrita, tentativa restante do
  Artigo 6.3 **não gasta**. Despachado o `B-007`, que acrescenta ao degrau intermediário
  pedido pela nota **dois riscos que ninguém tinha notado**: sub-mistura da cadeia restrita
  (que tornaria "dentro da faixa" quase tautológico) e **irredutibilidade** — Ryser garante
  conectividade **sem** restrição, e `F`/`M` restringem.

## O que NÃO fazer

1. **Não tratar excesso de cliques vs `G(n,p)` como evidência de estrutura
   aritmética.** O null errado atribui ao objeto o que é da sequência de graus.
   *Custo real:* a predição registrada da H5b foi refutada **com reversão de
   sinal** — duas heurísticas razoáveis erraram o sinal simultaneamente. Sempre
   condicionar ao null grau-preservado antes de interpretar.
2. **Não perseguir forma fechada de δ_∞(3) via configuration model.** Newman
   esparso e Chung–Lu denso já falharam, em direções opostas (0,82 e 3,0).
   *Custo real:* Exp06 + Exp06b, um ciclo inteiro, declarado "beco sem saída"
   no próprio LOG.
3. **Não esperar forma fechada elementar para δ_∞(3).** Exp08 mostrou que é
   integral 1D, mas a distribuição de φ(n)/n é singular e o β-graphon é
   transcendental. "Reduzido a 1D" ≠ "elementar".
4. **Não tratar universais probabilisticamente.** Vértices de grau n−1 aparecem
   em toda realização; tratá-los como aleatórios foi uma das duas causas do
   fracasso de Exp06/06b.
5. **Não reciclar a busca de precedência como prova de originalidade.** A busca
   de δ_∞(k) em grafos de coprimalidade não achou trabalho anterior — e §17 diz
   que não achar não prova originalidade.
6. **Não injetar nada no REGISTRY/brain.** Nem δ_∞(3), nem o contraste com
   Paley. Exige Proposta + aprovação explícita (§41/§42) e o lab ainda está em
   R2 no melhor caso.
7. **Gate de tautologia (§44) se aplica aqui** para qualquer fórmula fechada que
   **alegue** conteúdo aritmético (traços, Legendre, contagens modulares em
   `P_p`) — avaliar em `p` não-primo antes de promover a R2+. Ferramenta:
   `../sato_tate_vertical_cliques/validacoes/detector_tautologia_polinomial.js`.
   Quantidades puramente combinatórias como δ_∞(k) ficam fora do escopo do gate.
8. **Não estender uma contagem de k=3 para k=4 reusando a estrutura de dados de
   k=3 sem recontar o custo.** `exp09.countTriangles` é tripla aninhada sobre
   `Uint8Array` (`O(q³)`, ~10⁷ em q=389 — aceitável). A mesma forma em K4 vira
   `O(q⁴)`: ~9,5·10⁸ quadruplas **por realização**, ×21 realizações ×7 escalas
   ≈ 10¹¹ operações. O caminho certo já existe neste lab:
   `exp07.countTrianglesBitset` + `popcount32` + `rows` como `Uint32Array`
   (bitset ancorado em triângulo, ~60× mais barato).
   *Custo real:* a tarefa T-001 (briefing B-001, k=4 nas duas famílias) rodou
   >6h, foi encerrada por timeout e entregou **zero artefato** — nem nota, nem
   parcial. Consumiu 1 das 2 tentativas do Artigo 6.3 da linha k=4 e um ciclo
   inteiro do lab, sem nenhuma informação em troca.
9. **Não despachar exploração longa sem checkpoint por escala.** Resultado que
   só é gravado no fim transforma qualquer interrupção em zero informação.
   Gravar cada `(família, escala)` assim que termina custa uma linha e teria
   convertido o timeout de T-001 em 5–8 escalas utilizáveis.
   *Custo real:* o mesmo ciclo do item 8 — a perda foi 100% evitável.
10. **Não apresentar a contagem `N_4(P_q)` NEM `N_5(P_q)` como resultado deste
    lab.** `N_4` é o claim
    **`C-074`** do `REGISTRY` (✅ confirmado 23/mai/2026, fórmula fechada
    `c₄(P_p)` via Somas de Jacobi, `c₄ = p·full_sum/1536`, 147 primos,
    `labs_archive/ramsey_paley_clique/src/c4_corrected.js`). Use-a como
    **oráculo de ground truth** (§30) e, se reportar o número, chame de
    "validação numérica de C-074" (Artigo 5.3). O que pode ser novo aqui é a
    **razão** `δ_4 = N_4/⟨N_4(null grau-preservado)⟩`, nunca a contagem.
    **`N_5(P_q)` idem:** claim **`C-075`** (✅ confirmado 24/mai/2026, `c₅(P_p)`
    via Frobenius de curvas de Legendre, `c₅ = p(p−1)/40·c₃(Γ)`, **147/147
    primos** p≤1997, `labs_archive/ramsey_paley_clique/src/c5_final_verify.js`).
    Achado no portão do brain de 28/jul, ao emitir o B-003. ⚠️ **Não confundir
    `C-075` (`c₅(P_p)`, confirmado) com a retratação R-13** do lab `STV`, que é
    sobre `c₅(Γ)`/`c₇` — objeto diferente, retratado por erro semântico.
    *Custo real (evitado, duas vezes):* o portão do brain do B-001 achou a
    fronteira F-09, concluiu "fórmula fechada é outra pergunta" e a descartou —
    perdendo um oráculo de graça. É o mesmo furo que custou ~2 meses ao lab
    `STV` (`LT-008`), aqui pego antes de custar. O segundo oráculo (`C-075`) só
    apareceu porque o portão de 28/jul repetiu o grep por **termos técnicos
    exatos** em vez de por tema. Repita o grep a cada ordem `k` nova: a F-09 tem
    fórmulas fechadas de `c₂` a `c₅`, e `c₆` está aberta/bloqueada.
11. **Não usar a nota de exploração como se fosse a decisão de direção.** A
    N-001 é excelente e sua recomendação ("explorar mais") foi acatada, mas o
    conteúdo que ela propunha para o próximo passo (`|δ₄(P_q)−1| → 0` ou `→ c>0`,
    em escalas Paley novas) foi **adiado** pelo diretor por três razões que o
    executor não tinha como conhecer: o teto de recompensa pode ser baixo se
    quasialeatoriedade já implicar `δ_k(P_q)→1` (Artigo 5.3), o confundidor de
    mistura estava aberto e é o item mais barato do lab, e a linha tem 1 de 2
    tentativas do Artigo 6.3 gastas. *Custo real (evitado):* gastar revisão
    adversarial + a única tentativa restante numa pergunta que a alínea (c) do
    próprio pré-registro da nota poderia matar em minutos. Ver `B-003`, seção
    "Por que não a pergunta da N-001, ainda".
12. **Não enunciar "δ discrimina heterogeneidade aritmética de graus" — nem em
    nota, nem em proposta, nem em preprint — enquanto a tabela 2×2 do `D-001`
    tiver células vazias.** A frase é a leitura publicável do lab (Exp09) e está
    **subdeterminada pelos dados em dois eixos distintos**: (i) o contraste que a
    sustenta cai de 436× (k=3) para 4,6× (k=4) e **1,9×** (k=5), e **se inverte**
    em q=101 (0,79×, Paley com déficit maior que o TCG) — se `δ_k` fosse detector
    de heterogeneidade, deixou de detectar; (ii) a explicação rival nunca foi
    testada — o déficit pode vir da **restrição de exclusão** ("no máximo um
    múltiplo de `p` por clique"), não da heterogeneidade de graus, e as duas
    células vazias da diagonal são exatamente o que separa as duas.
    *Custo real, já pago duas vezes neste projeto:* o `D-001` está registrado em
    `pesquisa/direcoes.md` **desde 26/jul** e ficou dois ciclos sem ser executado
    enquanto o lab gastava dois briefings no ramo Paley — que a literatura acabou
    fechando de graça (item 9 do arco). O padrão é o do `LT-003`/`R-13` do lab
    `STV`: **nenhum controle estatístico pega erro de interpretação**, só o
    controle que preenche a célula rival. Despachado no `B-004`, item 3.
    **[+29/jul — a proibição CONTINUA, e agora com o caminho fechado por medida.]** O
    item 3 da `N-003` mostrou que a célula **não é alcançável por recorte aritmético
    do domínio**: `INT` e `COMP` reprovam o portão de `cvGraus` em 8/8, por mecanismos
    opostos. Pior para a frase: no único par bem casado em densidade (`TCG` × `INT`),
    **`cvGraus` não ordena o déficit** (sinal de Δcv constante em 4/4, sinal de
    Δdéficit concorda em 1/4) — se a heterogeneidade fosse a história completa, os
    dois sinais deveriam concordar. O caminho restante é **construção sintética**
    (família regular por projeto **com** exclusão dura), despachado no `B-005`,
    item 3, via grafos de Kneser `K(P,r)`.
    **[+29/jul, ciclo 6 — a proibição DEIXA DE SER CAUTELA E PASSA A SER MEDIDA: a célula
    foi preenchida e a frase está REFUTADA como enunciado sem qualificador.]** O item 3 da
    `N-004` construiu a célula que faltava: `K(P,2)` é **exatamente regular**
    (`cvGraus = 0` **exato** em 4/4 escalas, `nUniversais = 0`, densidade 0,600–0,692
    casada com a do `TCG_n`) e mesmo assim tem **`δ_k < 1` em k=3,4,5 com 15,4–51,9 σ** de
    separação de **uma** realização. Ou seja: **exclusão dura SOZINHA, com heterogeneidade
    ZERO, produz déficit** — a heterogeneidade **não é necessária**. E o item 4 fechou o
    outro lado: no par **melhor casado em densidade** que o lab já teve,
    `δ₃(K(11,3)) = 0,5455` (ρ = 0,342, `cvGraus = 0`) contra `δ₃(COMP[40,80]) = 0,6133`
    (ρ = 0,331, `cvGraus = 0,632`), o **regular tem o déficit MAIOR** — logo `cvGraus`
    **não ordena** o efeito nem em par casado. **A frase "δ discrimina heterogeneidade
    aritmética de graus" não pode ser enunciada sem qualificador em nenhum artefato do
    lab.** Nenhum número medido é invalidado; muda **o que eles podem significar**.
    *O que a `N-004` NÃO estabeleceu, e não se deve ler nela:* que a exclusão seja
    **suficiente para explicar o `TCG_n`** — a magnitude do Kneser **não** é comparável, a
    exclusão dele é muito mais dura (`ω = ⌊P/2⌋ ∈ {4,5,6}`) — nem qualquer decomposição
    "X % exclusão, Y % heterogeneidade", que exigiria um dial a densidade fixa que **não
    existe**. A nota se recusou a fazer as duas coisas, corretamente.
13. **Não comparar contra a MÉDIA de um ensemble nulo assimétrico sem declarar a
    assimetria.** `δ = N_real/⟨N_null⟩` supõe implicitamente que a média é centro
    representativo do null. Com cauda direita pesada, a média sobe e `δ` **desce
    mecanicamente** — o déficit aparece sem que nada tenha acontecido com o grafo
    real.
    *Custo real:* o item 4 da `N-002` mediu `δ₄ = 0,904` e `δ₅ = 0,534` contra o
    ensemble circulante em q=101, com `σ/média ≈ 0,40` e assimetria **não
    medida**. A própria nota classificou a magnitude como *"suspeita de viés de
    assimetria"* e se recusou a usá-la como número — ou seja, o item entregou um
    número **inutilizável**, e o custo foi a metade útil de um item de exploração.
    A correção custa três linhas: emitir mediana e assimetria do null ao lado da
    média (`null4Median`, `delta4Mediana`, `assimetriaNull4`) como
    **sensibilidade declarada**, sem tocar no baseline pré-registrado.
    Obrigatório em todos os itens do `B-004`.
    **[+29/jul, medido e encerrado no null de swap]** a `N-003` mediu a assimetria e
    ela é **desprezível no null de swap** (`assimetriaNull4` ∈ [−1,11; +0,96] nas 12
    células do item 3; +0,07 a +0,16 no item 1; `delta_kMediana` difere de `delta_k`
    na 3ª–4ª casa). A cauda pesada era do **ensemble circulante**, e no desenho
    corrigido ele está do lado do **grafo real**, onde a assimetria vira dispersão
    entre realizações, não viés do denominador. **A exigência de emitir mediana e
    assimetria continua** (custa três linhas e é o que permite dizer isto), mas o
    baseline pela média está justificado por medida, não por hábito.
14. **Não apresentar um número Paley deste lab como efeito — nem `δ₄`, nem `δ₅`, nem
    o contraste com o TCG.** O ramo está encerrado por **duas vias independentes**:
    literatura (`L-001`: `δ_k(P_q) → 1` é corolário de quasialeatoriedade) e **medida
    própria** (`N-003` item 1: `δ_k` **não separa** `P_q` de um circulante regular
    aleatório em k=4,5 — `P_101`/`P_149` caem dentro da faixa do ensemble em 6/6
    células, a 0,05–1,17 σ). Qualquer `δ_k(P_q)` de q finito é **valor típico do que
    qualquer circulante daquela densidade produz**.
    *Custo real:* **dois briefings inteiros** (`B-002` e `B-003`, ciclos 2 e 3) foram
    gastos no ramo Paley, e uma proposta (`IPR-P-001`) chegou a ser rascunhada na
    `N-001` e **retirada** antes de ser escrita. O controle que o matou —
    pôr o ensemble genérico do lado do **grafo real** — custou **um item de 17,9 s**
    e existia desde o começo. Ver `LT-012`.
    *Cuidado de leitura:* isto **não** invalida os números Paley já publicados no
    LOG (eles foram medidos corretamente e reproduzidos bit-exato); invalida a
    **interpretação** deles como efeito do objeto.
15. **Não apresentar `δ_k(TCG_n)` como evidência de ARITMÉTICA enquanto a triagem `LT-012`
    do lado TCG não existir.** O `TCG_n` **é** um grafo de disjunção: o vértice `i` carrega
    o conjunto dos primos que dividem `i`, e `gcd(i,j) = 1` ⟺ os conjuntos são disjuntos.
    Toda a aritmética do objeto está em **qual primo cai em qual inteiro** — e o lab
    **nunca** trocou isso por sorteio para ver se o déficit sobrevive. Pior: há razão
    teórica **a priori** para esperar que não sobreviva. A heurística CRT dá
    `|A_p ∩ A_q| = ⌊n/pq⌋ ≈ (n/p)(n/q)/n`, que é **exatamente** a interseção esperada sob
    sorteio com as margens da matriz de incidência (linha = `ω(i)`, coluna = `⌊n/p⌋`)
    fixas. Se o déficit vive em primeira ordem, ele reaparece no ensemble.
    *Custo real, e é o padrão que o lab já pagou uma vez por inteiro:* o ramo Paley gastou
    **dois briefings** (`B-002`, `B-003`) e uma proposta rascunhada (`IPR-P-001`, retirada
    antes de ser escrita) antes de o controle certo — pôr o ensemble genérico no lugar do
    objeto real — matá-lo em **um item de 17,9 s** (`N-003` item 1 → `LT-012`). O lado TCG
    está na **mesma posição**: cinco resultados de `δ_k` medidos (Exp04–Exp09, N-001,
    N-002, N-003, N-004) e a triagem nunca feita. Despachada no `B-006`, com escada de três
    ensembles (`W` fraco declarado / `R` correto pela `LT-002` / `F` com viabilidade de
    produto) e leitura pré-declarada **por célula**.
    *Cuidado de leitura, já fixado no briefing:* se o déficit sobreviver a `R` mas **não** a
    `F`, o resíduo é a **viabilidade de produto** (todo inteiro `≤ n` tem radical `≤ n`) —
    restrição de tamanho, **não** estrutura multiplicativa fina, e é **proibido** chamá-la
    de "aritmética" sem qualificador.
    **[+29/jul, ciclo 7 — a triagem FOI FEITA e caiu exatamente no caso previsto por este
    cuidado de leitura.]** `N-005`: `R` fora em 12/12 (`zTriagem_k` = +2,159 a +4,295),
    `F` dentro em 12/12 (`|zTriagem_k|` = 0,826–1,539). **A proibição de chamar o resíduo
    de "aritmética" sem qualificador está agora ATIVA por medida, não por precaução** — e
    foi carregada para o `B-007`. O que a `N-005` **não** estabeleceu, e não se deve ler
    nela: que a causa do "dentro" seja a viabilidade de produto (ver item 16).
16. **Não ler "o `TCG_n` cai dentro da faixa do ensemble `F`" como atribuição causal à
    viabilidade de produto.** A frase que a escada fixa está correta como **leitura da
    tabela**; a **causa** dentro dela não está medida. Ao impor `∏ primos ≤ n`, o `F`
    restaura **quatro** coisas simultaneamente: (i) a viabilidade de produto, (ii)
    `nUniversais` **exatamente** igual ao do `TCG_n` (5/5/7/8, mín = máx em 80/80
    realizações), (iii) a densidade a ≤ 0,72 % relativos (contra 1,05–2,86 % em `R`) e (iv)
    `cvGraus` a 1,78–2,60 % (contra 8,21–10,30 %). Separar (i) de (ii)/(iii)/(iv) exige um
    ensemble **intermediário**, que o `B-006` não autorizava.
    *Custo real:* um ciclo inteiro de computação **correta** — 396,4 s, 4/4 itens, ground
    truth 5/5 — que responde *"a escada fecha"* e **não** responde *"por que ela fecha"*; o
    `B-007` existe só para isso. *Custo evitado, e é maior:* a `N-005` §7.3 declarou a
    limitação **antes** de qualquer frase de conclusão, em vez de deixá-la para a seção de
    ressalvas — se ela tivesse escrito a atribuição limpa, a revisão adversarial mataria a
    proposta com esta mesma tabela, gastando a **única** tentativa restante do Artigo 6.3.
    *Regra que fica:* ao acrescentar **uma** restrição a um ensemble, liste antes de rodar
    **todas** as quantidades de 1ª ordem que ela pode arrastar junto e exija que o portão as
    emita (LD-010 / `LT-016`).
    **[+30/jul, ciclo 8 — a regra do LT-016 se confirmou por medida, e a atribuição fica
    PARCIAL.]** O `B-007` construiu o degrau `M` (casa `nUniversais` + densidade, SEM
    viabilidade de produto): ficou **fora** em 10/12 células, com `z(R) > z(M) > z(F)` em
    12/12 — mas o `cvGraus` do `M` só cobriu **metade do caminho** até o do `F`
    (3,06–5,04 % relativos, contra 1,78–2,60 %). **Não escrever "o resíduo é a viabilidade
    de produto" de forma limpa** — a atribuição não distingue (i) viabilidade de (iv)
    `cvGraus`, e isto é medida, não cautela (`N-006`). Achado adicional que baixa o teto:
    o **numerador** `N_k(TCG_n)` já é fórmula fechada publicada (Tóth 2002, ver
    "Pendências declaradas para R3" abaixo) — o resíduo só pode viver no denominador.
17. **Não tratar "dentro da faixa" de um ensemble RESTRITO como evidência antes de medir
    (a) o quanto a cadeia se deslocou do ponto de partida e (b) se o espaço restrito é
    conexo.** Os dois furos são do mesmo tipo — a palavra "ensemble" promete uma amostra do
    conjunto restrito, e uma cadeia restrita pode não entregar nenhuma das duas coisas:
    (a) se ela mal se move, as realizações ficam numa vizinhança do próprio `B(n)`, e "o
    objeto real cai dentro da faixa" vira **quase tautológico** — a faixa é uma vizinhança
    do objeto; (b) o teorema do intercâmbio de **Ryser (1957)** garante irredutibilidade no
    espaço de matrizes 0-1 com as **duas margens fixas** e **sem restrição adicional**; sob
    restrição (`∏ primos ≤ n` no `F`, `nUniversais` fixo no `M`) o subespaço pode ficar
    **desconexo**, e aí a cadeia amostra **uma componente**, não o conjunto.
    *Custo real: zero até agora, e é por isso que está aqui.* A `N-005` mediu 0,65–0,82
    rejeições por troca aceita no `F` — número que **torna a hipótese plausível e não a
    testa** — e nem o briefing nem o diretor tinham notado o ponto da irredutibilidade ao
    escrever o `B-006`. Ambos entraram como itens 1 e 3(a) do `B-007`, que custam minutos.
    *O que seria o custo se passasse:* a leitura publicável do ciclo 6 inteiro apoiada num
    ensemble que não é o ensemble que o texto diz que é — a classe de erro da `LT-003`
    (objeto medido ≠ objeto que se pensa medir), que **nenhum controle estatístico pega**.
    **[+30/jul, ciclo 8 — o risco (b) SE CONFIRMOU como limitação real, sem solução
    publicada para este caso.]** O levantamento `L-005` (`N-006` §7a) achou que resultados
    de irredutibilidade publicados cobrem **zeros estruturais** (Rapallo–Yoshida: limites de
    célula positivos conectam; Godard: zeros estruturais em geral quebram, salvo estrutura
    monotônica) — mas a restrição do `F`/`M` é de **padrão de linha** (quais conjuntos de
    primos um vértice pode carregar), uma classe **não coberta** por nenhum resultado achado.
    **A palavra "ensemble" em `N-005`/`N-006` é maior que o medido**: ambos amostram uma
    componente alcançável a partir de `B(n)`, não o conjunto restrito — e isto fica como
    limitação de método permanente da linha, não só ressalva.

---

## Linhas abandonadas

| linha | motivo | pode reabrir? |
|---|---|---|
| Excesso k-ádico de cliques (H5b) | refutada com reversão de sinal (Exp04) | Não nesta forma |
| Colapso de escala da pressão de exclusão (H5c) | inconclusiva; os dados dizem que a escala não se move | Substituída por H5d |
| Forma fechada de δ via configuration model | falha nas duas direções (Exp06/06b) | Não |
| **Linha `δ_k` do `TCG_n` contra nulos condicionados** | **ARQUIVADA POR MEDIDA em 03/ago (`N-008`, desfecho C pré-registrado).** O portão de literatura não cobriu o regime, mas no alvo de mistura convergido o `TCG_n` ficou dentro da faixa do componente `F` para `k=3,4,5`; logo o resíduo não discrimina o objeto. Negativo limpo, sem proposta e sem promoção | **Não sem decisão explícita do dono.** A tentativa restante do Artigo 6.3 não foi gasta e o holdout continua intacto, mas não autorizam reabertura automática |
| **`\|δ₄(P_q)−1\|` decai ou satura? (ramo Paley)** | **ENCERRADA em 29/jul por duas vias independentes.** (i) *Literatura* (28/jul): `δ_k(P_q) → 1` para todo `k` fixo é corolário de quasialeatoriedade (CGW `P1(l)` + Teorema 4.10 de Alon), e o denominador tem assintótica conhecida na faixa de `P_q` (Greenhill–Isaev–McKay 2021) — `IPR-P-001` **retirada** antes de ser escrita (`pesquisa/propostas/fila.md`). (ii) *Medida própria* (`N-003` item 1): `δ_k` **não separa** `P_q` de um circulante regular aleatório em k=4,5 — 6/6 células dentro da faixa do ensemble, 0,05–1,17 σ. O ramo não tinha o que medir | **Não.** Não há pergunta viva: mesmo a validação numérica perdeu sentido, porque a estatística não distingue o objeto de um genérico da mesma 1ª ordem. O que sobra é da *literatura*, não deste lab: a *taxa* explícita em `k` (só o limiar `q ≫ 4^{k−2}` é conhecido) e a constante de Greenhill–Isaev–McKay, não extraída |
| **Preencher a célula "regular + exclusão" por RECORTE aritmético do domínio** | `INT[n,2n]` e `COMP[n,2n]` reprovam o portão de `cvGraus` em **8/8** células (`N-003` item 3), por mecanismos **opostos**: recortar os inteiros pequenos **cria** universais (`nUniversais = π(2n)−π(n)` exato), recortar também os primos **cria** párias de grau 1–3. Para preencher seria preciso `cvGraus` abaixo de ≈0,389 mantendo exclusão; o melhor obtido foi **0,408**, 4,8 % **acima** | **Não nesta forma.** Substituída por **construção sintética** (regularidade por projeto + exclusão dura imposta) — `B-005` item 3, grafos de Kneser `K(P,r)`, vértice-transitivos ⟹ `cvGraus = 0` exatamente |

---

## Pendências declaradas para R3

Registradas pelo próprio Exp07 e parcialmente resolvidas:

- ✅ **verificar referências do β-model** — feito no Exp09: Chatterjee–Diaconis–Sly
  (Ann. Appl. Probab. 21(4), 2011, DOI 10.1214/10-AAP728) e Rinaldo–Petrović–Fienberg
  (Ann. Statist. 41(3), 2013, DOI 10.1214/12-AOS1078) CONFIRMADAS; Tóth (Fibonacci
  Quarterly 40(1), 2002) CONFIRMADA, fechando o "conferir" do Exp03;
- 🟡 **reprodução por método independente** (ex.: amostragem exata do ensemble
  microcanônico em uma escala) — pendente;
- 🟡 **prova formal do limite** δ_∞(3) — pendente.

Anomalia aberta (§35): `δ_core_β` ainda deriva para cima na parte analítica
(0,839 → 0,888, +0,005 no último doubling) — quem estabiliza é o total. Se
`δ_core` converge para δ_∞(3) ou para limite próprio é pergunta aberta e barata.

---

## Próximos experimentos (ranqueados)

> A linha `δ_k` está encerrada. Nenhum item abaixo autoriza reabri-la, gastar a
> tentativa remanescente do Artigo 6.3 ou tocar o holdout preservado.

1. **Passe de consolidação obrigatório:** fundir/retirar itens do "O que NÃO
   fazer", podar `direcoes.md` e consolidar lições transferíveis; nenhuma tarefa
   nova é delegada nesse passe.
2. **Decisão de agenda após a consolidação:** formalizar uma hipótese testável,
   com critério de morte, a partir de H1, H2 ou H4; ou encerrar o lab se nenhuma
   delas produzir objeto mensurável. As três continuam R0 e nunca testadas.
3. **Não são próximos experimentos:** dial de heterogeneidade, cumulantes de
   `1−δ_∞(k)` e resíduos de `ξ(g)` pertenciam à linha arquivada. Qualquer retorno
   exigiria decisão explícita do dono, não variação superficial de briefing.

---

## Estado atual (2026-08-03, após a `N-008`) — linha `δ_k` arquivada por medida

O `B-009` tinha desfechos terminais pré-registrados. A `N-008` documentou o
desfecho C: o candidato bibliográfico `arXiv:2508.18731` **não cobre** o regime
do `TCG_n`, mas o componente `F` convergiu no alvo de operação registrado por
`pesquisa/lab/scratch/B009-alvo-convergido.js` e
`tcgDentroDaFaixa_k(F) = true` para cada célula `k=3,4,5`. Essa quantidade é o
booleano real-versus-faixa do nulo, não correlação nem ajuste.

Consequência: `δ_k` **não discrimina** o `TCG_n` de um sistema de conjuntos com
a mesma incidência e viabilidade de produto no alvo convergido. A linha foi
arquivada como negativo limpo e ganho; `IPR-P-002` não foi aberta; a tentativa
remanescente do Artigo 6.3 não foi gasta; `N-006` e `N-007` foram fechadas pelo
mesmo desfecho; o holdout permaneceu intacto. O melhor R2 histórico do Exp07
continua como resultado exploratório, não como avanço confirmado.

O vão assintótico da `OP-037` permanece matematicamente aberto porque o terceiro
artigo também não cobre o regime. Ele deixou de ser caminho deste lab: o
resíduo que justificaria explorá-lo não separou o objeto. O ROADMAP registra
essa distinção para não transformar "linha arquivada" em "problema resolvido".

Os três achados não previstos da `N-008` foram endereçados no diário: a
extrapolação de dois pontos foi invalidada como dimensionamento preditivo; a
cadeia `R` não convergiu; e sua assimetria final foi tratada como sensibilidade,
sem atribuição causal. Nenhum abre OP nova. A transferência já está coberta por
`LT-002`, `LT-017` e `LT-020`; não foi criada lição duplicada.

Próximo ato: passe de consolidação, sem delegação. Depois dele, decidir entre
formalizar H1/H2/H4 ou encerrar o lab.

---

## Estado anterior (2026-08-02, após o `PP-001`) — o pré-parecer disse que a proposta seria devolvida, e o defeito é o ALVO DE MISTURA nunca pré-registrado

**O que ficou sabido, e é o item mais acionável que este lab produziu desde a `N-004`:** a
estatística `zTriagem_k` da escada `R`/`M`/`F` foi medida inteira num **alvo de mistura de
`20·` incidências que o próprio lab mede como não convergido** (`N-006` §4.2: drift monotônico
em `k`, negativo em 6/6 células, acima de 2 erros-padrão da média em 4/6). Mudar esse parâmetro
por um fator 5 desloca `z(F)` em **+0,342 / +0,386 / +0,435** (n=60, k=3/4/5) — **comparável ao
valor inteiro alegado**, que é 0,826 / 0,960 / 1,115. Enquanto o alvo não for fixado por
critério declarado, **nenhum número desta escada é pré-registrável**, e a leitura *"o `TCG_n`
cai dentro da faixa do `F`"* é uma afirmação sobre o alvo `20·`, não sobre os objetos.

**A leitura BINÁRIA continua de pé, e é o que sobreviveu:** `tcgDentroDaFaixa_k(F) = true` e
`tcgDentroDaFaixa_k(R) = false` nos **dois** alvos já medidos (`20·` e `100·`), 6/6 células.
Isso é medida e não muda. O que não está estabelecido é o **valor**, e a proposta era sobre
valores.

**O que o pré-parecer `PP-001` (custo zero, 01/ago) estabeleceu — e ele é o melhor retorno por
unidade de custo do loop até hoje, junto com a calibração do zero da `N-004`:**

1. o esboço de `IPR-P-002` **seria devolvido**, e o defeito mais grave é a **`LT-005`**:
   a `zTriagem_k` já tinha produzido o resultado **negativo** (`δ_k` **não separa** o `TCG_n`
   do ensemble `F`, 12/12) e o esboço a trazia de volta como **evidência positiva** com o alvo
   da tese trocado. **Corrigível, não fatal** — porque a queima aconteceu num ponto de operação
   não convergido, e completar o red team no alvo certo **não é reciclar**;
2. **dois defeitos devolvem sozinhos, independentemente do primeiro:** (a) o esboço declarava
   um **teto de recompensa apoiado numa referência que ele mesmo nomeia e não leu**
   (arXiv:2508.18731); (b) com **20 realizações por célula não existe percentil 99 empírico**
   (a resolução para em ~p95), logo o desenho **não pode** satisfazer o Artigo 3.2 *nem em
   princípio* — defeito que quatro notas deste lab carregaram sem que ninguém visse;
3. **a ordenação `z(R) > z(M) > z(F)` não serve de tese**, e por três razões independentes:
   ela já está implicada pela tabela de proximidade de 1ª ordem da `N-006` §5.2 (é `LT-001` no
   formato "predição fora da amostra"); ela não é o teste da `LT-015`, porque `R`, `M` e `F`
   **não são pontos casados**; e ela só é falsificável por artefato de mistura;
4. **o menor conserto** é (a) o portão de literatura de custo zero, **logicamente anterior a
   tudo**; (b) **UMA** medida — fixar o alvo convergido; (c) redação (declarar a classe do
   Artigo 3; tese como **binário** `tcgDentroDaFaixa_k`; "componente alcançável a partir de
   `B(n)`" no lugar de "ensemble", já que a irredutibilidade sob restrição de padrão de linha
   **não está estabelecida na literatura** — `OP-042`).

**O que impede uma proposta hoje é uma coisa só, e ela tem data para acabar:** o `B-009`
(despachado 02/ago) fecha o portão de literatura e fixa o alvo. **Todos os cinco desfechos dele
são terminais** — `IPR-P-002` escrita, ou linha `δ_k` arquivada. Não há desfecho "explorar
mais", e isso é desenho, não sorte.

**Trava aberta que a proposta herda:** `grauMin(TCG_n)` diverge entre `N-005` §3.1
(8/10/14/16) e `N-006` §5.1 (7/9/11/13) em 4/4 escalas. Item 2 do `B-009`. Até reconciliar,
**`grauMin` não pode ser citado** em critério pré-registrado (§43).

**Lição global gerada neste ciclo:** `LT-017` em `_governanca/LICOES-TRANSFERIVEIS.md` — *o
orçamento de amostragem é um parâmetro livre do pré-registro*. Vale para todos os labs.
Oportunidade registrada: `OP-045` (o descompasso Artigo 3.2 × §28).

Ciclos do loop até hoje: `B-001`/`T-001` (timeout, zero artefato — 1 das 2 tentativas do
Artigo 6.3), `B-002`→**N-001**, `B-003`→**N-002**, `B-004`→**N-003**, `B-005`→**N-004**,
`B-006`→**N-005** (arquivada 02/ago), `B-007`→**N-006**, `B-008`→**N-007**, `T-009`→**PP-001**
(pré-parecer, custo zero, não conta como exploração), `B-009`/`T-010` (pendente).

---

## Estado anterior (2026-08-01, após a N-007) — o teto de literatura FECHOU pelo lado de fora, e o vão do denominador continua

**O que ficou sabido, e é definitivo para dois artigos:** a linha `δ_k` depende de o
**denominador** `⟨N_k(null grau-preservado)⟩` não ter assintótica publicada para grafos
densos com graus `Θ(n)`-heterogêneos (o **numerador** já é literatura — Tóth 2002, produto
de Euler `A_k`, citado no próprio `codigo/exp03_euler_product_dk.js`). Esse vão (`OP-037`)
**continua aberto, agora com dois artigos que o excluem por mecanismos diferentes**:

| artigo | por que não cobre o `TCG_n` | onde está medido |
|---|---|---|
| Greenhill–Isaev–McKay, `arXiv:1801.09813`, *CPC* 30 (2021) | condição (1.2) exige `‖Δ‖_∞/n ≤ n^{−1/2+ε}`; o `TCG_n` dá **0,351–0,372, não decrescente**, contra teto 0,183–0,129 | `L-002`/`N-003`, `OP-037` |
| Larkin–McKay–Tian, `arXiv:2510.24276v1` (28/out/2025) | os **próprios autores** excluem o regime denso, §2.1: *"Their results cover dense degree sequences which our theorems do not cover"*; o `TCG_n` é denso (0,6220–0,6368) | `N-007` item 0, fonte primária |

**Duas correções factuais que a `N-007` estabeleceu, e que evitam re-erro:** (i) o
`arXiv:2510.24276` **não é extensão** do `arXiv:1801.09813` — o paper de 2021 **não consta
das referências** dele; ele estende a linhagem esparsa (Gao–Ohapkin 2023, McKay 1981/2010),
logo perguntar "essa extensão relaxa a (1.2)?" é pergunta mal-posta; (ii) ele **não** fornece
a razão `N_k(real)/⟨N_k(null)⟩` em ponto nenhum — seu objeto é `P(X ⊆ G)` para `G` sorteado,
só o denominador, e nem na forma de contagem esperada de `K_k`.

⚠️ **O enunciado honesto do teto mudou, e usar o antigo é erro:** não escreva *"o
denominador não tem cobertura publicada"*. Escreva ***"sem cobertura publicada CONHECIDA, com
um candidato forte ainda não verificado"***. O candidato é **Isaev–McKay, `arXiv:2508.18731`
(26/ago/2025), "Asymptotic enumeration of graph factors by cumulant expansion"**, referência
[4] do artigo acima; abstract verbatim: *"Let `G` be a dense graph … The average degree can
be any power of `n` and the variation in degrees can be very large."* — **exatamente a
conjunção que os outros dois excluem**. Ninguém leu o enunciado do teorema. *Custo real
evitado:* uma proposta cujo item "teto de recompensa" se apoiasse em ausência de cobertura
seria desmontada por uma referência que a própria nota do lab já nomeia — e a revisão
adversarial gastaria a **última** tentativa do Artigo 6.3 desta linha para dizer isso.

**Trava aberta antes de `IPR-P-002`:** `grauMin(TCG_n)` em n=30/40/50/60 vale **8/10/14/16**
na `N-005` §3.1 e **7/9/11/13** na `N-006` §5.1 — duas notas **aceitas**, mesma quantidade,
diferente em **4/4**, com todas as outras colunas do portão coincidindo. **A proposta não
pode citar `grauMin` sem reconciliar** (§43; família da `LT-006`/`LT-014`); ou não usa a
quantidade, ou a reconciliação entra como item 0 da confirmação.

**Estado do ciclo:** `N-004` **arquivada** pelo Artigo 6.4 (conteúdo preservado fora dela:
`LT-012` "calibre o zero" e `LT-015`); `N-005`/`N-006`/`N-007` abertas de propósito;
pré-parecer `T-009` despachado sobre o esboço de `IPR-P-002`. **Restam 2 ciclos** do teto do
dono.

## Estado anterior (2026-07-29, após a N-005)

Melhor resultado continua **R2** (Exp07). **O lab tem, pela primeira vez, um resíduo que
sobrevive a um nulo que absorve a estrutura de incidência inteira — e um nulo um degrau
acima que o absorve.** `R` (as duas margens de `B(n)` exatas): `TCG_n` **fora** da faixa em
12/12 células, `zTriagem_k` = +2,159 a +4,295, sinal positivo em 12/12. `F` (`R` + `∏
primos ≤ n`): **dentro** em 12/12, `|zTriagem_k|` = 0,826–1,539. Leitura fixada pela escada
do briefing: **o resíduo é a viabilidade de produto — restrição de tamanho, não estrutura
multiplicativa fina**, e chamá-lo de "aritmética" sem qualificador continua **proibido**
(item 15, agora por medida).

**O teto de recompensa desta linha baixou neste ciclo, e baixou por fonte primária, não por
cautela** (`L-004`, transcrita para `direcoes.md`): o método é padrão — **Ryser (1957)**,
teorema do intercâmbio, garante a irredutibilidade do swap bipartido de margens fixas — e a
**1ª ordem é literatura desde 1940**: o acordo entre `TCG_n` e `R` em densidade, `cvOmega`
e `grauMedio` é **Erdős–Kac numérico**. Sobra como conteúdo possível **o resíduo de 2ª
ordem, e a atribuição dele**. Nada entrou no `REGISTRY`; `avancos.md` continua vazio,
corretamente.

**O buraco que impede uma proposta hoje mudou de natureza pela terceira vez, e agora é de
ATRIBUIÇÃO, não de medida.** A escada fechou, mas o `F` restaura **quatro** coisas ao mesmo
tempo (viabilidade, `nUniversais` exato, densidade, `cvGraus`) — logo o "dentro" não isola
nenhuma delas (item 16). E pesam sobre a leitura dois riscos de método que ninguém tinha
notado: **sub-mistura** da cadeia restrita (0,65–0,82 rejeições por troca aceita) e
**irredutibilidade** do subespaço restrito, que Ryser não cobre (item 17). Despachados como
`B-007` — ensemble intermediário `M` (`nUniversais` casado por construção, **sem**
restrição de produto), diagnóstico de deslocamento/mistura das três cadeias, e o
levantamento `L-005`. **Zero faixa limpa consumida**; holdout `n ∈ {80,100,120}`
**intacto**.

**O desfecho que destravaria a `IPR-P-002` era `R` fora E `F` fora, e não ocorreu.** A
tentativa restante do Artigo 6.3 **continua não gasta** — deliberadamente.

Ciclos do loop até hoje: `B-001`/`T-001` (timeout, zero artefato — 1 das 2 tentativas do
Artigo 6.3), `B-002`/`T-002` (**N-001**), `B-003`/`T-003` (**N-002**), `B-004`/`T-004`
(**N-003**), `B-005`/`T-005` (**N-004**), `B-006`/`T-006` (**N-005**, 4/4 itens, ground
truth 5/5, 396,4 s, zero escalas puladas, zero faixa limpa), `B-007`/`T-007` (pendente —
desconfundir o ensemble `F`: ensemble intermediário `M`, deslocamento e mistura das
cadeias, irredutibilidade sob restrição).

---

## Estado anterior (2026-07-29, após a N-004)

Melhor resultado continua **R2** (Exp07). **A célula do `D-001` deixou de estar vazia — e a
resposta dela retirou a leitura publicável do lab em vez de confirmá-la.** `K(P,2)`,
exatamente regular (`cvGraus = 0`), tem `δ_k < 1` com 15,4–51,9 σ: **exclusão dura sozinha
produz déficit**, a heterogeneidade não é necessária, e no par casado em densidade o
regular tem o déficit **maior**. Consequência: *"δ discrimina heterogeneidade aritmética de
graus"* está **fora de uso sem qualificador** (item 12, agora com medida em vez de
cautela). **Nenhum número do lab é invalidado.** `avancos.md` continua vazio,
corretamente, e nada entrou no `REGISTRY`.

**O zero da estatística está medido e no lugar** (item 1 da `N-004`, 12/12 células a
≤ 1,00 erro-padrão da média de 1) — o buraco que a `N-003` nomeou está fechado, e ele
**validou** quatro ciclos de `δ_k` em vez de corrigi-los. O TCG continua com **dois nulos**
(swap microcanônico + β canônico) e **fora do alcance da literatura** (`‖Δ‖_∞/n` =
0,351–0,372, não decrescente, contra o `≤ n^{−1/2+ε}` de Greenhill–Isaev–McKay).

**O buraco que impede uma proposta hoje mudou de natureza, e é mais básico que o
anterior.** Não é mais "falta um controle": é **"sobra alguma coisa de aritmética no
déficit do `TCG_n`?"**. O `TCG_n` é um grafo de disjunção e o lab nunca randomizou a
aritmética preservando a incidência — a triagem `LT-012` que encerrou o ramo Paley em
17,9 s **nunca foi feita no lado TCG** (item 15 do "O que NÃO fazer"). Despachada como
`B-006`, com escada de três ensembles e **zero faixa limpa consumida**. A heurística CRT
dá razão a priori para esperar "sem resíduo" — e é justamente por isso que medir agora,
antes de gastar a última tentativa do Artigo 6.3, é o movimento certo.

Ciclos do loop até hoje: `B-001`/`T-001` (timeout, zero artefato — 1 das 2 tentativas do
Artigo 6.3), `B-002`/`T-002` (**N-001**), `B-003`/`T-003` (**N-002**), `B-004`/`T-004`
(**N-003**), `B-005`/`T-005` (**N-004**, 5/5 itens, ground truth 4/4, 52,8 s, zero escalas
puladas, zero cortes), `B-006`/`T-006` (pendente — triagem `LT-012` do TCG por
randomização da incidência, escada `R`/`F`/`W`, mais o levantamento `L-004`).

---

## Estado anterior (2026-07-29, após a N-003)

Melhor resultado continua **R2** (Exp07). **O lab tem hoje um ramo só, e uma pergunta
só.** O Paley acabou (item 14 do "O que NÃO fazer"); o TCG sobrou, com **dois nulos**
(swap microcanônico + β canônico, déficit sobrevivendo aos dois) e **fora do alcance
da literatura** (graus desviam `Θ(n)`, `‖Δ‖_∞/n` = 0,351–0,372 medido e não
decrescente, contra o `≤ n^{−1/2+ε}` que Greenhill–Isaev–McKay exige). O que **impede
uma proposta hoje** é um buraco só, e é de **interpretação**: a célula "regular +
exclusão" do `D-001` continua vazia depois de duas tentativas por recorte, e o par
bem casado `TCG`×`INT` mostra que **`cvGraus` não ordena o déficit**. `avancos.md`
continua vazio, corretamente.

**Buraco novo, nomeado neste ciclo e ainda não medido:** o lab nunca mediu **o zero
da própria estatística**. Toda leitura sua supõe `δ_k = 1` na ausência de sinal, e
isso é testável de graça — pôr uma realização do null de swap no lugar do grafo real.
Despachado como item 1 do `B-005`. Se o zero estiver deslocado, **todo** `δ_k` do lab
precisa ser relido; é o desfecho de maior consequência e o mais barato de obter.

Ciclos do loop até hoje: `B-001`/`T-001` (timeout, zero artefato — 1 das 2 tentativas
do Artigo 6.3), `B-002`/`T-002` (**N-001**), `B-003`/`T-003` (**N-002**),
`B-004`/`T-004` (**N-003**, 4/4 itens, ground truth 4/4, 32,8 s, zero escalas
puladas), `B-005`/`T-005` (pendente — calibração do zero, célula do `D-001` por
construção via Kneser, desconfundimento de densidade da `COMP`, e o `n=61` que a
`N-003` declarou precisar e não tocou).

---

## Estado anterior (2026-07-28, após a N-002)

Melhor resultado: **R2** (Exp07, δ_∞(3) ≈ 0,9293, dois métodos independentes
concordando a ~1%). O que era "resultado mais forte para publicação futura" — o
contraste `δ_TCG < 1 = δ_Paley` sob protocolo idêntico (Exp09) — **está rebaixado
por duas medidas próprias**: ele é específico de k=3 (cai ~95× em k=4, **N-001**) e
**se inverte em k=5** numa das escalas (0,79× em q=101, **N-002**). Enunciá-lo sem
o qualificador de ordem, ou sem o controle do `D-001`, está agora nos itens 12 do
"O que NÃO fazer". Nada no REGISTRY, nada promovido — corretamente. `avancos.md`
continua vazio: nenhuma confirmação sob o rito do loop até aqui.

**O lab tem hoje um ramo só.** O Paley saiu da pesquisa (validação numérica da
literatura, Artigo 5.3); o TCG sobrou, fortalecido pelo item 1 da `N-002`
(déficit imune à mistura) e **não alcançado** pela literatura (graus fora da
faixa de Greenhill–Isaev–McKay por `Θ(n)`). Os dois buracos que impedem uma
proposta hoje são: **a interpretação** (heterogeneidade × exclusão — `D-001`, a
célula vazia) e **o segundo modelo nulo do TCG**, que o Artigo 3.2 exigirá e que
não existe. O `B-004` ataca exatamente esses dois.

Lab **inscrito** no loop autônomo em 2026-07-26 (`_governanca/LABS-INSCRITOS.md`,
prefixo `IPR`, veredito pelo motor compartilhado `_governanca/ferramentas/veredito.js`).
Contadores começaram em zero; Exp01–Exp09 não entram neles.

Ciclos do loop até hoje: `B-001`/`T-001` (timeout, zero artefato — 1 das 2
tentativas do Artigo 6.3), `B-002`/`T-002` (**N-001 entregue**), `B-003`/`T-003`
(**N-002 entregue**, 4/4 itens, 283,7 s), `B-004`/`T-004` (pendente —
circulante *contra* o null de swap, literatura do grafo `[n,2n]` e da faixa de
graus larga, célula vazia do `D-001` com portão de `cvGraus`, segundo null do TCG
pelo β-model canônico).
