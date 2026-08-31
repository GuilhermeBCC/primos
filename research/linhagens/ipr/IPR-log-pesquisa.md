---
id: IPR-log-pesquisa
tipo_documento: operacao.log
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
> - **origem legada:** `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/LOG_PESQUISA.md`
> - **digest da origem:** `fc84c50c36bea597…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `referencia_primaria`
> - **verificação pendente:** documento processual/de governança — não carrega afirmação científica testável; classificação aqui é só para consistência de schema

---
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

> **Teto: 15 itens** (`protocolo.md`, "Tetos de tamanho"). **Consolidado em
> 2026-08-05 de 17 para 13**, no passe de consolidação: fundidos os antigos 2+3
> (forma fechada de `δ_∞(3)`) e 15+16+17 (leitura de ensemble restrito); o antigo
> 5 (busca de precedência ≠ originalidade) foi **retirado e absorvido** pelo item
> 8, que já carregava o mecanismo. **Nenhum custo real foi perdido** — cada fusão
> preserva os custos dos dois originais, que é o que impede um agente futuro de
> tratar o item como opinião e repetir o erro.

1. **Não tratar excesso de cliques vs `G(n,p)` como evidência de estrutura
   aritmética.** O null errado atribui ao objeto o que é da sequência de graus.
   *Custo real:* a predição registrada da H5b foi refutada **com reversão de
   sinal** — duas heurísticas razoáveis erraram o sinal simultaneamente. Sempre
   condicionar ao null grau-preservado antes de interpretar.
2. **Não perseguir forma fechada de `δ_∞(3)` — nem via configuration model, nem
   esperando que ela seja elementar.** *(fusão dos antigos itens 2 e 3, 05/ago.)*
   Newman esparso **subcorrige** (δ→0,82) e Chung–Lu denso **sobrecorrige**
   (δ→3,0): a rota falha nas **duas** direções, e o valor empírico
   `δ_emp(3) ≈ 0,945` sobreviveu a ambas. E não existe terceira tentativa barata
   desse tipo: o Exp08 mostrou que `δ_∞(3)` é integral 1D **da distribuição de
   `φ(n)/n`**, que é singular, com β-graphon transcendental — **"reduzido a 1D" ≠
   "elementar"**.
   *Custo real:* Exp06 + Exp06b, **um ciclo inteiro**, declarado "beco sem saída"
   no próprio LOG. *Por que a segunda metade fica junto:* ela custou **zero** (o
   Exp08 a entregou de graça) e é exatamente o que impede financiar a terceira
   tentativa — sem ela, "agora com o grafon" parece uma ideia nova.
3. **Não tratar universais probabilisticamente.** Vértices de grau n−1 aparecem
   em toda realização; tratá-los como aleatórios foi uma das duas causas do
   fracasso de Exp06/06b. O tratamento correto é **exato**
   (`T = C(u,3) + C(u,2)·n_c + u·m_c + T_core`, Exp07, conferido em 140/140
   realizações).
4. **Não injetar nada no REGISTRY/brain.** Nem `δ_∞(3)`, nem o contraste com
   Paley. Exige Proposta + aprovação explícita (§41/§42) e o lab está em R2 no
   melhor caso — `avancos.md` continua vazio, corretamente.
5. **Gate de tautologia (§44) se aplica aqui** para qualquer fórmula fechada que
   **alegue** conteúdo aritmético (traços, Legendre, contagens modulares em
   `P_p`) — avaliar em `p` não-primo antes de promover a R2+. Ferramenta:
   `../sato_tate_vertical_cliques/validacoes/detector_tautologia_polinomial.js`.
   Quantidades puramente combinatórias como `δ_∞(k)` ficam fora do escopo do gate.
6. **Não estender uma contagem de k=3 para k=4 reusando a estrutura de dados de
   k=3 sem recontar o custo.** `exp09.countTriangles` é tripla aninhada sobre
   `Uint8Array` (`O(q³)`, ~10⁷ em q=389 — aceitável). A mesma forma em K4 vira
   `O(q⁴)`: ~9,5·10⁸ quádruplas **por realização**, ×21 realizações ×7 escalas
   ≈ 10¹¹ operações. O caminho certo já existe neste lab:
   `exp07.countTrianglesBitset` + `popcount32` + `rows` como `Uint32Array`
   (bitset ancorado em triângulo, ~60× mais barato).
   *Custo real:* a tarefa `T-001` (briefing `B-001`, k=4 nas duas famílias) rodou
   >6h, foi encerrada por timeout e entregou **zero artefato** — nem nota, nem
   parcial. Consumiu 1 das 2 tentativas do Artigo 6.3 da linha e um ciclo inteiro
   do lab, sem nenhuma informação em troca.
7. **Não despachar exploração longa sem checkpoint por escala.** Resultado que só
   é gravado no fim transforma qualquer interrupção em zero informação. Gravar
   cada `(família, escala)` assim que termina custa uma linha e teria convertido o
   timeout de `T-001` em 5–8 escalas utilizáveis.
   *Custo real:* o mesmo ciclo do item 6 — a perda foi 100 % evitável. Generalizado
   como `LT-009`.
8. **Não apresentar a contagem `N_4(P_q)` NEM `N_5(P_q)` como resultado deste
   lab — e não ler "não achei precedente" como originalidade.** `N_4` é o claim
   **`C-074`** do `REGISTRY` (✅ confirmado 23/mai/2026, fórmula fechada `c₄(P_p)`
   via Somas de Jacobi, `c₄ = p·full_sum/1536`, 147 primos,
   `labs_archive/ramsey_paley_clique/src/c4_corrected.js`). Use-a como **oráculo de
   ground truth** (§30) e, se reportar o número, chame de "validação numérica de
   C-074" (Artigo 5.3). O que pode ser novo aqui é a **razão**
   `δ_4 = N_4/⟨N_4(null grau-preservado)⟩`, nunca a contagem. **`N_5(P_q)` idem:**
   claim **`C-075`** (✅ confirmado 24/mai/2026, `c₅(P_p)` via Frobenius de curvas
   de Legendre, `c₅ = p(p−1)/40·c₃(Γ)`, **147/147** primos p≤1997,
   `labs_archive/ramsey_paley_clique/src/c5_final_verify.js`). ⚠️ **Não confundir
   `C-075` (`c₅(P_p)`, confirmado) com a retratação `R-13`** do lab `STV`, que é
   sobre `c₅(Γ)`/`c₇` — objeto diferente, retratado por erro semântico.
   *Custo real (evitado, duas vezes):* o portão do brain do `B-001` achou a
   fronteira F-09, concluiu "fórmula fechada é outra pergunta" e a descartou —
   perdendo um oráculo de graça. É o mesmo furo que custou ~2 meses ao lab `STV`
   (`LT-008`), aqui pego antes de custar. O segundo oráculo (`C-075`) só apareceu
   porque o portão de 28/jul repetiu o grep por **termos técnicos exatos** em vez
   de por tema. **Repita o grep a cada ordem `k` nova.**
   *(Absorve o antigo item 5, 05/ago):* a busca de `δ_∞(k)` em grafos de
   coprimalidade não achou trabalho anterior — e **§17 diz que não achar não prova
   originalidade**. As duas metades são o mesmo mecanismo: precedência se busca por
   termo técnico exato, dentro **e** fora do projeto, e o resultado negativo é
   ausência registrada, nunca credencial.
9. **Não usar a nota de exploração como se fosse a decisão de direção.** A `N-001`
   é excelente e sua recomendação ("explorar mais") foi acatada, mas o conteúdo que
   ela propunha para o próximo passo (`|δ₄(P_q)−1| → 0` ou `→ c>0`, em escalas
   Paley novas) foi **adiado** pelo diretor por três razões que o executor não tinha
   como conhecer: o teto de recompensa podia ser baixo se quasialeatoriedade já
   implicasse `δ_k(P_q)→1` (Artigo 5.3), o confundidor de mistura estava aberto e
   era o item mais barato do lab, e a linha tinha 1 de 2 tentativas do Artigo 6.3
   gastas. *Custo real (evitado):* gastar revisão adversarial + a única tentativa
   restante numa pergunta que a alínea (c) do próprio pré-registro da nota poderia
   matar em minutos — e que a literatura (`L-001`) matou de graça três dias depois.
10. **Não enunciar "δ discrimina heterogeneidade aritmética de graus" — em nota,
    proposta ou preprint. A frase está REFUTADA como enunciado sem qualificador,
    por medida, não por cautela.** Era a leitura publicável do lab (Exp09), apoiada
    num contraste de 436×. Caiu por dois eixos independentes:
    - **(i) dependência da ordem:** o contraste cai 436× (k=3) → 4,6× (k=4) → 1,9×
      (k=5) e **se inverte** em q=101 (0,79×, Paley com déficit **maior** que o
      TCG). Se `δ_k` fosse detector de heterogeneidade, deixou de detectar;
    - **(ii) a célula rival, construída:** `K(P,2)` é **exatamente regular**
      (`cvGraus = 0` exato em 4/4 escalas, `nUniversais = 0`, densidade 0,600–0,692
      casada com a do `TCG_n`) e mesmo assim tem `δ_k < 1` em k=3,4,5 com
      **15,4–51,9 σ** — **exclusão dura sozinha, com heterogeneidade zero, produz
      déficit**. E no par melhor casado em densidade que o lab já teve,
      `δ₃(K(11,3)) = 0,5455` (`cvGraus = 0`) contra `δ₃(COMP[40,80]) = 0,6133`
      (`cvGraus = 0,632`): o **regular tem o déficit maior**, logo `cvGraus` não
      **ordena** o efeito nem em par casado.
    *Custo real, pago duas vezes:* o `D-001` estava registrado desde 26/jul e ficou
    dois ciclos sem execução enquanto o lab gastava dois briefings no ramo Paley; e
    o caminho por **recorte** aritmético do domínio (`INT`/`COMP[n,2n]`) reprovou o
    portão de `cvGraus` em **8/8** células, por mecanismos opostos, antes de a
    **construção** sintética (Kneser) resolver — é a `LT-013`.
    *O que isto NÃO estabelece:* que a exclusão explique o `TCG_n`. A magnitude do
    Kneser **não** é comparável (`ω = ⌊P/2⌋ ∈ {4,5,6}`), e qualquer decomposição
    "X % exclusão, Y % heterogeneidade" exigiria um dial a densidade fixa que **não
    existe**. Nenhum número medido é invalidado; muda **o que eles podem significar**.
11. **Não comparar contra a MÉDIA de um ensemble nulo assimétrico sem declarar a
    assimetria.** `δ = N_real/⟨N_null⟩` supõe que a média é centro representativo do
    null; com cauda direita pesada a média sobe e `δ` **desce mecanicamente** — o
    déficit aparece sem que nada tenha acontecido com o grafo real.
    *Custo real:* o item 4 da `N-002` mediu `δ₄ = 0,904` e `δ₅ = 0,534` contra o
    ensemble circulante em q=101 com `σ/média ≈ 0,40` e assimetria **não medida**; a
    própria nota classificou a magnitude como suspeita e se recusou a usá-la —
    **meio item de exploração entregou número inutilizável**.
    **[medido e encerrado no null de swap, 29/jul]** a `N-003` mediu a assimetria e
    ela é **desprezível no swap** (`assimetriaNull4 ∈ [−1,11; +0,96]`; mediana difere
    de `δ_k` na 3ª–4ª casa). **A exigência de emitir mediana e assimetria continua**
    (custa três linhas e é o que permite dizer isto); o baseline pela média está
    justificado **por medida**, não por hábito. Global: `LT-011`.
12. **Não apresentar um número Paley deste lab como efeito** — nem `δ₄`, nem `δ₅`,
    nem o contraste com o TCG. O ramo está encerrado por **duas vias independentes**:
    literatura (`L-001`: `δ_k(P_q) → 1` é corolário de quasialeatoriedade) e **medida
    própria** (`N-003` item 1: `δ_k` **não separa** `P_q` de um circulante regular
    aleatório em k=4,5 — `P_101`/`P_149` dentro da faixa do ensemble em 6/6 células, a
    0,05–1,17 σ). Qualquer `δ_k(P_q)` de q finito é **valor típico do que qualquer
    circulante daquela densidade produz**.
    *Custo real:* **dois briefings inteiros** (`B-002`, `B-003`) gastos no ramo, e uma
    proposta (`IPR-P-001`) rascunhada e **retirada** antes de ser escrita. O controle
    que o matou — pôr o ensemble genérico do lado do **grafo real** — custou **um item
    de 17,9 s** e existia desde o começo (`LT-012`).
    *Cuidado de leitura:* isto **não** invalida os números Paley já publicados no LOG
    (medidos corretamente, reproduzidos bit-exato); invalida a **interpretação** deles
    como efeito do objeto.
13. **Ensemble restrito: "o objeto real cai dentro da faixa" não é atribuição causal,
    não autoriza a palavra "aritmética", e a palavra "ensemble" costuma ser maior que
    o medido.** *(fusão dos antigos itens 15, 16 e 17, 05/ago — são três armadilhas do
    mesmo desenho, e a linha `δ_k` foi arquivada dentro dele.)* As três, com o que
    cada uma custou:
    - **(a) a triagem tem de existir antes da palavra "aritmética".** O `TCG_n` **é**
      um grafo de disjunção (`gcd(i,j)=1` ⟺ conjuntos de primos disjuntos); toda a
      aritmética está em **qual primo cai em qual inteiro**, e o lab mediu `δ_k` cinco
      vezes antes de trocar isso por sorteio. Feita no `B-006`: `R` (as duas margens de
      `B(n)` exatas) **fora** em 12/12 (`zTriagem_k` = +2,159 a +4,295); `F` (`R` +
      `∏ primos ≤ n`) **dentro** em 12/12 (`|z|` = 0,826–1,539). *Custo real:* o ramo
      Paley pagou o mesmo padrão por inteiro — dois briefings e uma proposta rascunhada
      — antes de um item de 17,9 s matá-lo.
    - **(b) "dentro" não isola a causa.** O `F` restaura **quatro** coisas ao mesmo
      tempo: viabilidade de produto, `nUniversais` **exato** (5/5/7/8, mín = máx em
      80/80), densidade (≤ 0,72 %) e `cvGraus` (1,78–2,60 %). O degrau intermediário
      `M` (`nUniversais` + densidade casados, **sem** viabilidade) ficou **fora** em
      10/12 com `z(R) > z(M) > z(F)` em 12/12, mas seu `cvGraus` cobriu **metade** do
      caminho — logo a atribuição fica **parcial** e escrever "o resíduo é a viabilidade
      de produto" de forma limpa é erro. *Custo real:* um ciclo inteiro de computação
      **correta** (396,4 s, 4/4 itens, ground truth 5/5) que responde *"a escada fecha"*
      e não *"por que"*; o `B-007` existiu só para isso. *Regra que fica (`LT-016`):* ao
      acrescentar **uma** restrição a um ensemble, liste **antes de rodar** todas as
      quantidades de 1ª ordem que ela pode arrastar junto, e exija que o portão as emita.
    - **(c) "ensemble" promete o conjunto restrito, e a cadeia entrega uma componente.**
      Dois furos do mesmo tipo: se a cadeia mal se move, "o objeto cai dentro da faixa"
      é **quase tautológico** (a faixa é uma vizinhança do próprio `B(n)`); e o teorema
      do intercâmbio de **Ryser (1957)** garante irredutibilidade **sem** restrição
      adicional — sob restrição de **padrão de linha** (`∏ primos ≤ n` no `F`,
      `nUniversais` fixo no `M`) o subespaço pode ser desconexo. O levantamento `L-005`
      achou que a literatura cobre **zeros estruturais** (Rapallo–Yoshida; Godard), classe
      que **não** é a do `F`/`M`. *Custo real: zero até hoje, e é por isso que está aqui* —
      o ponto foi pego no `B-007` por itens de minutos. *O que seria o custo se passasse:*
      a leitura publicável de um ciclo inteiro apoiada num ensemble que não é o que o texto
      diz que é — a classe de erro da `LT-003`, que **nenhum controle estatístico pega**.
      **A palavra "ensemble" em `N-005`/`N-006` é maior que o medido**: ambos amostram uma
      componente alcançável a partir de `B(n)`, e isto é **limitação de método permanente**
      da linha, não ressalva.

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

1. ✅ **Passe de consolidação — EXECUTADO em 2026-08-05.** Ver "Estado atual".
2. **Decisão de agenda, e agora ela é a ÚNICA coisa na frente do lab:** formalizar
   uma hipótese testável, com critério de morte, a partir de H1, H2 ou H4; ou
   encerrar o lab se nenhuma delas produzir objeto mensurável. As três continuam
   R0 e nunca testadas. **O passe de 05/ago mostrou que não há alternativa a esta
   decisão:** o backlog de `direcoes.md` tem **zero** candidatos vivos (`D-001`
   resolvido; `D-002` e `D-004` mortos com a linha arquivada, o segundo pelo
   critério que ele próprio pré-registrou; `D-003` é R0 especulativo e não
   delegável sem o dono).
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

---

## Passe de consolidação de 2026-08-05 — executado, sem delegação

Ciclo sem tarefa nova, por desenho (`protocolo.md`, "Passe de consolidação"). Não
conta como ciclo sem ganho, não consome tentativa do Artigo 6.3 e não autoriza
reabrir `δ_k`. **Nenhum script foi executado e nenhum dado bruto foi lido.**

**O que encolheu, e por quê.** O recurso escasso é o contexto do diretor, não a
máquina (a `N-004` usou 1,0 % do teto de parede enquanto o diretor lia ~2000
linhas por ciclo):

| arquivo | antes | depois | o que saiu |
|---|---:|---:|---|
| `LOG_PESQUISA.md` | 863 | ~580 | 5 blocos "Estado anterior" → `LOG_HISTORICO.md`, íntegros |
| "O que NÃO fazer" | **17 itens** | **13 itens** | fusões 2+3 e 15+16+17; item 5 absorvido pelo 8 |
| `pesquisa/direcoes.md` | 977 | ~200 | `D-001` histórico, acompanhamento 26–29/jul, `LD-007/008/010` e `L-001`..`L-005` → `direcoes-historico.md`, íntegros |
| `_governanca/LICOES-TRANSFERIVEIS.md` | 1094 | 1144 | **cresceu de propósito**: ganhou índice agrupado por armadilha, para deixar de ser 1094 linhas varridas a cada despertar |

Teto de 15 itens respeitado com 2 de folga. **Nenhum custo real foi perdido** —
cada fusão carrega os custos dos dois originais, que é o que impede um agente
futuro de ler o item como opinião e repetir o erro.

**Achado do passe, e ele é de direção.** O backlog aparentava ter 4 candidatos e
tem **zero**: `D-002` e `D-004` estavam mortos desde 03/ago pelos **próprios
critérios pré-registrados** e continuavam listados como candidatos, com classe e
custo estimado. Registrado como apêndice da `LT-020` — *critério de morte que
disparou não arquiva o item sozinho, porque o gatilho acontece noutro documento*.

**Duplicação em `LICOES-TRANSFERIVEIS.md`: verificada e NÃO fundida.** Quatro
pares foram examinados (`LT-011`×`LT-018`, `LT-002`×`LT-016`, `LT-003`×`LT-019`,
`LT-001`×`LT-007`) e todos se distinguem por mecanismo, com custos reais de labs
diferentes; fundir apagaria evidência. A única fusão legítima já tinha sido feita
(`LT-004` → `LT-002`, 03/ago).

**Próximo ato — é decisão de agenda, não briefing:** formalizar H1, H2 ou H4 com
critério de morte, **ou encerrar o lab**. Não há terceira opção no backlog.

