---
id: T-045-resultado
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-045
papel: agente-cientifico
ator: agente-3
criado_em: 2026-08-16
atualizado_em: 2026-08-16
---

# T-045 — o ledger de retratacoes sustenta que `C-013` foi retratado por `R-10`?

**Estado de execucao: `passou`.** As duas perguntas literais do criterio de morte foram
respondidas pela leitura das fontes congeladas. **Rigor: R1** (leitura documental verificavel
por terceiro contra digests; nao ha medicao numerica nova).

**Resposta em uma linha:** `R-10` **nao** menciona `C-013` em campo nenhum, em nenhuma das duas
copias do ledger, e o enunciado dela e o de **outra** estatistica do **mesmo** programa; nenhuma
das 13 retratacoes menciona `θ_EC`, `0.894` nem `detrend linear`. Logo a saida **(1)** nao esta
apoiada pelo ledger, e o caso fecha em **(2) ou (3) sem meio de escolher pelo bundle** — a
clausula que separa as duas exige medicao, e o corpus congelado **se contradiz** sobre ela
(secao 6 abaixo).

## 0. Aceite e integridade

Digest conferido antes de ler (comando: `sha256sum` sobre `bundle/arquivos/...`, comparado a
`bundle/prova-contexto.md`):

| arquivo | sha256 medido | confere |
|---|---|---|
| `obsidian/brain/REGISTRY.md` | `6b62cde3…606003` | sim |
| `obsidian/brain/.research/RETRACTIONS.md` | `662e222b…da902d` | sim |
| `obsidian/brain/fronteiras/F-02_curvas_elipticas.md` | `9dc44baf…d67ae7` | sim |
| `.../codigo/m2_generic_run.cpp` | `fa48294e…c1ce7c` | sim |

Objetivo unico, criterio de morte presente, inputs acessiveis, `outbox` declarada
(`resultado.md`, `propostas.md`). Sem conflito bloqueante conhecido. **Aceito.**

## 1. Pergunta (a) — `R-10` menciona `C-013` em algum campo?

**Nao.** Verbatim, nas duas copias:

- `obsidian/brain/.research/RETRACTIONS.md:15`
  > `R-10 | 17/mai/2026 | "θ_S1=0.363 confirma GRH via soma convergente" | Artefato: residual S1(X)-S1(Xmax) decai por construção | m2_generic_run.cpp`
- `obsidian/brain/REGISTRY.md:229`
  > `| R-10 | "θ_S1=0.363 confirma GRH via soma convergente" | 17/mai | Artefato: residual S1(X)-S1(Xmax) decai por construção | m2_generic_run.cpp |`

Comando: `grep -n -F "C-013"` em `RETRACTIONS.md` e no recorte `REGISTRY.md` linhas 216-237 →
**0 ocorrencias em ambos**. A coluna de referencia de `R-10` traz **um** item, e e um arquivo de
codigo.

**E o enunciado de `R-10` e o de `C-013` sob outra redacao?** Nao, e a distincao esta **dentro do
proprio arquivo que `R-10` cita**. `m2_generic_run.cpp` calcula e imprime **duas** estatisticas:

- linha 179: `printf("║  S1 = Σ a_p·log(p)/p  [CONVERGENTE, detrend exato]        ║\n");`
- linha 180: `printf("║    α=%.4f → θ_S1 = %.4f (CV=%.4f)                    ║\n",a_s1,a_s1+0.5,c_s1);`
- linha 182: `printf("║  S2 = Σ a_p/√p        [detrend linear]                    ║\n");`
- linha 183: `printf("║    α=%.4f → θ_S2 = %.4f (CV=%.4f)                    ║\n",a_s2,a_s2+0.5,c_s2);`

e os dois residuos sao construidos de formas diferentes (linhas 173-174):
`s.s1 - S1_inf` (residual contra o limite estimado em `X_max`, linha 113) e
`s.s2 - mu2*s.n` (subtracao de drift linear, `mu2 = S2/cnt`, linha 116).

`R-10` retrata `θ_S1` — a estatistica de **S1**, `Σ a_p·log(p)/p`, valor `0.363`, e o motivo dela
(*"residual S1(X)-S1(Xmax) decai por construção"*) descreve **exatamente** o detrend de S1, nao o
de S2. `C-013` afirma um valor de `θ` para **S2** (`Σa_p/√p`, detrend linear), valor `0.894`.
**Estatisticas diferentes, detrends diferentes, numeros diferentes.** Nao sao o mesmo enunciado
sob outra redacao.

**O que isso nao decide, e por que registro os dois lados.** O montador (§6, ultimo paragrafo)
registra o fato de que `m2_generic_run.cpp` contem o calculo de `C-013`, e diz que duas leituras
cabem nele. Minha leitura das linhas 179-183 **estreita** o fato dele sem contradize-lo: o
programa contem os dois calculos, e a linha de `R-10` escolhe **um** deles pelo nome (`θ_S1`) e
pelo numero (`0.363`). Conter o calculo de `C-013` e propriedade do **arquivo**; retratar `C-013`
seria propriedade do **enunciado** da retratacao, e o enunciado nomeia o outro. Nao afirmo que
isso encerra a saida (1) por merito — afirmo que **o ledger nao a sustenta**, que e a pergunta
desta tarefa.

## 2. Pergunta (b) — alguma das 13 menciona `θ_EC`, `0.894` ou `detrend linear`?

**Nao.** Comando: `grep -n -F` por cada termo, nas duas copias (`RETRACTIONS.md` inteiro;
`REGISTRY.md` linhas 216-237):

| termo buscado | `RETRACTIONS.md` | `REGISTRY` §3 |
|---|--:|--:|
| `C-013` | 0 | 0 |
| `θ_EC` | 0 | 0 |
| `theta_EC` | 0 | 0 |
| `0.894` | 0 | 0 |
| `0,894` | 0 | 0 |
| `detrend` (qualquer grafia, com ou sem qualificador) | 0 | 0 |
| `linear` | 1 (`R-07`, linha 10) | 2 (`R-04`, linha 223; `R-07`, linha 226) |

As ocorrencias de `linear` **nao** sao detrend: `R-07` diz *"Σ²(L) linear, não log → Poisson × S₂"*
(forma da variancia do numero de gaps) e `R-04` diz *"C_k = O(k)" (bound linear forte)*. Nenhuma
toca `Σa_p/√p`.

**Sinonimo semantico — a leitura que a busca de string nao faz.** Li os 13 enunciados. Apenas dois
vivem no territorio M₂-EC:

- `R-09` (`RETRACTIONS.md:14` / `REGISTRY.md:228`) retrata *"Σa_p/√p é soma correta para M₂ EC"* —
  o **estimador**, com motivo *"Variância trivial O(X/ln X), não sinal GRH"* — e **nomeia `C-012`**
  na coluna de referencia;
- `R-10`, ja tratada.

Nenhuma das duas afirma um valor de `θ` para `Σa_p/√p` **com detrend**, que e o que `C-013`
afirma. Os outros 11 tratam de `δ`/Cramér, CLT×RH, `C_k`, coordenadas multiplicativas, contagem
de primos em 10¹², GUE, `disp_min`, Selberg Duplication, a 4ª lei de `C-044` e a formula
`c₅(Γ)/c₇` — nenhum toca curvas elipticas.

**Registro a adjacencia que a leitura abre e nao decido:** `R-09` derruba o **estimador** de que
`C-013` e um caso particular (o mesmo `Σa_p/√p`, agora com detrend). Se isso arrasta `C-013` e
pergunta de **merito**, e `T-033` §3.7 ja a reservou ao dono (*"se cai por arrasto (seu estimador
e o de `C-012` com detrend)"*). O que eu meço e mais fraco e e bibliografico: **arrasto nao esta
registrado** — `R-09` nomeia `C-012` e so.

## 3. As 13, linha a linha, nas duas copias

Comparadas as 13 nos dois lugares. **As duas copias concordam em `ID`, em conteudo substantivo do
enunciado e em referencia de claim, mas divergem em texto em 8 das 13.** Nenhuma divergencia toca
`C-013`.

| R-NN | linha em `RETRACTIONS.md` | linha em `REGISTRY` §3 | divergencia |
|---|---|---|---|
| R-01 | 4 | 220 | data `mai/2026` × `mai`; evidencia ausente × `—` |
| R-02 | 5 | 221 | enunciado: `"δ→0 ⟹ Cramér"` × `"Conjectura: δ→0 ⟹ Cramér"` |
| R-03 | 6 | 222 | motivo: *"não CLT"* × *"não por CLT"* |
| R-04 | 7 | 223 | enunciado: `"C_k = O(k) forte"` × `"C_k = O(k)" (bound linear forte)`; motivo `k·log(k)` × `k log k` |
| R-05 | 8 | 224 | so data e evidencia `—` |
| R-06 | 9 | 225 | so data e evidencia `—` |
| R-07 | 10 | 226 | so data |
| R-08 | 11 | 227 | data; evidencia `dispersao_v2.cpp` com/sem crase |
| **R-09** | **14** | **228** | **so a data (`17/mai/2026` × `17/mai`); enunciado, motivo e evidencia `C-012, m2_generic_run.cpp` identicos** |
| **R-10** | **15** | **229** | **so a data; enunciado, motivo e evidencia `m2_generic_run.cpp` identicos** |
| R-11 | 18 | 230 | enunciado *"como paper independente"* × *"isoladamente"*; motivo condensado no `REGISTRY`; **evidencia perde o arquivo**: `artigos/07_selberg_duplication/preprint_selberg_duplication.tex` × `artigos/07_selberg_duplication/` |
| R-12 | 20 | 231 | motivo: o `REGISTRY` acrescenta *"na substituição 115→119 (`horizonte_eventos_primos.md`)"* e *"(3 vias: …)"*; evidencia: `RETRACTIONS` acrescenta *"(espelhado 20/jul — havia ficado só no REGISTRY §3)"* |
| R-13 | 21 | 232 | `(R3, 01/jun)` muda de posicao; motivo redigido diferente; evidencia: o `REGISTRY` da o caminho completo e *"(8 camadas, reconfirmado 20/jul)"*, `RETRACTIONS` da caminho curto e acrescenta *"gate AGENTS §44"* |

Dois fatos que essa comparacao produz e que valem fora desta tarefa:

1. **as duas copias divergem por edicao independente, e o proprio ledger documenta isso.** A
   evidencia de `R-12` em `RETRACTIONS.md:20` diz *"(espelhado 20/jul — havia ficado só no
   REGISTRY §3)"*: houve um periodo em que uma retratacao existia numa copia e nao na outra.
   Contagem igual (a varredura do montador, §6 do briefing) **nao** prova texto igual, e aqui de
   fato o texto difere em 8 de 13 — mas nenhuma diferenca cria ou destroi mencao a `C-013`;
2. **a regra append-only nao esta violada, e digo isso explicitamente porque a posicao da linha
   engana.** `RETRACTIONS.md:19` — *"REGRA: Para adicionar, APENAS adicionar nova linha no final.
   NUNCA editar linhas existentes."* — aparece **entre** `R-11` (linha 18) e `R-12` (linha 20).
   Isso e consistente com append puro (a regra foi escrita quando `R-11` era a ultima; `R-12` e
   `R-13` vieram depois) e **nao** e evidencia de edicao. Nao acuso ninguem de editar o ledger.

## 4. As tres redacoes do enunciado de `C-013` — nao sao o mesmo enunciado

| fonte | verbatim |
|---|---|
| `obsidian/brain/REGISTRY.md:101` | `\| C-013 \| θ_EC(Σa_p/√p, detrend linear) = 0.894 \| ⚠️ \| Drift residual é logarítmico \| 14/mai \|` |
| `obsidian/brain/fronteiras/F-02_curvas_elipticas.md:30-31` | `- ~~[C-013]~~ "θ_EC = 0.894 mede GRH" — RETRATADO.` / `Valor reflete variância trivial de random walk, não estrutura espectral.` (no legado o alvo e wikilink de colchete duplo; aqui em colchete simples) |
| `research/oportunidades/OP-053` | *"`C-013`, cujo enunciado é `θ_EC(Σa_p/√p, detrend linear) = 0.894`"* |

**`OP-053` cita o `REGISTRY:101` literalmente** — mesma redacao, sem alteracao. **`F-02:30` e outro
enunciado**, e a diferenca e de tipo, nao de estilo:

- `REGISTRY:101` afirma um **valor de uma medicao**: `θ_EC` do estimador `Σa_p/√p` sob detrend
  linear vale `0.894`. Nao diz o que o valor significa;
- `F-02:30` afirma uma **interpretacao**: que `θ_EC = 0.894` **mede GRH**. Nao registra estimador
  nem detrend.

Uma pode ser falsa com a outra verdadeira: `0.894` pode ser o numero certo daquele estimador **e**
nao medir GRH nenhum. Consequencia direta para as saidas de `OP-053`: **o que `F-02` risca nao e o
que `REGISTRY:101` registra.**

## 5. A premissa *"so o resumo afirma"* e falsa — e isso muda o custo das saidas

`OP-053` supoe que a retratacao de `C-013` esta declarada apenas na linha 22 do `REGISTRY`. O
bundle mostra **tres** lugares que a declaram, e nenhum e o ledger:

| fonte | verbatim | nomeia `R-10`? |
|---|---|---|
| `REGISTRY.md:22` | `- **Claims retratados**: C-012, C-013 (R-09, R-10) — **mecanismo agora explicado por C-108**` | sim, em par |
| `F-02:7` (cabecalho) | `retracted: [C-012, C-013]` | nao |
| `F-02:30` | `~~[C-013]~~ "θ_EC = 0.894 mede GRH" — RETRATADO.` | nao |

E `REGISTRY.md:101` continua com `⚠️`, **sem** a marca `~~…~~ ❌ R-NN` que a convencao aplica em
`C-004`, `C-034`, `C-046` e, desde 14/ago, `C-012` (`REGISTRY.md:100`).

Tres consequencias que registro como medicao, sem executar nada:

1. **a saida (3) e maior do que `OP-053` a descreve.** Tirar `C-013` da linha 22 deixaria `F-02`
   declarando a retratacao em dois lugares — o registro continuaria contraditorio, so que entre
   arquivos em vez de dentro de um. (3) exige tocar `F-02` tambem;
2. **a saida (1) colide com a regra append-only, e a colisao e literal.** (1) e *"acrescentar
   `C-013` a coluna de referencia de `R-10`"* — isso e **editar linha existente**, o que
   `RETRACTIONS.md:19` proibe em letra. A unica forma append-only de fazer `C-013` constar do
   ledger e **acrescentar uma linha nova** — que e, operacionalmente, a saida (2). Entao (1) ou
   nao convive com a regra, ou colapsa em (2). Nao escolho; registro que (1) como redigida nao tem
   caminho limpo;
3. **`F-02:30-31` ja traz enunciado e motivo** (*"Valor reflete variância trivial de random walk,
   não estrutura espectral"*). Se o dono for por (2), o material de uma `R-14` **ja existe
   escrito** — mas escrito contra o enunciado interpretativo de `F-02`, nao contra o de
   `REGISTRY:101` (secao 4).

## 6. Por qual saida a evidencia congelada fecha — **(2) ou (3), e o bundle nao me da como escolher**

O criterio de morte manda: sem mencao a `C-013` e sem mencao a `θ_EC`/`0.894`/`detrend linear`,
*"nenhuma retrata `C-013` e a saida e (2) ou (3) — e a escolha entre elas depende de o 0.894 estar
ou não derrubado, que é medição e não bibliografia"*. As duas condicoes se verificaram (secoes 1 e 2).

**A escolha esta fora do meu escopo (secao 3 do briefing), e alem disso o corpus congelado nao a
decide** — ele fala nos dois sentidos, na mesma semana e sobre o mesmo numero:

| fonte congelada | verbatim | direcao |
|---|---|---|
| `m2_ec_psiE.cpp:288` | `printf("  θ_EC (Σa_p/√p, ANTIGO):     0.894 (era soma ERRADA!)\n\n");` | contra `0.894` |
| `resultados_m2_ec_logdetrend_2026-05-17.md:11` | `\| **LINEAR** (μ·π(X)) \| 0.893 \| 0.68 \| Remove drift de 1ª ordem, insuficiente \|` | contra |
| `resultados_m2_ec_logdetrend_2026-05-17.md:12` | `\| **LOG** (C·ln X) \| **0.547** \| **0.39** \| ← MELHOR resultado, próximo de GRH! \|` | contra |
| `resultados_m2_ec_logdetrend_v2_2026-05-17.md:29` | `**O detrending linear (μ·π) está CORRETO.** O R²=1.000000 prova isso.` | a favor |
| `resultados_m2_ec_logdetrend_v2_2026-05-17.md:58` | `1. **O detrending linear é o CORRETO** (R²=1.0)` | a favor |
| `resultados_m2_ec_logdetrend_v2_2026-05-17.md:60` | `3. **θ_DEG* < 0.893 são ARTEFATOS** de detrending imperfeito` | a favor (e inverte o sentido de `0.547`) |
| `verify_r09_wall_resultado.md:42-43` | *"o detrend, como no R-10, faz o resíduo decair por construção"* … *"É a mesma obstrução estrutural do R-09/R-10"* | contra, por mecanismo |

Os dois documentos de **17/mai** — mesma data, mesma familia — afirmam o oposto um do outro sobre
o detrend linear. **Isso e mais forte do que "esta fora do escopo": e um negativo sobre o metodo.**
Nenhuma leitura documental adicional escolhe entre (2) e (3), porque a bibliografia esta empatada
contra si mesma. So medicao desempata.

**O que faltaria medir, e quem pode medir.** Rodar `m2_ec_fast.cpp` e `m2_ec_logdetrend*.cpp` na
mesma entrada, mesma maquina e mesma metrica, e responder: sob detrend linear em `Σa_p/√p`, `θ`
converge a `0.894`, e esse valor sobrevive ao diagnostico de variancia trivial de `C-108`? E
execucao de codigo, com ground truth e controles (papel `agente-cientifico`, tarefa propria, com
criterio de morte). **Nao e desta tarefa**, cujo objeto e o registro. Proposta em
`outbox/propostas.md`; quem cria e o revisor.

**Tentativa unica, conforme secao 9 do briefing.** A leitura decidiu as duas perguntas literais na
primeira passada e nao decidiu a clausula final. Registro a indecisao como resultado, com o motivo
acima.

## 7. O que `m2_generic_run.cpp` e `m2_ec_psiE.cpp` calculam e imprimem

`m2_generic_run.cpp` (189 linhas, curva `y²=x³+3x+5`):

- acumula `psiE`, `S1` e `S2` e imprime os tres (linhas 103-105);
- estima o limite `S1_inf = S1` no `X_max` (linha 113) e o drift `mu2 = S2/cnt` (linha 116);
- ajusta `α` por janelas para dois residuos (linhas 173-174) e imprime o quadro final com
  `θ_S1 = α+0.5` (linha 180) e `θ_S2 = α+0.5` (linha 183), rotulando
  `S1 = Σ a_p·log(p)/p [CONVERGENTE, detrend exato]` (179) e `S2 = Σ a_p/√p [detrend linear]`
  (182), ao lado de `θ_Riemann (ζ): 0.503 ± 0.019` (185) e `GRH predicts: θ = 0.500` (186).

`m2_ec_psiE.cpp` (299 linhas) imprime o diagnostico final com `θ_EC (ψ_E, CORRETO)` calculado a
partir de `th_psi` (linha 287) e, **como texto fixo no `printf`**, `θ_EC (Σa_p/√p, ANTIGO): 0.894
(era soma ERRADA!)` (linha 288). Registro a natureza da linha: `0.894` ali e **literal no
codigo-fonte**, nao valor recomputado pelo programa — o instrumento **repete** o numero para
chama-lo de errado, e nao o remede. Isso limita o quanto essa citacao pesa como medicao, e o
registro pelos dois lados e deliberado.

Nenhum dos dois arquivos contem a string `0.363` (comando: `grep -n "0.894\|0\.363" *.cpp` → um
unico acerto, `m2_ec_psiE.cpp:288`). O `0.363` de `R-10` e valor de execucao, nao literal de
codigo: **nao ha, no bundle, o output que o produziu.**

## 8. Qual documento se declara base de qual claim — e a anomalia

Verbatim, as duas primeiras linhas de cada documento de resultado:

| documento | linhas 1-2 | numero de destaque |
|---|---|---|
| `resultados_m2_ec_2026-05-14.md` | `# M₂ para Curva Elíptica — Resultados` (nao declara claim) | `θ_EC(detrended, 50M)` = `0.894`, nota *"Detrend com π(X) exato"* (linha 9) |
| `resultados_m2_ec_2026-05-16.md` | `# C-012: M₂ para L(E,s) — Resultado DEFINITIVO (16/mai/2026)` / `> Documento base para o claim C-012.` | `m2_ec_fast (Σa_p/√p, 50.8M) … **0.894** … Linear (μ·π)` (linha 47) |
| `resultados_m2_ec_logdetrend_2026-05-17.md` | `# C-013: M₂ EC Detrending Logarítmico — Resultado (17/mai/2026)` / `> Documento base para o claim C-013.` | `θ_LOG = 0.547` (linha 12); LINEAR aparece como `0.893`, *"insuficiente"* (linha 11) |
| `resultados_m2_ec_logdetrend_v2_2026-05-17.md` | `# OP-011 V2: Detrending Avançado — Resultados (17/mai/2026)` (nao declara claim) | reabilita o linear (linhas 29, 58, 60) |

**Anomalia, reportada antes de interpretada.** Esperado: o documento que se declara *"base para o
claim `C-013`"* conteria o enunciado de `C-013`. Observado: ele e o documento do detrend
**logaritmico**, seu numero de destaque e `θ_LOG = 0.547`, e o unico valor linear que ele traz e
`0.893` — **nao** `0.894` — classificado como *"insuficiente"*. O `0.894` de `REGISTRY:101`
aparece nos documentos de **14/mai** (linha 9) e **16/mai** (linha 47), este ultimo declarado base
de **`C-012`**, e a data `14/mai` da linha 101 bate com o primeiro.

Por que e estranho: o enunciado registrado de `C-013` (valor, metodo e data) rastreia para
documentos que **nao** se declaram base dele, enquanto o que se declara base dele reporta outro
metodo, outro numero, e classifica o metodo do enunciado como insuficiente.

Teste que distingue erro documental de fenomeno: comparar o output bruto das duas execucoes de
50.8M primos (14/mai e 17/mai) e ver se `0.894` e `0.893` sao a mesma medicao com arredondamento
diferente ou duas execucoes distintas. **O bundle nao traz esses outputs** —
`m2_logdetrend_results.txt` e citado em `resultados_m2_ec_logdetrend_2026-05-17.md:61` e nao esta
congelado. Lacuna de montagem, registrada, nao contornada.

**Paro aqui, e digo que toquei.** Se *"Drift residual é logarítmico"* (celula de Evidencia da
linha 101) **substitui** ou **convive** com `0.894` e exatamente a pergunta de `T-049`
(`criterio_de_morte` dela, no bundle). **Nao a decido.** Registro so o fato bibliografico de qual
documento se declara base de que, que o criterio de aceitacao 4 pede.

## 9. Avaliacao da varredura do montador (secao 6 do briefing)

**Confirmo os dois negativos que me competem, por leitura propria e independente:** `C-013`,
`θ_EC`, `0.894` e `detrend` dao **0** nos dois ledgers. Minha busca e a dele coincidem, e a minha
nao herdou a lista dele — refiz termo a termo.

**O metodo sustenta o negativo? Parcialmente, e o limite que mais pesa nao e o que ele destaca.**

- **limite 1 (grafia nao prevista): pesa pouco aqui.** O universo e 22 + 22 linhas, e eu **li as
  44 inteiras**, nao so busquei nelas. Grafia alternativa nao escapa de leitura integral. Esse
  limite seria serio numa varredura de 8.076 arquivos, nao neste recorte;
- **limite 3 (sinonimo semantico): e o unico que realmente pesava, e esta fechado** — pela leitura
  dos 13 enunciados (secao 2), nao pela busca. Foi o que o criterio de morte mandou fazer, e e o
  que transforma o negativo de string em negativo de conteudo;
- **limite 2 (`brain.db` nao aberto): irrelevante para esta pergunta, e concordo em deixa-lo
  aberto.** Ele e regenerado do `REGISTRY`; se divergir, o defeito e de regeneracao, nao de
  retratacao.

**O que ainda faltaria, e que nenhum dos tres limites nomeia:** a varredura cobre os **dois
ledgers** e o **repositorio por string**, mas a pergunta *"existe retratacao registrada de
`C-013`?"* tem uma terceira forma — **retratacao declarada fora do ledger**, com enunciado e
motivo, sem `R-NN`. Ela existe, esta no bundle, e nenhuma das duas varreduras a classificaria como
retratacao: `F-02:30-31` (secao 5). O negativo *"nenhuma das 13 retrata `C-013`"* continua valido;
o que ele **nao** cobre e que a afirmacao de retratacao vive em outro lugar, sem numero. Essa e a
lacuna que eu acrescentaria a secao 6, e e o motivo pelo qual a saida (3) custa mais do que
`OP-053` estima.

**Onde o briefing subestima o proprio achado, e contradigo:** a secao 6 diz que contagem igual nos
dois ledgers *"e consistente com serem duas copias do mesmo ledger"*. E consistente, mas o texto
**difere em 8 das 13** (secao 3), e a evidencia de `R-12` documenta um periodo de dessincronia. As
duas copias sao mantidas **independentemente**, nao espelhadas. Isso nao muda resposta nenhuma
desta tarefa e nao reprova a varredura — mas quem citar "o ledger" precisa dizer **qual**.

## 10. Oportunidade roteada — `OP-118`

Chegou por `papel_alvo: agente-cientifico`. Li. **Nao morde esta ordem, e a razao e estrutural:**
`OP-118` mede poder de modelo nulo, e `T-045` nao propoe estatistica candidata, nao roda nulo e
nao produz permutacao nenhuma — nao ha fracao de fechamento a reportar. Concordo com a secao 8 do
briefing: a ausencia de modelo nulo aqui e correta, nao lacuna. Registro a leitura para que a rota
nao pareca silenciosa.

## 11. O que medi, o que nao medi, e o limite do que afirmo

**Medi** (tudo contra `bundle/arquivos/`, com digest conferido):

1. `R-10` nao menciona `C-013` em campo nenhum, nas duas copias, e retrata `θ_S1` (`0.363`, soma
   `Σ a_p·log(p)/p`), nao `θ_S2` (`Σa_p/√p`, detrend linear);
2. nenhuma das 13 menciona `θ_EC`, `0.894` ou `detrend linear`, nem por string nem por enunciado;
3. as duas copias concordam em substancia e divergem em texto em 8 das 13; `R-09` e `R-10` estao
   entre as que **nao** divergem (so a data muda de formato);
4. as tres redacoes do enunciado de `C-013` sao, na verdade, **duas**: a de `REGISTRY:101` (= a de
   `OP-053`), que e uma medicao, e a de `F-02:30`, que e uma interpretacao;
5. a retratacao de `C-013` e afirmada em **tres** lugares (`REGISTRY:22`, `F-02:7`, `F-02:30`) e
   registrada em **zero**;
6. o que cada `.cpp` calcula e imprime, com linha;
7. qual documento de resultado se declara base de qual claim, com linha — e a anomalia da secao 8.

**Nao medi, e nao afirmo:**

- se `0.894` esta cientificamente derrubado. **Nao rodei nada.** Ausencia de retratacao registrada
  **nao** e evidencia de que o valor esta certo, e o inverso tambem nao vale;
- se `C-108`, verificado ate `X = 10⁶`, autoriza retratar claims medidos a `10⁸`–`10⁹`;
- a pergunta de `T-049` (a Evidencia da linha 101 substitui ou convive com `0.894`) — toquei na
  secao 8 e parei;
- a escolha A/B/C de `T-033` secao 3.8 — e do dono, pendente desde 14/ago;
- qualquer coisa sobre a duplicata dos `.cpp` em `obsidian/labs/…/codigo/`: o bundle me deu um lado
  so (secao 11 do briefing);
- contagem de onde `θ_EC`/`0.894` aparecem no repositorio: **o bundle nao me deu esse universo**.
  Os numeros da secao 6 do briefing (570/137, 368/113, 184/101) sao medicao do montador, com os
  limites que ela declara, e eu nao os reproduzi.

**Limites do que afirmo:**

- **e retrato datado.** O `REGISTRY.md` congelado e de 2026-08-16 e o legado tem autocommit
  (`OP-113`). Nao afirmo nada sobre o estado **atual** do arquivo;
- **nao promovo, nao retrato, nao reclassifico, nao escrevo em `obsidian/`.** Nenhum estado de
  `C-012`, `C-013`, `R-10` ou `C-108` foi tocado. As tres saidas de `OP-053` sao edicoes no legado
  e sao ato do dono;
- **nao acuso.** O que se conclui e que **o registro falta** — nao que alguem fabricou retratacao.
  A leitura mais economica e prosaica: `R-09` e `R-10` nasceram no mesmo dia, do mesmo programa, e
  o resumo da linha 22 emparelhou dois claims com duas retratacoes sem que a segunda ligacao
  existisse no ledger. Isso e hipotese minha, nao medicao;
- **`passou` significa so** que a execucao satisfez o criterio pre-registrado. Nao e hipotese
  provada nem claim confirmado.

## 12. Escritas

`research/tarefas/T-045/outbox/resultado.md` e `research/tarefas/T-045/outbox/propostas.md`.
Nada fora da `outbox/`.
