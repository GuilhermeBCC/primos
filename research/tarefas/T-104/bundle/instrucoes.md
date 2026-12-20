---
id: bundle:9c446dd9-f9c1-4781-85eb-44099574a835:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:9c446dd9-f9c1-4781-85eb-44099574a835
---

# Instrucoes

### REMONTAGEM de 2026-12-10 (sub-wf1210-6) — o que mudou desde a montagem de 2026-08-24

O bundle de 2026-08-24 nunca foi usado (tres bloqueios, ultimo em `OP-576`). Esta remontagem preserva o texto cientifico da montagem original (os dois defeitos, as tres leituras de `mu`, a cadeia de tres patches, as corridas, os 12 criterios) e corrige so o que o repositorio mudou. **Nao ha decisao cientifica nova aqui.**

1. **Programa a editar.** `m2_ec_logdetrend.cpp` nao existe em `fontes-legadas/` (`find fontes/fontes-legadas -name 'm2_ec_logdetrend*'` nao o acha; `OP-576`, encerrada em 2026-12-10). Entra a copia recuperada por `T-211` (`concluida`): `sha256sum research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp` = `bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a`, o digest que o criterio exige. Onde o texto abaixo diz `arquivos/legacy/...`, leia o caminho de `T-211` acima; o doador `m2_ec_fast.cpp` esta em `arquivos/fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/` (sha `4a367ad3...`).
2. **Nomes de pasta.** Os comandos e caminhos datados da montagem original (`legacy/brain/...`) sao registro historico de 2026-08-24 e nao se reescrevem (`AGENTS.md` §2.4); a raiz legada de hoje e `fontes-legadas/`. `F-02_curvas_elipticas.md` **nao existe** em `fontes/fontes-legadas/brain/fronteiras/` (`ls` devolve ausente): as duas linhas sobre ele ficam como leitura datada de agosto, nao reconferida.
3. **Portao de precedencia refeito sobre a raiz de hoje.** `node research/ferramentas/portao-precedencia.js buscar` com 8 termos (`mu_linear`, `C_log`, `logdetrend`, `detrend`, `janelas comuns`, `common window`, `C-013`, `R-09`) em `REGISTRY.md`, `.research/RETRACTIONS.md` e `.research/STATE.md` de `fontes/fontes-legadas/brain/`, controles `C-013::REGISTRY.md` e `R-09::RETRACTIONS.md` (os dois passaram): 3 arquivos varridos, `total_hits` 12 (R-09 6, detrend 3, C-013 3); **zero hits para `mu_linear`, `C_log`, `logdetrend`, `janelas comuns` e `common window` nestas tres fontes** — isso nao estabelece ausencia de precedente. Os hits de `detrend` sao `STATE.md:57` e `REGISTRY.md:101`, o que a montagem de agosto ja registrava.
4. **Fronteira (`AGENTS.md` §2.13).** Esta tarefa mede o deslocamento de um minimizador entre duas definicoes de funcao objetivo de um programa do proprio lab (`m2_ec_logdetrend.cpp`). Nenhum numero publicado muda se ela der certo: **e instrumento, nao avanco**, e nao abre linha nova (a tarefa existe desde 2026-08-24). `research/labs/curvas-elipticas-schoof/fronteira.md` trata outra linha (ponte curva-primo-grafo de isogenias) e fica fora (Exclusoes). A busca externa do §2.13 nao se aplica a quem nao afirma novidade; nao foi feita, e isso nao e ausencia de precedente.
5. **Estado das oportunidades congeladas** (`grep -m1 '^estado:'` em cada arquivo, 2026-12-10): `OP-364`, `OP-345`, `OP-339`, `OP-341`, `OP-344`, `OP-369`, `OP-342` estao `encerrada`; `OP-365`, `OP-332`, `OP-340` estao `aceita`. Onde o texto diz "ABERTA", leia o estado de hoje. A regra de nao abrir oportunidade nova sobre os mesmos temas continua: o material vai em `outbox/propostas.md`.
6. **As tres leituras de `mu`** (`OP-369`, congelada) continuam obrigatorias nas oito corridas.
7. **Escala de custo.** `OP-341` mede 10^9 entre 3322,6 s e 3339 s de parede. Rode as duas de 10^9 em segundo plano com log em arquivo, declare o estado da maquina e `segundos_cpu/segundos_parede` (papel §5, `OP-440`).

---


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
(`m2_ec_logdetrend.cpp`, sha `bcedb551...`, congelado em `arquivos/research/tarefas/T-211/outbox/codigo-recuperado/`):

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

### A fonte da serie: `T-096:resultado`, estado lido na REMONTAGEM de 2026-12-10

A montagem de 2026-08-24 registrou `T-096` em `em_revisao`. **Hoje (2026-12-10)**: `grep -m1 estado_operacional research/tarefas/T-096/tarefa.md` devolve `concluida` (artefato imutavel, `origem_estado` dispensado), e `sha256sum research/tarefas/T-096/outbox/resultado.md` devolve `b9a038e8...`, **o mesmo digest da montagem de agosto** — os quatro `alpha_refinado` da tabela de §6 abaixo continuam sendo os da copia congelada. `RC-T-096` segue `estado: aberta`, severidade `maior` (`grep -m1 '^estado:'`), congelado aqui. **Voce cita numero de `T-096:resultado`, e nao tese.**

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
`arquivos/research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp` (a copia recuperada por `T-211`; nao ha copia em `fontes-legadas/`), sha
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
`fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c40_horizonte_memoria_temporal_200m_2026-05-13.md`,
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
8. **Nao escreva em `fontes-legadas/` (antes `legacy/`).** O `obsidian/` que a instrucao herdada de `planejar.js` cita **nao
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

## Equivalencias de caminhos legados

- `fontes-legadas/brain/.research/RETRACTIONS.md` -> `fontes/fontes-legadas/brain/.research/RETRACTIONS.md` (sha256 `662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d`)
- `fontes-legadas/brain/.research/STATE.md` -> `fontes/fontes-legadas/brain/.research/STATE.md` (sha256 `1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab`)
- `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_detrended.cpp` -> `fontes/fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_detrended.cpp` (sha256 `f2c17abe7cdf0489186c98458b391ccde1f970adceb74e0b0ea7d6e8d376f210`)
- `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp` -> `fontes/fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp` (sha256 `4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/derivacao_ponte_multiplicativa_aditiva.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/derivacao_ponte_multiplicativa_aditiva.md` (sha256 `35c2ecf4a5ae6b6f6bdb04b0bfa600ee1c2f00a9bde3fd8a93abce65c7cee2ed`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/LOG_PESQUISA.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/LOG_PESQUISA.md` (sha256 `19c1dccab7435cfc93ab02dc0b40e3e90873dbc42310d82981b9017e9b6713b5`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c10_assinatura_hiperplanos_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c10_assinatura_hiperplanos_2026-05-10.md` (sha256 `93034553265261a7f65da550a195e569a08ebaa289791da7e11af3b4099491a4`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c11_assinatura_parcial_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c11_assinatura_parcial_2026-05-10.md` (sha256 `f83a3fac4497d045cc0a4f1afbaa7d3a1436e5adc6ec5083ccbea8cb6a2a0e62`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c12_zeta_residuo_controlado_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c12_zeta_residuo_controlado_2026-05-10.md` (sha256 `839cb18e9bdf0a4d38831b7b38bc04a0407949dd487838bd13934453ce927c91`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c13_zeta_janelas_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c13_zeta_janelas_2026-05-10.md` (sha256 `781d1173a14a669768d5160759c7b70698dca16c19117d9c962d456f5e397452`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c14_significancia_zeta_residuo_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c14_significancia_zeta_residuo_2026-05-10.md` (sha256 `e5b15855bb18364a09425917432677bda8c687b5d36037e5d01d3f956ae766ed`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c15_predicao_parcial_gaps_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c15_predicao_parcial_gaps_2026-05-10.md` (sha256 `91404a6e3230d83c048d8909e9958ed52f824c1b26b98165297416e91540e99d`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c16_predicao_multiescala_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c16_predicao_multiescala_2026-05-10.md` (sha256 `8f0819b74c2d4d7f11c5dc1cddc06a4a9534d6cb534fb84a1597a1884921d287`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c17_histograma_hierarquico_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c17_histograma_hierarquico_2026-05-10.md` (sha256 `e520da648c5d14e75fcc86923365129cb3521f93dac2d5eeed3b53354ebfb701`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c18_spoke_dead_5m_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c18_spoke_dead_5m_2026-05-10.md` (sha256 `6fd53677ea05ce95684c591d3409b2248292ada13bbf1dcbde8fbcd78f28cbdc`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c19_spoke_dead_10m_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c19_spoke_dead_10m_2026-05-10.md` (sha256 `36baff9227d2f429b70e0278b358405f573dd628ce0d101f8e10ec032b6addb5`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c20_curva_saturacao_10m_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c20_curva_saturacao_10m_2026-05-10.md` (sha256 `58d66fd29ca94fd9a77adddd8f06a1758617da907622f25b6347dc8f2f300ea3`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c21_custo_beneficio_10m_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c21_custo_beneficio_10m_2026-05-10.md` (sha256 `2bf88f9ab4e84ea5a45c0328250a7f713970845372458ccd713a6ac74bc5fdef`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c22_transferencia_temporal_10m_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c22_transferencia_temporal_10m_2026-05-10.md` (sha256 `a7deb9eb2945f976de9150e5b88c3aa4d1d463fc6f9af6afa97dee9e034e7f41`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c23_bits_por_hiperplano_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c23_bits_por_hiperplano_2026-05-10.md` (sha256 `9439be576ff2d1e900509ca79d425895af45f603395ea10b2c4f7c554f97f07f`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c24_bits_por_hiperplano_50m_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c24_bits_por_hiperplano_50m_2026-05-10.md` (sha256 `1113a0066045a1e3d0b291eac2502792ec653beb68c7f03a181b7fd7a7f1ebf1`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c25_q_fixo_vs_proporcional_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c25_q_fixo_vs_proporcional_2026-05-10.md` (sha256 `71d448608b0654dd2650a4f4bf38333848686fbd6416d6dd8dd2195d65e13ac4`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c26_alpha_fixo_10m_50m_2026-05-12.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c26_alpha_fixo_10m_50m_2026-05-12.md` (sha256 `1fe6eea0eb0311dc5798608c02a0ee5dc01d865acf72b8345f50c116e364129e`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c27_curva_i_alpha_2026-05-13.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c27_curva_i_alpha_2026-05-13.md` (sha256 `6abc92152ac47a466bd2fffdec6f60ba3695665cac7e2a1d5a0b8297510d72b9`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c28_normalizacao_assinatura_2026-05-13.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c28_normalizacao_assinatura_2026-05-13.md` (sha256 `3ae53d25d29cfca89a4f7fb324e93b0aa16abc6d4534ec352850c66b6c711b70`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c29_gaps_mask8_curva_2026-05-13.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c29_gaps_mask8_curva_2026-05-13.md` (sha256 `89e40e0426d639a0482de2cad4f36a59d56b23182bd69c51ae7140c149ce0f9b`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c30_custo_beneficio_estados_2026-05-13.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c30_custo_beneficio_estados_2026-05-13.md` (sha256 `4a514a3dbf39a915428280549a61f41cffb30c072b2196f4206fb5019ec1f66f`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c31_estabilidade_janelas_2026-05-13.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c31_estabilidade_janelas_2026-05-13.md` (sha256 `38312b871da6c1cf651b2ed53c330e2219e74646596d8572adf12cc4f2423991`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c32_predicao_gaps_oos_2026-05-13.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c32_predicao_gaps_oos_2026-05-13.md` (sha256 `d1d53f2f51310fdd08257ebea1d2c72e3be1013bd4ae96a02e3e1c994608724d`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c33_sensibilidade_suavizacao_2026-05-13.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c33_sensibilidade_suavizacao_2026-05-13.md` (sha256 `29d6c1faf329728ec933de0305f74c571f1e7f59e0dc68320089f50f4cfdcee7`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c34_folds_alternativos_oos_2026-05-13.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c34_folds_alternativos_oos_2026-05-13.md` (sha256 `b3ea64f1f151089e3176a286e8d9e357af66cd7f535d141b520e4f993b32253a`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c35_reproducao_200m_blocos_paridade_2026-05-13.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c35_reproducao_200m_blocos_paridade_2026-05-13.md` (sha256 `28fa44ff35c5dea473c46297a94effb9e279e15f27ba7ef9451028d7535dad1e`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c36_generalizacao_temporal_200m_2026-05-13.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c36_generalizacao_temporal_200m_2026-05-13.md` (sha256 `17583521db2f8a2a08d3f1b81ae90af952abc6f437246ee606fa8bc7cf884ad8`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c37_degradacao_janelas_posteriores_200m_2026-05-13.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c37_degradacao_janelas_posteriores_200m_2026-05-13.md` (sha256 `e8e724878736a0cc507355d3e558e7ba94e6a4f91638271ff0a683879ed89c10`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c38_treino_fixo_vs_deslizante_200m_2026-05-13.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c38_treino_fixo_vs_deslizante_200m_2026-05-13.md` (sha256 `ead2188ebb304b1af0c0fa4b9200ce7f76a9fd3e655bd1f2dadb03e6ca47cf3b`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c39_decomposicao_prior_contadores_200m_2026-05-13.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c39_decomposicao_prior_contadores_200m_2026-05-13.md` (sha256 `42f43baee951aaca51c0cb1a678ac5e9544651b59836e14be64c97e92eabd974`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c40_horizonte_memoria_temporal_200m_2026-05-13.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c40_horizonte_memoria_temporal_200m_2026-05-13.md` (sha256 `b7eefb8f45c594959ef1659c90b31e54db782cd38b4ba908f925869f66872df3`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c41_horizonte_5_10_300m_2026-05-13.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c41_horizonte_5_10_300m_2026-05-13.md` (sha256 `0bd3aab62d798bf5e7633fef4945d85c71135253a0912ed1d7e77b5e6b176cdb`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c42_sensibilidade_alpha_5_10_300m_2026-05-13.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c42_sensibilidade_alpha_5_10_300m_2026-05-13.md` (sha256 `276812a38c346173b0bc927ceed477ebda4a1a4aacfead9a04d7baf1d9bcd054`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c43_mapa_transicao_alpha_300m_2026-05-13.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c43_mapa_transicao_alpha_300m_2026-05-13.md` (sha256 `95fc92361660b38ebeda815188f431976ce6694ef1a247eeb30d90c32c3d8e4b`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c44_c46_lote1_fronteira_alpha_300m_2026-05-13.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c44_c46_lote1_fronteira_alpha_300m_2026-05-13.md` (sha256 `bf342fe3415cb616975c300c9855fda7d211b778c66e89a50400d272407a46d8`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c50_controle_negativo_mask8_300m_2026-05-14.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c50_controle_negativo_mask8_300m_2026-05-14.md` (sha256 `17d2362d7d80e42529e131bb50bf5da4b27f445df9f8d697a8d28b37bcb67c16`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c51_decomposicao_mask8_horizonte_2026-05-14.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c51_decomposicao_mask8_horizonte_2026-05-14.md` (sha256 `fcf0cae35e781d88c0cedc2bd0ac159fda0abe1d9d3e339a25a63ae7e2baddfd`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c52_sintese_rota_assinatura_informacional_2026-05-14.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c52_sintese_rota_assinatura_informacional_2026-05-14.md` (sha256 `f3484f194e0e9358ed63dfc9131173774fd73895fdf15b0f888d03badc71196e`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c53_aplicar_c57_alpha070_300m_2026-05-14.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c53_aplicar_c57_alpha070_300m_2026-05-14.md` (sha256 `754c9fcd8abbcdf720f523eba9bf834eb30e55118e0b13ccc382d1175b6552f3`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c55_ponte_iexcesso_t8_t9_2026-05-14.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c55_ponte_iexcesso_t8_t9_2026-05-14.md` (sha256 `b6a179828d4a621014f3f1cb26b311691f4d28c81b081186827841c81d272eac`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c56_informacao_operacional_controlada_v1_2026-05-14.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c56_informacao_operacional_controlada_v1_2026-05-14.md` (sha256 `950cb83f8abda5de53033cb303024a44523201d2f3a70eb94e2f62f3c1ecd0b5`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c57_protocolo_assinaturas_controladas_2026-05-14.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c57_protocolo_assinaturas_controladas_2026-05-14.md` (sha256 `f144789ac8948cbd46cf02cbca390d485b999dca927722605b7c961a682e0829`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c58_auditoria_r3_parcial_mask8_2026-05-14.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c58_auditoria_r3_parcial_mask8_2026-05-14.md` (sha256 `c3f0140e2a6646c691763aec0f0f6e7e5cda71f4ea0c597c4584dd05c02c19f9`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c60_c57_segunda_escala_200m_2026-05-14.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c60_c57_segunda_escala_200m_2026-05-14.md` (sha256 `69d726a89aae6da1f631728b83fb45edad0b14a474fd9bfe6b31e4059240784b`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c62_c57_segunda_escala_alpha0675_200m_2026-05-14.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c62_c57_segunda_escala_alpha0675_200m_2026-05-14.md` (sha256 `b499ab33d6f64924e528d608f8f060566c7c7bec8b7079e3aef1a663563e4153`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c63_auditoria_r3_duas_escalas_2026-05-14.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c63_auditoria_r3_duas_escalas_2026-05-14.md` (sha256 `77db1808ffb203d492c32e59d73966dd78304410ab9f76d31852062881669bca`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c64_controle_local_window_spoke_2026-05-14.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c64_controle_local_window_spoke_2026-05-14.md` (sha256 `19834d709bd84f013d870a86ad74a331ba1dbfbe3823b556d3eb4e497ffdabe9`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c65_full_data_agregado_200m_2026-05-14.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c65_full_data_agregado_200m_2026-05-14.md` (sha256 `2f61930e3beddd1c7f212980ca62fa5dc27b72f6145042428af024af234a5d3d`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c66_auditar_controle_esperado_vs_seeds_50m_2026-05-14.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c66_auditar_controle_esperado_vs_seeds_50m_2026-05-14.md` (sha256 `cf1afa48a8f5e5e559537a1976970096d638ca51f9c7056d533f4b32dd0f4676`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c67_controle_aleatorio_agregado_200m_alpha0675_2026-05-14.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c67_controle_aleatorio_agregado_200m_alpha0675_2026-05-14.md` (sha256 `9a3ff99e3dded0275fad971d185c23ccd2baf1808886584bb8a8e1c387602af6`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c68_controle_aleatorio_agregado_200m_alpha070_2026-05-14.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c68_controle_aleatorio_agregado_200m_alpha070_2026-05-14.md` (sha256 `ba05358ae4df42e6ab789c312655bff19f9ee8a28e46fe84fb5d0b11ccbe504a`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c69_controle_aleatorio_agregado_300m_alpha0675_2026-05-14.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c69_controle_aleatorio_agregado_300m_alpha0675_2026-05-14.md` (sha256 `65174d66323ff7e413827e654d2108951e8e0a4ad4a2cd0c569b189b30ceddfb`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c70_controle_aleatorio_agregado_300m_alpha070_2026-05-14.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c70_controle_aleatorio_agregado_300m_alpha070_2026-05-14.md` (sha256 `a298596234dc43780ad90e07a47a7a187ee30974eaf265a3e666cec4fc54b596`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c71_auditoria_r3_full_data_agregado_2026-05-14.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c71_auditoria_r3_full_data_agregado_2026-05-14.md` (sha256 `0d89829073da9bc73619d9b1e7bda290c303bc3608f069b14640e793c1e00307`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c72_consolidado_full_data_agregado_2026-05-14.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c72_consolidado_full_data_agregado_2026-05-14.md` (sha256 `cb6714cd8182d5774eb2cc616ade243f5c9bbc614316bb726040b9339fb33c62`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c72_sintese_publicavel_r3_full_data_agregado_2026-05-14.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c72_sintese_publicavel_r3_full_data_agregado_2026-05-14.md` (sha256 `4a432683491b64300efc493a1b99de4cd9650df9c19023fa62b0564c205c83b3`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c73_controle_prior_gap_bin_200m_alpha0675_2026-05-15.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c73_controle_prior_gap_bin_200m_alpha0675_2026-05-15.md` (sha256 `eab61016fded3fc7a026cc78477469570ca1f0de40d7b87a8fd1613e7aaa92f2`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c74_controle_prior_gap_bin_300m_alpha0675_2026-05-15.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/c74_controle_prior_gap_bin_300m_alpha0675_2026-05-15.md` (sha256 `e71980ba7892af2f27e0790d781e430b7ae52c3d532019c4b2e33cc10598f6cc`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/notacao_contadores_primoriais_v1.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/notacao_contadores_primoriais_v1.md` (sha256 `865bcd0d332c19b2844a9f6c9eeca6a0b125e150701312c7285230fdc69fd0b6`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/sintese_contadores_primoriais_v1.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/sintese_contadores_primoriais_v1.md` (sha256 `64f87b51b748299683d84aababe55c52aeea13325042b07b06783faeac013292`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/teorema_assinatura_parcial_v1.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/teorema_assinatura_parcial_v1.md` (sha256 `4cc2f54cf4a9cdde45d69b82eb9bed7813cc14a640a9ecbd2ac87cb9f5173075`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/teorema_cascata_exata_v1.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/teorema_cascata_exata_v1.md` (sha256 `9290e90d3a2c1a681f6a8b1ae7995867cda39bc9b2bb2d64e2692b24ddeb5c42`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/teorema_complemento_hiperplanos_v1.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/teorema_complemento_hiperplanos_v1.md` (sha256 `2d4de369b7fddaacf1243ee3e4ecc3de529d9a7a198f5b7141041aee023a17e1`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/teorema_custo_informacional_v1.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/teorema_custo_informacional_v1.md` (sha256 `1a7ea6c7fb08e27fdbee0e0798aecc979b1502b17e3ce5415420beca70a5fef2`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/teorema_entropia_assinatura_parcial_v1.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/teorema_entropia_assinatura_parcial_v1.md` (sha256 `feac1cacddbc0be97c6f55ce7870e29bd72e3e6443b998ba2a801b262a9b58bf`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/teorema_refinamento_assinatura_t10_v1.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/teorema_refinamento_assinatura_t10_v1.md` (sha256 `86331a139efdbbf3c69c628da62d3fed1d8cecfa45c3f03ddb93b4c1ecd453c3`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/teorema_rotacao_hiperplanos_v1.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/teorema_rotacao_hiperplanos_v1.md` (sha256 `c98f00ff87e8142d163478599d328e96e3d053a2b282f947362a3727f24ac9fc`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/teoremas_hiperplano_odometro_v1.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/teoremas_hiperplano_odometro_v1.md` (sha256 `d67b840c7ee219b4278640daa79996e389c8aaefc3cddcce011f5e7b3aefeed4`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/validacao_entropia_assinatura_parcial_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/validacao_entropia_assinatura_parcial_2026-05-10.md` (sha256 `49070d01cc03c442cbf01be7681405013191c1e16f52738e1091b9d3bd4a0158`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/validacao_rotacao_complemento_cascata_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/validacao_rotacao_complemento_cascata_2026-05-10.md` (sha256 `cf587eb060d9d95a04a3e4d0980553380118cac783430780f1449fcebd40fe5f`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/validacao_teorema_assinatura_parcial_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/validacao_teorema_assinatura_parcial_2026-05-10.md` (sha256 `83ebdb0f00a0f00ed5391e5275eabf641ce81d38a692d097de7735e49bb0bda1`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/validacao_teoremas_2_3_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/validacao_teoremas_2_3_2026-05-10.md` (sha256 `d2f892f9df204a6c34513007669a75a7c0839086ce11c97bf9dc3fe4a39d7e92`)
- `fontes-legadas/brain/concluidas/coordenadas_primoriais/RESUMO.md` -> `fontes/fontes-legadas/brain/concluidas/coordenadas_primoriais/RESUMO.md` (sha256 `389f1367b7d5f1332c9a56402d687fd0df1393871c1e946e1f852d96f6ded4d5`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/00_taxonomia/dominio_fatorial_beta.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/00_taxonomia/dominio_fatorial_beta.md` (sha256 `7e87094cc83bbd70e7eb60cdc289616c39f64961a3c3277e88291b48506725f9`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/00_taxonomia/taxonomia_primalidade_composicao_v1.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/00_taxonomia/taxonomia_primalidade_composicao_v1.md` (sha256 `c47dc76ae3715d6c89117be16f03abe1cd94fa2a964cd169eaa7aa1fc14f7065`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/10_elevacoes_zeta/reanalise_elevacoes_dominios_zeta_v1.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/10_elevacoes_zeta/reanalise_elevacoes_dominios_zeta_v1.md` (sha256 `2a53ae9e2c3a5cfd08e9b4acedc1e0378ec9996b4651436ecaf6778186f68457`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/10_elevacoes_zeta/reavaliacao_zeta3_m2310_fundo_squarefree_v1.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/10_elevacoes_zeta/reavaliacao_zeta3_m2310_fundo_squarefree_v1.md` (sha256 `483f34849b9f631690e9db2f0a4b79de56ecf749a3f8289edf02a79cc26aa23d`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/10_elevacoes_zeta/topo_cubico_zeta3_v1.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/10_elevacoes_zeta/topo_cubico_zeta3_v1.md` (sha256 `6a73bf4b6458a25f1031ca98f55cc29670fa20b20f68e5f637e890c6003878bc`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/ajuste_suporte_adaptativo_zeta3_v1.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/ajuste_suporte_adaptativo_zeta3_v1.md` (sha256 `9af44de1cb5bc5751d02146a3230b4d5c35140ee32a8109f6fc8a9260395640d`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/comparativo_cubica_propria_dominios_v1.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/comparativo_cubica_propria_dominios_v1.md` (sha256 `ad8636c5f7b9eadd0b4d4b91db0dc92d0876173c025c3b7814829ee02361c97d`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/extrapolacao_controles_zeta3_v1.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/extrapolacao_controles_zeta3_v1.md` (sha256 `adf14c9fc9bd3e25124c0eaf04072c73dd4254150c83bcca7f932511a6b85f85`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/kfold_bolhas_cubica_propria_v1.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/kfold_bolhas_cubica_propria_v1.md` (sha256 `c94b33b23a9b7c92b0f7c74a81dcf741cc97c0e9b3a9b43ac5adbf1150f3a79e`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/kfold_interno_bolha200_cubica_v1.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/kfold_interno_bolha200_cubica_v1.md` (sha256 `65de65b8061c1b57f4acb550569a68643c0b51d1c57b815d0ecd38efa6ea2331`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/30_fronteira_cofactor/fronteira_m30030_cofactor_v1.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/30_fronteira_cofactor/fronteira_m30030_cofactor_v1.md` (sha256 `c2156c2f46e445a3b06646e470643e76e6b518305c1aabb38081c809759c06c4`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/30_fronteira_cofactor/mapa_classes_quadraticas_cofactor_m2310_v1.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/30_fronteira_cofactor/mapa_classes_quadraticas_cofactor_m2310_v1.md` (sha256 `97a073c457b4cee659ca94a582a58e808641ade106b0c43942ef97624118c159`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/30_fronteira_cofactor/porque_quadratico_m2310_zeta3_v1.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/30_fronteira_cofactor/porque_quadratico_m2310_zeta3_v1.md` (sha256 `1905abb97b7105cf2590396e8f60878342a4a5eabb3995672b0eb1b89aad3a62`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/30_fronteira_cofactor/reavaliacao_m2310_fundo_squarefree_v1.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/30_fronteira_cofactor/reavaliacao_m2310_fundo_squarefree_v1.md` (sha256 `97ad1eba84ede02a8f734ea06b77cf0cc17e120b11b096ed281cc3050acc2c9f`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/comparacao_relaxamento_squarefree_q210_q2310_q30030_v1.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/comparacao_relaxamento_squarefree_q210_q2310_q30030_v1.md` (sha256 `c641bda10cd5db525c7774e5ab7c41fef87154772ad5fc9a6e67f8dd4e47e548`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/compatibilidade_primos_pi2_v1.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/compatibilidade_primos_pi2_v1.md` (sha256 `44ec9c725680a1eb0eac3b23035d1b31bebb50d5dd2152dcbe68313c0ac6e1ca`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/explicacao_residual_restante_v1.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/explicacao_residual_restante_v1.md` (sha256 `3e27031e97b632e224ef295098e0610ced8d26eb1f4dab97e8ae287f895ec9a1`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/hierarquia_natural_dominios_mistos_v1.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/hierarquia_natural_dominios_mistos_v1.md` (sha256 `8c6bd31d690e4b07d3245009fc183bc98ddc79e95e6e30d63b090fe8b6c24398`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/holdout_q2_cofactor_com_controles_v1.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/holdout_q2_cofactor_com_controles_v1.md` (sha256 `c1efe47cfb66367f3f9cde719109679e3885ae4eb173e7f0c00184493250c7dc`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/integracao_squarefree_q2310_q30030_v1.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/integracao_squarefree_q2310_q30030_v1.md` (sha256 `021bdcdc46251033bc9375fe4adb2feb4cfec0f9760f1dde1d6e6bb5e53c2c6a`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/lupa_q30030_candidatas_v1.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/lupa_q30030_candidatas_v1.md` (sha256 `c9a1e2329ce69a5c5576651b4749cad73609c111fc5a45925ec2f3569c64e2f8`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/microassinaturas_q2310_v1.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/microassinaturas_q2310_v1.md` (sha256 `316e6578ee98a4c4dc570dba7124f18e01db82f6da80f36df3aa0b66777e9b73`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/relaxamento_squarefree_q2310_v1.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/relaxamento_squarefree_q2310_v1.md` (sha256 `508799393e611908da066f49716158bafe4b621a72caf0d4ff46f441d3e99e9d`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/residual_corrigido_p2_condicionado_v1.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/residual_corrigido_p2_condicionado_v1.md` (sha256 `7176f361e5bd3f1b77e1f062ec6c971b7a2e4e809de8bce29cadcaef12b451a0`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/residual_corrigido_p2_v1.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/residual_corrigido_p2_v1.md` (sha256 `74a443e9d559a44c77c8ee9902a135a4f6eda2bb15bc0c9a250b63bc8284a247`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/residual_p2_features_por_classe_beta.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/residual_p2_features_por_classe_beta.md` (sha256 `0276571fec298ec73a03d8fcf1227b329a70431142be68c6022de70f689544ca`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/resposta_quadratica_primos_v1.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/resposta_quadratica_primos_v1.md` (sha256 `a7b177f900bd11c64a170af15b7137fcb5c17f67567432a70733db19a2935438`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/90_decisoes/organizacao_dominios_v1.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/90_decisoes/organizacao_dominios_v1.md` (sha256 `dbe864a170e45141062f5e2d18076ac79435fb6f0220bfdb3d2e384d1ffc8599`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/90_decisoes/prioridades_dominios_v2.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/90_decisoes/prioridades_dominios_v2.md` (sha256 `b9982e7808129261152e747977f63b661f22c94ea21b3f4461f6ada489cd1ccd`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/90_decisoes/relacao_dominios_primoriais_v2_com_amplos_v1.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/documentos/90_decisoes/relacao_dominios_primoriais_v2_com_amplos_v1.md` (sha256 `7c61d625cb47fd9e135d4aea060a9f66b29eb3969b85ec2033e72b3137b9a85a`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/INDICE_PESQUISA.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/INDICE_PESQUISA.md` (sha256 `2edb8a2d6dc0384cb74cd4cd14c34896f4edc628d5a7813ff908ba4335ada431`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/PESQUISA.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/PESQUISA.md` (sha256 `74983e3b1f0015914ffdd8e723cb8e1bca280acaf98681a5fb23bc6f053db0b0`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/ajuste_suporte_adaptativo_zeta3_W8_2026-05-08.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/ajuste_suporte_adaptativo_zeta3_W8_2026-05-08.md` (sha256 `afb0c4a9f0d64409fe39c7a8814b9ead0be0bdfc6a29204dd568393923a99dc3`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/atlas_inicial_N1000000_2026-05-08.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/atlas_inicial_N1000000_2026-05-08.md` (sha256 `dcec684d5f7378101658bc1bef0690068a40f8d54279009cb6db83e66ba88559`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/classificador_portais_holdout_train5000000_test10000000_2026-05-08.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/classificador_portais_holdout_train5000000_test10000000_2026-05-08.md` (sha256 `841012445a75dbd3264ca71c953f7c5a2094151a4aac694f5d49ab4b3d323d8b`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/comparacao_relaxamento_squarefree_q210_q2310_q30030_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/comparacao_relaxamento_squarefree_q210_q2310_q30030_2026-05-10.md` (sha256 `345a34d45d2e971354e4e750905bdf710263977e2bef688b497514be78aaa3f5`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/comparativo_cubica_propria_dominios_MAX10000000_2026-05-08.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/comparativo_cubica_propria_dominios_MAX10000000_2026-05-08.md` (sha256 `5ab08ad832bda758282d442d5da3b7bcb9188ea9e7440fb3f48f6cc358f2256b`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/compatibilidade_primos_pi2_2026-05-09.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/compatibilidade_primos_pi2_2026-05-09.md` (sha256 `53e5b7345995b2f5d08a64f663cf08df8232be6c6345fe1313d70fc75ecc698b`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/cruzamento_quadratico_produto_N1000000_2026-05-08.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/cruzamento_quadratico_produto_N1000000_2026-05-08.md` (sha256 `ec364da0cc7012bd82f7a38b45325c31c2dea7e700720c2e380b42813011d427`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/cruzamento_quadratico_produto_N10000000_2026-05-08.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/cruzamento_quadratico_produto_N10000000_2026-05-08.md` (sha256 `45f1bf929c9d3d29695ceb03b8c958787707ade00049a9d8ed924d3cd2aa74ff`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/dominio_fatorial_2026-05-11.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/dominio_fatorial_2026-05-11.md` (sha256 `d3bf8326d8913f254818e40674b8ba5feac7d8702b9abbff093eb05c5b6adf74`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/elevacao_cubica_N10000000_2026-05-08.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/elevacao_cubica_N10000000_2026-05-08.md` (sha256 `1a5eeaa2ed5952ae911af91ab3e042a6446dfa2f6f6d15dfd59d5fc6e7a6bc2f`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/estabilidade_cruzamento_1M_10M_2026-05-08.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/estabilidade_cruzamento_1M_10M_2026-05-08.md` (sha256 `286a8868e1f98573cb80199f19054ba117b8f7520f092b0048c1a69de7f61d45`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/extrapolacao_controles_zeta3_200_250_2026-05-08.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/extrapolacao_controles_zeta3_200_250_2026-05-08.md` (sha256 `29c472ea05989d23daae582c62e321ebc81baf99520a1ea51978b1f45701c65a`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/fibras_quadraticas_tipos_N1000000_2026-05-08.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/fibras_quadraticas_tipos_N1000000_2026-05-08.md` (sha256 `51688e9864c5aff4ba15eaf8e61d6b8c7313305b678ed32d9a71bbe17f51a688`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/fronteira_m30030_cofactor_2026-05-09.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/fronteira_m30030_cofactor_2026-05-09.md` (sha256 `42b9809bd644ee35aeb4d24917775b070278c107a0ce9fc5f1d627df7c52f8f6`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/hierarquia_natural_dominios_mistos_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/hierarquia_natural_dominios_mistos_2026-05-10.md` (sha256 `f96139a59ef36dd597c70c1f4b18faf02f7819845793b6137f974a9f6288ea2f`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/holdout_q2_cofactor_com_controles_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/holdout_q2_cofactor_com_controles_2026-05-10.md` (sha256 `8e91cf7c45c5295af79e9c9b1f6046f05455d9b172d5f7dc33801fb15451c1dd`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/integracao_squarefree_q2310_q30030_2026-05-09.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/integracao_squarefree_q2310_q30030_2026-05-09.md` (sha256 `e550dfd00d6734884236f8d7780729c1464dd991a7f644161b307e7888e4eaba`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/investigacao_quadratico_m2310_zeta3_2026-05-09.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/investigacao_quadratico_m2310_zeta3_2026-05-09.md` (sha256 `e251e0bf6057573a3c77682d2011af60ada73721138281f39d679a6d7263829d`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/kfold_bolhas_cubica_propria_MAX10000000_2026-05-08.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/kfold_bolhas_cubica_propria_MAX10000000_2026-05-08.md` (sha256 `94f180a965228744045e4759fd1cd7abfe852b3be5c80247365c53d3d683690a`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/kfold_interno_bolha200_cubica_W8_2026-05-08.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/kfold_interno_bolha200_cubica_W8_2026-05-08.md` (sha256 `7b082c05b99632127ec45a5ca8dc964c2aa2980836bc349823750533276fede8`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/kfold_temporal_dominios_N10000000_B2000000_2026-05-08.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/kfold_temporal_dominios_N10000000_B2000000_2026-05-08.md` (sha256 `a5f96da80c495b83cc92c129a4c39ed1ac308d42ff0cc848980acc84543d1bd1`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/lupa_q30030_candidatas_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/lupa_q30030_candidatas_2026-05-10.md` (sha256 `1a6cc361fd971f9c3db1951043327f6f899df7488ed8b048397f6b6163f3913e`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/mapa_classes_quadraticas_cofactor_m2310_2026-05-09.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/mapa_classes_quadraticas_cofactor_m2310_2026-05-09.md` (sha256 `9d6038ca21147956b817313deff332a8f9a514ba243b863f6919fc8762146294`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/microassinaturas_q2310_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/microassinaturas_q2310_2026-05-10.md` (sha256 `4cdbda9268834938ad1042e169b0e4f948da9adab0d82ba031bd02fe4d34b8a5`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/organizacao_dominios_2026-05-09.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/organizacao_dominios_2026-05-09.md` (sha256 `f6260db8129444004c56a387adc504442520d7e0725c51e6cc6eee81a6ef173a`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/porque_quadratica_cubica_N10000000_2026-05-08.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/porque_quadratica_cubica_N10000000_2026-05-08.md` (sha256 `c7db48cfff7f92033e8f62b3926b1ac2df6a3749bce99a915c3c584e8f44acdb`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/prioridades_dominios_v2_2026-05-09.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/prioridades_dominios_v2_2026-05-09.md` (sha256 `dd0489d5f885c39ca14ffc6b1e5c0aff85c75f03a33bb0fcf252962abef0550f`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/ranking_portais_condicionados_N10000000_2026-05-08.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/ranking_portais_condicionados_N10000000_2026-05-08.md` (sha256 `bd9a445cdf99d1039290c42f1d74fbf59d5adf96b3353bf50e1b90f6461078aa`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/reanalise_elevacoes_dominios_zeta_MAX10000000_2026-05-08.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/reanalise_elevacoes_dominios_zeta_MAX10000000_2026-05-08.md` (sha256 `359580db2ec12adaa156efcbdb412f297fb3d671a4561e0ba42d43eb0621457b`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/reavaliacao_m2310_fundo_squarefree_2026-05-09.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/reavaliacao_m2310_fundo_squarefree_2026-05-09.md` (sha256 `9a18dfb5b6ac587062d7236ad8bfce29f869995d72a2bea8419b19488f0877b2`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/reavaliacao_zeta3_m2310_fundo_squarefree_2026-05-09.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/reavaliacao_zeta3_m2310_fundo_squarefree_2026-05-09.md` (sha256 `3819b7a95d955133d5a6947664f7f34940e743d6c3105394c748905e04b3a963`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/relacao_dominios_primoriais_v2_2026-05-09.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/relacao_dominios_primoriais_v2_2026-05-09.md` (sha256 `8e85caf359a5c5db2b2167f0def3c6549591cfb3979afbca463dea2ba4b84363`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/relaxamento_squarefree_q2310_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/relaxamento_squarefree_q2310_2026-05-10.md` (sha256 `f3e6f30bbe06c5ce9bccb57b5e443d10bb2fe9f6c0a94060bc1c1c5b8bfdd09e`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/residual_corrigido_p2_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/residual_corrigido_p2_2026-05-10.md` (sha256 `44522a6fc00297618c317808b369c69be1d123fd7501a0f7550ebf7ace06a76d`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/residual_corrigido_p2_condicionado_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/residual_corrigido_p2_condicionado_2026-05-10.md` (sha256 `fb45e9768ecc9ca9607d3a91e752e36025a8f5e622fc6bc308a3ec610f778444`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/residual_p2_features_por_classe_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/residual_p2_features_por_classe_2026-05-10.md` (sha256 `ae156366818f9271deba0dd7aa32bb9978db642e48c7d39699f30a593fbc0cb2`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/resposta_quadratica_primos_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/resposta_quadratica_primos_2026-05-10.md` (sha256 `ce6b1f4546375672f022880a1d2200153004a143ad0251342f3744884d2c0581`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/sintese_explicacao_residual_restante_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/sintese_explicacao_residual_restante_2026-05-10.md` (sha256 `2f853837cef8c5d70a9f938522e7f22d835b4909feaf26f59df5f945bc9a0020`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/topo_cubico_zeta3_MAX10000000_2026-05-08.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/topo_cubico_zeta3_MAX10000000_2026-05-08.md` (sha256 `25d3cee5fb8643c5fdf7e7f59127d9c96d0d61d5dd076e8ecfff6aedc34c7ff9`)
- `fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/validacao_inicial_2026-05-08.md` -> `fontes/fontes-legadas/brain/concluidas/dominios_primoriais_amplos/resultados/validacao_inicial_2026-05-08.md` (sha256 `d3160b08260934e63217442b45347a973c8828afac68252874296b909600e6a5`)
- `fontes-legadas/brain/concluidas/motor_binario/analise_motor_binario.md` -> `fontes/fontes-legadas/brain/concluidas/motor_binario/analise_motor_binario.md` (sha256 `ad05e11620a75b65223a389191833c0ad693880e73be9052db87fbd52f4c5fe6`)
- `fontes-legadas/brain/concluidas/motor_binario/mapa_tecnico.md` -> `fontes/fontes-legadas/brain/concluidas/motor_binario/mapa_tecnico.md` (sha256 `b253c73a752d380228154da877605c3ba648d17d602eb9769fd4d173a749ea32`)
- `fontes-legadas/brain/concluidas/motor_binario/motor_primorial_v2.md` -> `fontes/fontes-legadas/brain/concluidas/motor_binario/motor_primorial_v2.md` (sha256 `d752777765786fcf5701ae1ecd82c919fd6a57671c418336572af4cd0ccb7cc4`)
- `fontes-legadas/brain/concluidas/motor_binario/resultado_cruzamento_completo.md` -> `fontes/fontes-legadas/brain/concluidas/motor_binario/resultado_cruzamento_completo.md` (sha256 `05aa7b851b0d132917812a6bbb0d5b4acee4d1fc0a1ea187701d3f266c7b77a5`)
- `fontes-legadas/brain/concluidas/motor_binario/resultado_pnt_fita.md` -> `fontes/fontes-legadas/brain/concluidas/motor_binario/resultado_pnt_fita.md` (sha256 `ef06339f5449b90ac1f1b02fdeaa24348e24db98286f649974c41a37dda28953`)
- `fontes-legadas/brain/concluidas/motor_binario/resultado_ponte_mat_cs.md` -> `fontes/fontes-legadas/brain/concluidas/motor_binario/resultado_ponte_mat_cs.md` (sha256 `782853eed8cab5ee9f040d838d40c54f3f9a81b3ca2d5356d8ab4081795668f3`)
- `fontes-legadas/brain/concluidas/motor_binario/resultado_zq4_mertens.md` -> `fontes/fontes-legadas/brain/concluidas/motor_binario/resultado_zq4_mertens.md` (sha256 `7e73915006a8738b4c1a29d243633b341fdb75fc37d3927a5785a194728215ca`)
- `fontes-legadas/brain/concluidas/padroes_nao_lineares/diagnostico.md` -> `fontes/fontes-legadas/brain/concluidas/padroes_nao_lineares/diagnostico.md` (sha256 `2317e951e16b95ab882af767e59c4ed73c657dad60e363265bdd3e7010454bd3`)
- `fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md` -> `fontes/fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/conexao_contadores_primoriais.md` (sha256 `50d541247941e584f1c665e2f76ff6ea7defe66aac91c0c97dd9e755a72c28e5`)
- `fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/DERIVACAO_S2_HIPERPLANOS.md` -> `fontes/fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/DERIVACAO_S2_HIPERPLANOS.md` (sha256 `a7c670039890f961cc344a7e1b27265d1c30d665ee2df6febf5c72f1d60a5a78`)
- `fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/onde_esta_o_padrao.md` -> `fontes/fontes-legadas/brain/concluidas/padroes_nao_lineares/documentos/onde_esta_o_padrao.md` (sha256 `e19a0eb41286972e38a66e22db74ab9747ec2117f5526d2f92f8ccc86d558b47`)
- `fontes-legadas/brain/concluidas/padroes_nao_lineares/hipoteses/h1_dependencia_nao_linear_gaps.md` -> `fontes/fontes-legadas/brain/concluidas/padroes_nao_lineares/hipoteses/h1_dependencia_nao_linear_gaps.md` (sha256 `d72858295f71e9512ce9b6614a56ee50970c41da5d883db7da38a70297d527a2`)
- `fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_100k_zeros.md` -> `fontes/fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_100k_zeros.md` (sha256 `7975e01825eab180dd2637e346f60c7da7e827c037b519cdc56477913e1c3657`)
- `fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f1_f2_histograma2d.md` -> `fontes/fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f1_f2_histograma2d.md` (sha256 `3f3986c837b8c8e95e6cfa748bb4b554a9312d4e88c7c70b88bf51b4bc7cd0f7`)
- `fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f4f7_multiplicativo_mesoscala.md` -> `fontes/fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f4f7_multiplicativo_mesoscala.md` (sha256 `2a05161728fe4ddd878802cd0da4cdc98baa18d57168636ce412b5f5829b12ae`)
- `fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f5_controle_circularidade.md` -> `fontes/fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f5_controle_circularidade.md` (sha256 `4dab73e843df61dc65be84d750308feb7c909251f1a8b93f60c658599243b0bf`)
- `fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f5_tomografia_crt.md` -> `fontes/fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f5_tomografia_crt.md` (sha256 `6374d926653ce3fa575da7705d374f0680bf5f11c0c8425dace38befc2001153`)
- `fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f7_controle_curtose.md` -> `fontes/fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_f7_controle_curtose.md` (sha256 `4ddf2d56eae0ba438ac9f216e532590ccdcbc467e9629a6fecd227fc3060d666`)
- `fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_hardy_littlewood.md` -> `fontes/fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_hardy_littlewood.md` (sha256 `e265a330369e4d4300971f69f8be78fac2e1cb9b4d9da70bccf3cd7ad3f6583c`)
- `fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_number_variance.md` -> `fontes/fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_number_variance.md` (sha256 `233b566ee3bd0576add8d34fe6f655ae06aac431e8df0729e794fdd4ab1311e3`)
- `fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_reconstrucao_theta.md` -> `fontes/fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_reconstrucao_theta.md` (sha256 `4d9ddc88c72c8ccc1684c66168b142a3191993fdcdec1ed77235d902c9518b24`)
- `fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_teste_gue_wigner.md` -> `fontes/fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_teste_gue_wigner.md` (sha256 `7b3b89a592a3a59320d4859b59de8640f939a6e8c5fac3f51bcaaeef753a3009`)
- `fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_zeros_riemann.md` -> `fontes/fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_zeros_riemann.md` (sha256 `515c679f0829011059716c452f7ffb6a6802c018ad2d228b69a3862e65ff93b1`)
- `fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_zeros_s2_modulacao.md` -> `fontes/fontes-legadas/brain/concluidas/padroes_nao_lineares/resultados/resultado_zeros_s2_modulacao.md` (sha256 `301b9e83cfb5be0e18c72cd9d6499c61b68b1f6dda01adacfb2a1279bd55dac5`)
- `fontes-legadas/brain/concluidas/relacao_quadrado_primo/binomio_primorial.md` -> `fontes/fontes-legadas/brain/concluidas/relacao_quadrado_primo/binomio_primorial.md` (sha256 `84797335bf1e363d997ce514a0b8abfe567dba5bdf18fb68d02ee3fdffdb0e9e`)
- `fontes-legadas/brain/concluidas/relacao_quadrado_primo/constante_quadratica_6_pi2.md` -> `fontes/fontes-legadas/brain/concluidas/relacao_quadrado_primo/constante_quadratica_6_pi2.md` (sha256 `d0bc1a23ee0dd023db003a715248c71b5ca1bca3e351f06cdb65e4343e4ad30c`)
- `fontes-legadas/brain/concluidas/relacao_quadrado_primo/contribuicao_codex_v1.md` -> `fontes/fontes-legadas/brain/concluidas/relacao_quadrado_primo/contribuicao_codex_v1.md` (sha256 `05cc2876ee668238f04131e29d9626e177b759a088b58a4eb98b5661e3c3c7ea`)
- `fontes-legadas/brain/concluidas/relacao_quadrado_primo/proximos_passos.md` -> `fontes/fontes-legadas/brain/concluidas/relacao_quadrado_primo/proximos_passos.md` (sha256 `e8845122539606025285b6fc25efa94c26edbdfeca3436e65fa10cf5ba03f078`)
- `fontes-legadas/brain/concluidas/relacao_quadrado_primo/q2310_primos_squarefree_v1.md` -> `fontes/fontes-legadas/brain/concluidas/relacao_quadrado_primo/q2310_primos_squarefree_v1.md` (sha256 `0f06526a371e98692a5360da640d06fbf4d6e65da4a01270707f47b04da41a47`)
- `fontes-legadas/brain/concluidas/relacao_quadrado_primo/relacao_quadrado_primo.md` -> `fontes/fontes-legadas/brain/concluidas/relacao_quadrado_primo/relacao_quadrado_primo.md` (sha256 `2ad0b32829e189f16863ad327ccc55be5edf6ed10d500478812b9b657106bd7e`)
- `fontes-legadas/brain/concluidas/relacao_quadrado_primo/residual_projecoes_qprimorial_v1.md` -> `fontes/fontes-legadas/brain/concluidas/relacao_quadrado_primo/residual_projecoes_qprimorial_v1.md` (sha256 `5c6d8aa98e25bb4b89087bd73e96c8335b0eb1724d718f6eb3657db6c7c9dabf`)
- `fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/busca_dominios_2026-05-09.md` -> `fontes/fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/busca_dominios_2026-05-09.md` (sha256 `b4e7f2fc196e7cab1c49c39786c8ec6843c8a78291ed58f22ecf92f8dfb14b3c`)
- `fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/investigacao_razao_2026-05-09.md` -> `fontes/fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/investigacao_razao_2026-05-09.md` (sha256 `7cc6afc45ffc23c89f4f996bac5776c4db559f6db894d694064c71e18a838b9c`)
- `fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/p10_p17_p18_espectro_resolucao_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/p10_p17_p18_espectro_resolucao_2026-05-10.md` (sha256 `e71b06607af07040844700237c87b6b080f7acf8b0d40891d5fdfefdd8caa015`)
- `fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/p11_goldbach_quadratico_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/p11_goldbach_quadratico_2026-05-10.md` (sha256 `4fc377df7f26eb0f5988754e7c75c460faf831860ee1ec0420c669630a7895e8`)
- `fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/p13_inversao_p9_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/p13_inversao_p9_2026-05-10.md` (sha256 `b85b81ca4a7e88a0b34da194586eaf23cc47ef730edb39356bb35ce557596426`)
- `fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/p14_ponte_crt_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/p14_ponte_crt_2026-05-10.md` (sha256 `3503ae3419c7f496b04e10266af119b7a5eb0984ec04589f3a104421d84d42da`)
- `fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/p15_p16_c2_t3_escala_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/p15_p16_c2_t3_escala_2026-05-10.md` (sha256 `d8e1067f9e06fa063d2ec309083478dbd670b0e199e475042122c5f0309cd5fa`)
- `fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/p9_deep_gap_sqfree_2026-05-10.md` -> `fontes/fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/p9_deep_gap_sqfree_2026-05-10.md` (sha256 `8bc13a2546c70aa0c007adf93d927862f0df320ac6b019c4ab60e89873f467c1`)
- `fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/prova_p3_p7_2026-05-09.md` -> `fontes/fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/prova_p3_p7_2026-05-09.md` (sha256 `a9b729e6c661400d4069be09a6f16e589ffa8b4b5601a493a4578000c4e80902`)
- `fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/prova_p5_p6_2026-05-09.md` -> `fontes/fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/prova_p5_p6_2026-05-09.md` (sha256 `a46f089ea2ede39f95c7ace08a63c9fc1a975d648fea83655ca604adedeb6cc5`)
- `fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/prova_p9_p12_2026-05-09.md` -> `fontes/fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/prova_p9_p12_2026-05-09.md` (sha256 `78bc0e43d06df68936932746245fec18cd8f293aae28be4b5fc7696e639b1679`)
- `fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/q2310_primos_squarefree_2026-05-09.md` -> `fontes/fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/q2310_primos_squarefree_2026-05-09.md` (sha256 `c680e8f5f4208f57f59601735a3fa1d5a9e063e7cf426cd7c6138d62154b4690`)
- `fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/residual_projecoes_qprimorial_2026-05-09.md` -> `fontes/fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/residual_projecoes_qprimorial_2026-05-09.md` (sha256 `df7fa2e3b56999a866b20935241003d934d8ea8cde4bf4ebef454c8def261dbf`)
- `fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/sintese_experimental.md` -> `fontes/fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/sintese_experimental.md` (sha256 `ddb60164137efcf6c8f3071e856756ae1967f9100196e2ffa6125cc1b8d5785d`)
- `fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/validacao_contribuicao_codex_quadrado_primo_2026-05-09.md` -> `fontes/fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/validacao_contribuicao_codex_quadrado_primo_2026-05-09.md` (sha256 `26c113d7237f2ffe79ac5d9e78c22f0fe78dadf78ac65a2d0c212f7c1f92d166`)
- `fontes-legadas/brain/concluidas/relacao_quadrado_primo/revisao_final.md` -> `fontes/fontes-legadas/brain/concluidas/relacao_quadrado_primo/revisao_final.md` (sha256 `7680b838cecafe879c7eb45859f21be2ce1a7cdecdb4402732cc23f0c7ca6020`)
- `fontes-legadas/brain/concluidas/teoria_unificada/analise_aderencia_framework.md` -> `fontes/fontes-legadas/brain/concluidas/teoria_unificada/analise_aderencia_framework.md` (sha256 `6a69c56ca01bf65b34b226faccbe0d992c9c4505ffcf4ec046b61ba9748e02b8`)
- `fontes-legadas/brain/concluidas/teoria_unificada/analise_gap_rigidez.md` -> `fontes/fontes-legadas/brain/concluidas/teoria_unificada/analise_gap_rigidez.md` (sha256 `1494eaabf64f642bf3803ba33e5641446d927104a3237cdff0f3c6887fb4f657`)
- `fontes-legadas/brain/concluidas/teoria_unificada/validacao_compilado_rh.md` -> `fontes/fontes-legadas/brain/concluidas/teoria_unificada/validacao_compilado_rh.md` (sha256 `0a601d14f821df158f3bffa63ebcc83dca937db201bcf9529e1d7ec62a90f53e`)
- `fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/C-021_isomorfismo_crivo_clique.md` -> `fontes/fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/C-021_isomorfismo_crivo_clique.md` (sha256 `db298e8951ea1927490a696db362ae51ba6a8d3b576e8135952c1ad69f58d7cf`)
- `fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md` -> `fontes/fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md` (sha256 `fe498dd27f33be3caf4e1e4a2efd6d5576e0209423a290dfeef9bd894f20d789`)
- `fontes-legadas/brain/pesquisas/ponte_mat_cs/17_fatos.md` -> `fontes/fontes-legadas/brain/pesquisas/ponte_mat_cs/17_fatos.md` (sha256 `3cc43c39321e417d3d94fb01d348676ec84fcc81dfd5b57b8be636c481eca3c1`)
- `fontes-legadas/brain/pesquisas/ponte_mat_cs/conexao_cramer_crt.md` -> `fontes/fontes-legadas/brain/pesquisas/ponte_mat_cs/conexao_cramer_crt.md` (sha256 `8ebe4f4746f60f0f7f2a616a5da42230f9b20804c3f57675f5889b9db0db4282`)
- `fontes-legadas/brain/pesquisas/ponte_mat_cs/conservacao_julia_primorial.md` -> `fontes/fontes-legadas/brain/pesquisas/ponte_mat_cs/conservacao_julia_primorial.md` (sha256 `0b366d23767811606bd93edebda7ef88c8f6351cac22f8cef498bd0c77a0ffeb`)
- `fontes-legadas/brain/pesquisas/ponte_mat_cs/julia_squarefree.md` -> `fontes/fontes-legadas/brain/pesquisas/ponte_mat_cs/julia_squarefree.md` (sha256 `7c2813ea0ba367ec951e9c405b961e3d6343eaf803e1757018d2b1c23d952a74`)
- `fontes-legadas/brain/pesquisas/ponte_mat_cs/medida_zero.md` -> `fontes/fontes-legadas/brain/pesquisas/ponte_mat_cs/medida_zero.md` (sha256 `2339e90cff6360780b73e1ede4e9e2a64fda90f2f757b8f450c9bd08818123f2`)
- `fontes-legadas/brain/pesquisas/ponte_mat_cs/README.md` -> `fontes/fontes-legadas/brain/pesquisas/ponte_mat_cs/README.md` (sha256 `ef6376cadaa0bdd5dcb65dc4fcbef9b67cc2b8f08b2b07ec36bc54e9a9021dac`)
- `fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/analise_gap_circularidade_completa_2026-05-15.md` -> `fontes/fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/analise_gap_circularidade_completa_2026-05-15.md` (sha256 `426a044999905f21ae9d65dc823383e82a7ea089984fcd3f01e057eefe6a6407`)
- `fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/descoberta_piso_pi2_2026-05-15.md` -> `fontes/fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/descoberta_piso_pi2_2026-05-15.md` (sha256 `358a5d28e6a7a3fe9906b171e837ab92b697e9e43fdf0474deadf3487df8bf99`)
- `fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/prova_conservacao_uninorm.md` -> `fontes/fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/prova_conservacao_uninorm.md` (sha256 `11e0158e6c02123b6661b73fece82dec9af4465971604213505fdf9af89d149b`)
- `fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_cruzamento.md` -> `fontes/fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_cruzamento.md` (sha256 `05aa7b851b0d132917812a6bbb0d5b4acee4d1fc0a1ea187701d3f266c7b77a5`)
- `fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_fase1_decomposicao.md` -> `fontes/fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_fase1_decomposicao.md` (sha256 `aae0cdd9d7978084d3a856b79e984f37b2a1a35ea16a4cf849ed07545d719d39`)
- `fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_fase3_bound.md` -> `fontes/fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_fase3_bound.md` (sha256 `658e275d34b8d40960a09bc722834921f43e85baafbf203f6dd946b7c5247417`)
- `fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_fit_assintotico.md` -> `fontes/fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_fit_assintotico.md` (sha256 `4ae2b5b07f96929ff1975a74b6590ba4c42e1d8dd422523442a49d8fc93ae0ee`)
- `fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_frente_c_explicita.md` -> `fontes/fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_frente_c_explicita.md` (sha256 `8c6a2c35479e1aaa15d9413c1e74f9e92e575d971c3f563fd7e3711dcabaa12d`)
- `fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_perspectivas_novas.md` -> `fontes/fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_perspectivas_novas.md` (sha256 `42ecf404faaba074d48c1a5fb8388aa7df4f28beecfaf22d70cba9be097e7725`)
- `fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_pnt_fita.md` -> `fontes/fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_pnt_fita.md` (sha256 `ef06339f5449b90ac1f1b02fdeaa24348e24db98286f649974c41a37dda28953`)
- `fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_ponte.md` -> `fontes/fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_ponte.md` (sha256 `782853eed8cab5ee9f040d838d40c54f3f9a81b3ca2d5356d8ab4081795668f3`)
- `fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_roda_vs_correlacao.md` -> `fontes/fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_roda_vs_correlacao.md` (sha256 `6030453fe9c69a2c3de0b419fb93b2b6d455e0f838865dea5fa212fc07a61f26`)
- `fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_1e11.md` -> `fontes/fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_1e11.md` (sha256 `a5f638a553bc630713d738e244cbece40e6626b16fcd81444466066cec252a5c`)
- `fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_1e18.md` -> `fontes/fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_1e18.md` (sha256 `4f6282fa24baa00cf7b1337f747b6f9457cb78dfcab09fc939b807049076d2d6`)
- `fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_janela.md` -> `fontes/fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_janela.md` (sha256 `746576c1e5c903b69f48807260641a35d5456a909b448ab1e3afc6204f3364a7`)
- `fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_stream.md` -> `fontes/fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_stream.md` (sha256 `e952180cbc40eef61e7151d189db45d8422b702158474dc641e6a153fa7ea9f3`)
- `fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_ultra.md` -> `fontes/fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_ultra.md` (sha256 `e0c3e7723d381056c2747b8fd4780e7381067cf456b9fbcd7ea3afa8583130eb`)
- `fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh.md` -> `fontes/fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh.md` (sha256 `ee0fbe5d9744f850748f2220230bd2c3cf908bc643336619e8b01d7c3008c3a6`)
- `fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_validador_massivo.md` -> `fontes/fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_validador_massivo.md` (sha256 `5d543f7d5b985e19ff83b01cce7a66ae80701c15719fe3f395d9c827b63eb3d8`)
- `fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_variancia_crt_gap_2026-05-15.md` -> `fontes/fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_variancia_crt_gap_2026-05-15.md` (sha256 `67d44812fce7f24696e8a003be16ee8e85fa17dcfb64f0921e936132cc11aca3`)
- `fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_zq4_mertens.md` -> `fontes/fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_zq4_mertens.md` (sha256 `7e73915006a8738b4c1a29d243633b341fdb75fc37d3927a5785a194728215ca`)
- `fontes-legadas/brain/pesquisas/ponte_mat_cs/RESUMO.md` -> `fontes/fontes-legadas/brain/pesquisas/ponte_mat_cs/RESUMO.md` (sha256 `4a2d10944d349863e4cb3f7dba7b59c83f7dd28660738123b6861b68c18c02a1`)
- `fontes-legadas/brain/pesquisas/ponte_mat_cs/revisao_completa.md` -> `fontes/fontes-legadas/brain/pesquisas/ponte_mat_cs/revisao_completa.md` (sha256 `bb822e0a540fce3283736cff7e21424b62407e3c50ca1378aefb7b4ebdf3f834`)
- `fontes-legadas/brain/pesquisas/ponte_mat_cs/roadmap_rh.md` -> `fontes/fontes-legadas/brain/pesquisas/ponte_mat_cs/roadmap_rh.md` (sha256 `386b6655ab416f2c116cc7e9d7e25f263c84ca309001c8b64eded316768e8cd9`)
- `fontes-legadas/brain/pesquisas/ponte_mat_cs/teoria/fita_binaria_objeto_fundamental_v1.md` -> `fontes/fontes-legadas/brain/pesquisas/ponte_mat_cs/teoria/fita_binaria_objeto_fundamental_v1.md` (sha256 `6a6ad3184aab0acc3c70dd353c0c63a8247bf497f602233b657a56ecd81b01e2`)
- `fontes-legadas/brain/pesquisas/primos_curva_eliptica/COMPILADO_DESCOBERTAS.md` -> `fontes/fontes-legadas/brain/pesquisas/primos_curva_eliptica/COMPILADO_DESCOBERTAS.md` (sha256 `642c80fedc9b7af5e436340db6019b832f4ba739f145d5263e0e7c689d3ac841`)
- `fontes-legadas/brain/pesquisas/primos_curva_eliptica/CONSOLIDADO_FASE7_SCHOOF.md` -> `fontes/fontes-legadas/brain/pesquisas/primos_curva_eliptica/CONSOLIDADO_FASE7_SCHOOF.md` (sha256 `55ca0a202e68e01a4f39b4919e58fced50ce7677a7782caa13df881745060767`)
- `fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md` -> `fontes/fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md` (sha256 `1cb0139d06fa6aad65565262851fd03428db5a42f83925e00e4cd4b072a69bb6`)
- `fontes-legadas/brain/pesquisas/primos_curva_eliptica/R3_MOTOR_CM_E_ZEROS_SECP256K1.md` -> `fontes/fontes-legadas/brain/pesquisas/primos_curva_eliptica/R3_MOTOR_CM_E_ZEROS_SECP256K1.md` (sha256 `28bdb24b8435de08052dbe91b9da9da18589f2439653a67b536edb8ba2ba2a49`)
- `fontes-legadas/brain/pesquisas/primos_curva_eliptica/R3_REVIEW.md` -> `fontes/fontes-legadas/brain/pesquisas/primos_curva_eliptica/R3_REVIEW.md` (sha256 `47ccf9ec23eb8a44a5a645fcd065a711d44ef910cc74028c1306a754dcbb48e6`)
- `fontes-legadas/brain/pesquisas/primos_curva_eliptica/R3_ZEROS_LE_12528a1.md` -> `fontes/fontes-legadas/brain/pesquisas/primos_curva_eliptica/R3_ZEROS_LE_12528a1.md` (sha256 `fe29a7802258657a77ac93662557b84a3096d041e646c4bb4e9fa0b917e62d35`)
- `fontes-legadas/brain/pesquisas/primos_curva_eliptica/RESULTADOS.md` -> `fontes/fontes-legadas/brain/pesquisas/primos_curva_eliptica/RESULTADOS.md` (sha256 `faeb7f914b21deb82d0286245ff5ca43770c58d4e1761660a2c447b7a0665a4a`)
- `fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md` -> `fontes/fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md` (sha256 `3bcd27e773f61a61513d76a78b0ad639e151c5a6ae16daa219c0739edc8fd9c8`)
- `fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md` -> `fontes/fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md` (sha256 `26ed0e49ac92aa1729288bbd3170e08abdc93c188f5ec87a511ca18715a4d2ae`)
- `fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md` -> `fontes/fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md` (sha256 `d0eaecbc0d3ef217b76c504c9edc4b7449298f9b0f2440013981a95a9eb2e3d3`)
- `fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_v2_2026-05-17.md` -> `fontes/fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_v2_2026-05-17.md` (sha256 `a05e0051a470d48a2ed6c5e44b0b6802a0500fad8fe10caa23a03d6fe16eda1a`)
- `fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md` -> `fontes/fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md` (sha256 `39a031f72f649c7a8d992218ab21f67f3b10d08b077c78e4b2bb58a78f553390`)
- `fontes-legadas/brain/pesquisas/primos_curva_eliptica/RESUMO.md` -> `fontes/fontes-legadas/brain/pesquisas/primos_curva_eliptica/RESUMO.md` (sha256 `6fef54fa1efe7ceb9daa8eb19f396152a72f2ba6819d166b3d76308fc3a4fa88`)
- `fontes-legadas/brain/pesquisas/primos_curva_eliptica/SINTESE_E_PROXIMOS_PASSOS.md` -> `fontes/fontes-legadas/brain/pesquisas/primos_curva_eliptica/SINTESE_E_PROXIMOS_PASSOS.md` (sha256 `84c2fd9e2e2cd0a40cd9969a63ae3ca06b84d446d1b728f1ec3609e39a0efc36`)
- `fontes-legadas/brain/pesquisas/primos_curva_eliptica/zeros_LE_hipotese.md` -> `fontes/fontes-legadas/brain/pesquisas/primos_curva_eliptica/zeros_LE_hipotese.md` (sha256 `3cc961fec1f8b28d1fa5a10b15bbdce0fa2c7ff5b715f30b5bf30beee4cfed0d`)
- `fontes-legadas/brain/pesquisas/primos_gaps/18_cobertura_modular.md` -> `fontes/fontes-legadas/brain/pesquisas/primos_gaps/18_cobertura_modular.md` (sha256 `80ee209d50a9df540e050a7b7db25ce1cd109ca07521571a2d19a9c75d5bc6fb`)
- `fontes-legadas/brain/pesquisas/primos_gaps/conexao_cramer_crt.md` -> `fontes/fontes-legadas/brain/pesquisas/primos_gaps/conexao_cramer_crt.md` (sha256 `bf77b9593619e4d02683a5f8087c19b088bd7c5ec867b668b008cbc916d48afd`)
- `fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md` -> `fontes/fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md` (sha256 `587bb66fe93ba780fc6ebce3ac48f44487867f49763a99bd43c983136a1bf53e`)
- `fontes-legadas/brain/pesquisas/teoria_rh/aplicacoes_elevacao_fraccional.md` -> `fontes/fontes-legadas/brain/pesquisas/teoria_rh/aplicacoes_elevacao_fraccional.md` (sha256 `7bb15f1ea6b18d5c57bfa64db36e84fd7ebf29e0cc22194a0a05ca452a35d498`)
- `fontes-legadas/brain/pesquisas/teoria_rh/artigo_final_primorial_dilation.md` -> `fontes/fontes-legadas/brain/pesquisas/teoria_rh/artigo_final_primorial_dilation.md` (sha256 `c56f85112d0464ff9459ad18da35da5118e254485bbc476cae33a44b0bc7bbc9`)
- `fontes-legadas/brain/pesquisas/teoria_rh/compilado_resultados_teoria_rh_2026-05-15.md` -> `fontes/fontes-legadas/brain/pesquisas/teoria_rh/compilado_resultados_teoria_rh_2026-05-15.md` (sha256 `c13bf897bd0dacb0c77fc7b7ba13489cc64cdb9bbb50554a39263ce46ed2f5ca`)
- `fontes-legadas/brain/pesquisas/teoria_rh/conexao_zeta2_elevacao.md` -> `fontes/fontes-legadas/brain/pesquisas/teoria_rh/conexao_zeta2_elevacao.md` (sha256 `1c6133afd363e55ba8bc2f92cb9d932e1ae11832cca938a46353f3f4745a91a9`)
- `fontes-legadas/brain/pesquisas/teoria_rh/elevacao_fraccional_selberg.md` -> `fontes/fontes-legadas/brain/pesquisas/teoria_rh/elevacao_fraccional_selberg.md` (sha256 `f6f67def82fd64475ab00222fe6972096b6442b19bdd6418cff9aa8edbc83e35`)
- `fontes-legadas/brain/pesquisas/teoria_rh/LOG_PESQUISA.md` -> `fontes/fontes-legadas/brain/pesquisas/teoria_rh/LOG_PESQUISA.md` (sha256 `f762d212eb0ad8cb1f6f069b15504d364b52a4736e28f530af2ffee48fc30e37`)
- `fontes-legadas/brain/pesquisas/teoria_rh/prova_Ck_Ok.md` -> `fontes/fontes-legadas/brain/pesquisas/teoria_rh/prova_Ck_Ok.md` (sha256 `d483311883ff8517e5be98e1f53c81362b6fdb208e82263e5f26568cf3df6bff`)
- `fontes-legadas/brain/pesquisas/teoria_rh/RESUMO.md` -> `fontes/fontes-legadas/brain/pesquisas/teoria_rh/RESUMO.md` (sha256 `4254576d7225857d0f4533ef8e403c8680cf88cf91632bfd76dc89a842cbb7f5`)
- `fontes-legadas/brain/pesquisas/teoria_rh/rh_C_k_serie.md` -> `fontes/fontes-legadas/brain/pesquisas/teoria_rh/rh_C_k_serie.md` (sha256 `e0b649aca83dd8d091864584680bd31e310d63dfef9509eac8e9ce10f97254cf`)
- `fontes-legadas/brain/pesquisas/teoria_rh/rh_constante_debruijn_newman.md` -> `fontes/fontes-legadas/brain/pesquisas/teoria_rh/rh_constante_debruijn_newman.md` (sha256 `0054ac8bb0198b50c76d306732f6304ab1e0b65a427b4f1265012e3582fd71be`)
- `fontes-legadas/brain/pesquisas/teoria_rh/rh_elevacao_fraccional_fases.md` -> `fontes/fontes-legadas/brain/pesquisas/teoria_rh/rh_elevacao_fraccional_fases.md` (sha256 `40584140b5c3327e3f1f0ab3c87b6de192888407ada8f3989d787cbbb458b506`)
- `fontes-legadas/brain/pesquisas/teoria_rh/rh_large_sieve_tensorial.md` -> `fontes/fontes-legadas/brain/pesquisas/teoria_rh/rh_large_sieve_tensorial.md` (sha256 `7f70c7c58c4410e179196c93a05639a9ea8c66ae2063b3c9e744e4b6a0f35f87`)
- `fontes-legadas/brain/pesquisas/teoria_rh/rh_ponto_critico_formal.md` -> `fontes/fontes-legadas/brain/pesquisas/teoria_rh/rh_ponto_critico_formal.md` (sha256 `1e2162414dbab540d1fd980880699afeb9d972ea1ff52b193a902e612ce3ec5f`)
- `fontes-legadas/brain/pesquisas/teoria_rh/rh_quantum_primorial_circuit.md` -> `fontes/fontes-legadas/brain/pesquisas/teoria_rh/rh_quantum_primorial_circuit.md` (sha256 `a2f6137033455adcff0be3fbb76979e3fcd09df97f4790e895ed332c0084c492`)
- `fontes-legadas/brain/pesquisas/teoria_rh/rh_termometro_espectral.md` -> `fontes/fontes-legadas/brain/pesquisas/teoria_rh/rh_termometro_espectral.md` (sha256 `09fc51ac24d54c458622c67b5379a637d38fa45a3d43f90462575ffa428ee823`)
- `fontes-legadas/brain/pesquisas/teoria_rh/rh_trace_selberg_operador.md` -> `fontes/fontes-legadas/brain/pesquisas/teoria_rh/rh_trace_selberg_operador.md` (sha256 `cba590684803091a3f9b3a333b136481a715d5ad478f6fe7c29aa030fb3daf75`)
- `fontes-legadas/brain/pesquisas/teoria_rh/rh_valores_superiores_zeta.md` -> `fontes/fontes-legadas/brain/pesquisas/teoria_rh/rh_valores_superiores_zeta.md` (sha256 `3925b20f788ab29e5bff975fc3e28b5a97868f8fd9eb40d4e803f081d5593aa4`)
- `fontes-legadas/brain/pesquisas/teoria_rh/sprint1_resultados_verificacao.md` -> `fontes/fontes-legadas/brain/pesquisas/teoria_rh/sprint1_resultados_verificacao.md` (sha256 `657f54fde6dc91e7a6e4391b8999accf5add239e44bf191d4b001d8e921d8585`)
- `fontes-legadas/brain/pesquisas/teoria_rh/teoria_forte_elevacao_fraccional.md` -> `fontes/fontes-legadas/brain/pesquisas/teoria_rh/teoria_forte_elevacao_fraccional.md` (sha256 `f8ce18a66b3ca10c20d9b6cf4eae98e3904a77ecec9626e20b46e739999c59d5`)
- `fontes-legadas/brain/pesquisas/teoria_rh/uniformidade_elliott_halberstam.md` -> `fontes/fontes-legadas/brain/pesquisas/teoria_rh/uniformidade_elliott_halberstam.md` (sha256 `7a987a0eb5429886a7072563f822a0a2b4f29ba0ccc7213ead75fd0be680276e`)
- `fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/README.md` -> `fontes/fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/README.md` (sha256 `a5eafb0f1509a3b22996a81b9d36c3c4fd1620be7c6e5083250ff5d4247dd3a6`)
- `fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/prova_quarto_momento_2026-05-14.md` -> `fontes/fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/prova_quarto_momento_2026-05-14.md` (sha256 `1810d46bed122b53fb5d481234eba3989aa1d8800eeb51f2410a1d2dd181ca15`)
- `fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_4_caminhos_prova_Ck.md` -> `fontes/fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_4_caminhos_prova_Ck.md` (sha256 `4f7a5f6c59936ddb9d96ad2b93796ec6392da1ffbd9e239d155f9c62e4207d19`)
- `fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_caminho_hibrido.md` -> `fontes/fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_caminho_hibrido.md` (sha256 `583fd9c169a130fe3de200cb37c2ba745a160623c4a02bad474dca18548f800f`)
- `fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_cancelamento_full_dft.md` -> `fontes/fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_cancelamento_full_dft.md` (sha256 `0654439eaf15fc610ccdeb377786091730fbc0b00a556e3926eda7fbd0d60b2a`)
- `fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_ck_k11_estabilidade.md` -> `fontes/fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_ck_k11_estabilidade.md` (sha256 `3ae0f925b268a3fe93f260419198b1ec78c91666157fdf91126c6eb658180590`)
- `fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_CLT_gaussianidade.md` -> `fontes/fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_CLT_gaussianidade.md` (sha256 `93ca24a73059840c6917f8ed39c6e94740b8c46fb4124ad84ece42b885258824`)
- `fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_conexao_teoria.md` -> `fontes/fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_conexao_teoria.md` (sha256 `f357ee20c5e4ef92ecabf01db9b982c328f188fe0d10c6b7d3b769e588b2658c`)
- `fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_distribuicao_exponencial.md` -> `fontes/fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_distribuicao_exponencial.md` (sha256 `e8a370654b9bfd0680914a65035998fe9b37d6bb77704f0a0e63df77169515e3`)
- `fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_interferencia_destrutiva.md` -> `fontes/fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_interferencia_destrutiva.md` (sha256 `1aa991db173b6cae1d6ec7e2a054d8c28ed8a752c477f9e675d92151a9504ef8`)
- `fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_large_sieve_granville.md` -> `fontes/fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_large_sieve_granville.md` (sha256 `58b6944b3e2c543b0855587f9312685db8ba971d1cb0097348a799952d239099`)
- `fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_prova_rho_negativo.md` -> `fontes/fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_prova_rho_negativo.md` (sha256 `a24398c441f8e8faa4b482345659b3a6df7fad276fb828101b5ae9c1af389b64`)
- `fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_quarto_momento_CLT.md` -> `fontes/fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_quarto_momento_CLT.md` (sha256 `fffd6ff921420ceb4b426764951e1459f46578afdc1fef0f1b28e42d1784db17`)
- `fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_somas_caracteres_ck.md` -> `fontes/fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_somas_caracteres_ck.md` (sha256 `326079aa41853806a366173af669594cd037224bf3c2ae0aa0cdebdedcd63cdf`)
- `fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_vaughan_decomp.md` -> `fontes/fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_vaughan_decomp.md` (sha256 `5b2273aba1fd8c4a67930295c938fcf79dd1b3746244f4e9b2e1d0e9b0cc899c`)
- `fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/RESUMO.md` -> `fontes/fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/RESUMO.md` (sha256 `a8ddd85e8a7f0a1a279a23fb5f7f95f15c2336f2ee4000d99aa3f33666f06dcb`)
- `fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/teoria/prova_rho_negativo.md` -> `fontes/fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/teoria/prova_rho_negativo.md` (sha256 `e1f572d86d64817219b46863f688c84cace6d1d94905609af04fffb89fd87472`)
- `fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/teoria/teorema_cancelamento_cruzado.md` -> `fontes/fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/teoria/teorema_cancelamento_cruzado.md` (sha256 `f3622c8203ce9935593ff2c68ab5a3b0ef3c1f0a40cf1f6a6f77bbf994929c09`)
- `fontes-legadas/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/RELATORIO_FINAL.md` -> `fontes/fontes-legadas/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/RELATORIO_FINAL.md` (sha256 `6f7e2c27b47d8e3918b22376cac33ad16d5dcac7d2cc1c33f767e6b6225fc2e3`)
- `fontes-legadas/brain/propostas_arquivadas/P-004_motor_v58_estado_atual/V58_MOTOR_COMPLETO.md` -> `fontes/fontes-legadas/brain/propostas_arquivadas/P-004_motor_v58_estado_atual/V58_MOTOR_COMPLETO.md` (sha256 `68a0e3602290f135a08fa3c254a246061ffd21c79475d1f99cdb620441538855`)
- `fontes-legadas/brain/propostas_arquivadas/P-004_motor_v58_estado_atual/v58_validation_report.md` -> `fontes/fontes-legadas/brain/propostas_arquivadas/P-004_motor_v58_estado_atual/v58_validation_report.md` (sha256 `d12115fb73f4af0f76f960221d9e8dec0501baa357eb1a85c6a506ba3736a319`)
- `fontes-legadas/brain/propostas_arquivadas/P-006_generalizacao_espectral_gauss/PROPOSTA_PROVA.md` -> `fontes/fontes-legadas/brain/propostas_arquivadas/P-006_generalizacao_espectral_gauss/PROPOSTA_PROVA.md` (sha256 `b679a47d949d6fbcaf670b77b8152c20d30f7945163bdafd9c010cf2c1143d2f`)
- `fontes-legadas/brain/propostas_arquivadas/P-008_densidade_nula_multidimensional/PROPOSTA.md` -> `fontes/fontes-legadas/brain/propostas_arquivadas/P-008_densidade_nula_multidimensional/PROPOSTA.md` (sha256 `be2232d9a9a42cfd7574d742f0536d4188d6842b5d7c6ee327746d8c0c359e5f`)
- `fontes-legadas/brain/propostas_arquivadas/P-009_hecke_eisenstein_m2_scale10/PROPOSTA.md` -> `fontes/fontes-legadas/brain/propostas_arquivadas/P-009_hecke_eisenstein_m2_scale10/PROPOSTA.md` (sha256 `2931559a0023d787d58e9b9e130eda5d656472912fcf87c3989a715cc5d40b5d`)
- `fontes-legadas/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md` -> `fontes/fontes-legadas/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md` (sha256 `3c27edfa8cd1d5ed4cb628a2b12d5ce7a27aee0e461b3e533927dbe93434e13b`)
- `fontes-legadas/brain/propostas_arquivadas/P-014_ponte_btt_circularidade/PROPOSTA.md` -> `fontes/fontes-legadas/brain/propostas_arquivadas/P-014_ponte_btt_circularidade/PROPOSTA.md` (sha256 `1e21583d08e64079bb4651f025525d873039e70bf115a0e9c793ef4c7e979e20`)
- `fontes-legadas/brain/propostas_arquivadas/P-015_correcao_C044_gamma_nicolas/PROPOSTA.md` -> `fontes/fontes-legadas/brain/propostas_arquivadas/P-015_correcao_C044_gamma_nicolas/PROPOSTA.md` (sha256 `a57a5a6174ac6d0c7a4885b37fc6c55cad8812c0b69e146c2db2a3919c8a0392`)
- `fontes-legadas/brain/propostas/P-016_retratacao_c7_gate_tautologia/PROPOSTA.md` -> `fontes/fontes-legadas/brain/propostas/P-016_retratacao_c7_gate_tautologia/PROPOSTA.md` (sha256 `eabcb3612234aea549c3ab8f9220557b55fab31d59344d2c9fdde706189f32b9`)
- `fontes-legadas/brain/propostas/P-017_retratacao_preprint_coordenadas_primoriais/PROPOSTA.md` -> `fontes/fontes-legadas/brain/propostas/P-017_retratacao_preprint_coordenadas_primoriais/PROPOSTA.md` (sha256 `5a55516495610475b64d01d4ad5257d167111c508feec13ad9ce8fb6c6b647f0`)
- `fontes-legadas/brain/propostas/P-018_higiene_retroativa_R05_R06/PROPOSTA.md` -> `fontes/fontes-legadas/brain/propostas/P-018_higiene_retroativa_R05_R06/PROPOSTA.md` (sha256 `a81b626ebeddec471fad0bc812d9f08b089f384d56affee66544e304906dcae7`)
- `fontes-legadas/brain/REGISTRY.md` -> `fontes/fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)
- `fontes-legadas/brain/ROADMAP.md` -> `fontes/fontes-legadas/brain/ROADMAP.md` (sha256 `bd7f1a0a6b8a38e0fd5e0fa797930a054febcb3cfee695a7c3edd0987cb8aa52`)
- `fontes-legadas/brain/shared/algoritmos/em_validacao_2/diagnostico_cascata.md` -> `fontes/fontes-legadas/brain/shared/algoritmos/em_validacao_2/diagnostico_cascata.md` (sha256 `c80e583ccd28e63d56b73e7f5d2c75a8d5a2ae3387ae7752dfbc71ccf6402681`)
- `fontes-legadas/brain/shared/algoritmos/em_validacao_3/avalanche_analitica_explicacao.md` -> `fontes/fontes-legadas/brain/shared/algoritmos/em_validacao_3/avalanche_analitica_explicacao.md` (sha256 `f5efefb2715fce512e86559346eb4f4d065398b27488ff56872b181e1d41b198`)
- `fontes-legadas/brain/shared/algoritmos/odometro_segmentado.md` -> `fontes/fontes-legadas/brain/shared/algoritmos/odometro_segmentado.md` (sha256 `78a3e13b43078436074955716d88b6a57285d6777ce661b682257f460eaccf6e`)
- `fontes-legadas/brain/shared/referencias/A004080_numeros_harmonicos.md` -> `fontes/fontes-legadas/brain/shared/referencias/A004080_numeros_harmonicos.md` (sha256 `32f745e0460ed50e75ed6d858bc892ad64375d34307f4cd39c6df102666b1192`)
- `fontes-legadas/brain/shared/referencias/fatoracao_hibrida_crt_vs_sieve.md` -> `fontes/fontes-legadas/brain/shared/referencias/fatoracao_hibrida_crt_vs_sieve.md` (sha256 `5d3fef5711b748d4451613fcda0149bcc0ffc13f9ca0c587a9d3f12b4c41ae7a`)
- `fontes-legadas/brain/shared/referencias/referencias.md` -> `fontes/fontes-legadas/brain/shared/referencias/referencias.md` (sha256 `64ed2a4fb093c442a59825aa4f0d48b8d281f749e84ae1ec336a7ebb30691e53`)
- `fontes-legadas/brain/shared/teorias/algoritmo_geracao_linear_primos.md` -> `fontes/fontes-legadas/brain/shared/teorias/algoritmo_geracao_linear_primos.md` (sha256 `40e3e43188ca6d98c129f4ec97b40a3722195d30c73c36c8167e3b377d1d9503`)
- `fontes-legadas/brain/shared/teorias/algoritmo_sem_divisao.md` -> `fontes/fontes-legadas/brain/shared/teorias/algoritmo_sem_divisao.md` (sha256 `5c794a6a88ef326457388c17cbb15883b3cca73db57ada4d2733c319d7009029`)
- `fontes-legadas/brain/shared/teorias/arvore_genealogica_11.md` -> `fontes/fontes-legadas/brain/shared/teorias/arvore_genealogica_11.md` (sha256 `18f0904501ded07c8a2e3231d3649297d6fe169a3c57880d3885fe8f61cac029`)
- `fontes-legadas/brain/shared/teorias/binomio_primorial.md` -> `fontes/fontes-legadas/brain/shared/teorias/binomio_primorial.md` (sha256 `01ddf55b838d9068686b0da6b9b2199fce90e3bd8965c8178a847490e30df9a5`)
- `fontes-legadas/brain/shared/teorias/compilacao_todos_achados.md` -> `fontes/fontes-legadas/brain/shared/teorias/compilacao_todos_achados.md` (sha256 `ae138d760e089090180d6b6ae54042b1556ed6f5f06569511065c2e2245720f1`)
- `fontes-legadas/brain/shared/teorias/contribuicoes_originais_v1.md` -> `fontes/fontes-legadas/brain/shared/teorias/contribuicoes_originais_v1.md` (sha256 `fefd8dadbd8ac7ced3a32ada2dbad07cb392ce8606b57418dd9d9cae6255c0ab`)
- `fontes-legadas/brain/shared/teorias/dna_primorial_tabela4_v2.md` -> `fontes/fontes-legadas/brain/shared/teorias/dna_primorial_tabela4_v2.md` (sha256 `c5bde4a0ab60a6229d92229740beb4e089209fb228f28aac77cae7b049236931`)
- `fontes-legadas/brain/shared/teorias/dominios_primoriais_v2.md` -> `fontes/fontes-legadas/brain/shared/teorias/dominios_primoriais_v2.md` (sha256 `5fa7c076068f29a81667a35efba11144edeb14dd8739a7b828729769c3e9d10e`)
- `fontes-legadas/brain/shared/teorias/dualidade_inteiros_primos.md` -> `fontes/fontes-legadas/brain/shared/teorias/dualidade_inteiros_primos.md` (sha256 `714ade3537e17f9b44f0301e0b1fa1d66acdeb7db45e98c032e9c9ed6c1cbfbe`)
- `fontes-legadas/brain/shared/teorias/duas_forcas_padrao_N.md` -> `fontes/fontes-legadas/brain/shared/teorias/duas_forcas_padrao_N.md` (sha256 `9c68134c125b3ed2cbcc9292e14dee284fd23a0600a86002475b28ebdb462da5`)
- `fontes-legadas/brain/shared/teorias/extrapolacoes_resultados.md` -> `fontes/fontes-legadas/brain/shared/teorias/extrapolacoes_resultados.md` (sha256 `69f8259501e0f95f6b0fa48a96fc348d3856fde88ff3631450efa70e1e788de5`)
- `fontes-legadas/brain/shared/teorias/fatoracao_sistema_booleano_gf2.md` -> `fontes/fontes-legadas/brain/shared/teorias/fatoracao_sistema_booleano_gf2.md` (sha256 `0b6a725f95a1e0e26ca4ee0082db570172c2514760abcda4ccbf2d1c15e62688`)
- `fontes-legadas/brain/shared/teorias/fita_binaria_objeto_fundamental_v1.md` -> `fontes/fontes-legadas/brain/shared/teorias/fita_binaria_objeto_fundamental_v1.md` (sha256 `6a6ad3184aab0acc3c70dd353c0c63a8247bf497f602233b657a56ecd81b01e2`)
- `fontes-legadas/brain/shared/teorias/formula_conexao_primos.md` -> `fontes/fontes-legadas/brain/shared/teorias/formula_conexao_primos.md` (sha256 `b0aaeea76141d2a96add08fc45602d8d41477e5316191cfdf6a7df60931a6c8c`)
- `fontes-legadas/brain/shared/teorias/formula_para_primos.md` -> `fontes/fontes-legadas/brain/shared/teorias/formula_para_primos.md` (sha256 `4f0dd513187421f39fcde6524dc0eb2d3c79e22bc0bff69adbe9c682caf5cdd6`)
- `fontes-legadas/brain/shared/teorias/formulas_bases_primoriais.md` -> `fontes/fontes-legadas/brain/shared/teorias/formulas_bases_primoriais.md` (sha256 `64f4cf3342ee512cebc8d774cbe7e572105a11f2fe3dd7f188c6bec3a4fa9c82`)
- `fontes-legadas/brain/shared/teorias/implicacoes_teoria_primos.md` -> `fontes/fontes-legadas/brain/shared/teorias/implicacoes_teoria_primos.md` (sha256 `91b166ce846fb0b60c9cb674698122f34ff0113b164aa0831d557eb02098c9dc`)
- `fontes-legadas/brain/shared/teorias/legado/fundamentos/base_de_tudo_harmonica_primos.md` -> `fontes/fontes-legadas/brain/shared/teorias/legado/fundamentos/base_de_tudo_harmonica_primos.md` (sha256 `bfd97496a219c9b69ebc0dafc9c2fe5820682bff9d6e301f2e1f02a8869abbcf`)
- `fontes-legadas/brain/shared/teorias/legendre_anomaly.md` -> `fontes/fontes-legadas/brain/shared/teorias/legendre_anomaly.md` (sha256 `e91877bc3312243c326323730b5eb0441bb7ae901f6c1a7efc8be0cd1a7bcc57`)
- `fontes-legadas/brain/shared/teorias/licoes_gnfs_matrioska.md` -> `fontes/fontes-legadas/brain/shared/teorias/licoes_gnfs_matrioska.md` (sha256 `a2744bad540264904d09240a313f50701bd05f0f47209e92a48793c93e0ddac5`)
- `fontes-legadas/brain/shared/teorias/organizacao_teorias_v2.md` -> `fontes/fontes-legadas/brain/shared/teorias/organizacao_teorias_v2.md` (sha256 `ecbe84677406e64b4d5d59c2648aa484eab16b24a422b108f4050cd2f9c34c34`)
- `fontes-legadas/brain/shared/teorias/predicao_spf_crt.md` -> `fontes/fontes-legadas/brain/shared/teorias/predicao_spf_crt.md` (sha256 `f377f5b05288850ed808c18a3cdf827d43598990f91c204781bf2730834f0ae7`)
- `fontes-legadas/brain/shared/teorias/quadrados_primorial.md` -> `fontes/fontes-legadas/brain/shared/teorias/quadrados_primorial.md` (sha256 `a8b9bd657359df02fa68966306285ab4e12c6c0700bf036bd34c492613b2c398`)
- `fontes-legadas/brain/shared/teorias/RESUMO.md` -> `fontes/fontes-legadas/brain/shared/teorias/RESUMO.md` (sha256 `ea6afe1273c7e44dc98b5dd47ed2b31c0863239549794d90a80956a08812e02a`)
- `fontes-legadas/brain/shared/teorias/serie_geometrica_primorial_v3.md` -> `fontes/fontes-legadas/brain/shared/teorias/serie_geometrica_primorial_v3.md` (sha256 `1778b94a2c91630f4e776b2c5f6d12f63099af0737bb9242f7af4ad5a9bceaf5`)
- `fontes-legadas/brain/shared/teorias/sistema_coordenadas_primorial.md` -> `fontes/fontes-legadas/brain/shared/teorias/sistema_coordenadas_primorial.md` (sha256 `c3223bf3dbac32f212ab717fff77ee7e6347fd8a09713335bac7e6cd1a8f8723`)
- `fontes-legadas/brain/shared/teorias/spoke_bit_original.md` -> `fontes/fontes-legadas/brain/shared/teorias/spoke_bit_original.md` (sha256 `b299a03fc8d9655b03879f33c9ccadc33effeced2e441496f1d15a978c9084b3`)
- `fontes-legadas/brain/shared/teorias/validacao_primorial_fourier.md` -> `fontes/fontes-legadas/brain/shared/teorias/validacao_primorial_fourier.md` (sha256 `21b520e5383ffaca5de14f4218be0c96d475f24da7256f0133bbbb011c99bc40`)
- `fontes-legadas/brain/shared/teorias/verificacoes_zeta_completas.md` -> `fontes/fontes-legadas/brain/shared/teorias/verificacoes_zeta_completas.md` (sha256 `64f25e8d01e094c3fc29f38d11a2c6a72441635a272ba1028e42a9c8a23d8026`)
- `fontes-legadas/labs/crivagem_kummer_altas_dimensoes/01_topologia_p_adica_kummer.md` -> `fontes/fontes-legadas/labs/crivagem_kummer_altas_dimensoes/01_topologia_p_adica_kummer.md` (sha256 `8dccb7c6a398ed997bf02bbc095988428ffeebc70ee7c67a4b707586ebe27765`)
- `fontes-legadas/labs/crivagem_kummer_altas_dimensoes/LOG_PESQUISA.md` -> `fontes/fontes-legadas/labs/crivagem_kummer_altas_dimensoes/LOG_PESQUISA.md` (sha256 `34efda7f9b2838bfe94a2c3de27baf5053dec67f2d4f30c27513f4a505ae775d`)
- `fontes-legadas/labs/crivo_tensorial_bridge/analise_asintotica_cun.md` -> `fontes/fontes-legadas/labs/crivo_tensorial_bridge/analise_asintotica_cun.md` (sha256 `700b63095a8cd624f109fef9ff916632cef41b4a5fa4778a26903825b7ed16bf`)
- `fontes-legadas/labs/crivo_tensorial_bridge/crivo_tensorial_bridge_log_beta.md` -> `fontes/fontes-legadas/labs/crivo_tensorial_bridge/crivo_tensorial_bridge_log_beta.md` (sha256 `38b9cfd0ad0060cc9c3d97c42b333e31a94c166580501b9c0f90ae64b1404f36`)
- `fontes-legadas/labs/crivo_tensorial_bridge/pesquisa/lab/notas/N-001-cun-enunciavel-omega-fiorilli-martin.md` -> `fontes/fontes-legadas/labs/crivo_tensorial_bridge/pesquisa/lab/notas/N-001-cun-enunciavel-omega-fiorilli-martin.md` (sha256 `952ba265285144401a63e425b83eb360f5e65081e1d7eec765bcba6f8f28e994`)
- `fontes-legadas/labs/crivo_tensorial_bridge/pesquisa/propostas/CTB-P-001-v-hat-tende-a-O1-nao-a-ln-q.md` -> `fontes/fontes-legadas/labs/crivo_tensorial_bridge/pesquisa/propostas/CTB-P-001-v-hat-tende-a-O1-nao-a-ln-q.md` (sha256 `14b803aaf28255e85147f8cddd84fe835c743b463929f69a5f9e8b64149f7364`)
- `fontes-legadas/labs/crivo_tensorial_bridge/VERIFICACAO_CUN_ASSINTOTICA_2026-06-01.md` -> `fontes/fontes-legadas/labs/crivo_tensorial_bridge/VERIFICACAO_CUN_ASSINTOTICA_2026-06-01.md` (sha256 `2bab6b2fd57fb3729768cb67ba09e16f2b408035d72bfe76451ff552a8e91e31`)
- `fontes-legadas/labs/curvas_elipticas_schoof/COMPILADO_DESCOBERTAS.md` -> `fontes/fontes-legadas/labs/curvas_elipticas_schoof/COMPILADO_DESCOBERTAS.md` (sha256 `642c80fedc9b7af5e436340db6019b832f4ba739f145d5263e0e7c689d3ac841`)
- `fontes-legadas/labs/curvas_elipticas_schoof/MOTOR_SEA_CM_KERNEL.md` -> `fontes/fontes-legadas/labs/curvas_elipticas_schoof/MOTOR_SEA_CM_KERNEL.md` (sha256 `4bbeb474393d742de200a655bfb6dc79b80d7f485a2e8939575bffa2c851556f`)
- `fontes-legadas/labs/curvas_elipticas_schoof/pesquisa/lab/notas/N-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md` -> `fontes/fontes-legadas/labs/curvas_elipticas_schoof/pesquisa/lab/notas/N-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md` (sha256 `6abde4423378382198996ba0d1b558da9928f695917af56b78fe04bb5faaf00d`)
- `fontes-legadas/labs/curvas_elipticas_schoof/R3_REVIEW.md` -> `fontes/fontes-legadas/labs/curvas_elipticas_schoof/R3_REVIEW.md` (sha256 `47ccf9ec23eb8a44a5a645fcd065a711d44ef910cc74028c1306a754dcbb48e6`)
- `fontes-legadas/labs/curvas_elipticas_schoof/RELATORIO_FINAL_ECDLP_PATTERNS.md` -> `fontes/fontes-legadas/labs/curvas_elipticas_schoof/RELATORIO_FINAL_ECDLP_PATTERNS.md` (sha256 `6f7e2c27b47d8e3918b22376cac33ad16d5dcac7d2cc1c33f767e6b6225fc2e3`)
- `fontes-legadas/labs/curvas_elipticas_schoof/RESULTADOS.md` -> `fontes/fontes-legadas/labs/curvas_elipticas_schoof/RESULTADOS.md` (sha256 `faeb7f914b21deb82d0286245ff5ca43770c58d4e1761660a2c447b7a0665a4a`)
- `fontes-legadas/labs/curvas_elipticas_schoof/resultados/auditoria_m2_ec_2026-05-19.md` -> `fontes/fontes-legadas/labs/curvas_elipticas_schoof/resultados/auditoria_m2_ec_2026-05-19.md` (sha256 `9d129774652b196561bc01164374e3aab8cd1ec7229d35adba1e156379819dfe`)
- `fontes-legadas/labs/curvas_elipticas_schoof/resultados/resultados_curve_profiles_2026-05-18.md` -> `fontes/fontes-legadas/labs/curvas_elipticas_schoof/resultados/resultados_curve_profiles_2026-05-18.md` (sha256 `fb036cd1fad64ed0c006396814a1c0c3a0cadb4253516b19deac8576063ff528`)
- `fontes-legadas/labs/curvas_elipticas_schoof/resultados/resultados_np_cm_transition_2026-05-15.md` -> `fontes/fontes-legadas/labs/curvas_elipticas_schoof/resultados/resultados_np_cm_transition_2026-05-15.md` (sha256 `e8a5dc0dbd87ec597da53fb1a909ac214229e3f7e95a67f21e77e9c4b10c4f4c`)
- `fontes-legadas/labs/curvas_elipticas_schoof/resultados/resultados_schoof_256bit_secp256k1_2026-05-22.md` -> `fontes/fontes-legadas/labs/curvas_elipticas_schoof/resultados/resultados_schoof_256bit_secp256k1_2026-05-22.md` (sha256 `b1fb90bd17cffc5b6ddb5f947df2563f8f47c12ba35c6977609db24526c44a77`)
- `fontes-legadas/labs/curvas_elipticas_schoof/resultados/secp256k1_flint_256bit.md` -> `fontes/fontes-legadas/labs/curvas_elipticas_schoof/resultados/secp256k1_flint_256bit.md` (sha256 `b36e93cd4f048482ec0c69858c7cf0cd3ec554d6eaf3734abf34ba71b4234b95`)
- `fontes-legadas/labs/curvas_elipticas_schoof/SINTESE_E_PROXIMOS_PASSOS.md` -> `fontes/fontes-legadas/labs/curvas_elipticas_schoof/SINTESE_E_PROXIMOS_PASSOS.md` (sha256 `84c2fd9e2e2cd0a40cd9969a63ae3ca06b84d446d1b728f1ec3609e39a0efc36`)
- `fontes-legadas/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md` -> `fontes/fontes-legadas/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md` (sha256 `62a1e2b203458f32eda4da9353ba8fad22d19d2571914f088ab53e36cef34549`)
- `fontes-legadas/labs/generalizacao_espectral_algebrica/01_hipotese_espectral_aneis.md` -> `fontes/fontes-legadas/labs/generalizacao_espectral_algebrica/01_hipotese_espectral_aneis.md` (sha256 `a8c84f9410a00423ea4f63c713daf2014e1f8ca17e256a31a60fbb7b6fc99a15`)
- `fontes-legadas/labs/generalizacao_ruido_central/01_modelo_ruido_k_central.md` -> `fontes/fontes-legadas/labs/generalizacao_ruido_central/01_modelo_ruido_k_central.md` (sha256 `adcffbf209381038b9c3d785b0f846d06492135fa659040d5921227095a8c897`)
- `fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/compilado_literatura.md` -> `fontes/fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/compilado_literatura.md` (sha256 `646498084c282ef2597ae7e5d7a99c5230649ac7c6ffe3a139adba7c59c94213`)
- `fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5_indexacao_combinadic_cliques.md` -> `fontes/fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5_indexacao_combinadic_cliques.md` (sha256 `5af7c48bc3397569dd0fde5f665382a34765ad6515939e044a193b3ff83c9362`)
- `fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5b_null_grau_preservado_beta.md` -> `fontes/fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5b_null_grau_preservado_beta.md` (sha256 `7593e6b015bacd2eacfb9fd5db0216afc5a8b5d404c7234e65909c43ca188535`)
- `fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5c_pressao_exclusao_colapso_beta.md` -> `fontes/fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5c_pressao_exclusao_colapso_beta.md` (sha256 `4ad88922ee7e74512a6f709259bcc08809fb0589b5a9addb3adb898631ece884`)
- `fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5d_deficit_limite_pontual_beta.md` -> `fontes/fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5d_deficit_limite_pontual_beta.md` (sha256 `6077470120a83c46f0a48f2e2fbbd462ad444c890bed98b89e0702b316fae258`)
- `fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5e_beta_model_core_beta.md` -> `fontes/fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5e_beta_model_core_beta.md` (sha256 `33d31d259d9a8ba462d6c0ff8443693f3724720fd62fd129d900145701444397`)
- `fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5f_colapso_grafonico_beta.md` -> `fontes/fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5f_colapso_grafonico_beta.md` (sha256 `a3baad6e80fd32a5f5dd5f29b1b972f5beb70c4186a62c3cdf3a0e7839a974d3`)
- `fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5g_paley_discriminante_beta.md` -> `fontes/fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5g_paley_discriminante_beta.md` (sha256 `3cbb3cf47c8e214dd7f5bd858782972defe14eaeb18a3e56f7693a7f9692efe3`)
- `fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/LOG_PESQUISA.md` -> `fontes/fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/LOG_PESQUISA.md` (sha256 `9ebdc33000b23c436d3ab69444a3506b20b2a361196d5800adf9aa74e0a6be1c`)
- `fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-001-k4-duas-familias-delta4.md` -> `fontes/fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-001-k4-duas-familias-delta4.md` (sha256 `877e228c9b549fea01593b11e799a19f1a98b8db9308cc51d3ebb5c1c2be599a`)
- `fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-002-controle-de-mistura-k5-e-segundo-null.md` -> `fontes/fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-002-controle-de-mistura-k5-e-segundo-null.md` (sha256 `8dd2010e8db8332de0c8e09481e001ac5a2a5cdde49ff30a5b016d97864e2bca`)
- `fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-003-celula-vazia-do-D001-e-segundo-null-do-TCG.md` -> `fontes/fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-003-celula-vazia-do-D001-e-segundo-null-do-TCG.md` (sha256 `086ff9b75c6a0883022ceeedb279dc940a95eb2092b8117a33af7c01e48f8287`)
- `fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-004-calibracao-do-zero-e-celula-do-D001-por-construcao.md` -> `fontes/fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-004-calibracao-do-zero-e-celula-do-D001-por-construcao.md` (sha256 `c22da698ca4b1fa70188b5119af6fa8061485159257e3721f22fa63481061ecb`)
- `fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-005-triagem-tcg-randomizar-aritmetica.md` -> `fontes/fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-005-triagem-tcg-randomizar-aritmetica.md` (sha256 `be598e7032a3fb078b2cdb34f7a74cecdb93ac2d2fb327666fea00777b7df095`)
- `fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-006-desconfundir-ensemble-F-degrau-M.md` -> `fontes/fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-006-desconfundir-ensemble-F-degrau-M.md` (sha256 `2504610546f038fcffae46c993160e6b3caf92218d9a62b713987b630ff471fd`)
- `fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-007-teto-de-literatura-do-denominador-arestas-proibidas.md` -> `fontes/fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-007-teto-de-literatura-do-denominador-arestas-proibidas.md` (sha256 `8bca63653627c8243a943378cb13fbd34a1b6df90aa7940c9d20568d5d058c81`)
- `fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-008-portao-de-literatura-e-alvo-de-mistura-convergido.md` -> `fontes/fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-008-portao-de-literatura-e-alvo-de-mistura-convergido.md` (sha256 `fd8525b045791244b31ab578e69a0ba92927dcc49610b2e2d91a1f6c3a1787e0`)
- `fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/PP-001-pre-parecer-esboco-ipr-p-002.md` -> `fontes/fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/PP-001-pre-parecer-esboco-ipr-p-002.md` (sha256 `6c161c29e2701070c29d85ba401943395ca33bf0087d573283d99b449dedc838`)
- `fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/primos_ramsey_inevitabilidade_estrutural.md` -> `fontes/fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/primos_ramsey_inevitabilidade_estrutural.md` (sha256 `77ec4de11c9e2923945b059825f20d4d7fe4fa3a12bd5a3c4792dc81d2f79923`)
- `fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp02_tcg_vs_random_20seeds_resultado.md` -> `fontes/fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp02_tcg_vs_random_20seeds_resultado.md` (sha256 `1589c77e0539947de05d799b0f5c115f89ba329e17cdb2ea9151c917dd8213ca`)
- `fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp03_euler_product_dk_resultado.md` -> `fontes/fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp03_euler_product_dk_resultado.md` (sha256 `c3b14c3976a606933464b6b924f98e9470a4d8819b3a0dfabeae76126e42a649`)
- `fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp04_null_grau_preservado_resultado.md` -> `fontes/fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp04_null_grau_preservado_resultado.md` (sha256 `efbe0b49d1f1de41ab6ef841f5556e76e4f622079d37ec5885544bd490ec636b`)
- `fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp05_pressao_exclusao_resultado.md` -> `fontes/fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp05_pressao_exclusao_resultado.md` (sha256 `e45d1f0077398add2db46a6686c41c56f5067baff1a90a483ebcf0614e760fa9`)
- `fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp06_deficit_triangulos_resultado.md` -> `fontes/fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp06_deficit_triangulos_resultado.md` (sha256 `dc5145216f748780220ad8c18d218843c7fcf46e9850ffd2d06813568a1ca9e5`)
- `fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp06b_configmodel_denso_resultado.md` -> `fontes/fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp06b_configmodel_denso_resultado.md` (sha256 `fc229ce0951a035ea7b285e79980be9f5bd67f1990530e50f8e09cef163f573f`)
- `fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp07_beta_model_core_resultado.md` -> `fontes/fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp07_beta_model_core_resultado.md` (sha256 `7790f03f257c6372bef8646087fa3427869dc51ac301c9afdc187935bd13f92c`)
- `fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp08_colapso_grafonico_resultado.md` -> `fontes/fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp08_colapso_grafonico_resultado.md` (sha256 `b694f006fecf42b3b27c0a09e3802d49d1da02c94d5c8047eba91f89a94f6ef1`)
- `fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp09_paley_discriminante_resultado.md` -> `fontes/fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp09_paley_discriminante_resultado.md` (sha256 `bb7742ee458672c57b8dcb69bc95e40a7e6462fb15201ea65688489b01c06188`)
- `fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-002-hazard-informacional-proximo-primo.md` -> `fontes/fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-002-hazard-informacional-proximo-primo.md` (sha256 `51b490d95656dc0becc69f30d94b5ffbdccfc206f7766c91da6f1ecca681748b`)
- `fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-003-e6-varredura-y-pipeline-original.md` -> `fontes/fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-003-e6-varredura-y-pipeline-original.md` (sha256 `17dca15ae7625a37074674028e09949ce4abc6de377070f265e38b4310a59172`)
- `fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-004-e7-primos-versus-p2.md` -> `fontes/fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-004-e7-primos-versus-p2.md` (sha256 `12b333c6bc6da6e8c3d18627074364d75bd7a5f6e6811ac214ffcd9dd167bb1e`)
- `fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-005-ponte-fatoracao-um-sobre-log.md` -> `fontes/fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-005-ponte-fatoracao-um-sobre-log.md` (sha256 `2bf83ebea6f30ed8ef62d75e14f900b54e8a86fbbbc0d9a2275e599b997ec949`)
- `fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-001-precedencia-mask8-informacao-gaps.md` -> `fontes/fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-001-precedencia-mask8-informacao-gaps.md` (sha256 `1cc8ccd74dad4b7f04688f97e89f49ba99d60b22cc3f449dd5db320c0c2aaf9d`)
- `fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-002-hazard-informacional-proximo-primo.md` -> `fontes/fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-002-hazard-informacional-proximo-primo.md` (sha256 `1f8be012c01665ff39123ccd6deade9bbc5de63973eef896106b86953e636d96`)
- `fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-003-e6-varredura-y-pipeline-original.md` -> `fontes/fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-003-e6-varredura-y-pipeline-original.md` (sha256 `83af005473e1b9eb957f38abb8d30f11ca6aa51f0fb633b9325d98a094c0cb37`)
- `fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-004-e7-primos-versus-p2.md` -> `fontes/fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-004-e7-primos-versus-p2.md` (sha256 `96684e40e4365c87a05c36566d10e57d3181aa75ed0623d735ed016e780bc14c`)
- `fontes-legadas/labs/langlands_geometric_bridge/gaitsgory_conexao.md` -> `fontes/fontes-legadas/labs/langlands_geometric_bridge/gaitsgory_conexao.md` (sha256 `9666b3abe5133842825fb786ca9111b566434be6b9a460fba68ceef5f063c6fa`)
- `fontes-legadas/labs/langlands_geometric_bridge/impacto_gaitsgory_completo.md` -> `fontes/fontes-legadas/labs/langlands_geometric_bridge/impacto_gaitsgory_completo.md` (sha256 `4d79d2dc33088cdde3dd0c38b211d6df9e44c7a506cd614d309fbad251d4aae5`)
- `fontes-legadas/labs/langlands_geometric_bridge/teorias/langlands_rosetta_stone.md` -> `fontes/fontes-legadas/labs/langlands_geometric_bridge/teorias/langlands_rosetta_stone.md` (sha256 `c4053faa0bb8f025437b880a14be404422b876ef9a46ce0ab378321c6fda9c9a`)
- `fontes-legadas/labs/mertens_oscilacao_segunda_ordem/pesquisa/lab/notas/N-001-residuo-segunda-ordem.md` -> `fontes/fontes-legadas/labs/mertens_oscilacao_segunda_ordem/pesquisa/lab/notas/N-001-residuo-segunda-ordem.md` (sha256 `7ef129ee494cd966d09c98520b1286c1c564c8d83afb89f0db870d67bf0659d7`)
- `fontes-legadas/labs/mertens_oscilacao_segunda_ordem/pesquisa/lab/notas/N-002-oscilacao-e-erro-de-contagem.md` -> `fontes/fontes-legadas/labs/mertens_oscilacao_segunda_ordem/pesquisa/lab/notas/N-002-oscilacao-e-erro-de-contagem.md` (sha256 `4eb3a5e2949ed6c299032db5688bc60b712741f631a09a3a3a9791509c6bb912`)
- `fontes-legadas/labs/mertens_oscilacao_segunda_ordem/pesquisa/propostas/P-001-expoente-residuo-absoluto.md` -> `fontes/fontes-legadas/labs/mertens_oscilacao_segunda_ordem/pesquisa/propostas/P-001-expoente-residuo-absoluto.md` (sha256 `1eface13430b25edb9697b920ce99441b3eb91a266d51f0f88f3a5c7dc74a2b8`)
- `fontes-legadas/labs/mertens_oscilacao_segunda_ordem/pesquisa/propostas/P-002-expoente-residuo-absoluto-revisada.md` -> `fontes/fontes-legadas/labs/mertens_oscilacao_segunda_ordem/pesquisa/propostas/P-002-expoente-residuo-absoluto-revisada.md` (sha256 `4c5856b93018b2e2d19664ca69dab5c9d4ce00c60e2a465670ab854fe5d01bb3`)
- `fontes-legadas/labs/mertens_oscilacao_segunda_ordem/pesquisa/propostas/P-003-erro-de-contagem-carrega-a-oscilacao.md` -> `fontes/fontes-legadas/labs/mertens_oscilacao_segunda_ordem/pesquisa/propostas/P-003-erro-de-contagem-carrega-a-oscilacao.md` (sha256 `9b123c3c1537fdd76eb8a3597cdb8abbb2f4c3590f735b0a45c80e6e144ea81b`)
- `fontes-legadas/labs/mertens_oscilacao_segunda_ordem/pesquisa/propostas/P-004-erro-de-contagem-aninhado.md` -> `fontes/fontes-legadas/labs/mertens_oscilacao_segunda_ordem/pesquisa/propostas/P-004-erro-de-contagem-aninhado.md` (sha256 `196f8c94b070f4748ba209ec9640070b2c040d5da47b552ea010635c14b90500`)
- `fontes-legadas/labs/mertens_oscilacao_segunda_ordem/pesquisa/vereditos/veredito-P-004-2026-07-26T01-12-03-054Z.md` -> `fontes/fontes-legadas/labs/mertens_oscilacao_segunda_ordem/pesquisa/vereditos/veredito-P-004-2026-07-26T01-12-03-054Z.md` (sha256 `1db2b43f0688eab7bb3213a9549bca3cd6e042d3146704f24064cd160678f562`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/DOSSIE_C6.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/DOSSIE_C6.md` (sha256 `6700f1b4bd9442429000d9d1b4a3760d090ee5f3ba18324379cb64267d00312f`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/exploratorio_c6/c6_paley_modular_report.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/exploratorio_c6/c6_paley_modular_report.md` (sha256 `3f870b9a3f5ef7e3d57ab2819164394a15d805def6ad1300c66b96ae31d2846c`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/avancos.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/avancos.md` (sha256 `b1490f0d9a799befac0508c2db3c8a954d76055805fd63dfe1d3f6963479902c`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/diario.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/diario.md` (sha256 `1943dc943f00daa042742532d582c6126a7dbd2bf8b4e3b258d7fd582b0a1525`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/direcoes.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/direcoes.md` (sha256 `82aa5e981a75517071b5947cc5df06036b2ee041d8eec18672ec2facb3e3dce1`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/estado-historico.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/estado-historico.md` (sha256 `ba7d60c60df5bcf7c4195b8ca39d8003d0e84e35ca9a815e2c337de3d9564da7`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/estado.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/estado.md` (sha256 `640903a2b55f3e82f26833d36961e88c60563b832bcca1890ddebc773ab93227`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/lab/briefings/B-001-normalizacao-v2-precedente-c075.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/lab/briefings/B-001-normalizacao-v2-precedente-c075.md` (sha256 `5818e6fc6f1a874b0fbce82548164cb6c9a1762b28e61262335ae19a9ce26a38`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/lab/briefings/TEMPLATE-briefing.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/lab/briefings/TEMPLATE-briefing.md` (sha256 `8b138556c11083f2105cb6610b21f2d1f0f92d6f0a01bfc85f057dc807358810`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/lab/notas/N-001-validacao-numerica-c075-cadeia-s512-c3-k5.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/lab/notas/N-001-validacao-numerica-c075-cadeia-s512-c3-k5.md` (sha256 `014d558fa9edcbef63e5276a20bf6dd0f84555fe163623085e95c1f383d11b39`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/lab/notas/TEMPLATE-nota.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/lab/notas/TEMPLATE-nota.md` (sha256 `b4f0e79d7d4ce9432c37552d493156b344e58d7e2ac3ce3e097d34d3ed091594`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/propostas/fila.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/propostas/fila.md` (sha256 `c863aa7a68a2854ccf18eeffa6e5f7030fb7b985340c6ae5035d8ea2b05e97ac`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/propostas/TEMPLATE-proposta.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/propostas/TEMPLATE-proposta.md` (sha256 `ec1490ff3cce8443e47e5de225581edf7a0f830990cafba24be4dcd2630ca99a`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/PLANEJAMENTO_EXTRACAO_MAXIMA.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/PLANEJAMENTO_EXTRACAO_MAXIMA.md` (sha256 `1993ad3c6a7c8a74aa8b98ca712a756bd7156bb7fe1d9c7c97fe23a2935e9830`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/red_team/anomalia_mod7_red_team.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/red_team/anomalia_mod7_red_team.md` (sha256 `ab8f0bafdd93f98f951e1dce45e5daafc83be2e140724715eb372e651c463fba`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/red_team/cancelamentos_residuais_t5_linear_red_team.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/red_team/cancelamentos_residuais_t5_linear_red_team.md` (sha256 `3a5843e1e734aef6ff58455f288b5c8e0e87bb263324b8e3d6ab4af43133e3bd`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/red_team/decomposicao_nucleos_x_par_grande_red_team.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/red_team/decomposicao_nucleos_x_par_grande_red_team.md` (sha256 `b6f8d5f93c200a6335fa43356851044aaa754d440fc1adccd657db8ce9112acc`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/red_team/gamma_srg_red_team.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/red_team/gamma_srg_red_team.md` (sha256 `42faf0923e114d85a739fea254d919fe40390b2b64b33449aed382e4251b8f3e`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/red_team/identidades_residuais_srg_red_team.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/red_team/identidades_residuais_srg_red_team.md` (sha256 `a0d472cf18562ec8362f7db076bd30e9d994eb69ccdd8e99c206464c9d6f4aab`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/red_team/metrica_mod7_t5_residual.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/red_team/metrica_mod7_t5_residual.md` (sha256 `3a83acb23b40d40c715805d1098abd3f46338cc01714830ac0764f89c3da6292`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/red_team/metrica_nao_t5_anomalia_mod7_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/red_team/metrica_nao_t5_anomalia_mod7_v1.md` (sha256 `546593bf826f56afe7bb90c302f2ab7c10414085143f8ad970d7c0dfe0fa7b1f`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/red_team/normalizacao_c5_red_team.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/red_team/normalizacao_c5_red_team.md` (sha256 `1c4dc4f84bf36056962f3b7e528612f59cc74ce0e0f57c3f2b49725eec13c896`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/red_team/normalizacao_s512_c3_gamma_red_team.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/red_team/normalizacao_s512_c3_gamma_red_team.md` (sha256 `4bf87b67ccad5234171cd2334ef56ddc9ea149286e0edad33c62a8478b0f5a3f`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/red_team/orbitas_anharmonicas_uv_par_grande_red_team.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/red_team/orbitas_anharmonicas_uv_par_grande_red_team.md` (sha256 `7c093b41d01cffe9739fd919036eacbf722214bff39c4cb863b711999657a6c3`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/red_team/orbitas_s3_uv_par_grande_red_team.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/red_team/orbitas_s3_uv_par_grande_red_team.md` (sha256 `409236b0b18c47773e01b2c9536049327dc790a5a1692c86a119637ef265a5dc`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/red_team/prova_local_r5_r4_red_team.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/red_team/prova_local_r5_r4_red_team.md` (sha256 `320aabb8bf634c15799954b5753aeae860bbbb02a7a87bc4912e750f96bd1a83`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/red_team/prova_r5_r4_legendre_red_team.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/red_team/prova_r5_r4_legendre_red_team.md` (sha256 `1cab8239b12b072ecf5f7b390895619ec3eb831dc887dcb36e0bdfa7091a2f7a`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/red_team/prova_somas_duplas_kernel_x_red_team.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/red_team/prova_somas_duplas_kernel_x_red_team.md` (sha256 `ee7513cb85ab683bad719dba9006d0b3ea0f2da3e07b4a88b9154324a581a663`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/red_team/red_team_cadeia_sumV_Qp_J.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/red_team/red_team_cadeia_sumV_Qp_J.md` (sha256 `c7f26d78b7a10db6e7dcaf1d5feafdcf372f7126d6a1daa44cdb52e869f3bf4f`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_ACESSO_DICKSON_1935_T_D.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_ACESSO_DICKSON_1935_T_D.md` (sha256 `659696d4c6f6d6561c56e533252a04e5067a35e6038e5c22b779e5b9d52960a0`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_CAMERON_GOETHALS_SEIDEL_1978_SUBCONSTITUINTES.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_CAMERON_GOETHALS_SEIDEL_1978_SUBCONSTITUINTES.md` (sha256 `c13d9c628022b03889fb2f34cad8cf30783c9177759a50f164b9f49ef8446039`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_EVANS_PULHAM_SHEEHAN_1981.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_EVANS_PULHAM_SHEEHAN_1981.md` (sha256 `e0ff70190484d6fe1dad00eb6be09882d4b90d182b98376eda2311f0eb9a583e`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_PRECEDENCIA_FINAL_K5_C3_T5_PLANO.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_PRECEDENCIA_FINAL_K5_C3_T5_PLANO.md` (sha256 `f5c7d89dcc904961d35d83a57a33e424b4bd0759d30e3f90778ae71843829c38`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_SELBERG_DIXON_LEMA_J.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_SELBERG_DIXON_LEMA_J.md` (sha256 `2e4adf20763a3f37bdac9c2867dd5cecebd00122af7f29f1d2758048b51d1b93`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_CAMADA_ESTRUTURAL_REGULARIDADE_SRG_2026-07-23.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_CAMADA_ESTRUTURAL_REGULARIDADE_SRG_2026-07-23.md` (sha256 `6051bb5565fc40097fb650ecea0a816ada1ed0d7a30e0a72e3c9f7107231ad6f`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_CITACOES_EPS_CICLOTOMICAS_2026-07-23.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_CITACOES_EPS_CICLOTOMICAS_2026-07-23.md` (sha256 `b96e7c42b87914e4b9a9ddb068760855692cf3ad3d642b057186033fce9fcb9e`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_DICKSON_1935_CICLOTOMIA_ORDEM5.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_DICKSON_1935_CICLOTOMIA_ORDEM5.md` (sha256 `8f94298c54c84281887fa80d50cf452f93d9751564e4a5a6c53f2269663390b1`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_EXTERNA_PRECEDENCIA_K5_C3_2026-07-23.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_EXTERNA_PRECEDENCIA_K5_C3_2026-07-23.md` (sha256 `79cdb9f1431a1341fa0f21c8fa46c4c6faa15244b2737ec9bf2453af5143260f`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_FORMULA_K4_G2Q_2026-07-27.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_FORMULA_K4_G2Q_2026-07-27.md` (sha256 `269858799020f15bf059a0b74c8cddfc0ad12d4154b7de698a741b1fabb16999`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_INTERSECOES_ORDEM4_PALEY_2026-07-23.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_INTERSECOES_ORDEM4_PALEY_2026-07-23.md` (sha256 `c6731eb3fc57dfe83a3b650bf7361773a79a163dd78e0ef712bc18a92367973b`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_K4_G2Q_FOUR_CLIQUES_2026-07-27.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_K4_G2Q_FOUR_CLIQUES_2026-07-27.md` (sha256 `5417ccf52e7a9b3ebcddce194595d63102037a9a9bdba5d68da3017d96ac8c60`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_PAIRWISE_SQUARE_DIFFERENCES_2026-07-23.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_PAIRWISE_SQUARE_DIFFERENCES_2026-07-23.md` (sha256 `a874b05e3205b73e5a1fb93b47875a065bdd51014668b95e90566bf8bc15c3d7`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_TERMOS_SEM_NOTACAO_K4_G2Q_2026-07-28.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/referencias/BUSCA_TERMOS_SEM_NOTACAO_K4_G2Q_2026-07-28.md` (sha256 `6533f9daf2e3cbc09b56deff3a59fd6b91c8eb934170819c346ef97f147595b0`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/CONSOLIDACAO_PRECEDENCIA_K5_C3_T5_2026-07-28.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/referencias/CONSOLIDACAO_PRECEDENCIA_K5_C3_T5_2026-07-28.md` (sha256 `c6213072fbf9c4488a6e06626526d986d42d5f7f3130fc095a2f6349f66d9efe`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_BUCHAEV_TSFASMAN_2026_QR_LENGTH_4_5.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_BUCHAEV_TSFASMAN_2026_QR_LENGTH_4_5.md` (sha256 `a952b723884c39877dbed725fa6892c0db084a1e2521f544a36e3937f4546efa`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_ESTADO_DA_ARTE.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_ESTADO_DA_ARTE.md` (sha256 `1aa7a48bd00570ef53821b2bf0d6c858bc8134f67379c9db9cac6f65b85447f7`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_EVANS_PULHAM_SHEEHAN_1981_K4.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_EVANS_PULHAM_SHEEHAN_1981_K4.md` (sha256 `70f62a3072a375722b9eb4c04ba34de05c56aa3f44fe679bdad5fc1b4a309574`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_KOVACIKOVA_2018_INDUCED_SUBGRAPHS_SRG.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_KOVACIKOVA_2018_INDUCED_SUBGRAPHS_SRG.md` (sha256 `a06e771050a77d03375b1145164fd2f4cab662dd7376b9225ef8c7e507dba5b6`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/PRECEDENCIA_C5_T5.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/referencias/PRECEDENCIA_C5_T5.md` (sha256 `7fd0c32e925d32eb1429dc251b1bd5ffe4485d0699c6134f456c314ec7a320f8`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_CARLITZ_1956_EQUACAO_DIAGONAL.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_CARLITZ_1956_EQUACAO_DIAGONAL.md` (sha256 `9466288421b3b41e8a861b71e739c615dd9fa2bfb438926f97dd60de4fefdc0b`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_DICKSON_1935_COMPOSITE_E20.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_DICKSON_1935_COMPOSITE_E20.md` (sha256 `1b5958dae1f9e8535c3dc0120abbaa71fd40ec6ecf22565b2f9351bd3fd99b4e`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1985_ORDEM5.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1985_ORDEM5.md` (sha256 `65d485026617fa42f89005fea789be4cedbfdfa34c44f2116704d322c99d1891`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md` (sha256 `99c4869b3d091c871cd31c495b07fb89ce08e5dbe504714d3c7d28ca75a9fd94`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_PARNAMI_AGRAWAL_RAJWADE_1982_AIJ_JACOBI.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_PARNAMI_AGRAWAL_RAJWADE_1982_AIJ_JACOBI.md` (sha256 `5ad937c72050d256e0aa45b04eea597586447304c6c879d9285772bf6b115300`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/VARREDURA_CITACOES_ABLMP_K4_G2Q_2026-07-28.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/referencias/VARREDURA_CITACOES_ABLMP_K4_G2Q_2026-07-28.md` (sha256 `9ddcbfc4180f5d9f4e7c00aa8d29a65db344b9fb05ffab7d83228db9a075815b`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/SCHEDULER_PESQUISA.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/SCHEDULER_PESQUISA.md` (sha256 `b94408e74da03d6a4e520d10f928e0f77939dc4c2ac8b239af6feab6fef93b51`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/STATUS_GLOBAL_POS_512.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/STATUS_GLOBAL_POS_512.md` (sha256 `0c3cd1b840178d61b61a492f93aa1b47f82aaf1523baf84b03b2f26870b5d029`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_agregados_corrigidos_triviais_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_agregados_corrigidos_triviais_v1.md` (sha256 `808aa1f09c6af83fb0216cfc1d644d25dfb227b52869f9d1531c0084098fe070`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_beta_fronteira_degenerada_3f2_U_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_beta_fronteira_degenerada_3f2_U_v1.md` (sha256 `6036d2a06541f30f1482ffff71a8cf0d8f7f04c918f86828dcd7353d478a302b`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_beta_rota_dixon_greene_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_beta_rota_dixon_greene_v1.md` (sha256 `38a9c64f4f85680eba039577843fbe3bd989007fa3f352676cba8a7d66bbb52c`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_cancelamento_grau7_grau8_multi_primos_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_cancelamento_grau7_grau8_multi_primos_v1.md` (sha256 `c9a23bec0d426f66fa67c8b0cb17ddd2e586cfdc85e2659618500e52d7e5f06b`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_cancelamento_grau8_cauda_p41_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_cancelamento_grau8_cauda_p41_v1.md` (sha256 `ca3fdd9e01c88d9ecf784e02b60caa28bc2cd854bd7e6d2e8e4d8abb7e76a5d5`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_congruencia_contagens_padroes_e7_e8_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_congruencia_contagens_padroes_e7_e8_v1.md` (sha256 `42014d1872edf6b9fed0bd2c91afa50afcd26b5fb2990a8c8c9a32698d49f611`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_constancia_orbital_p41_sem_baseline_grau7_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_constancia_orbital_p41_sem_baseline_grau7_v1.md` (sha256 `645770217067d14a715536a03eb5a32a9645f8443df2871308b816cbe4d4e5cd`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_falha_p41_sem_baseline_grau7_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_falha_p41_sem_baseline_grau7_v1.md` (sha256 `c2415927c81c1e8cb54a362a4d7bb575077b8b9ba4cc4b6516fe9e15633435f9`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_promocao_s512_c3_k5_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_promocao_s512_c3_k5_v1.md` (sha256 `4dbdcf90c8defd20937e7d70955dba55dbe3cdead1d1ca2347efe841e18b341a`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_split_irred_selberg_j_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_split_irred_selberg_j_v1.md` (sha256 `3d1aeb5de18d0f80fd017d79b142ca8313b3661faa3ca4bf2abbd73fed9b8059`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_vetor_dominante_sem_baseline_grau7_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_vetor_dominante_sem_baseline_grau7_v1.md` (sha256 `7221904ff3eaf545400e43317d5be310c564a94ab1dfb524c33b6789d76758ca`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_vetores_recorrentes_sem_baseline_grau7_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/auditoria_vetores_recorrentes_sem_baseline_grau7_v1.md` (sha256 `368da3176830abb79b60dda42b08a71bbdb04dbe25fa07837ec9634d9314cade`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_classes_suporte_t5_linear_v1_beta.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_classes_suporte_t5_linear_v1_beta.md` (sha256 `e073d46b88d78ce50556f29394a33ebd79eb5e5b6dfa2a8680e19c3c0bf0c277`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_cubica_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_cubica_c4_gamma_v1.md` (sha256 `bc53914597575cd64d2d47deab2f3b0b80bddc9639c9f5fd594b9d50c427edc7`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_excecoes_agregados_e7_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_excecoes_agregados_e7_v1.md` (sha256 `24b5fa76f92ac41dc285d6b60a115029c094e23b0eee223813068b9012d2dd0e`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_quadratica_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_quadratica_c4_gamma_v1.md` (sha256 `78370d056f4380ca573d581ca9550e00047f46fcb3bb7de038a2c5f6ed3c2a0a`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_quartica_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_quartica_c4_gamma_v1.md` (sha256 `4bba288f484ae443714708051d3fa72c473a08d3fedec0572428978e3a93af64`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_quintica_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_quintica_c4_gamma_v1.md` (sha256 `a5216999b1d7a2abee437aa805edd035701d0515c9f81d48a5398fa4d56a9719`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_setima_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_setima_c4_gamma_v1.md` (sha256 `3d6c27255fc27c801880f5a95e1171e7fc39f4e56efe049d9f5927ec4bce9d19`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_sextica_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/classificacao_sextica_c4_gamma_v1.md` (sha256 `e3ff569c540ed5905b539a2293d1c074fab8193618f75095344031371ac4e435`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_nucleos_residuais_grau34_v1_beta.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_nucleos_residuais_grau34_v1_beta.md` (sha256 `6a7aa964aa710cc144503a2e21d6aeb65394defe97082d068d1dc5f3f80c2a8a`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_quinticas_tamanho48_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_quinticas_tamanho48_c4_gamma_v1.md` (sha256 `0faad9502956c8d3c6130ce350aa790042e95760ffffa37a4cb3baf752e066d4`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho12_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho12_c4_gamma_v1.md` (sha256 `da36c2cea3b66bc5043c197e1ab950b2ee4325c77d0ecc22f04ed97a2ba3bb81`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho24_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho24_c4_gamma_v1.md` (sha256 `73e47534071e5fe08690161e82aed6f8983dacdf63bedbad52c0f43ae1bc075d`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho48_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho48_c4_gamma_v1.md` (sha256 `a7bb42b31f8cdc2b8bce75d0d73b93d9128e6e47ae9d890a0630f031b81987e2`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho8_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho8_c4_gamma_v1.md` (sha256 `705ca4186e5705a06f28bca758800ef5b5a7e7b846f7b15a28615a21ca0fae28`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_pequenas_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_pequenas_c4_gamma_v1.md` (sha256 `2e4ed76e1b5fc239d28a0a63604f508d0f80197479d293355006295eb4974bad`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_tamanho12_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_tamanho12_c4_gamma_v1.md` (sha256 `c13dd52d6116d1f570f458e1794e38b36fed46a3b74c7a872e72def450a4b8e1`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_tamanho24_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_tamanho24_c4_gamma_v1.md` (sha256 `64596c1bf64805d11e0fb0c5f47aa8c013ae245178e9b863561e39ff75e2b5c0`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_traco_cubico_representante_legendre_v1_beta.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/diagnostico_traco_cubico_representante_legendre_v1_beta.md` (sha256 `fc1b1af5fad89dd2a3587b9ed7a14168709c034bfb4e3a18c23c2f343c0404b5`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho12_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho12_c4_gamma_v1.md` (sha256 `3b38608ab00cb4b672ddc65350b3536307f4394e1d7eff9c343a5836dae73c6f`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho24_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho24_c4_gamma_v1.md` (sha256 `f07e3cb6d02f3ce56f588a8fcfa8ae2bd8f8f788f4a055a8d9361ad0d0b01165`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho48_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho48_c4_gamma_v1.md` (sha256 `40dacfba21c0203082796dce9df32833563cf85b15d08b4bc39a1c926e8d17ec`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quadraticas_ancoradas_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quadraticas_ancoradas_c4_gamma_v1.md` (sha256 `af86c7b4ec4c244fc00fe576092450d01f448d98363f0552ca852a7b49f938ba`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quadraticas_internas_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quadraticas_internas_c4_gamma_v1.md` (sha256 `05794a267aafa44dac7835134fa14b2124727493ce0f9028e2c0e36d47b9908a`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho12_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho12_c4_gamma_v1.md` (sha256 `2805acccef847155c026380d70c80c2c328aa73b1b41cf10ecefbe50913e2623`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho24_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho24_c4_gamma_v1.md` (sha256 `5789eb6a1b950e29ddbceae205f16d21bbe86d992877031ba1d4cdad4ad36f40`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho48_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho48_c4_gamma_v1.md` (sha256 `18c59c1e35471969b16acfc84e310033c618e2ad6ef1bd2e86356b04d13ad220`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quinticas_tamanho12_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quinticas_tamanho12_c4_gamma_v1.md` (sha256 `e57ea1e956e15adccc40e8142f64393e3a171b6f1b15e54e14bf12b54c64b191`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quinticas_tamanho24_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/formulas_quinticas_tamanho24_c4_gamma_v1.md` (sha256 `68ee450efebadf30b0a1e9498433dd0e9db5af674a2e7be6283285ad65648898`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_final_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_final_v1.md` (sha256 `f954dc8eb3edd37e180755464114bf8092cd07f21ee4588b0a68b05fd954ece6`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v1_beta.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v1_beta.md` (sha256 `37ad801c8ac56b0198c2921a6d899bb7d9003acea028321d8a11108544624b09`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v10_beta.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v10_beta.md` (sha256 `fc1dc820b022f02eb800f4165a6efaa6ceec36d941dcba2b92c6eb1648e801f2`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v11_beta.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v11_beta.md` (sha256 `3c841ecc6d2be8dc0791f6be20d8fd99c710a687c8882f405f4c17bfb023e4bc`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v12_beta.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v12_beta.md` (sha256 `856f6e7908c4ca8daefc117ef0d16a74c8c67a9c6b5aa39494852654f089feed`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v2_beta.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v2_beta.md` (sha256 `80ed43f5b53a296c222f9d15a05b55ae0a6de9fb6f308b2232d74922d2523225`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v3_beta.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v3_beta.md` (sha256 `b88e1f07bf259872212221257cd5a18085c551841ffbe4097cde68bc4154e387`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v4_beta.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v4_beta.md` (sha256 `a72a357be1276fd730de7b845c8811eee1ce7054d8c21f3aff83d8e838ef6db6`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v5_beta.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v5_beta.md` (sha256 `0c056914ba8394f9ec418bc6620583f6341cf4e69547f263003df53d9dd7fa00`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v6_beta.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v6_beta.md` (sha256 `055a8c7dedd490644649b82f31412c502857c692859447d72773cc8a44b997ec`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v7_beta.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v7_beta.md` (sha256 `badb91113823da1631f9b29740b4131c7f8d869e14833bfd5dee0f802689cc2a`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v8_beta.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v8_beta.md` (sha256 `aea31251c47f0fca11021fb0ac4f666ce92d2781e44ecfff7b2d1c00a19f1ddc`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v9_beta.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v9_beta.md` (sha256 `fa21b1955aced36b9abadc3319f8c5f8272c6e76d4b99ea64c22956729058431`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_estratos_nao_globais_s1_309_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_estratos_nao_globais_s1_309_v1.md` (sha256 `8a6e6d33f0b254189a1590934ca9493f0ad6be7ab6fdc2039fce2925decd9c30`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_rrrrr_vs_k5_v1_beta.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/mapa_rrrrr_vs_k5_v1_beta.md` (sha256 `e055722ab124dba2ef2928ebac1f28db9b76853a642dc5e2f21934effe0bb503`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_composicao_j_2u_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_composicao_j_2u_v1.md` (sha256 `97d33199d6d6a8e341a3f4ee1fb29acdd1b1b6101fc4f00e36b2f7362750e21e`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_fibras_discriminante_AB_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_fibras_discriminante_AB_v1.md` (sha256 `f03ac55118f182679b36bfcf9a0d5c7683bd23039e9e528e0a3ec922bad9d843`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_monomios_t5_g1_g2_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_monomios_t5_g1_g2_v1.md` (sha256 `1c6b36cfa91d2db9826c414c8c4c1c39db6fe454c889fbb060715482cb436af7`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_monomios_t5_g3_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_monomios_t5_g3_v1.md` (sha256 `7b8a5aaa6a2dd4bed36d964a659b2af64dc5140e8a67685808e5a14b5aaeed36`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_11_v1_beta.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_11_v1_beta.md` (sha256 `e6258b3447fb8a391af72691509908e7aebdadc9bd47a044df4c18c6da729387`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_12_v1_beta.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_12_v1_beta.md` (sha256 `f005234a65da01d1cb4695464e48a33137313f9195c30a24762746507854b548`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_22_v1_beta.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_22_v1_beta.md` (sha256 `b4ea1854bfad75ecd4c44d159b146aed986c7f7ddaecd51b675c9e489f70d1e8`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_30_v1_beta.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_30_v1_beta.md` (sha256 `9a2977d4f37b0729580ec957bdf0de12841d6ab56c57a47bd7ec8ebfc04b3441`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_32_v1_beta.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_32_v1_beta.md` (sha256 `d396c5157d8f8fd06e90f715eef3fdd73f87b2999ef6c58febd49d40c122f1f2`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_51_v1_beta.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_51_v1_beta.md` (sha256 `0da2cb391b477b611dee5851a5ef3b1641d4f0249c8d634e0c4fb81347d3b342`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_bordas_puras_20_40_v1_beta.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_bordas_puras_20_40_v1_beta.md` (sha256 `360857e51a9d26edbf4db1fec78d4c72c37448a01f8387ccb9ecb99df5841d6b`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_extremos_10_50_v1_beta.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_extremos_10_50_v1_beta.md` (sha256 `0a1372a2a6ba616048f51012595ac4555337327d217bf943a3d312f04fd5ba65`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_l0_assinatura_41_v1_beta.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_l0_assinatura_41_v1_beta.md` (sha256 `86bef74cbbdfb228c736a9e8b3edef2f18829256b2661f6d352b247b3af63dac`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_l0_assinaturas_21_31_v1_beta.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_l0_assinaturas_21_31_v1_beta.md` (sha256 `9b3ee804b6d778e83088aae429bcd8232c8cc0ee7f66ebc1394d7f44696dc263`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_orbitas_risco_complemento_v1_beta.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_orbitas_risco_complemento_v1_beta.md` (sha256 `9f5ade38d95c5483fd12b6682609075de2827fef9fbd59ea74a59e5c77812a69`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_orbitas_triangulo_bordas_v1_beta.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_orbitas_triangulo_bordas_v1_beta.md` (sha256 `0775e97b8c7be4395bb99ca7755e757609f1815f8d7a49c99d0f728a95785da8`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_saldo_v12_11_masks_v1_beta.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/refino_saldo_v12_11_masks_v1_beta.md` (sha256 `1e11f2bf5870e7cd4e30ba19a61af6e6b804a04ff586871a5df543773a39cdb7`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_cubico_fechado_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_cubico_fechado_c4_gamma_v1.md` (sha256 `46a2a6d98f258251ca6e4caabea15b38958f5f72361c931ba1ebe24f36014d50`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quartico_48_24_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quartico_48_24_c4_gamma_v1.md` (sha256 `1a6f4c6c6e9439b8d054d634499bf6d900d03570cd54a849ca2fac099dd363ca`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_48_24_12_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_48_24_12_c4_gamma_v1.md` (sha256 `462c5508ecbe812ba7bb429dd47c8b4ab1874765cbae78a45f01f7d131bad662`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_48_24_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_48_24_c4_gamma_v1.md` (sha256 `74a1eaf1152e924a0a47501f95bb217f2425c460281b3053762c05695865b222`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_tamanho48_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_quintico_tamanho48_c4_gamma_v1.md` (sha256 `c189e55858fa4e9c03e10ae87de5d0ea21eb0e68fd1353f6c567193a86f25585`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_48_24_12_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_48_24_12_c4_gamma_v1.md` (sha256 `4d63bd4bb2dc710416f9a0fed6b5c301f8696b2455e6f397d8a9486d0fd5dc0a`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_48_24_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_48_24_c4_gamma_v1.md` (sha256 `8217f47a05715a8c28240032bd6fe2cc2057596491690c69cd77b29746757d3d`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_tamanho24_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_tamanho24_c4_gamma_v1.md` (sha256 `6fe9386b23fcade6a77a6d1fdfa880ce8568ddeb56737597279cd3e076ea5351`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_tamanho48_c4_gamma_v1.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_tamanho48_c4_gamma_v1.md` (sha256 `1c397430cfeadbfa7822d236413f1eb4abe9b01fb31f24a19cb7bd97562d47ed`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/validacoes/auditoria_tautologia_c6_resultado.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/validacoes/auditoria_tautologia_c6_resultado.md` (sha256 `42c878b67768c5398538f2b9d40ed7c05f6fb3585a16fb36bc8153c9f2c4c2dd`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/w3_langlands/hipoteses/H-001_genus2_a2_governs_W3.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/w3_langlands/hipoteses/H-001_genus2_a2_governs_W3.md` (sha256 `9d1ec7f9fdf85b9140fe4fa0b284360eb08548d49a267a6ee24d75e804316719`)
- `fontes-legadas/labs/sato_tate_vertical_cliques/w3_langlands/hipoteses/H-002_genus2_a1_sum_governs_W3.md` -> `fontes/fontes-legadas/labs/sato_tate_vertical_cliques/w3_langlands/hipoteses/H-002_genus2_a1_sum_governs_W3.md` (sha256 `c873bba05c5168edfdc4d105cf96d56fb748d4d021ff0849c1d853625aa56681`)
- `legacy/brain/.research/RETRACTIONS.md` -> `fontes/fontes-legadas/brain/.research/RETRACTIONS.md` (sha256 `662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d`)
- `legacy/brain/pesquisas/primos_curva_eliptica/R3_ZEROS_LE_12528a1.md` -> `fontes/fontes-legadas/brain/pesquisas/primos_curva_eliptica/R3_ZEROS_LE_12528a1.md` (sha256 `fe29a7802258657a77ac93662557b84a3096d041e646c4bb4e9fa0b917e62d35`)
- `legacy/brain/REGISTRY.md` -> `fontes/fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)
- `obsidian/brain/ROADMAP.md` -> `fontes/fontes-legadas/brain/ROADMAP.md` (sha256 `bd7f1a0a6b8a38e0fd5e0fa797930a054febcb3cfee695a7c3edd0987cb8aa52`)
- `obsidian/brain/shared/teorias/organizacao_teorias_v2.md` -> `fontes/fontes-legadas/brain/shared/teorias/organizacao_teorias_v2.md` (sha256 `ecbe84677406e64b4d5d59c2648aa484eab16b24a422b108f4050cd2f9c34c34`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
