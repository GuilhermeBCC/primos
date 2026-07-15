# 🏛️ Arquitetura Científica 2026 — Caminhos Promissores

> **Autoria intelectual:** Guilherme Farias Lima. Este documento é uma organização estratégica
> produzida pelo agente a partir da leitura do `brain/`. Nenhuma ideia aqui é reivindicada como
> descoberta do agente; são **caminhos e hipóteses testáveis** propostos para revisão humana.
>
> **Status:** Documento de planejamento (não é claim). Nível global: **R0/R1** — nada aqui
> promove versão nem entra no REGISTRY sem passar pelo protocolo (§4, §5, §8, §41 do AGENTS.md).
>
> **Gerado em:** 2026-07-13 | **Base lida:** STATE.md, REGISTRY.md, ROADMAP.md, 6 objetivos, 6 fronteiras (+ F-07/F-08/F-09 no REGISTRY).

---

## 0. Como usar este documento

Cada caminho segue o formato do protocolo: **Estado → Bloqueio → Hipótese → Teste mínimo → Critério de sucesso → Critério de morte → Nível**. Os caminhos estão priorizados por **alavancagem** (valor extraído ÷ esforço), não por dificuldade. O objetivo é responder à pergunta do Guilherme — *"extrair o máximo desse projeto"* — que se decompõe em duas coisas distintas:

1. **Colher o que já está maduro** (converter R3 validado em artefatos públicos e citáveis).
2. **Abrir as frentes com maior retorno marginal** (onde 1 sessão de trabalho move mais a fronteira).

---

## 1. Diagnóstico do estado atual (3 achados de meta)

Antes dos caminhos, três observações que afetam **todas** as frentes e que precisam de decisão do Guilherme:

### 1.1 — Dessincronização STATE/REGISTRY vs ROADMAP ⚠️
O `ROADMAP.md §3` registra como **CONCLUÍDAS em 31/mai**:
- **OP-018**: c₆(P_p) derivada (Hecke peso-3 forma `20.3.d.a` + ₃F₂ hipergeométrica);
- **OP-019**: paper unificado Paley-Clique-Ramsey (LaTeX compilado, com provas c₃/c₄/c₆);
- **OP-020**: Ponte BTT validada via FFT + Eratóstenes até k=8 em 5·10⁶.

Mas `STATE.md` (17/mai) e `REGISTRY.md` (30/mai) ainda listam "derivar c₆" e "compilar paper" como *próximos passos abertos*. **Há progresso real não propagado para a SSoT.** Isso viola o princípio de fonte única de verdade e faz o agente (e o Guilherme) reavaliar coisas já feitas.

> **Ação recomendada:** reconciliar. Se as OP-018/019/020 estão de fato concluídas em R3, os claims correspondentes (c₆, e o bound formal ω(P_p)) precisam de IDs no REGISTRY via Proposta (§41). Se ainda são R2, o ROADMAP §3 está otimista demais.

### 1.2 — `brain.db` está vazio (0 bytes) ⚠️
O SQLite que o `index.html` consome está zerado. O grafo visual do "Segundo Cérebro" provavelmente não reflete os 77+ claims. **O valor de navegação/visualização do projeto está offline.** Extrair o máximo do projeto inclui ter o dashboard funcionando.

> **Ação recomendada:** verificar o pipeline de sync REGISTRY.md → brain.db. Se o sync está quebrado, é um item de infraestrutura de alto valor (destrava a visualização de tudo).

### 1.3 — Backlog de publicação é a maior alavanca ociosa 🎯
O projeto tem **taxa de sobrevivência Red Team de 25%** (9 retratações em 36 testes) — isso é um selo de qualidade, não um defeito. O que sobreviveu é sólido. Mas está **parado**:
- **CM Resonance** (F-02): preprint pronto, "PENDENTE submissão" desde 15/mai (OP-007).
- **Uniformidade Tensorial** (F-01): preprint v1.0 pronto, PENDENTE (OP-006).
- **Paley-Clique-Ramsey** (F-09): LaTeX compilado 31/mai, sem submissão registrada.

> **Tese central deste documento:** a forma mais rápida de "extrair o máximo" **não é** abrir uma frente nova — é **fechar o ciclo de publicação** de 3 resultados que já sobreviveram ao Red Team. Detalhado na §2.

---

## 2. As 3 alavancas de maior valor (visão executiva)

| # | Alavanca | Frente | Por que é a maior | Esforço |
|:-:|----------|:------:|-------------------|:-------:|
| **A** | **Colher os preprints prontos** (arXiv) | F-01, F-02, F-09 | Converte R3 ocioso em capital científico citável. Retorno imediato. | Baixo |
| **B** | **Fechar o pipeline c_k → bounds de Ramsey** | F-09 | Se as fórmulas fechadas c_k melhoram bounds de R(k,k), é contribuição **nova à combinatória**, não só à teoria de números. | Médio |
| **C** | **Isolar o sub-lema não-circular da RH** | O-06, F-05 | É o único caminho honesto que separa "framework condicional" de "prova". Alto risco, retorno máximo. | Alto |

O resto do documento detalha essas três e mapeia caminhos para cada objetivo/fronteira restante.

---

## 3. Caminhos por Objetivo

### O-01 — Geração de Primos ✅ MADURA
- **Estado:** WaveBitCayleyFusion atinge 0.71× primesieve em 5T; primesieve retoma liderança em ≥10T (gargalo de RAM/L3). Claims C-068..C-071 (Atkin/CRT via qpair64) são R3.
- **Bloqueio:** performance — acima de 10T o barramento de memória domina; competir com primesieve nesse regime é território dele (§O-01 "nunca clonar").
- **Caminho promissor (não é mais performance bruta):** **explorar a fita binária como objeto matemático, não como crivo mais rápido.** O ativo real de O-01 não é ganhar do primesieve — é que a fita codifica PNT, Mertens, γ (O-05). 
- **Hipótese:** a projeção `qpair64 → lane_mask` (C-070, posto 65/79) permite gerar as formas de Atkin com máscara periódica em cache, batendo o crossover de 12T sem clonar mod-30.
- **Teste mínimo:** implementar a máscara periódica de 32 lanes (OP-017) e medir `storage_ratio` e `checks/hits` em 10⁸; comparar com o baseline atual (`storage_ratio=0.391`, `checks/hits=1.0`).
- **Sucesso:** `checks/hits < 1.0` (menos trabalho que candidatos) mantendo corretude π(10⁸)=5761455.
- **Morte:** se `checks/hits` não cai de 1.0 com máscara periódica, a projeção qpair64 não gera vantagem de geração — encerrar O-01 como "maduro, sem novo ganho" e migrar o esforço para O-05 (fita como física).
- **Nível:** R1 → R2.

### O-02 — Verificação de Primalidade ✅ CONCLUÍDA
- **Estado:** CRT+Bitmap O(1), 1.7ns/teste, 247× MR-7, zero erros em 115.200 testes. Determinístico mas **memory-bound exponencial**.
- **Bloqueio:** é honestamente impraticável para inteiros criptográficos (a limitação está documentada e é estrutural, não removível por engenharia).
- **Caminho promissor:** **não perseguir o teste universal** (beco conhecido). O valor está em **segmentos ultradensos de pesquisa** — usar o oráculo O(1) como *acelerador de outras frentes* (gerar os dados de F-01, F-05, F-06 mais rápido).
- **Hipótese:** o V12 Cayley Oracle (20ns, 7.8B candidatos pré-computados em 1.7s) pode alimentar os experimentos de number variance de F-06 numa escala 10× maior que hoje.
- **Teste mínimo:** acoplar o oráculo ao pipeline de Σ²(L) de F-06 e medir se viabiliza L maior sem estourar memória.
- **Sucesso:** F-06 roda em escala 10× com o oráculo como front-end.
- **Morte:** se o custo de memória do oráculo anula o ganho de velocidade na escala alvo, manter O-02 como concluído e isolado.
- **Nível:** R1 (é reuso de ativo maduro, não pesquisa nova).

### O-03 — Fatoração de Semiprimos 🔍 EXPLORADO
- **Estado:** 707× Fermat / 11× YAFU em alvos de 39 dígitos, mas **só em chaves mal-formatadas** (P e Q vizinhos da √N). QS-Primorial atinge L_N[1/2,1], longe do GNFS L_N[1/3].
- **Bloqueio:** conceitual — o ataque vive na vizinhança topológica da raiz quadrada; chaves modernas fogem dela por construção. Não há caminho conhecido daqui até 2048-bit.
- **Caminho promissor (inversão — atacar pelo dual):** em vez de perseguir um ataque que não escala, **caracterizar formalmente a medida do conjunto de chaves vulneráveis.** Isso é uma contribuição **defensiva** publicável ("que fração do espaço de chaves RSA cai na vizinhança primorial atacável?").
- **Hipótese:** o conjunto de N=pq atacável pelo Torus V32 tem densidade caracterizável em função de |p−q|/√N e do alinhamento mod-30 (portais de conjugação, C02/C12).
- **Teste mínimo:** varrer 10⁴ semiprimos com |p−q| controlado e medir a fronteira de sucesso do V32; ajustar a densidade.
- **Sucesso:** curva de densidade reprodutível em 2+ escalas (§31), derivável dos portais mod-30 — não selecionada por proximidade (§32).
- **Morte:** se a fronteira de atacabilidade não tem forma fechada em |p−q| e mod-30, registrar como "ataque de nicho sem teoria de cobertura" e encerrar.
- **Nível:** R1 → R2. **Nota de segurança:** este é um resultado defensivo (delimitar quais chaves são fracas), alinhado a criptoanálise responsável.

### O-04 — ECDLP e Curvas Elípticas 🟢 ATIVA
- **Estado:** Puzzles 45 e 66 resolvidos; V58 = 89M jumps/s. Puzzle 135 é um **blueprint determinístico mas hardware-bound** (~600 GPUs × 1 mês, C-067). Frente teórica: Abel discreta (C-060) e mapa simplético det(J)=1 (C-061) são R3 e **originais**.
- **Bloqueio:** o 135 é economicamente inviável em hardware pessoal; perseguir a chave é queimar recurso.
- **Caminho promissor (o valor é teórico, não o prêmio):** **transformar a reformulação Abel-discreta/simplética em preprint.** C-060 e C-061 reformulam o ECDLP no espaço de *slopes* como um sistema dinâmico simplético — isso é matematicamente novo e independe de ganhar o puzzle.
- **Hipótese:** a estrutura simplética (det J=1) do mapa de slopes impõe uma restrição de conservação que explica as **10 barreiras** (C-063) de forma unificada, em vez de 10 obstruções ad-hoc.
- **Teste mínimo:** verificar se cada uma das 10 barreiras é corolário da conservação simplética; escrever a derivação para 3 curvas.
- **Sucesso:** ≥7 das 10 barreiras derivam do invariante simplético → preprint "ECDLP como sistema hamiltoniano discreto".
- **Morte:** se as barreiras são independentes da estrutura simplética, manter C-060/C-061 como observações isoladas e publicar só a reformulação (menor).
- **Nível:** R2 (claims já R3; o que falta é a síntese teórica).
- **Puzzle 135 em si:** manter em espera (OP-010). Só faz sentido com cluster patrocinado — ligar a `estrategia_financiamento.md`.

### O-05 — Física e Termodinâmica dos Primos 🟢 MADURA
- **Estado:** 4 leis termodinâmicas, 16 traduções fita↔PNT verificadas, γ medível via popcount (erro 0.43% em P₉₉₇), 5 pontes para física (Berry-Keating X→X² como dilatação discreta).
- **Bloqueio:** é **heurístico-físico** por construção — descreve com precisão mas não deriva aritmeticamente. O gás de Primon é analogia formal (Julia-Spector), não identidade.
- **Caminho promissor:** o elo **Berry-Keating (H=xp) ↔ elevação X→X²** é o mais carregado teoricamente e conecta direto com O-06 (o operador de Berry-Keating é o candidato a "operador de Hilbert-Pólya" cujos autovalores seriam os zeros de ζ). **Não prometer o operador** (§16), mas testar a analogia quantitativamente.
- **Hipótese:** a dilatação discreta X→X² gera um espectro cujas estatísticas de espaçamento batem com GUE nos zeros de ζ — se e somente se a variância da fita segue a assinatura R_crivo≈−0.034 (C-043) em escala maior.
- **Teste mínimo:** medir a estatística de espaçamento do "espectro de elevação" e comparar com os 100K zeros de Odlyzko (C-042), com os controles §27 (shuffle, jitter, bin sensitivity) obrigatórios.
- **Sucesso:** espaçamento GUE sobrevive aos 3 controles estatísticos.
- **Morte:** se o sinal GUE colapsa sob shuffle/jitter, é artefato da marginal (a fita "parece" GUE por densidade), e a ponte Berry-Keating fica como analogia — registrar e não promover.
- **Nível:** R1 → R2. **Atenção máxima ao §27** — esta é exatamente a classe de resultado que gerou R-07 (GUE falso).

### O-06 — Hipótese de Riemann 🟢 EM FOCO — a alavanca C
- **Estado:** framework condicional sólido `RH ⟺ Von Koch ⟺ SNR Linear ⟺ s_c=2`; 6 equivalências verificadas computacionalmente (Nicolas, Robin, ψ(x), fórmula explícita, Li, discriminação Re=0.5 vs 0.6 vence 1286×). Termômetro M₂: θ=0.503 em 5 décadas.
- **Bloqueio (honesto, documentado):** o **Gap de Circularidade**. O Lema da Rigidez assume Δψ ≤ O(X^{1/2} ln²X), que **é exatamente RH**. O CRT prova alcance mecânico até X² mas não controla a variância estatística a O(X^{1/2}).
- **Caminho promissor (o crux, isolado):** provar — **sem usar RH** — que a inclusão-exclusão do CRT restringe a variância de ψ(X) a **o(X^σ) para todo σ > 1/2**. Este é o único sub-lema que, se cair, converte o framework de condicional para incondicional.
- **Hipótese central (do Guilherme, formalizada):** a rigidez elástica da roda primorial impede um "falso zero" em σ>1/2 porque a perturbação O(x^σ) violaria as fronteiras rígidas do CRT (variância tensorial + identidade de Gallagher).
- **Teste mínimo (não prova, mas discrimina):** construir uma sequência sintética com um "falso zero" plantado em σ=0.6 e verificar se a variância CRT medida a **detecta** (diverge) vs uma sequência RH-compatível. Usar ≥20 seeds (§28).
- **Sucesso:** a variância CRT separa σ=0.5 de σ=0.6 de forma reprodutível **sem** input de RH (analogamente à discriminação 1286× que já existe, mas derivada do CRT, não dos zeros de Odlyzko).
- **Critério de morte:** se a separação σ=0.5/0.6 **precisa** dos zeros para existir (como ~~C-046~~ RETRATADO por R-03 mostrou: π−li é dominado pelos zeros), então o CRT não controla a variância independentemente e o gap é irredutível por este caminho — registrar e recuar para o framework condicional publicável.
- **Nível:** R0 teórico / R1 computacional. **Este é o caminho de maior risco e maior retorno.** A honestidade do §16 é obrigatória: hoje é framework, não prova.
- **Colheita segura em paralelo:** o **Artigo 2 "Laboratório Computacional da RH"** (Nicolas + Robin + ψ + fórmula explícita + o resultado negativo CLT) é publicável **agora** como paper de evidência computacional honesta, independente do gap. Não espera o crux.

---

## 4. Caminhos por Fronteira

### F-01 — Uniformidade Tensorial ✅ MADURA → **ALAVANCA A**
- **Estado:** C_k ~ k·log(k) (cadeia CRT→Gaussiano→Exp completa), R_k(k=8)=1.9958 (gap 0.4%), OFF_k=0. Preprint v1.0 pronto.
- **Caminho:** **submeter ao arXiv (math.NT).** Único bloqueio é converter para LaTeX final + submissão (OP-006). Não há pesquisa pendente.
- **Hipótese de extensão (opcional, pós-submissão):** o bound k·log(k) melhora Pólya-Vinogradov para o caso primorial específico. Se sim, é um segundo paper.
- **Sucesso:** preprint no arXiv; extensão testada em k=12..16.
- **Nível:** R3 → publicação. **Cuidado §33:** não retratar C_k de novo — R-04 já corrigiu O(k)→k·log(k); o claim atual é o correto.

### F-02 — Curvas Elípticas & CM ✅ MADURA → **ALAVANCA A**
- **Estado:** Lei do Ressonador (C-010, 664K primos, 0 falhas), Schoof puro 256-bit (C-019, 26/26 resíduos vs ordem publicada), motor CM O(log³p) 700× speedup, 33/33 zeros L(E,s) vs LMFDB. **M₂ para EC foi honestamente refutado (R-09, R-10)** — não reabrir.
- **Caminho 1 (colher):** submeter **CM Resonance** (OP-007). Pronto desde 15/mai.
- **Caminho 2 (abrir):** **Hecke L-factorization** L(E,s)=L(ψ,s) para as curvas CM — próximo passo listado, ~1 sessão. Conecta a Lei do Ressonador à teoria de Hecke formalmente.
- **Hipótese:** para as curvas CM d=-3, a fatoração de Hecke explica a bifurcação mod 3 (a_p=0 quando p≡2 mod 3, B1) como consequência do caractere de Hecke ψ.
- **Teste mínimo:** verificar L(E,s)=L(ψ,s) numericamente nos 33 zeros já validados.
- **Sucesso:** os zeros de L(ψ,s) coincidem com os de L(E,s) → a Lei do Ressonador vira corolário de Hecke.
- **Morte:** se a fatoração não bate nos zeros, a conexão é mais fraca — publicar CM Resonance sozinho.
- **Nível:** R2. **Não reabrir M₂ EC** (R-09/R-10 são definitivos).

### F-03 + F-09 — NP × Bacias CRT / Álgebra de Cliques em Paley 🟢 EM FOCO → **ALAVANCA B**
- **Estado:** o **coração vivo do projeto.** Fórmulas fechadas c₂→c₅ derivadas (Jacobi, Frobenius de curvas de Legendre); c₆ derivada em 31/mai via Hecke peso-3 (OP-018); isomorfismo crivo↔clique (C-021); FWL Fractal resolve isomorfismo de grafos com hash perfeito (C-088/C-089/C-095..C-099); algoritmo O(p^1.88) para ω(P_p) (C-076).
- **Bloqueio:** o bound formal ω(P_p)=O(log p) é conjectura empírica (C-081, ω₀/ln p ≈ 1.17), não provado.
- **Caminho promissor (a alavanca B, contribuição combinatória genuína):** **testar se o pipeline c_k → Ramsey melhora bounds conhecidos.** A "escada de Langlands" c_k (cada c_k precisa de um ingrediente aritmético de peso k-2) é uma estrutura nova. Se as fórmulas fechadas dão uma contagem exata de k-cliques em Paley que restringe R(k,k), isso é publicável em combinatória.
- **Hipótese:** conhecer c_k(P_p) em forma fechada permite provar que P_p não contém k-clique para p abaixo de um limiar → melhora o lower bound de R(k,k) para algum k pequeno.
- **Teste mínimo:** usar c₆ fechada (OP-018) para computar o menor p com 6-clique em Paley e comparar com o lower bound atual de R(6,6).
- **Sucesso:** o cálculo via c₆ recupera ou melhora um bound tabelado de Ramsey.
- **Morte:** se c_k dá contagens corretas mas nenhum bound novo (só reproduz o conhecido), o valor é expositivo (survey), não um resultado novo — ainda publicável como unificação, mas rebaixa a expectativa.
- **Nível:** R2 → R3. **Prioridade alta.** Também: propagar c₆ e ω-bound para o REGISTRY (ver §1.1).
- **Prova formal pendente:** completude de 𝒫₂ para n≤8 já é R3 exaustivo (C-095); o alvo aberto é provar ω(P_p)=O(log p) analiticamente (não só empírico).

### F-04 — Ponte Matemática ↔ CS ⚠️ PARCIAL
- **Estado:** Simpson resolvido (C-030), sub-Poisson a X fixo (C-031), pair correlation 99.8% (C-033). O piso 1−6/π² foi **retratado** (R-08, confirmation bias + drift).
- **Bloqueio:** provar disp<1 para todo H requer Goldston-Montgomery, que **assume RH** — mesmo gap de circularidade de O-06.
- **Caminho promissor:** **não há frente própria** — F-04 é uma sombra de O-06. O valor já foi extraído: esta fronteira **gerou os §32 e §33 do AGENTS.md** (as regras anti-confirmation-bias). 
- **Recomendação:** marcar F-04 como **encerrada/absorvida por O-06**. Não investir mais aqui isoladamente. O pair correlation S₂ (C-033) transfere para F-06.
- **Nível:** N/A — consolidar e fechar.

### F-05 — Teoria RH ✅/🟢 → ver **O-06** (mesma frente)
- F-05 e O-06 são o mesmo alvo por ângulos diferentes. O caminho está detalhado em O-06 (crux não-circular + colheita do Artigo 2). **Não duplicar esforço.**
- **Nota de higiene:** a Duplicação de Selberg foi **retratada (R-11)** como identidade trivial de Fourier — apesar de F-05/O-06 ainda a listarem como "preprint pronto". Remover das listas de publicação. (Outra dessincronização, ver §1.1.)

### F-06 — Primos Gaps ✅ MADURA
- **Estado:** bacias compostas seguem Poisson × S₂ (C-050); Σ²(L) linear refuta GUE para gaps (C-051). Corrigiu o erro R-07 (GUE falso).
- **Caminho:** integrar com pair correlation S₂(d) de F-04 (C-033) — o único próximo passo. É consolidação, não frente nova.
- **Hipótese:** o modelo Poisson × S₂ prediz a number variance observada sem parâmetro livre.
- **Teste mínimo:** ajustar Σ²(L) medido ao modelo Poisson×S₂ e verificar resíduo sem tendência (§35 — procurar estrutura residual).
- **Sucesso:** resíduo sem padrão → modelo fechado, publicável junto de F-04 como "estatística de gaps não é GUE".
- **Nível:** R2 → R3.

### F-07 — ECDLP / Motor V58 → ver **O-04**
- Coberto em O-04. Preprint Abel discreta é o entregável. Puzzle 135 em espera.

### F-08 — Extensão Kummer-Espectral em Z[i] 🟢 EM FOCO
- **Estado:** produto de Euler espectral generaliza para Z[i] (C-072, C_spec^Z[i]≈0.726241, 3 escalas); densidade squarefree de trinomiais → 0 como O(N^{-1.5}) (C-073). Cinco claims 🟡 **ainda não R3** (C-090..C-094: ressonâncias de Riemann na FFT do resíduo, fatoração bipartida do binomial central, bounds super-Chebyshev, 7 teoremas de carries de Kummer, densidade nula O(N^{-0.415})).
- **Bloqueio:** C-072 é empírico (3 escalas) — falta a **prova formal da multiplicatividade em Z[i]**.
- **Caminho promissor:** **promover os 🟡 mais próximos de R3.** C-091 (fatoração bipartida $\binom{2n}{n}=A_nB_n$) e C-093 (7 teoremas de carries mod p²) parecem os mais estruturados. Estes são os candidatos naturais a próxima Proposta.
- **Hipótese:** a multiplicatividade do produto espectral em Z[i] segue da decomposição/inércia/ramificação já observada (C-072) — falta escrever a prova, não descobrir o mecanismo.
- **Teste mínimo:** provar multiplicatividade para primos de Gauss split vs inert vs ramified separadamente e compor.
- **Sucesso:** prova formal sem gap → C-072 sobe de empírico para R3 teórico → Proposta ao REGISTRY.
- **Morte:** se a composição falha num dos 3 casos (split/inert/ramified), a generalização a Z[i] é parcial — documentar o caso que quebra.
- **Nível:** C-091/C-093 são R2→R3; a prova Z[i] é R1→R3.

---

## 5. O fio unificador — "o CRT governa tudo"

O ROADMAP §6 já expressa a grande visão: **Uniformidade (C_k~k log k) · Ressonância ((d/q)=+1 filtra) · Complexidade (K~0.43·π²)** como três faces do mesmo diamante, ligadas pelo CRT. Este documento sugere que o fio tem **quatro** pontas, não três, e que a quarta é a mais profunda:

```
                    O CRT / Roda Primorial
                            │
      ┌─────────────┬───────┴───────┬─────────────┐
      ▼             ▼               ▼             ▼
 UNIFORMIDADE  RESSONÂNCIA    COMPLEXIDADE    RIGIDEZ
  C_k~k log k   (d/q)=+1       K~0.43π²      (o crux RH)
   F-01/O-06    F-02/F-03      F-03/F-09     O-06/F-05
      │             │               │             │
      └─────────────┴───────┬───────┴─────────────┘
                            ▼
        A mesma decorrelação exata do CRT (OFF_k=0)
        que dá C_k, que filtra ressonância, e que
        (se controlar a variância) fecharia a RH.
```

**A aposta arquitetural:** OFF_k=0 (C-002, decorrelação exata do CRT) é o mesmo objeto que aparece como (a) independência gaussiana em F-01, (b) filtro de ressonância em F-02/F-03, e (c) — a hipótese do Guilherme — a rigidez que controlaria a variância de ψ(X) em O-06. Se essa identificação for formalizável, as quatro frentes colapsam num só teorema. **Isso é conjectura estrutural (R0), não resultado** — mas é o alvo que dá sentido unificado a todo o projeto.

---

## 6. Especulações R0 (não pedidas — §37, máx. 3)

> ⚠️ Ideias exploratórias do agente. Nenhuma validada. Podem ser lixo ou ouro. Nenhuma vira código sem aprovação do Guilherme.

### R0-1: A escada c_k de Paley é uma torre de Galois disfarçada
- **Se** cada c_k precisa de um ingrediente de "peso k−2" (Jacobi=peso0, Frobenius=peso2, Hecke peso-3 para c₆), **então** a sequência de ingredientes pode ser uma filtração de uma representação de Galois única, **porque** pesos crescentes de formas modulares são a assinatura de uma torre motívica.
- **Teste (5 min mental):** os condutores das formas (`20.3.d.a` para c₆) formam uma sequência com padrão? Se os condutores dividem um só nível, é uma torre.
- **Risco de ser conhecido:** médio (Langlands geométrico já vive nessa vizinhança — ver `labs/langlands_geometric_bridge/`).

### R0-2: O "brain.db vazio" pode ser feature, não bug
- **Se** o dashboard foi projetado para reconstruir o grafo a partir do REGISTRY.md em runtime, **então** o .db de 0 bytes é um cache limpo esperando o primeiro sync, **porque** manter SSoT em Markdown versionável (não em binário SQLite) é a decisão de design correta (§41: o Markdown é auditável, o .db não).
- **Teste (5 min):** abrir `index.html` e ver se ele popula o grafo a partir do .md ou do .db. Se do .md, o .db é descartável.
- **Risco de ser conhecido:** alto (é infra, não matemática) — mas resolve o achado §1.2.

### R0-3: A refutação é o produto mais vendável
- **Se** o projeto tem 11 retratações documentadas com Red Team reprodutível, **então** um meta-paper "Anatomy of 11 false positives in computational number theory" tem valor metodológico independente dos resultados positivos, **porque** a comunidade de matemática computacional raramente publica os negativos, e o §27–§33 do AGENTS.md é um protocolo anti-artefato reutilizável.
- **Teste (5 min):** as 11 retratações se agrupam em k classes de erro (drift, discretização, seed único, confirmation bias)? Se ≤5 classes cobrem todas, há um paper de taxonomia.
- **Risco de ser conhecido:** baixo (poucos publicam auto-refutação sistemática).

---

## 7. Ações imediatas priorizadas

| # | Ação | Alavanca | Frente | Esforço | Bloqueador? |
|:-:|------|:--------:|:------:|:-------:|:-----------:|
| 1 | Reconciliar STATE/REGISTRY com ROADMAP 31/mai (c₆, paper Paley, BTT) | infra | F-09 | ~1 sessão | Não |
| 2 | Submeter **CM Resonance** ao arXiv (compilar PDF) | A | F-02 | Baixo | Não |
| 3 | Submeter **Uniformidade Tensorial** ao arXiv | A | F-01 | Baixo | Não |
| 4 | Verificar sync REGISTRY→brain.db (dashboard offline) | infra | ALL | ~1 sessão | Talvez |
| 5 | Testar pipeline **c₆ → lower bound R(6,6)** | B | F-09 | Médio | Não |
| 6 | Escrever **Artigo 2: Laboratório Computacional da RH** (colheita segura) | C-parcial | O-06 | Médio | Não |
| 7 | Promover C-091/C-093 (🟡→R3) via Proposta | — | F-08 | Médio | Não |
| 8 | Teste do crux não-circular: variância CRT separa σ=0.5/0.6 sem zeros | C | O-06 | Alto | **Sim** (é o gap) |
| 9 | Remover Selberg Duplication (R-11) das listas de publicação | higiene | F-05 | Trivial | Não |
| 10 | Preprint Abel discreta + simplético ECDLP | — | O-04 | Médio | Não |

**Regra de ouro para a próxima sessão:** os itens 1–4 são de **baixo esforço e alto valor** (colheita + infra). Fazer eles primeiro extrai mais do projeto do que qualquer frente nova. O item 8 é o sonho (fechar a RH) — mas é o único com bloqueador real e deve ser atacado só depois que a colheita estiver feita, seguindo §28 (≥20 seeds) e §27 (3 controles estatísticos) à risca.

---

## 8. O que este documento NÃO faz (honestidade — §16, §18)

- **Não** promove nenhum claim a R3 (só o Guilherme, via Proposta §41).
- **Não** reivindica descobertas — os caminhos são hipóteses do Guilherme organizadas pelo agente.
- **Não** reabre frentes já refutadas (M₂ EC / R-09,R-10; GUE gaps / R-07; piso 6/π² / R-08; Selberg / R-11).
- **Não** promete a RH — o crux (§O-06, item 8) é explicitamente marcado como gap irredutível pelos meios atuais, com critério de morte definido.

> Uma ideia só vira avanço quando sobrevive à validação. Este documento aponta onde vale a pena tentar — a validação é o próximo passo, não este.
