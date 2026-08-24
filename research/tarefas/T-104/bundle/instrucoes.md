---
id: bundle:355281ff-7d3a-4ff8-bb5e-797d524a85fb:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:355281ff-7d3a-4ff8-bb5e-797d524a85fb
---

# Instrucoes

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

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
