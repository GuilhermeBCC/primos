---
id: IPR-N-001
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
> - **origem legada:** `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-001-k4-duas-familias-delta4.md`
> - **digest da origem:** `877e228c9b549fea…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: B002-k4-tcg-paley.js, c4_corrected.js

---
# N-001. δ_4 (déficit de K₄ vs null grau-preservado) em TCG_n e Paley P_q

Briefing de origem: B-002 (`pesquisa/lab/briefings/B-002-k4-duas-familias-com-orcamento.md`)
Executada em: 2026-07-27
Validade: 3 ciclos (Artigo 6.4 — depois disso, virar proposta ou arquivar)

Script gerador (único) de TODOS os números desta nota:
`pesquisa/lab/scratch/B002-k4-tcg-paley.js`
Saída bruta / checkpoint: `pesquisa/lab/scratch/B002-parcial.json`
Log de console: `pesquisa/lab/scratch/B002-run.log`

Execução: node v22.20.0; **39,6 s de parede** (teto do briefing: 90 min).
**Nenhuma escala foi pulada** — o plano obrigatório e as duas escalas opcionais
couberam no orçamento. Nenhum impedimento; nada ficou por fazer no briefing.

---

## Ground truth (§30 / Artigo 4.3) — rodado ANTES de qualquer número novo

| item | o que foi conferido | resultado |
|---|---|---|
| **GT1** | contador de K₄ (bitset ancorado em triângulo) contra `K_10` = C(10,4) = **210** e `K_12` = C(12,4) = **495** (e, de bônus, C(10,3)=120 e C(12,3)=220) | **PASSOU** — 210/210, 495/495, 120/120, 220/220 |
| **GT2** | `N_4(P_q)` por contagem direta contra a fórmula fechada do claim **C-074** (`c₄ = p·[(p−1)(p²−20p+81) + S₄]/1536`, `S₄` recomputado em O(p³) a partir de `labs_archive/ramsey_paley_clique/src/c4_corrected.js`), para `q ∈ {13,17,29}` | **PASSOU** — P₁₃: 0 = 0 (S₄=120); P₁₇: 0 = 0 (S₄=−480); P₂₉: **203 = 203** (S₄=1176) |
| **GT3** | o pipeline reproduz k=3 já publicado: `delta` de `validacoes/exp09_paley_discriminante_resultado.json` em `q ∈ {29,53}` e `delta_emp` de `validacoes/exp07_beta_model_core_resultado.json` em `n ∈ {50,55}` | **PASSOU — bit-exato** (ver abaixo) |

GT3, valores lado a lado (12 casas, diferença < 1e−9 em `δ₃` **e** em `⟨N₃(null)⟩`):

| família | escala | δ₃ (reproduzido) | δ₃ (publicado) | ⟨N₃(null)⟩ repro | ⟨N₃(null)⟩ publicado |
|---|---:|---:|---:|---:|---:|
| Paley | q=29 | 0,996319018405 | 0,996319018405 | 407,50 | 407,50 |
| Paley | q=53 | 0,999873020480 | 0,999873020480 | 2756,35 | 2756,35 |
| TCG | n=50 | 0,946974984103 | 0,946974984103 | 6447,90 | 6447,90 |
| TCG | n=55 | 0,943664413243 | 0,943664413243 | 8653,50 | 8653,50 |

O null (`swapNull`) é cópia literal do corpo de `exp09.swapNullTriangles` (linhas
62–81) / `exp07.nullTriangles` (linhas 212–230), com o mesmo consumo de RNG,
mesmos seeds (`1009 + 7919·i`, i=0..19, offset `escala·104729`) e o mesmo alvo
`20·m` swaps aceitos. Só a **contagem** mudou (bitset ancorado em triângulo, sem
laço quádruplo — exigência do B-002). A bit-exatidão de GT3 é a evidência de que
a troca do contador não alterou o protocolo.

Além disso, `formulaOK_c4` (C-074 vs contagem direta) deu **verdadeiro nas 7
escalas Paley** medidas, não só nas 3 do ground truth: q = 29, 53, 101, 149,
197, 293, 389. Isso é **validação numérica do claim C-074**, não achado deste
lab (Artigo 5.3).

---

## Faixas de dados tocadas (contaminadas)

Tudo abaixo fica **CONTAMINADO** para confirmação futura.

- **TCG_n**, n ∈ **{30, 35, 40, 45, 50, 55, 60}** (= `NS_EMPIRICAL` de exp07) — obrigatória, tocada por inteiro.
- **Paley P_q**, q ∈ **{29, 53, 101, 149, 197}** — obrigatória, tocada por inteiro.
- **Paley P_q**, q ∈ **{293, 389}** — opcional; **executadas**, porque após as
  obrigatórias haviam decorrido apenas ~16 s dos 90 min, e a estimativa de custo
  (1,1·10⁸ e 3,4·10⁸ operações de palavra) ficou abaixo do teto de 10⁹/escala.
- **Ground truth:** grafos completos `K_10`, `K_12`; Paley `q ∈ {13, 17}`
  (fora da lista das famílias, mas exigidos nominalmente pelo item 2 do ground
  truth do B-002).
- **Escalas puladas: nenhuma.** Custo máximo por escala: 3,4·10⁸ operações de
  palavra estimadas (Paley q=389), contra o teto de ~10⁹; tempo máximo por
  escala: 16,1 s, contra o gatilho de 600 s.
- **Não tocado:** `NS_ANALYTIC` de exp07 (n até 1600) — explicitamente fora do
  briefing. Registro a dificuldade sem resolvê-la: `E[K₄]` sob o β-model é soma
  sobre quádruplas, não `tr(P³)/6`, e não há caminho barato análogo ao traço.

---

## Observações numéricas

Todos os números abaixo vêm de `pesquisa/lab/scratch/B002-k4-tcg-paley.js`
(saída em `B002-parcial.json`). Convenções: `N4` é **contagem absoluta** de K₄;
`null4Mean`/`null4Std` são **média e desvio-padrão amostral sobre as 20 seeds**
das contagens absolutas de K₄ no null; `delta4 = N4/null4Mean` é **razão**
(adimensional); `absDev4 = |delta4 − 1|` é **diferença absoluta da razão**.
`minAccepted4 = targetAccepted4 = 20·m` em **todas** as 14 escalas (o alvo de
swaps aceitos foi atingido em todas as 280 realizações do null).

### Tabela 1 — TCG_n: δ₄ ao lado de δ₃

| n | m | N₄(TCG) | ⟨N₄(null)⟩ ± σ (20 seeds) | min / max | **δ₄** | 1−δ₄ | δ₃ (=exp07 `delta_emp`) | 1−δ₃ | (1−δ₄)/(1−δ₃) |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 30 | 277 | 3 571 | 4 156,4 ± 44,6 | 4 073 / 4 233 | **0,85917** | 0,1408 | 0,95199 | 0,0480 | 2,93 |
| 35 | 383 | 6 795 | 8 112,6 ± 73,4 | 8 012 / 8 246 | **0,83759** | 0,1624 | 0,94273 | 0,0573 | 2,84 |
| 40 | 489 | 10 800 | 13 042,8 ± 106,6 | 12 800 / 13 223 | **0,82804** | 0,1720 | 0,93831 | 0,0617 | 2,79 |
| 45 | 627 | 19 210 | 22 508,7 ± 159,7 | 22 214 / 22 827 | **0,85345** | 0,1466 | 0,94715 | 0,0529 | 2,77 |
| 50 | 773 | 29 816 | 35 026,0 ± 247,7 | 34 573 / 35 417 | **0,85125** | 0,1487 | 0,94697 | 0,0530 | 2,81 |
| 55 | 939 | 43 849 | 52 009,6 ± 304,2 | 51 479 / 52 608 | **0,84310** | 0,1569 | 0,94366 | 0,0563 | 2,79 |
| 60 | 1 101 | 59 502 | 70 716,1 ± 465,4 | 70 070 / 72 003 | **0,84142** | 0,1586 | 0,94258 | 0,0574 | 2,76 |

Os `δ₃` desta tabela são os reproduzidos pelo próprio script (idênticos, até
1e−9, aos publicados em `exp07_beta_model_core_resultado.json`).

### Tabela 2 — Paley P_q: δ₄ ao lado de δ₃

| q | m | N₄(P_q) | C-074 ok? | ⟨N₄(null)⟩ ± σ (20 seeds) | min / max | **δ₄** | \|δ₄−1\| | δ₃ (=exp09 `delta`) | \|δ₃−1\| |
|---:|---:|---:|:---:|---:|---:|---:|---:|---:|---:|
| 29 | 203 | 203 | ✓ | 230,6 ± 19,7 | 191 / 270 | **0,88050** | 0,11950 | 0,99632 | 3,68·10⁻³ |
| 53 | 689 | 3 445 | ✓ | 3 565,1 ± 122,9 | 3 346 / 3 914 | **0,96631** | 0,03369 | 0,99987 | 1,27·10⁻⁴ |
| 101 | 2 525 | 53 025 | ✓ | 56 271,1 ± 506,4 | 55 280 / 57 235 | **0,94231** | 0,05769 | 0,99994 | 5,69·10⁻⁵ |
| 149 | 5 513 | 275 650 | ✓ | 283 196,7 ± 1 794,3 | 279 552 / 287 355 | **0,97335** | 0,02665 | 1,00030 | 2,98·10⁻⁴ |
| 197 | 9 653 | 868 770 | ✓ | 890 849,8 ± 3 864,9 | 886 127 / 900 872 | **0,97521** | 0,02479 | 1,00069 | 6,88·10⁻⁴ |
| 293 | 21 389 | 4 491 690 | ✓ | 4 507 916,9 ± 9 271,1 | 4 489 887 / 4 525 558 | **0,99640** | 0,00360 | 1,00005 | 4,88·10⁻⁵ |
| 389 | 37 733 | 14 149 875 | ✓ | 14 228 975,3 ± 15 327,7 | 14 203 653 / 14 264 101 | **0,99444** | 0,00556 | 0,99997 | 3,08·10⁻⁵ |

A coluna `N₄(P_q)` é **validação numérica do claim C-074** (confirmado no
REGISTRY), não achado deste lab. A coluna nova deste lab é `δ₄`, a **razão**.

### Tabela 3 — Contraste TCG vs Paley: k=3 (publicado) vs k=4 (medido aqui)

Definição do contraste (a mesma de `exp09`): déficit médio do TCG em n∈{50,55,60}
dividido por `|δ(Paley)−1|` na escala Paley indicada.

- déficit TCG de referência: **1−δ₃ = 0,05559** e **1−δ₄ = 0,15474** (médias em n=50,55,60).

| q de referência | contraste **k=3** | contraste **k=4** | queda |
|---:|---:|---:|---:|
| 53 (escala comparável a n≈50–60) | **437,8×** (publicado: “436×”) | **4,6×** | ÷95 |
| 101 | 976,6× | 2,7× | ÷362 |
| 149 | 186,6× | 5,8× | ÷32 |
| 197 | 80,8× | 6,2× | ÷13 |
| 293 | 1 139,2× | 43,0× | ÷26 |
| 389 | 1 802,1× | 27,8× | ÷65 |

Razão `|δ₄−1| / |δ₃−1|` **dentro do Paley**, mesma escala: 265× (q=53), 1013×
(q=101), 90× (q=149), 36× (q=197), 74× (q=293), 180× (q=389). Em nenhuma
escala testada o Paley em k=4 chega perto do `1,0000` que ele exibe em k=3.

### Estrutura vs ruído — explícito (exigência do briefing)

σ **relativo por seed** do null (σ/⟨N₄(null)⟩), que é a escala do ruído em δ₄:

- TCG: 1,07 % (n=30) → 0,66 % (n=60).
- Paley: 8,56 % (q=29), 3,45 % (q=53), 0,90 % (q=101), 0,63 % (149), 0,43 % (197), 0,21 % (293), **0,11 % (389)**.

Comparações (usando σ da distribuição de 1 realização, e também o erro-padrão da
média das 20 seeds, σ/√20):

| comparação | diferença | ruído | veredito de separação |
|---|---:|---:|---|
| **entre famílias**: δ₄(TCG n=60)=0,8414 vs δ₄(Paley q=389)=0,9944 | **0,1530** | σ/seed = 0,0066 (TCG) e 0,0011 (Paley) | diferença ≈ **23×** o maior dos dois σ → **supera folgadamente o ruído** |
| **déficit TCG**, por escala | 14–17 % | 0,58–1,07 % | 13–27 σ de 1 realização; 59–120 σ do erro da média → **estrutura** |
| **déficit Paley q ≥ 101** | 0,36–5,8 % | 0,11–0,90 % | **1,75–6,41 σ** de 1 realização (pior ponto: q=293, 1,75 σ); **7,8–28,7 σ** do erro da média → **estrutura, pequena mas real** |
| **déficit Paley q = 29** | 11,95 % | 8,56 % | **1,4 σ** de 1 realização → **NÃO separa do ruído numa realização**; só a média de 20 seeds separa (6,2 σ do erro da média) |
| **déficit Paley q = 53** | 3,37 % | 3,45 % | **0,98 σ** de 1 realização → **NÃO separa do ruído numa realização**; média de 20 seeds dá 4,4 σ |

Ou seja: nas duas menores escalas Paley (q=29, 53) o “déficit” é **menor que o
desvio-padrão de uma única realização do null** — ele só existe como
deslocamento da média sobre 20 seeds. Isso é exatamente a situação em que o
§28 (≥20 seeds) é o que segura o resultado; com 1 realização não haveria nada.

---

## O que parece estrutura

1. **TCG em k=4 tem déficit, e ele é maior que em k=3.** `δ₄(TCG)` fica em
   **0,828–0,859** em n=30..60, contra `δ₃` em 0,938–0,952. O déficit relativo
   `(1−δ₄)/(1−δ₃)` fica em **2,76–2,93** e é notavelmente **estável nas 7
   escalas** (variação < 6 % ponta a ponta). Isso é um valor bruto observado, não
   uma lei: **não ajustei curva** (LT-007) e 7 pontos não sustentariam ajuste.
2. **Nem `δ₄(TCG)` nem `δ₃(TCG)` mostram tendência limpa em n** na faixa
   30–60: ambos oscilam (δ₄: 0,859 → 0,828 → 0,853 → 0,841). O “achatamento”
   descrito para k=3 se repete em k=4, num patamar mais baixo.
3. **Paley em k=4 NÃO é 1,0000.** Em todas as 7 escalas `δ₄(Paley) < 1`, com
   `|δ₄−1|` entre 0,0036 e 0,1195 — de 36× a 1013× maior que `|δ₃−1|` na mesma
   escala. Nas escalas q ≥ 101 o déficit está a **1,75–6,41 σ** de uma
   realização e a **7,8–28,7 σ** do erro da média das 20 seeds: não é flutuação
   — mas note que o ponto mais fraco (q=293, 1,75 σ de 1 realização) só se
   sustenta pela média sobre seeds, não por realização isolada.
4. **O contraste TCG-vs-Paley colapsa de k=3 para k=4.** Na escala comparável
   (q=53 vs n=50–60) o contraste cai de **436× (k=3) para 4,6× (k=4)** — quase
   duas ordens de grandeza. Mesmo na maior escala Paley disponível (q=389) o
   contraste em k=4 é **27,8×**, contra 1 802× em k=3.
5. **C-074 é reproduzido exatamente em 7 escalas** (q=29..389), incluindo as 4
   escalas acima das 3 exigidas pelo ground truth. Registro como validação
   independente do claim, não como resultado novo.

## O que parece ruído ou transiente

1. **A não-monotonia de `|δ₄(Paley)−1|` em q** (0,1195 → 0,0337 → 0,0577 →
   0,0267 → 0,0248 → 0,0036 → 0,0056) é compatível com uma tendência
   decrescente contaminada por efeito de tamanho finito: em q=29 e q=53 o sinal
   é ≤ 1,4 σ de uma realização (ver tabela de estrutura-vs-ruído), então esses
   dois pontos não devem ser lidos como medida. O salto para cima em q=101
   (0,0577, agora com 6,4 σ) não tem explicação neste conjunto de dados.
   **Não extrapolei e não ajustei** — com 7 pontos, e 2 deles dominados por
   ruído, qualquer ajuste seria LT-007.
2. **A diferença entre q=293 (0,0036) e q=389 (0,0056)** vai na direção
   “errada” (aumenta com q). Ambas são < 1 % e podem ser transiente; não há
   escala seguinte para decidir e o briefing não autoriza uma.
3. **Não separo, com estes dados, “δ₄(Paley) → 1 devagar” de “δ₄(Paley) → c < 1”.**
   Esta é a ambiguidade central da nota e nenhum número aqui a resolve.

## Limitações e cautelas registradas

- **Não decompus o TCG por vértices universais.** O item 4 do “O que NÃO fazer”
  do LOG exige rederivar a decomposição para k=4 (os termos cruzados
  universais×core mudam de forma) e o briefing autoriza o alternativo: contei K₄
  **direto no grafo inteiro**, sem decomposição, e declaro isso. Nenhum número
  desta nota depende da decomposição de k=3.
- **Mistura da cadeia de swaps.** O alvo `20·m` aceitos é o pré-registrado e não
  foi alterado (LT-001/LT-002 proíbem enfraquecer o null; também não o
  fortaleci, por não ser pré-registrado). Vale o argumento de direção: se a
  cadeia estivesse **sub-misturada**, o null reteria memória do grafo real e
  `⟨N₄(null)⟩` ficaria mais **perto** de `N₄`, empurrando δ₄ **em direção a 1**.
  Logo os déficits medidos são **conservadores** (limite inferior do déficit), e
  não podem ter sido *criados* por sub-mistura. Ainda assim, a sensibilidade de
  δ₄ ao número de swaps é um confundidor não medido aqui.
- **Não persegui forma fechada de `δ_∞(4)`** por configuration model (Newman /
  Chung–Lu) — proibido pelo briefing.
- **Não estendi ao regime analítico** (n até 1600): `E[K₄]` sob β-model é soma
  sobre quádruplas, sem análogo barato de `tr(P³)/6`. Registrado, não resolvido.
- **§44 (gate de tautologia):** não escrevi nenhuma fórmula fechada nova; a
  única fórmula usada é a de C-074, que já passou pelo processo dela e aqui
  entrou apenas como oráculo. Nada a avaliar fora do domínio.
- **§27 (controles estatísticos):** não calculei correlação, R², informação
  mútua nem qui-quadrado — só contagens e razões de contagens, com o null
  grau-preservado como controle. §27 não se aplica; o controle exigível
  (permutação preservando a marginal = swap preservando a sequência de graus)
  **é** o desenho.
- `q ≤ 389`, `n ≤ 60`. Só k=3 e k=4.

---

## Recomendação

**Explorar mais (novo briefing).** Justificativa: a exploração entregou os três
itens de ground truth PASSOU, todas as escalas obrigatórias e as duas opcionais,
em 0,7 % do orçamento de tempo — e o que ela mostra é que a leitura “o déficit
discrimina heterogeneidade aritmética”, medida em k=3 com contraste 436×, **não
sobrevive intacta em k=4** (contraste 4,6× na escala comparável, 27,8× na maior).
Há sinal claro dos dois lados (TCG com déficit ~2,8× maior que em k=3; Paley com
déficit pequeno mas de 4–29 σ), e a pergunta que separa as duas leituras
possíveis é barata de responder — mas nenhuma das duas leituras pode ser
escolhida com estes dados. Não é caso de descartar (o sinal é forte e reprodutível)
nem de propor (a ambiguidade central está aberta).

**Não estou rodando veredito nem promovendo nada** — a decisão sobre H5d/H5g é do
diretor.

### Pergunta exata que uma proposta futura (IPR-P-001) pré-registraria

> Fixado o protocolo do B-002 (double-edge swap grau-preservado, alvo 20·m
> aceitos, 20 seeds `1009+7919·i`, contagem por bitset ancorado em triângulo),
> **`|δ₄(P_q) − 1|` decai para 0 quando q → ∞, ou satura num patamar c > 0?**
>
> Pré-registro mínimo que a proposta precisaria fixar **antes** de rodar:
> (a) escalas Paley **novas e não contaminadas** — q ∈ {461, 577, 701, 809, 929,
> 1069} (as 7 usadas aqui estão contaminadas), com **holdout**: gate declarado nas
> 3 menores, verificado nas 3 maiores;
> (b) critério de decisão numérico e binário, ex.: “satura” se `|δ₄−1|` nas 3
> maiores escalas do holdout ficar acima de 3× o erro-padrão da média e não
> decrescer; “decai” se cair abaixo de 1e−3 e for monotônico no holdout;
> (c) **controle de mistura obrigatório**: repetir a maior escala com alvo
> `100·m` e `400·m` swaps aceitos — se `δ₄` se mover materialmente, o déficit
> Paley é artefato de mistura e a pergunta morre ali;
> (d) proibição explícita de ajuste de curva em `δ₄(q)` (LT-007);
> (e) `N_4(P_q)` entra pela fórmula fechada **C-074** como oráculo (já validado
> em 7 escalas aqui), nunca como resultado — **a novidade só pode estar na
> razão δ₄, nunca na contagem.**

Uma segunda pergunta, secundária e mais barata, também caberia num briefing de
exploração e não numa proposta: o valor `(1−δ₄)/(1−δ₃) ≈ 2,8` do TCG, estável
nas 7 escalas, é coincidência de faixa ou persiste em n maior e em k=5? Não
tentei responder — está fora das faixas autorizadas do B-002.

---

## Desfecho

**ARQUIVADA em 2026-07-30, por Artigo 6.4** (nota não convertida em proposta em 3 ciclos).
Registro retroativo de decisão **já tomada e documentada** — não é julgamento novo.

**Motivo:** a pergunta pré-registrável que esta nota propunha (*"`|δ₄(P_q)−1|` decai a 0 ou
satura em `c>0`?"*) pertence ao **ramo Paley**, que está encerrado por **duas vias
independentes**: (i) literatura — `δ_k(P_q) → 1` para todo `k` fixo é corolário conhecido de
quasialeatoriedade (levantamento `L-001`, entregue na `N-002`, fonte primária em PDF), logo
confirmá-la seria validação numérica da literatura (Artigo 5.3); (ii) medida própria — o item
1 da `N-003` mostrou que `δ_k` **não separa** `P_q` de um circulante regular aleatório em
k=4,5 (6/6 células dentro da faixa do ensemble, 0,05–1,17 σ). A proposta correspondente,
`IPR-P-001`, foi **formalmente retirada em 28/jul** (registro em `pesquisa/propostas/fila.md`)
e o número 001 ficou queimado de propósito.

**O que da nota permanece válido e reutilizável:** todos os números medidos (`δ₄(TCG_n)` =
0,828–0,859, ground truth 3/3, 14 escalas) e o ganho metodológico que virou **`LT-010`** —
contraste medido numa ordem não se estende à ordem seguinte. Arquivar a nota **não** retira
nada disso; retira só a pergunta pré-registrável dela.

**Pode reabrir?** Não nesta forma. Ver `../../../LOG_PESQUISA.md`, "Linhas abandonadas",
linha do ramo Paley, e "O que NÃO fazer" item 14.
