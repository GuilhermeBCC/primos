---
id: T-066.resultado
tipo_documento: estudo.relatorio
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-20
atualizado_em: 2026-12-10
tarefa_id: T-066
papel: agente-cientifico
ator: agente-1
tipo_enunciado: investigacao.medicao
rigor: R2
estado_execucao: passou
desenho_estudo: leitura_de_corpus_congelado
---

# T-066 — as oito linhas do passivo de T-055 têm consumidor existente e não escrito?

## 0. Veredito, na primeira linha

**Sob as duas escolhas de regra declaradas na §0.1 (nível da passagem e consumo raso não
conta), o critério de morte pré-registrado NÃO dispara: 2 das 8 linhas têm consumidor
REALIZADO achado trivialmente, e 3 das 8 se o consumo PLANEJADO contar.** Os dois números caem
dentro do intervalo de sucesso `[1, 5]` da §2. Sem a segunda escolha (consumo raso contado), o
realizado é **4** e, com o planejado, **5** — ainda dentro de `[1, 5]`. O que sobrevive sem
condição é só isto: **o critério de morte não dispara na leitura realizada sob nenhuma das
combinações de regra examinadas** (máximo 5 de 8, §0.1). Se o defeito predominante das oito é
ou não de redação **depende da regra escolhida** e esta entrega não o afirma como conclusão do
corpus: sob a regra escolhida (2 de 8) a maioria não tem consumidor realizado achado; sem
consumo raso (4 de 8) fica em metade.

`estado_execucao: passou` no sentido do papel §8 — a execução satisfez o critério de
**sucesso** pré-registrado (≤5). Isso não é hipótese apoiada nem claim: a predição da §2 era
cair **fora** de `[1, 5]`, e ela **não** se realizou.

**Esta seção substitui o veredito `6/8 → dispara` da versão de 2026-08-20**, executada por
`agente-2`. A recontagem é o menor conserto nomeado pelos achados 1, 2, 3 e 5 de `RC-T-066`
(`agente-3`), sob o reescopo vinculante do evento 000010. Nenhum artefato do corpus foi
reaberto, nenhum experimento novo foi rodado, `varredura.js` não foi reexecutado, e as
medições mecânicas das §3, §4, §7 e §9 seguem inteiras e inalteradas — inclusive os 93 hashes,
os 372 acertos congelados e os dois negativos medidos.

### 0.1 A regra de nível de aplicação, declarada antes da recontagem

**Escolha: as exclusões (a), (b) e (c) da §1.1 valem no nível da PASSAGEM, não do documento.**
Uma passagem é julgada pelo que ela própria faz com o dado, dentro da janela de ±3 linhas que
T2 já define — não pelo gênero do arquivo que a hospeda.

Duas razões, e as duas são de coerência interna e não de preferência:

1. é o nível que a §5.5 **já** aplicou, ao rejeitar `17_fatos.md:377` (*"R_crivo = -0.034:
   ERRATA"*) pela exclusão (c) sem que `17_fatos.md` seja um documento de errata. Escolher o
   nível do documento obrigaria a reverter essa rejeição, e reabrir passagens que o reescopo
   proíbe reabrir;
2. K2, K3 e T2 são todos testes **de passagem** (§1.2, verbatim: *"a decisão cabe na
   passagem"*). Aplicar as exclusões no nível do documento misturaria dois níveis dentro de um
   único critério — que é exatamente o defeito que `RC-T-066` mediu.

**Segunda escolha de regra, declarada aqui porque decide linhas — consumo RASO não conta.**
Passagem cujo único consumo é ser parcela de um agregado que ele próprio não tem consumidor
(`C-045`, §5.6) é tratada como não-consumidor. **Esta escolha NÃO está no pré-registro da §1**
(`awk -v a=105 -v b=162 'NR>=a && NR<b && /raso/' outbox/resultado.md | wc -l` → `0`, com `a`
e `b` as linhas dos títulos `## 1.` e `## 2.` desta versão; controle positivo
`/exclusão declarada/` na mesma faixa → `1`; o parecer `RC-T-066-r2` e o integrador, no evento
de devolução, mediram o mesmo `0` sobre a versão anterior): ela entrou na recontagem depois de os resultados serem conhecidos. Foi aplicada
simetricamente às oito, mas aplicar simetricamente não a torna pré-registrada. Ela decide
`C-043` (única razão que sobra, §5.5) e a rota 4 de `C-040` (§5.4).

**Realizado com e sem a segunda escolha** (só passos já nomeados na entrega e em `RC-T-066`;
nenhuma passagem nova aberta):

| (a)/(c) no nível de | consumo raso | realizado | + planejado (`C-050`) |
|---|---|:-:|:-:|
| passagem (§0.1) | não conta (escolhido) | **2** (`C-013`, `C-021`) | 3 |
| passagem | conta | 4 (+`C-040` e `C-043`, via `analise_claims_fronteiras.md:93`) | 5 |
| documento | conta | 5 (+`C-078`: `REGISTRY.md` não é documento de errata) | 6 |

Com o achado 4 de `RC-T-066` (`C-013`), cada célula cai 1. A última linha chega a 6 sem mistura
de níveis, e por isso a §0.2 não diz mais que o 6 exige mistura.

**A regra vale para as oito linhas, sem exceção.** A §5 nomeia, para cada uma, o passo em que
ela decide.

### 0.2 As linhas contestáveis, e o passo de cada uma

A versão anterior dizia *"a contagem é sensível a uma única linha"*. Não é. Medido contra as
passagens já citadas na entrega e em `RC-T-066` — nenhuma passagem nova foi aberta —, **cinco**
linhas são contestáveis, e o passo de cada uma é nomeável:

| linha | passo que decide, sob a §0.1 | se o passo virar | efeito na contagem realizada |
|---|---|---|:-:|
| `C-040` | `m2_ec_logdetrend.cpp:294` é `printf` de constante rotulada `(referencia)`: exibir o dado, exclusão (a) | contar exibição como uso | **+1** |
| `C-078` | a frase de `REGISTRY.md:130` vive dentro do bloco de errata aberto por *"NÚMERO NÃO REGENERA — retratação pendente de rito por `OP-105`"*: exclusão (c) | contar errata como consumo | **+1** |
| `C-043` | o consumo é ser 1 de 6 parcelas de `C-045`, que ela própria não tem consumidor (§5.6): consumo raso | aceitar consumo por agregado | **+1** |
| `C-050` | `ROADMAP.md:28` (`OP-028`) é plano com critério de sucesso no futuro e sem nota de status datada | contar consumo planejado | **+1**, e já reportado à parte na §5 |
| `C-013` | `resultados_m2_ec_2026-05-16.md:61` prediz a partir do `0.894`; o achado 4 de `RC-T-066` (`menor`) observa que a linha 45 do **mesmo** arquivo produz o número | aceitar o achado 4 | **−1** |

A faixa defensável vai de **1** a **6**. O `6` é alcançável de duas formas: pela combinação que
a versão de 2026-08-20 usou — as quatro primeiras contadas a favor e o achado 4 desconsiderado,
mistura de níveis que `RC-T-066` derrubou — **e** pela combinação coerente, sem mistura, "nível
do documento + consumo raso conta + planejado conta" (tabela da §0.1; `RC-T-066-r2`, achado 1).
O achado 4 é `menor`, o reescopo do evento 000010 o deixa **fora** desta rodada, e por isso
`C-013` segue contado.

## 1. O teste operacional, e quando foi fixado

As Instruções mandam declarar, **antes de abrir o primeiro artefato**, o que significam
`consumidor` e `trivialmente`, e não mudar depois. Segue o que foi fixado, e depois o limite
honesto do que disso é auditável.

### 1.1 `consumidor` — três condições, todas necessárias

Uma passagem de artefato é **consumidor da linha `C-NNN`** quando vale K1 **e** K2 **e** K3:

- **K1 — nomeia o dado.** A passagem contém o ID `C-NNN` **ou** o termo/valor técnico exato da
  célula Claim/Evidência daquela linha (`0.894`, `-0.034`, `0.503`, `k(k-1)/((k-2)(k-3))`,
  `Poisson × S₂`, `P7`, …). Tema não conta;
- **K2 — usa o dado a jusante.** A passagem **deriva, prediz, calibra, compara-contra ou
  condiciona** algo *distinto do próprio dado*, tendo o dado como insumo; ou nomeia teorema,
  passo de prova, seção de preprint, ID de claim ou artefato que faz isso. **Não** contam,
  por exclusão declarada:
  - **(a) produzir/reportar** o dado — script que o calcula, tabela de resultado que o exibe.
    Essa é a pergunta que `AUD-REGISTRY-79` já respondeu, e as Instruções mandam não remedi-la;
  - **(b) repetir** a própria frase do claim em resumo, índice, `TIMELINE`, front matter de
    fronteira ou linha de status;
  - **(c) documentos cujo objeto é o registro em si** — errata, auditoria, `OP-NNN`, parecer,
    entrega deste fluxo, a própria `T-055`. Sem essa exclusão toda linha teria "consumidor"
    (a tarefa que a mede) e o critério de morte seria vazio por construção;
- **K3 — o consumidor é localizável.** Nomeável como `arquivo:linha`, seção, ou ID de claim.
  Vale o localizador, não a área temática — o vocabulário é o da prática (a) de `T-055` §6.1,
  usado de propósito para que esta contagem seja comparável com a dela.

### 1.2 `trivialmente` — uma consulta e uma leitura

O consumidor é **achado trivialmente** quando as duas valem:

- **T1 — uma consulta mecânica basta.** Uma única busca literal, sobre `bundle/arquivos/`, por
  um dos termos de K1 já devolve a passagem. Sem cadeia de buscas, sem seguir referência para
  descobrir o que buscar em seguida;
- **T2 — a decisão cabe na passagem.** Lendo a linha casada mais ±3 linhas de contexto, K1, K2
  e K3 se decidem ali. É permitido **um** salto para a própria linha do `REGISTRY` congelado —
  ela é insumo desta tarefa, não artefato a descobrir. Dois ou mais documentos de cadeia:
  consumidor **não-trivial**.

O par (T1, T2) é o que o critério pré-registrado conta. Consumidor que exija cadeia entra na
tabela marcado `nao-trivial` e **fora** do numerador de 6/8.

### 1.3 O limite auditável desta pré-registração — declarado, não calado

A parte de K1 que é **verificável quanto à ordem** é a tabela `CONSULTAS` de
`outbox/codigo/varredura.js`: os termos de busca foram escritos antes de qualquer artefato
candidato ser aberto, e estão congelados no script entregue. **K2, K3, T1 e T2 estão escritos
aqui e o leitor tem de me tomar pela palavra quanto ao instante em que foram fixados** — a
outbox não tem onde carimbar uma declaração antes da entrega. Isso é limite conhecido do rito,
não zelo retórico, e vai como proposta de oportunidade na `propostas.md`.

Ordem real de leitura, para que o crítico afira: (1) `DESPERTAR.md`, papel, `bundle/tarefa.md`,
`bundle/instrucoes.md`, `bundle/manifesto.md`, `bundle/prova-contexto.md`; (2) `REGISTRY.md`
linhas 95-180 e `T-055/outbox/resultado.md` — **os dois são o insumo da tarefa**, a lista das
oito e o texto das células; (3) o script; (4) só então os artefatos candidatos.

## 2. Hipótese pré-registrada

- **Hipótese:** se as oito linhas são defeito de **redação**, então para a maioria delas existe
  no corpus congelado uma passagem que usa o dado a jusante e que a linha não nomeia,
  **porque** o gate de entrada do `REGISTRY` cobra a fonte que **gera** o número e nunca cobrou
  quem o **consome** — o produtor fica escrito e o consumidor fica implícito;
- **Predição:** ao aplicar K1∧K2∧K3 com T1∧T2 sobre `bundle/arquivos/`, o número de linhas com
  consumidor trivial cai fora do intervalo `[1, 5]` se a hipótese valer;
- **Critério de sucesso (da tarefa):** ≤5 das 8 com consumidor trivial — o passivo é de dado
  inerte e a prática (a) mira o alvo certo;
- **Critério de morte (pré-registrado na `tarefa.md`, front matter, verbatim):** *"falha se para
  6 ou mais das 8 um consumidor for achado trivialmente nos artefatos, porque entao o defeito e
  de redacao e nao de dado inerte, e a pratica (a) proposta por T-055 estaria mirando o alvo
  errado"*;
- **Rigor pretendido:** R2.

**Modelo nulo:** as Instruções, seção *"Modelo nulo e critério de morte"*, declaram que a
exigência de ≥1 modelo nulo não se aplica — T-066 mede presença/ausência em corpus congelado,
não ajusta curva nem produz estatística candidata. **Concordo, e acrescento o controle que
cabia:** o risco real aqui não é sinal espúrio, é **negativo falso por recorte de busca**
(`OP-074`, `OP-093`, `OP-253`). O controle está na §4.

## 3. Ground truth — o instrumento se confere antes de produzir

O papel §3 manda o programa conferir tabela conhecida **na saída**. Aqui não há tabela
numérica; o análogo exato é: *a varredura só vale se os bytes varridos forem os bytes provados*.

`node outbox/codigo/varredura.js`, Parte A, sobre as 93 linhas com `sha256` da tabela *Fontes
incorporadas* de `bundle/prova-contexto.md`:

```
fontes com sha256 na tabela: 93
conferem: 93   divergem: 0   ausentes: 0
arquivos varridos em bundle/arquivos/: 93
```

**93 de 93 conferem**, byte a byte, e o número de arquivos varridos é igual ao número de fontes
provadas — nenhum arquivo entrou na varredura sem hash e nenhuma fonte provada ficou de fora.
Divergência aqui invalidaria toda a Parte B; não houve.

Saída bruta completa: `outbox/tabelas/saida_varredura.txt` (Partes A-D).

## 4. Controle de negativo falso

Duas linhas saíram **sem** consumidor na varredura estreita. Negativo por recorte é o defeito
que `OP-074`, `OP-093` e `OP-253` mediram três vezes, e por isso as duas foram varridas de novo
com um conjunto de termos **deliberadamente mais largo, incluindo tema** (Parte C do script):

| linha | termos largos | acertos largos | arquivos | sobreviveu ao controle? |
|---|---|---:|---:|---|
| `C-020` | `Ressonador`, `SAT`, `UNSAT`, `Jacobsthal`, `K_crit`, `NP×CM`, `frentes`, `Transição de Fase` (+ sem acento) | **197** | 30 | **sim** — nenhum dos 197 satisfaz K2 |
| `C-045` | `equival`, `RH validad`, `sem violaç`, `Framework Condicional`, `Compilação de testes` (+ sem acento) | **59** | 26 | **sim** — nenhum dos 59 satisfaz K2 |

Os dois negativos são **medidos**, não "não encontrados". As passagens largas são todas de
classe (a) produzir, (b) repetir o rótulo ou (c) documento sobre o registro.

## 5. Resultado — as oito linhas, uma a uma, sob a regra da §0.1

Legenda: **C_r** = consumidor **realizado** (o consumo está registrado como feito); **C_p** =
consumidor **planejado** (K2 passa, mas o passo é futuro); **T** = trivial por T1∧T2. A coluna
*localizador* é o consumidor avaliado, não o produtor. `C_r` e `C_p` são mutuamente exclusivas
por construção: uma linha entra em uma das duas, ou em nenhuma.

| # | linha | C_r | C_p | T | localizador avaliado | o que ele faz com o dado, e o passo que decide |
|---|---|:-:|:-:|:-:|---|---|
| 1 | `C-013` | ✅ | — | ✅ | `resultados_m2_ec_2026-05-16.md:61` | insumo de predição (`θ_raw = 0.918, θ_linear = 0.894 → θ_log previsto ≈ 0.5-0.6`): a passagem **deriva**, não exibe. §5.1 |
| 2 | `C-020` | ❌ | ❌ | — | — | negativo **medido**: 197 acertos largos, nenhum satisfaz K2. §4, §5.2 |
| 3 | `C-021` | ✅ | — | ✅ | `LOG_DE_PESQUISA.md:291` | dicionário de tradução de 7 teoremas em artefato executável já criado: a passagem **usa**. §5.3 |
| 4 | `C-040` | ❌ | ❌ | — | `m2_ec_logdetrend.cpp:294`; `m2_ec_fast.cpp:299`; `resultados_m2_ec_logdetrend_2026-05-17.md:14`; `analise_claims_fronteiras.md:93` | os três primeiros **exibem** a constante rotulada `(referencia)` — exclusão (a) na passagem; o quarto é a mesma parcela rasa de `C-043`. §5.4 |
| 5 | `C-043` | ❌ | ❌ | — | `analise_claims_fronteiras.md:93`; `17_fatos.md:377`; `revisao_completa.md:203` | 1 de 6 parcelas de `C-045`, que não tem consumidor (consumo raso); as outras duas são errata — exclusão (c) na passagem. §5.5 |
| 6 | `C-045` | ❌ | ❌ | — | — | negativo **medido**: 59 acertos largos, nenhum satisfaz K2. §4, §5.6 |
| 7 | `C-050` | ❌ | ✅ | ✅ | `ROADMAP.md:28` (`OP-028`) | integra `C-050/C-051` com `S₂(d)`: K1-K3 e T1-T2 passam, mas o passo é **plano**, com critério de sucesso no futuro e sem nota de status datada. §5.7 |
| 8 | `C-078` | ❌ | ❌ | — | `REGISTRY.md:130` (`C-081`) | a frase vive **dentro do bloco de errata** de `C-081` (*"NÚMERO NÃO REGENERA"*) — exclusão (c) na passagem. §5.8 |

**Agregado, nas duas leituras que o achado 3 obriga a separar:**

- **consumo realizado e trivial: 2 de 8** — `C-013`, `C-021`;
- **consumo realizado + planejado: 3 de 8** — as duas acima, mais `C-050`.

**Sob qualquer das duas leituras o total cai dentro de `[1, 5]` e o critério de morte
pré-registrado NÃO dispara.** A versão de 2026-08-20 reportava `6/8` e o critério disparando; a
diferença inteira está nas linhas 4, 5, 7 e 8 da tabela acima, e cada uma tem o passo escrito.

As seis que não entram em `C_r` **não são a mesma coisa**, e a §10 as separa em três formas:
duas com **negativo medido** (`C-020`, `C-045`), três com **localizador que existe e falha K2**
sob a §0.1 (`C-040`, `C-043`, `C-078`), e uma com **consumo planejado** (`C-050`). Colapsar as
três formas num único número é parte do que `RC-T-066` mediu.

### 5.1 `C-013` — o 0.894 é insumo de uma predição que virou o experimento seguinte

`resultados_m2_ec_2026-05-16.md:61` escreve `θ_raw = 0.918, θ_linear = 0.894 → θ_log previsto
≈ 0.5-0.6`. O `0.894` não é reportado ali: é **operando** de uma predição sobre um método que
ainda não tinha rodado. As linhas 50-53 do mesmo arquivo transformam isso em plano
(*"Para fechar θ → 0.5, é necessário: 1. Detrending de 2ª ordem…"*), e o experimento predito
existe: `resultados_m2_ec_logdetrend_2026-05-17.md`, que mede `LOG = 0.547`. K1 por `0.894`
exato, K2 por predição derivada, K3 por `arquivo:linha`. T1: um grep por `0.894`. T2: a linha
61 decide sozinha.

Sob a regra da §0.1 a linha 61 decide por si, e derivar não é exibir: a linha conta como consumo
**realizado**. O achado 4 de `RC-T-066` — que a linha 45 do mesmo arquivo é a tabela que
**produz** o `0.894` — é `menor` e está **fora** do reescopo do evento 000010: não foi tratado
nesta rodada e segue de pé como achado aberto. Ele é a única rota conhecida para `C-013` cair, e
está registrado como tal na §0.2.

### 5.2 `C-020` — negativo medido, e o mais forte dos dois

A linha diz *"Lei Ressonador **governa** SAT→UNSAT"*, evidência *"3 frentes unificadas"*. Tudo
que a varredura alcança é **produtor** (`np_cm_transition.cpp`, e o resultado datado de 15/mai),
**repetição** (`F-03:19`, `F-03:23-24`, `resultados_np_cm_transition_2026-05-15.md:11` e `:106`)
ou **documento sobre o registro** (`T-009`, `OP-007`, `OP-018`, `AUD-REGISTRY-79`).

A medição que fecha o ponto — `grep -c` sobre os **6 arquivos textuais** da pasta de pesquisa da
própria fronteira F-03, `legacy/brain/pesquisas/complexidade_np_bacias_crt/`:

| arquivo | `Ressonador` | `C-020` |
|---|---:|---:|
| `C-021_isomorfismo_crivo_clique.md` | 0 | 0 |
| `LOG_PESQUISA.md` | 0 | 0 |
| `README.md` | 0 | 0 |
| `RESUMO.md` | 0 | 0 |
| `ROADMAP_PROXIMOS_PASSOS.md` | 0 | 0 |
| `draft_artigo_fase1.tex` | 0 | 0 |

**Zero de 6, nos dois termos** — incluindo o rascunho de artigo, que é a forma de consumidor
que a prática (a) aceita por nome. A linha de pesquisa que C-020 declara unificar trabalha
inteira sobre `K_crit ≈ 0.43·π(B)²` e Jacobsthal, e **nunca invoca a Lei do Ressonador**.
Comandos, de `bundle/arquivos/`:
`grep -c Ressonador legacy/brain/pesquisas/complexidade_np_bacias_crt/*` e o mesmo com `C-020`.

**Inalterado pela recontagem.** A regra da §0.1 não toca em negativo medido: não há passagem
candidata a classificar.

### 5.3 `C-021` — o consumidor é um artefato executável a jusante

`legacy/labs_archive/ramsey_paley_clique/LOG_DE_PESQUISA.md:291`: *"Criação de
`prime_theorems_translated.cpp` e `prime_theorems_refined.cpp` — tradução e teste computacional
de teoremas famosos via dicionário C-021 + Ihara Zeta, validados em 6 Grafos de Paley"*. O
isomorfismo é usado **como dicionário de tradução**, que é uso a jusante em sentido estrito.
Reforços independentes, mesma varredura: `:285` (*"como previsto pelo C-021 (curvatura > 1)"*
explicando a taxa de troca 2:1 medida), `:288`, e `ISOMORFISMO_PRIMO_CLIQUE.md:396`
(*"Este desvio é exatamente a **curvatura** do C-021"*, aplicado ao desvio de 30% de triplas
coprimas). K1 pelo ID, K2 por uso, K3 por `arquivo:linha` **e** por artefato nomeado.

Sob a §0.1 nada muda: a passagem `:291` registra criação de artefato **já feita**, e não é
exibição do dado nem documento cujo objeto seja o registro. Consumo **realizado**.

### 5.4 `C-040` — cai por (a): os três localizadores exibem o `0.503`, e onde o programa compara, compara com `0.5`

A versão de 2026-08-20 marcava esta linha ✅/✅, sem ressalva, e descrevia o `0.503` como *"a
régua contra a qual θ_EC é lido"*. Sob a regra da §0.1 ela **cai**, e o passo é o mesmo em cada
um dos localizadores já citados na entrega e em `RC-T-066`:

- `m2_ec_logdetrend.cpp:294` — o `printf` que imprime o par `theta_Riemann  0.503` seguido do
  rótulo literal `(referencia)`. O `0.503` é literal dentro do `printf`: não entra em expressão,
  condicional ou ajuste. Imprimir uma constante rotulada é **exibir**, que a exclusão (a) recusa
  verbatim (*"tabela de resultado que o exibe"*);
- `m2_ec_fast.cpp:299` — linha de moldura impressa (`θ_Riemann (ψ-x, ζ(s)): 0.503 ± 0.019`),
  também exibição. Onde o mesmo programa **de fato** compara, `m2_ec_fast.cpp:303`, o valor
  comparado é `0.5` — o valor teórico de GRH —, e **não** `0.503`: ali K1 nem chega a passar;
- `resultados_m2_ec_logdetrend_2026-05-17.md:14` — a linha de tabela
  `| θ_Riemann (ref) | 0.503 | — | Referência ζ(s) |`, exclusão (a); e a única frase do documento
  que compara alguma coisa, a linha 18, compara com `0.5`.

A quarta rota é a que fecha a simetria: `analise_claims_fronteiras.md:93` é a **mesma passagem**
que sustentava `C-043` (§5.5, §5.6) — ser uma das seis parcelas do agregado `C-045`. A §5.5 já
chamava essa forma de *"consumo raso"*, porque `C-045` é ela própria uma linha **sem** consumidor.
Sob a §0.1 o argumento vale igual para as duas linhas, e as duas caem pelo mesmo passo.

Esta é a correção do achado 1 de `RC-T-066`. Todas as passagens acima já estavam citadas na
entrega ou no parecer; nenhum byte do corpus foi reaberto para escrevê-la.

### 5.5 `C-043` — cai, e pelas mesmas duas regras que derrubam `C-040` e `C-078`

Único localizador de consumo: `analise_claims_fronteiras.md:93` — *"6 equivalências validadas:
θ_Riemann ≈ 0.503, Nicolas 50.8M primos, 100K zeros Odlyzko, **R_crivo GUE**, 4 Leis
Termodinâmicas Primorial."*

O passo que faria disso consumidor: *"6 equivalências validadas"* é o enunciado de `C-045`; logo
`C-045` — **ID de claim**, forma de consumidor que a prática (a) aceita por nome — dependeria do
dado de `C-043` como uma de suas seis parcelas. É um salto, e é o salto que T2 permite (para a
linha congelada do `REGISTRY`, insumo da tarefa).

**Sob a regra da §0.1 as três razões para rejeitar valem, e `C-043` não conta:**

1. a passagem nomeia `R_crivo GUE`, **não** o valor `-0.034`. K1 passa pelo termo, não pelo número;
2. `C-045` é ela própria uma das duas linhas **sem** consumidor (§5.6): consumo por um agregado
   que ninguém consome é consumo raso;
3. o corpus carrega **errata contra o valor**: `17_fatos.md:377` (*"R_crivo = -0.034: ERRATA"*)
   e `revisao_completa.md:203` (*"Fit com 10 pts dá L=+0.034 (positivo!)"*). Pela exclusão (c)
   aplicada **na passagem**, errata não conta como consumidor — e também não conta a favor da linha.

Nada em `17_fatos.md` ou `revisao_completa.md` deriva algo do `-0.034`: o item 7 do longo prazo,
`17_fatos.md:329`, é **pergunta em aberto** (*"A constante -0.034 tem interpretação analítica?"*),
não consumo.

**O que mudou nesta rodada: `C-043` passa de contada-com-ressalva a não contada.** Na versão de
2026-08-20 ela estava dentro do `6`, marcada com ressalva (`git show 206b62b5:research/tarefas/T-066/outbox/resultado.md`,
linhas 28-29: a rejeição faz a contagem cair para 5); aqui cai pela razão 2, consumo raso, que
é a segunda escolha de regra da §0.1 e não está no pré-registro. A regra vale nos dois sentidos:
a razão 3 é a exclusão
(c) na passagem, e é a mesma que derruba `C-078` (§5.8); a razão 2 é o consumo raso, e é a mesma
que derruba a quarta rota de `C-040` (§5.4). A regra vale nos dois sentidos, como `RC-T-066`
exigiu, e nenhuma das três linhas foi tratada com rigor diferente das outras duas.

### 5.6 `C-045` — negativo medido

59 acertos largos em 26 arquivos, e todos de classe (a)/(b)/(c). Os dois mais próximos de
consumo, e por que não são:

- `analise_claims_fronteiras.md:255` — *"**Ponte para F-05**: Os 6 equivalências RH validadas
  ganham um novo pilar — zeros de L(E,s) via Hecke"*. O dado é o objeto que **recebe** um sétimo
  pilar; nada é derivado dele. Acrescentar a um conjunto não é usá-lo;
- `analise_claims_fronteiras.md:93` — **decompõe** o agregado (diz *quais* são as seis). É a
  passagem que a versão anterior usava para dar consumidor a `C-043` **e** a `C-040`, e é
  produção do lado de `C-045`. Sob a §0.1 ela não dá consumidor a nenhuma das duas (§5.4, §5.5).

O restante é repetição do rótulo em `F-05:15`, `F-05:24`, `REGISTRY:48`, `INDEX:37`,
`TIMELINE:19`, `17_fatos.md:342` e `:433`, `revisao_completa.md:11` e `:256`.

**Inalterado pela recontagem** quanto ao próprio `C-045`: segue sem consumidor, e agora também
sem servir de consumidor a terceiros.

### 5.7 `C-050` — K2 passa, mas o consumo é **planejado**, não realizado

`ROADMAP.md:28`, item `OP-028`: *"Σ²(L) ajustado ao modelo **Poisson × S₂** sem parâmetro
livre … Consolidação, não frente nova. **Integra pair correlation S₂(d) (C-033) com as bacias
compostas (C-050/C-051)**. Sucesso: resíduo sem tendência (§35) → modelo fechado, publicável
como 'estatística de gaps não é GUE'"*. K1 por `C-050` e por `Poisson × S₂`; K2 por insumo de um
passo com critério de sucesso declarado; K3 por `ROADMAP.md:28` e pelo ID `OP-028`. **Nada disso
caiu**, e a linha não sai da tabela: ela muda de coluna.

O que cai é a moldura. A versão anterior chamou este de *"o caso mais limpo dos seis"* e escreveu
que *"o consumidor existe, está datado"*. Lendo a linha: o que está datado é o registro do
**plano** (origem *"doc planejamento 13/jul"*), e o critério de sucesso está no futuro. Não há
registro de execução na linha, e itens vizinhos que **foram** despachados carregam nota de status
datada — `OP-024` carrega três — enquanto `OP-028` não carrega nenhuma.

O título da tarefa pede consumidor **existente**. K1-K3 e T1-T2, como pré-registrados, **não
decidem** se um passo planejado conta: a lacuna é da pré-registração, não do corpus, e resolvê-la
por leitura seria mudar o critério depois de aceito (papel §10). Por isso `C-050` entra em `C_p`,
sai de `C_r`, e a §5 reporta as **duas** contagens em vez de escolher por conta própria. Esta é a
correção do achado 3 de `RC-T-066`.

Duas coisas seguem de pé e não mudam: congelar o `ROADMAP.md` de 119.992 B na montagem foi o que
evitou um negativo falso aqui; e `draft_artigo_fase1.tex` **não** é rota alternativa — a
`bibitem{BaciasCompostasCRT}` da linha 207 tem **0** `cite` no corpo (A7.3).

### 5.8 `C-078` — o único localizador é uma passagem de errata, e cai por (c)

`REGISTRY.md:130` é a linha de `C-081`, e a frase que a versão anterior citou — *"O 1.17 vem da
tabela P7 de `pattern_search.js` (**evidência de C-078**)"* — vive **dentro do bloco de errata**
dessa linha, aberto por *"⚠️ **NÚMERO NÃO REGENERA — retratação pendente de rito por `OP-105`.**"*.
O bloco segue explicando que o script citado *"usa 8 primos e mede tempo de swap, não a razão"*,
que o rótulo é *"falso por citação"*, e que a fonte é `MED-C081-omega-exato-ate-1493.md`. A
citação da versão anterior parava exatamente antes do contexto que a qualifica; aqui ela vai com
o marcador de errata visível, como `RC-T-066` pediu.

**O uso existiu.** A frase mostra que `C-081` **usou** a tabela P7 de `C-078` para produzir o
`1.17`; a errata desfaz o resultado, não o fato do uso, e dado consumido, mesmo mal, não é
inerte (`RC-T-066-r2`, achado 3). A linha cai por **regra** — a exclusão (c) na passagem —, e
não por ausência de uso: no nível do documento ela contaria como realizada (tabela da §0.1).

Duas razões, e sob a §0.1 basta a primeira:

1. **exclusão (c), na passagem** — *"documentos cujo objeto é o registro em si — errata,
   auditoria, `OP-NNN`, parecer"*. A passagem é errata e cita `OP-105` no próprio texto. É
   exatamente a leitura que rejeitou `17_fatos.md:377` para `C-043` (§5.5, razão 3);
2. o consumo é de um claim em **retratação pendente cujo número não regenera**. A única
   utilização documentada de `C-078` é a que a errata está desfazendo: o uso existiu e foi
   errado, o que não sustenta *"dado usado a jusante, logo defeito de redação"*.

Esta é a correção do achado 2 de `RC-T-066`.

## 6. A contagem partida, que o Conflito 1 obriga — e o que ela deixa de sustentar

`RC-T-055` mede que as oito não são conjunto homogêneo. O agregado esconde qual metade o
produziu, e a partição continua sendo a forma certa de olhar para as oito. O que muda com a
recontagem da §5 são os números — e com eles, a leitura que a versão anterior tirava deles:

| classe de `RC-T-055` | linhas | consumidor **realizado** | realizado + planejado |
|---|---|:-:|:-:|
| rótulo **textual**, gate satisfeito por grep direto | `C-020`, `C-043`, `C-050` | **0/3** | **1/3** (`C-050`) |
| rótulo textual **limítrofe** | `C-045` | **0/1** | **0/1** |
| entram só por **inferência** sobre o que o número significa | `C-013`, `C-021`, `C-040`, `C-078` | **2/4** | **2/4** |

**Retratado nesta rodada.** A versão de 2026-08-20 escrevia: *"As quatro linhas que `T-055` só
admitiu por inferência são exatamente as quatro cujo dado é usado a jusante — 4/4, sem caso
fraco."* Sob a regra da §0.1 a metade por inferência é **2/4** (`C-013`, `C-021`), porque
`C-040` e `C-078` — as duas que completavam o `4/4` — caem por (a) e por (c) (§5.4, §5.8).
A frase não sobrevive e está retirada.

**E o contraste que a §6 afirmava desaparece.** `0/3` contra `2/4` — ou `1/3` contra `2/4` na
leitura com planejado — sobre `n=8`, com 2 ou 3 positivos no total, não sustenta a leitura
*"os dois eixos apontam em sentidos opostos nesta amostra"*. A direção aparente sobrevive, o
tamanho não: com 3 linhas na classe textual e 0 positivos realizados, qualquer uma delas mudar
de lado inverte a razão. Não afirmo mecanismo — `n=8`, sem controle, e a atribuição de classe é
de `RC-T-055`, não minha — e agora também **não afirmo contraste**.

Leitura restrita ao escopo, e é o que resta de pé: o eixo *"tem rótulo de suporte textual"* de
`T-055` e o eixo *"o dado é consumido"* desta tarefa **não são o mesmo eixo**. Que apontem em
sentidos opostos era claim desta seção, e é o que a recontagem retira.

## 7. Anomalias — reportadas antes de interpretadas

**A7.1 — o documento que se declara base de `C-013` não contém o número de `C-013`.**
`resultados_m2_ec_logdetrend_2026-05-17.md:2` escreve *"Documento base para o claim C-013"*.
A varredura por `0.894` devolve **0 acertos nesse arquivo** (3 acertos, todos por `C-013`/`θ_EC`).
A tabela dele registra `LINEAR (μ·π(X)) = 0.893` e `LOG (C·ln X) = **0.547**`. **Esperado:** o
documento base carrega o número registrado. **Observado:** carrega `0.893` para o método linear
e elege `0.547` como melhor resultado. **Por que é estranho:** o `REGISTRY` congela `0.894`, de
um programa (`m2_ec_fast.cpp`, 14-16/mai) diferente do que o documento base descreve
(`m2_ec_logdetrend.cpp`, 17/mai). **Teste que distingue redação de dado:** rodar os dois
programas na mesma entrada e comparar `θ_EC` do método linear. **Não interpretei, não rodei, e
não é escopo desta tarefa.**

**A7.2 — o localizador indireto de `C-050` erra por um.** Conflito 3 pediu contagem nos bytes
congelados com método declarado. Parte D1 do script, sobre
`legacy/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md` (35.980 B,
`sha256 23e2fc7e…`):

```
terminadores LF: 798
ultimo byte e LF: true
linhas visiveis: 798
REGISTRY:174 declara "Artigo 799 linhas"  ->  diferenca: 1
```

**Método:** contei terminadores `LF` e conferi o último byte. Como o arquivo **termina** em
`LF`, não há linha visível sem terminador, e `wc -l` não subconta: 798 terminadores = 798 linhas
visíveis. `awk END{print NR}` confere, também 798. **O localizador de `C-050` não resolve
exatamente** — erra por 1 contra os bytes congelados. `RESUMO.md:3`, `:54`, `:72` e
`analise_claims_fronteiras.md:31` repetem os mesmos 799.

**A7.3 — o único preprint que lista o artigo de `C-050` na bibliografia nunca o cita no corpo.**
Parte D2: `draft_artigo_fase1.tex:207` traz a entrada `bibitem{BaciasCompostasCRT}`; ocorrências
de `cite{…BaciasCompostasCRT…}` no corpo: **0**. As 8 chaves efetivamente citadas são
`CKT91, Erdos50, FGKMT18, HajduSaradha12, Iwaniec78, MSL92, MZKST99, OEIS_A048670`. **Isto não
mudou o veredito de `C-050`**, que se sustenta em `ROADMAP.md:28` sozinho — mas seria consumidor
se a citação existisse, e é a diferença entre "seção de preprint que usa" e "entrada de
bibliografia órfã".

**A7.4 — `C-045` mora em F-05 e é produzida em F-04.** As duas passagens que **afirmam** as seis
equivalências sem violação são `ponte_mat_cs/17_fatos.md:359` e `revisao_completa.md:256` —
pasta de F-04. Nenhum documento de `teoria_rh/`, a pasta de F-05, afirma as seis. Isto é sobre
**produção**, não consumo, e portanto fora do eixo desta tarefa; registro por §7 do papel.

## 8. Retratação de `C-013` — o que esta entrega NÃO diz

As Instruções obrigam: nada aqui fala do mérito de `C-013` nem da correção de `R-09`/`R-10`.
O veredito da §5.1 é sobre **existir passagem que usa o `0.894` a jusante**, medido em bytes
congelados. Não afirma que o `0.894` esteja certo, que a retratação esteja errada, nem o
contrário. A7.1 é anomalia de **registro** (documento base sem o número) e está redigida para
não decidir a retratação.

## 9. O que foi medido, o que não foi, e o limite do que afirmo

**Medido:** (i) 93 hashes contra `prova-contexto.md`, 93/93; (ii) 8 consultas pré-registradas
sobre 93 arquivos, 372 acertos totais, cada um exibido com `arquivo:linha` e ±3 linhas em
`outbox/tabelas/saida_varredura.txt`; (iii) 2 varreduras largas de controle, 197 e 59 acertos;
(iv) `Ressonador` e `C-020` nos 6 arquivos textuais de F-03, 0 e 0; (v) contagem de linhas do
artigo de `C-050`, 798; (vi) citações no corpo do `.tex`, 8 chaves, nenhuma delas o artigo.

**Não medido, e a lista é curta de propósito:**

- **se algum dos oito dados é factualmente correto.** Nenhum programa foi compilado ou
  executado nesta rodada. `0.894`, `-0.034`, `0.503` são lidos, não recomputados — exceto
  o `798`, que é medição minha sobre os bytes;
- **os artefatos de maio de 2026.** `OP-153`: o baseline é de 14/jul, posterior às corridas.
  Nenhuma afirmação desta entrega é sobre a versão vigente quando a linha foi escrita;
- **os 237 arquivos de `ramsey_paley_clique/` fora do bundle** (378.702.916 B) e os 17 de
  `teoria_rh/` e 31 de `ponte_mat_cs/` excluídos por medição de conteúdo. Um consumidor de
  `C-021`, `C-045` ou `C-078` pode viver ali. **Os dois negativos (§5.2, §5.6) são negativos
  DENTRO do corpus congelado**, e `C-020` é o único cujo negativo cobre a pasta de pesquisa
  inteira da sua fronteira;
- **a intenção de quem escreveu as células.** Fora de alcance por construção
  (`prova-contexto.md`, Referências não resolvidas).

**Limitação de método, a mais séria:** K2 e T2 dependem de leitura, e leitura é do ator. Dois
executores podem partir 6/8 e 5/8 sobre o mesmo corpus — a §5.5 é a prova viva disso. O que
**não** depende de leitura: os 93 hashes, as contagens 0/0 da §5.2, o 798 da A7.2 e o zero de
citações da A7.3. Esses quatro se recomputam do script.

## 10. Conclusão, restrita ao escopo

Pela recontagem desta rodada, sob a regra de nível declarada na §0.1 e aplicada às oito sem
exceção: **2 das 8 linhas do passivo de `T-055` têm consumidor realizado, identificável e
trivialmente localizável no corpus congelado** (`C-013`, `C-021`), e **3 das 8** se o consumo
planejado de `C-050` contar. **O critério de morte pré-registrado não dispara**, sob nenhuma das
duas leituras.

Sob a regra escolhida (§0.1, duas escolhas), a conclusão de 2026-08-20 (`6/8`, dispara) **não
se reproduz**. Isso vale **só** para essa regra: com consumo raso contado o realizado é 4 e, no
nível do documento, 5 (6 com o planejado), de modo que metade ou mais das oito têm consumidor
realizado em leituras defensáveis. **Esta entrega não afirma** que o defeito predominante das
oito não seja de redação, nem que a prática (a) de `T-055` esteja ou não mirando o alvo certo; o
que fica de pé sem condição é que o critério de morte não dispara na leitura realizada sob
nenhuma combinação examinada (máximo 5 de 8).

A leitura que o dono precisa não é o número, é a partição das seis que não contam — porque as
três formas pedem coisas diferentes e a versão anterior as colapsava num único `6`:

| forma | linhas | o que foi medido | o que ela pede |
|---|---|---|---|
| negativo **medido** por varredura larga de controle | `C-020`, `C-045` | 197 e 59 acertos largos, nenhum satisfaz K2 (§4, §5.2, §5.6) | rótulo `inerte` com justiça, **dentro do corpus congelado** |
| localizador **existe**, mas a passagem falha K2 sob a §0.1 | `C-040`, `C-043`, `C-078` | exibição do próprio dado (a), errata (c), ou parcela de agregado sem consumidor (§5.4, §5.5, §5.8) | transcrição **com a ressalva junto**, ou nenhuma |
| localizador existe e K2 passa, mas o consumo é **planejado** | `C-050` | `ROADMAP.md:28` / `OP-028`, plano com sucesso no futuro e sem nota de status datada (§5.7) | fila de trabalho, não transcrição |

O grupo do meio é o que mais muda de sentido em relação à versão anterior: o localizador existe e
está escrito nas §5.4, §5.5 e §5.8 — mas transcrevê-lo para a célula do `REGISTRY` **sem** o
marcador de errata ou de exibição reproduziria exatamente o defeito que `RC-T-066` mediu, agora
dentro do próprio registro. Consertar `C-078` copiando `REGISTRY.md:130` sem o *"NÚMERO NÃO
REGENERA"* seria piorar a linha, não consertá-la.

**Limitação, e ela não é pequena:** a faixa defensável da contagem vai de **1 a 6** (§0.2), e o
`2` (ou `3`) desta entrega é o que as **duas** escolhas da §0.1 produzem — a segunda, consumo
raso, fora do pré-registro — e não um número que o corpus produza sozinho. Escolher outra regra de nível é defensável e daria outro total; o que `RC-T-066` proibiu,
e esta versão não faz, é **misturar** os dois níveis dentro da mesma contagem. Segue valendo o
limite da §9: K2 e T2 dependem de leitura, e leitura é do ator.

O que **não** depende de regra nem de leitura, e não mudou nesta rodada: os 93 hashes conferidos
(§3), os 372 acertos congelados em `outbox/tabelas/saida_varredura.txt`, os `0/0` da §5.2, o
`798` da A7.2 e o zero de citações da A7.3.

Não promovo claim, não decido sobre `C-013`, não julgo mérito de `T-055`, e não resolvo
`RC-T-066`: quem julga é o `revisor-critico`.

## 11. Reprodução

```
cd research/tarefas/T-066
node outbox/codigo/varredura.js
cd bundle/arquivos
grep -c Ressonador legacy/brain/pesquisas/complexidade_np_bacias_crt/*
grep -c C-020      legacy/brain/pesquisas/complexidade_np_bacias_crt/*
```

O script é determinístico, não usa rede, não escreve fora de `outbox/tabelas/`, e falha alto se
qualquer `sha256` divergir.

## 12. Conferência da nova contagem, e o que fica pendente do fluxo

### 12.1 O comando local que confere a coerência da §5

O risco desta rodada é aritmético e banal: a prosa dizer um total e a tabela dizer outro. O
comando abaixo conta as oito linhas e as duas colunas de consumidor **direto do arquivo
entregue**, sem intermediário e sem tocar em `varredura.js`:

```
awk -F'|' '/^\| [0-9]+ \| `C-/{n++; if($4~/✅/)r++; if($5~/✅/)p++} END{print "linhas na tabela da §5:", n, "| C_r:", r+0, "| C_p:", p+0, "| total contado:", r+p}' research/tarefas/T-066/outbox/resultado.md
```

Rodado em `C:\Users\guilh\projects\javascript\primos` em 2026-08-25, saída verbatim:

```
linhas na tabela da §5: 8 | C_r: 2 | C_p: 1 | total contado: 3
```

Confere com a §0 (`2` realizado, `3` com planejado), com a §5 e com a §10.

**Contra-controle 1 — o complemento fecha em 8**, para que "não contada" não seja apenas
"marcador que o `awk` não reconheceu":

```
awk -F'|' '/^\| [0-9]+ \| `C-/{n++; if($4~/❌/)x++; if($4!~/✅/ && $4!~/❌/)o++} END{print "linhas:", n, "| C_r nao-contadas (❌):", x+0, "| C_r em outro marcador:", o+0}' research/tarefas/T-066/outbox/resultado.md
```

```
linhas: 8 | C_r nao-contadas (❌): 6 | C_r em outro marcador: 0
```

`2 + 6 = 8`, e nenhuma célula ficou num terceiro marcador.

**Contra-controle 2 — o padrão não casa nada fora da tabela da §5**, para que a contagem não
esteja somando linhas de outra tabela do documento:

```
grep -c '^| [0-9]* | `C-' research/tarefas/T-066/outbox/resultado.md
```

```
8
```

Os três comandos são leitura pura sobre o arquivo entregue: não abrem o corpus, não recompõem
contexto e não reexecutam nada.

### 12.2 O que esta rodada consertou, e o que deixou de pé

Consertado, pelo menor conserto que o próprio `RC-T-066` nomeou, sem experimento novo e sem
reabrir artefato do corpus:

- **achado 1** (`bloqueante`, `C-040`) — §5.4, a linha cai por (a);
- **achado 2** (`bloqueante`, `C-078`) — §5.8, a linha cai por (c), com o marcador de errata
  visível na citação;
- **achado 3** (`maior`, `C-050`) — §5, coluna `C_p` separada de `C_r`, e as duas contagens
  reportadas na §0, na §5, na §6 e na §10;
- **achado 5** (`menor`, sensibilidade) — §0.2, a lista das cinco linhas contestáveis com o
  passo de cada uma, no lugar de *"sensível a uma única linha"*;
- e a exigência que atravessa os quatro: a regra de nível de aplicação está **declarada antes**
  da recontagem (§0.1) e aplicada às oito sem mistura.

Deixado de pé, e declarado:

- **achado 4** (`menor`, `C-013` com produtor e consumidor no mesmo documento) — o reescopo do
  evento 000010 o excluiu desta rodada. Segue aberto, e a §0.2 registra que ele é a única rota
  conhecida para a contagem cair de `2` para `1`;
- **as medições mecânicas**, todas: 93/93 `sha256` (§3), 372 acertos congelados, os dois
  controles largos de 197 e 59 (§4), os `0/0` de F-03 (§5.2), o `798` (A7.2) e as 8 chaves
  citadas contra a `bibitem` órfã (A7.3). Nenhuma foi reexecutada e nenhuma foi editada;
- **`OP-307`** — a outbox continua sem superfície para carimbar K2/K3/T1/T2 antes da leitura.
  Esta rodada não a resolve: a regra da §0.1 está declarada antes da **recontagem**, não antes
  da leitura original, e o leitor tem de me tomar pela palavra quanto a isso, exatamente como a
  §1.3 declara para a rodada 1;
- **a frase ilustrativa da §9** — *"Dois executores podem partir 6/8 e 5/8 sobre o mesmo
  corpus"* — ficou **subdimensionada** pelo que esta rodada mediu: a dispersão real entre a
  rodada 1 e esta é de `6` para `2` na mesma leitura de consumo realizado, e a faixa defensável
  da §0.2 é de `1` a `6`. O reescopo do evento 000010 autoriza reescrever apenas as §0, §5, §6
  e §10, e por isso a §9 vai **inalterada**; registro a divergência aqui em vez de silenciá-la,
  e a §0.2 é a lista que a substitui na prática.

### 12.3 Solicitação ao fluxo

`RC-T-066` está `aberta` e `bloqueante`, e é ela que sustenta o bloqueio desta tarefa.
**Solicito a resolução de `RC-T-066` pelo fluxo.** Não a resolvo nem a rebaixo: o executor não
julga nem resolve parecer, próprio ou alheio (papel §10), e quem decide se este conserto basta
para levantar o bloqueio é o `revisor-critico`. A recontagem é oferecida como o que ela é —
resultado de uma regra declarada —, não como veredito sobre o parecer.

## 13. Rodada 3 — conferência da entrega da rodada 2 e reentrega (2026-09-26, `agente-4`)

Esta seção é **acréscimo**. As §0 a §12 acima são os bytes da rodada 2 (`agente-1`, evento
000015), inalterados. A rodada 3 foi aberta pelo evento 000018 (`diretor`, `agente-3`) porque
a entrega da rodada 2 nunca foi julgada no mérito (evento 000017, `OP-405`). O escopo desta
rodada, fixado na montagem (`bundle:46e515e7-8a2f-41b2-a8d2-a7f43997ee63`,
`bundle/instrucoes.md`), é **conferir por comando e reentregar** — não recontar, não trocar a
regra de nível, não mudar o veredito. Nenhum artefato do corpus foi aberto, `varredura.js` não
rodou e `saida_varredura.txt` não foi tocada. Todos os comandos abaixo rodaram em
`research/tarefas/T-066/`, com `F=bundle/arquivos/research/tarefas/T-066/outbox/resultado.md`
(cópia congelada) salvo onde dito.

### 13.1 Integridade: o que foi conferido é o que foi entregue

```
sha256sum $F outbox/resultado.md        # antes deste acréscimo
tr -d '\r' < $F | sha256sum
grep -c $'\r' $F
```

Saída: os três digests iguais a
`28684b853d0ce4316df5eefc2eae5a8cc5aae43dc9da63f3db6fdf9d24e87c42`, e `0` bytes CR — o digest
é o mesmo em LF e em bytes brutos. É o mesmo `sha256` que `bundle/prova-contexto.md` registra
para `T-066.resultado` (`origem_estado: montando_contexto`). A §13.5 confere que as §0–§12 do
arquivo entregue continuam byte-idênticas a essa cópia.

### 13.2 Os três comandos da §12.1, reexecutados sobre a cópia congelada

Os comandos são os da §12.1, trocando o caminho por `$F`. Saídas verbatim:

```
linhas na tabela da §5: 8 | C_r: 2 | C_p: 1 | total contado: 3
linhas: 8 | C_r nao-contadas (❌): 6 | C_r em outro marcador: 0
8
```

Idênticas às publicadas na §12.1. A tabela da §5 soma o que a §0 e a §10 dizem.

### 13.3 Cada exigência do reescopo (evento 000010 / `RC-T-066` §"menor conserto" itens 1–4), e a seção que a atende

| exigência | onde | comando que mostra | saída |
|---|---|---|---|
| regra de nível declarada **antes** da recontagem | §0.1 (linha 39) antes da §5 (linha 190) | `grep -nE '^### 0\.1\|^## 5\.' $F` | `39:` e `190:` |
| regra aplicada às oito, com o passo de cada uma | tabela da §5 | `grep -E '^\| [0-9]+ \| \`C-' $F \| grep -c '§[0-9]'` | `8` |
| §0, §5, §6, §10 reescritas com o total | as quatro | `awk` por seção contando `2 das 8`, `2 de 8`, `3 das 8`, `3 de 8`, `2/4`, `0/3`, `1/3` | §0: 1, §5: 2, §6: 4, §10: 2 |
| "sensível a uma única linha" substituída pela lista | §0.2 | `grep -n 'sensível a uma única linha' $F` | só `60:` (citação da versão anterior, *"A versão anterior dizia"*) e `618:` (a §12.2 descrevendo o conserto) |
| C_r e C_p separadas, duas contagens reportadas | §5 | `grep -n '^\| # \| linha \| C_r \| C_p' $F` | `197:`; e a §13.2 acima |
| comando de conferência registrado | §12.1 | `grep -n '^### 12\.1' $F` | `562:` |
| resolução de `RC-T-066` pedida ao fluxo, sem o executor resolvê-la | §12.3 | `grep -n '^### 12\.3' $F` | `641:` |

Coerência da §6 com a §5, conferida à mão sobre a tabela da §6: realizado `0/3 + 0/1 + 2/4 = 2`,
realizado + planejado `1/3 + 0/1 + 2/4 = 3`. Bate com a §5.

Nenhuma exigência ficou sem seção que a atenda.

### 13.4 Tentativa de refutar a coerência — o que sobreviveu e o que não

Comando: `grep -nE '[0-9] ?/ ?8|[0-9] das 8|[0-9] de 8' $F`. Controle positivo: a linha 22
(`2 das 8`, sabida presente na §0) aparece na saída. As ocorrências de total **fora** das
seções reescritas são:

- **linha 32 e linha 214** — citam o `6/8` da versão de 2026-08-20 **como substituído**. Não é
  resíduo;
- **linha 142** (§2) — o critério de sucesso `≤5 das 8`, pré-registrado. Não é total;
- **linhas 503 e 634** (§9 e §12.2) — a frase *"6/8 e 5/8"* da §9, que a própria §12.2 declara
  subdimensionada e mantida por limite do reescopo. Já declarada; não é achado novo;
- **linha 118** (§1.2) — *"fora do numerador de 6/8"*. Lendo a frase, `6/8` aqui parece nomear o
  limiar do critério de morte (`≥6`), e não o total da rodada 1; a §1 é pré-registro e o reescopo
  não a inclui. Registro como leitura ambígua, **não** como defeito da contagem: um leitor pode
  tomar "numerador de 6/8" como o total antigo. Não altero — está na faixa autenticada.

**Um defeito de atribuição, fora da contagem.** A §0 (linha 34) atribui `RC-T-066` a
`agente-3`. O evento 000017, congelado neste bundle, diz *"agente-1 (autor de RC-T-066 e
executor r2)"*, e `OP-586` (congelada, `estado: encerrada`) registra a mesma divergência com os
eventos 000008, 000009 e 000017. `RC-T-066` não tem campo `ator:` no cabeçalho
(`grep -nE '^(autor|parecer_autor|ator):' bundle/arquivos/research/revisoes/RC-T-066*.md` →
nenhuma linha). Pelos registros congelados, o autor é `agente-1`, e `agente-3` foi quem bloqueou
a tarefa no evento 000009 citando o parecer. **Errata datada, fora da faixa autenticada:** na
linha 34, leia-se `agente-1` onde está `agente-3`. O erro não move nenhum total e não muda o
veredito; muda a quem se aplica a separação no julgamento, e é por isso que fica escrito aqui.

Nenhuma divergência encontrada exige mudar a contagem. Por isso esta rodada entrega em vez de
bloquear.

### 13.5 O acréscimo não tocou nas §0–§12

```
S=$(wc -c < $F); head -c $S outbox/resultado.md | cmp - $F && echo PREFIXO_IDENTICO
```

A saída está registrada no motivo da transição para `resultado_entregue`. O cabeçalho
(`atualizado_em`, `ator`) ficou **inalterado de propósito**: as instruções da montagem pediam
atualizar `atualizado_em`, mas isso quebraria a identidade byte a byte que esta seção confere, e
a identidade é o controle mais forte. `ator: agente-1` no cabeçalho é o executor da recontagem;
esta seção é de `agente-4`.

### 13.6 Classificação desta rodada

- **estado de execução:** `passou` — a conferência pré-registrada na montagem rodou inteira e
  não achou divergência que mude a contagem. Isso **não** é julgamento de mérito da rodada 2:
  quem julga é o `revisor-critico`, que precisa ser distinto de `agente-1` (executor r2 e autor
  de `RC-T-066`), de `agente-2` (executor r1), de `agente-3` (bloqueou no evento 000009 e
  resolveu `RC-T-066`, segundo o evento 000018) e de `agente-4` (executor desta rodada);
- **rigor:** R1 para esta seção — conferência mecânica de coerência interna; o R2 do cabeçalho é
  da rodada 2 e não foi reavaliado aqui;
- **não medido:** se as passagens citadas dizem o que a §5 diz que dizem (exigiria abrir o
  corpus, excluído); se a regra da §0.1 é a melhor das duas admissíveis (juízo de mérito);
- **`OP-313`** (aceita) não foi movida: cabe ao integrador;
- **a estrutura abstrata deste resultado se aplica a outra frente?** Não — é conferência de
  coerência de um documento específico, sem estrutura transferível.

### 13.7 A reentrega não passou no portão — e por isso a tarefa bloqueia

A frase da §13.4 *"esta rodada entrega em vez de bloquear"* valia para a **contagem**. A
transição `executando → resultado_entregue` foi recusada por outro motivo:
`[CODIGO_SEM_INTERFACE] varredura.js: artefato outbox/codigo precisa exportar a interface
reutilizavel.` O portão roda cheio porque nenhum evento desta tarefa grava fotografia de
`outbox/codigo` (`grep -l '^outbox_codigo_sha256:' eventos/*.md | wc -l` → `0` de `22`), e
os dois `resultado_entregue` anteriores (`000007`, `000015`) são anteriores a essa gravação.
Reescrever `varredura.js` para satisfazê-lo trocaria o `sha256` de um artefato publicado da
rodada 1, que o reescopo do evento 000010 manda preservar. O achado foi registrado em
`OP-798` (segundo caso do resíduo que `OP-773` registra para `T-092`), e a tarefa vai para
`bloqueada` citando-o. A conferência das §13.1–§13.5 fica escrita e vale para quem retomar.

## 14. Rodada 4 — reentrega depois de `OP-798` (2026-10-09, `agente-6`)

Acréscimo, como a §13. As §0–§13 são bytes já publicados e não foram tocados. A rodada 4 foi
aberta pelo evento 000024 (`diretor`, `agente-5`): a causa do bloqueio da rodada 3, `OP-798`
(`CODIGO_SEM_INTERFACE` sobre `outbox/codigo/varredura.js`), foi encerrada por `T-210`, e o
escopo é **reentregar sem recontar**. Bundle desta rodada:
`bundle:c48261ef-7549-4a28-a0eb-09cb32947b26` (49 fontes, `totalBytes` 624629, saída de
`montar-contexto.js build`). Nenhum artefato do corpus foi aberto, `varredura.js` não rodou e
`saida_varredura.txt` não foi tocada. Comandos rodados em `research/tarefas/T-066/`, com
`F=bundle/arquivos/research/tarefas/T-066/outbox/resultado.md`.

### 14.1 Integridade

- `sha256sum $F outbox/resultado.md` (antes deste acréscimo) → os dois
  `dd5b42a8b3c11d4842cd19227d9dd1c602a3a85a6684aaf2b93858f5a85a8d3f`; `grep -c $'\r' $F` →
  `0`, então o digest vale em LF e em bytes brutos.
- Prefixo da rodada 2: `git show 75ad5a9b:research/tarefas/T-066/outbox/resultado.md`
  tem `sha256` `28684b853d0ce4316df5eefc2eae5a8cc5aae43dc9da63f3db6fdf9d24e87c42`
  (`sha256sum`) e 40883 bytes
  (`wc -c`); `head -c 40883 outbox/resultado.md | cmp -` contra ele → `PREFIXO_R2_IDENTICO`.
  As §0–§12 continuam os bytes da rodada 2.

### 14.2 Os três comandos da §12.1, sobre `$F`

```
linhas na tabela da §5: 8 | C_r: 2 | C_p: 1 | total contado: 3
linhas: 8 | C_r nao-contadas (❌): 6 | C_r em outro marcador: 0
8
```

Idênticos à §12.1 e à §13.2. A contagem não se moveu.

### 14.3 O artefato de código que barrou a rodada 3

`sha256sum outbox/codigo/varredura.js` →
`c5fd49babeb55d22b550f33544f7b2e3556551c893e76a7bc012d36bef262719`, o mesmo que a §13.7 e o
evento 000024 citam; `git log --format=%H -1 -- outbox/codigo/varredura.js` →
`206b62b596daef727b933532edf75014a75a09ee`. O artefato não foi reescrito. O resultado do
portão sobre ele está no motivo da transição desta rodada.

### 14.4 Classificação desta rodada

- **estado de execução:** `passou` para a reconferência — nenhuma divergência; não é julgamento
  de mérito da rodada 2, que continua sem ter acontecido;
- **rigor:** R1 para esta seção (coerência mecânica); o R2 do cabeçalho é da rodada 2;
- **separação:** o `revisor-critico` precisa ser distinto de `agente-1`, `agente-2`,
  `agente-3`, `agente-4` (§13.6) e de `agente-6` (executor desta rodada);
- **errata da §13.1 a esta seção:** nenhuma; a errata de atribuição da §13.4 (linha 34,
  `agente-1` no lugar de `agente-3`) continua valendo;
- **a estrutura abstrata deste resultado se aplica a outra frente?** Não — é reconferência de
  coerência de um documento específico.
