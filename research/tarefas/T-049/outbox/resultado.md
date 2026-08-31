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
rigor_ressalva: rotulo declarado, nao conferido — a escada R0-R4 nao esta definida no bundle (MANIFESTO.md:39 so define R4). Ver secoes 1 e 7.4. (RC-T-049, achado 3)
proveniencia_ressalva: medicoes e consertos das secoes 4, 5 e 10 executados por agente-3 em 2026-08-27 sobre bundle:03372e59; REGISTRY sha256 c11f467a. O ator e bundle_id acima identificam a rodada original de 2026-08-19.
criado_em: 2026-08-19
atualizado_em: 2026-08-27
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

O que sustenta, em ordem de forca — **reordenado em 27/ago pelo achado 2 de `RC-T-049`**, que
mediu que o suporte antes listado em primeiro alcanca o par `0.893 x 0.547`, e nao o `0.894`
que o criterio nomeia:

1. a ocorrencia mais antiga da frase da Evidencia, dita como adversativa **contra o 0.894**
   (3.5). E o unico suporte que alcanca literalmente o numero da linha 101, e por isso vem
   primeiro. Ressalva que o parecer levanta e eu acolho: ele vem de
   `resultados_m2_ec_2026-05-16.md`, documento que a propria 3.1 classificou como **nao sendo**
   a base auto-declarada de `C-013`;
2. a base auto-declarada: `insuficiente` (linha 11) contra `MELHOR` (linhas 12, 65) (3.2);
3. o produtor: `antigo, impreciso` contra `correto pela teoria` (3.4);
4. o codigo: LINEAR e LOG sao a mesma corrida, a mesma serie e o mesmo estimador (3.3) — isto
   elimina a saida "convive" **para o par `0.893 x 0.547`, medido pelo mesmo programa**
   (`m2_ec_logdetrend.cpp`). O `0.894` vem de outro programa (`m2_ec_fast.cpp`, 14/mai) e se
   `0.894` e `0.893` sao a mesma medicao continua **nao decidido** (6);
5. o documento dissidente nao oferece a saida "convive" — ele nem mede o 0.547 (3.6).

O veredito `substitui` nao depende da ordem: o criterio de morte esta redigido sobre o
**metodo** (*"classificar o detrend linear como insuficiente"*), e a linha 101 declara que o
valor dela veio desse metodo.

**O que o veredito NAO decide sobre a linha 101 — reescrito em 27/ago pelo achado 1 de
`RC-T-049`.** O paragrafo que estava aqui afirmava que a celula de Evidencia da linha 101 cita
o achado *"como suporte do valor"*. Isso nao foi medido em lugar nenhum desta entrega: foi
lido como obvio. Separando o que esta medido do que foi interpretado:

- **medido:** a base substitui o metodo (os cinco suportes acima);
- **nao medido:** o que a coluna `Evidencia` do `REGISTRY` registra.

Ha duas leituras possiveis dessa coluna, e a consequencia sobre a linha 101 depende de qual
vale:

| leitura | o que a celula registra | consequencia para a linha 101 |
|---|---|---|
| **A — suporte do claim** | evidencia a favor do valor da coluna `Claim` | a linha e **incoerente**: cita como suporte o achado que aposenta o metodo do proprio valor, e o defeito de `OP-057` existe |
| **B — evidencia do status** | a razao pela qual a linha esta marcada | a linha e **coerente**: declara `0.894` por detrend linear, marca `⚠️`, e diz *por que* esta marcada; nao ha citacao que se autoinvalide, e o defeito de `OP-057` nao existe |

**As quatro linhas `❌` do mesmo `REGISTRY` praticam a leitura B.** Medicao propria desta
rodada, sobre a copia congelada em `bundle/arquivos/fontes-legadas/brain/REGISTRY.md` (bundle
`03372e59`, `sha256` `c11f467a`). Comando que produz exatamente estas cinco linhas, buscando
cada ID pelo inicio da linha para nao depender de contagem de coluna:
`Select-String -Path 'fontes-legadas\brain\REGISTRY.md' -Pattern '^\| C-034 \||^\| C-046 \||^\| C-004 \||^\| C-012 \||^\| C-013 \|'`

| linha | ID | Status | celula `Evidencia`, verbatim | funcao |
|--:|---|:--:|---|---|
| 92 | `C-004` | `❌ R-04` | `Red team: β=1.38, depois k log k` | razao do `❌` |
| 100 | `C-012` | `❌ R-09` | `3 somas comparadas em C++ (10⁸); variância trivial O(X/ln X), não sinal GRH` | razao do `❌` |
| **101** | **`C-013`** | `⚠️` | `Drift residual é logarítmico` | **em disputa** |
| 154 | `C-034` | `❌ R-08` | `Drift ln(x) + confirmation bias` | razao do `❌` |
| 169 | `C-046` | `❌ R-03` | `π-li dominado por zeros` | razao do `❌` |

`C-012` e o caso mais proximo: esta uma linha acima de `C-013`, no mesmo bloco, e a celula
dela e a razao da retratacao. A linha 101 tem a mesma forma — status nao-aprovado e uma frase
curta que nomeia o defeito.

Reforco independente, medido na mesma copia congelada: a coluna `Data` da linha 101 e
`14/mai`, e a frase da celula aparece pela primeira vez no acervo em `16/mai`
(`resultados_m2_ec_2026-05-16.md:40-41`, citado em 3.5). Uma celula cujo conteudo e posterior
a data da propria linha e mais naturalmente anotacao de status acrescentada depois do que
citacao de suporte original.

**Mas as quatro linhas `❌` nao sao todas as linhas nao-aprovadas, e o resto do arquivo nao
pratica uma convencao unica.** Isto e medicao nova desta rodada e vai **contra** o
enquadramento binario acima, entao registro antes de interpretar. Varrendo as mesmas tabelas
congeladas: das **80** linhas `| C-NNN |`, **72** sao aprovadas (`✅`) e **8** nao-aprovadas —
as quatro `❌` da tabela acima, a propria `C-013` (`⚠️`), e tres `🟡`.

Fonte deste 80/72/8: script node que le o arquivo congelado em UTF-8 e classifica cada linha
`| C-NNN |` pelo **primeiro** simbolo de status que ocorre nela. Esse metodo tem um erro
conhecido e eu o corrigi a mao: ele devolveu **9** nao-aprovadas porque conta `C-109`
(linha 155), cujo `⚠️` esta dentro da celula `Claim` e cujo `Status` real e `✅` — ver `A6`.
O valor conferido e **8**. As tres `🟡`:

| linha | ID | Status | o que a celula `Evidencia` carrega |
|--:|---|:--:|---|
| 208 | `C-092` | `🟡` | **as duas coisas**: o script `08_super_chebyshev_bounds.py` (leitura A) **e** a razao do `🟡` (`enunciado não-falseável`, auditoria P-012) |
| 209 | `C-093` | `🟡` | **as duas coisas**: `16_kummer_cumulative_valuation.py` **e** a razao do `🟡` (atribuicao a Kummer 1852 / Legendre) |
| 210 | `C-094` | `🟡` | **as duas coisas**: `19_squarefree_binomial_density.py` **e** a razao do `🟡` (`fit empírico sem forma fechada`) |

E a mistura tambem ocorre no sentido inverso: **7 das 72 linhas aprovadas carregam um `⚠️`
dentro da propria celula `Evidencia`** — linhas 109 (`C-107`), 130 (`C-081`), 141 (`C-097`),
142 (`C-112`), 155 (`C-109`), 157 (`C-111`) e 207 (`C-091`). O caso extremo e `C-081`, cuja
celula, sob status `✅`, diz `⚠️ **NÚMERO NÃO REGENERA — retratação pendente de rito por
OP-105**`: evidencia **contra** o claim, dentro de uma linha aprovada.

Consequencia, e ela **enfraquece** a leitura B como regra do arquivo sem restaurar a leitura
A: a coluna `Evidencia` do `REGISTRY` **nao pratica uma convencao unica**. Ela carrega suporte
ao claim, razao do status, ou as duas coisas na mesma celula, e faz isso dos dois lados da
aprovacao. As quatro `❌` sao o subconjunto mais parecido com a linha 101 pela forma — status
nao-aprovado, frase curta, sem script citado — e e so isso que a tabela anterior estabelece.

**Qual das duas leituras vale na linha 101 e medicao ainda nao feita, e nao e desta tarefa.**
A convencao da coluna nunca foi escrita em lugar nenhum do acervo; isso esta medido e aberto
em `OP-202`, roteada ao `curador`, e a mistura medida acima e evidencia nova a favor dela.
Enquanto a convencao nao for decidida, o antecedente da segunda saida do criterio de morte
esta estabelecido **sobre o metodo** e **nao** sobre a coerencia da linha 101. Esta entrega
**nao afirma que a linha 101 e incoerente, e nao afirma que ela e coerente.**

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

### A5 — `RC-T-049` cita as linhas 153 e 168 para `C-034` e `C-046`; na copia congelada elas estao em 154 e 169

- **Esperado:** que os numeros de linha do parecer batessem com a copia congelada do
  `REGISTRY` no bundle desta rodada;
- **Observado:** `C-034` esta na linha **154** e `C-046` na **169**
  (`bundle/arquivos/fontes-legadas/brain/REGISTRY.md`, bundle `03372e59`, medido por
  `Select-String -Pattern '^\| C-034 \||^\| C-046 \|'`). As linhas 153 e 168 que o parecer
  nomeia contem `C-033` e `C-045`, ambas `✅`. As outras tres referencias do parecer conferem
  exatamente: 92 (`C-004`), 100 (`C-012`) e 101 (`C-013`);
- **Por que e estranho:** um deslocamento de exatamente **+1** em duas referencias e nao nas
  tres anteriores e a assinatura de uma linha inserida no arquivo entre a linha 101 e a 153,
  nao de erro de leitura;
- **O que NAO muda:** as **celulas** que o parecer cita verbatim para `C-034`
  (`Drift ln(x) + confirmation bias`) e `C-046` (`π-li dominado por zeros`) batem palavra por
  palavra com as linhas 154 e 169. O achado 1 do parecer nao depende do numero da linha, e
  esta anomalia **nao** o enfraquece;
- **Teste que distingue bug de fenomeno:** comparar o `sha256` do `REGISTRY` congelado no
  bundle de 19/ago (`002f1c58`, o de `RES-T-049`) com o desta rodada (`c11f467a`). Se
  divergirem, o arquivo ganhou uma linha e o parecer estava certo quando foi escrito. **Nao
  executavel neste bundle:** o bundle antigo nao esta dentro deste, e a etapa 1 nao reabre o
  repositorio.

### A6 — o simbolo `⚠️` ocorre dentro da celula `Claim`, e nao so na coluna `Status`

- **Esperado:** que os simbolos de status vivessem na coluna `Status`;
- **Observado:** a linha 155 (`C-109`) traz `⚠️` **dentro do texto da coluna `Claim`**
  (`**Teorema — No-Go de Parseval (R4; ⚠️ resultado CONHECIDO — ver evidência).**`) enquanto o
  seu `Status` real e `✅`. Uma varredura que procure o primeiro simbolo da linha classifica
  `C-109` como nao-aprovada e erra;
- **Por que e estranho:** e uma fonte de erro silencioso para qualquer contagem automatica
  sobre o `REGISTRY`, e eu mesmo a cometi na primeira passada desta rodada — a contagem inicial
  deu **9** nao-aprovadas e o valor correto e **8**. Declaro porque o numero corrigido esta na
  secao 4;
- **Teste:** parsear pela **posicao** da celula em vez de pelo primeiro simbolo. Nao e
  imediato, porque celulas `Claim` contem `|` de LaTeX (`\|\pi-li\|`, `\|\psi(x,\chi)\|`) e
  quebram o `split` por `|` — foi assim que a minha primeira passada tambem leu `C-046` errado.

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

Duas novas nesta rodada, tambem em `outbox/propostas.md`: `A5` (deslocamento de linha em
`RC-T-049`) e `A6` (`⚠️` dentro da celula `Claim` quebra contagem automatica sobre o
`REGISTRY`).

## 10. Conserto de 27/ago (rodada 2) — o que mudou e o que nao mudou

Executado por `agente-3` sobre o bundle `03372e59`, em resposta a `RC-T-049`
(`severidade: bloqueante`, `estado: aberta`). O parecer resume o conserto como *"um paragrafo,
e o bloqueio cai"*, nao pede experimento novo e nao disputa medicao nenhuma.

**Diff textual — os cinco pontos alterados, e nenhum outro:**

| # | onde | o que mudou | achado |
|--:|---|---|---|
| 1 | front matter | acrescentado `rigor_ressalva`, levando a ressalva da secao 7.4 para junto do rotulo `rigor: R2`, que **permanece** | achado 3 (`menor`) |
| 2 | front matter | acrescentado `atualizado_em: 2026-08-27` | — |
| 3 | secao 4, lista de suportes | reordenada: 3.5 promovido a #1, 3.3 rebaixado a #4 e requalificado para o par `0.893 x 0.547`; o adverbio `sozinho` removido | achado 2 (`menor`) |
| 4 | secao 4, penultimo paragrafo | reescrito: separa medicao de interpretacao, declara as leituras A e B, exibe as quatro linhas `❌`, mede a mistura de convencoes e registra que decidir qual vale e medicao por fazer | achado 1 (`bloqueante`) |
| 5 | secao 5 | acrescentadas as anomalias `A5` e `A6`, medidas nesta rodada | papel secao 7 |

**O que NAO mudou, e e a maior parte do documento:** as secoes 0 a 3.7 estao intactas, palavra
por palavra. O veredito `substitui` **permanece** — o parecer o declara de pe e reconferiu as
nove medicoes uma a uma, todas conferindo. `estado_execucao: passou` e `rigor: R2` permanecem.

**Nenhum numero foi remedido nesta rodada.** Nenhum theta (`1.200`, `0.894`, `0.893`, `0.547`,
`0.628`) foi recomputado; nenhum programa foi executado; nenhuma das nove medicoes verbatim da
rodada 1 foi refeita. As unicas medicoes novas sao leituras da copia congelada do `REGISTRY`
no bundle `03372e59` — a localizacao das cinco linhas, a contagem 80/72/8, as tres linhas `🟡`
e as sete linhas `✅` com `⚠️` na celula `Evidencia` —, todas regeneraveis pelos comandos
nomeados nas secoes 4 e 5.

**O que esta rodada deliberadamente NAO fez:**

- **nao resolveu `RC-T-049`.** O parecer segue `aberta` e `bloqueante`. Quem confere se o
  conserto derrubou o achado e outro ator, apos a reentrega — nao o executor (papel secoes 8 e
  10; instrucao explicita do bundle);
- **nao resolveu `OP-202`.** Decidir a convencao da coluna `Evidencia` e curadoria sobre o
  acervo legado, roteada ao `curador`, e esta rodada acrescenta evidencia a ela em vez de
  fecha-la;
- **nao classificou severidade, nao promovou claim, nao editou `legacy/` nem
  `fontes-legadas/`, e nao escreveu fora da `outbox/`.**

## 11. Transferencia (papel secao 8)

**A estrutura abstrata deste resultado se aplica a outra frente? Sim.**

- **estrutura abstrata:** *um campo de tabela cuja convencao nunca foi escrita e lido por cada
  leitor com a convencao que o argumento dele precisa; a divergencia so aparece quando alguem
  mede o campo em vez de le-lo.* O erro nao esta em nenhuma medicao — esta no passo silencioso
  entre a ultima medicao e a conclusao;
- **frentes candidatas:** as demais colunas do proprio `REGISTRY` (`Status`, cujos simbolos
  `⚠️` e `🟡` tambem nao tem definicao escrita, e `Data`, que na linha 101 e anterior ao
  conteudo da celula ao lado); e o campo `origem` dos pareceres `RC-*`, que `RC-T-049` declara
  ter escrito a mao por falta de `--ator` (`OP-108`, `OP-139`);
- **custo real de testar:** baixo para o `REGISTRY` — e a mesma varredura da secao 4, sobre
  outra coluna, mais a leitura das linhas que usam cada simbolo;
- **risco de falsa analogia:** moderado. A coluna `Evidencia` e prosa livre e admite as duas
  funcoes ao mesmo tempo, como as tres linhas `🟡` mostram; `Status` e um alfabeto pequeno e
  fechado, onde "convencao nao escrita" pode significar apenas "obvio pelo uso". A analogia
  gera hipotese, nao prova.
