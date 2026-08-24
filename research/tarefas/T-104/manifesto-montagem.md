---
id: montagem:T-104:7e4965d5-8d81-4c31-b183-8e2d26abd500
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-24
atualizado_em: 2026-08-24
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-104
papel: agente-cientifico
tarefa_sha256: 1a953f5ae67f5afa2126e34631deff57cd61845488dd7644516ee5eb346d4932
outbox: [resultado.md, tabelas/saida_dd_baseline_1e6.txt, tabelas/saida_dd_ambas_1e6.txt, tabelas/saida_dd_baseline_1e7.txt, tabelas/saida_dd_ambas_1e7.txt, tabelas/saida_dd_baseline_1e8.txt, tabelas/saida_dd_ambas_1e8.txt, tabelas/saida_dd_baseline_1e9.txt, tabelas/saida_dd_ambas_1e9.txt, tabelas/saida_dd_baseline_1e6_repro.txt, tabelas/saida_dd_ambas_1e6_repro.txt, tabelas/tabela_coeficientes.txt, tabelas/tabela_comparacao_t096.txt]
outbox_opcional: [propostas.md, tabelas/saida_dd_baseline_1e7_repro.txt, tabelas/saida_dd_ambas_1e7_repro.txt, tabelas/saida_dd_baseline_1e8_repro.txt, tabelas/saida_dd_ambas_1e8_repro.txt, tabelas/saida_dd_baseline_1e9_repro.txt, tabelas/saida_dd_ambas_1e9_repro.txt, tabelas/tabela_por_modo.txt, tabelas/tabela_censo_janelas.txt, tabelas/saida_curvatura.txt, tabelas/saida_diffs.txt, codigo/medir-duplamente-restrito.sh, codigo/restringir-detrending.sed, codigo/restringir-janelas.sed, codigo/find_theta_refinado.patch, codigo/curvatura.js]
---

# Plano automático de contexto — T-104

## Instrucoes

Proposta pelo executor de T-096, confirmada por agente-2. Motivo declarado: `T-096` fixou a funcao objetivo numa direcao (a contagem de janelas) e o criterio de morte nao disparou — logo a contagem explica alguma coisa. Mas `T-096:resultado` §10 mede tres residuos que a restricao **nao** iguala, e o residuo 3 e o unico dos tres que e consertavel sem mudar o dominio: `mu` e o `Log fit` sao calculados sobre **todas** as amostras ate `MAX_P` (`m2_ec_logdetrend.cpp:228-248`), inclusive as das janelas altas que `CV` ja ignora. Medido em `T-096:resultado` §10: `mu_linear` vale `0.12853071` a 10^6 e `0.12569862` a 10^7, e `C_log` vai de `884.0233` a `26301.5938` de 10^6 a 10^8 — os tres coeficientes continuam funcoes da escala depois da restricao. Sem esta tarefa, a diferenca entre serie restrita e livre fica com duas causas candidatas e nenhuma separada, que e exatamente a situacao que `T-096` foi criada para desfazer um nivel acima. Custo: as mesmas 8 corridas de bloco B, `~1h45m` a `~2h`, dominado pelas duas de 10^9. CRITERIO DE MORTE: morre se a serie duplamente restrita reproduzir a serie de `T-096:resultado` §6 (`CV` restrito, detrending livre) com cada um dos quatro pontos dentro de `1e-5` do valor correspondente, porque entao o ajuste do detrending sobre a faixa inteira nao contribui e o residuo 3 fica excluido como causa NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### O objetivo completo, e o que `tarefa.md` carrega inteiro

`tarefa.md` traz o objetivo integral — nao houve corte. O verbatim da proposta de
`research/tarefas/T-096/outbox/propostas.md` (congelada neste bundle), aceita por `agente-2`
em 2026-08-24 na secao *Decisão de agente-2*, tambem congelada:

> **objetivo:** medir `ambas - baseline` refinado a 10^6, 10^7, 10^8 e 10^9 com `CV` restrito as
> 4 janelas comuns **e** com `mu_linear`, `A` e `B` ajustados somente sobre as amostras dessas 4
> janelas, para decidir se o residuo 3 de `T-096:resultado` §10 (coeficientes ajustados sobre a
> faixa inteira) explica a diferenca que sobrou entre a serie restrita e a livre

> **morte:** morre se a serie duplamente restrita reproduzir a serie de `T-096:resultado` §6
> (`CV` restrito, detrending livre) com cada um dos quatro pontos dentro de `1e-5` do valor
> correspondente, porque entao o ajuste do detrending sobre a faixa inteira nao contribui e o
> residuo 3 fica excluido como causa

**Leia os dois defeitos abaixo antes de compilar qualquer coisa.** Nenhum dos dois e opiniao do
montador, nenhum dos dois te autoriza a reescrever o criterio, e os dois mudam o que voce roda e
o que voce anexa.

### Defeito 1 — `mu_linear` nao e calculado sobre amostras, e por isso "restringir `mu` as amostras das 4 janelas" nao tem leitura unica

O objetivo pede `mu_linear`, `A` e `B` *"ajustados somente sobre as amostras dessas 4 janelas"*.
Para `A` e `B` isso e literal e direto. Para `mu` **nao e**, porque `mu` nao le a lista de
amostras. Medido por `sed -n '228,238p'` e `sed -n '165,205p'` sobre o fonte congelado
(`m2_ec_logdetrend.cpp`, sha `bcedb551...`, congelado em `arquivos/`):

| linha do fonte congelado | o que faz |
|---|---|
| `:229` | `double mu = S2 / total_p;` |
| `:169-176` e `:196-203` | `S2` e `total_p` sao acumuladores de varredura: somam `ap/sqrt(p)` e contam **todos** os primos ate `MAX_P`, dentro do crivo |
| `:236-238` | `for(auto&s:samples){lxs.push_back(log(s.X)); sys.push_back(s.s2r);}` — **este** laco, o do `Log fit`, e o unico que le `samples` |

Isto e: `A` e `B` saem de `samples`; `mu` sai de dois acumuladores globais. **"Somente sobre as
amostras dessas 4 janelas" e instrucao bem definida para `A` e `B` e ambigua para `mu`.** O
montador nao escolhe qual leitura vale — isso e merito. Mas o executor nao pode rodar sem
operacionalizar, entao o bundle faz duas coisas: (a) nomeia as tres leituras disponiveis, com o
que cada uma computa; (b) **manda imprimir as tres em toda corrida**, o que custa zero (sao tres
escalares calculados depois do crivo, fora de qualquer laco caro), para que a escolha seja
reportavel e refazivel em vez de embutida no binario.

| leitura | formula | o que ela diz |
|---|---|---|
| **R1 — nao ajustar** | `mu = S2/total_p`, intacta | `mu` nao e calculado de amostras, logo a instrucao nao o alcanca. **Sob R1 `mu` nao e "ajustado" — o que contradiz a letra do objetivo, que nomeia `mu_linear` entre os tres.** |
| **R2 — incremento sobre a faixa das amostras restritas** | `mu = (s2r_ultima - s2r_primeira) / (pi_x_ultima - pi_x_primeira)`, sobre as amostras com `5e2 <= X <= 5e6` | media de `ap/sqrt(p)` por primo **na faixa coberta por aquelas amostras**. E a unica das tres que usa **so** amostras daquelas janelas e preserva o objeto de `mu` (drift por primo). |
| **R3 — media de razoes** | `mu = media de (s2r/pi_x)` sobre as amostras restritas | tambem le so amostras restritas, mas e media de razoes cumulativas, e nao razao de incrementos: objeto diferente. |

**Leitura que a letra do objetivo seleciona: R2.** Isso e leitura de texto, e nao juizo
cientifico: R2 e a unica que satisfaz ao mesmo tempo *"ajustado"* (R1 nao ajusta nada) e
*"somente sobre as amostras dessas 4 janelas"* (R3 tambem satisfaz as duas, mas troca o objeto de
`mu` de drift-por-primo para media-de-razoes, e o objetivo nao pede troca de objeto). **Rode a
serie sob R2.** Imprima as tres em toda corrida. Se voce discordar da leitura, **diga isso em
`resultado.md` com a medicao ao lado — nao reescreva o criterio e nao troque a serie sem
declarar.**

### Defeito 2 — sob R1 o ponto de 10^6 do criterio de morte nao pode falhar; sob R2 ele pode. A restricao do `Log fit` a 10^6 e no-op em qualquer leitura

Medido no fonte congelado, `:156-158`: os 1200 alvos sao log-espacados em `[500, MAX_P]`. A uniao
das 4 janelas comuns (`[500,5K]`, `[5K,50K]`, `[50K,500K]`, `[500K,5M]`, em `:251-254`) e
`[5e2, 5e6]`. Entao **a 10^6 toda amostra ja esta dentro da uniao**, porque `10^6 < 5e6`:

| escala | faixa das amostras | o filtro `5e2 <= X <= 5e6` remove alguma? | efeito sobre `A` e `B` |
|---|---|---|---|
| **10^6** | `[500, 10^6]` | **nenhuma** | `A`, `B` **bit-identicos** aos de `T-096` com `NW_CV=4` |
| 10^7 | `[500, 10^7]` | sim | mudam |
| 10^8 | `[500, 10^8]` | sim | mudam |
| 10^9 | `[500, 10^9]` | sim | mudam |

Consequencia, e ela e diferente por leitura de `mu`:

- **sob R1** (`mu` intacta) a corrida de 10^6 fica **bit-identica** a corrida `nwcv4` de 10^6 de
  `T-096`: `|duplamente restrito - restrito| = 0` **por construcao**, e o ponto de 10^6 do
  criterio de morte **nao pode falhar**. O poder de falseamento seria de **3 pontos, e nao 4** —
  que e, estruturalmente, o defeito que `OP-364` ja mediu para `T-096` e `T-098` (congelada aqui,
  `aberta`). **Nao registre oportunidade nova sobre isso**: e material de `OP-364`, por
  `outbox/propostas.md`;
- **sob R2** o ponto de 10^6 fica **vivo**, porque a faixa das amostras comeca em `X ~ 500` e
  exclui os primos abaixo da primeira amostra, alem dos primos acima da ultima: `mu` muda mesmo a
  10^6, e a serie pode diferir. **Essa e uma razao independente para rodar sob R2, e ela e
  metodologica e nao de merito: R2 preserva o poder de falseamento que o criterio pre-registra.**

**A corrida de 10^6 e o seu controle de reproducao, e ela tem slot na outbox** (`OP-344`: a
allowlist de `T-094` enumerava saidas por escala e recusava justamente o controle). Rode o par de
10^6 **duas vezes** e anexe em `saida_dd_*_1e6_repro.txt`. O `diff` contra a sua propria primeira
corrida de 10^6 tem de dar vazio; **se nao der, isso e o resultado, e nao um erro a esconder.**

### A serie congelada com que voce compara — `T-096:resultado` §6, verbatim

`alpha_refinado` da linha `REFINO LINEAR`; `theta = alpha + 0.5`; `ambas - baseline` e a diferenca
dos `alpha_refinado`. **Estes sao os quatro valores que o criterio de morte compara contra a sua
serie, com tolerancia `1e-5`:**

| escala | `alpha_ref(baseline)` | `alpha_ref(ambas)` | **restrito (`CV` restrito, detrending livre)** |
|---|---|---|---|
| 10^6 | `0.414918165457` | `0.415582044617` | **`+6.638792e-4`** |
| 10^7 | `0.474195881933` | `0.471077861798` | **`-3.118020e-3`** |
| 10^8 | `0.455760473621` | `0.454167687886` | **`-1.592786e-3`** |
| 10^9 | `0.454876448575` | `0.456202873555` | **`+1.326425e-3`** |

E os coeficientes de detrending que `T-096:resultado` §10 mediu com a faixa inteira — a tabela que
esta tarefa existe para deslocar:

| corrida | `mu_linear` | `C_log` (`A`) | `B` | `R2` |
|---|---|---|---|---|
| `baseline` 10^6 | 0.12853071 | 884.0233 | -7464.7859 | 0.635000 |
| `ambas` 10^6 | 0.12853071 | 869.0340 | -7292.9908 | 0.632488 |
| `baseline` 10^7 | 0.12569862 | 4501.4136 | -41457.3163 | 0.523655 |
| `ambas` 10^7 | 0.12569862 | 4438.9403 | -40650.6975 | 0.521346 |
| `baseline` 10^8 | 0.12655748 | 26301.5938 | -261878.4494 | 0.436796 |
| `ambas` 10^8 | 0.12655748 | 26054.8506 | -258375.9578 | 0.435429 |
| `baseline` 10^9 | 0.12652340 | 166987.7708 | -1788483.4390 | 0.376120 |
| `ambas` 10^9 | 0.12652340 | 165737.4882 | -1769211.1781 | 0.375183 |

**`mu_linear` e igual entre `baseline` e `ambas` na mesma escala, e `A`/`B` nao sao.** Isso e
esperado e nao e defeito: as duas trocas que separam `baseline` de `ambas` mexem na **grade de
`alpha`** e na **contagem de alvos**, e `mu = S2/total_p` nao depende de nenhuma das duas. **Sob
R2 essa igualdade pode deixar de valer**, porque `mu` passa a depender das amostras, e a troca B
muda a contagem de alvos: **isso e previsao do bundle, nao medicao — confira e reporte.**

### A fonte congelada de tudo isso NAO e entrega concluida — leia antes de citar

`research/tarefas/T-096/outbox/resultado.md` esta congelado neste bundle e e a sua fonte dos oito
`alpha_refinado` acima. Medido por leitura do frontmatter e da fila, no instante da montagem:

| medicao | valor |
|---|---|
| `estado_operacional` de `research/tarefas/T-096/tarefa.md` | **`em_revisao`** — nao concluida |
| parecer contra a entrega | `RC-T-096`, severidade **`maior`**, estado **`aberta`** (congelado aqui) |
| o que `RC-T-096` manda consertar, **sem corrida nova** | §6 ganha a tabela nivel-livre x nivel-restrito; §0 renomeia o objeto do verbo *"explica"*; §4 ganha qualificacao de escala |
| os quatro `alpha_refinado` mudam com esses consertos? | **nao** — os tres consertos sao de texto e de tabela derivada das saidas ja anexadas |

**Voce cita numero de `T-096:resultado`, e nao tese.** A copia congelada aqui e uma versao que
`RC-T-096` ja mandou reescrever em §0, §4 e §6; os numeros da tabela de §6 sobrevivem aos tres
consertos, e sao esses que o criterio compara. Isto e registro do montador sob `OP-336` (congelar
`.md` de outbox de tarefa nao concluida sem conferir `estado_operacional`) — **a checagem foi
feita a mao nesta montagem e o resultado esta acima; a ferramenta continua nao a fazendo.**

### O que `RC-T-096` mede e que alcanca a sua tarefa

`RC-T-096` Achado 1 (`maior`): *"a entrega mede o contraste e nao o nivel"* — restringir as
janelas desloca `theta` em ate `0.1193` a 10^8, de 35x a 112x o que desloca o contraste
`ambas - baseline`. **Voce mede o mesmo contraste, num terceiro eixo.** Anexe a tabela de nivel
(`alpha_refinado` duplamente restrito x `alpha_refinado` de `T-096` x `alpha_refinado` livre) em
`tabelas/tabela_comparacao_t096.txt` — o slot existe exatamente para isso, e o custo e zero
porque os numeros ja saem das suas corridas. **Nao concluir sobre o nivel; reportar.**

`OP-365` (aberta por `RC-T-096`, congelada aqui): o contraste e avaliado **no minimo de cada
curva**, e as duas configuracoes tem minimos a ate `0.1193` em `theta` — logo a mudanca do
contraste pode ser consequencia da relocacao do minimo. **E explicacao rival viva, e esta tarefa
nao a exclui.** Todo material seu sobre isso vai para `outbox/propostas.md` como material de
`OP-365`. **Nao abra oportunidade nova sobre isso.**

### A edicao — a cadeia de tres patches, nesta ordem

O fonte de partida e
`arquivos/legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp`, sha
`bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a`. **Confira o digest antes de
tocar em qualquer coisa e aborte se nao bater.**

**Passo 1 — `find_theta_refinado.patch`** (transcrito integral mais abaixo, extraido de
`research/tarefas/T-096/outbox/codigo/find_theta_refinado.patch` por `cat`). Extrai `cv_at`,
acrescenta a secao aurea, imprime o bloco `REFINO` e a curva densa. Depois dele o fonte tem de ter
sha `f35f49b14b25c9c9be2bdcc5bce055fdf92dd2d73a3fe2ec6f84be9238a0ac6a` — **este digest e citado
por `T-096/outbox/codigo/medir-janelas-comuns.sh` como `SHA_REFINADO_BASE` e nao foi reproduzido
por esta montagem;** se nao bater, pare e registre, nao conserte por conta propria.

**Passo 2 — a restricao de `CV` a 4 janelas** (`restringir-janelas.sed` de `T-096`, transcrito
integral abaixo). Introduz `int NW_CV=4;` logo apos `int NW=7;` e troca `w<NW;w++` por
`w<NW_CV;w++` nos tres lacos de `cv_at`. **`NW` nao muda**, porque a mesma constante governa a
tabela M2 de censo, cujo laco usa `wi<NW;wi++` e nao casa.

**Passo 3 — a restricao do detrending, que e a novidade desta tarefa.** Sobre `:228-238` do fonte
congelado. Duas edicoes.

**3a — `A` e `B`.** Filtre o laco do `Log fit` a uniao das 4 janelas comuns. Alvo verbatim de
`:236`:

```c
    for(auto&s:samples){lxs.push_back(log(s.X)); sys.push_back(s.s2r);}
```

vira:

```c
    for(auto&s:samples){if(s.X<5e2||s.X>5e6)continue;lxs.push_back(log(s.X)); sys.push_back(s.s2r);}
```

**3b — `mu`.** Substitua as duas linhas de `:229-230`:

```c
    double mu = S2 / total_p;  // linear drift per prime
    printf("  mu_linear = %.8f\n", mu);
```

por este bloco:

```c
    // === T-104: as tres leituras de mu, todas impressas ===
    // R1 (intacta), R2 (incremento sobre a faixa das amostras restritas, ESCOLHIDA),
    // R3 (media das razoes cumulativas das amostras restritas).
    double mu_R1 = S2 / total_p;
    double mu_R2 = 0.0, mu_R3 = 0.0;
    {
        const Sample *first = nullptr, *last = nullptr;
        double acc = 0.0; long long cnt = 0;
        for (auto &s : samples) {
            if (s.X < 5e2 || s.X > 5e6) continue;
            if (!first) first = &s;
            last = &s;
            if (s.pi_x > 0) { acc += s.s2r / (double)s.pi_x; cnt++; }
        }
        if (first && last && last->pi_x > first->pi_x)
            mu_R2 = (last->s2r - first->s2r) / (double)(last->pi_x - first->pi_x);
        if (cnt > 0) mu_R3 = acc / (double)cnt;
        printf("  MU_JANELA amostras_na_uniao=%lld X_primeira=%.6f X_ultima=%.6f\n",
               cnt, first ? first->X : 0.0, last ? last->X : 0.0);
    }
    printf("  MU_R1_intacta          = %.12f\n", mu_R1);
    printf("  MU_R2_incremento       = %.12f\n", mu_R2);
    printf("  MU_R3_media_de_razoes  = %.12f\n", mu_R3);
    double mu = mu_R2;   // T-104: leitura R2, ver bundle/instrucoes.md defeito 1
    printf("  mu_linear = %.8f\n", mu);
```

**O bloco tem de vir DEPOIS da deduplicacao de `samples` (`:220-226`) e ANTES do laco do
`Log fit`.** No fonte congelado `:229` ja esta nessa posicao — insira no lugar exato das duas
linhas que ele substitui. **Insira por script, e nao a mao**, e confira nos dois sentidos, como os
nove passos de `T-096` fazem.

**Verificacao obrigatoria, nos dois sentidos**, em cada copia editada, antes de compilar:

| checagem (`grep -c -F`) | esperado |
|---|---|
| `double mu = S2 / total_p;  // linear drift per prime` | `0` |
| `double mu = mu_R2;` | `1` |
| `MU_R2_incremento` | `1` |
| `if(s.X<5e2||s.X>5e6)continue;` | `1` |
| `w<NW;w++` | `0` |
| `w<NW_CV;w++` | `3` |
| `wi<NW;wi++` | `1` (a tabela M2 **nao** foi tocada) |
| `int NW=7;` | `1` |

### As corridas — 8 obrigatorias, 2 de controle

As mesmas duas trocas de `T-096` separam `baseline` de `ambas`, e o doador delas e
`m2_ec_fast.cpp`, congelado aqui:

- **troca A (grade)**: `ti<4000` -> `ti<3000` e `alpha=-0.3+1.0*ti/3999.0` -> `alpha=-0.2+0.8*ti/2999.0`;
- **troca B (amostras)**: `i<1200` -> `i<1000` e `*i/1199.0` -> `*i/999.0`;
- `baseline` = nenhuma das duas; `ambas` = as duas.

`MAX_P` sai de `const i64 MAX_P=1000000000LL;` para o literal da escala. As oito corridas
obrigatorias sao `{baseline, ambas} x {1e6, 1e7, 1e8, 1e9}`, saida em
`tabelas/saida_dd_<variante>_<escala>.txt`. Mais o par de controle de reproducao a 10^6, em
`tabelas/saida_dd_<variante>_1e6_repro.txt`. **Ha slot de reproducao para as quatro escalas na
outbox opcional** — use os que couberem no orcamento; o de 10^6 e obrigatorio.

Cabecalho de cada saida, como `T-096` fez: sha do fonte congelado, sha da copia editada, sha do
binario, linha de compilacao (`g++ -O3 -march=native -std=c++17 -o m2log <copia> -lm`) e
`tempo_de_parede_s` ao final. Custo estimado pela proposta: `~1h45m` a `~2h`, dominado pelas duas
de 10^9. **`OP-341` (congelada aqui) mede corridas de 10^9 entre `3322,6s` e `3339s` sem causa
atribuida: os seus dois tempos de 10^9 sao ponto novo dessa comparacao — reporte-os, nao os
explique.**

### A barra de erro vem da curvatura, e nao da largura do bracket

`bracket_final` saiu `1.110223e-16` em `T-096` — epsilon do `double`, e **nao** e barra de erro.
`OP-339` (congelada aqui, `papel_alvo` `montador-contexto`) mede exatamente essa instrucao errada
sendo dada a `T-093`, e **este bundle nao a repete**. Use a receita da curvatura da bacia, como
`T-096` §11. `OP-340` (60 iteracoes de secao aurea sem criterio de parada) e **herdada sem
conserto, de proposito**, para manter comparabilidade com `T-093`, `T-094` e `T-096`.

### O portao de precedencia — o que eu olhei, e como

Busca por **constante e termo tecnico exato**, e nao por tema.

| busca | comando | resultado |
|---|---|---|
| ledger de retratacoes, integral | `cat legacy/brain/.research/RETRACTIONS.md` (21 linhas) | `R-09` retrata *"Σa_p/√p é soma correta para M₂ EC"*; `R-10` retrata `θ_S1=0.363`. Nenhuma linha nomeia detrending restrito, `mu_linear`, `C_log` nem janelas comuns |
| termos desta tarefa no ledger | `grep -niE 'logdetrend\|detrend\|mu_linear\|C_log\|janelas comuns\|common window' legacy/brain/.research/RETRACTIONS.md` | **zero linhas** |
| os mesmos termos no registro | `grep -niE 'detrend\|mu_linear\|C_log' legacy/brain/REGISTRY.md` | duas linhas: `:101` `C-013` com marca `⚠️` e *"Drift residual é logarítmico"*; `:250` *"M₂ EC: detrend logarítmico + escala 10¹⁰"* marcada `❌ RETRATADO — Abordagem abandonada` |
| a fronteira | `sed -n '1,40p' legacy/brain/fronteiras/F-02_curvas_elipticas.md` | `:7` `retracted: [C-012, C-013]`; `:30` retrata a **interpretacao** (*"θ_EC = 0.894 mede GRH"*), fora do ledger |

**O tema toca claim retratado, e por isso as fronteiras abaixo sao obrigatorias.** Na divergencia
entre `REGISTRY.md:101` (afirma o valor) e `F-02:30` (retrata a interpretacao), prevalece a
leitura **conservadora, a que nao promove**: o valor e um numero que um programa imprime, a
interpretacao esta morta, e esta tarefa mede **deslocamento de minimizador entre duas definicoes
de funcao objetivo** — pergunta que sobrevive a retratacao e nao a reabre. `:250` marca como
abandonada a combinacao *"detrend logaritmico + escala 10¹⁰"*: **10^10 nao e escala desta tarefa**
e nao entra nela. **Nao ha retratacao que alcance a pergunta desta tarefa. Registro que olhei, e
registro que a ausencia nao prova originalidade.**

**O metodo tem precedente e ele desconta a novidade metodologica.** Restringir a intersecao das
janelas para comparar configuracoes de tamanhos diferentes e tecnica do proprio acervo, em outra
linha:
`legacy/brain/concluidas/coordenadas_primoriais/resultados/c40_horizonte_memoria_temporal_200m_2026-05-13.md`,
secao *Comparacao Justa em Janelas Comuns* (janelas `15..19`), congelado neste bundle. Esta tarefa
estende a tecnica do **estimador** (`CV`) para o **detrending**; a contribuicao e a medicao, e nao
a tecnica.

### As fronteiras que voce nao atravessa

1. **`R-09` retratou a soma.** Todo `theta` desta tarefa e calculado sobre `Σa_p/√p`. Restringir o
   detrending nao promove nada: nem menos amostras no ajuste nem mais escalas transformam um
   `theta` sobre soma retratada em medida de GRH. Nada aqui conclui que a soma e a certa, que
   `theta_lin` perto de `0.89` mede GRH, ou que `0.503` esta ao alcance;
2. **`C-013` esta retratado e nao volta a valer aqui.** Voce mede deslocamento de minimizador, e
   so;
3. **`theta` RAW nao e desta tarefa.** O refinador vai marcar `SATURADO-NAO-REFINADO` com
   `iters = 0` (`OP-318`, `OP-198`, `T-089` na fila). Registre a marca e siga; **nao invente
   digito**. Se a saturacao mudar de comportamento com o detrending restrito, isso e
   **reportagem** e vai para `outbox/propostas.md` como material para `T-089`;
4. **`LOG` e `LOGFIT` sao contexto, e a reportagem e obrigatoria.** `cv_at` e a mesma funcao para
   os quatro modos e os quatro serao refinados de graca. **Reporte a tabela por modo** e **nao
   conclua** qual modo e o certo: isso e `OP-304`, `T-087` e fronteira alheia. Atencao: o
   detrending restrito muda `lin`, `logg` e `logfit` **os tres**, e nao so `lin` — `A` e `B`
   entram em `logg` e `logfit` (`:246-248`);
5. **A dependencia de escala e `OP-332`**, congelada aqui e `aberta`, `papel_alvo` `curador`. Todo
   numero seu sobre comparacao entre escalas e **material para `OP-332`** e vai por
   `outbox/propostas.md`. **Nao abra oportunidade nova sobre a dependencia de escala.** Sobre o
   modo de detrending, `OP-345` ja esta aberta; sobre o no-op de 10^6, `OP-364`; sobre o
   confundidor do nivel e a relocacao do minimo, `OP-365`. **Sao quatro oportunidades ja abertas e
   congeladas neste bundle: encaminhe material, nao registre de novo;**
6. **Nao ajuste lei de escala.** Quatro pontos nao sustentam `s ~ N^-g`, e propor formula fechada
   aciona o gate de tautologia, que nesta tarefa nao tem objeto e deve continuar sem ter;
7. **Nao promova claim.** A barra e `AGENTS.md` §2.5 e quem a atravessa e o `revisor-integrador`,
   e nao voce;
8. **Nao escreva em `legacy/`.** O `obsidian/` que a instrucao herdada de `planejar.js` cita **nao
   existe mais**: o commit `425706c` (2026-08-18) o renomeou para `legacy/` sem mover conteudo
   (`OP-170`, `OP-233`, as duas ja abertas — **nao registre de novo**). A proibicao vale para o
   caminho novo. Escreva **so** na `outbox/`.

### Criterios de aceitacao

1. as 8 corridas obrigatorias anexadas, cada uma com os tres digests, a linha de compilacao e o
   tempo de parede no cabecalho;
2. o par de controle de reproducao a 10^6 anexado, e o `diff` contra a primeira corrida de 10^6
   reportado (vazio ou nao — **se nao for vazio, isso e o resultado**, e nao um erro a esconder);
3. a serie duplamente restrita nos quatro pontos, com `alpha_refinado` a 12 digitos, lida da linha
   `REFINO LINEAR`;
4. o veredito do criterio de morte ponto a ponto contra a tabela de `T-096:resultado` §6
   transcrita acima, em multiplos de `1e-5`, **sem reescrever o criterio**;
5. `tabelas/tabela_coeficientes.txt` com `mu_R1`, `mu_R2`, `mu_R3`, `A`, `B` e `R2` das 8
   corridas, lado a lado com a tabela de `T-096:resultado` §10 transcrita acima — **o slot existe
   porque `T-096` teve de por essa tabela no corpo por falta de slot (§10 e §16 dela)**;
6. `tabelas/tabela_comparacao_t096.txt` com o **nivel**: `alpha_refinado` duplamente restrito x
   restrito (`T-096`) x livre, nos quatro pontos, por `RC-T-096` Achado 1. Reportar, nao concluir;
7. a leitura de `mu` efetivamente rodada, declarada explicitamente, com as tres impressas em toda
   saida;
8. a tabela por modo (`RAW`, `LINEAR`, `LOG`, `LOGFIT`), reportada e nao concluida (fronteira 4);
9. a barra de erro pela curvatura da bacia, **nao** pela largura do bracket (`OP-339`);
10. os dois tempos de 10^9 reportados como ponto novo de `OP-341`;
11. anomalias reportadas **antes** de interpretadas;
12. material para `OP-332`, `OP-345`, `OP-364` e `OP-365` em `outbox/propostas.md`, sem abrir
    oportunidade nova sobre nenhum dos quatro temas.

### `find_theta_refinado.patch` — transcrito integral

Extraido por `cat research/tarefas/T-096/outbox/codigo/find_theta_refinado.patch`. Nao entra como
fonte congelada porque `.patch` nao tem front matter e `montar-contexto.js` so resolve fonte com
front matter (`OP-174`, ja aberta — **nao registre de novo**).

```diff
--- m2_ec_logdetrend.cpp	2026-08-21 12:08:18.294912900 -0300
+++ m2_ec_logdetrend_refinado.cpp	2026-08-21 12:09:22.560475100 -0300
@@ -254,44 +254,122 @@
                 {5e8,1e9,"[500M,1G]"}};
     int NW=7;
 
-    // Find theta for each method
-    auto find_theta = [&](int mode) -> pair<double,double> {
+    // === FUNCAO OBJETIVO EXTRAIDA (T-093) ===
+    // Corpo verbatim do laco original de find_theta (linhas 262-276 do fonte
+    // congelado bcedb551...), agora funcao de (alpha, mode). O ramo `vv<4`
+    // devolve 1e30, que reproduz exatamente o `continue` original: com bc
+    // iniciando em 1e30 e comparacao estrita `d<bc`, o ponto nunca e escolhido.
+    auto cv_at = [&](double alpha, int mode) -> double {
+        double mv[7]={};int cc[7]={};
+        for(auto&s:ds){
+            double val;
+            switch(mode){case 0:val=s.raw;break;case 1:val=s.lin;break;
+                         case 2:val=s.logg;break;default:val=s.logfit;}
+            val=val*val/pow(s.X,2*alpha);
+            for(int w=0;w<NW;w++)if(s.X>=wins[w].lo&&s.X<=wins[w].hi){mv[w]+=val;cc[w]++;}
+        }
+        double m=0;int vv=0;
+        for(int w=0;w<NW;w++)if(cc[w]>0){mv[w]/=cc[w];m+=mv[w];vv++;}
+        if(vv<4)return 1e30;
+        m/=vv;
+        double d=0;for(int w=0;w<NW;w++)if(cc[w]>0)d+=(mv[w]-m)*(mv[w]-m);
+        d=sqrt(d/vv)/(m+1e-30);
+        return d;
+    };
+
+    // === REFINAMENTO LOCAL (T-093) ===
+    // Estagio 1: a varredura original, intacta, produz o bracket.
+    // Estagio 2: secao aurea sobre [alpha_{i-1}, alpha_{i+1}], padrao de
+    //            legacy/labs/curvas_elipticas_schoof/codigo/zeros_LE_v2.cpp:176-190.
+    // Argmin no extremo da varredura NAO tem bracket: marcado saturado e
+    // devolvido com o valor da grade, sem refinar (OP-318 / OP-198).
+    struct ThetaRes {
+        double theta, cv;        // valores publicados
+        double a_grid, a_ref;    // alpha vencedor da grade, alpha refinado
+        double bracket, step;    // largura final do bracket, passo da grade
+        int iters; bool saturated;
+    };
+    auto find_theta = [&](int mode) -> ThetaRes {
         // mode: 0=raw, 1=lin, 2=log, 3=logfit
-        double ba=0, bc=1e30;
+        double ba=0, bc=1e30; int bi=-1;
+        vector<double> ga, gc;
         for(int ti=0;ti<4000;ti++){
             double alpha=-0.3+1.0*ti/3999.0;
-            double mv[7]={};int cc[7]={};
-            for(auto&s:ds){
-                double val;
-                switch(mode){case 0:val=s.raw;break;case 1:val=s.lin;break;
-                             case 2:val=s.logg;break;default:val=s.logfit;}
-                val=val*val/pow(s.X,2*alpha);
-                for(int w=0;w<NW;w++)if(s.X>=wins[w].lo&&s.X<=wins[w].hi){mv[w]+=val;cc[w]++;}
-            }
-            double m=0;int vv=0;
-            for(int w=0;w<NW;w++)if(cc[w]>0){mv[w]/=cc[w];m+=mv[w];vv++;}
-            if(vv<4)continue;m/=vv;
-            double d=0;for(int w=0;w<NW;w++)if(cc[w]>0)d+=(mv[w]-m)*(mv[w]-m);
-            d=sqrt(d/vv)/(m+1e-30);
-            if(d<bc){bc=d;ba=alpha;}
+            double d=cv_at(alpha,mode);
+            ga.push_back(alpha); gc.push_back(d);
+            if(d<bc){bc=d;ba=alpha;bi=ti;}
+        }
+        int NT=(int)ga.size();
+        double step=(NT>1)?(ga[1]-ga[0]):0.0;
+        if(bi<=0||bi>=NT-1){
+            // saturado: sem ponto a direita (ou a esquerda) para fechar o intervalo
+            return {ba+0.5, bc, ba, ba, step*2.0, step, 0, true};
         }
-        return {ba+0.5, bc};
+        double lo=ga[bi-1], hi=ga[bi+1];
+        double gr=(sqrt(5.0)-1)/2;
+        int iter=0;
+        for(;iter<60;iter++){
+            double d=hi-lo;
+            double t1=hi-gr*d, t2=lo+gr*d;
+            double f1=cv_at(t1,mode), f2=cv_at(t2,mode);
+            if(f1<f2)hi=t2;else lo=t1;
+        }
+        double aref=(lo+hi)/2;
+        double cref=cv_at(aref,mode);
+        return {aref+0.5, cref, ba, aref, hi-lo, step, iter, false};
     };
 
-    auto [t_raw,cv_raw] = find_theta(0);
-    auto [t_lin,cv_lin] = find_theta(1);
-    auto [t_log,cv_log] = find_theta(2);
-    auto [t_logfit,cv_logfit] = find_theta(3);
+    ThetaRes r_raw    = find_theta(0);
+    ThetaRes r_lin    = find_theta(1);
+    ThetaRes r_log    = find_theta(2);
+    ThetaRes r_logfit = find_theta(3);
+    double t_raw=r_raw.theta,       cv_raw=r_raw.cv;
+    double t_lin=r_lin.theta,       cv_lin=r_lin.cv;
+    double t_log=r_log.theta,       cv_log=r_log.cv;
+    double t_logfit=r_logfit.theta, cv_logfit=r_logfit.cv;
 
     printf("============================================================\n");
     printf("  RESULTADO: theta_EC por metodo de detrending\n");
     printf("============================================================\n");
-    printf("  %-18s  theta     CV\n","Metodo");
-    printf("  %-18s  %.4f    %.4f\n","RAW (nenhum)",t_raw,cv_raw);
-    printf("  %-18s  %.4f    %.4f\n","LINEAR (mu*pi)",t_lin,cv_lin);
-    printf("  %-18s  %.4f    %.4f\n","LOG (C*lnX)",t_log,cv_log);
-    printf("  %-18s  %.4f    %.4f\n","LOGFIT (A*lnX+B)",t_logfit,cv_logfit);
-    printf("  %-18s  %.4f    (referencia)\n\n","theta_Riemann",0.503);
+    printf("  %-18s  theta           CV\n","Metodo");
+    printf("  %-18s  %.10f    %.10f\n","RAW (nenhum)",t_raw,cv_raw);
+    printf("  %-18s  %.10f    %.10f\n","LINEAR (mu*pi)",t_lin,cv_lin);
+    printf("  %-18s  %.10f    %.10f\n","LOG (C*lnX)",t_log,cv_log);
+    printf("  %-18s  %.10f    %.10f\n","LOGFIT (A*lnX+B)",t_logfit,cv_logfit);
+    printf("  %-18s  %.10f    (referencia)\n\n","theta_Riemann",0.503);
+
+    // --- T-093: diagnostico do refinamento, por modo ---
+    // Sem estes quatro numeros nao ha como distinguir "convergiu no mesmo ponto"
+    // de "nao mexeu em nada", nem conferir que o refinamento convergiu.
+    {
+        const char* nm[4]={"RAW","LINEAR","LOG","LOGFIT"};
+        ThetaRes rr[4]={r_raw,r_lin,r_log,r_logfit};
+        printf("  REFINO  passo_da_grade = %.12e\n", r_lin.step);
+        printf("  %-8s %-18s %-18s %-14s %-6s %s\n",
+               "modo","alpha_grade","alpha_refinado","bracket_final","iters","estado");
+        for(int i=0;i<4;i++){
+            printf("  REFINO %-8s %.12f %.12f %.6e %5d %s\n",
+                   nm[i], rr[i].a_grid, rr[i].a_ref, rr[i].bracket, rr[i].iters,
+                   rr[i].saturated ? "SATURADO-NAO-REFINADO" : "refinado");
+        }
+        printf("  REFINO  deslocamento LINEAR (refinado - grade) = %.12e\n",
+               r_lin.a_ref - r_lin.a_grid);
+        printf("\n");
+    }
+
+    // --- T-093: varredura densa de CV(alpha) na bacia do theta LINEAR ---
+    // argmin da grade +/- 3 passos, 200 pontos por passo (1201 pontos).
+    // Unica evidencia que separa "a grade mudou a funcao objetivo" de
+    // "a bacia nao e unimodal". Custo: 1201 avaliacoes de um modo so.
+    {
+        printf("  CURVA_CV_HEADER modo=LINEAR argmin_grade=%.12f passo=%.12e pontos=1201 raio=3passos\n",
+               r_lin.a_grid, r_lin.step);
+        for(int j=-600;j<=600;j++){
+            double alpha=r_lin.a_grid + j*(r_lin.step/200.0);
+            printf("  CURVA_CV %+5d %.15f %.15e\n", j, alpha, cv_at(alpha,1));
+        }
+        printf("  CURVA_CV_END\n\n");
+    }
 
     // Print M2 table for LOGFIT (the theoretically correct one)
     double alphas[]={0.00,0.10,0.20,0.30,0.40,0.50};
```

### `restringir-janelas.sed` — transcrito integral

Extraido por `cat research/tarefas/T-096/outbox/codigo/restringir-janelas.sed`. Mesmo motivo:
`.sed` sem front matter (`OP-174`).

```sed
# T-096 — restringe a funcao objetivo `cv_at` as janelas comuns as quatro escalas.
# Aplicar sobre o fonte congelado ja com `find_theta_refinado.patch`.
# Uso: sed -i -f restringir-janelas.sed <copia.cpp>   (NW_CV=4; a configuracao
# livre de controle usa a MESMA cadeia com 7 no lugar de 4)
#
# 1) introduz a constante nova logo apos `int NW=7;` — NW NAO e alterado, porque
#    a mesma constante governa a tabela M2 de censo (m2_ec_logdetrend.cpp:301).
s|^    int NW=7;$|    int NW=7;\n    int NW_CV=4;  // T-096: janelas comuns as quatro escalas|
# 2) troca NW por NW_CV nos tres lacos de `cv_at`. O alvo `w<NW;w++` casa os tres
#    e NAO casa `wi<NW;wi++` da tabela M2, porque a variavel de laco tem outro nome.
s/w<NW;w++/w<NW_CV;w++/g
```

### `curvatura.js` — transcrito integral

Extraido por `cat research/tarefas/T-096/outbox/codigo/curvatura.js`. Mesmo motivo dos outros
dois (`OP-174`). E a ferramenta do criterio de aceitacao 9. Uso, verbatim de
`T-096:resultado` §11: `node <curvatura.js> <saida> <alpha_ref> 5.0e-4` — **janela fixa em
`alpha` de `5.0e-4`** (`RC-T-093` Achado 1), `CV = c*u^2 + b*u + a0`, resolucao
`sqrt(eps*CV_min/c)`. A contagem de pontos difere entre `baseline` e `ambas` (800 contra 750 em
`T-096`) porque a janela e fixa em `alpha` e a densidade da curva densa e `passo/200`, que
difere entre as variantes: **e comportamento pedido, e nao descuido.**

```js
const fs=require('fs');
const [f,aref,hw]=[process.argv[2],parseFloat(process.argv[3]),parseFloat(process.argv[4])];
const pts=fs.readFileSync(f,'utf8').split(/\r?\n/)
  .filter(l=>/^\s*CURVA_CV\s+[+-]/.test(l)).map(l=>l.trim().split(/\s+/))
  .map(t=>({a:parseFloat(t[2]),cv:parseFloat(t[3])}))
  .filter(p=>Math.abs(p.a-aref)<=hw);
let S=[0,0,0,0,0], T=[0,0,0];
for(const p of pts){const u=p.a-aref;let uk=1;for(let k=0;k<5;k++){S[k]+=uk;uk*=u;}
  T[0]+=p.cv;T[1]+=p.cv*u;T[2]+=p.cv*u*u;}
const A=[[S[0],S[1],S[2],T[0]],[S[1],S[2],S[3],T[1]],[S[2],S[3],S[4],T[2]]];
for(let i=0;i<3;i++){let q=i;for(let k=i+1;k<3;k++)if(Math.abs(A[k][i])>Math.abs(A[q][i]))q=k;
  [A[i],A[q]]=[A[q],A[i]];
  for(let k=i+1;k<3;k++){const m=A[k][i]/A[i][i];for(let j=i;j<4;j++)A[k][j]-=m*A[i][j];}}
const x=[0,0,0];
for(let i=2;i>=0;i--){let s=A[i][3];for(let j=i+1;j<3;j++)s-=A[i][j]*x[j];x[i]=s/A[i][i];}
const c=x[2], eps=2.220446049250313e-16, cvmin=Math.min(...pts.map(p=>p.cv));
console.log({n:pts.length, c, delta:eps*cvmin, resolucao:Math.sqrt(eps*cvmin/c)});
```

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | legacy/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | legacy/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| CCL-C40-HORIZONTE-MEMORIA-TEMPORAL-200M-2026-05-13 | legacy/brain/concluidas/coordenadas_primoriais/resultados/c40_horizonte_memoria_temporal_200m_2026-05-13.md | b7eefb8f45c594959ef1659c90b31e54db782cd38b4ba908f925869f66872df3 | fonte cientifica autoritativa |
| research.manifesto | research/MANIFESTO.md | bd653976788a6836a9930af55b3a951609d752e89f1e9ecb7dca0391d1c6b653 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | c0eae04d9ac7282f204d5297631b5d9852fe181d8d4326cd82420301aa053ae1 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 66a2fc0d49eca0ff1044cb763f7f240fbc4e929ec5138ff223935dcad9562864 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | 7d48ba5dcc613a7e44342ae89e4d8f56b92d2254e5de90b935cf7866b6f3d4ff | perfil normativo e papel |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 46d1d07e25884b403c8c3e936591cafd7c88a70686b76a48b84fad3856d3bae3 | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | e6b7c219f8fe63518706e3c2a08d814f11d41e3f36edf808346758da50e260c0 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 7fcd35698fcbd69100190abe21508e97d8cab19254d9bd5f69c38a0c9ab13e80 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | c05e2537a0bc681649bd3388eb36df2d206ab246576975c03e093f7b8ff93e38 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 130ccb3ac16d3025155666d66e90ea13584025ae2aa6de26c5328db6f8c730ce | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| PSQ-CODIGO-M2-EC-LOGDETREND | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp | bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a | o programa a rodar: detrending em :228-248 (mu em :229, Log fit em :236-238 — os dois alvos do passo 3), alvos de amostragem log-espacados em :156-158, wins[] em :251-254, int NW=7 em :255, cv_at/find_theta em :257-279, tabela M2 de censo em :299-308 (a que NAO muda), MAX_P em :138 |
| PSQ-CODIGO-M2-EC-FAST | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e | doador das duas trocas que definem baseline x ambas: amostragem em :149-150 (troca B) e grade em :273-274 (troca A) |
| SRC-BRAIN-FRONTEIRA-F-02 | legacy/brain/fronteiras/F-02_curvas_elipticas.md | 9dc44baf573f0e3f93f9629ced987ba9234aee10eedcf5d12e99744df9d67ae7 | portao de precedencia: retracted: [C-012, C-013] em :7, e a retratacao da INTERPRETACAO de C-013 em :30, fora do ledger de RETRACTIONS |
| T-096:resultado | research/tarefas/T-096/outbox/resultado.md | b9a038e821cd7d563cafbdd25c3b924dfc0e4ea645aaf42bd7112dfef9645cc5 | a entrega imediatamente anterior e a fonte da serie que o criterio compara: secao 6 e 6.1 (a serie restrita, os quatro alpha_refinado, o veredito), secao 9 (o censo de janelas, vv=4 nas 13 corridas), secao 10 (os tres residuos e a tabela de coeficientes que esta tarefa desloca), secao 11 (a barra de erro pela curvatura), secao 3 (ambiente, linha de compilacao e as 13 corridas), secao 13 (tempos de parede). FONTE DE NUMERO, NAO DE TESE: tarefa em em_revisao, com RC-T-096 maior e ABERTA mandando reescrever secoes 0, 4 e 6 |
| PROP-T-096 | research/tarefas/T-096/outbox/propostas.md | 385c591f64c61b3f052bd380efccd7243ba6df7565c3f780893c617ea465de73 | a proposta que criou esta tarefa, verbatim: objetivo e criterio de morte integrais; e a secao Decisao de agente-2 em 2026-08-24, que a confirmou e recusou a proposta 1 encaminhando-a como OP-364 |
| RC-T-096 | research/revisoes/RC-T-096-a-entrega-mede-o-contraste-e-nao-o-nivel-restringir-as-janel.md | 850de4369a07dd070fa3e5f75a6ece4f1a4a68120f7cb2ecefb363b251d9dd7b | parecer de merito de T-096, severidade maior e ABERTA: Achado 1 (o nivel nao e medido, e restringir as janelas o desloca de 35x a 112x o que desloca o contraste — a razao do criterio de aceitacao 6), Achados 2 e 3, a Explicacao rival que virou OP-365, e os tres consertos sem corrida nova |
| T-094:resultado | research/tarefas/T-094/outbox/resultado.md | 08ff571dabb670982bb4853774a93ca169154e750dd7cb52334ec2bbc04d2f4a | a serie de JANELAS LIVRES, terceira coluna do criterio de aceitacao 6: secao 11 (os quatro pontos e os alpha_refinado livres), secao 10 (vv e as sete contagens por janela), secao 6 (os dois nulos e os tres diff de bit-identidade) |
| OP-364 | research/oportunidades/OP-364-o-ponto-de-10-6-do-criterio-de-morte-de-t-096-e-t-098-nao-po.md | 4523d1a24425df8769f93a0aa7d1a91f52415d66cc70e5e310243b449b0f6703 | o no-op de 10^6 medido para T-096, ABERTA: o defeito 2 desta montagem e o mesmo defeito um nivel adiante. Destino de todo material seu sobre o ponto de 10^6. NAO abrir oportunidade nova |
| OP-365 | research/oportunidades/OP-365-o-contraste-ambas-baseline-e-comparado-entre-configuracoes-c.md | b04d226498ca4eb003c7739bd76c3d6bc4e872d9be3eaf120c774027ec0327fa | a explicacao rival viva que esta tarefa NAO exclui — o contraste pode ser consequencia da relocacao do minimo. ABERTA, por RC-T-096. Fronteira 5, e destino de todo material sobre nivel x contraste |
| OP-332 | research/oportunidades/OP-332-a-separacao-entre-m2-ec-fast-e-m2-ec-logdetrend-e-8e-4-a-10-.md | 0d99f3c86b0422887e6208ff7703d8426934696057d4fba5a0d5284ebedbecc3 | a pergunta que esta tarefa serve: a dependencia de escala, ABERTA, papel_alvo curador. Fronteira 5, e o destino de todo material sobre comparacao entre escalas |
| OP-345 | research/oportunidades/OP-345-entrega-de-t-094-conclui-sobre-a-escala-enquanto-as-mesmas-c.md | 1f9e3ac7c96338d0b8da787ea68ad4a36a1df9d0b516f60455be1de922597921 | o confundidor do modo de detrending, ABERTA: destino de todo material seu sobre modo x escala. Fronteira 5 |
| OP-339 | research/oportunidades/OP-339-bundle-de-t-093-manda-ler-a-largura-final-do-bracket-como-ba.md | 9538f16e2bd46c3ecc28e73b41c3b0a3684b225b159828ceda113f200bf0fefb | papel_alvo montador-contexto: a instrucao de barra de erro que T-093 recebeu errada e que este bundle NAO repete. Criterio de aceitacao 9 |
| OP-340 | research/oportunidades/OP-340-secao-aurea-de-find-theta-e-de-zeros-le-v2-cpp-roda-60-itera.md | 6525e6954314e7e42b9e3ff2c7b4f709d9c3124e11ac2dd9c35282bd77f1b56e | 60 iteracoes sem criterio de parada: herdada sem conserto, de proposito, para manter comparabilidade com T-093, T-094 e T-096 |
| OP-341 | research/oportunidades/OP-341-corridas-de-10-9-de-m2-ec-logdetrend-levaram-3322-6s-a-3339-.md | 2759b8063ea62f61a58d9d26d67a7373939247da27df96f29729f603a342c0d0 | o custo de 10^9 sem causa atribuida: as suas duas corridas de 10^9 sao ponto novo dessa comparacao. Criterio de aceitacao 10 |
| OP-344 | research/oportunidades/OP-344-a-allowlist-da-outbox-de-t-094-enumera-saidas-por-escala-e-r.md | 39f0f972cd723a2c1bbf81d9ab7a46c562868782c7c9966452de1a842ca93384 | a allowlist por escala que recusou o controle de reproducao de T-094: o defeito que a outbox desta montagem existe para nao repetir. Criterio de aceitacao 2 |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-096/outbox/tabelas/ (18 arquivos, 1.044.667 bytes por `du -sb`) | `.txt` sem front matter, e `montar-contexto.js` so resolve fonte com front matter (`OP-174`, ja aberta). Sozinha a pasta estoura o teto de 1.000.000 bytes. Os numeros de que esta tarefa precisa — os oito `alpha_refinado` de §6, os coeficientes de §10, as resolucoes de §11 — estao **transcritos integrais** na secao Instrucoes, a partir de `T-096:resultado`, que esta congelado |
| research/tarefas/T-096/outbox/codigo/find_theta_refinado.patch | idem `OP-174` (`.patch` sem front matter). **Transcrito integral** na secao Instrucoes, inserido por script e nao a mao |
| research/tarefas/T-096/outbox/codigo/restringir-janelas.sed | idem `OP-174` (`.sed`). **Transcrito integral** na secao Instrucoes |
| research/tarefas/T-096/outbox/codigo/curvatura.js | idem `OP-174`. **Transcrito integral** na secao Instrucoes, com o uso e a janela fixa de `5.0e-4` |
| research/tarefas/T-096/outbox/codigo/medir-janelas-comuns.sh | idem `OP-174` (`.sh`). A ordem dos nove passos e as verificacoes nos dois sentidos estao descritas nas secoes *A edicao* e *As corridas*; o passo 3 e novo e so existe aqui |
| research/tarefas/T-090/outbox/resultado.md | o ambiente e o custo: `T-096:resultado` §3 (maquina, linha de compilacao, as 13 corridas) e §13 (tempos de parede) cobrem o mesmo, e sao da corrida imediatamente anterior a esta |
| research/tarefas/T-093/outbox/resultado.md | os pontos livres das pontas ja chegam por `T-094:resultado` §11, que e a serie livre completa dos quatro pontos |
| research/tarefas/T-087/outbox/resultado.md | a linha de base antiga; `T-090` §4.3.1 a rerodou e reproduziu os quatro numeros exatamente, e `T-094:resultado` ja carrega o que sobrou |
| research/revisoes/RC-T-094-*.md, RC-T-093-*.md, RC-T-090-*.md | pareceres das entregas anteriores. O parecer vivo contra a fonte desta tarefa e `RC-T-096`, congelado. `RC-T-093` Achado 1 (janela fixa em `alpha`) e `RC-T-094` Achado 1 (a tabela por modo) chegam **citados com a medicao** dentro de `T-096:resultado` §11 e §7, congelados |
| research/tarefas/T-098/ | tarefa duplicada de `T-096`, byte a byte no objetivo e no criterio de morte (medido em `OP-364`); congela-la convidaria a executar a mesma medicao duas vezes |
| research/tarefas/T-089/tarefa.md | a tarefa do eixo RAW, declarada fora do escopo pela fronteira 3; congela-la convidaria a executa-la |
| legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend_v3.cpp | ancora da atribuicao de 0.8934, pergunta ja respondida por T-087 e reconfirmada por T-090 |
| legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp | ancora do 0.894 antigo; mesma pergunta de atribuicao, ja respondida |
| legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_detrended.cpp e m2_ec_logdetrend_v2.cpp | variantes que nenhuma das tres edicoes do passo 3 toca e que nenhuma medicao desta linha usa |
| legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_logdetrend_scale10.cpp | idem; e `REGISTRY.md:250` marca a combinacao *detrend logaritmico + escala 10^10* como abandonada, e 10^10 nao e escala desta tarefa |
| legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_logdetrend.cpp | segunda copia do MESMO arquivo pedido (mesmo nome, outra pasta). A entidade nao esta em `propriedade.md`, logo resolve para a raiz legada, e o caminho autoritativo desta linha e o de `brain/codigo/pesquisas/`, que e o que T-093, T-094 e T-096 usaram. Incluir os dois seria congelar duas origens para a mesma coisa |
| legacy/labs/curvas_elipticas_schoof/codigo/zeros_LE_v2.cpp | precedente de metodo da secao aurea, ja citado por `:176-190` dentro do proprio patch transcrito aqui |
| research/linhagens/ccl/CCL-c40-horizonte-memoria-temporal-200m-2026-05-13.md | projecao em `research/` do precedente de metodo que entra pelo lado legado: `propriedade.md` registra a entidade em fase `validada`, logo `legacy/` e autoritativo. Incluir os dois lados seria dual-write |
| research/oportunidades/OP-174, OP-198, OP-233, OP-170, OP-304, OP-318, OP-336 | citadas por ID nas Instrucoes como razao de decisao de montagem (formato sem front matter, eixo RAW, o rename de `obsidian/`, o modo de detrending, o teto da grade, o congelamento de outbox nao concluida). Nenhuma delas e insumo de medicao desta tarefa: o executor precisa saber que existem e que **nao deve registra-las de novo**, e isso esta escrito. Congela-las somaria ~25 KB sem mudar nenhuma corrida |
| research/projecoes/retrospectiva-2026-08-12.md a retrospectiva-2026-08-21.md (10 arquivos existentes no disco no instante desta montagem) | **excluidas por decisao, e nao por esquecimento** — `OP-367` mediu bundle que omitiu projecoes existentes sem nenhuma linha de exclusao. Sao projecoes de processo (o pulso da pesquisa), e esta tarefa e de medicao numerica: nenhuma delas entra em nenhum dos 12 criterios de aceitacao |
| research/tarefas/T-097/ (concluida) e research/tarefas/T-099/ (bloqueada, duplicata de T-097) | **existem, foram lidas, e ficam fora por escopo.** As duas medem `ambas - baseline` em 3 escalas intermediarias (`2e6`, `3.16e6`, `6e6`) com o detrending **livre** — outro eixo. O criterio de morte desta tarefa compara **so** os quatro pontos de `T-096:resultado` §6, e nenhum deles vem de T-097. Registrado aqui, e nao em silencio, para que a ausencia nao seja lida como esquecimento |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao existia
> enquanto a entrega que o localizava estava no repositorio ha dois dias (`OP-027`).

`cruzarRegistro` nao devolveu linha: nenhuma entidade desta ordem e claim com ID de registro, e o
cruzamento casa por titulo e por chave extraivel. Registro a varredura manual que fiz no lugar,
para que a tabela vazia nao seja lida como *"ninguem olhou"*. Comando das quatro primeiras linhas:
`grep -rl "6.638792e-4|3.118020e-3|1.592786e-3|1.326425e-3" --include=*.md research/ legacy/`,
com `/bundle/` filtrado fora — 18 arquivos, todos triados.

| caminho | o que ja mediu | como foi achado |
|---|---|---|
| research/tarefas/T-096/outbox/resultado.md | os quatro pontos da serie **restrita** que o criterio desta tarefa compara, os tres residuos de §10, as resolucoes de §11 | grep pelas quatro constantes da serie restrita |
| research/revisoes/RC-T-096-a-entrega-mede-o-contraste-e-nao-o-nivel-restringir-as-janel.md | o **nivel**: deslocamento de `theta` de ate `0.1193` a 10^8, de 35x a 112x o deslocamento do contraste. E o parecer `maior` e ABERTO contra a fonte desta tarefa | idem |
| research/oportunidades/OP-364-o-ponto-de-10-6-do-criterio-de-morte-de-t-096-e-t-098-nao-po.md | que o ponto de 10^6 do criterio de `T-096` nao pode falhar por construcao. ABERTA: **NAO abrir oportunidade nova** sobre o no-op de 10^6 | idem |
| research/oportunidades/OP-365-o-contraste-ambas-baseline-e-comparado-entre-configuracoes-c.md | a explicacao rival do minimo relocado, viva e nao excluida por esta tarefa. ABERTA | idem |
| research/tarefas/T-094/outbox/resultado.md | os quatro pontos da serie **livre**, terceira coluna do criterio de aceitacao 6 | idem |
| research/tarefas/T-097/outbox/resultado.md | 3 escalas intermediarias (`2e6`, `3.16e6`, `6e6`) com detrending **livre**. Concluida. Outro eixo: nao entra em nenhum dos 12 criterios de aceitacao, e esta na tabela de Exclusoes | idem |
| research/oportunidades/OP-342-criterio-de-morte-de-t-094-diz-intervalo-interpolado-e-as-du.md | o achado irmao sobre a **letra** de um criterio de morte desta linhagem: e a razao pela qual esta montagem mede os dois defeitos do enunciado **antes** de mandar rodar, em vez de reescrever o criterio | idem |
| research/tarefas/T-098/tarefa.md e research/tarefas/T-099/tarefa.md | duplicatas byte a byte de `T-096` e de `T-097`. Nenhuma das duas mede o detrending restrito | idem |
| legacy/brain/.research/RETRACTIONS.md | `R-09` (a soma) e `R-10` (o `theta_S1`). **Nenhuma linha alcanca detrending restrito, `mu_linear`, `C_log` ou janelas comuns** — ver o portao de precedencia nas Instrucoes | `cat` integral, 21 linhas |
| legacy/brain/concluidas/coordenadas_primoriais/resultados/c40_horizonte_memoria_temporal_200m_2026-05-13.md | precedente de **metodo**: restringir a comparacao as janelas comuns (15..19) para comparar configuracoes de tamanhos diferentes. Outra linha de pesquisa, outro objeto, nenhuma colisao de claim | congelado nesta ordem, pela entidade `CCL-C40-...` |
