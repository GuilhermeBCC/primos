---
id: RES-T-306
tipo_documento: operacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-11-27
atualizado_em: 2026-11-27
---

# T-306 — `ln A_n` de C-091 contra `sqrt(N) C(N)` de C-113 em `theta = (1/2,1/2)` (OP-1000) e o `1/2` do enunciado de C-091 (OP-982)

Executor: `executor-t306` (etapa 0 e etapa 1 pelo mesmo ator, como manda `agente-cientifico.md`). Autoria intelectual
das ideias e da forma fechada: Guilherme Farias Lima; `eta(1/2)` credita-se a Sarkozy 1985 e `H1*` a Sander, ambos como
ja registrados em C-113 (`[relato: C-113 e prova.md 6, nao relidos nas fontes externas nesta tarefa]`).

**Estado de execucao: `passou`** (a execucao cumpriu o criterio pre-registrado). **O criterio de morte de OP-1000
disparou na sua primeira clausula:** a identidade e definicional e vira nota. Rigor pretendido: R3 (prova curta mais
reproducao em 11 escalas e tres rotas independentes de `v_p`). Nao ha claim novo, nem promocao; a decisao e do revisor.

## 1. Onde foi procurada a definicao de `A_n`, e o que ela diz

- **Script achado.** `Glob **/06_central_binomial*` (motor: ferramenta Glob do Claude Code, sobre a arvore do
  repositorio) devolveu **um** arquivo: `research/tarefas/T-144/outbox/codigo/06_central_binomial_factorization.py`
  (`sha256` 9d157ebe2a55e96a5b6ea133bb67350f47368957e4efbbf874b3d826f5777e46, bytes brutos; T-144 `concluida`). Em
  `fontes-legadas/` o nome so aparece em prosa (REGISTRY, `P-012/PROPOSTA.md`), nao como arquivo. **Nao esta provado que
  seja byte a byte o script citado por C-091** (a copia nao tem cabecalho de proveniencia legada); e o unico com esse nome
  achado, e concorda com a prosa de `P-012` e com a linha 20 do lab. Isto e leitura, nao afirmacao de ausencia de outras copias.
- **Definicao operacional** (script, funcao `compute_central_binomial_factors`, `limit = 2n`):
  `v_p = sum_j (floor(2n/p^j) - 2 floor(n/p^j))`; `ln_A += v_p ln p` se `p <= math.sqrt(limit)`, senao `ln_B += v_p ln p`.
  Logo `ln A_n = sum_{p<=sqrt(2n)} v_p ln p` e `A_n B_n = binom(2n,n)`. Definicao em prosa de `P-012/PROPOSTA.md`
  (linha 43): "`A_n` composto exclusivamente por primos pequenos `p <= sqrt(2n)`".
- **`C(N)`** de C-113 (`evidencia.md` linha 45): `N^(-1/2) sum_{p<=sqrt N} v_p(N!/(x_1!...x_k!)) ln p`.
- Divergencia de fonte, registrada e nao silenciada: o script 06 escala por `2 sqrt(2n)` e cobre `n` de 100 a 100000; **nao**
  calcula o "1,14 em n<=3M" do dossie (ver 6).

## 2. Veredito da identidade (a) — prova em `outbox/prova.md`

`ln A_n = sqrt(N) C(N)` **exatamente**, para todo `n >= 1`, `N = 2n`, por Legendre `v_p(N!/(n!)^2) = v_p(binom(2n,n))`
e coincidencia dos conjuntos `p <= sqrt(2n)` e `p <= sqrt(N)`. Diferenca exata: **0**; ordem: nenhuma (nao e `o(1)`
nem `O(1)`: e nula). A clausula 2 do criterio de morte (`diferenca ~ c sqrt(n)`) **nao** dispara, pois nao ha diferenca.

## 3. Medicao (b) — `outbox/codigo/t306-medicao.js`

Comando: `node research/tarefas/T-306/outbox/codigo/t306-medicao.js` (node v26.7.0, win32). Saida:
`outbox/tabelas/t306-medicao.saida.txt` (`sha256` 62343d09183b7547405fdd6225569fbf7cef21471ff1aac016c52fadf7c023dc,
convencao LF; o script e o arquivo gerado com `\n`). Contagem de `v_p` em inteiros (`Number` com `floor` por `(a - a%b)/b`,
exato para `a < 2^53`; `2n <= 8e15`), tres rotas: L (Legendre direto, def. do script 06), F (Legendre de fatoriais, def. de
C-113), K (Kummer, vai-uns de `n+n` na base `p`). `ln` em ponto flutuante com soma de Neumaier; o `0.00e+0` da coluna
de diferenca e igualdade exata dos `v_p` inteiros, nao coincidencia de ponto flutuante.

**Ground truth (no output, antes de medir):** `pi(10^6) = 78498` e `pi(10^7) = 664579` conferem; `binom(2n,n)` exato em
BigInt, `n = 1..400`: as tres rotas de `v_p` e a fatoracao completa conferem (linha `GT binom exato BigInt` do output; falhas
= 0); `n = 10`: `binom(20,10) = 184756`, `A_10 = 4`. O ancoramento exercita a equivalencia das formulas de `v_p` e dos
conjuntos de primos; **nao** exercita o limite `C(N) -> C_inf` (mover a constante nao mudaria estas conferencias).

`C_inf = 1/2 - zeta(1/2)(sqrt2 - 1) = 1.1048986434` (`t306-op982.js`, ver 4). Colunas: `n`; `isqrt(2n)`; `ln A_n`
(rota L, def. 06); `sqrt(N) C(N)` (rota F, def. C-113); `ln A_n - sqrt(N) C(N)`; `ln A_n/sqrt(2n)`;
`(ln A_n - sqrt(2n) C_inf)/sqrt(2n) = C(N) - C_inf`.

| n | isqrt(2n) | ln A_n | sqrt(N) C(N) | diferenca | ln A_n / sqrt(2n) | C(N) - C_inf |
|---|--:|--:|--:|--:|--:|--:|
| 1e+3 | 44 | 42.529106168 | 42.529106168 | 0.00e+0 | 0.9509797 | -0.1539189 |
| 1e+4 | 141 | 175.751718209 | 175.751718209 | 0.00e+0 | 1.2427523 | 0.1378537 |
| 1e+5 | 447 | 517.173715369 | 517.173715369 | 0.00e+0 | 1.1564356 | 0.0515369 |
| 1e+6 | 1414 | 1468.844824306 | 1468.844824306 | 0.00e+0 | 1.0386301 | -0.0662685 |
| 3e+6 | 2449 | 2738.395851339 | 2738.395851339 | 0.00e+0 | 1.1179454 | 0.0130468 |
| 1e+8 | 14142 | 15951.926727339 | 15951.926727339 | 0.00e+0 | 1.1279716 | 0.0230729 |
| 1e+10 | 141421 | 157007.731560629 | 157007.731560629 | 0.00e+0 | 1.1102123 | 0.0053137 |
| 1e+12 | 1414213 | 1567745.165830118 | 1567745.165830118 | 0.00e+0 | 1.1085632 | 0.0036646 |
| 1e+14 | 14142135 | 15657583.158659108 | 15657583.158659108 | 0.00e+0 | 1.1071583 | 0.0022597 |
| 1e+15 | 44721359 | 49472220.327141039 | 49472220.327141039 | 0.00e+0 | 1.1062325 | 0.0013338 |
| 4e+15 | 89442719 | 98918772.356496468 | 98918772.356496468 | 0.00e+0 | 1.1059455 | 0.0010469 |

Colunas de contagem do output (`#p onde L!=F`, `#p onde L!=K`, `p divergentes do conjunto`): **0 em todas as 11 linhas**.

Pergunta pedida, "a diferenca e `o(sqrt n)`, `O(1)` ou `c sqrt n`?": a diferenca `ln A_n - sqrt(2n) C(2n)` e **identicamente
0**. A diferenca para o **limite** (outra quantidade) `ln A_n - sqrt(2n) C_inf`, dividida por `sqrt(2n)`, e a ultima coluna: positiva e decrescente de
`n = 1e8` em diante (0.0230729 em `1e8`, 0.0010469 em `4e15`); `n = 1e3 .. 1e6` oscila de sinal. Leitura: **numericamente `o(sqrt n)`**
(compatível com `C(N) -> C_inf`), sem constante `c > 0` a emergir; isto e medicao, nao prova do limite, que continua condicional (C-113).

## 4. OP-982 (c) — `outbox/codigo/t306-op982.js`

Comando: `node research/tarefas/T-306/outbox/codigo/t306-op982.js`; saida: `outbox/tabelas/t306-op982.saida.txt`
(`sha256` e52bb253c5e8d44db7ab4a64d5f353623412db60d3ebdd7e4b63963e7e870f04, LF). `zeta(1/2)` por duas rotas independentes
(Euler-Maclaurin com `N = 30` e `60`; Borwein `n = 30` sobre `eta`), concordando em `6.00e-15` entre si e com o valor
da tarefa (`-1,4603545088`) em `6.22e-15`:

- `zeta(1/2) = -1.4603545088096`; `1 - sqrt2 = -0.4142135623731`
- `(1 - sqrt2) zeta(1/2) = 0.6048986434216` (e o `eta(1/2)` de Dirichlet; Borwein direto: `0.6048986434216`)
- `1/2 + (1 - sqrt2) zeta(1/2) = 1.1048986434216`; `1,1048986 - (1-sqrt2) zeta(1/2) = 0.4999999566`

**OP-982 nao morre**: `|0.6048986 - 1.1048986| = 0.5000000`, logo `(1-sqrt2) zeta(1/2) != 1,1048986`; confirma o defeito
registrado em OP-982 (o produto vale `0.6048986`, nao `1,1048986`).

**Linha exata do enunciado** (`grep -n "1.1048986" research/evidencias/brain/C-091/evidencia.md`, GNU grep 3.0, sobre a
copia congelada no bundle, `sha256` 35420c9b228fdc5f0cee145430db59c1ca55a306c8ee21f7780be605df22b15d, identica ao disco
em `cmp`), **linha 29**:
`ruído exato $C = \tfrac12+\eta(\tfrac12) = (1-\sqrt2)\zeta(\tfrac12) = 1.1048986$`. Controle positivo: o mesmo `grep` acha
tambem as linhas 53, 54, 60, 66, 71 e 81 do mesmo arquivo, onde o numero aparece em notas de T-288/T-290 (a linha 53 ja da a forma
correta).

**Frase de correcao proposta:** `ruído exato $C = \tfrac12+\eta(\tfrac12) = \tfrac12+(1-\sqrt2)\zeta(\tfrac12) = 1.1048986$`
(a segunda igualdade perdia o termo `1/2`). **Onde vai:** C-091 esta em fase `preparada` (`propriedade.md`: autoritativo
`fontes-legadas/brain/REGISTRY.md`, `sha256` c11f467a...); o dossie em `research/evidencias/brain/C-091/` e equivalente nao
autoritativo, entao a correcao do enunciado legado nao e aplicavel enquanto a fase nao mudar, e a nota datada vai no dossie
(do `revisor-integrador`, como as de T-288/T-290). Esta tarefa nao escreve la.

## 5. Leitura alternativa de `B_n` (desambiguacao)

A prosa de `P-012` descreve `B_n` como "`prod_{sqrt(2n) < p <= 2n} p`" (primos squarefree). Lido literalmente, `ln A' = ln
binom - [theta(2n) - theta(sqrt 2n)]` e **negativo** em todas as 5 escalas medidas (de -520.4611 em `n = 1e3` a
-6128518.9400 em `n = 1e7`; segunda tabela do output), incompativel com `A_n >= 1` e `ln A_n ~ C sqrt(2n)`. A unica leitura
coerente e a do script (`B_n = prod p^{v_p}` para `p > sqrt(2n)`, e ai `v_p = 1`, pois `p^2 > 2n`).

## 6. Anomalias (nao limpas)

1. **O "1,14 em n <= 3M" do dossie nao tem comando.** `ln A_n/sqrt(2n)` em `n = 3e6` vale `1.1179454` (3e+6 acima), e a
   sequencia oscila (0.9509797 a 1.2427523 entre `1e3` e `1e6`); nao ha `n` que de 1,14 nas escalas medidas, nem o script
   06 (que nao passa de `n = 1e5`) o produz. A origem desse 1,14 (media, maximo, faixa) e **nao-verificada**; proposta
   de registro em `propostas.md`. Nao afeta o veredito (a identidade vale `n` a `n`).
2. A tarefa dizia "`B_n` do script"; a copia achada esta em `T-144/outbox/codigo/`, nao em `fontes-legadas/` (ver 1).

## 7. Limitacoes

- O teorema e definicional: depende de a definicao lida valer como a de C-091 (ver o ressalva de proveniencia em 1).
- Nao prova nem refuta `C(N) -> C_inf`; transfere a condicionalidade de C-113 a `ln A_n/sqrt(2n)`.
- Float so em `ln` e em `Math.sqrt` de exibicao; o conjunto de primos e as contagens sao inteiras.
- Lido apenas o bundle; uma unica verificacao fora dele (`cmp` do dossie congelado contra o disco, para provar que o bundle nao divergiu).

## 8. A estrutura abstrata se aplica a outra frente?

`nao`: o resultado e uma identidade definicional entre dois nomes da mesma soma sobre `p <= sqrt(N)`; nao ha estrutura a transferir.

## Artefatos (`sha256`, bytes brutos; arquivos LF)

- `outbox/codigo/t306-medicao.js`: b552364b907b5b5a8fb00a2bcf66b7b63ba8476522eb0123f690c6f29425c162
- `outbox/codigo/t306-op982.js`: fdb9c182a2b2e956e8747b1bc060b2d97cd95d9678c272cf1f029d296e3d55c0
- `outbox/tabelas/t306-medicao.saida.txt`: 62343d09183b7547405fdd6225569fbf7cef21471ff1aac016c52fadf7c023dc
- `outbox/tabelas/t306-op982.saida.txt`: e52bb253c5e8d44db7ab4a64d5f353623412db60d3ebdd7e4b63963e7e870f04
