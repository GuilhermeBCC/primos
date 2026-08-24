---
id: RES-T-062
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-062
papel: agente-cientifico
ator: agente-2
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# T-062 — conferir a contagem de carries dos seis scripts de Kummer contra o coeficiente binomial exato

Todo numero deste documento vem de `outbox/verificacao-kummer.py`, cuja execucao
instrumentada autorizada nesta correcao foi feita de `research/tarefas/T-062/` com
`python outbox/verificacao-kummer.py` (saida completa transcrita na secao 9). Os numeros de
secao entre colchetes — `[1]` a `[6]` — sao as
etiquetas da propria saida do programa.

## 0. Estado de execucao e rigor

- **Estado:** `passou`. O criterio pre-registrado foi satisfeito: em **60.903** pares
  `(n,k)` comparados, **0** divergencias entre a valoracao por divisao inteira do
  `math.comb` exato e a contagem de carries. `passou` significa **apenas** isso — nao e
  teorema provado, nao e claim confirmado, e nao promove nem rebaixa nada.
- **Rigor alcancado:** **R3**. Sobe de R2 (o rigor de `T-060`, que era leitura) porque aqui
  houve execucao, com ancora de ground truth no output e controle positivo medido. Nao
  chega a R4 por dois limites declarados na secao 6: a faixa e finita (`n <= 200`), e o
  mutante do controle positivo e degenerado em `p = 2`.
- **Criterio de morte NAO acionado.** Ele pedia o menor par `(n,k)` divergente; nao existe
  par divergente na faixa. `[5]` da saida.
- **Ambiente:** Python 3.14.7 (`sys.version`, impresso pelo proprio programa), Windows,
  execucao de processo unico, sem dependencia externa — so `hashlib`, `math`, `os`, `re`,
  `sys` e `time`, todos da biblioteca padrao. O trecho `[4]` (comparacao real, 60.903 pares)
  rodou em **0,069925 s**, medido e etiquetado pelo proprio script com
  `time.perf_counter()` em volta de `compara(val_p)`.

## 1. Hipotese pre-registrada

- **Hipotese:** se o laco de carries dos scripts do lab implementa corretamente o Teorema de
  Kummer, entao para todo `(n,k)` na faixa a contagem de carries de `k + (n-k)` na base `p`
  coincide com `v_p(binom(n,k))` calculada por divisao inteira do binomial exato, porque as
  duas quantidades sao a mesma pelo teorema.
- **Predicao:** ao rodar o comparador para `p` em {2,3,5} e `0 <= k <= n <= 200`,
  espera-se 0 divergencias em 20.301 pares por primo.
- **Criterio de sucesso:** apoiada se o numero de divergencias for 0 nos tres primos, **com
  o controle positivo tendo acusado divergencia na mesma rodada**.
- **Criterio de morte (verbatim do cabecalho da tarefa):** a tarefa falha se aparecer ao
  menos um par `(n,k)` em que a valoracao por divisao inteira difere da contagem de carries,
  e nesse caso o resultado e o menor par divergente e os dois valores.
- **Rigor pretendido:** R3.

**Resultado: hipotese apoiada.** Criterio de morte nao acionado.

## 2. As duas computacoes comparadas

Sao dois caminhos que nao compartilham codigo nem ideia:

| lado | funcao em `verificacao-kummer.py` | o que faz |
|---|---|---|
| (A) | `val_p_por_divisao(n,k,p)` | monta o inteiro exato `math.comb(n,k)` e divide por `p` enquanto o resto for 0, contando as divisoes. Nao usa a base `p`, nao usa Kummer, nao usa Legendre |
| (B) | `val_p(n,k,p)` | transcricao verbatim das linhas 6-22 de `12_kummer_single_carry.py`. Conta carries somando `k` e `n-k` na base `p` |

A transcricao de (B) omite apenas o comentario da linha 7 do original; nenhuma outra
alteracao. O arquivo de origem confere: `sha256` medido em `[2]` comeca em
`89aef4d7998652f2`, identico ao registrado para `LEG-EXP-12-KUMMER-SINGLE-CARRY` em
`bundle/prova-contexto.md`. Os seis arquivos conferem — medido com
`sha256sum *.py` na pasta congelada e comparado linha a linha com a tabela da prova de contexto.

O elo da transcricao agora tambem e executavel: `[2b]` extrai e normaliza o `val_p` do
proprio `__file__`, compara-o ao bloco do script 12 e ao esperado
`c57ae019a81ab0326bf8`, e aborta antes da comparacao se qualquer digest divergir.

## 3. Ground truth no output — `[1]`

Impresso pelo proprio programa, antes de qualquer outra medicao:

| ancora | `binom` | esperado | lado (A) divisao | lado (B) carries | veredito |
|---|---|---|---|---|---|
| `v_2(binom(4,2)) = v_2(6)` | 6 | 1 | 1 | 1 | OK |
| `v_5(binom(10,5)) = v_5(252)` | 252 | 0 | 0 | 0 | OK |

As duas ancoras passaram. O programa aborta com estado `erro` se qualquer uma falhar
(`return 2` em `main`), portanto a existencia das secoes seguintes na saida ja e evidencia
de que passaram.

## 4. Controle positivo — `[3]` e `[3b]`

O mesmo comparador, com uma unica mutacao no contador de carries: `if val >= p` vira
`if val > p` (`val_p_quebrado`). Ele **tem** de acusar; se nao acusasse, nenhum numero da
rodada valeria.

| primo | pares comparados | divergencias acusadas | menor par divergente | (A) divisao | (B) carries |
|---|---|---|---|---|---|
| 2 | 20.301 | 16.540 | `(n=2, k=1)` | 1 | 0 |
| 3 | 20.301 | 13.317 | `(n=3, k=1)` | 1 | 0 |
| 5 | 20.301 | 7.722 | `(n=5, k=1)` | 1 | 0 |
| **total** | **60.903** | **37.579** | — | — | — |

**O controle positivo acusou.** O comparador sabe reprovar, e reprova ja no par mais baixo
de cada primo.

Isto responde diretamente ao que `OP-118` registra — nulo entra como controle sem que
ninguem meca o poder dele. Aqui o poder foi medido, e a medicao expoe um limite do proprio
controle, reportado na secao 6.2.

## 5. A comparacao — `[4]` e `[4b]`

| primo | pares comparados | divergencias | menor par divergente |
|---|---|---|---|
| 2 | 20.301 | 0 | nenhum |
| 3 | 20.301 | 0 | nenhum |
| 5 | 20.301 | 0 | nenhum |
| **total** | **60.903** | **0** | — |

**Recomputacao da contagem de pares**, exigida pelo criterio de aceitacao 1: a faixa e
`n` de 0 a 200 e `k` de 0 a `n`, logo `sum_{n=0}^{200} (n+1) = (201 x 202)/2 = 20.301`
pares por primo, e `20.301 x 3 = 60.903` no total. O programa imprime essa mesma conta em
sua terceira linha, antes de comparar coisa alguma.

**O acordo nao esta concentrado em `v = 0`** — `[4b]`, contado sobre o lado (A):

| primo | distribuicao de `v_p` | pares com `v > 0` | valoracao maxima |
|---|---|---|---|
| 2 | `v=0`:3.761 `v=1`:3.083 `v=2`:3.311 `v=3`:3.319 `v=4`:2.840 `v=5`:2.103 `v=6`:1.310 `v=7`:574 | 16.540 de 20.301 | 7 |
| 3 | `v=0`:4.824 `v=1`:5.208 `v=2`:5.097 `v=3`:3.588 `v=4`:1.584 | 15.477 de 20.301 | 4 |
| 5 | `v=0`:6.083 `v=1`:7.150 `v=2`:5.228 `v=3`:1.840 | 14.218 de 20.301 | 3 |

Ou seja: 46.235 dos 60.903 pares tem valoracao **nao nula** (soma das tres linhas
`v > 0`), e o acordo cobre valoracoes de 0 a 7. Nao e um teste que bate porque quase tudo
vale zero dos dois lados.

## 6. Anomalias e limitacoes — reportadas antes de interpretar

### 6.1 Um numero coincide exatamente, e a coincidencia tem causa

**Esperado:** que as divergencias do controle positivo em `p = 2` (16.540) nao tivessem
relacao aritmetica com nenhum outro numero da rodada.

**Observado:** 16.540 e **exatamente** o numero de pares com `v_2 > 0` da tabela `[4b]`.

**Por que e estranho:** igualdade exata entre dois numeros de secoes independentes pede
explicacao, nao aceitacao.

**Teste que distingue bug de fenomeno, e o que ele deu:** medir a saida do proprio mutante
— `[3b]`. Em `p = 2` o mutante devolve **um unico valor distinto**, `0`, nos 20.301 pares.
A causa e aritmetica: com `p = 2` tem-se `rx, ry <= 1`; como `carry` so muda quando
`val > 2`, e `val = rx + ry + carry <= 2` enquanto `carry = 0`, o `carry` nunca sai de zero
e nenhum carry e contado. O mutante e a funcao constante zero. Logo ele diverge em
exatamente os pares com `v_2 > 0`, e a identidade nao e coincidencia nem bug do comparador.

Nao e defeito da medicao principal — e diagnostico do controle, e leva ao limite seguinte.

### 6.2 O mutante do controle positivo e degenerado em `p = 2`

Medido em `[3b]`, contando saidas distintas do mutante sobre os mesmos 20.301 pares:

| primo | saidas distintas do mutante | degenerado |
|---|---|---|
| 2 | 1 (`v=0`: 20.301) | **sim — constante** |
| 3 | 5 (`v=0`:14.200 `v=1`:4.454 `v=2`:1.350 `v=3`:270 `v=4`:27) | nao |
| 5 | 4 (`v=0`:10.767 `v=1`:6.666 `v=2`:2.448 `v=3`:420) | nao |

**O que isso custa:** em `p = 2`, o controle positivo prova que o comparador detecta um
contador que **nunca conta** — que e o alvo mais facil possivel. Nao prova que ele detectaria
um contador que conta quase certo e erra num caso raro. Em `p = 3` e `p = 5` o mutante e
genuinamente nao trivial (5 e 4 saidas distintas), e ali a demonstracao de poder e mais forte.

**O que isso nao custa:** o acordo de `[4]` nao depende do mutante. O mutante afere o
comparador, e o comparador e o mesmo codigo nos tres primos — `compara()` recebe o contador
como argumento. Um comparador que acusa 37.579 divergencias quando recebe um contador errado
e nao acusa nenhuma quando recebe o original nao esta cego.

Registrado como proposta de oportunidade em `outbox/propostas.md`, por generalizar para
alem desta tarefa: e a mesma forma de `OP-118`, aplicada a controle positivo em vez de
modelo nulo.

### 6.3 A faixa e finita e nao ha extrapolacao

`n <= 200` e `p` em {2,3,5}, porque foi o escopo declarado. Nada aqui mede `p = 7` nem
`n > 200`, e nenhuma afirmacao deste documento se estende alem da faixa rodada. O acordo
observado e consistente com o Teorema de Kummer (1852), mas **verificacao em faixa finita
nao e prova**, e este resultado nao afirma nem tenta afirmar o teorema.

### 6.4 O acordo nao remove a circularidade apontada em `RES-T-060` secao 9

Este e o limite mais importante de ler bem, e ele **nao** e resolvido pelo que foi medido.

`RES-T-060` secao 9 mediu duas coisas distintas: (i) que os textos das Rotas descrevem o lado
medido como verificacao de divisibilidade de binomiais, e (ii) que nenhum script calcula
binomial — os cinco contam carries. T-062 responde a uma pergunta e so a ela: **o laco conta
carries corretamente**, isto e, produz `v_p(binom(n,k))` na faixa medida. Logo o descompasso
de (i) e de **descricao**.

O que continua de pe: contar carries **e** Kummer. Onde o lado fechado da comparacao tambem
descende de Kummer ou de Legendre — `RES-T-060` secao 9 aponta a Rota 19 como o caso mais
apertado, com o lado fechado vindo de Legendre e o proprio documento reconhecendo na linha 39
que a identidade e derivavel de Kummer — o erro zero continua aferindo duas formulacoes
classicamente equivalentes uma contra a outra. **Confirmar que o laco esta certo torna esse
problema mais nitido, nao menor**: se os dois lados estao corretos e sao a mesma identidade,
o erro zero era garantido de antemao. Este e exatamente o genero que `OP-149` registrou para
o cross-check Legendre x carries de `T-054`.

Quem julga o efeito disso sobre os cinco vereditos de `sustenta` de `T-060` e o
`revisor-critico`, nao esta tarefa — a instrucao diz isso explicitamente e o papel secao 8
tambem.

## 7. Os cinco blocos sao o mesmo algoritmo — conferencia refeita — `[2]`

A montagem afirmou que os cinco blocos de laco dao o mesmo digest normalizado. A instrucao
permitia aceitar ou refazer; **refiz**, dentro do proprio programa entregue, para que o
numero tenha fonte regeneravel.

Metodo, implementado em `extrai_bloco()` e `normaliza()`: localiza a linha cujo `strip()` e
`while x > 0 or y > 0 or carry > 0:`, toma essa linha e todas as seguintes com indentacao
estritamente maior (linhas em branco ignoradas), e normaliza com strip + colapso de espaco
via `re.sub(r"\s+", " ", ...)` + desdobramento de `rx, ry = a, b` em duas linhas.

| script | `sha256` do arquivo (16) | linhas do bloco | `sha256` do bloco normalizado (20) |
|---|---|---|---|
| `12_kummer_single_carry.py` | `89aef4d7998652f2` | 11 | `c57ae019a81ab0326bf8` |
| `13_kummer_general_carry.py` | `ec3afd1923df7ba1` | 11 | `c57ae019a81ab0326bf8` |
| `14_kummer_row_carry.py` | `d758f6cd591a8045` | 10 | `c57ae019a81ab0326bf8` |
| `15_kummer_valuation_sum.py` | `b0fc5509b301fdba` | 10 | `c57ae019a81ab0326bf8` |
| `16_kummer_cumulative_valuation.py` | `6557425506267779` | 10 | `c57ae019a81ab0326bf8` |
| `17_kummer_asymptotic_valuation.py` | `3ffa442a03b92358` | — sem laco | — |

Cinco blocos extraidos, **um** digest distinto — e o prefixo bate com o que a montagem havia
medido (`c57ae019a81ab0326bf8`). A diferenca de 11 contra 10 linhas e a atribuicao em tupla,
que a normalizacao desdobra.

**Alcance exato desta linha, e ele e estreito:** isto e afirmacao sobre o **texto** dos cinco
blocos, nao sobre o comportamento dos cinco scripts. O que foi **executado** foi a transcricao
do bloco de `12`. Os outros quatro scripts **nao foram executados** nesta tarefa; o que os
alcanca e a identidade textual do bloco, medida acima.

## 8. `17_kummer_asymptotic_valuation.py` — nao comparavel

Declarado explicitamente, como pede o criterio de aceitacao 5. Medido em `[2]`: o arquivo tem
**0** ocorrencias da string `carries`, e `extrai_bloco()` devolve `None` — nao existe o laco.
Ele avalia apenas a forma fechada `get_cumulative_valuation_sum_expected`.

**Ele nao conta carries, nao foi comparado, e nao entra como sexto acordo.** Os acordos
medidos sao 60.903 pares contra **um** laco, com identidade textual estendendo a leitura a
cinco blocos. Nao a seis.

## 9. Saida integral do programa

Transcrita verbatim da execucao instrumentada autorizada descrita na secao 0. Regenerar com
`python outbox/verificacao-kummer.py` a partir de `research/tarefas/T-062/`.

```txt
=== T-062: valoracao por divisao inteira x contagem de carries ===
Python 3.14.7
faixa: p em {2,3,5}, n de 0 a 200, k de 0 a n (todos os pares)
pares esperados por primo = (200+1)(200+2)/2 = 20301 ; total = 60903

[1] GROUND TRUTH -- ancoras conferidas pelo proprio programa
    v_2(binom(4,2)) = v_2(6)     binom = 6    esperado = 1  divisao = 1  carries = 1  -> OK
    v_5(binom(10,5)) = v_5(252)  binom = 252  esperado = 0  divisao = 0  carries = 0  -> OK
    ancoras: TODAS OK

[2] BLOCOS DE LACO -- sao os cinco o mesmo algoritmo?
    extracao por indentacao a partir de: while x > 0 or y > 0 or carry > 0:
    normalizacao: strip + colapso de espaco + desdobra 'rx, ry = a, b'
    12_kummer_single_carry.py              sha256(arq) = 89aef4d7998652f2  linhas do bloco = 11  sha256(bloco norm) = c57ae019a81ab0326bf8
    13_kummer_general_carry.py             sha256(arq) = ec3afd1923df7ba1  linhas do bloco = 11  sha256(bloco norm) = c57ae019a81ab0326bf8
    14_kummer_row_carry.py                 sha256(arq) = d758f6cd591a8045  linhas do bloco = 10  sha256(bloco norm) = c57ae019a81ab0326bf8
    15_kummer_valuation_sum.py             sha256(arq) = b0fc5509b301fdba  linhas do bloco = 10  sha256(bloco norm) = c57ae019a81ab0326bf8
    16_kummer_cumulative_valuation.py      sha256(arq) = 6557425506267779  linhas do bloco = 10  sha256(bloco norm) = c57ae019a81ab0326bf8
    17_kummer_asymptotic_valuation.py      sha256(arq) = 3ffa442a03b92358  ocorrencias de 'carries' = 0
        -> SEM laco de carries: NAO COMPARAVEL
    blocos extraidos: 5   digests distintos: 1
    -> os 5 blocos sao textualmente o MESMO algoritmo apos normalizacao.
       verificar um verifica os 5, quanto ao texto.

[2b] ELO DA TRANSCRICAO -- val_p deste artefato x script 12
    digest esperado              = c57ae019a81ab0326bf8
    digest val_p deste artefato  = c57ae019a81ab0326bf8
    digest script 12             = c57ae019a81ab0326bf8
    elo da transcricao: OK

[3] CONTROLE POSITIVO -- o comparador sabe reprovar?
    mesmo comparador, contador mutado: 'if val >= p' -> 'if val > p'
    p = 2: pares comparados = 20301   divergencias = 16540   menor par divergente = (n=2, k=1): divisao = 1, carries = 0
    p = 3: pares comparados = 20301   divergencias = 13317   menor par divergente = (n=3, k=1): divisao = 1, carries = 0
    p = 5: pares comparados = 20301   divergencias =  7722   menor par divergente = (n=5, k=1): divisao = 1, carries = 0
    total: 60903 pares, 37579 divergencias  [controle positivo]

    -> o comparador acusa. Ele sabe reprovar.

[3b] PODER DO PROPRIO MUTANTE -- o controle e degenerado em algum primo?
     um mutante que devolve sempre a mesma coisa acusa muito e prova pouco.
     p = 2: saidas distintas do mutante = 1  [v=0:20301]  degenerado: SIM -- constante
     p = 3: saidas distintas do mutante = 5  [v=0:14200 v=1:4454 v=2:1350 v=3:270 v=4:27]  degenerado: nao
     p = 5: saidas distintas do mutante = 4  [v=0:10767 v=1:6666 v=2:2448 v=3:420]  degenerado: nao

[4] COMPARACAO REAL -- val_p verbatim de 12_kummer_single_carry.py
    p = 2: pares comparados = 20301   divergencias =     0   menor par divergente = nenhum
    p = 3: pares comparados = 20301   divergencias =     0   menor par divergente = nenhum
    p = 5: pares comparados = 20301   divergencias =     0   menor par divergente = nenhum
    total: 60903 pares, 0 divergencias  [comparacao real]

    tempo_compara_val_p = 0.069925 s  [time.perf_counter]

[4b] DISTRIBUICAO DA VALORACAO -- o acordo esta concentrado em v=0?
     contado sobre o lado (A), divisao inteira de math.comb, mesma faixa
     p = 2: v=0:3761 v=1:3083 v=2:3311 v=3:3319 v=4:2840 v=5:2103 v=6:1310 v=7:574
            pares com v > 0 = 16540 de 20301 ; valoracao maxima = 7
     p = 3: v=0:4824 v=1:5208 v=2:5097 v=3:3588 v=4:1584
            pares com v > 0 = 15477 de 20301 ; valoracao maxima = 4
     p = 5: v=0:6083 v=1:7150 v=2:5228 v=3:1840
            pares com v > 0 = 14218 de 20301 ; valoracao maxima = 3

[5] VEREDITO DO CRITERIO DE MORTE
    nenhum par divergente em 60903 comparacoes.
    ESTADO: passou

[6] NAO COMPARADO
    17_kummer_asymptotic_valuation.py: 0 ocorrencias de 'carries', sem laco.
    Nao conta carries; nao e comparavel e nao entra como acordo.
```

## 10. Criterios de aceitacao — conferencia item a item

| # | criterio | onde | atendido |
|---|---|---|---|
| 1 | numero de pares por primo, recomputavel da faixa | secao 5, com a conta `(201 x 202)/2 = 20.301` | sim |
| 2 | veredito entre os quatro, com rigor | secao 0: `passou`, R3 | sim |
| 3 | ancora de ground truth no output do programa | secao 3 e `[1]` da saida | sim |
| 4 | controle positivo no output, acusando divergencia | secao 4 e `[3]`: 37.579 divergencias | sim |
| 5 | `17` declarado nao comparavel, nao como sexto acordo | secao 8 e `[6]` | sim |
| 6 | todo numero nomeia o script, e o script esta na outbox | `outbox/verificacao-kummer.py` | sim |

## 11. Fora de escopo — nao feito, deliberadamente

- julgar se as Rotas 16 a 21 descrevem bem o metodo (foi `T-060`);
- promover ou rebaixar qualquer claim, inclusive `C-093`, que a montagem registra como
  amarelo sub-R3 e cujo artefato citado, `16_kummer_cumulative_valuation.py`, esta entre os
  seis. **Nada aqui promove `C-093`**: conferencia interna de um laco nao e novidade, e a
  propria auditoria `P-012` ja atribui os itens ao Teorema de Kummer (1852) e a Legendre;
- reescrever qualquer script — nenhum arquivo fora de `outbox/` foi tocado;
- tocar em `obsidian/` — nada foi escrito ali;
- executar os scripts `13` a `17` (so o bloco de `12` foi transcrito e rodado);
- conferir as saidas CSV publicadas, excluidas do bundle por decisao da montagem.

## 12. Registro dos dois consertos

### 12.1 Frase de tempo e T-064

- **Escolha:** instrumentar, porque esta opcao fecha o conserto inteiramente nos dois
  artefatos autorizados da outbox. A alternativa de remover exigiria editar T-064 fora da
  outbox desta tarefa.
- **Resultado antes:** «0,092 s medido com `time.perf_counter()`», sem `perf_counter` no
  artefato; a contagem equivalente disponível no PowerShell,
  `(Select-String -SimpleMatch 'perf_counter').Count`, devolveu `0` antes da edicao.
- **Resultado depois:** «0,069925 s», produzido pela unica execucao autorizada, com a
  etiqueta `tempo_compara_val_p = 0.069925 s [time.perf_counter]` na saida.
- **T-064 antes:** «o trecho de comparacao de T-062 roda em 0,092 s medido com
  `time.perf_counter()`».
- **T-064 depois:** texto preservado, pois a opcao escolhida foi instrumentar. Lendo a
  tarefa congelada, o numero sustenta apenas a justificativa qualitativa de que estender a
  faixa e barato; `0,069925 s` e menor que o valor anterior e mantém essa justificativa.

### 12.2 Digest do `val_p`

- **Antes:** `etapa_digests()` comparava somente os seis scripts congelados e o elo com a
  transcricao própria era prosa.
- **Depois:** `[2b]` extrai o bloco do próprio `__file__`, compara os digests completos e
  também exige o prefixo esperado. A execução produziu `c57ae019a81ab0326bf8` para o
  `val_p` da outbox e para o script 12, com `elo da transcricao: OK`; divergência retorna
  estado `erro` antes de medir os pares.

Os **60.903 pares** e as **0 divergencias** permanecem inalterados. Nenhuma pesquisa nova,
promoção, reclassificação de claim ou mudança em RC-T-062 foi feita.
