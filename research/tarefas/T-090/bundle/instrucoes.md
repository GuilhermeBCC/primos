---
id: bundle:9c16de86-d04c-4f66-99fd-758a51fa51c8:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:9c16de86-d04c-4f66-99fd-758a51fa51c8
---

# Instrucoes

Proposta pelo executor de T-087, confirmada por agente-1. Motivo declarado: `T-087` mediu que o detrend, o `mu`, o `S2` e as 7 janelas sao identicos nos dois CRITERIO DE MORTE: morre se, com **as duas** trocas aplicadas, o `theta` LINEAR de `m2_ec_logdetrend` NAO promover claim e nao escrever em obsidian/.

### O objetivo completo — e por que ele nao esta inteiro em `tarefa.md`

`tarefa.md` traz o objetivo cortado no meio (*"rodar `m2_ec_logdetrend.cpp` a 10⁹ com a
configuracao de amostragem e de grade de"*) e a instrucao cortada duas vezes. Isso e efeito de
`planejar.js` ao criar tarefa a partir de proposta, e nao ha objetivo escondido: o texto
integral esta na proposta 4 de `research/tarefas/T-087/outbox/propostas.md`, confirmada por
`agente-1` em 2026-08-21. Verbatim, e **este** e o objetivo desta tarefa:

> rodar `m2_ec_logdetrend.cpp` a 10⁹ com a configuracao de amostragem e de grade de
> `m2_ec_fast.cpp` (1000 alvos em vez de 1200; `-0.2 + 0.8*t/2999` em vez de
> `-0.3 + 1.0*ti/3999`), variando **uma de cada vez**, e medir quanto da separacao de `4e-4`
> cada uma explica

E o criterio de morte, tambem verbatim da mesma proposta:

> morre se, com **as duas** trocas aplicadas, o `theta` LINEAR de `m2_ec_logdetrend` nao
> convergir para `0.8938 ± 1e-4` — porque entao existe uma terceira diferenca entre os dois
> programas que ninguem localizou, e a decomposicao proposta esta errada na raiz

**Este criterio nao sofre a ambiguidade de `OP-319`** (congelada aqui): ele e escrito na forma
`|a-b| < eps`, com `eps = 1e-4` explicito, e nao "identico ate a N-esima casa". Nao ha leitura
por truncamento nem por arredondamento a escolher. Se ainda assim voce precisar interpreta-lo,
isso e achado e vai para `propostas.md`.

### A linha de base, e de onde ela vem

Nada aqui e remedido: `T-087` (entrega congelada em
`research/tarefas/T-087/outbox/resultado.md`, parecer de merito em `RC-T-087`, tambem
congelado) executou os dois fontes a 10⁹ e mediu

| programa | theta LINEAR a 10⁹ | CV | onde |
|---|---|---|---|
| `m2_ec_fast.cpp` | `0.8938` | `0.6859` | `resultado.md` §4, linha `DETRENDED: α=0.3938 → θ_EC=0.8938` |
| `m2_ec_logdetrend.cpp` | `0.8934` | `0.6770` | `resultado.md` §4, linha `LINEAR (mu*pi)      0.8934    0.6770` |

`0.8938` e o alvo do criterio de morte. `0.8934` e o ponto de partida. A separacao e `4.0e-4`.

Os dois programas concordam em `S2 = 6433402.87` e `mu = 0.12652340` ate o ultimo digito
impresso, e o ground truth confere nos dois (`pi(10⁶) = 78498`, `pi(10⁹) = 50847534`).

**Correcao de citacao que voce herda pronta.** `RC-T-087` (Achado 1, `menor`) auditou as
citacoes `arquivo:linha` de `resultado.md` e achou quatro erradas: `:56`, `:57` e `:58` de
`resultados_m2_ec_logdetrend_2026-05-17.md` sao na verdade `:53`, `:54` e `:56`; e
`m2_ec_fast.cpp:300`, descrita como a linha do quadro `θ_EC(det)`, e `:301` — `:300` e a linha
`θ_EC(raw)`. Os valores conferem; so as linhas nao. Nao repita as quatro citacoes erradas.

### As duas trocas — os pontos exatos de edicao, medidos nos fontes congelados

`T-087` §4.3 mediu, por leitura, que o detrend, o `mu`, o `S2`, a deduplicacao de `X` e as 7
janelas sao **identicos** nos dois fontes. Leitura reconferida nesta montagem, nos arquivos que
estao no bundle:

- detrend: `m2_ec_fast.cpp:225` (`s2d = s2r - mu*pi_x`) contra `m2_ec_logdetrend.cpp:244` (`lin = s2r - mu*pi_x`);
- `mu`: `m2_ec_fast.cpp:218` contra `m2_ec_logdetrend.cpp:229`, os dois `S2/total`;
- deduplicacao por `X` igual ao anterior: `m2_ec_fast.cpp:228-234` contra `m2_ec_logdetrend.cpp:219-225`;
- janelas: `m2_ec_fast.cpp:240-242` contra `m2_ec_logdetrend.cpp:252-254`, as mesmas 7;
- captura de amostra: `m2_ec_fast.cpp:168-170` e `:199-201` contra `m2_ec_logdetrend.cpp:172-174` e `:200-202`, mesma forma;
- corte `if(vv<4)continue`: `m2_ec_fast.cpp:283` contra `m2_ec_logdetrend.cpp:273`.

Sobram **duas** diferencas, e sao as duas trocas da tarefa.

**Troca A — grade de busca em `alpha`.** Em `m2_ec_logdetrend.cpp:261-262`:

```
for(int ti=0;ti<4000;ti++){
    double alpha=-0.3+1.0*ti/3999.0;
```

o correspondente em `m2_ec_fast.cpp:273-274` e:

```
for(int t=0;t<3000;t++){
    double a=-0.2+0.8*t/2999.0;
```

Passo `2.501e-4` contra `2.668e-4`; dominio de `theta` de `[0.2, 1.2]` contra `[0.3, 1.1]`.

**Troca B — numero de alvos de amostragem.** Em `m2_ec_logdetrend.cpp:157-158`:

```
for(int i=0;i<1200;i++){
    double e=log10(500.0)+(log10((double)MAX_P)-log10(500.0))*i/1199.0;
```

o correspondente em `m2_ec_fast.cpp:149-150` e:

```
for(int i=0;i<1000;i++){
    double e=log10(500.0)+(log10((double)MAX_P)-log10(500.0))*i/999.0;
```

**Atencao, e isto e o que mais provavelmente estraga a tarefa:** a troca B sao **duas**
constantes que andam juntas, `1200` para `1000` **e** `1199.0` para `999.0`. Trocar so a
primeira nao produz "a amostragem de `m2_ec_fast`" — produz 1000 alvos espalhados sobre
`999/1199` do intervalo logaritmico, isto e, um teto de amostragem perto de `10^7.9` em vez de
`10⁹`. Isso seria uma **terceira** alteracao, que nao existe em nenhum dos dois programas, e
faria o criterio de morte disparar por um motivo que nao e o que ele mede. Com as duas
constantes trocadas os alvos ficam identicos aos de `m2_ec_fast`, porque a formula e a mesma e
`MAX_P` e o mesmo.

Efeito medido em `T-087`: `994` amostras unicas em `[503, 985581811]` (fast) contra `1188` em
`[503, 987972329]` (logdetrend) — parte dos alvos colapsa por duplicata de `X`.

**O que a troca B nao muda:** `mu = S2/total_p` soma sobre **todos** os primos, nao sobre as
amostras (`m2_ec_logdetrend.cpp:229`). Trocar a amostragem nao mexe em `mu` nem em `S2`. Se o
seu `S2` ou o seu `mu` mudarem, voce alterou outra coisa.

**Fronteira das trocas:** `find_theta`, em `m2_ec_logdetrend.cpp:258-279`, e a **mesma lambda**
para os quatro metodos (`RAW`, `LINEAR`, `LOG`, `LOGFIT`). A troca A muda os quatro. So o
`LINEAR` e objeto desta tarefa; os outros tres vao mudar, e isso e esperado, nao anomalia.

### As quatro corridas, e a que voce pode pular

| corrida | troca A (grade) | troca B (alvos) | theta LINEAR esperado |
|---|---|---|---|
| baseline | nao | nao | `0.8934`, ja medido por `T-087` |
| so grade | sim | nao | a medir |
| so amostras | nao | sim | a medir |
| ambas | sim | sim | `0.8938 ± 1e-4` — e o criterio de morte |

O baseline nao precisa ser rerodado se voce citar `T-087`; rerodar e mais forte e custa uma
corrida. As outras tres sao obrigatorias: sem `so grade` e `so amostras` separadas nao ha
decomposicao, e a tarefa vira repeticao de `T-087`.

### Custo, medido — e a pre-checagem barata que existe

`T-087` mediu `2778.3s`, cerca de 46 min, para uma corrida de `m2_ec_logdetrend` a 10⁹, num
Windows 11 com 12 nucleos, e rodou duas em paralelo em nucleos distintos sem penalidade
aparente. Tres corridas a 10⁹ sao cerca de 2,3 h de CPU e cerca de 50 min de relogio se
paralelizadas. A linha de compilacao esta no cabecalho de cada fonte (`m2_ec_fast.cpp:2`,
`m2_ec_logdetrend.cpp:11`): `g++ -O3 -march=native -std=c++17 -o <bin> <fonte> -lm`. `MAX_P` e
constante de compilacao (`m2_ec_fast.cpp:131`, `m2_ec_logdetrend.cpp:138`).

**Antes de gastar as 2,3 h, existe uma escala onde as quatro corridas custam segundos.**
`OP-318`, congelada aqui, traz a medicao que o `revisor-critico` de `T-087` fez a **10⁶** com
os mesmos fontes e so `MAX_P` alterado: theta LINEAR `0.9157` (fast) e `0.9149` (logdetrend),
separacao `8e-4`, com `pi(10⁶) = 78498` conferido nos dois. Rodar o quadro 2x2 a 10⁶ primeiro
custa segundos, valida que as suas duas edicoes estao certas — a corrida "ambas" tem de
reproduzir `0.9157` — e so entao voce paga 10⁹. **Isso e pre-checagem, nao a medicao:** o
criterio de morte e escrito em `0.8938`, que e valor de 10⁹, e a tarefa nao morre nem passa por
resultado de 10⁶.

### Portao de precedencia — executado, e o que ele limita

Varredura por constante e termo exato, nao por tema, com as grafias que `OP-093` e `OP-253`
mandam incluir. Termos: `theta_EC`, `θ_EC`, as grafias LaTeX do mesmo simbolo, `0.8938`,
`0.8934`, `0.894`, `0.893`, `m2_ec_fast`, `m2_ec_logdetrend`, `C-013`; mais uma varredura por
distancia (`theta[^a-z0-9]{0,12}(ec|curva|eliptic)`) e uma por `grade de busca`, `minimizador`,
`satura`, `2999`, `3999`, `1199`.

```
grep -nEi '<uniao acima>' legacy/brain/.research/RETRACTIONS.md   -> 0 acertos nas tres varreduras
```

**Esse zero e artefato da fonte, e nao licenca** — mesmo limite que `T-087` registrou. A
retratacao existe fora do ledger: `F-02_curvas_elipticas.md:7` traz `retracted: [C-012, C-013]`
e `:30` traz `~~[C-013]~~ "θ_EC = 0.894 mede GRH" — RETRATADO.` (alvo em colchete simples aqui
porque `validar.js` resolve wikilink dentro de citacao verbatim — `OP-120`). Ja registrado em
`OP-136`, aberta desde 16/ago. **Nao registre de novo.**

O que o portao **acha de precedente para esta pergunta: nada.** Nenhum documento do legado nem
de `research/` mede a separacao entre `0.8938` e `0.8934`, nem compara as duas configuracoes de
amostragem. `T-087` e a unica medicao dos dois valores, e declara explicitamente (§4.3 e §8
item 2) que **nao** isolou a causa. Ausencia de precedente nao prova originalidade; prova so
que ninguem publicou este teste.

**Achado desta montagem, registrado e nao contornado:** `OP-198` (aberta 19/ago, de `T-049`) e
`OP-318` (aberta 21/ago, de `T-087`) medem o mesmo defeito — o teto de grade do theta RAW em
`m2_ec_logdetrend.cpp` — com o mesmo criterio de morte, e a busca de duplicata de `OP-318`
declara que nao havia duplicata. Registrado como `OP-324`, com `papel-alvo: curador`. **Nao e
trabalho seu** e nao toca esta tarefa; esta aqui para que voce nao o registre uma terceira vez.

### A fronteira que voce nao atravessa

1. **theta RAW nao e desta tarefa.** Os valores `1.10` e `1.200` sao teto de grade (`OP-318`,
   `OP-198`), e quantifica-los e `T-089`, ja na fila. Com a troca A aplicada, o RAW de
   `m2_ec_logdetrend` vai passar a saturar em `1.1000` em vez de `1.2000`, porque o teto da
   grade mudou. **Isso e consequencia mecanica da troca, nao resultado**; registre e siga.
   `OP-318` mede que o artefato do RAW **nao afeta** o theta LINEAR, que para em minimo interior
   nos dois programas e nas duas escalas — e o LINEAR e o unico eixo desta tarefa;
2. **`C-013` esta retratado e nao volta a valer aqui.** `F-02:30` retrata a *interpretacao*
   ("θ_EC = 0.894 mede GRH"); `REGISTRY.md:101` afirma o *valor*. Esta tarefa mede por que dois
   programas devolvem valores diferentes — pergunta que sobrevive a retratacao e nao a reabre;
3. **`R-09` retratou a soma.** A linha `R-09` de `RETRACTIONS.md` (17/mai/2026) retrata
   "Σa_p/√p é soma correta para M₂ EC", com evidencia `C-012, m2_generic_run.cpp`. Todo theta
   desta tarefa e calculado sobre essa soma. Nada aqui conclui que a soma e a certa, que
   theta_lin perto de `0.89` mede GRH, ou que `0.503` esta ao alcance;
4. **Nao promova claim, e nao escreva em `obsidian/` nem em `legacy/`.**

### Modelo nulo

Esta tarefa **nao propoe estatistica candidata**: ela decompoe a diferenca entre duas
configuracoes do mesmo programa congelado, sobre os mesmos dados. Nao ha hipotese sobre
estrutura aritmetica que uma replica de mesma densidade pudesse reproduzir, e por isso o bundle
**nao exige** modelo nulo. Registrado explicitamente para que a ausencia nao seja lida como
omissao da montagem.

O controle que ocupa esse lugar aqui e outro, e e obrigatorio: **ground truth antes de
interpretar**. Toda corrida tem de imprimir `Total: 50847534 primos` a 10⁹ (ou `78498` a 10⁶)
antes de qualquer theta ser lido. Contagem errada invalida a corrida.

### O que ficou de fora do bundle, e por que

- `research/tarefas/T-087/outbox/tabelas/saida_m2_ec_fast.txt`,
  `.../saida_m2_ec_logdetrend.txt` e `research/tarefas/T-087/outbox/codigo/compilar-e-medir.sh`
  — **quis congelar e nao consegui**: `montar-contexto.js` so resolve fonte cujo
  `parseMarkdownFile` devolve `id`, e `.txt` e `.sh` nao tem front matter. Mesma classe de
  `OP-174`, ja aberta; nao registrei duplicata. O que esses arquivos carregam esta em
  `resultado.md` §4 e §9, que **esta** congelado. O script de `T-087` fazia, em ordem:
  `sha256sum` dos fontes; copia com
  `sed 's/const i64 MAX_P=1000000000LL/const i64 MAX_P=1000000LL/'` para o ground truth;
  compilacao com a linha do cabecalho; `./bin > saida.txt`; e `grep -E "DETRENDED:"` ou
  `grep -E "LINEAR"` para extrair a linha final. Reescreva-o em `codigo/decompor-separacao.sh`,
  que a outbox autoriza;
- `resultados_m2_ec_2026-05-16.md` e `LOG_PESQUISA.md` — sao duas das quatro passagens que
  `OP-318` nomeia como afetadas, e as quatro usam theta **RAW** como linha de base. RAW e
  escopo de `T-089`. Ficaram fora para nao convidar a atravessar a fronteira 1;
- `m2_ec_logdetrend_v3.cpp` e `m2_ec_psiE.cpp` — ancoras que `T-087` usou para atribuir
  `0.894` e `0.893` a cada programa, pergunta ja respondida. Esta tarefa parte dos numeros
  medidos, nao dos documentados;
- `resultados_m2_ec_logdetrend_v2_2026-05-17.md` — segundo documento do mesmo dia, com o mesmo
  `0.893`; nao acrescenta nada a decomposicao.

Se algo dessa lista fizer falta, **devolva a tarefa**: a devolucao e falha desta montagem, nao
sua.

### Outbox

Obrigatoria: `resultado.md`. Opcionais: `propostas.md`, `codigo/decompor-separacao.sh`, e
quatro tabelas — `tabelas/saida_baseline.txt`, `tabelas/saida_grade.txt`,
`tabelas/saida_amostras.txt` e `tabelas/saida_ambas.txt`. As tabelas existem para que a saida
bruta de cada uma das quatro corridas seja anexada verbatim: numero em `resultado.md` sem a
saida que o produziu e numero sem fonte. Se voce pular o baseline citando `T-087`, deixe
`tabelas/saida_baseline.txt` fora — ela e opcional e nao barra a entrega.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
