---
id: RES-T-049
tipo_documento: operacao.resultado
estado_documental: final
autoria: Guilherme Farias Lima
tarefa_id: T-049
papel: agente-cientifico
ator: agente-1
bundle_id: bundle:002f1c58-a6d9-41f2-a59a-0d6512a090c5
estado_execucao: passou
rigor: R2
criado_em: 2026-08-19
---

# RES-T-049 — a base de C-013 classifica o detrend linear como insuficiente e apresenta theta_LOG como a correcao: o criterio de morte resolve na saida "substitui"

## 0. Aceite (papel secao 1)

Conferido antes de tocar em dado. Os **9 arquivos legados congelados** batem sha256 contra
`prova-contexto.md`, um a um: `SRC-BRAIN-REGISTRY`, `SRC-BRAIN-RETRACTIONS`, `SRC-BRAIN-STATE`,
`SRC-BRAIN-F-02`, `PSQ-RESULTADOS-M2-EC-2026-05-14`, `PSQ-RESULTADOS-M2-EC-2026-05-16`,
`PSQ-RESULTADOS-M2-EC-LOGDETREND-2026-05-17`, `PSQ-RESULTADOS-M2-EC-LOGDETREND-V2-2026-05-17`
e `SRC-M2-EC-LOGDETREND-CPP` — **9/9 conferem**.

Um objetivo, criterio de morte presente, outbox declarada (`resultado.md`, `propostas.md`).
**Aceito.** As duas objecoes que eu teria — o texto do campo `Instrucoes` esta truncado no
meio da frase (*"a escolha entre elas nao e de NAO promover claim..."*), e `papel.md` e um
ponteiro de 312 B — estao ambas ja medidas e abertas (`OP-138`, `OP-143`), e nenhuma das duas
impede executar: o criterio de morte chegou integro e o texto integral do papel esta em
`arquivos/research/governanca/papeis/agente-cientifico.md`.

## 1. Hipotese (papel secao 2)

- **Hipotese:** se a documentacao-base de `C-013` classificar o detrend linear como metodo
  **inferior** e apresentar `theta_LOG` como **correcao** do mesmo objeto, entao a celula de
  Evidencia da linha 101 do `REGISTRY` cita como suporte um achado que aposenta o metodo que
  produziu o numero da propria linha — porque "corrigir X" e "sustentar X" sao relacoes
  opostas sobre o mesmo alvo;
- **Predicao:** ao ler os documentos-base verbatim, espera-se encontrar (a) uma classificacao
  explicita do LINEAR e (b) uma relacao declarada entre LINEAR e LOG — sucessao ou coexistencia;
- **Criterio de sucesso:** apoiada se a base declarar o LINEAR insuficiente **e** apresentar
  `theta_LOG` como o melhor/correto, em citacao verbatim localizavel;
- **Criterio de morte** (o da tarefa): abandonada se a base tratar `0.894` e `theta_LOG = 0.547`
  como **duas medicoes legitimas de objetos diferentes**;
- **Rigor pretendido:** R2 — medicao documental verbatim contra fontes de digest conferido,
  reproduzivel por `grep`, sem experimento novo. AVISO: a escada `R0-R4` **nao** esta definida
  no bundle (`MANIFESTO.md:39` so define `R4`); este rotulo e a minha leitura declarada, nao um
  valor conferido contra a definicao.

## 2. O objeto sob auditoria

`obsidian/brain/REGISTRY.md:101`, verbatim:

> `| C-013 | θ_EC(Σa_p/√p, detrend linear) = 0.894 | ⚠️ | Drift residual é logarítmico | 14/mai |`

Quatro celulas relevantes: **Claim** (`= 0.894`, metodo `detrend linear`), **Status** (warning),
**Evidencia** (`Drift residual é logarítmico`), **Data** (`14/mai`).

## 3. O que eu medi

### 3.1 — Qual documento e "a base de C-013"

O criterio de morte diz "a base". Medido: **um unico documento do acervo congelado se declara
base de `C-013`**, na sua segunda linha.

| documento | linha 1-2 | auto-declara base de C-013? |
|---|---|:--:|
| `resultados_m2_ec_logdetrend_2026-05-17.md` | `# C-013: M₂ EC Detrending Logarítmico` / `> Documento base para o claim C-013.` | **sim** |
| `resultados_m2_ec_logdetrend_v2_2026-05-17.md` | `# OP-011 V2: Detrending Avançado — Resultados (17/mai/2026)` | nao |
| `resultados_m2_ec_2026-05-16.md` | `# C-012: M₂ para L(E,s)` / `> Documento base para o claim C-012.` | nao (e base de `C-012`) |
| `resultados_m2_ec_2026-05-14.md` | `# M₂ para Curva Elíptica — Resultados` | nao |

Isto **nao** dissolve o conflito `C1` declarado em `prova-contexto.md` — o `v2` existe, esta
`validada` em `propriedade.md`, e contradiz. Ele apenas identifica de quem e a voz que o
criterio de morte manda ler. Trato os quatro abaixo.

### 3.2 — O que a base declarada diz do detrend LINEAR

`resultados_m2_ec_logdetrend_2026-05-17.md`, tabela de comparacao de 4 metodos
(linhas 8-14), verbatim:

| linha | celula, verbatim |
|--:|---|
| 10 | `\| **RAW** (nenhum) \| 1.200 \| 1.37 \| Drift domina completamente \|` |
| 11 | `\| **LINEAR** (μ·π(X)) \| 0.893 \| 0.68 \| Remove drift de 1ª ordem, insuficiente \|` |
| 12 | `\| **LOG** (C·ln X) \| **0.547** \| **0.39** \| ← MELHOR resultado, próximo de GRH! \|` |
| 13 | `\| **LOGFIT** (A·ln X + B) \| 0.628 \| 1.12 \| Fit com R²=0.376, impreciso \|` |

E o Veredicto do mesmo documento, linha 65:

> `**θ_LOG = 0.547 é o MELHOR resultado M₂ EC até agora.**`

seguido, linha 66, de `1. O drift é fundamentalmente logarítmico (teoria correta)`.

**As duas condicoes da segunda saida do criterio de morte estao satisfeitas, literalmente e
na mesma tabela:** a palavra que a base usa para o LINEAR e `insuficiente` (linha 11), e a
que usa para o LOG e `MELHOR` (linhas 12 e 65). A celula de Evidencia da linha 101 — `Drift
residual é logarítmico` — e a linha 66 desse Veredicto, isto e, **a premissa da substituicao**.

### 3.3 — LINEAR e LOG medem o mesmo objeto, nao objetos diferentes

Esta e a condicao que a **primeira** saida do criterio ("convive") exigiria, e ela e falsa —
medida no produtor, nao inferida da prosa. Em `m2_ec_logdetrend.cpp`:

- linhas 239-247: uma unica serie `ds` e construida a partir das **mesmas** `samples`, com
  quatro colunas que diferem so na subtracao — `raw = s.s2r`; `lin = s.s2r - mu*pi_x`;
  `logg = s.s2r - fit.A*log(X)`; `logfit = s.s2r - (fit.A*log(X) + fit.B)`;
- linhas 281-284: `find_theta(0..3)` e **a mesma lambda**, sobre **a mesma** `ds`, nas
  **mesmas** 7 janelas (linhas 249-255), variando apenas qual coluna le (`switch(mode)`,
  linhas 264-266).

Uma corrida, uma serie, um estimador; quatro detrends. Isso e **comparacao de metodos com
vencedor declarado**, nao duas medicoes de objetos diferentes. A saida "convive" cai pelo
codigo, independentemente de como se leia a prosa.

### 3.4 — O produtor declara o mesmo, no proprio cabecalho e no banner de execucao

`m2_ec_logdetrend.cpp`, verbatim:

| linha | texto |
|--:|---|
| 2 | `// Insight: drift de Σa_p/√p é C·log(X), NÃO μ·π(X)` |
| 7 | `//   LIN:  S - μ·π(X)                    (antigo, impreciso)` |
| 8 | `//   LOG:  S - C·log(X)                  (correto pela teoria)` |
| 142 | `printf("  Drift correto: C*log(X), NAO mu*pi(X)\n");` |

O programa que gerou os quatro numeros imprime, **em toda execucao**, que o drift do metodo
linear e o errado. `antigo, impreciso` contra `correto pela teoria` e relacao de sucessao.

### 3.5 — A mesma frase, na sua ocorrencia mais antiga, ja era dita *sobre* o 0.894

`resultados_m2_ec_2026-05-16.md` (base de `C-012`, dois dias depois da data que a linha 101
carrega), linhas 40-41, verbatim:

> `O detrending linear (m2_ec_fast.cpp) subtraiu μ·π(X) onde μ = drift médio,`
> `reduzindo θ de 1.10 → 0.894. Mas o drift correto é **logarítmico**, não linear.`

e linha 61:

> `- θ_raw = 0.918, θ_linear = 0.894 → θ_log previsto ≈ 0.5-0.6`

Este e o achado literal da celula de Evidencia, e no documento em que ele aparece pela
primeira vez ele e enunciado **como oracao adversativa contra o 0.894** (`Mas o drift correto
é logarítmico`), com o 0.894 explicitamente posicionado como estacao intermediaria de uma
previsao que o substitui. Nao ha leitura desta passagem em que ela sustente o numero.

### 3.6 — O documento que discorda (conflito C1) e o que ele **nao** faz

`resultados_m2_ec_logdetrend_v2_2026-05-17.md` diz o oposto sobre o metodo:

| linha | verbatim |
|--:|---|
| 9 | `\| S₂ ~ μ·π(X) \| **1.000000** \| Drift é EXATAMENTE linear no número de primos \|` |
| 29 | `**O detrending linear (μ·π) está CORRETO.** O R²=1.000000 prova isso.` |
| 59 | `2. **θ_LIN = 0.893 é GRH-consistente**: \|S\| ~ √(X/ln X) = X^{0.5}/√(ln X)` |
| 60 | `3. **θ_DEG* < 0.893 são ARTEFATOS** de detrending imperfeito` |

**Medicao propria, e e o ponto:** a string `0.547` ocorre **0 vezes** no `v2`
(`grep -c "0\.547"` devolve `0`), e o modo `LOG (C·ln X)` **nao aparece na tabela dele**. A
tabela do `v2` (linhas 16-25) traz RAW, LIN, DEG1(lnX)=0.628, DEG2=0.617, DEG3=0.602,
TWO-PASS=0.692, QUAD(pi)=0.834 — sete modos, nenhum deles o 0.547. O `DEG1(lnX) = 0.628` e
numericamente o `LOGFIT` do documento-base, nao o `LOG`.

Consequencia para o criterio de morte: **o `v2` nao reabilita o `0.894`/`0.893` contra o
`0.547`; ele nunca mede o `0.547`.** A clausula `θ_DEG* < 0.893 são ARTEFATOS` (linha 60)
alcanca o `0.547` apenas por extensao de familia, e a extensao nao e medida em lugar nenhum.
Portanto o conflito `C1` e real sobre **o metodo**, e mesmo assim nao produz a leitura
"convive": nenhum dos dois documentos trata `0.894` e `0.547` como objetos distintos — um diz
que o log corrige o linear, o outro diz que o linear esta certo e os concorrentes sao
artefatos. **Discordancia sobre o mesmo objeto, nao divisao de objetos.**

### 3.7 — A frase da Evidencia e a que a fronteira usa para abandonar a abordagem

| onde | linha | verbatim |
|---|--:|---|
| `REGISTRY.md` | 249 | `\| 8 \| ~~M₂ EC: detrend logarítmico + escala 10¹⁰~~ \| F-02 \| ❌ RETRATADO \| Abordagem abandonada \|` |
| `F-02_curvas_elipticas.md` | 70 | `- [ ] ~~M₂ com detrend logarítmico~~ → abordagem abandonada` |
| `F-02_curvas_elipticas.md` | 30-31 | `~~C-013~~ "θ_EC = 0.894 mede GRH" — RETRATADO. / Valor reflete variância trivial de random walk, não estrutura espectral.` |

(No original de `F-02:30` o `C-013` esta entre colchetes duplos de wikilink; removidos aqui e
declarados, pela mesma razao que `prova-contexto.md` declara — `OP-120`.)

## 4. Veredicto contra o criterio de morte

**A base de `C-013` classifica o detrend linear como insuficiente e apresenta `theta_LOG` como
a correcao. A saida e `substitui`, nao `convive`. A oportunidade nao morre.**

O que sustenta, em ordem de forca:

1. o codigo: LINEAR e LOG sao a mesma corrida, a mesma serie e o mesmo estimador (3.3) —
   isto sozinho elimina a saida "convive", que exige objetos diferentes;
2. a base auto-declarada: `insuficiente` (linha 11) contra `MELHOR` (linhas 12, 65) (3.2);
3. o produtor: `antigo, impreciso` contra `correto pela teoria` (3.4);
4. a ocorrencia mais antiga da frase da Evidencia, dita como adversativa contra o 0.894 (3.5);
5. o documento dissidente nao oferece a saida "convive" — ele nem mede o 0.547 (3.6).

Em consequencia, e **limitado ao que o criterio pergunta**: a celula de Evidencia da linha 101
nao e *incompleta*; ela cita, como suporte do valor, o achado que a base usa para aposentar o
metodo do valor. Isso e o antecedente da segunda saida do criterio.

**Nao classifico severidade.** O criterio de morte associa a segunda saida a "defeito real" e
a primeira a `menor`; escolher a severidade e merito, e merito e do `revisor-critico`
(papel secoes 8 e 10). Nao escrevo em `obsidian/` e nao promovo claim.

## 5. Anomalias (papel secao 7) — reportadas antes de interpretar

### A1 — `theta_RAW = 1.200` e exatamente o teto da grade de busca, nao uma medicao

- **Esperado:** que os quatro theta da tabela fossem estimativas interiores ao espaco de busca;
- **Observado:** `find_theta` varre `alpha = -0.3 + 1.0*ti/3999.0` com `ti` em `[0,3999]`
  (`m2_ec_logdetrend.cpp:261`), logo `alpha` em `[-0.3, 0.7]`, e retorna `ba+0.5` (linha 279),
  logo **theta em `[0.2, 1.2]`**. O valor publicado para RAW e `1.200`
  (`resultados_m2_ec_logdetrend_2026-05-17.md:10`) — **o maximo exato atingivel**;
- **Por que e estranho:** um estimador que devolve o extremo da grade nao mediu o extremo, ele
  foi censurado por ele. O verdadeiro theta_RAW pode ser qualquer valor maior ou igual a 1.2.
  E o titular do documento-base e `reduziu θ de **1.200 → 0.547**` (linha 18): o ponto de
  partida da reducao anunciada e um artefato de fronteira. Reforco independente: o programa
  **anterior** (`m2_ec_fast.cpp`) reportou `θ_EC(raw, 50M) = 1.10`
  (`resultados_m2_ec_2026-05-14.md:8`), interior a grade — a subida 1.10 para 1.200 e do
  tamanho da distancia ate o teto;
- **Teste que distingue bug de fenomeno:** rodar `find_theta(0)` com `alpha` em `[-0.3, 1.5]`.
  Se theta_RAW subir acima de 1.2, era clamp; se ficar em 1.200, e otimo genuino. Nao
  executavel neste bundle.

### A2 — o programa contradiz a si mesmo sobre qual modo e "o teoricamente correto", e nunca julga o 0.547

- **Esperado:** que o veredito impresso avaliasse o modo que o documento-base chama de MELHOR;
- **Observado:** a linha 8 do cabecalho chama **LOG** de `(correto pela teoria)`, mas a linha
  296 chama **LOGFIT** de `the theoretically correct one`, a tabela M2 impressa e a do
  `logfit` (linhas 299-309), o diagnostico usa `a_opt = t_logfit - 0.5` (linha 311) e **as
  tres ramificacoes do bloco Verdict (linhas 324-333) testam `t_logfit`, nunca `t_log`**;
- **Por que e estranho:** o numero que virou o Veredicto do documento (`theta_LOG = 0.547`) e o
  unico dos quatro que o portao de sucesso do proprio programa nao avalia. O gate
  `fabs(t_logfit-0.5)<0.08` teria disparado com `t_log=0.547` (`|0.547-0.5| = 0.047`) e nao
  dispara com `t_logfit=0.628` (`0.128`);
- **Teste:** trocar `t_logfit` por `t_log` no bloco Verdict e reexecutar. Nao executavel aqui.

### A3 — o `C` do modo "correto pela teoria" vem do fit que o mesmo documento chama impreciso

`logg = s.s2r - fit.A*log(s.X)` (linha 243) usa `fit.A` do mesmo minimos-quadrados cujo
`R²=0.376` o documento-base chama `impreciso` (linha 13) e o `v2` chama `Péssimo` (linha 10).
O `C·ln X` nao e derivado de teoria; e calibrado por um ajuste declarado ruim. Nao altera a
resposta ao criterio de morte — que e sobre o que a base **declara** —, mas limita o quanto o
`0.547` pode carregar.

### A4 — o produtor nao confere nenhum valor tabelado (papel secao 3)

`grep -iE "78498|664579|5761455|50847534|assert|expected|verif"` em `m2_ec_logdetrend.cpp`
devolve **0 ocorrencias**. O programa imprime `Total: 50847534 primos`
(`resultados_m2_ec_logdetrend_2026-05-17.md:56`), que coincide com pi(10^9) = 50.847.534
tabelado — mas coincidir na saida nao e o mesmo que **conferir na saida**: nenhuma linha do
fonte compara contra valor conhecido nem aborta em divergencia. Registro como limite dos
quatro numeros, nao como refutacao deles.

## 6. O que eu NAO medi

- **nao reexecutei nada.** Nenhum dos theta (`1.200`, `0.894`, `0.893`, `0.547`, `0.628`) foi
  recomputado. Toda a entrega e leitura verbatim de fontes de digest conferido;
- **nao decidi se `0.894` e `0.893` sao a mesma medicao.** Sao programas diferentes
  (`m2_ec_fast.cpp` em 14/mai contra `m2_ec_logdetrend.cpp` em 17/mai) com CV quase igual
  (0.686 contra 0.68). O output bruto que decidiria — `m2_logdetrend_results.txt` — esta
  **fora do bundle** por estar em UTF-16LE (`OP-098`, aberta). Continua aberto, e e o criterio
  de morte de `OP-033`, nao o meu;
- **nao decidi qual valor vale** (`0.894`, `0.893` ou `0.547`). Isso e revisao cientifica do
  dono, como `OP-033` ja dizia;
- **nao julguei o merito de `C-108`** (`REGISTRY:108`), que declara que o estimador `Σa_p/√p`
  mede a variancia trivial diagonal e forca `theta` para 0.5 com ou sem GRH — o que, se de pe,
  aposenta `0.894` **e** `0.547` juntos. Ele esta no bundle e eu o li; medir se `X <= 20000`
  autoriza retratar medicoes a 10^8-10^9 tem oportunidade propria e anterior (`OP-031`, citada
  por `OP-033`), e nao e desta tarefa;
- **nao verifiquei** a citacao de `m2_ec_psiE.cpp` (`θ_EC (Σa_p/√p, ANTIGO): 0.894 (era soma
  ERRADA!)`) que `OP-033` e `OP-156` reportam: esse `.cpp` **nao esta no bundle**. Entra como
  medicao alheia nao reconferida, e nao sustenta nada acima;
- **nao li** a segunda copia do documento-base
  (`legacy/labs/curvas_elipticas_schoof/resultados/resultados_m2_ec_logdetrend_2026-05-17.md`),
  excluida da montagem por nao ser autoritativa;
- **nao toquei** em `obsidian/`, nao promovi claim, nao classifiquei severidade.

## 7. Limite do que eu afirmo

1. Afirmo **o que os documentos declaram**, nao que a declaracao esteja cientificamente certa.
   "A base chama o LINEAR de insuficiente" e um fato documental verificavel por `grep`; "o
   LINEAR e insuficiente" nao e afirmado aqui;
2. o conflito `C1` **permanece aberto**. A secao 3.6 mostra que ele nao gera a saida "convive",
   nao que ele esteja resolvido. Qual dos dois documentos de 17/mai esta certo sobre o metodo
   e merito, e nao e desta tarefa;
3. **o terceiro estado (`C3`) nao e acomodado pelo criterio.** As duas saidas pressupoem claim
   vivo; o acervo declara `C-013` retratado em quatro sitios (`REGISTRY:21`, `REGISTRY:22`,
   `F-02:7`, `F-02:30`) e o ledger `RETRACTIONS.md` **nao o registra** — `grep -F "C-013"` e
   `grep -F "0.894"` dao **0** nas 13 entradas; `R-09` retrata o enunciado de `C-012` e `R-10`
   retrata `"θ_S1=0.363"`, numero e estimador diferentes. Isso esta medido e aberto em `OP-136`
   e `OP-156`, que eu reconferi contra as fontes congeladas e **confirmo nesta leitura**, sem
   herda-las. Minha resposta e ao criterio como escrito; a existencia do terceiro estado e
   declarada, nao decidida;
4. o rotulo `R2` e minha leitura declarada: a escada `R0-R4` nao esta definida no bundle;
5. `A1` e `A2` sao leituras de fonte, nao execucoes. O `.txt` de saida que as confirmaria ou
   derrubaria esta excluido do bundle (`OP-098`).

## 8. Classificacao (papel secao 8)

- **Estado de execucao:** `passou` — a execucao satisfez o criterio pre-registrado da secao 1.
  Isto **nao** significa hipotese provada nem claim confirmado;
- **Rigor alcancado:** R2, com a ressalva da secao 7.4;
- **O criterio de morte nao matou a oportunidade:** ele resolve na segunda saida.

## 9. Propostas

Quatro oportunidades em `outbox/propostas.md` (`A1`, `A2`, `A4`, e o `C3` que
`prova-contexto.md` mandou registrar). Nao as julgo nem as confirmo (papel secoes 9.5 e 10).
