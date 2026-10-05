---
id: T-082-resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-082
papel: agente-cientifico
ator: agente-3
estado_execucao: passou
rigor_alcancado: R2
criado_em: 2026-10-02
atualizado_em: 2026-10-02
---

# T-082 — resultado

> **Leitura do cabecalho.** `estado_execucao` e `rigor_alcancado` nasceram `inconclusivo` e
> `R0` e foram preenchidos ao fim, pela secao 9. As secoes 0, 1 e 2 foram escritas **antes** de
> existir qualquer codigo; a secao 3 (pre-registro) foi escrita **antes** de existir o programa
> de contagem; as secoes 4 em diante, depois da contagem. `passou` e estado de execucao: nenhum
> ramo do criterio pre-registrado disparou. Nao e prova nem claim confirmado, e nada e promovido.

## 0. Hipotese, predicao e criterios — escritos antes de qualquer codigo

Aceite (papel secao 1): `sha256sum bundle/contexto.md` devolve `c43fc5ec…a818ea` e
`sha256sum bundle/tarefa.md` devolve `e8470602…86cd15`, iguais a `contexto_sha256` e
`tarefa_sha256` de `bundle/prova-contexto.md`; `RES-T-080` congelado tem `sha256`
`a5f404b5…decaa2`, igual ao `fonte_sha256` do evento de reescopo [relato: arquivo 000011-tarefa-reescopo.md congelado no bundle]. Objetivo unico, criterio de
morte presente, outbox declarada, `Referencias nao resolvidas` vazia. Aceito.

Notacao: `N = nk`, `M = mk`, `R = (n-m)k`, `r = n-m`, `C = C(N,M)`.

- **Hipotese (do Guilherme, no cabecalho da tarefa):** se o excesso
  `e(n,m,k) = omega(C)·log(N)/log C − 1` e fenomeno de segunda ordem de `pi(x)` contra
  `x/log x` somado sobre os blocos de primos em que `p | C`, entao `e` e reproduzido por uma
  previsao que so usa `n`, `m`, `k`, a condicao de carry de Kummer/Legendre e `li(x)` nos
  extremos dos blocos, porque `pi(x) ≈ li(x)` com erro muito menor que a diferenca entre
  `li(x)` e `x/log x`.
- **Predicao:** ao calcular `e_prev(n,m,k)` pela secao 2 e comparar com `e_obs` nos oito
  pontos do contrato, espera-se `|e_prev − e_obs|` menor que um terco de
  `|1/log(N) − e_obs|` (o erro do nulo sem estrutura) em pelo menos 3 de 4 pares publicados
  e em todos menos 1 dos pares novos discriminantes.
- **Criterio de sucesso:** apoiada, nesta precisao e nestes oito pontos, se nenhum dos ramos
  (1) a (4) do criterio de morte disparar.
- **Criterio de morte**, copiado por script do campo `criterio_de_morte` de `bundle/tarefa.md`, em uma linha so:

  > a tarefa falha, e a hipotese de que o excesso e fenomeno de segunda ordem de pi(x) sobre os blocos de Kummer fica refutada nesta precisao, se: (1) nos quatro pares publicados (2,1), (5,2), (3,1) e (10,3) em k = 10^7, o erro absoluto |e_prev - e_obs| superar um terco do erro do nulo sem estrutura |1/log(nk) - e_obs| em 2 ou mais pares, com e_obs = coluna 3 de T-080 secao 3.3 menos 1; OU (2) nos quatro pares novos (4,1), (7,3), (20,1) e (50,1) em k = 10^6, a previsao pre-registrada errar por mais de um terco do erro do mesmo nulo em 2 ou mais dos pares discriminantes, sendo discriminante o par em que o nulo erra mais de 1 por cento de e_obs; se restarem menos de 3 pares discriminantes a tarefa falha por falta de poder, e nao passa por confirmacao. Falha tambem, por ma formacao e nao por refutacao, se (3) a previsao tomar como entrada qualquer contagem de primos (omega, pi crivado ou tabelado) ou qualquer coluna de T-080 secao 3.3 — calculo que apenas reproduz a coluna 3 nao atravessa este criterio (OP-276) —, ou se (4) o arquivo de previsao dos pares novos nao tiver sha256 registrado antes da contagem. [relato: campo criterio_de_morte de bundle/tarefa.md, copiado por script]

- **Rigor pretendido:** R2 (medicao de concordancia em oito pontos com nulo; nao e prova).

Declaracao de exposicao previa, para o ramo 3 ser julgavel: quem executa montou o bundle e
portanto **leu** a coluna 3 de `RES-T-080` secao 3.3 (os quatro `e_obs` de `k = 10^7` estao
na nota de montagem 3 de `instrucoes.md`). Nenhuma coluna entra na derivacao abaixo nem no
codigo de `e_prev`; o que protege o ramo 2 dessa exposicao e que os quatro pares novos nao
tem coluna publicada em fonte nenhuma deste bundle.

## 1. Decisoes de metodo fixadas antes do codigo

Fixadas aqui para que nenhuma seja escolhida depois de ver numero (papel secao 4, regra de
constante numerica):

1. **A previsao do criterio e a variante `li`**: `pi(b) − pi(a)` em cada bloco e trocado por
   `li(b) − li(a)`. E a que o objetivo nomeia ("por li(x) nos extremos dos blocos").
2. **Variante secundaria `R`**, gravada no mesmo arquivo de pre-registro e marcada como
   **nao-criterio**: troca `li` pela funcao de Riemann `R(x)` (serie de Gram), que e funcao
   analitica e nao contagem. Serve de diagnostico: se `li` errar e `R` acertar, o erro e o
   vies conhecido de `li` contra `pi`, e nao a estrutura dos blocos. Ela nao substitui a
   variante `li` em nenhum ramo do criterio, qualquer que seja o resultado.
3. **`log C(N,M)` e calculado por Stirling com termos de correcao** (`ln Gamma`), funcao
   analitica de `N`, `M`, `R`; nao e contagem de primos.
4. **`p <= sqrt(N)` entra por modelo declarado** (secao 2.3), sem enumerar primo nenhum.
5. **Nenhuma constante livre.** Nao ha parametro ajustavel em `e_prev`.

## 2. Derivacao de `e_prev(n,m,k)`

### 2.1 A condicao de divisibilidade (Legendre/Kummer)

Legendre: `v_p(N!) = sum_{j>=1} floor(N/p^j)`. Logo

    v_p(C(N,M)) = sum_{j>=1} [ floor(N/p^j) − floor(M/p^j) − floor(R/p^j) ].

Cada parcela vale `0` ou `1`: com `a = M/p^j`, `b = R/p^j`, `a + b = N/p^j` e
`floor(a+b) − floor(a) − floor(b) = floor({a} + {b})`, que e `1` exatamente quando
`{a} + {b} >= 1` (e o carry de Kummer na posicao `j` ao somar `M + R` na base `p`).

Defina, para `t > 0`,

    f(t) = floor(n t) − floor(m t) − floor(r t)  ∈ {0, 1}.

Entao a parcela `j` e `f(k/p^j)`, e

    p | C(nk, mk)   ⟺   existe j >= 1 com f(k/p^j) = 1.        (K)

Propriedades de `f` usadas adiante, cada uma em uma linha:

- `f` tem periodo 1 (os tres coeficientes sao inteiros e `n = m + r`);
- `f(t) = 0` para `0 < t < 1/n` (os tres pisos sao zero), logo `p > N` nunca divide, e para
  `p^j > N` a parcela `j` e zero;
- `f` e constante por pedacos, com quebras so em multiplos de `1/n`, `1/m`, `1/r`;
- media de `f` num periodo: `∫_0^1 f = ∫_0^1 ({mt} + {rt} − {nt}) dt = 1/2 + 1/2 − 1/2 = 1/2`
  (vale para todo par com `m >= 1` e `r >= 1`).

### 2.2 Primos grandes, `p > sqrt(N)`: os blocos

Para `p > sqrt(N)` tem-se `p^2 > N`, so `j = 1` contribui, e (K) vira `f(k/p) = 1`, isto e,
`{mk/p} + {rk/p} >= 1`. Em `t = k/p` o conjunto `{f = 1}` e uniao de intervalos
`[t_a, t_b)`; em `p` cada um vira o **bloco** `(k/t_b, k/t_a]`. Portanto, exatamente,

    omega_grande = sum_{blocos B = (a, b] dentro de (sqrt(N), N]} [ pi(b) − pi(a) ].

No caso central `(2,1)`: `f(t) = 1 ⟺ {t} >= 1/2`, e os blocos sao
`(k/(j+1), k/(j+1/2)]`, `j >= 0` — os mesmos de `MED-C093` secao 5 (la escritos com `n` no
lugar de `k` e `m` no lugar de `j`, a partir de `j = 1`; o bloco `j = 0` e `(n, 2n]`, que
`MED-C093` trata a parte como `pi(2n) − pi(n)`). A derivacao geral reproduz o caso central.

**Previsao:** troca-se `pi` por `li` nos extremos dos blocos,

    omega_grande_prev = sum_{blocos (a,b] ⊂ (sqrt(N), N]} [ li(b) − li(a) ],

com o bloco que atravessa `sqrt(N)` cortado em `sqrt(N)`. Isto e o mesmo que
`∫_{sqrt(N)}^{N} f(k/x) dx/log x`: a densidade de primos `1/log x` integrada sobre os
blocos. O termo de segunda ordem de `pi(x)` contra `x/log x` esta inteiro aqui: e a
diferenca entre `li(b) − li(a)` e `(b − a)/log N`.

### 2.3 Primos pequenos, `p <= sqrt(N)`, e potencias de primo — tratamento declarado

`omega` conta primos distintos, entao potencia de primo so entra por (K): um primo
`p <= sqrt(N)` divide `C` se houver carry em **alguma** posicao `j`. Para
`N^{1/(J+1)} < p <= N^{1/J}` as posicoes possiveis sao `j = 1, …, J`. Enumerar esses primos e
testar (K) seria contar primos, o que o ramo 3 proibe; o que entra e um **modelo**:

- a posicao mais alta, `j = J`, tem `k/p^J` variando devagar com `p` (entre `1/n` e
  `N^{1/(J+1)}/n`) e e tratada como em 2.2, por blocos em `x = (k/t)^{1/J}`;
- as posicoes `j = 1, …, J−1` tem `k/p^j` variando por muitos periodos entre primos vizinhos;
  o modelo as trata como equidistribuidas mod 1 e independentes entre si e da posicao `J`,
  cada uma sem carry com probabilidade `1 − ∫_0^1 f = 1/2`.

Dai a probabilidade-modelo de `p` dividir `C`, para `x` na faixa `J`:

    P(x) = 1 − 2^{−(J−1)} · (1 − f(k/x^J)),        J = J(x) = floor(log N / log x),

que para `J = 1` devolve `P = f(k/x)`, a secao 2.2. A previsao completa e

    omega_prev(n,m,k) = ∫_2^N P(x) dx / log x
                      = sum_{J >= 1} [ (1 − 2^{−(J−1)}) · (li(x_J^+) − li(x_J^−))
                                       + 2^{−(J−1)} · sum_{blocos da posicao J} (li(b) − li(a)) ],

com `x_J^− = max(2, N^{1/(J+1)})` e `x_J^+ = N^{1/J}`.

**O que e hipotese de modelo e o que e exato.** (K) e a decomposicao em blocos de 2.2 sao
exatas. A troca `pi → li` e o objeto da hipotese. A equidistribuicao e a independencia das
posicoes baixas em `p <= sqrt(N)` sao **heuristica declarada, nao demonstrada**; a faixa
inteira tem no maximo `pi(sqrt(N))` primos, e a secao 7 mede, depois da contagem, quanto o
modelo erra ali.

### 2.4 O excesso previsto

    e_prev(n,m,k) = omega_prev(n,m,k) · log(nk) / log C(nk, mk) − 1,

com `log C = lnΓ(N+1) − lnΓ(M+1) − lnΓ(R+1)` por Stirling com correcoes. Entradas: `n`, `m`,
`k`. Nenhuma contagem de primos, nenhuma coluna publicada, nenhuma constante ajustada.

### 2.5 Coeficiente de primeira ordem em forma fechada (para a pergunta iv)

Como `log C = sum_p v_p(C) log p` e os primos grandes carregam quase tudo, a mesma troca
`pi → li` da `log C ≈ ∫ f(k/x) dx`, e entao

    e + 1 = omega · log N / log C ≈ media, sobre os primos que dividem C, de log N / log p.

Com `u = N/p >= 1` e `log N/log p − 1 = log u/(log N − log u)`:

    e ≈ <log u>/log N + <log² u>/log² N + …,     <g> = ∫_1^∞ g(u) f(u/n) du/u² / ∫_1^∞ f(u/n) du/u².

O coeficiente de primeira ordem `gamma(n,m) = <log u>` sai em forma fechada. Usando
`f(t) = {mt} + {rt} − {nt}`, `∫_δ^∞ {s} ds/s² = −log δ + 1 − γ_E` e
`∫_δ^∞ {s} log s ds/s² = −(log δ)²/2 + const` para `δ < 1`, as divergencias em `t → 0` e as
constantes cancelam porque `m + r − n = 0`, e sobra

    ∫_0^∞ f(t) dt/t²        = n log n − m log m − r log r            = c(n,m),
    ∫_0^∞ f(t) log t dt/t²  = (1 − γ_E)·c(n,m) − D(n,m)/2,
    D(n,m) = n log² n − m log² m − r log² r,

    gamma(n,m) = log n + (1 − γ_E) − D(n,m) / (2 c(n,m)),

com `γ_E` a constante de Euler–Mascheroni (ela entra pela integral de `{s}/s²`, nao por
ajuste). A primeira linha e o `c(n,m)` de Stirling que `RES-T-080` secao 3.3 tabela — a
derivacao o reencontra por outro caminho, o que confere a normalizacao.

**O nulo sem estrutura, na mesma linguagem.** Se **todo** primo `p <= N` dividisse `C`
(`f ≡ 1`), `<log u> = ∫_1^∞ log u du/u² = 1`: o nulo `1/log(N)` e exatamente
`gamma = 1`. A hipotese preve `gamma(n,m) ≠ 1`, dependente do par; o nulo preve `gamma = 1`
para todos. E essa a diferenca que o criterio mede.

`gamma(n,m)` nao e a previsao do criterio (a previsao e 2.4, a `k` finito); e a leitura
assintotica que responde (iv) na secao 8. Os valores numericos de `gamma` saem do codigo
(`outbox/codigo/eprev.js`), nao desta prosa.

## 3. Pre-registro dos quatro pares novos — escrito ANTES de existir programa de contagem

Neste ponto da execucao existem em `outbox/` apenas `resultado.md` (secoes 0 a 2),
`codigo/eprev.js` e `tabelas/previsao_pares_novos.json` [relato: `ls -la outbox outbox/codigo outbox/tabelas` nesta rodada, antes desta secao]. Nao existe programa de contagem,
nem crivo, nem contagem de `omega` em par nenhum.

**Conferencia de `li` antes de prever** (`node codigo/eprev.js conferir-li`; nao ha valor
tabelado de `li` no bundle): a serie de potencias e a serie de Ramanujan, que sao duas
formulas diferentes, discordam em no maximo `1,51e-15` relativo nos 11 pontos de `x = 2` a
`x = 10^8` [relato: campo `max_dif_rel_serie_ramanujan` da saida]; a diferenca `li(b) − li(a)`
pela serie contra a quadratura de Simpson de `e^s/s` discorda em no maximo `1,63e-14` relativo
em 5 intervalos [relato: campo `max_dif_rel_serie_quadratura`]. Limite desta conferencia: as
duas series compartilham a constante de Euler calculada no mesmo arquivo e o termo
`ln ln x`; a quadratura nao usa nenhum dos dois e e o caminho independente de fato.

**Conferencia da forma fechada de `gamma`** (`node codigo/eprev.js gamma --pares …`): nos
oito pares do contrato, `gamma_fechado` e `gamma_numerico` (integracao direta dos blocos em
`t` ate 4000 periodos mais cauda) concordam ate a setima casa decimal [relato: saida do comando, colunas `gamma_fechado` e `gamma_numerico`], e `A_numerico`
reencontra `c_stirling` ate a oitava [relato: mesma saida].

**O arquivo de previsao.** Comando, de dentro de `outbox/`, com os quatro pares novos do contrato e `k = 10^6`:

- `node codigo/eprev.js prever --pares "4,1;7,3;20,1;50,1" --k 1000000 --saida tabelas/previsao_pares_novos.json` [relato: comando executado nesta rodada; os pares e o `k` sao os do campo `criterio_de_morte`]

Gravado em `2026-10-02T18:06:54Z` [relato: `date -u` logo apos o comando]. Digest, convencao
LF (o arquivo e escrito so com LF; `grep -c` de CR devolve 0):

- `sha256(tabelas/previsao_pares_novos.json) = 9ec13dafa120e4c67bfa4ee38d72011b93dc384a4b75c8a79c92854cf120a2e8` [relato: `sha256sum`, nesta rodada]
- `sha256(codigo/eprev.js) = 960e635519989ca0ca395458513e331fc446a7306fbc55076a7eb0aa96af5d45` [relato: `sha256sum`, mesma chamada]

Valores pre-registrados, copiados por script do arquivo (a fonte e o arquivo, nao esta tabela;
ponto decimal, como o arquivo grava):

| `n` | `m` | `e_prev` (criterio, `li`) | nulo `1/log(nk)` | `e_prev_R` (nao-criterio) | `gamma(n,m)` fechado | fonte |
|---:|---:|---:|---:|---:|---:|---|
| 4 | 1 | 0.07012955833 | 0.06578166246 | 0.06948165354 | 0.9051690395 | [relato: previsao_pares_novos.json] |
| 7 | 3 | 0.05731779655 | 0.06344605722 | 0.0568852698 | 0.7790778612 | [relato: previsao_pares_novos.json] |
| 20 | 1 | 0.1122284494 | 0.05948400187 | 0.1117612413 | 1.559271481 | [relato: previsao_pares_novos.json] |
| 50 | 1 | 0.1388597503 | 0.05640942641 | 0.1384477573 | 1.985826146 | [relato: previsao_pares_novos.json] |

O que a previsao arrisca, dito antes de contar: ela afirma que os dois pares de `m = 1` com `n = 20` e `n = 50` tem
excesso perto do **dobro** do nulo, que o par de `n = 7` fica **abaixo** do nulo e o de `n = 4` **acima** [juizo: leitura das colunas acima].
A variante `li` e a variante `R` diferem entre si na quarta casa decimal de `e` [juizo: diferenca das duas colunas acima]: a
variante do criterio carrega o vies conhecido de `li` contra `pi`, e isso foi fixado na
secao 1 antes de qualquer numero.

O arquivo de previsao nao sera editado depois da contagem. O programa de contagem
(`codigo/contagem.js`, a escrever depois desta secao) recebe o caminho do arquivo e imprime
o `sha256` dele na primeira linha da propria saida.

## 4. Ground truth — na saida do programa de contagem, antes de qualquer par novo

Programa: `codigo/contagem.js` (escrito depois da secao 3). Ambiente: Node `v26.7.0`, um
processo, Windows 11, crivo so de impares por bits ate `10^8` [relato: linha 5 de `tabelas/contagem_saida.txt`]. Comando, de dentro de `outbox/`:

    node codigo/contagem.js --previsao tabelas/previsao_pares_novos.json --extras tabelas/previsao_pares_extras.json --res-t080 ../bundle/arquivos/research/tarefas/T-080/outbox/resultado.md > tabelas/contagem_saida.txt

Saiu com `rc=0`. **As primeiras linhas da saida** (o "antes" conferivel por artefato):

    sha256_LF(previsao_pares_novos.json) = 9ec13dafa120e4c67bfa4ee38d72011b93dc384a4b75c8a79c92854cf120a2e8
    sha256_LF(previsao_pares_extras.json) = a7ec01153bdaa5442713bd5ead2c9e652674a777e3336a8ea966962204456d25
    sha256_LF(RES-T-080 congelado) = a5f404b52b5ce7d7265a55363e25fb43ccd24cf4810e96e785d41a1d6edecaa2
    sha256_LF(eprev.js) = 960e635519989ca0ca395458513e331fc446a7306fbc55076a7eb0aa96af5d45
    node v26.7.0; inicio 2026-10-02T18:10:04.442Z

A primeira linha e igual ao digest registrado na secao 3. A terceira e igual ao
`fonte_sha256` do reescopo: a tabela publicada lida pelo programa e a do digest ancorado.

**Ground truth 1 — `pi(x)` contra a tabela do papel, cobrindo o maior primo usado**
(`OP-277`: o maior `nk` desta medicao e `10^8`, e o portao vai ate `10^8`):

    == GROUND TRUTH 1: pi(x) contra tabela do papel (crivo ate 10^8; maior nk usado = 10^8) ==
    pi(1000000) esperado=78498 obtido=78498  OK
    pi(10000000) esperado=664579 obtido=664579  OK
    pi(100000000) esperado=5761455 obtido=5761455  OK

**Ground truth 2 — mecanismo independente, binomiais NAO centrais.** O inteiro exato
`C(nk,mk)` e montado em `BigInt` e fatorado por divisao sucessiva por todo inteiro `d >= 2`
(nao usa o crivo nem Legendre), e o `omega` assim obtido e comparado com o da maquinaria de
Legendre. 42 casos, 42 `OK` [relato: linha `casos conferidos` e as 42 linhas acima dela em `contagem_saida.txt`], nos sete pares nao centrais do contrato e nos dois extras;
amostra da saida:

    == GROUND TRUTH 2: omega(C(nk,mk)) pequeno, inteiro exato fatorado por divisao x maquinaria de Legendre ==
    n m k : C(nk,mk)  omega_fatoracao  omega_legendre
    4 1 5 : 15504  4  4  OK
    4 1 8 : 10518300  6  6  OK
    7 3 5 : 3247943160  9  9  OK
    7 3 8 : 4355031703297275  11  11  OK
    20 1 5 : 75287520  6  6  OK
    20 1 8 : 8917061687820  10  10  OK
    50 1 5 : 7817031300  8  8  OK
    50 1 8 : 15148408086508950  10  10  OK
    casos conferidos: 42

**Ground truth 3 — as colunas publicadas de `RES-T-080` secao 3.3**, lidas pelo programa do
arquivo congelado (nao digitadas): as 11 linhas, tres colunas cada (`omega`, `log C/k` a seis
casas, `omega·log(nk)/log C` a seis casas), reproduzidas exatamente:

    == GROUND TRUTH 3: colunas publicadas de RES-T-080 secao 3.3, lidas do arquivo congelado ==
    linhas lidas da tabela publicada: 11
    n m k : omega_pub omega_obtido | logC/k_pub logC/k_obtido | col3_pub col3_obtido | |logC_Legendre-logC_Stirling|/logC
    2 1 1000 : 208 208 | 1,382268 1,382268 | 1,143764 1,143764 | 4.935e-16  OK
    2 1 10000 : 1539 1539 | 1,385777 1,385777 | 1,099850 1,099850 | 3.938e-16  OK
    2 1 100000 : 12223 12223 | 1,386231 1,386231 | 1,076262 1,076262 | 1.890e-15  OK
    2 1 1000000 : 101456 101456 | 1,386287 1,386287 | 1,061822 1,061822 | 8.901e-15  OK
    2 1 10000000 : 867587 867587 | 1,386293 1,386293 | 1,052102 1,052102 | 1.344e-16  OK
    5 2 1000 : 442 442 | 3,360594 3,360594 | 1,120218 1,120218 | 2.300e-15  OK
    5 2 10000000 : 1993673 1993673 | 3,365057 3,365057 | 1,050291 1,050291 | 6.642e-15  OK
    3 1 1000 : 270 270 | 1,905372 1,905372 | 1,134539 1,134539 | 3.580e-16  OK
    3 1 10000000 : 1169555 1169555 | 1,909542 1,909542 | 1,054488 1,054488 | 2.809e-14  OK
    10 3 1000 : 742 742 | 6,103899 6,103899 | 1,119624 1,119624 | 1.639e-15  OK
    10 3 10000000 : 3489096 3489096 | 6,108642 6,108642 | 1,052141 1,052141 | 4.513e-14  OK
    max |logC_Legendre - logC_Stirling|/logC nas linhas publicadas: 4.513e-14
    Legendre x Kummer: zero divergencias primo a primo em todas as linhas acima (divergencia aborta).

A ultima coluna compara `log C` somado por Legendre (`sum v_p log p`, que usa os primos) com
`log C` por Stirling (que `eprev.js` usa e que define o `e_obs` dos pares novos): os dois
caminhos concordam a `4.513e-14` relativo no pior caso [relato: linha `max |logC_Legendre - logC_Stirling|/logC` da saida]. Alem disso o programa calcula `v_p` por
dois mecanismos em **todo** primo de **toda** contagem — pisos de Legendre e carries de Kummer
digito a digito — e aborta em divergencia; nao abortou.

O que este ancoramento exercita (papel secao 3, `OP-447`): `e_obs` e funcao de `omega` e de
`log C`, e as tres colunas conferidas sao exatamente essas duas grandezas e a razao delas — nao
ha perturbacao de `omega` ou de `log C` que mova `e_obs` e deixe as colunas conferidas fixas.
O que ele **nao** cobre: os pares novos nao tem coluna publicada; neles a validacao e a
concordancia Legendre × Kummer primo a primo, o ground truth 2 em tamanho pequeno e o crivo
conferido ate `10^8`.

## 5. Ramo 1 — os quatro pares publicados em `k = 10^7`

`e_obs` = coluna 3 publicada menos 1, lida do arquivo congelado. Saida literal de
`contagem.js` (colunas na primeira linha):

    == RAMO 1: pares publicados em k = 10^7; e_obs = coluna 3 publicada - 1 (lida do arquivo congelado) ==
    n m | e_prev | e_obs_pub | |e_prev-e_obs| | nulo 1/log(nk) | |nulo-e_obs| | terco_do_erro_do_nulo | razao | excede_terco | e_prev_R(nao-criterio) | |e_prev_R-e_obs| | e_obs_recontado
    2 1 | 0.052345 | 0.052102 | 0.000243 | 0.059484 | 0.007382 | 0.002461 | 0.0329 | nao | 0.052100 | 0.000002 | 0.052101576
    5 2 | 0.050445 | 0.050291 | 0.000154 | 0.056409 | 0.006118 | 0.002039 | 0.0251 | nao | 0.050291 | 0.000000 | 0.050291289
    3 1 | 0.054705 | 0.054488 | 0.000217 | 0.058083 | 0.003595 | 0.001198 | 0.0603 | nao | 0.054499 | 0.000011 | 0.054487976
    10 3 | 0.052254 | 0.052141 | 0.000113 | 0.054287 | 0.002146 | 0.000715 | 0.0528 | nao | 0.052143 | 0.000002 | 0.052140928
    pares publicados em que |e_prev - e_obs| supera um terco do erro do nulo: 0 de 4
    RAMO 1 nao disparou (dispara com 2 ou mais)

`razao` = `|e_prev − e_obs| / |nulo − e_obs|`, recomputavel das duas colunas ao lado; a barra
do criterio e `razao > 1/3`. O terco do erro do nulo recalculado aqui confere com a tabela da
nota de montagem 3 de `instrucoes.md`. **Zero de quatro pares excede; o ramo 1 nao disparou.**

A divergencia de sexta casa que a nota de montagem deixou sem arbitrar: para `n = 3, m = 1` o
valor recontado a nove casas e `0.054487976` [relato: ultima coluna da linha `3 1` do bloco acima], que arredonda para a coluna 3 publicada e nao
para o valor escrito em `OP-276`; a diferenca e de arredondamento e nao muda nenhuma razao.

## 6. Ramo 2 — os quatro pares novos em `k = 10^6`, previsao pre-registrada

Saida literal de `contagem.js`:

    == RAMO 2 — PARES NOVOS DO CONTRATO: previsao lida de previsao_pares_novos.json (sha256_LF 9ec13dafa120e4c67bfa4ee38d72011b93dc384a4b75c8a79c92854cf120a2e8) ==
    n m k | omega | pi(nk) | log C | e_obs | e_prev | |e_prev-e_obs| | nulo | |nulo-e_obs| | terco | razao | nulo_erra_relativo_a_e_obs | discriminante | excede_terco | e_prev_R(nao-criterio) | |e_prev_R-e_obs|
    4 1 1000000 | 158242 | 283146 | 2249332.896 | 0.069456646 | 0.070129558 | 0.000672912 | 0.065781662 | 0.003674983 | 0.001224994 | 0.1831 | 5.29% | SIM | nao | 0.069481654 | 0.000025008
    7 3 1000000 | 320538 | 476648 | 4780348.637 | 0.056854772 | 0.057317797 | 0.000463024 | 0.063446057 | 0.006591285 | 0.002197095 | 0.0702 | 11.59% | SIM | nao | 0.056885270 | 0.000030497
    20 1 1000000 | 262583 | 1270607 | 3970297.066 | 0.111842893 | 0.112228449 | 0.000385556 | 0.059484002 | 0.052358891 | 0.017452964 | 0.0074 | 46.81% | SIM | nao | 0.111761241 | 0.000081652
    50 1 1000000 | 314776 | 3001134 | 4901947.847 | 0.138364234 | 0.138859750 | 0.000495517 | 0.056409426 | 0.081954807 | 0.027318269 | 0.0060 | 59.23% | SIM | nao | 0.138447757 | 0.000083524
    pares discriminantes (nulo erra mais de 1% de e_obs): 4 de 4
    discriminantes em que a previsao erra mais de um terco do erro do nulo: 0
    RAMO 2 nao disparou (dispara com 2 ou mais discriminantes excedendo)

- **Poder:** os quatro pares sao discriminantes (o nulo erra mais de 1 por cento de `e_obs`
  nos quatro; o menor erro relativo do nulo e `5.29%`) [relato: coluna `nulo_erra_relativo_a_e_obs` do bloco acima]. Nao ha falha por falta de poder.
- **Zero de quatro discriminantes excede um terco do erro do nulo; o ramo 2 nao disparou.**
  A maior razao e `0.1831`, no par `n = 4, m = 1` [relato: coluna `razao` do bloco acima].
- **Ramo 4:** o digest impresso na primeira linha da saida da contagem e o registrado na
  secao 3; o arquivo de previsao nao foi editado (`sha256sum tabelas/previsao_pares_novos.json` ao fim desta rodada devolve o mesmo valor).

O que a previsao arriscou na secao 3 e o que saiu: os dois pares de `m = 1` com `n` grande
ficaram perto do dobro do nulo, o par de `n = 7` abaixo do nulo e o de `n = 4` acima [juizo: leitura das colunas `e_obs` e `nulo` do bloco acima].
O nulo `1/log(nk)` erra `46.81%` e `59.23%` de `e_obs` nos dois pares de `n` grande [relato: mesma coluna].

## 7. Tentativas de refutar, e anomalias — reportadas antes de interpretadas

Diagnosticos de `codigo/diagnostico.js` (escrito **depois** da contagem; pode contar primos
porque nao e previsao) e dos blocos de diagnostico de `contagem.js`. Comando:

    node codigo/diagnostico.js --res-t080 ../bundle/arquivos/research/tarefas/T-080/outbox/resultado.md --previsao tabelas/previsao_pares_novos.json --extras tabelas/previsao_pares_extras.json > tabelas/diagnostico_saida.txt

### 7.1 Anomalia: o erro da variante do criterio tem o mesmo sinal em todos os pontos

Esperado se o erro fosse ruido: sinais misturados. Observado: `e_prev(li) − e_obs > 0` nos
dez pontos (oito do contrato e dois extras):

    == D7: sinal de e_prev(li) - e_obs e de e_prev_R - e_obs nos mesmos pontos ==
    n m k | e_prev(li) - e_obs | e_prev_R - e_obs
    2 1 10000000 | 2.436e-4 | -1.440e-6
    5 2 10000000 | 1.533e-4 | 4.605e-8
    3 1 10000000 | 2.169e-4 | 1.062e-5
    10 3 10000000 | 1.134e-4 | 1.698e-6
    4 1 1000000 | 6.729e-4 | 2.501e-5
    7 3 1000000 | 4.630e-4 | 3.050e-5
    20 1 1000000 | 3.856e-4 | -8.165e-5
    50 1 1000000 | 4.955e-4 | 8.352e-5
    100 1 1000000 | 3.648e-4 | -1.556e-5
    100 49 1000000 | 1.098e-4 | 4.772e-6

Por que e estranho: dez sinais iguais nao e flutuacao. O teste que separa bug de fenomeno e
trocar `li` por `pi` exato **nos mesmos blocos**: se a estrutura dos blocos estivesse errada,
o erro ficaria; se o erro for so `li` contra `pi`, ele zera.

    == D5: decomposicao do erro de omega_prev nos pontos do contrato e extras ==
    (pi exato nos blocos p>raiz reproduz omega_grande a menos de extremos; pi exato no modelo p<=raiz isola a heuristica de independencia)
    n m k | omega_obs | omega_prev(li) | erro total | grande: prev(li)-obs | grande: pi_exato_nos_blocos-obs | pequeno: prev(li)-obs | pequeno: modelo_com_pi_exato-obs | pi(sqrt N)
    2 1 10000000 | 867587 | 867787.9 | 200.9 | 199.4 | 0.0 | 1.5 | -9.4 | 607
    5 2 10000000 | 1993673 | 1993964.0 | 291.0 | 284.7 | 0.0 | 6.3 | -2.9 | 908
    3 1 10000000 | 1169555 | 1169795.6 | 240.6 | 238.7 | 0.0 | 1.9 | -6.5 | 723
    10 3 10000000 | 3489096 | 3489472.1 | 376.1 | 358.3 | 0.0 | 17.8 | 2.8 | 1229
    4 1 1000000 | 158242 | 158341.6 | 99.6 | 82.8 | 0.0 | 16.8 | 2.7 | 303
    7 3 1000000 | 320538 | 320678.4 | 140.4 | 130.4 | 0.0 | 10.0 | -4.2 | 382
    20 1 1000000 | 262583 | 262674.1 | 91.1 | 77.6 | 0.0 | 13.5 | 0.7 | 607
    50 1 1000000 | 314776 | 314913.0 | 137.0 | 101.8 | 0.0 | 35.2 | 26.9 | 908
    100 1 1000000 | 352238 | 352348.9 | 110.9 | 91.0 | 0.0 | 19.9 | 7.2 | 1229
    100 49 1000000 | 3938339 | 3938752.0 | 413.0 | 391.9 | 0.0 | 21.1 | 9.9 | 1229

Coluna `grande: pi_exato_nos_blocos-obs`: `0.0` nos dez pontos. A decomposicao em blocos da
secao 2.2 e **exata** para `p > sqrt(nk)`, como derivado; todo o erro da faixa grande e a
troca `pi → li`. E a variante `R`, pre-registrada como nao-criterio, erra menos que a
variante `li` nos dez pontos e sem sinal fixo [juizo: comparacao das duas colunas do bloco D7, linha a linha]. Leitura: o erro sistematico e
o vies conhecido de `li(x)` contra `pi(x)` nesta faixa de `x`, que a secao 1 declarou antes
de qualquer numero — **nao foi consertado depois**: o valor do criterio continua sendo o da
variante `li`, com o vies dentro.

Consequencia para o que esta entrega sustenta: a hipotese do cabecalho fala em "termo de
segunda ordem de `pi(x)` contra `x/log x`", e o que a medicao mostra e que `li` nos blocos
acerta dentro da barra, e que o residuo de `li` e uma **terceira** escala, menor, com sinal
definido. A barra de um terco do nulo nao distingue `li` de `R`; uma barra mais apertada
distinguiria (proposta 1).

### 7.2 `p <= sqrt(nk)` e potencias de primo — ha cancelamento?

Blocos de diagnostico de `contagem.js`, pares novos e pares publicados:

    -- diagnostico (i) de RAMO 2 — PARES NOVOS DO CONTRATO: p <= sqrt(nk) e potencias de primo --
    n m | pi(sqrt(nk)) | omega_p<=raiz obs | prev | omega_p>raiz obs | prev(li) | so_por_potencia(j>=2) | contrib. de p<=raiz a e | contrib. so_por_potencia a e | erro do modelo p<=raiz em e | erro de li nos blocos p>raiz em e | Omega - omega
    4 1 | 303 | 230 | 246.8 | 158012 | 158094.8 | 80 | 1.554e-3 | 5.407e-4 | 1.134e-4 | 5.595e-4 | 111
    7 3 | 382 | 313 | 323.0 | 320225 | 320355.4 | 130 | 1.032e-3 | 4.286e-4 | 3.303e-5 | 4.300e-4 | 139
    20 1 | 607 | 401 | 414.5 | 262182 | 262259.6 | 106 | 1.698e-3 | 4.488e-4 | 5.711e-5 | 3.284e-4 | 132
    50 1 | 908 | 533 | 568.2 | 314243 | 314344.8 | 113 | 1.928e-3 | 4.087e-4 | 1.273e-4 | 3.682e-4 | 127

    -- diagnostico (i) dos pares publicados em k = 10^7 --
    n m | pi(sqrt(nk)) | omega_p<=raiz obs | prev | omega_p>raiz obs | prev(li) | so_por_potencia(j>=2) | contrib. de p<=raiz a e | erro do modelo p<=raiz em e | erro de li nos blocos p>raiz em e
    2 1 | 607 | 503 | 504.5 | 867084 | 867283.4 | 188 | 6.100e-4 | 1.825e-6 | 2.418e-4
    5 2 | 908 | 736 | 742.3 | 1992937 | 1993221.7 | 290 | 3.877e-4 | 3.319e-6 | 1.500e-4
    3 1 | 723 | 588 | 589.9 | 1168967 | 1169205.7 | 215 | 5.301e-4 | 1.731e-6 | 2.152e-4
    10 3 | 1229 | 965 | 982.8 | 3488131 | 3488489.3 | 352 | 2.910e-4 | 5.382e-6 | 1.080e-4

- a contribuicao de `p <= sqrt(nk)` a `e` e da ordem de `1e-3` nos pares novos e de `3e-4` a
  `6e-4` nos publicados [relato: coluna `contrib. de p<=raiz a e` dos dois blocos]: comparavel a barra em alguns pares, logo o tratamento dessa faixa
  **nao** e desprezivel;
- o erro do modelo nessa faixa e o erro de `li` nos blocos grandes tem o **mesmo sinal**
  (ambos positivos nas colunas `erro do modelo p<=raiz em e` e `erro de li nos blocos p>raiz em e`): a previsao **nao** acerta por cancelamento entre um termo desprezado e um erro de
  forma — os dois erros se somam, e a soma ficou dentro da barra;
- primos que dividem `C` **so** por carry em posicao `j >= 2` (coluna `so_por_potencia`): de 80
  a 130 nos pares novos [relato: mesma tabela]; sem a condicao (K) completa eles seriam perdidos.

**O desfecho dependeu do modelo de `p <= sqrt(nk)`?** A mesma comparacao com
`e_prev_so_p_maior_que_raiz_N` (campo gravado no mesmo arquivo pre-registrado), isto e,
ignorando a faixa pequena:

    == D6: a mesma comparacao SEM o termo de p <= sqrt(nk) (e_prev_so_p_maior_que_raiz_N, tambem pre-registrado) ==
    n m k | e_obs | e_prev so p>raiz | |erro| | terco do erro do nulo | excede_terco
    2 1 10000000 | 0.052102 | 0.051733 | 0.000368 | 0.002461 | nao
    5 2 10000000 | 0.050291 | 0.050054 | 0.000238 | 0.002039 | nao
    3 1 10000000 | 0.054488 | 0.054173 | 0.000315 | 0.001198 | nao
    10 3 10000000 | 0.052141 | 0.051958 | 0.000183 | 0.000715 | nao
    4 1 1000000 | 0.069457 | 0.068462 | 0.000995 | 0.001225 | nao
    7 3 1000000 | 0.056855 | 0.056253 | 0.000602 | 0.002197 | nao
    20 1 1000000 | 0.111843 | 0.110473 | 0.001369 | 0.017453 | nao
    50 1 1000000 | 0.138364 | 0.136805 | 0.001559 | 0.027318 | nao
    100 1 1000000 | 0.158624 | 0.156582 | 0.002043 | 0.034779 | nao
    100 49 1000000 | 0.046933 | 0.046775 | 0.000158 | 0.002451 | nao

Nenhum ponto excederia; o mais apertado e `n = 4, m = 1`, com erro `0.000995` contra terco
`0.001225` [relato: linha `4 1 1000000` do bloco D6]. O modelo da faixa pequena melhora a previsao e nao decide o desfecho.

**Anomalia menor, na heuristica de independencia.** Com `pi` exato no lugar de `li`, o modelo
de `p <= sqrt(nk)` erra entre `-9.4` e `9.9` primos em nove pontos e `26.9` em `n = 50, m = 1`
[relato: coluna `pequeno: modelo_com_pi_exato-obs` do bloco D5]. Esperado para heuristica de
equidistribuicao: erro sem sinal e do tamanho do ruido de contagem. O ponto `n = 50` destoa.
Teste que separaria bug de fenomeno: repetir em `n` grande com varios `k` e ver se o desvio
cresce com `n` (para `n` grande, `k/p` muda pouco entre primos vizinhos perto de `sqrt(nk)`, e
a hipotese de "muitos periodos entre primos vizinhos" da secao 2.3 enfraquece). Nao foi feito
aqui; um ponto nao sustenta conclusao.

### 7.3 Onde a previsao quebra (linhas publicadas fora do criterio)

    == DIAGNOSTICO (ii): e_prev nas linhas publicadas que NAO entram no criterio ==
    n m k | e_prev | e_obs_pub | |e_prev-e_obs| | |nulo-e_obs| | razao | excede_terco
    2 1 1000 | 0.180597 | 0.143764 | 0.036833 | 0.012201 | 3.0189 | SIM
    2 1 10000 | 0.110373 | 0.099850 | 0.010523 | 0.001125 | 9.3578 | SIM
    2 1 100000 | 0.079306 | 0.076262 | 0.003044 | 0.005664 | 0.5373 | SIM
    2 1 1000000 | 0.062743 | 0.061822 | 0.000921 | 0.007102 | 0.1297 | nao
    5 2 1000 | 0.148785 | 0.120218 | 0.028567 | 0.002808 | 10.1720 | SIM
    3 1 1000 | 0.175418 | 0.134539 | 0.040879 | 0.009638 | 4.2413 | SIM
    10 3 1000 | 0.139626 | 0.119624 | 0.020002 | 0.011050 | 1.8101 | SIM

    == D4: linhas publicadas fora do criterio — variante li, variante R, e pi exato nos mesmos blocos ==
    n m k | e_obs_pub | e_prev(li) | e_prev_R | e com pi exato nos blocos e no modelo p<=raiz | omega_obs | omega_prev(li) | omega_prev_R | omega com pi exato
    2 1 1000 | 0.143764 | 0.180597 | 0.135096 | 0.146341 | 208 | 214.7 | 206.4 | 208.47
    2 1 10000 | 0.099850 | 0.110373 | 0.098775 | 0.099850 | 1539 | 1553.7 | 1537.5 | 1539.00
    2 1 100000 | 0.076262 | 0.079306 | 0.076251 | 0.076404 | 12223 | 12257.6 | 12222.9 | 12224.61
    2 1 1000000 | 0.061822 | 0.062743 | 0.061896 | 0.061937 | 101456 | 101544.0 | 101463.1 | 101466.98
    5 2 1000 | 0.120218 | 0.148785 | 0.121893 | 0.113249 | 442 | 453.3 | 442.7 | 439.25
    3 1 1000 | 0.134539 | 0.175418 | 0.137619 | 0.134014 | 270 | 279.7 | 270.7 | 269.88
    10 3 1000 | 0.119624 | 0.139626 | 0.120686 | 0.119990 | 742 | 755.3 | 742.7 | 742.24

A variante do criterio (`li`) excede a barra em `k = 10^3`, `10^4` e `10^5` e so entra nela em
`k = 10^6` [relato: coluna `excede_terco` do primeiro bloco]. Em `k = 10^3` o erro e de `0.02` a `0.04` em `e` [relato: coluna `|e_prev-e_obs|`]. O segundo bloco mostra de
onde vem: com `pi` exato nos mesmos blocos o `omega` sai a menos de 3 unidades do observado
em seis das sete linhas, e a variante `R` a menos de 2 unidades nas mesmas seis; a setima, a de `k = 10^6`, e a pior nas duas [juizo: diferenca entre as colunas `omega_obs`, `omega_prev_R` e `omega com pi exato` do bloco D4] — a quebra em `k`
pequeno e `li` contra `pi` em `x` pequeno, nao a estrutura dos blocos. Os desvios que sobram
com `pi` exato sao do modelo de `p <= sqrt(nk)`, que em `k` pequeno pesa mais. **Limite declarado:** a
variante do criterio so foi testada onde passa, em `nk` entre `4·10^6` e `10^8`; abaixo de
`nk ~ 10^6` ela nao atravessa a mesma barra.

### 7.4 Par com excesso claramente diferente (medicao adicional, fora do contrato)

Dois pares extras em `k = 10^6`, pre-registrados em `tabelas/previsao_pares_extras.json`
antes de existir o programa de contagem (digest na segunda linha da saida): o de `n = 100`
com `m = 1`, onde a derivacao preve o maior excesso, e o de `n = 100` com `m = 49`, quase
central. **Nao mudam o criterio.**

    == MEDICAO ADICIONAL — PARES EXTRAS: previsao lida de previsao_pares_extras.json (sha256_LF a7ec01153bdaa5442713bd5ead2c9e652674a777e3336a8ea966962204456d25) ==
    n m k | omega | pi(nk) | log C | e_obs | e_prev | |e_prev-e_obs| | nulo | |nulo-e_obs| | terco | razao | nulo_erra_relativo_a_e_obs | discriminante | excede_terco | e_prev_R(nao-criterio) | |e_prev_R-e_obs|
    100 1 1000000 | 352238 | 5761455 | 5600145.614 | 0.158624113 | 0.158988915 | 0.000364803 | 0.054286810 | 0.104337303 | 0.034779101 | 0.0035 | 65.78% | SIM | nao | 0.158608558 | 0.000015555
    100 49 1000000 | 3938339 | 5761455 | 69294707.287 | 0.046932561 | 0.047042358 | 0.000109797 | 0.054286810 | 0.007354249 | 0.002451416 | 0.0149 | 15.67% | SIM | nao | 0.046937333 | 0.000004772
    pares discriminantes (nulo erra mais de 1% de e_obs): 2 de 2
    discriminantes em que a previsao erra mais de um terco do erro do nulo: 0
    (medicao adicional, fora do contrato: nao decide ramo nenhum)

Os dois pares tem o **mesmo** `nk` e portanto o **mesmo** nulo; o excesso observado difere por
um fator maior que 3 entre eles, e a previsao acompanha os dois [juizo: razao das duas linhas da coluna `e_obs` do bloco acima].

## 8. Resposta a (iv): a quase-uniformidade dos quatro pares de `T-080` e estrutural ou acidente?

**As duas coisas, em sentidos diferentes, e a derivacao diz qual e qual.**

Algebra sobre a forma fechada da secao 2.5, feita depois da contagem e conferida por
`diagnostico.js` (nao altera a previsao): pondo `m = alpha·n` em `c(n,m)` e `D(n,m)`, os termos
em `log n` cancelam e

    gamma(n,m) = 1 − γ_E + H2(alpha) / (2 H(alpha)),     alpha = m/n,
    H(alpha)  = −alpha log alpha − (1−alpha) log(1−alpha),
    H2(alpha) = alpha log² alpha + (1−alpha) log²(1−alpha).

O coeficiente de primeira ordem depende **so da razao** `m/n`. Conferencia numerica em 17
pares, inclusive pares diferentes de mesma razao:

    == D1: gamma(n,m) fechado x gamma(alpha) = 1 - gamma_E + H2(alpha)/(2 H(alpha)), alpha = m/n ==
    n m | alpha | gamma_fechado(n,m) | gamma(alpha) | diferenca
    2 1 | 0.500000 | 0.7693579254 | 0.7693579254 | 0.00e+0
    5 2 | 0.400000 | 0.7886035304 | 0.7886035304 | 0.00e+0
    3 1 | 0.333333 | 0.8249102015 | 0.8249102015 | 2.22e-16
    10 3 | 0.300000 | 0.8516169443 | 0.8516169443 | 6.66e-16
    4 1 | 0.250000 | 0.9051690395 | 0.9051690395 | 1.11e-16
    7 3 | 0.428571 | 0.7790778612 | 0.7790778612 | 4.44e-16
    20 1 | 0.050000 | 1.5592714811 | 1.5592714811 | 3.11e-15
    50 1 | 0.020000 | 1.9858261459 | 1.9858261459 | 9.33e-15
    100 1 | 0.010000 | 2.3171603198 | 2.3171603198 | 7.02e-14
    100 49 | 0.490000 | 0.7695465025 | 0.7695465025 | 3.22e-15
    4 2 | 0.500000 | 0.7693579254 | 0.7693579254 | 0.00e+0
    6 3 | 0.500000 | 0.7693579254 | 0.7693579254 | 2.22e-16
    100 50 | 0.500000 | 0.7693579254 | 0.7693579254 | 1.33e-15
    10 4 | 0.400000 | 0.7886035304 | 0.7886035304 | 2.22e-16
    15 6 | 0.400000 | 0.7886035304 | 0.7886035304 | 2.22e-16
    40 2 | 0.050000 | 1.5592714811 | 1.5592714811 | 3.55e-15
    9 3 | 0.333333 | 0.8249102015 | 0.8249102015 | 4.44e-16
    max diferenca: 7.02e-14

    == D2: gamma(alpha) numa grade de alpha (o nulo sem estrutura e gamma = 1) ==
    alpha | gamma(alpha) | (1/2) log(1/alpha)
    0.500000 | 0.769358 | 0.346574
    0.450000 | 0.774095 | 0.399254
    0.400000 | 0.788604 | 0.458145
    0.333333 | 0.824910 | 0.549306
    0.300000 | 0.851617 | 0.601986
    0.250000 | 0.905169 | 0.693147
    0.200000 | 0.980228 | 0.804719
    0.150000 | 1.087911 | 0.948560
    0.100000 | 1.253619 | 1.151293
    0.050000 | 1.559271 | 1.497866
    0.020000 | 1.985826 | 1.956012
    0.010000 | 2.317160 | 2.302585
    0.001000 | 3.440145 | 3.453878
    gamma(alpha) = 1 em alpha = 0.189291 (bissecao em [0.01, 0.5]); acima disso gamma < 1, abaixo gamma > 1

    == D3: pares publicados em k = 10^7 — e*log(nk) observado, previsto, e a serie assintotica ==
    n m | alpha | e_obs_pub | e_prev | e_obs*log(nk) | e_prev*log(nk) | gamma | gamma + <log^2 u>/log(nk)
    2 1 | 0.5000 | 0.052102 | 0.052345 | 0.8759 | 0.8800 | 0.7694 | 0.8553
    5 2 | 0.4000 | 0.050291 | 0.050445 | 0.8915 | 0.8943 | 0.7886 | 0.8728
    3 1 | 0.3333 | 0.054488 | 0.054705 | 0.9381 | 0.9418 | 0.8249 | 0.9170
    10 3 | 0.3000 | 0.052141 | 0.052254 | 0.9605 | 0.9626 | 0.8516 | 0.9416
    dispersao (max-min)/min de e_obs_pub nos quatro pares: 8.35%
    dispersao (max-min)/min de e_prev nos quatro pares:    8.45%

Leitura, com o que cada linha sustenta:

1. **Estrutural, dentro da faixa amostrada.** Os quatro pares de `T-080` tem `alpha` entre
   `0.3` e `0.5`, e nessa faixa `gamma(alpha)` vai de `0.7694` a `0.8516` [relato: coluna `gamma` do bloco D3]: a curva e simetrica
   em torno de `alpha = 1/2` e quase plana ali. A dispersao prevista para os quatro pares em
   `k = 10^7` e `8.45%` contra `8.35%` observada [relato: duas ultimas linhas do bloco D3] — a derivacao reproduz o tamanho da
   dispersao, e nao so a media. A variacao de `c(n,m)` entre os pares nao entra porque `c`
   cancela na razao `omega·log(nk)/log C`: o excesso e uma media de `log(nk)/log p` sobre os
   primos que dividem `C`, e nao enxerga quantos sao.
2. **Acidente da amostra, como afirmacao geral.** Fora da faixa amostrada o coeficiente
   sai de perto de `0.8`: cruza o valor do nulo (`gamma = 1`) em `alpha = 0.189291` e cresce
   como `(1/2) log(1/alpha)` para `alpha` pequeno [relato: bloco D2]. Medido, e nao so previsto: em `k = 10^6` o
   excesso observado e `0.111842893` para `alpha = 0.05`, `0.138364234` para `alpha = 0.02` e [relato: coluna `e_obs` do bloco RAMO 2 de `contagem_saida.txt`]
   `0.158624113` para `alpha = 0.01`, contra `0.046932561` para `alpha = 0.49` [relato: coluna `e_obs` do bloco EXTRAS de `contagem_saida.txt`]. A amostra de
   `T-080` nao tinha nenhum par com `alpha` abaixo de `0.3`; a uniformidade que ela mostra e propriedade
   da faixa amostrada, nao de `omega(C(nk,mk))`.
3. **Por que todos os quatro ficam abaixo do nulo.** `gamma(alpha) < 1` para todo
   `alpha` acima de `0.189291` [relato: ultima linha do bloco D2]; os quatro pares de `T-080` estao desse lado. O nulo sem estrutura
   corresponde a "todo primo `p <= nk` divide `C`"; para `alpha` perto de `1/2` os blocos de
   Kummer pesam mais os primos grandes, e primo grande tem `log(nk)/log p` perto de 1.

A serie assintotica nao e a previsao: no bloco D3, `gamma` sozinho fica abaixo de
`e_obs*log(nk)` nos quatro pares, e com o termo seguinte ainda fica abaixo, mais perto
[juizo: comparacao das colunas `gamma`, `gamma + <log^2 u>/log(nk)` e `e_obs*log(nk)` do bloco D3]. A convergencia e em potencias de `1/log(nk)`; a comparacao do criterio usou a
soma exata dos blocos (secao 2.4), nao a serie.

## 9. Os quatro ramos, um a um, e o estado de execucao

| ramo | o que mede | resultado | onde |
|---|---|---|---|
| (1) | pares publicados em `k = 10^7`: quantos excedem um terco do erro do nulo | 0 de 4 excedem; **nao disparou** [relato: linha `RAMO 1 nao disparou` de `contagem_saida.txt`] | secao 5 |
| (2) | pares novos em `k = 10^6`: discriminantes, e quantos excedem | 4 de 4 discriminantes, 0 excedem; **nao disparou**, sem falha por falta de poder [relato: linha `RAMO 2 nao disparou` de `contagem_saida.txt`] | secao 6 |
| (3) | a previsao usa contagem de primos ou coluna publicada? | **nao**, por leitura de `codigo/eprev.js`: nao ha crivo, lista de primos nem literal de tabela; as entradas sao `n`, `m`, `k`. E leitura, e cabe ao revisor conferi-la no arquivo [juizo: leitura do proprio codigo] | secoes 1 e 2 |
| (4) | `sha256` da previsao registrado antes da contagem | **sim**: registrado na secao 3 e impresso na primeira linha da saida da contagem, iguais | secoes 3 e 4 |

Sobre o ramo 3, o que o revisor deve saber para julgar: (a) quem executou tinha lido a coluna
3 antes de derivar (secao 0) — o ramo 1 sozinho nao esta protegido dessa exposicao, o ramo 2 e
os extras estao; (b) `contagem.js` contem os tres valores tabelados de `pi` do papel e le a
tabela publicada, mas ele nao produz `e_prev`: importa `eprev.js` e o chama; (c) a constante
de Euler e calculada em `eprev.js`, nao digitada.

**Estado de execucao: `passou`.** Significa apenas que nenhum ramo do criterio pre-registrado
disparou nestes oito pontos. Nao e prova, nao e claim confirmado, e nada e promovido: `C-093`
entra amarelo e sai amarelo.

**Rigor alcancado: R2** — previsao sem parametro livre, pre-registrada com digest, testada
contra nulo nos mesmos pontos, com ground truth na saida; sem validacao independente de
terceiro e sem demonstracao da troca `pi → li` (que e o teorema dos numeros primos com termo
de erro, nao derivado aqui).

## 10. Controles do papel secao 4 — quais se aplicam

- **shuffle / jitter / binning:** nao se aplicam; nao ha medida de dependencia (correlacao,
  informacao mutua, R²) nesta entrega.
- **seeds:** nao se aplica; nao ha dado sintetico nem aleatorio. A contagem e deterministica.
- **constante numerica:** aplica-se, e foi observada assim: nenhuma constante de `e_prev` foi
  escolhida por proximidade com o observado. As unicas constantes sao `γ_E` (calculada, entra
  pela integral de `{s}/s²`) e a media `1/2` de `f` (derivada na secao 2.1). `gamma(alpha)`
  nao foi comparado com tabela de constantes.
- **modelo nulo:** `1/log(nk)` medido nos mesmos oito pontos (e nos dois extras).

## 11. Limitacoes

1. **Oito pontos, uma faixa de tamanho.** `nk` entre `4·10^6` e `10^8`. Abaixo disso a
   variante do criterio nao passa na mesma barra (secao 7.3).
2. **A barra e larga para esta previsao.** Um terco do erro do nulo deixou passar uma variante
   com vies sistematico de sinal fixo (secao 7.1). O que a medicao separa com folga e
   "blocos de Kummer com `li`" de "nulo sem estrutura"; ela **nao** separa `li` de `R`.
3. **O ramo 1 nao e cego.** A coluna 3 dos pares publicados foi lida antes da derivacao.
4. **O modelo de `p <= sqrt(nk)` e heuristica.** Equidistribuicao e independencia nao foram
   demonstradas; um ponto destoa (secao 7.2).
5. **A troca `pi → li` nao e demonstrada aqui.** A concordancia e medicao; nenhum termo de erro
   foi provado, e nenhuma afirmacao assintotica (`k → ∞`) e sustentada por dez pontos.
6. **A forma `gamma(alpha)` e algebra desta entrega, sem busca de precedencia propria.** O
   portao da montagem deu zero hits **para as consultas listadas** em tres arquivos; nao houve
   busca em literatura externa (o bundle proibe rede). Nao se afirma que a formula e nova.
7. **`e_obs` dos pares novos nao tem segunda contagem por programa independente** — ha dois
   mecanismos no mesmo programa (Legendre e Kummer) e o ground truth pequeno por fatoracao.
8. **Tempo:** `6.5 s` de parede [relato: ultima linha de `contagem_saida.txt`], uma sessao, maquina compartilhada com outras agendas; nao e base de
   custo para ninguem (papel secao 5).

## 12. Transferencia — a estrutura abstrata se aplica a outra frente?

**Sim.**

- **Estrutura abstrata.** Para uma funcao aritmetica que conta primos selecionados por uma
  condicao periodica em `k/p` (carry de Kummer, digito, resto), o desvio em relacao a
  primeira ordem a tamanho finito e (i) a soma de `li` nos extremos dos blocos da condicao,
  exata a menos de `pi − li`, e (ii) a primeira ordem desse desvio e uma media de `log(N/p)`
  contra a densidade `f(t) dt/t²`, que sai em forma fechada por `∫ {s} log s ds/s²`.
- **Frentes candidatas.** (a) `Omega(C(2n,n))/pi(n)` de `MED-C093` secao 3, que converge
  devagar (lendo a tabela de la, a razao ainda esta longe do limite no ultimo degrau): os
  mesmos blocos com `li` dariam a previsao a `n` finito no lugar do "modelo" que usa
  `pi(2n)/pi(n)` medido. (b) qualquer leitura a `n` finito do item 7 de `C-093`.
- **Custo real de testar (a).** Baixo: `eprev.js` ja tem os blocos e `li`; falta somar as
  multiplicidades (`Omega` em vez de `omega`), isto e, todas as posicoes `j` com peso 1.
- **Risco de falsa analogia.** `Omega` pesa primos pequenos por multiplicidade (`v_p` ate
  `log N/log p`), entao a faixa `p <= sqrt(N)`, que aqui e correcao pequena, la pode nao ser;
  e `MED-C093` normaliza por `pi(n)` contado, nao por `log C`. Transferencia gera
  hipotese, nao prova.

## 13. Regeneracao

De dentro de `research/tarefas/T-082/outbox/` [relato: os quatro comandos abaixo foram executados nesta rodada; os pares do segundo sao os oito do contrato]:

- `node codigo/eprev.js conferir-li`
- `node codigo/eprev.js gamma --pares "2,1;5,2;3,1;10,3;4,1;7,3;20,1;50,1"` [relato: comando executado nesta rodada]
- `node codigo/contagem.js --previsao tabelas/previsao_pares_novos.json --extras tabelas/previsao_pares_extras.json --res-t080 ../bundle/arquivos/research/tarefas/T-080/outbox/resultado.md`
- `node codigo/diagnostico.js --res-t080 ../bundle/arquivos/research/tarefas/T-080/outbox/resultado.md --previsao tabelas/previsao_pares_novos.json --extras tabelas/previsao_pares_extras.json`

`eprev.js prever --saida` recusa sobrescrever arquivo existente, de proposito; para regenerar
a previsao e comparar o digest, rode sem `--saida` e redirecione para outro caminho. A
previsao e gravada com 10 algarismos significativos para que o digest nao dependa do ultimo
bit de `Math.log`.

Arquivos desta entrega: `resultado.md`, `propostas.md`, `codigo/eprev.js`,
`codigo/contagem.js`, `codigo/diagnostico.js`, `tabelas/previsao_pares_novos.json`,
`tabelas/previsao_pares_extras.json`, `tabelas/contagem_saida.txt`,
`tabelas/diagnostico_saida.txt`.
