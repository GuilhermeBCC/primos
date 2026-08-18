# LOG DE PESQUISA — informacao_crivo_gaps

> **Regra:** todo agente DEVE ler este arquivo ANTES de propor qualquer
> experimento neste lab (`AGENTS.md` §1). Ele existe para impedir que se repita
> uma técnica já marcada como falha.
> **Governança:** `obsidian/labs/_governanca/`.
> **Código:** `codigo/` — permanentes. Descartáveis em `pesquisa/lab/scratch/`.
> **Prefixo de propostas:** `ICG-P-NNN`.

---

## Objeto do lab

Uma quantidade só: **`B_excesso`** — os bits de incerteza sobre *classes locais de
gaps de primos* que são removidos por uma **assinatura parcial de hiperplanos
primoriais**, depois de descontar controles negativos que preservam o `spoke`.

```txt
hiperplanos primoriais → assinatura parcial (mask8) → bits operacionais removidos → custo por hiperplano
```

**O que este lab NÃO é.** Não é um lab sobre a Hipótese de Riemann, sobre `C_k`,
sobre somas de caracteres, nem sobre a ponte multiplicativo↔aditivo. Esses
objetos pertencem ao `CTB` (`crivo_tensorial_bridge`) e a rota está fechada por
`C-109`. Ver "O que NÃO fazer", item 1.

---

## Herança: de onde vem este lab

O objeto nasceu na pesquisa **`brain/concluidas/coordenadas_primoriais/`**
(mai/2026 — 58 resultados, 13 caminhos, `LOG_PESQUISA.md` de 202 KB). Aquela
pesquisa foi concluída e arquivada **sem receber nenhum `C-ID`** no `REGISTRY`:
é anterior à disciplina de claim-ID e red team formal.

Ela deixou **duas metades de qualidade muito diferente**, e separá-las é a razão
de existir deste lab:

| metade | estado | destino |
|---|---|---|
| **experimental** (`mask8`, `B_excesso`, C50–C61) | autocrítica, com controle pareado, autodeclarada *"R3 parcial restrito — **não** R3 geral"* | **é o objeto deste lab** |
| **teórica** (Lacunas 1–3, isomorfismo de Mellin, equivalência RH) | linguagem definitiva sem prova fechada; rota fechada depois por `C-109` | ⛔ fora de escopo — retratação proposta em `brain/propostas/P-017_*` |

**Dívida documental que este lab herda (§43).** Todos os números da seção
"Evidência numérica herdada" foram **transcritos** do consolidado `C61`, **não
regenerados** nesta data. O primeiro experimento que os usar **deve** reproduzi-los
antes (ground truth, §30) e anotar aqui se bateram.

---

## Inventário de hipóteses

| # | Hipótese | Status | Testável? |
|---|---|:---:|:---:|
| **H1** | O sinal de `mask8` já está descrito na literatura publicada — candidato principal: viés de classes de resíduo em primos consecutivos (Lemke Oliver–Soundararajan, PNAS 113 (2016) E4446) | ✅ fechada: precedente parcial forte; exato não localizado | concluída em `N-001` |
| **H2** | `B_excesso` é predizível a partir de `S₂(d)` e da estrutura da roda **sem nenhum parâmetro ajustado** | 🟡 aberta | sim — aritmética sobre células já medidas |
| **H3** | O sinal sobrevive a controle *full-data* e a controle negativo que preserve marginais locais mais finas | 🟡 aberta | sim — pendências `C64`/`C65` da origem |
| H4 | A vantagem do horizonte 10 sobre o 5 é mecanismo estrutural | 🔴 **encerrada** | — |
| H5 | Coordenadas primoriais dão ganho algorítmico sobre o crivo | 🔴 **encerrada** | — |
| H6 | A ponte zeta–odômetro tem sinal estável | 🔴 **encerrada** | — |
| H7 | Hiperplanos primoriais dão rota não-circular para a RH | ⛔ **não testar** — item 1 de "O que NÃO fazer" | — |

Legenda: ✅ confirmada · 🟡 aberta · 🔴 encerrada · ⛔ não testar (dizer por quê)

**H1 é pré-condição de H2 e H3.** Se H1 for confirmada, H2 e H3 perdem o objeto e
o lab encerra como nota expositiva. Rodá-la primeiro é a decisão mais barata
disponível — e a origem a listou como `C66` e **nunca a executou**.

---

## Evidência numérica herdada

> ⚠️ **Transcrita, não regenerada** (§43). Fonte declarada:
> `brain/concluidas/coordenadas_primoriais/codigos/c61_consolidado_pesquisa_atual.py`
> → `resultados/c61_consolidado_pesquisa_atual_2026-05-14.json`.
> Quantidade: `B_excesso` = `E[L_controle] − L_assinatura` (bits, **absoluto**);
> `B_excesso/q` = o mesmo dividido pelo número de primos `q` ativos (bits por
> primo). Nenhum dos dois é percentual.

| escala | alpha | horizonte | q_count | `B_excesso` | `B_excesso/q` | vence controle máximo |
|---:|---:|---:|---:|---:|---:|---|
| 300M | 0,675 | 5 | 1400 | 1,563403 | 0,001116717 | sim |
| 300M | 0,675 | 10 | 1400 | 1,565478 | 0,001118199 | sim |
| 300M | 0,70 | 5 | 1449 | 1,580180 | 0,001090531 | sim |
| 300M | 0,70 | 10 | 1449 | 1,582122 | 0,001091871 | sim |
| 200M | 0,70 | 5 | 1217 | 1,610638 | 0,001323450 | sim |
| 200M | 0,70 | 10 | 1217 | 1,611887 | 0,001324476 | sim |

**Decomposição massa/resíduo** (mesma fonte) — a razão de H4 estar encerrada:

| escala | alpha | `H_real` | `H_massa` | `H_residuo` | massa |
|---:|---:|---:|---:|---:|---:|
| 300M | 0,675 | 0,045089 | 0,043014 | 0,002075 | 95,40% |
| 300M | 0,70 | 0,044814 | 0,042872 | 0,001942 | 95,67% |
| 200M | 0,70 | 0,042451 | 0,041202 | 0,001249 | 97,06% |

**Faixas contaminadas** (usadas na exploração de origem — proibidas como holdout):
`N` ∈ {200M, 300M}, `α` ∈ {0,675; 0,70}, horizontes 5 e 10, 20 seeds, controle
pareado por `spoke`, roda `W = 30` com 8 spokes.

---

## Cronologia

### 2026-08-02 — B-002: hazard de Buchstab refutada; preditor operacional medido

- **Frente:** próximo primo via informação acumulada do crivo.
- **Nível de rigor:** R1 exploratório, full-data nas três janelas; Red Team com
  20 seeds.
- **Hipótese:** `h_B=1/(u*omega(u))` melhoraria o Cramér crivado
  `h_K=2^I(y)/ln(n)` de modo específico aos primos.
- **Ground truth:** `pi(10^6)`, `pi(10^7)`, `pi(10^8)` e `pi(10^9)` passaram;
  `omega(3)` teve erro `2,08e-10`.
- **Implementação/teste:** 265.776 primos iniciais, janelas em `10^6`, `10^8` e
  `10^10`, cortes `y={31,211,2311,11701,30047}`.
- **Resultado:** `h_B` perdeu de `h_K` nos cortes 31/211 nas três escalas. Todos
  os ganhos positivos nos cortes maiores ficaram dentro do range do nulo
  pareado por `spoke`. **H2a REFUTADA/PIVOTAR.**
- **O que funciona:** `h_K` + lista de sobreviventes é um método conhecido e
  operacional. Em `10^10,y=30047`: top-1 `82,66%`, top-3 `99,47%`, top-5
  `99,986%`, MAE `3,976` contra `14,379` do Poisson.
- **Garantia exata:** a tabela até `30047` determina o próximo primo enquanto o
  candidato for menor que `30059^2=903.543.481`.
- **Arquivos:** `pesquisa/lab/notas/N-002-hazard-informacional-proximo-primo.md`;
  runner descartável em `pesquisa/lab/scratch/b002_hazard_runner.js`.
- **Deve repetir?** Não para superioridade de Buchstab sem instrumento novo.
- **Próximo passo:** se continuar, derivar singular series truncada acima de `y`
  sem dupla contagem e exigir dois nulos distintos.

### 2026-08-02 — E1: precedência de `mask8` concluída

- **Frente:** ICG / previsão probabilística de gaps.
- **Nível de rigor:** R1 bibliográfico; nenhum claim novo.
- **Pergunta:** já existe formulação publicada equivalente aos bits removidos
  por uma assinatura parcial local sobre a classe do próximo gap?
- **Resultado:** precedente exato não localizado em oito fontes primárias;
  precedente parcial forte. Kim (2020) já fornece a pmf do próximo gap em Cramér
  crivado por módulo primorial; Lemke Oliver--Soundararajan (2016) explicam
  transições residuais; Lacasa et al. (2018) tratam entropia de resíduos de gaps.
- **Status:** H1 fechada; reformular H2. Não alegar originalidade.
- **Arquivo:** `pesquisa/lab/notas/N-001-precedencia-mask8-informacao-gaps.md`.
- **Próximo passo:** derivar hazard/survival sem parâmetro de Kim +
  Hardy--Littlewood/LOS e testar se `mask8` deixa ganho residual OOS.

### 2026-08-02 — criação do lab (sessão interativa com o dono)

- **o que foi tentado:** auditoria completa da pesquisa `coordenadas_primoriais` a
  pedido do dono — leitura do preprint `v1.0` (535 linhas), dos três documentos
  "Lacuna", do `RESUMO`, do consolidado `C61`, e confronto com o `REGISTRY`
  (`C-001`–`C-003`, `C-004` ❌ RETRATADO por `R-04`, `C-109`–`C-111`).
- **o que funcionou:** a separação das duas metades. A experimental tem protocolo
  honesto e uma pendência nomeada que nunca foi executada (`C66`, precedência) —
  é o objeto deste lab.
- **o que falhou, e por quê:** a metade teórica não sobrevive. Detalhe nos itens
  1 e 4 de "O que NÃO fazer" e em `brain/propostas/P-017_*`.
- **artefatos:** este lab; `brain/ROADMAP.md` §4 `OP-046` (encaminhada ao `CTB`);
  `brain/propostas/P-017_retratacao_preprint_coordenadas_primoriais/`.

### 2026-08-02 — varredura de `y`: `B_excesso` NÃO é constante estrutural

- **o que foi tentado:** o grid do `C61` variou `N` por 1,5× e o corte do crivo
  `y` por 1,2× — faixa em que `log₂(ln y)` muda ~1%, menos que os 3% de dispersão
  dos dados. Três leis cabiam dentro do ruído. Fixou-se `N` e varreu-se `y` por
  ~3 ordens de grandeza (§32), janela `[10¹⁰, 1,009×10¹⁰)`, 3.000.000 voltas,
  20 seeds por controle (§28), dois controles (global e pareado por spoke).
- **o que funcionou:** o experimento discrimina. Ground truth §30 passou
  (densidade observada/`1/ln x` = 0,99995).
- **resultado:**

  | `y` | primos | `I(y)` bits | `B` alvo mesma volta | `B` alvo horizonte 5 |
  |---:|---:|---:|---:|---:|
  | 47 | 12 | 2,850 | 0,1085 | 0,01107 |
  | 210 | 43 | 3,267 | 0,2509 | 0,02646 |
  | 1009 | 166 | 3,628 | 0,4601 | 0,04916 |
  | 2311 | 341 | 3,790 | 0,5831 | 0,06161 |
  | 10007 | 1227 | 4,038 | 0,8558 | 0,08665 |
  | 30011 | 3243 | 4,199 | **1,1827** | **0,11254** |

  `B` varia **10,9×** (mesma volta) e **10,2×** (horizonte) ao longo de `y`.
- **o que falhou, e por quê:** as três leis candidatas caem.
  **(H-A) constante estrutural da roda — REFUTADA.** `B` não é constante; varia
  uma ordem de grandeza. O match `B̄ = 1,5856` contra `log₂(6/2) = 1,5850`
  (desvio 0,04%) era **coincidência** — o §32 fez o seu trabalho.
  **(H-B) fração fixa de `I(y)` — REFUTADA.** A razão `B/I(y)` deriva de
  `3,8×10⁻²` para `2,8×10⁻¹`, fator 7,4×. Correlação de Pearson 0,95 é alta só
  porque ambos crescem monotonicamente em `y`.
  **`B` cresce MAIS RÁPIDO que `I(y)`**, e acelera — `ΔB/ΔI` sobe de 0,34 para
  2,03. Compatível com `mask8` convergir para primalidade exata quando `y → √N`
  (no topo testado, `y = 0,3·√N`).
- **consequência para o `C61`:** a estabilidade de `B_excesso` em 3% naquele grid
  **não é invariância descoberta** — é seis medições quase no mesmo ponto de uma
  curva íngreme. O grid reproduziu ao longo de `α` e horizonte (parâmetros que o
  próprio `C61` já concluíra serem de massa) e manteve fixo o único parâmetro que
  governa a quantidade.
- **`bits por primo` também não é constante:** cai de `9,2×10⁻⁴` (12 primos) para
  `3,5×10⁻⁵` (3.243 primos), fator 26×. O valor `≈0,001` do `C61` é o valor num
  `y` específico, não uma taxa.
- **artefatos:** `codigo/varredura_y_B_excesso.js`;
  `pesquisa/relatorios/varredura_y_2026-08-02.txt`.
- **⚠️ limite desta evidência (§43):** é **reconstrução** a partir da descrição
  textual do `C61`; os scripts originais (`codigos/c61_*.py`) **não** foram
  executados. Valores absolutos divergem ~15× dos originais. O que está
  estabelecido é a **dependência em `y` dentro de um pipeline internamente
  consistente** — para matar (H-A) no `B_excesso` original é preciso rodar os
  scripts originais em `y` variado. Nota adicional: aqui os controles ficaram em
  ~0,0004–0,0007 bit (massa desprezível), enquanto no `C61` a massa era 95–97%.
  A diferença sugere que o desenho original era **carente de amostra** — o sinal
  era um resíduo pequeno de um viés grande, e num `y` quase fixo.

### 2026-08-02 — E6 original: INCONCLUSIVA por orçamento

- **Frente:** dependência de `B_excesso` no corte `y` usando a semântica original
  `C26/C41/C50/C53`.
- **Nível:** R1; D3 planejado, não alcançado.
- **Ground truth:** `pi(10^6)`, `pi(10^7)`, `pi(10^8)`, `pi(10^9)` e
  `pi(300M)=16.252.325` passaram. Amostrador de dois passes coincidiu exatamente
  com o pipeline literal em `10^6`.
- **Resultado fechado:** em `N=300M,y=47,q=12`, `B5=0,543267150` e
  `B10=0,549352688`; `B/q=0,04527/0,04578`. Os 20 controles pareados por spoke
  foram vencidos nos dois horizontes.
- **Por que não decide H-A:** a tentativa literal atingiu 5,16 GiB (>4 GiB); a
  versão de memória limitada custou 556,37 s só na primeira célula e projetava o
  grid além de 60 min. O ponto histórico `y=11691` não foi regenerado. Comparar
  a célula nova diretamente ao JSON histórico sugere ~2,88x, mas não satisfaz o
  gate de reprodução pré-registrado.
- **Status:** ⚠️ inconclusivo/arquivado após duas tentativas. Não reabrir em
  Python; somente com avaliador compilado/vetorizado validado contra `C50`.
- **Artefatos:** `pesquisa/lab/scratch/b003_e6_original_y_sweep.py`, checkpoint
  homônimo `.json`, nota `pesquisa/lab/notas/N-003-e6-varredura-y-pipeline-original.md`.
- **Achado de desenho:** a formulação antiga do E7 comparava MIs de rótulos
  complementares e era tautológica. E7 foi reformulado como ganho OOS binário.

### 2026-08-02 — E7 primo versus P2: baseline apoiado no escopo

- **Frente:** informação residual do layout de `mask8` depois de posição,
  `spoke` e `dead_count`, em candidatos `y`-rough.
- **Nível:** R1 exploratório; D3 no escopo finito.
- **Hipótese:** o byte fino não acrescenta ganho OOS operacional relevante
  (`0,001` bit/candidato) para separar primo de P2.
- **População:** 17.181.417 candidatos completos em `[700M,1B)`, `y=11691`:
  14.594.603 primos, 2.586.814 P2 e 495 quadrados; sem balanceamento.
- **Ground truth:** quatro valores de `pi`, contagem segmentada da faixa,
  equivalência literal com `C26.mark_q`, 0 bits próprios mortos e 3.000
  fatorações P2 passaram.
- **Resultado primário (20 bins):** `L(Bd)-L(Bm)=-0,001926150` (h=5) e
  `-0,001253210` (h=10). Os nulos deram `-0,001898683 ± 0,000021712` e
  `-0,001241122 ± 0,000015539`; excessos de apenas `-2,7467e-5` e
  `-1,2088e-5` bit/candidato.
- **Sensibilidade:** em cinco resoluções e dois horizontes, todo valor real
  ficou dentro do range dos 20 nulos; maior excesso absoluto `3,6320e-5`, 27×
  abaixo do limiar. O aumento da perda bruta com bins é esparsidade reproduzida
  pelo controle.
- **Status:** critério de morte do ganho relevante atingido. H4 fechada como
  apoio exploratório ao baseline; não é prova assintótica nem da barreira de
  paridade.
- **Arquivos:** `pesquisa/lab/scratch/b004_e7_prime_vs_p2.js`,
  `pesquisa/relatorios/e7_prime_vs_p2_2026-08-02.json`,
  `pesquisa/lab/notas/N-004-e7-primos-versus-p2.md`.
- **Próximo passo:** coorte `y_max`-rough comum, vários cortes e duas escalas,
  com banda de equivalência. Não repetir o mesmo `y`/intervalo.

### 2026-08-03 — B005: a exclusão finita dá a escala, não a constante do PNT

- **Frente:** ponte conceitual entre certificação finita de primalidade e a
  densidade coletiva `1/ln x`.
- **Nível:** R1, sanity check de teoremas conhecidos; nenhuma originalidade.
- **Hipótese:** Mertens aplicado até `sqrt(x)` produz a ordem `1/ln x`, mas com
  constante `2e^-gamma`; a constante 1 exige `psi(x)~x`/PNT.
- **Ground truth:** `pi(10^6..10^9)` passou; a enumeração direta dos sobreviventes
  coincidiu com `1+pi(x)-pi(sqrt(x))` em `10^4`, `10^5`, `10^6`.
- **Resultado em `10^9`:** sobreviventes exatos `/(x/ln x)=1,0536565`; produto
  marginal `/(x/ln x)=1,1225135`, contra alvo `2e^-gamma=1,1229190`; razão
  exato/produto `0,9386582`, caminhando para `e^gamma/2=0,8905362`.
- **Interpretação:** o logaritmo transforma exclusões multiplicativas na soma
  harmônica `ln ln`, gerando `1/ln`; porém a janela `[1,x]` é muito menor que o
  período CRT completo `P(sqrt(x))`, logo as marginais não normalizam a contagem.
- **Red Team:** Buchstab em `u=2` organiza a correção, mas a assintótica nessa
  borda já contém o PNT. RH não é usada no termo principal, apenas no erro.
- **Status:** ✅ passou como verificação R1 conhecida. H5 fechada.
- **Inconsistência local:** `brain/shared/teorias/implicacoes_teoria_primos.md`
  chama Mertens de “exatamente o PNT”; o enunciado omite o fator
  `2e^-gamma`. O lab registrou a correção sem editar `brain/`.
- **Artefatos:** `pesquisa/lab/scratch/b005_factorization_log_bridge.js`,
  `pesquisa/relatorios/b005_factorization_log_bridge_2026-08-03.json`,
  `pesquisa/lab/notas/N-005-ponte-fatoracao-um-sobre-log.md`.

### 2026-08-03 — síntese conceitual entrou na pipeline como B-006/H6-E8

- **Frente:** separar conjunto de sobreviventes, correção de janela e residual
  local depois dos controles.
- **Nível:** R0 de formalização; nenhuma nova evidência numérica e nenhuma
  alegação de originalidade.
- **Objeto registrado:** `P(y)=prod_{p<=y}p`,
  `Phi(x,y)=#{n<=x:gcd(n,P(y))=1}`,
  `M=x*prod(1-1/p)` e
  `E_janela=Phi/M-e^gamma*omega(u)`, `u=ln(x)/ln(y)`.
- **Refutações preservadas com escopo:** H5 matou “Mertens é exatamente PNT”;
  a reconstrução matou a constância de `B_excesso` apenas em seu pipeline, pois
  o E6 original permanece inconclusivo.
- **Hipótese nova:** H6 pergunta se, depois do baseline conhecido e de uma coorte
  comum, sobra termo local explícito, sem parâmetro livre, estável em `u`, escala
  e posição. Morte automática se o residual ficar nos nulos ou se a rota reduzir
  a `C-109`.
- **Status:** `T-006` pendente para produzir `N-006`; novas faixas estão proibidas
  neste ciclo de desenho.
- **Arquivos:** `pesquisa/hipoteses.md`, `pesquisa/direcoes.md`,
  `pesquisa/estado.md` e
  `pesquisa/lab/briefings/B-006-objeto-sobreviventes-residual-buchstab.md`.

---

## O que NÃO fazer

> A seção mais valiosa do arquivo. Cada item diz o **custo real** que a lição
> teve — sem isso, um agente futuro a trata como opinião e repete o erro.

1. ⛔ **Não reabrir "hiperplanos primoriais → RH", em nenhuma roupagem** —
   entropia tensorial, uniformidade tensorial, difusor entrópico do CRT, rigidez
   topológica do hipercubo. **Custo real:** o preprint `v1.0` gastou uma seção
   inteira (`§Topological and Spectral Equivalences`) numa equivalência circular.
   `C-109` provou que a identidade de Parseval torna qualquer bound de variância
   sobre resíduos equivalente a **RH ∧ GRH**, e que a base resíduos↔caracteres é
   **unitária** — nenhuma reorganização primorial reduz `V_q`. `C-111` registra em
   texto: *"por `C-109` a hipótese CUN carrega peso de GRH — não é rota
   não-circular para RH"*. Pior: `C-109` **nem é original** (Fiorilli–Martin,
   arXiv:2008.05837, que enunciam a mesma identidade como *"Parseval's identity"*).
   Custo somado: um preprint inteiro precisa de retratação parcial. **O objeto é
   do `CTB`, não deste lab.**

2. ⛔ **Não reimplementar a "cascata" como algoritmo.** **Custo real:** o caminho
   `C4` da origem foi até o fim e provou que a cascata é **isomorfa a Eratóstenes
   com roda 30** — os "98,2% de redução" são contra *trial division*, baseline
   errado; o ganho sobre o crivo real é **zero**. O próprio `RESUMO.md` a marca
   "⚠️ NÃO implementar".

3. ⛔ **Não usar `C-004` ❌ RETRATADO (`C_k = O(k)`, bound linear forte).**
   Retratado por `R-04`. **Custo real:** promovido a R3 com dados insuficientes; o red team
   achou `β = 1,38` → `O(k^{1,4})` → depois `k log k`. Foi um dos dois casos que
   originaram o §31 (R3 exige reprodutibilidade).

4. ⛔ **Não tratar "erro = 0" na verificação de `S₂(d)` como evidência.** A
   derivação `S₂(d) = 2∏R(p,d)` **é** a heurística de Hardy–Littlewood; verificar
   o produto contra a fórmula é derivar o mesmo objeto por dois caminhos. **Custo
   real:** o preprint lista isso como resultado principal (1) e mede
   `Δ = 0,000000 (exact)` — exatamente o padrão que o §44 existe para pegar:
   concordância perfeita porque o alvo é tautológico, não porque a predição é
   forte. Mesma anatomia do caso que custou o R3 do `c₅(Γ)` (`R-13`).

5. ⛔ **Não declarar ganho informacional sem controle pareado por `spoke`.**
   **Custo real:** `R-05` — a "informação mútua 67×" das coordenadas
   multiplicativas era **99,8% artefato de discretização**. É a origem do §27.
   Todo `B_excesso` deste lab exige o controle negativo preservando `spoke`, que é
   o que separa sinal de massa estatística — e a decomposição herdada mostra que a
   **massa responde por 95–97%**.

6. ⛔ **Não citar `Amp(γ)·γ ≈ const` como evidência da RH.** O resíduo é
   normalizado por `√x`, o que **já assume** `Re(ρ) = 1/2`, e os zeros usados são
   os de Odlyzko, **já calculados sobre a linha crítica**. A fórmula explícita dá
   amplitude `1/|ρ| ≈ 1/γ` mecanicamente. É verificação de consistência numérica,
   não evidência — chamá-la de corroboração viola §16.

7. ⛔ **Nunca reportar `B_excesso` (nem `B_excesso/q`) sem declarar o corte `y` do
   crivo.** Medido em 02/ago: `B` varia **10,9×** e `bits/primo` varia **26×** ao
   longo de `y`. **Custo real:** o `C61` promoveu a "R3 parcial restrito
   fortalecido" um sinal cuja estabilidade de 3% vinha de `y` ter variado só 1,2×.
   Reprodução em dois `α` e duas escalas de `N` não protege contra isso — foram
   reproduções ao longo de eixos que o próprio `C61` já sabia serem de massa. É a
   mesma anatomia do §32: o parâmetro que governa a quantidade nunca foi variado.

8. ⛔ **Não confundir os dois `C_k` do projeto.** O `C_k` de concentração de
   caracteres de Dirichlet (F-01, `C-001`–`C-003`, objeto do `CTB`) **não é** o
   `C_k` de ruído de Kummer do multinomial k-central (objeto do `GRC`). A entrada
   do `GRC` em `LABS-INSCRITOS.md` já cita `R-04`, que é do primeiro. Ao escrever
   `C_k`, dizer sempre qual.

9. ⛔ **Não interpretar a perda bruta de um modelo `mask8` mais complexo sem
   subtrair um nulo com a mesma esparsidade.** **Custo real:** no E7 a perda
   aparente cresceu de `0,00043` a `0,00384` bit/candidato ao aumentar os bins;
   os 20 shuffles reproduziram toda a curva e deixaram residual máximo de apenas
   `3,6320e-5`. Sem o controle, a penalidade de estados raros pareceria estrutura
   aritmética.

10. ⛔ **Não chamar o produto de Mertens até `sqrt(x)` de “exatamente o PNT”.**
    **Custo real:** o B005 mediu em `10^9` que o produto já converge para
    `2e^-gamma=1,122919` vezes `x/ln x`, enquanto a contagem prima converge para
    coeficiente 1. Mertens explica a escala; a normalização é o passo global
    `psi(x)~x`. Somar Mertens, Euler e `I(y)` como evidências distintas também
    contaria três vezes o mesmo produto.

---

## Linhas abandonadas

| linha | motivo | pode reabrir? |
|---|---|---|
| `C5`, `C12`–`C13` — ponte zeta–odômetro | sinal instável; nenhum zero passou o percentil 95% contra controles pareados; os primos dominam o sinal ~890× | **não** sem instrumento novo |
| Fronteira universal horizonte 5 vs 10 | 95–97% da vantagem é reproduzida pelo controle negativo → massa estatística, não mecanismo | não |
| Previsão determinística do próximo primo | limite entrópico `H ≈ 3,8 bits/volta`; MAE 6,65 contra naive 10,05 | não |
| Correção de Buchstab como sinal primo-específico | perde de Kim/Mertens em cortes pequenos; ganhos positivos reproduzidos por 20 nulos pareados | não, sem instrumento novo |
| `mask8` fino como separador primo/P2 em `[700M,1B), y=11691` | todos os deltas residuais dentro do nulo; máximo `3,6320e-5` bit/candidato | não na mesma faixa/corte |
| Estatística GUE dos gaps | `R-07`: `Σ²(L)` linear, não log → Poisson × `S₂` | não |

---

## Próximos experimentos (ranqueados)

Régua de refutação `D1/D2/D3` (`_governanca/protocolo.md`) — **não** os níveis
`R0–R4` do `AGENTS.md` §2.

1. **`E1` — ✅ CONCLUÍDA em `N-001`: precedência parcial forte; exata não localizada.**
   É a pendência `C66` da origem, listada e nunca executada. Buscar fonte
   **primária** para: Lemke Oliver–Soundararajan (PNAS 113 (2016) E4446, viés de
   classes consecutivas); modelo de Kubilius; Montgomery–Soundararajan (variância
   em intervalos curtos); literatura de "crivo como compressão"/entropia dos
   primos. **Pergunta exata:** existe enunciado publicado que quantifique a
   *informação* que uma assinatura parcial de crivo carrega sobre a *classe local
   de gap*? **Morte:** se existir, H2 e H3 encerram e o lab vira nota expositiva.
   **Postura padrão: presumir redescoberta** (Artigo 5). Ausência de fonte é
   ausência, **não** originalidade (§17).

2. **`E2` — controle *full-data* (H3). `D2`.** Pendência `C64`. O consolidado
   registra `full-data ausente = verdadeiro` como check que **não** passou, e o
   red team da origem nomeia o risco: *"um controle full-data pode reduzir a
   magnitude de `B_excesso`"*. Refazer as 6 células sem amostragem.

3. **`E3` — forma fechada de `B_excesso` (H2). `D3` — é o prêmio.** Derivar
   `B_excesso` de `S₂(d)` + estrutura da roda **sem parâmetro ajustado** e
   comparar com as 6 células medidas. **Sucesso:** razão previsto/medido ∈
   [0,9; 1,1] em todas. **Morte:** erro > 2×, ou necessidade de parâmetro livre
   para casar. Liga-se a `OP-028` do `ROADMAP` (`Σ²(L)` = Poisson × `S₂` sem
   parâmetro livre) — mesma tese por outra porta.

4. **`E4` — controle negativo preservando marginais locais mais finas (H3).
   `D2`.** Pendência `C65`. É o falsificador que o red team da origem apontou como
   explicação alternativa: *"`mask8` pode estar capturando uma estatística local de
   densidade dos gaps ainda não expressa em forma fechada"*.

5. **`E5` — replicar `α = 0,675` em `N` = 200M. `D1`.** Pendência `C62`. Só
   simetriza a grade `{200M, 300M} × {0,675; 0,70}`. Confirmação, não refutação —
   por isso é o último.

**Ordem defendida:** `E1` antes de tudo, porque é a única que pode encerrar o lab
com uma tarde de trabalho bibliográfico, e porque gastar ciclos de `E2`/`E3` num
objeto já publicado é o desperdício mais caro disponível aqui.

### Revisão de 2026-08-02 (após a varredura de `y`)

A varredura mudou a ordem. `E3` como estava escrito — "derivar `B_excesso` de
`S₂` sem parâmetro livre" — **pressupõe que `B_excesso` seja uma quantidade bem
definida**, e ela não é sem declarar `y`. Nova ordem:

1. **`E1` — ✅ CONCLUÍDA em `N-001`.** Resultado: precedente parcial forte;
   a formulação ampla é conhecida e H2 foi restringida ao residual quantitativo.

2. **`E6` — ⚠️ INCONCLUSIVA/ARQUIVADA em `N-003`.** As duas tentativas
   pré-registradas atingiram os tetos de memória/tempo antes de regenerar o
   ponto histórico. Não reabrir no pipeline Python; somente com avaliador
   compilado ou vetorizado validado contra `C50`.

3. **`E7` — ✅ FECHADA em `N-004`: apoio exploratório ao baseline.** A
   comparação corrigida encontrou residual máximo de `3,6320e-5`
   bit/candidato, dentro dos nulos em cinco resoluções e dois horizontes. Não
   repetir na mesma faixa/corte.

4. **`B005` — ✅ FECHADA em `N-005`: ponte `1/ln x`.** Mertens entrega a
   escala com constante `2e^-gamma`; PNT/Buchstab na borda entrega 1. A
   formulação “Mertens é exatamente PNT” foi marcada para revisão, sem alterar
   o `brain/`.

5. **`E8` — taxa de paridade local em coorte comum. `D3`, novo.** Fixar a
   população por `y_max`, truncar a mesma mask em vários `y` e repetir em duas
   escalas e `u={2,3,4,6}`. Pré-registrar banda de equivalência para o residual
   real menos nulo e comparar `Phi/M` com `omega(u)/e^-gamma`.
   **Morte:** residual dentro da banda em todos os cortes/escalas. **Anomalia:**
   curva estável, fora dos nulos, prevista antes por termo teórico explícito.

6. **`E2` — controle *full-data* (H3).** Pendência `C64`. Desce de posição: sem
   `E6`, não se sabe em que ponto da curva o controle está sendo aplicado.

7. **`E3′` — forma fechada de `B_excesso(y)` (H2), reformulada.** Não mais "prever
   uma constante", e sim **prever a curva** `B(y)` a partir de `S₂` e da roda,
   sem parâmetro livre. É alvo mais difícil e muito mais informativo: uma
   constante pode ser acertada por acaso, uma curva de 6 pontos não.

8. **`E4`, `E5`** — inalterados, ao fim.

---

## Estado atual (2026-08-03)

Confirmações concluídas: 0 · Ciclos sem ganho consecutivos: 0 (gatilho do
Artigo 7.4 = 5) · Orçamento: sem teto (`LABS-INSCRITOS.md`, 30/jul).
