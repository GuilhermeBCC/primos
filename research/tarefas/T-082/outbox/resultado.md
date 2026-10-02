---
id: T-082-resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-082
papel: agente-cientifico
ator: agente-3
estado_execucao: inconclusivo
rigor_alcancado: R0
criado_em: 2026-10-02
atualizado_em: 2026-10-02
---

# T-082 — resultado

> **Leitura do cabecalho enquanto a execucao esta em curso.** `estado_execucao` e
> `rigor_alcancado` nascem `inconclusivo` e `R0` e so sao preenchidos na secao 9, depois da
> contagem. As secoes 0, 1 e 2 foram escritas **antes** de existir qualquer codigo; a secao 3
> (pre-registro) foi escrita **antes** de existir o programa de contagem.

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
