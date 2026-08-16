---
id: T-033-resultado
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-14T03:30:02.448Z
atualizado_em: 2026-08-14T03:30:02.448Z
tarefa_id: T-033
papel: agente-cientifico
ator: opus-rodada-5
bundle_id: bundle:b7a77327-4538-4416-bc84-d98dcdacf6c3
tipo_enunciado: resultado_negativo
estado_epistemico: apoiado
estado_execucao: falhou
rigor: R2
originalidade: nao_avaliada
desenho_estudo: verificacao_exaustiva
fase_estudo: confirmatorio
---

# T-033 — resíduo das 13 retratações: metade (g) morre pelo critério, metade (c) entrega a escolha instruída

**Veredito em uma linha.** A metade **(g)** morre pelo próprio critério de morte: `R-01` e
`R-02` são **resíduo irrecuperável** no universo medido, e a rota que a oportunidade de
origem prescrevia para salvá-las (arqueologia de Git) está **declarada fechada por uma fonte
do próprio bundle**. A metade **(c)** foi cumprida: a escolha sobre `C-012`/`C-013` está
instruída com a evidência de cada lado, e **eu não escolho** — a decisão é do dono.

O campo `estado_execucao: falhou` do cabeçalho refere-se **exclusivamente à metade (g)**. A
taxonomia tem um campo só e duas medições independentes foram pré-registradas; a metade (c)
satisfez o seu critério.

---

## 0. O que este documento mede, e o universo em que a medição vale

Escrevo isto antes de qualquer número porque a forma de erro mais cara deste projeto —
`RC-T-032` — foi afirmar sobre universo maior que o medido.

**Universo medido:** os **47 arquivos** congelados em `research/tarefas/T-033/bundle/arquivos/`,
identificados por `sha256` em `bundle/prova-contexto.md`, mais **uma computação própria**
(§3.3) executada nesta rodada. Nada mais.

**Universo NÃO medido — enumerado, não implícito:**

| não medido | por quê |
|---|---|
| histórico do Git (`git log`, `git show`, blobs anteriores) | fora do bundle; `papel agente-cientifico §10` proíbe fonte externa. Ver §2.4 — a rota está reportada como fechada por P-018, medição que **não** refiz |
| `research/evidencias/brain/R-01, R-02, R-05, R-06/retratacao.md` | excluídos do bundle **por propriedade** (fase `preparada`, `obsidian/` autoritativo). Existem em disco; o manifesto diz onde |
| `obsidian/brain/concluidas/padroes_nao_lineares/LOG_PESQUISA.md` e os 3 `.cpp` citados por P-018 | não estão no bundle. §2.3 mede o que o **inventário** do bundle diz sobre eles, não o disco |
| `obsidian/brain/ROADMAP.md`, `README.md`, `index.html`, `data/graph.json` | fora do bundle. Onde eu os cito, é sempre **citando P-018**, nunca leitura própria |
| a matemática de `C-012`, `C-013` e `C-108` como resultado científico | não é desta tarefa. Reproduzi **um** número declarado (§3.3); não julguei se ele prova ou não prova o que se diz que prova |
| execução de `m2_generic_run.cpp` (está no bundle) | não compilado, não executado |

**Limite do que este documento afirma:** onde eu escrevo *"não existe"*, leia sempre
*"não aparece em nenhuma das 47 fontes congeladas"*. Não afirmo nada sobre o repositório
inteiro.

---

## 1. Aceite (papel §1)

Conferido antes de tocar em dado: `manifesto.md` declara a outbox permitida (`resultado.md`,
e só); `prova-contexto.md` traz `sha256` e bytes de cada fonte e a lista de exclusões com
caminho em disco; a tarefa tem critério de morte pré-registrado; nenhum input inacessível.
**Aceita.**

Uma ressalva de aceite que não impede a execução mas precisa constar: a `outbox` autorizada
admite **apenas** `resultado.md`. O papel §9.5 manda propor em `outbox/propostas.md`. As duas
regras colidem, e resolvi a favor da allowlist do bundle — as propostas estão na §5 **deste
arquivo**, marcadas, para o revisor criar se concordar. Não criei `propostas.md`.

---

## 2. Metade (g) — origem legada de R-01, R-02, R-05, R-06

### 2.1 Hipótese e predição, pré-registradas

- **Hipótese:** se as quatro retratações de categoria (g) de `T-014` tiverem origem legada
  recuperável, então cada uma terá, no acervo, ao menos um artefato distinto do próprio
  registro de retratação que fixe **o que caiu** e **por quê** — porque um resultado que foi
  produzido deixa rastro fora da linha que o mata.
- **Predição:** varrendo as 47 fontes por cada identificador e por cada termo do enunciado
  retratado, cada `R` terá ≥1 ocorrência corroborante fora das duas linhas de ledger.
- **Critério de morte (o da tarefa):** se a origem não permitir reconstruir o que cada uma
  retratou, ficam declaradas resíduo irrecuperável e a metade falha.

### 2.2 Medição — contagem exata de ocorrências no bundle

Varredura por `grep -rn` sobre os 47 arquivos, por identificador (`R-01`, `R-02`, `R-05`,
`R-06`) e por termo do enunciado (`Cramér`, `viés de seleção`, `floor()`, `67×`,
`multiplicativas`, `padroes_nao_lineares`, `5.38`, `3.62`).

| R | enunciado retratado | col. Evidência no ledger | ocorrências no bundle | fora do ledger |
|---|---|:--:|:--:|---|
| `R-01` | `"δ>0 é viés de seleção"` | `—` | **2** | **nenhuma** |
| `R-02` | `"δ→0 ⟹ Cramér"` | `—` | **2** | **nenhuma** |
| `R-05` | `"Coord. Multiplicativas I.M. 67×"` | `—` | **10** | `P-018` §1 (8 linhas) |
| `R-06` | `"5.38M primos em 10¹²"` | `—` | **13** | `P-018` §2 (11 linhas) |

As **2** ocorrências de `R-01` e `R-02` são, em cada caso, exatamente as duas cópias da
mesma linha de ledger: `obsidian/brain/.research/RETRACTIONS.md` (linhas 4 e 5) e
`obsidian/brain/REGISTRY.md` §3 (linhas 220 e 221). **Zero** artefato corroborante.

Três reforços independentes, todos dentro do bundle:

1. **Nenhum claim do `REGISTRY` fala do assunto.** Busca por `δ`, `Cramér`, `viés de seleção`
   e `floor()` na tabela de claims inteira retorna **só** as duas linhas de retratação. Não há
   claim vítima nem claim sucessor — o par `R-07→C-051` que `T-014` descobriu (categoria (d),
   ligação invertida) **não tem análogo aqui**.
2. **O inventário do próprio projeto não os alcança.** `research/migracao/propriedade.md`
   inventaria **462 entidades** com caminho autoritativo e `sha256`. As linhas de `R-01`
   (163) e `R-02` (164) existem, mas o caminho autoritativo das duas é
   `obsidian/brain/REGISTRY.md` — isto é, **o próprio ledger**, com o mesmo hash
   `036c032f…` das outras onze retratações. O manifesto não conhece origem separada.
3. **O projeto já sabia disso e registrou.** `research/migracao/pendencias.md` linha 16:
   `| R-01/R-02/R-05 | preencher fontes reproduzíveis e proveniência | auditoria pendente |`.
   A ausência é reconhecida pelo acervo, não descoberta por mim.

### 2.3 R-05 e R-06 — o que P-018 recupera, e o que ele **não** recupera

`P-018` (02/ago/2026, `⏳ aguardando aprovação explícita do dono`) é a única fonte do bundle
que ataca a origem dessas duas. O que ele entrega, e o que sobra:

**`R-05` — enunciado reconstruível, artefato não corroborado no bundle.**
P-018 §1 localiza a origem em `brain/concluidas/padroes_nao_lineares/` (11/mai/2026), nomeia
`LOG_PESQUISA.md:344` (origem do `67×`) e `:465` (origem do `99,8%`) e três `.cpp`.
Recomputei a aritmética (§3.3, bloco 4): `(0,43 − 0,001)/0,43 = 99,77` — bate com o `99.8`
do ledger; `0,125/0,002 = 62,50×`, **não** `67×`, e `0,1250/0,001866 = 66,99×`, que é a
hipótese de arredondamento de P-018. **Confirmo os dois achados de P-018 por recomputação.**

Mas: `propriedade.md` inventaria **14** documentos `.md` de `concluidas/padroes_nao_lineares/`
(linhas 392–408) e **nenhum deles é o `LOG_PESQUISA.md` citado**. O único
`CCL-LOG-PESQUISA` do manifesto (linha 435) aponta para
`concluidas/coordenadas_primoriais/LOG_PESQUISA.md` — outra pasta. E os três `.cpp` não podem
estar lá: `propriedade.md` tem **0** linhas com extensão `.cpp`, `.py` ou `.js`, porque
inventaria entidades documentais, não código.

⚠️ **Isto não é "o arquivo não existe".** É: *o inventário do bundle não corrobora os
artefatos que P-018 nomeia, e o inventário declara-se incremental* ("Linhas devem ser
adicionadas apenas depois do inventário e da validação de proveniência"). A recuperação de
`R-05` repousa hoje **numa fonte só**, não aprovada. O próprio P-018 concorda: classifica
`R-05` como `⏳ PENDENTE`, virando `✅ CONFIRMADA` **só** após uma execução de
`diagnostico_im_fonte.cpp` com saída salva — que não existe.

**`R-06` — a correção é reconstruível; o que foi retratado, não.**
O valor **correto** (`3.62M`) tem duas fontes independentes, e as duas estão no inventário
com hash: `PSQ-RESULTADO-SONDA-RH-JANELA` (`propriedade.md:200`, `746576c1…`) e
`PSQ-RESULTADO-SONDA-RH-ULTRA` (`:202`, `e0c3e772…`). Recomputei:
`10⁸/ln(10¹²) = 3,619M`, que bate. E o rótulo está errado na própria retratação: `3.62M` é
π numa **janela de 10⁸ centrada em 10¹²**, não contagem cumulativa — `π(10¹²) ≈ 3,76×10¹⁰`.

O valor **retratado** (`5.38M`) é que não tem origem: P-018 mediu que ele não aparece em
nenhum script, resultado ou log, só no texto da retratação replicado em 9 lugares. Recomputei
a hipótese alternativa: `10⁸/ln(10⁸) = 5,429M`; razão observada `5,38/3,62 = 1,4862` contra
razão prevista pela troca de logaritmo `ln(10¹²)/ln(10⁸) = 1,5000` — **gap de 0,92 pontos
percentuais**, e `5,429M` está a **0,90 pontos percentuais** de `5,38M`. Confere com o `0,9%`
que P-018 reporta. **Isso não é prova, e P-018 já diz que não é.** É aritmética compatível
com um erro honesto, não a recuperação da fonte.

### 2.4 A rota prescrita pela oportunidade está reportada como fechada

`OP-020` estimou (g) como *"arqueologia: buscar no histórico do Git a origem de quatro
retratações sem ligação"*. Duas coisas:

1. **Meu papel me proíbe** de abrir o Git (§10: não consultar fonte fora do bundle). Não abri.
   Zero commits inspecionados.
2. **Uma fonte do bundle já mediu essa rota e a reporta vazia.** `P-018` §4 (Red Team):
   *"não há histórico incremental no git (15 commits; tudo veio no baseline)"*. Se essa
   medição estiver certa, arqueologia de Git **não pode** recuperar origem de mai/2026,
   porque não existe estado anterior ao baseline para recuperar.

⚠️ **Marca de segunda mão:** eu **não refiz** essa medição. Ela é de P-018, é anterior a
commits posteriores, e entra aqui como **evidência citada**, não verificada por mim. Se o
revisor quiser fechar (g) definitivamente, essa é a única linha que ainda precisa de
confirmação — e confirmá-la é trabalho de um papel que pode ler o repositório.

### 2.5 Veredito da metade (g)

O critério pré-registrado é sobre as quatro em conjunto. Medindo cada uma:

| R | o que caiu é reconstruível a partir do bundle? |
|---|---|
| `R-01` | **não** — 0 fontes além do ledger |
| `R-02` | **não** — 0 fontes além do ledger |
| `R-05` | **parcialmente** — enunciado e aritmética sim (P-018, recomputados aqui); artefato de origem não corroborado, fonte única, não aprovada |
| `R-06` | **parcialmente invertido** — o valor correto sim (2 fontes com hash); o valor **retratado** não, e P-018 mostra que ele não tem fonte em lugar nenhum |

**A metade (g) morre pelo próprio critério**, disparada por `R-01` e `R-02`: para essas duas,
nada no universo medido diz o que foi afirmado, quem afirmou, com que programa, em que escala
ou contra o quê caiu. São **resíduo irrecuperável** no bundle, e a via de recuperação que a
oportunidade previu está reportada como inexistente.

**Não inventei ligação.** Havia uma tentação concreta e a registro para que ninguém a repita:
`R-01` e `R-02` falam ambas de `δ` e de convergência de `floor()`, e o acervo tem duas
pesquisas com nome `conexao_cramer_crt` (`propriedade.md:181` e `:227`). Nome não é
equivalência — `research/migracao/equivalencias.md` diz exatamente isso: *"Similaridade de
título ou nome de arquivo não é equivalência"*. Não liguei, e a coincidência fica registrada
como pista para quem tiver autoridade de abrir os dois arquivos, não como achado.

---

## 3. Metade (c) — a escolha instruída ao dono sobre C-012 / C-013

**Não resolvo, e não podia:** `REGISTRY.md` vive em `obsidian/`, intocável, e escolher entre
as duas afirmações é revisão científica. O que entrego é a evidência de cada lado, a
assimetria medida entre elas, e as opções com o custo de cada uma.

### 3.1 A contradição, com as quatro linhas exatas

| onde | o que diz |
|---|---|
| `REGISTRY.md:21` | *"Claims confirmados: C-010–C-019 (**exceto C-012, C-013 retratados**)"* |
| `REGISTRY.md:22` | *"**Claims retratados**: C-012, C-013 (R-09, R-10) — **mecanismo agora explicado por C-108**"* |
| `REGISTRY.md:100` | `| C-012 | Σa_p/√p é soma correta para M₂ EC | ✅ | 3 somas comparadas em C++ (10⁸) | 16/mai |` |
| `REGISTRY.md:101` | `| C-013 | θ_EC(Σa_p/√p, detrend linear) = 0.894 | ⚠️ | Drift residual é logarítmico | 14/mai |` |

Confirmo a medição de `T-014`: a contradição é **textual, não interpretativa**.

### 3.2 Lado A — a evidência de que C-012 e C-013 caíram

**A1. O ledger append-only, com ligação nominal explícita.**
`RETRACTIONS.md:10` / `REGISTRY.md:228`:
`R-09 | "Σa_p/√p é soma correta para M₂ EC" | 17/mai | Variância trivial O(X/ln X), não sinal GRH | C-012, m2_generic_run.cpp`.
O enunciado de `R-09` é **cópia literal** do enunciado de `C-012` na linha 100, e a coluna
Evidência **nomeia `C-012`**. Não é inferência: é a única retratação das 13 que nomeia um
claim `✅` na coluna de evidência.

**A2. O documento de fronteira, num terceiro arquivo.**
`obsidian/brain/fronteiras/F-02_curvas_elipticas.md`: front matter `claims: [C-010, C-011,
C-014, C-015]` (`C-012`/`C-013` **fora**), `retracted: [C-012, C-013]`, `r3_date: 2026-05-17`.
Corpo: seção `## Retratados (R3 ❌)` com os dois riscados e motivo escrito
(*"Nenhuma das 3 normalizações testadas produz drift exato subtraível"*; *"Valor reflete
variância trivial de random walk, não estrutura espectral"*).

**A3. O mecanismo, verificado e promovido a claim `✅` dois meses depois.**
`C-108` (`REGISTRY.md:110`, 20/jul/2026, status `✅`): o estimador mede a variância trivial
diagonal `Σa_p²/p ~ X/ln X`, **invariante à ordem**, forçando `θ→0.5⁻` (medido ≈0.44) **com
ou sem GRH**. A linha diz literalmente **"Explica R-09/R-10"** e, no mesmo fôlego,
**"⛔ NÃO é evidência de GRH"**. Fonte: `verify_r09_wall_resultado.md` (17/jul).

**A4. Uma auditoria independente, três meses antes, já bloqueou a rota.**
`obsidian/labs/curvas_elipticas_schoof/resultados/auditoria_m2_ec_2026-05-19.md` (R1) tem uma
seção chamada **"Inconsistência de Registro"** que aponta esta mesma contradição —
*"`REGISTRY.md` ainda lista `C-012` como confirmado"* — e conclui: *"enquanto essa divergência
existir, nenhum resultado novo de M2 EC deve ser promovido para R3"*. E mede o motivo:
holdout de 10 janelas dá `CV = 0.3024` no split `odd→even` e `CV = 0.9629` no `even→odd`;
subir de `300k` para `1M` **não** reduziu o CV (`0.6104`).

### 3.3 Verificação própria de A3 — reproduzi a evidência que sustenta o lado A

`C-108` é a peça mais nova e mais pesada do lado A. Reproduzi a tabela que a sustenta, do
zero, sem usar nenhum dado do documento.

**Ground truth primeiro (papel §3), no output:**

```
pi(10^6) = 78498   esperado 78498    -> OK
pi(10^7) = 664579  esperado 664579   -> OK
```

**Método:** `a_p` de `y² = x³ + 7` (secp256k1) por contagem de pontos direta sobre `F_p`,
via caractere quadrático: `a_p = −Σ_{x=0}^{p−1} χ(x³+7)`. Todos os primos `p ≤ 20000`,
excluídos `{2,3,7}` (má redução declarada em `C-106`) → **2259 primos**. Determinístico, sem
semente: não se aplica o piso de 20 realizações.

**Controles internos:** bound de Hasse `|a_p| ≤ 2√p` — **0 violações em 2259**. Sanity CM
(primos inertes `p ≡ 2 mod 3` devem ter `a_p = 0`) — **1136/1136**, que é exatamente o número
que o documento declara.

**Resultado — `E(X) = Σ_{p≤X} a_p²/p` contra `X/ln X`:**

| X | `E(X)` medido | `X/ln X` | razão medida | razão no documento | Δ |
|---:|---:|---:|:---:|:---:|:---:|
| 2000 | 285.3 | 263.1 | **1.084** | 1.084 | 0.000 |
| 5000 | 639.7 | 587.0 | **1.090** | 1.090 | 0.000 |
| 10000 | 1184.9 | 1085.7 | **1.091** | 1.091 | 0.000 |
| 20000 | 2200.7 | 2019.5 | **1.090** | 1.090 | 0.000 |

**Invariância à ordem, verificada literalmente:** somando a mesma lista na ordem direta e na
ordem invertida, `2200.686507` nos dois casos, diferença `0.000e+0`. A afirmação central de
`C-108` — que a energia diagonal não depende da ordem — é verdadeira por construção e agora
está checada, não suposta.

**A razão de `C-108` reproduz em 3 casas decimais nas 4 escalas.** O lado A tem, no seu
componente mais recente, evidência que eu regenerei independentemente.

### 3.4 Anomalia, reportada antes de interpretar (papel §7)

Uma célula não bateu, e a persegui até fechar em vez de arredondar.

- **Esperado:** `E(20000) = 2201.3` (documento). **Observado:** `2200.687`. **Δ = 0.613.**
- **Teste que distingue bug de fenômeno:** varrer o corte de primos. Resultado:
  `p ≤ 20000 → 2200.687` (2259 primos); **`p ≤ 20011 → 2201.313`** (2260 primos).
- **Causa:** o documento incluiu **um primo além do corte** — `p = 20011`, `a_p = −112`,
  contribuição `112²/20011 = 0.6269`. É um off-by-one de fronteira.
- **Efeito na conclusão:** **nenhum.** A razão dá `1.090` com 2259 ou 2260 primos.
- **Mas o documento fica internamente inconsistente:** o parágrafo do shuffle do mesmo arquivo
  declara **"2259 primos"**, que é o meu número, enquanto a última linha da tabela dele exigiu
  2260. Cosmético, e registrado porque não se silencia anomalia.

### 3.5 Lado B — a evidência de que as linhas 100 e 101 valem

Este lado precisa ser apresentado no seu ponto mais forte, senão a instrução ao dono é
enviesada. O ponto mais forte é: **as duas linhas citam experimentos reais, grandes, e cujos
documentos-base estão no bundle.**

**B1. `C-012` (linha 100).** Base: `resultados_m2_ec_2026-05-16.md` — 5,76M primos até `10⁸`
em C++, 176s, três somas medidas lado a lado: `S₁ = Σa_p` → `θ = 1.423`;
`ψ_E = Σa_p·log p` → `θ = 1.500`; `S₃ = Σa_p/√p` → `θ = 0.918`. `R² = 0.9999` nas três. O
claim é **comparativo** — afirma que `Σa_p/√p` é a **melhor das três**, e essa comparação foi
de fato executada.

**B2. `C-013` (linha 101).** Base: `resultados_m2_ec_logdetrend_2026-05-17.md` — 50,8M primos
até `10⁹`, 2218s, quatro detrends: `RAW 1.200` (CV 1.37), `LINEAR 0.893` (CV 0.68),
`LOG 0.547` (CV 0.39), `LOGFIT 0.628` (CV 1.12). O status é `⚠️ PARTIAL`, **não** `✅` — a
linha nunca afirmou confirmação plena.

**B3. O argumento honesto do lado B, que existe:** `C-108` é analítico + numérico a
`X ≤ 20000` (2259 primos), enquanto `C-012` mediu a `10⁸` (5,76M primos) e `C-013` a `10⁹`
(50,8M primos) — **quatro a cinco ordens de magnitude acima**. E o próprio
`verify_r09_wall_resultado.md` **desqualifica o seu controle de shuffle** como não-standalone:
`θ_shuf = 0.06 ± 0.27`, incerteza maior que o efeito. A peça decisiva de `C-108` é o
**argumento analítico** da energia diagonal, corroborado por uma razão constante numa faixa
pequena. Quem quiser defender o lado B tem aqui a única alavanca real: *o mecanismo foi
verificado longe da escala onde o claim foi feito*.

### 3.6 A medição que instrui a escolha — as duas linhas são anteriores à retratação

Esta é a contribuição própria desta tarefa à metade (c), e ela sai das datas escritas nas
próprias linhas.

| item | data declarada nele mesmo |
|---|---|
| `C-013`, linha 101 do `REGISTRY` | **14/mai** |
| `C-012`, linha 100 do `REGISTRY` | **16/mai** |
| `R-09` e `R-10` no ledger | **17/mai** |
| `F-02` (`r3_date`) | **17/mai** |
| `C-108` e a prosa *"mecanismo agora explicado"* | **20/jul** |

**As duas linhas de tabela são 1 e 3 dias mais velhas que a retratação.** Nenhuma delas pode
conter informação posterior a 16/mai. A prosa do lado A, ao contrário, carrega explicitamente
conteúdo de 20/jul. **Isto não são duas decisões concorrentes: é uma fotografia antiga ao
lado de um registro atualizado.**

Três reforços, todos medidos:

1. **O formato de retratação na tabela existe e foi aplicado três vezes.** `C-004` (linha 92):
   `~~C_k = O(k)...~~ | ❌ R-04`. `C-034` (linha 153): `❌ R-08`. `C-046` (linha 168):
   `❌ R-03`. O `REGISTRY` **sabe** marcar retratado na tabela. Em `C-012`/`C-013`
   simplesmente não marcou. Isso é **atualização omitida**, não segunda decisão.
2. **A linha 101 contradiz o seu próprio documento-base, independentemente da retratação.**
   `C-013` é datada **14/mai**, mas o documento que se declara *"Documento base para o claim
   C-013"* é de **17/mai** — a linha é **3 dias mais velha que a sua própria base**. Pior: ela
   guarda o valor `0.894` (detrend **linear**), que a base classifica como *"insuficiente"*,
   enquanto a célula de Evidência dela cita *"Drift residual é logarítmico"* — que é
   exatamente o achado que **substitui** o `0.894` por `θ_LOG = 0.547`. **A linha 101 está
   incoerente com a sua própria fonte antes de qualquer discussão sobre `R-10`.**
3. **Os dois documentos-base discordam entre si no mesmo número.** Para a mesma corrida de
   50,8M primos: o de 16/mai reporta `θ_raw = 1.10` e `θ_detrended = 0.894`; o de 17/mai
   reporta `RAW = 1.200` e `LINEAR = 0.893`. Duas fontes, mesma quantidade, `1.10` × `1.200`
   e `0.894` × `0.893`. Não decide nada sozinho, mas mede que a proveniência numérica do lado
   B é menos firme do que a linha 101 aparenta.

### 3.7 A ligação de `C-013` é estruturalmente mais fraca que a de `C-012` — e isso muda a decisão

Medição que ninguém tinha feito e que o dono precisa antes de escolher:

- `R-09` **nomeia `C-012`** na coluna Evidência. Ligação declarada, no ledger, no sentido
  vítima. Forte.
- `R-10` **não nomeia claim nenhum**: a coluna Evidência dele traz só `m2_generic_run.cpp`.
  A ligação `R-10 → C-013` existe **apenas** na prosa da linha 22 do `REGISTRY`.
- E os enunciados **não coincidem**: `R-10` retrata `"θ_S1 = 0.363 confirma GRH via soma
  convergente"`; `C-013` afirma `θ_EC(Σa_p/√p, detrend linear) = 0.894`. **Números diferentes
  (0.363 × 0.894) e estimadores diferentes** (soma convergente `S1` × `Σa_p/√p` com detrend).

Compare com `C-012`, cujo enunciado é **cópia literal** do de `R-09`. Consequência prática:
`C-012` cai ou não cai como um bloco; `C-013` exige do dono uma **segunda** decisão — se cai
por `R-10`, se cai por arrasto (seu estimador é o de `C-012` com detrend), ou se o valor
`0.894` **sobrevive como medição** enquanto a **leitura dele como sinal de GRH** é o que se
retrata. Essa terceira forma já tem precedente no acervo: é a retratação parcial por cláusula
de `R-12`/`C-044`, que `pendencias.md` reconhece como categoria existente.

### 3.8 A escolha, instruída — três opções, com custo medido. Eu não escolho.

| | opção | o que sustenta | o que custa |
|---|---|---|---|
| **A** | alinhar a **tabela à prosa**: marcar `C-012` `❌ R-09` e `C-013` `❌ R-10`, no formato já usado em `C-004`/`C-034`/`C-046` | tudo da §3.2 + a assimetria de datas da §3.6. Não exige medição nova | duas linhas do `REGISTRY`; propagação (§3.9). Aceita que `C-013` cai por uma ligação que só a prosa declara (§3.7) |
| **B** | alinhar a **prosa à tabela**: retirar a declaração de retratação das linhas 21–22 e do `F-02` | o argumento de escala da §3.5-B3: `C-108` foi verificado 4–5 ordens abaixo da escala dos claims, e o shuffle dele é autodeclarado não-standalone | **contradiz um ledger append-only** (`RETRACTIONS.md`: *"NUNCA editar linhas existentes"*) e **exige retratar `C-108`**, que é `✅` e diz *"Explica R-09/R-10"*. Não desfaz a incoerência interna da linha 101 (§3.6-2) |
| **C** | **estados distintos para os dois**: `C-012` `❌ R-09`; `C-013` rebaixado por cláusula, preservando `0.894` como medição e retratando a leitura como sinal de GRH | §3.7 (as ligações têm força diferente) + §3.6-2 (a linha 101 está errada mesmo sem `R-10`) + precedente `R-12`/`C-044` já aceito em `pendencias.md` | é a mais cara de redigir: exige o dono escrever a cláusula. Cria um quarto estado no `REGISTRY` que o parser precisa saber ler |

**O que a medição favorece e o que ela não decide.** A assimetria de datas (§3.6) e a
existência do formato `❌` já aplicado três vezes são fatos, e apontam para **A** ou **C**.
O que a medição **não** resolve, e por isso a decisão continua sendo do dono: se a
verificação de `C-108` a `X ≤ 20000` autoriza retratar claims medidos a `10⁸`–`10⁹` (§3.5-B3).
Essa é uma pergunta de mérito científico, não de registro, e nenhuma varredura documental a
responde.

**Uma pergunta a menos, também medida:** se o dono escolher **A** ou **C**, `C-108` não é um
concorrente — é o **sucessor**. É a mesma relação que `T-014` já isolou em `R-07→C-051`
(categoria (d): o claim nomeado é o que substituiu, não o que caiu). O registro fica coerente
como *"`C-012`/`C-013` retratados por `R-09`/`R-10`; mecanismo estabelecido em `C-108`"* — que
é, literalmente, o que a linha 22 do `REGISTRY` já diz.

### 3.9 Custo de propagação, qualquer que seja a escolha

Medido no bundle, para o dono saber o tamanho antes de decidir:

| superfície | estado | fonte |
|---|---|---|
| `REGISTRY.md` linhas 100–101 | é onde a decisão entra | leitura direta |
| `obsidian/brain/fronteiras/F-02_curvas_elipticas.md` | front matter e corpo, **já** no lado A | leitura direta |
| `obsidian/brain/.research/STATE.md` | **desatualizado**: 17/mai, e seu "Próximo Passo 1" ainda é *"M₂ EC: detrend logarítmico + escala 10¹⁰ → θ → 0.5"* — a rota que `C-108` fechou em 20/jul. E o arquivo se anuncia *"AGENTE: LER ESTE ARQUIVO PRIMEIRO"* | leitura direta |
| `research/projecoes/index.md` linhas 43–44 | **já marca a contradição** nos dois claims (`[REGISTRY SE CONTRADIZ: prosa diz retratado, tabela diz confirmed]`) — a mitigação de 12/ago funciona | leitura direta |
| `data/graph.json` | regenerado por `rebuild_db.js` a partir do `REGISTRY` | **citado de P-018 §3.5** — não verifiquei |
| `index.html` | lista **hardcoded**, precisa de edição manual | **citado de P-018 §3.5** — não verifiquei |

### 3.10 Veredito da metade (c)

**Cumprida.** O critério era: *"se não conseguir dizer que evidência sustenta cada lado,
falha"*. O lado A tem quatro peças nomeadas, uma delas (`C-108`) reproduzida por mim do zero
com ground truth e controles, incluindo uma anomalia perseguida até a causa. O lado B tem
duas peças nomeadas com escala, tempo de execução e valores, mais o melhor argumento
disponível a seu favor (§3.5-B3), que eu construí em vez de deixar o lado fraco por omissão.

**E não escolhi.** As três opções da §3.8 estão abertas com custo. `REGISTRY.md` não foi
tocado; `obsidian/` não foi tocado; nenhum claim foi promovido ou rebaixado.

---

## 4. Anomalias que não pertencem a esta tarefa (papel §7 — não se silencia)

Encontradas durante a varredura, fora do escopo, nenhuma investigada além da constatação:

1. **O cabeçalho do `REGISTRY` está estatisticamente errado.** Linha 2:
   *"Última atualização: 30/mai/2026 | Claims: 77+ | **Retrações: 9**"*. A §3 do mesmo arquivo
   lista **13** (`R-01..R-13`) e a própria nota de rodapé dela diz *"Retratações registradas:
   13"*. A tabela de claims tem entradas de **20/jul** (`C-108`). O cabeçalho subconta as
   retratações em 4 e está desatualizado em ≥51 dias. Quem lê só o topo do SSoT sai com número
   errado.
2. **As duas cópias append-only de `R-02` não são idênticas.**
   `RETRACTIONS.md:5` diz `"δ→0 ⟹ Cramér"`; `REGISTRY.md:221` diz
   `"Conjectura: δ→0 ⟹ Cramér"`. Dois registros append-only da mesma linha divergem no
   enunciado. Não muda o sentido; **muda a premissa de que os dois ledgers são a mesma coisa
   em dois lugares**, e essa premissa é usada por quem cruza os dois.
3. **`verify_r09_wall_resultado.md` é internamente inconsistente por um primo** — §3.4.
   Cosmético, sem efeito na conclusão, mas está lá.

---

## 5. Propostas ao revisor (papel §9.5 — eu proponho, quem cria é o revisor)

Registradas **aqui** e não em `outbox/propostas.md` porque a allowlist deste bundle admite só
`resultado.md` (§1). Não julgo, não confirmo, não crio.

**P1 — tarefa: fechar (g) pela única via que sobrou, com o papel certo.**
A recuperação de `R-01`/`R-02` depende de duas leituras que o `agente-cientifico` não pode
fazer: (i) confirmar a medição de `P-018` §4 de que não há histórico incremental no Git antes
do baseline; (ii) abrir `research/evidencias/brain/R-01/retratacao.md` e `R-02/`, excluídos
deste bundle por propriedade. Ambas cabem num bundle montado para isso.
**Critério de morte:** se o Git não tiver estado anterior ao baseline **e** os dois
`retratacao.md` não trouxerem nada além do enunciado já no `REGISTRY`, `R-01` e `R-02` são
declaradas resíduo irrecuperável **em definitivo** e a tarefa falha — encerrando a linha em
vez de deixá-la aberta por mais rodadas.

**P2 — oportunidade, tipo `defeito`: a linha 101 do `REGISTRY` está incoerente com o seu
próprio documento-base, independentemente de `C-012`/`C-013`.**
Medido em §3.6-2: `C-013` é datada 14/mai enquanto sua base é de 17/mai; guarda `0.894`
(detrend linear, que a base chama de *"insuficiente"*) e cita como evidência o achado
(*"drift é logarítmico"*) que **substitui** esse valor por `θ_LOG = 0.547`. **Isto é
separável da contradição prosa×tabela**: mesmo que o dono escolha a opção B da §3.8, a linha
continua errada. Vale registro próprio para não ser enterrada junto com a decisão de mérito.

**P3 — oportunidade, tipo `defeito`: o cabeçalho do `REGISTRY` subconta as retratações.**
§4 item 1. Conserto de uma linha, em `obsidian/`, e portanto do dono. Registrar para que a
próxima varredura não o redescubra do zero.

---

## 6. Classificação da saída (papel §8)

| eixo | valor | por quê |
|---|---|---|
| `estado_execucao` | **`falhou`** | refere-se à metade **(g)**, e é **resultado**, não erro: a medição prometida foi feita e o efeito não estava lá. A metade (c) satisfez o seu critério |
| `rigor` | **`R2`** | a metade (c) tem ground truth verificado, controles internos (Hasse 0/2259; CM 1136/1136) e reprodução exata em 4 escalas — mas a metade (g) é varredura documental sobre um corpus congelado, e o teto do conjunto é o do elo mais fraco |
| `estado_epistemico` | `apoiado` | dentro do escopo declarado na §0 |
| `desenho_estudo` | `verificacao_exaustiva` | exaustivo em dois domínios **fechados**: as 47 fontes do bundle, e os 2259 primos `p ≤ 20000`. *"Verificação exaustiva demonstra somente o domínio realmente esgotado"* — e é isso que afirmo |
| `originalidade` | `nao_avaliada` | nenhuma busca de precedência foi feita |

**O que NÃO foi feito, por proibição do papel, não por esquecimento:** nenhum claim promovido
ou rebaixado; nada escrito fora de `outbox/resultado.md`; `obsidian/` intocado; nenhuma
tarefa, oportunidade ou lab criado; nenhuma decisão de mérito emitida. Julgar mérito é do
`revisor-critico`.

---

## Apêndice — programa da §3.3 e §3.4, para regeneração

Executado em Node.js sob Windows 11, nesta rodada, a partir do diretório de scratchpad da
sessão (fora do repositório, por isso reproduzido aqui na íntegra). Determinístico: mesma
saída em qualquer execução, sem semente.

```js
"use strict";
function sieve(n) {
  const c = new Uint8Array(n + 1), out = [];
  for (let i = 2; i <= n; i++) {
    if (!c[i]) { out.push(i); for (let j = i * i; j <= n; j += i) c[j] = 1; }
  }
  return out;
}

// BLOCO 0 — ground truth (papel §3). Falhou aqui, nada abaixo vale.
const P7 = sieve(1e7);
const pi6 = P7.filter((p) => p <= 1e6).length, pi7 = P7.length;
console.log(`pi(10^6) = ${pi6} (esperado 78498)`, pi6 === 78498 ? "OK" : "FALHOU");
console.log(`pi(10^7) = ${pi7} (esperado 664579)`, pi7 === 664579 ? "OK" : "FALHOU");
if (pi6 !== 78498 || pi7 !== 664579) process.exit(1);

// BLOCO 1 — a_p de y^2 = x^3 + 7 por contagem de pontos: a_p = -sum_x chi(x^3+7)
const XMAX = 20000, BAD = new Set([2, 3, 7]);          // ma reducao declarada em C-106
const primes = P7.filter((p) => p <= XMAX && !BAD.has(p));
const ap = new Map();
let hasseFail = 0;
for (const p of primes) {
  const qr = new Uint8Array(p);
  for (let a = 0; a < p; a++) qr[(a * a) % p] = 1;      // residuos quadraticos mod p
  let s = 0;
  for (let x = 0; x < p; x++) {
    const v = (((x * x) % p) * x + 7) % p;
    if (v !== 0) s += qr[v] ? 1 : -1;
  }
  ap.set(p, -s);
  if (Math.abs(-s) > 2 * Math.sqrt(p)) hasseFail++;     // controle: bound de Hasse
}
console.log(`primos: ${primes.length}; violacoes de Hasse: ${hasseFail}`);
let inertes = 0, inertesZero = 0;                      // controle: sanity CM
for (const p of primes) if (p % 3 === 2) { inertes++; if (ap.get(p) === 0) inertesZero++; }
console.log(`inertes com a_p = 0: ${inertesZero}/${inertes}`);

// BLOCO 2 — E(X) = sum_{p<=X} a_p^2/p  contra  X/ln X
for (const X of [2000, 5000, 10000, 20000]) {
  let E = 0;
  for (const p of primes) if (p <= X) E += (ap.get(p) ** 2) / p;
  const t = X / Math.log(X);
  console.log(`X=${X}  E=${E.toFixed(1)}  X/lnX=${t.toFixed(1)}  razao=${(E / t).toFixed(3)}`);
}

// BLOCO 3 — invariancia a ordem: mesma lista somada nos dois sentidos
const lista = primes.map((p) => (ap.get(p) ** 2) / p);
const a = lista.reduce((x, y) => x + y, 0);
const b = [...lista].reverse().reduce((x, y) => x + y, 0);
console.log(`direta=${a.toFixed(6)} invertida=${b.toFixed(6)} dif=${Math.abs(a - b).toExponential(3)}`);

// BLOCO 4 — recomputo da aritmetica de P-018 (R-05 e R-06)
console.log(`10^8/ln(10^12) = ${(1e8 / Math.log(1e12) / 1e6).toFixed(3)}M`);   // 3.619M
console.log(`10^8/ln(10^8)  = ${(1e8 / Math.log(1e8) / 1e6).toFixed(3)}M`);    // 5.429M
console.log(`5.38/3.62      = ${(5.38 / 3.62).toFixed(4)}`);                   // 1.4862
console.log(`ln(10^12)/ln(10^8) = ${(Math.log(1e12) / Math.log(1e8)).toFixed(4)}`); // 1.5000
console.log(`(0.43-0.001)/0.43 = ${(((0.43 - 0.001) / 0.43) * 100).toFixed(2)}`);   // 99.77
console.log(`0.125/0.002 = ${(0.125 / 0.002).toFixed(2)}x`);                   // 62.50x
console.log(`0.1250/0.001866 = ${(0.125 / 0.001866).toFixed(2)}x`);            // 66.99x
```

Para a §3.4, o mesmo `ap` é reusado variando o corte: `p ≤ 20000 → E = 2200.687` (2259
primos); `p ≤ 20011 → E = 2201.313` (2260 primos, sendo `a_20011 = −112`).

**Quantidade exata de cada número desta entrega**, para não haver ambiguidade absoluto ×
relativo (papel §6): `E(X)` é soma adimensional de `a_p²/p`; a **razão** é `E(X) ÷ (X/ln X)`,
adimensional, recomputável das duas colunas com os algarismos publicados; `Δ` em §3.4 é
diferença **absoluta** de `E`; os `0,92` e `0,90` da §2.3 são **pontos percentuais** de
diferença relativa, não valores absolutos.
