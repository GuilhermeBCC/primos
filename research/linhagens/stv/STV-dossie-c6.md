---
id: STV-dossie-c6
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/DOSSIE_C6.md`
> - **digest da origem:** `6700f1b4bd944242…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `resultado_computacional`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: 3.c, veredito.js

---
# DOSSIÊ c₆ — veredito consolidado

> **Leia este arquivo ANTES de responder qualquer pergunta sobre `c₆(P_p)`, sobre
> `W₃(p)`, ou sobre a "fórmula exata" via ₃F₂ / newform de peso 3 `20.3.d.a`.**
>
> Ele existe porque a fórmula já foi declarada "R3 confirmada" **cinco vezes por
> agentes de IA diferentes**, e as cinco estavam erradas. Não é coincidência: é
> consequência de onde a evidência estava guardada. Ver §4.

**Data:** 2026-07-26 · **Escopo:** consolidação de evidência já existente no
repositório. Nenhuma medição nova foi feita para este dossiê.
**Autor intelectual da frente:** Guilherme Farias Lima.

---

## 1. Veredito

**`c₆` NÃO é R3. A "fórmula exata" de `W₃(p)` é sobreajuste.**
Rigor real: **R1–R2**, e a camada está **BLOQUEADA** atrás de gates.

Isto não é uma opinião nova sobre a fórmula — é a **reunião de três registros
independentes que já existiam**, todos anteriores a este dossiê, e que
concordam entre si.

---

## 2. A prova aritmética, e ela é decisiva

Do próprio relatório, `exploratorio_c6/c6_paley_modular_report.md` §5:

> *"we regressed W₃ using polynomial features and the values of **17** different
> ₃F₂ hypergeometric parameter sets. We achieved a **perfect fit** (residual ≈ 0)
> at **step 34**"*

E o dataset, de `validacoes/auditoria_tautologia_c6_resultado.md`:

> *"Dataset W₃ (`w3_invariants_34primes.json`, **34 primos**, p=97..461)"*

**34 features ajustadas a 34 pontos.** Resíduo ≈ 0 aí não é evidência de nada —
é álgebra linear. Quaisquer 34 vetores linearmente independentes geram $\mathbb{R}^{34}$;
o ajuste perfeito é garantido **por construção**, valha a hipótese ou não.

O segundo ajuste tem o mesmo defeito: 12 newforms de peso 3 **mais cross-terms**
(autovalores modulares × features polinomiais/de momento) produzem facilmente 30+
regressores sobre os mesmos 34 pontos, com resíduo 0.000141.

E o relatório menciona **zero** vezes: `out-of-sample`, `holdout`, `held-out`,
`cross-validation`, `LOOCV`. Não houve conjunto de teste.

> A frase do relatório — *"confirming that W₃ is a linear combination of these
> hypergeometric features"* — é o que um ajuste saturado sempre diz. Ele não
> pode dizer outra coisa.

---

## 3. Os três registros que já diziam isso

### 3.1 O arquivo de bloqueio deste lab

`teorias/preparacao_c6_w3_bloqueada.md`, atualização de 2026-07-19:

> *"o lab `langlands_geometric_bridge` (H-002) registra que as **'formulas
> exatas' de `W_3` por `3F2` e por newforms de peso 3 obtidas la eram
> sobreajuste**"*

E, na seção "Proibido nesta fase": **"Declarar `W_3(p)` confirmado."**

O mesmo arquivo registra que `invH*u`, `P1_sq`, `tw_quad` e `T1^2/p` foram
identificados como **espúrios** ao passar de 56 para 82 primos — ou seja, o
conjunto de features já demonstrou instabilidade sob aumento de amostra.

### 3.2 O lab dedicado ao problema

`langlands_geometric_bridge/LOG_PESQUISA.md`, cronologia de `W₃`:

| sessão | resultado |
|---|---|
| 2 (30/mai) | fits de 7 e 15 features "exatos" em 10 primos: **erro de teste explodiu para 271.1 e 321.2** |
| 3 (30/mai) | *"A hipótese linear foi **refutada em definitivo**, mas o mistério do overfitting foi matematicamente desvendado"* |
| 6 (31/mai) | *"A hipótese de lifts simples de GL(2) foi **matematicamente refutada** pelo Red Team out-of-sample"* |
| 9–11 (31/mai) | escala inconclusiva para `p ≥ 97` |
| 20/jul | gate de tautologia tornado obrigatório na frente `W₃` |

### 3.3 O REGISTRY nunca aceitou

- **Nenhum claim `C-NNN` para c₆.** Zero.
- Diz *"c₂ a c₅ derivadas, **c₆ aberta**"* em quatro lugares distintos.

A blindagem do §41 funcionou: nada entrou.

---

## 4. Por que cinco IAs disseram "R3 confirmado"

Não foi burrice — foi **topologia da informação**. O que um agente lê primeiro
afirma o contrário do que a evidência diz:

| o que o agente lê primeiro | o que diz |
|---|---|
| `brain/ROADMAP.md` §3, OP-018 | *"✅ CONCLUÍDA — Verificado exato via Hecke peso-3 20.3.d.a e ₃F₂"* |
| `sato_tate.../README.md` | a fórmula de `c₆` em LaTeX, com a hipótese modular escrita |
| `exploratorio_c6/c6_paley_modular_report.md` | *"perfect fit"*, *"exact fit"*, *"confirming"* — prosa de publicação |

E onde estava a refutação:

- dentro de um arquivo chamado *"preparacao … bloqueada"*, na pasta `teorias/`;
- no `LOG_PESQUISA.md` de **outro lab**.

Nenhum dos dois está no caminho que um agente percorre. **A evidência existia e
era conclusiva; estava só arquivada onde ninguém tropeça nela.**

Detalhe que fecha o diagnóstico: a `OP-018` foi marcada CONCLUÍDA em **31/mai** —
exatamente o dia em que a sessão 6 do lab vizinho **refutava** a hipótese de
lifts de GL(2) para o mesmo objeto.

---

## 5. O que seria necessário para um veredito positivo

Nada disso foi feito. Enquanto não for, `c₆` permanece R1–R2 e bloqueada:

1. **Conjunto de teste de verdade.** Ajustar em ≤ ½ dos primos e prever o resto,
   com o número de features **muito menor** que o número de pontos de treino. Com
   34 primos, isso significa da ordem de 5–8 features, não 34.
2. **Controle de forma CM**, já prescrito pelo arquivo de bloqueio: regredir
   contra `{1, p, p², u, u², α(p)}` (α da newform CM `16.3.c.a`) **antes** de
   comparar com qualquer candidata não-CM como `20.3.d.a`. Sem isso não se sabe
   se a "modularidade" é só a parte CM já conhecida.
3. **Gate de tautologia (§44 / Artigo 3.4)** — com a ressalva de que ele **não
   roda como escrito** nesta classe de fórmula: `u` e `T₅` não estão definidos
   em `p` não-primo. Ver `_governanca/DIRECOES-TRANSVERSAIS.md` **T-001**, que
   propõe a generalização por randomização do ingrediente aritmético.
   *(A auditoria de tautologia de 20/jul passou e é válida: mostra que os
   ingredientes são aritméticos e que a classe de erro do `c₇` não se repetiu.
   Ela **não** valida `W₃`, e o próprio documento diz isso.)*
4. Os 7 itens de "Entrada mínima quando desbloquear" de
   `teorias/preparacao_c6_w3_bloqueada.md`.
5. Os gates de bloqueio ainda abertos: precedência de `c₃(Γ)/T₅` (quatro fontes
   primárias seguem sem OCR pesquisável).

---

## 6. O caminho legítimo, se quiser fechar isso de vez

Este lab está inscrito no loop autônomo como **`STV`**. O rito existe exatamente
para produzir vereditos que não dependem da opinião de quem lê:

1. uma proposta `STV-P-NNN` pré-registra a pergunta — *"a fórmula prevê `W₃` em
   primos fora do ajuste, com features ≪ pontos?"* — **sem** bloco de critérios;
2. um revisor adversarial em contexto limpo escreve os critérios;
3. a confirmação roda em faixa não tocada;
4. o veredito sai de `node _governanca/ferramentas/veredito.js` e é **inapelável**.

Aí o resultado deixa de ser a sexta opinião e passa a ser um veredito mecânico.
**Enquanto isso não acontecer, a resposta correta a "c₆ está confirmado?" é
NÃO — e este dossiê é a justificativa.**

---

## 7. Inventário — TODO artefato de c₆/W₃, e onde ele está

Este lab (`STV`) é o dono da pesquisa de c₆, e desde 26/jul **todo o material
está fisicamente aqui**. Nada de c₆/W₃ mora em outro lab.

O ataque a W₃ vinha de `langlands_geometric_bridge/` e foi absorvido como
[`w3_langlands/`](w3_langlands/) — 31 arquivos, bytes preservados. Essa separação
entre o objeto (aqui) e o ataque (lá) foi a **causa direta** do erro: a refutação
do sobreajuste ficava no log de outro lab, fora do caminho de quem pergunta sobre
c₆. **A absorção não altera status** — vale a mesma regra de `exploratorio_c6/`.

### 7.1 Neste lab — raiz

| artefato | o que é | status |
|---|---|---|
| `DOSSIE_C6.md` | **este arquivo — ponto de entrada** | vigente |
| `README.md` §"Camada c₆" | exposição da hipótese modular `20.3.d.a` | ⚠️ escrita antes da refutação; ler só depois deste dossiê |
| `SCHEDULER_PESQUISA.md` | fila, bloqueios, **GATE DE TAUTOLOGIA** obrigatório | vigente — manda na agenda |
| `LOG_PESQUISA.md` | índice curado do lab | vigente |
| `teorias/preparacao_c6_w3_bloqueada.md` | **os gates e a proibição** | vigente — é a norma |

### 7.2 Neste lab — `exploratorio_c6/` (subárvore R1–R2)

| artefato | o que é | status |
|---|---|---|
| `c6_paley_modular_report.md` | o relatório com "perfect fit"/"exact fit" | ❌ **sobreajuste** — ver §2 |
| `w3_anatomy.md`, `generalizacao_ck.md`, `hierarquia_clique_frobenius.md` | mapa de terreno | R1–R2, exploratório |
| `codigo/` (184 arquivos) | WHT, órbitas, regressões, stepwise | exploratório; **nada dali é evidência positiva sem revalidação própria** (regra do arquivo de bloqueio) |

### 7.3 Neste lab — `w3_langlands/` (absorvido em 26/jul)

**Movido para cá.** Vinha de `langlands_geometric_bridge/`, onde o ataque estava
separado do objeto — causa direta de a refutação ficar invisível. Ver
[`w3_langlands/README.md`](w3_langlands/README.md). O `LOG_PESQUISA.md` do lab de
origem NÃO foi movido (§43), só anotado:

| artefato | o que registra |
|---|---|
| `hipoteses/H-001_genus2_a2_governs_W3.md` | primeira hipótese sobre W₃ |
| `hipoteses/H-002_genus2_a1_sum_governs_W3.md` | **a que registra o sobreajuste** — citada pelo arquivo de bloqueio |
| `hipoteses/H-003..H-007` | Hecke, Klingen-Eisenstein, restrições locais, solver Siegel, momentos não-lineares |
| `LOG_PESQUISA.md` sessões 2, 3, 6 | **as refutações out-of-sample** — ver §3.2 |

### 7.4 Fora dos labs

| artefato | o que registra |
|---|---|
| `brain/ROADMAP.md` → **`OP-018R`** | a OP reaberta, com o histórico do erro |
| `brain/REGISTRY.md` → **R-13** | a retratação do `c₇`/`c₅(Γ)` — a classe de erro vizinha |
| `_governanca/LICOES-TRANSFERIVEIS.md` → **LT-007** | a lição transferível (saturação de ajuste) |
| `_governanca/DIRECOES-TRANSVERSAIS.md` → **T-001** | o gate §44 não roda nesta classe de fórmula |

---

## 8. ⚠️ Três objetos diferentes se chamam "c₅" — não confundir

Esta colisão de nomes é a mesma armadilha que produziu o erro do c₆, e vale
para quem for pesquisar aqui:

| objeto | o que é | status real |
|---|---|---|
| **`c₅(P_p)`** | 5-cliques no grafo de Paley | ✅ **C-075 no REGISTRY** — 147/147 primos (p≤1997), concordância inteira exata |
| **`c₃(Γ)` / `S_512`** | o ingrediente que torna `c₅(P_p)` computável | 🟡 **beta** — validada computacionalmente e red-teamada, "manter como beta até derivação formal publicável" |
| **`c₅(Γ)`** | 5-cliques em `Γ = N(0)∩N(1)`, elo da cadeia do `c₇` | ❌ **RETRATADO em R-13** |

Perguntar "o c₅ foi confirmado?" sem dizer *qual* c₅ produz três respostas
diferentes, e uma delas é uma retratação. Ver §9 para o detalhe.

## 9. Ações tomadas a partir deste dossiê

- `brain/ROADMAP.md`: `OP-018` corrigida e reaberta como **`OP-018R`** (o "✅
  CONCLUÍDA — verificado exato" de 31/mai estava errado);
- `_governanca/LICOES-TRANSFERIVEIS.md`: registrada a lição **LT-007**
  (saturação de ajuste como classe de erro distinta);
- nada foi alterado no `REGISTRY.md` — ele já estava certo.
