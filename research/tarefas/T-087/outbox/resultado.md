---
id: T-087:resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-087
ator: agente-3
estado_execucao: passou
rigor_alcancado: R2
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# T-087 — resultado

## 0. Resposta em uma linha

`0.894` e `0.893` **nao sao a mesma medicao arredondada**: sao duas corridas de dois
programas diferentes sobre a mesma entrada (10⁹), que devolvem `theta_lin = 0.8938`
(`m2_ec_fast.cpp`) e `theta_lin = 0.8934` (`m2_ec_logdetrend.cpp`) — valores distintos que
diferem em 4x10⁻⁴, e cujas formas arredondadas a 3 casas sao exatamente os dois numeros do
conflito documental.

## 1. Hipotese pre-registrada

- **Hipotese:** se `m2_ec_fast.cpp` e `m2_ec_logdetrend.cpp` aplicam o mesmo detrend linear
  `S - mu*pi(X)`, entao rodados na mesma entrada devolvem o mesmo `theta_EC`, porque a
  estatistica e a mesma funcao dos mesmos dados; se devolverem valores diferentes, a
  diferenca vem de algo que **nao** e o detrend.
- **Predicao:** ao compilar os dois fontes congelados com `MAX_P = 10⁹` e ler a linha
  `DETRENDED:` de um e `LINEAR (mu*pi)` do outro, espera-se ou dois valores identicos, ou
  dois valores separados por uma quantidade explicavel pela discretizacao da busca em alpha.
- **Criterio de sucesso:** a pergunta e respondida se as duas corridas reproduzirem os
  numeros historicos `0.894` e `0.893` a partir dos fontes congelados, tornando a atribuicao
  de cada numero a um programa uma medicao e nao uma leitura.
- **Criterio de morte (do bundle, verbatim):** *falha se os dois programas devolverem
  theta_EC linear identico ate a terceira casa decimal na mesma entrada, porque entao 0.894 e
  0.893 sao a mesma medicao arredondada, a anomalia A7.1 de T-066 e ruido documental e nao ha
  o que registrar.* Ver §6 — **ele nao disparou, mas a redacao e ambigua e isso esta
  registrado, nao contornado.**
- **Rigor pretendido:** R2 (execucao reproduzivel de programa congelado, com ancora de
  ground truth; sem replicas nem variacao de parametros).

## 2. O que rodou, e onde

Ambiente: Windows 11 Home 10.0.26200, Git-Bash/MSYS, 12 nucleos (`nproc` -> `12`);
compilador `g++ (MinGW-W64 x86_64-ucrt-posix-seh, built by Brecht Sanders, r7) 15.2.0`
(`g++ --version`). Linha de compilacao: a do cabecalho de cada fonte (`m2_ec_fast.cpp:2`,
`m2_ec_logdetrend.cpp:11`), `g++ -O3 -march=native -std=c++17 -o <bin> <fonte> -lm`; ambas
compilaram sem erro nem aviso.

Fontes: as **copias congeladas do bundle**, sem edicao. Identidade verificada com
`sha256sum`:

| fonte | sha256 |
|---|---|
| `m2_ec_fast.cpp` | `4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e` |
| `m2_ec_logdetrend.cpp` | `bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a` |

**Escolha de escala, e por que.** O bundle deixou a escolha aberta (secao "Uma escolha e
sua"). Rodei a **10⁹**, o `MAX_P` de compilacao original dos dois fontes, porque a pergunta
da tarefa nao e apenas "os dois concordam?" — e "`0.894` e `0.893` sao a mesma corrida?", e
`0.894`/`0.893` sao valores de 10⁹. Baixar a escala responderia a primeira e nao a segunda.
Custo medido: `2814.6s` (`m2_ec_fast`) e `2778.3s` (`m2_ec_logdetrend`), rodados em paralelo
em nucleos distintos; a linha `Tempo total:` de cada saida traz esses numeros.

Binarios e saidas brutas ficaram fora do repositorio (scratchpad da sessao); a `outbox`
recebeu o script (`codigo/compilar-e-medir.sh`) e as duas saidas verbatim em `tabelas/`.

## 3. Ground truth — feito antes de interpretar qualquer coisa

`MAX_P` e constante de compilacao (`m2_ec_fast.cpp:131`, `m2_ec_logdetrend.cpp:138`), entao
a checagem de tabela exigiu uma copia com essa **unica** linha alterada para `10⁶` (via
`sed`, trocando `MAX_P=1000000000LL` por `MAX_P=1000000LL`; nenhuma outra linha tocada).
Rodadas:

| programa @10⁶ | primos contados | pi(10⁶) tabelado | confere |
|---|---|---|---|
| `smokefast` (de `m2_ec_fast.cpp`) | `78498` | `78498` | sim |
| `smokelog` (de `m2_ec_logdetrend.cpp`) | `78498` | `78498` | sim |

A corrida de producao a 10⁹ traz a segunda ancora, e ela tambem confere: os dois programas
imprimem `Total: 50847534 primos`, contra `pi(10⁹) = 50847534` tabelado. Alem disso os dois
imprimem `S2=6433402.87` e `mu = 0.12652340` — **identicos ate o ultimo digito impresso**, o
que mostra que a divergencia de theta nao esta na soma nem no drift.

## 4. Medicao — as duas linhas que a tarefa pediu

Saidas verbatim em `tabelas/saida_m2_ec_fast.txt` e `tabelas/saida_m2_ec_logdetrend.txt`.

| programa | linha na saida | alpha | theta_EC (detrend linear) | CV |
|---|---|---|---|---|
| `m2_ec_fast.cpp` | `DETRENDED: α=0.3938 → θ_EC=0.8938 (CV=0.6859)` | `0.3938` | **`0.8938`** | `0.6859` |
| `m2_ec_logdetrend.cpp` | `LINEAR (mu*pi)      0.8934    0.6770` | `0.3934` (= theta − 0.5) | **`0.8934`** | `0.6770` |

Diferenca: `0.8938 − 0.8934 = 0.0004`. Ambas as quantidades sao o **mesmo estimador**: o
expoente `theta = alpha + 0.5` que minimiza o CV do momento `M2` entre as 7 janelas, sobre a
serie detrendada `S2(X) − mu*pi(X)` com `mu = S2_total/pi(10⁹)`.

### 4.1 As duas corridas reproduzem os dois documentos historicos, digito a digito

Isto e o que transforma a atribuicao em medicao. Confronto entre o que **eu rodei** e o que
os documentos congelados **registram**:

| quantidade | documento congelado | minha corrida | confere |
|---|---|---|---|
| `theta` RAW (fast) | `1.10`, CV `1.62` (`resultados_m2_ec_2026-05-14.md:8`) | `1.100`, CV `1.621` | sim |
| `theta` detrended (fast) | `0.894`, CV `0.686` (`resultados_m2_ec_2026-05-14.md:9`) | `0.894`, CV `0.686` | sim |
| `theta` RAW (logdetrend) | `1.200`, CV `1.37` (`resultados_m2_ec_logdetrend_2026-05-17.md:10`) | `1.2000`, CV `1.3723` | sim |
| `theta` LINEAR (logdetrend) | `0.893`, CV `0.68` (`:11`) | `0.8934`, CV `0.6770` | sim |
| `theta` LOG (logdetrend) | `0.547`, CV `0.39` (`:12`) | `0.5466`, CV `0.3949` | sim |
| `theta` LOGFIT (logdetrend) | `0.628`, CV `1.12` (`:13`) | `0.6284`, CV `1.1165` | sim |
| `mu_linear` | `0.12652340` (`:56`) | `0.12652340` | sim |
| fit log | `S2 ~ 166987.7708*ln(X) + (-1788483.4390)`, `R²=0.376120` (`:57`) | idem, digito a digito | sim |
| `S2_final` | `6433402.87`, `50847534` primos (`:58`) | idem | sim |

Nenhuma discrepancia. Os fontes congelados **sao** os que produziram os dois documentos.

### 4.2 De onde sai cada numero do conflito

- **`0.894`** e o que `m2_ec_fast.cpp` **imprime**: `m2_ec_fast.cpp:300` formata a linha do
  quadro com `%.3f`, e a minha saida traz literalmente
  `║  θ_EC(det)  (detrended):        0.894 ± 0.686               ║`. `REGISTRY.md:101`
  registra esse `0.894`; `resultados_m2_ec_2026-05-16.md:47` o atribui a `m2_ec_fast` — e a
  atribuicao esta **certa**;
- **`0.893`** e o `0.8934` de `m2_ec_logdetrend.cpp` (impresso com `%.4f`,
  `m2_ec_logdetrend.cpp:291`) reduzido a 3 casas por quem escreveu a tabela de
  `resultados_m2_ec_logdetrend_2026-05-17.md:11`. O literal `0.8934` em
  `m2_ec_logdetrend_v3.cpp:226` — congelado no bundle como "a quarta casa que decide a
  terceira" — confere com a minha medicao.

Corolario para a anomalia `A7.1` de `T-066`: o documento base de 17/mai **nao contem**
`0.894` porque `0.894` nunca foi resultado dele — e do outro programa. A ausencia medida por
`T-066` e correta, e a atribuicao do `REGISTRY:101` tambem; o que faltava era a informacao de
que sao **dois** programas.

### 4.3 O que causa os 4x10⁻⁴ — e o que eu nao isolei

O detrend e **identico nos dois fontes**, por leitura: `m2_ec_fast.cpp:218,225` faz
`mu = S2/total_primes` e `s2d = s2r − mu*pi_x`; `m2_ec_logdetrend.cpp:229,244` faz
`mu = S2/total_p` e `lin = s2r − mu*pi_x`. As 7 janelas tambem sao identicas
(`m2_ec_fast.cpp:239-241` x `m2_ec_logdetrend.cpp:250-252`). Duas coisas diferem, e ambas
alimentam a busca por theta:

| | `m2_ec_fast.cpp` | `m2_ec_logdetrend.cpp` |
|---|---|---|
| pontos de amostragem alvo | `1000` (`:147`) | `1200` (`:157`) |
| amostras unicas medidas | `994`, em `[503, 985581811]` | `1188`, em `[503, 987972329]` |
| `n` por janela (medido) | 154/159/158/159/158/159/47 | 180/190/190/191/190/190/57 |
| grade de busca em alpha | `-0.2 + 0.8*t/2999` (`:272`), passo `2.668e-4` | `-0.3 + 1.0*ti/3999` (`:262`), passo `2.501e-4` |

A separacao de `4.0e-4` e da ordem de — mas **maior que** — um passo de grade de qualquer um
dos dois (`~1.5x`). Logo a grade sozinha nao a explica, e o conjunto de amostras diferente
contribui. **Eu nao isolei qual das duas causas domina**, e nao podia sem editar os fontes
congelados alem do `MAX_P` do ground truth, o que esta fora do escopo desta tarefa. Fica
proposto em `propostas.md`.

## 5. Anomalia — reportada antes de interpretar

**O que era esperado:** que `theta` RAW fosse uma medicao, como `theta` detrended e.

**O que foi observado:** nas duas corridas o `theta` RAW cai **exatamente sobre o extremo
superior da grade de busca**, e nao num minimo interior:

- `m2_ec_fast`: grade `alpha ∈ [-0.2, +0.6]`; saida `RAW: α=0.6000 → θ_EC=1.1000`. `0.6000`
  e o ultimo ponto da grade (`t = 2999` -> `-0.2 + 0.8 = 0.6`);
- `m2_ec_logdetrend`: grade `alpha ∈ [-0.3, +0.7]`; saida `RAW (nenhum)  1.2000`, isto e
  `alpha = 0.7000`, tambem o ultimo ponto (`ti = 3999` -> `-0.3 + 1.0 = 0.7`).

**Por que e estranho:** um minimizador que para na borda nao mediu um minimo — ele mediu a
borda. Os dois valores RAW historicos (`1.10` em `resultados_m2_ec_2026-05-14.md:8` e
`resultados_m2_ec_2026-05-16.md:47`; `1.200` em
`resultados_m2_ec_logdetrend_2026-05-17.md:10`) sao, cada um, o teto da grade do programa que
os produziu — e os dois diferem entre si **apenas porque as grades diferem**, nao porque os
dados difiram (as duas corridas concordam em `S2` ate o ultimo digito, §3). Em consequencia,
as frases "o detrending baixou theta de `1.10` para `0.894`" (`LOG_PESQUISA.md:36`,
`resultados_m2_ec_2026-05-16.md:41`) e "RAW 1.200 | Drift domina completamente"
(`resultados_m2_ec_logdetrend_2026-05-17.md:10`) comparam um valor medido contra um artefato
de configuracao da busca.

**O teste que distingue bug de fenomeno:** alargar a grade (ex.: `alpha ∈ [-0.3, +1.5]`) e
reexecutar. Se o `theta` RAW parar num minimo interior `< 1.1`, o valor historico era teto de
grade; se continuar colando na borda nova, o minimo esta fora do intervalo e o RAW nao tem
minimo nesse dominio — em qualquer dos casos `1.10` e `1.200` nao sao medicoes de `theta`.
**Nao rodei esse teste**: exige editar os fontes congelados fora do que o ground truth
autorizou. Proposto em `propostas.md`.

Esta anomalia **nao afeta** a resposta da §0: o detrend linear (`0.8938`/`0.8934`) para em
minimo interior nos dois programas, longe das bordas.

## 6. O criterio de morte — disparou ou nao

Medido: `0.8938` e `0.8934`. A redacao do criterio ("*theta_EC linear identico ate a terceira
casa decimal*") admite **duas leituras**, e elas divergem sobre este par:

| leitura | conta | dispara? |
|---|---|---|
| truncar em 3 casas e comparar | `0.893` x `0.893` -> iguais | **sim** |
| arredondar a 3 casas e comparar | `0.894` x `0.893` -> diferentes | **nao** |

**Declaro que nao disparou**, e a razao e o "porque" do proprio criterio, que fixa o que o
teste servia para decidir: *"porque entao 0.894 e 0.893 sao a mesma medicao arredondada (...)
e nao ha o que registrar"*. As duas condicoes dessa clausula sao falsas contra o que foi
medido — (a) os valores nao sao a mesma medicao: sao duas corridas de dois programas com
conjuntos de amostra e grades distintos, e o par `0.894`/`0.893` foi **reproduzido**, cada
metade pelo seu programa (§4.1, §4.2); (b) ha o que registrar: a saturacao de grade do
`theta` RAW (§5).

Nao alterei o criterio. Registro que **sob a leitura por truncamento ele teria disparado**, e
que a escolha entre as leituras nao deveria ser minha — a ambiguidade esta proposta como
oportunidade em `propostas.md`, com papel-alvo declarado. Se o `revisor-critico` adotar a
leitura por truncamento, o estado desta entrega vira `falhou por criterio de morte`, e o
conteudo das §4 e §5 continua valendo do mesmo jeito.

## 7. Estado de execucao e rigor

- **Estado:** `passou`. Isto significa **apenas** que a execucao satisfez o criterio
  pre-registrado da §1: os dois programas foram compilados dos fontes congelados, passaram a
  ancora de ground truth, e reproduziram os dois documentos historicos digito a digito,
  permitindo atribuir cada numero do conflito ao seu programa. **Nao** e hipotese provada nem
  claim confirmado;
- **Rigor:** R2. Execucao reproduzivel, com ancora tabelada e saida bruta anexada. Nao sobe
  disso porque houve **uma** realizacao por programa (o calculo e deterministico, mas nao
  houve variacao de parametro nenhuma: uma escala, uma grade por programa, um conjunto de
  amostras por programa).

## 8. Limitacoes e o que ficou fora

1. **Uma escala so.** Tudo foi medido em `10⁹`. Nada aqui diz como `theta_lin` se comporta em
   `10⁸` ou `10¹⁰`, nem se a separacao de `4e-4` cresce ou encolhe com a escala;
2. **Causa da separacao nao isolada** (§4.3): amostragem (994 x 1188) e grade
   (`2.668e-4` x `2.501e-4`) mudam juntas entre os dois programas, e eu nao variei uma de
   cada vez;
3. **A anomalia da §5 nao foi testada**, so medida e localizada no codigo;
4. **Sem modelo nulo**, por decisao explicita do bundle (secao "Modelo nulo"): a tarefa
   confere se duas execucoes de programas congelados devolvem o mesmo numero, e nao propoe
   estatistica candidata;
5. **Fora de escopo, e nao atravessado:** nada aqui conclui sobre `C-013` medir GRH, sobre o
   claim voltar a valer, ou sobre `Sigma a_p/sqrt(p)` ser a soma certa — a fronteira que o
   bundle fixou. `theta_lin ~ 0.89` continua **longe** de `0.503`; interpretar isso nao e
   desta tarefa;
6. **`m2_ec_detrended.cpp` nao esta no bundle** e nao foi tocado. `LOG_PESQUISA.md:34` o cita
   com `theta_EC ~ 0.96` a 10M primos; nada aqui o confirma ou nega.

## 9. Fonte de cada numero

Todo valor desta pagina vem de uma destas quatro origens, e nenhuma outra:

- `tabelas/saida_m2_ec_fast.txt` — stdout verbatim de `m2fast` (compilado de
  `m2_ec_fast.cpp` congelado, `MAX_P=10⁹`);
- `tabelas/saida_m2_ec_logdetrend.txt` — stdout verbatim de `m2log` (idem
  `m2_ec_logdetrend.cpp`);
- as copias `MAX_P=10⁶` do ground truth (§3), cuja saida nao esta anexada porque a `outbox`
  autoriza duas tabelas; o numero que importa (`78498`, nos dois) esta citado no corpo e o
  `codigo/compilar-e-medir.sh` regenera ambas;
- leitura de arquivo congelado do bundle, sempre com `arquivo:linha`.

`codigo/compilar-e-medir.sh` reexecuta tudo do zero a partir do bundle.
