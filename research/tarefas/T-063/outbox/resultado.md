---
id: RES-T-063
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-063
papel: agente-cientifico
ator: agente-3
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# T-063 — instrumentar a Rota 21 com a lei de erro analitica e uma media empirica de fato contada

## 0. Estado de execucao e rigor

- **Estado:** `passou`. `passou` aqui significa **apenas** que o criterio pre-registrado foi
  satisfeito. Nao e teorema provado, nao e claim confirmado, e **nao promove nem rebaixa
  `C-093`**.
- **Rigor alcancado:** R3. Sobe de R2 porque a afirmacao central vem de codigo **rodado**, com
  cinco portoes de ground truth no proprio output, dois metodos independentes concordando, e
  comparacao em racionais exatos (nao em float). Nao vai a R4 porque a faixa de `p=5` ficou
  **abaixo** da faixa que o script `17` declara (secao 3), e porque o que a medicao testa nao e
  o que o titulo da tarefa sugere (secao 6 — e o achado mais importante deste documento).
- **Criterio de morte:** **nao acionado**, nos dois bracos.
  - braco 1 (divergencia): **0 divergencias** em 33 pares `(p,m)` enumerados, comparados em
    racionais exatos. Nenhuma media contada divergiu da forma fechada em nenhum `(p,m)`
    alcancado.
  - braco 2 (faixa curta demais para separar decaimentos): a faixa **separa**. As quatro
    familias rivais avaliadas foram todas excluidas, com desvio relativo maximo entre
    `8,485e-02` e `2,562e+02` (secao 5). A ressalva de poder esta na secao 5.2 e ela e real.

## 1. Hipotese pre-registrada

Escrita antes de rodar qualquer codigo.

- **Hipotese:** se `mu_p(p^m)` for obtida por contagem exaustiva de carries sobre os pares
  `(n,k)` com `n < p^m`, entao o erro `mu_p(p^m) - (m/2 - 1/2 - 1/(p-1))` coincide com
  `(p+1)/((p-1)(p^m+1))`, **porque** pelo Teorema de Kummer `v_p(C(n,k))` e o numero de carries
  de `k + (n-k)` na base `p`, e a forma fechada da Rota 20 e uma afirmacao sobre o total desses
  carries.
- **Predicao:** para cada `(p,m)` alcancado, a diferenca em **racionais exatos** e `0`.
- **Criterio de sucesso:** apoiada se a diferenca exata for `0` em todos os `(p,m)` alcancados.
- **Criterio de morte:** o herdado de `tarefa.md`, reproduzido na secao 0. **Nao o
  reinterpretei depois do resultado.**
- **Rigor pretendido:** R3.

## 2. Metodo de busca, por arquivo (criterio de aceitacao 6)

`OP-147` (congelada no bundle) mediu 40% de perda em varredura por lista de grafias. As fontes
sao pequenas, entao a decisao foi **leitura integral**, e `grep` so como confirmacao, com
padrao publicado.

| arquivo | metodo | o que foi lido |
|---|---|---|
| `21_Rota_...Escala_Asintotica_Valoracao_Kummer.md` (85 linhas) | leitura integral | inteiro |
| `20_Rota_...Valoracao_Acumulada_Kummer.md` (96 linhas) | leitura integral | inteiro |
| `experiments/17_kummer_asymptotic_valuation.py` (103 linhas) | leitura integral | inteiro |
| `experiments/16_kummer_cumulative_valuation.py` (125 linhas) | leitura integral | inteiro |
| `outputs/csv/kummer_cumulative_valuation.csv` (24 linhas) | leitura integral | inteiro |
| `outputs/csv/kummer_asymptotic_valuation.csv` (34 linhas) | leitura integral | inteiro |
| `OP-160`, `RC-T-060`, `RES-T-060` secoes 7 e 8 | leitura integral / por secao | ver secao 6 |

**Integridade do bundle, conferida antes de tocar em dado** (papel secao 1). Rodei sobre
`bundle/prova-contexto.md` um verificador de sha256 e bytes das 45 fontes incorporadas:
`45 linhas, 45 conferem, 0 divergem, 0 ausentes`. Nenhum digest do bundle esta quebrado.

## 3. Faixa alcancada, e o motivo de cada teto (criterio de aceitacao 3)

**Esta e faixa parcial, e esta declarada como parcial.**

| `p` | `m` maximo **enumerado** | linhas `p^m` | pares `(n,k)` enumerados | tempo | faixa da Rota 20 | faixa que `17` linha 32 declara |
|---|---:|---:|---:|---:|---:|---:|
| 2 | **16** | 65 536 | 2 147 516 416 | 530,6 s | 9 | 15 |
| 3 | **10** | 59 049 | 1 743 421 725 | 297,1 s | 6 | 10 |
| 5 | **7** | 78 125 | 3 051 796 875 | 393,6 s | 5 | **8** |

Total enumerado: **6 942 735 016 pares `(n,k)`** em **1 221,4 s** de contagem.

**Motivo do teto: tempo, e a decisao de parar e minha.** O custo cresce como `p^(2m)/2`. A taxa
medida foi de 4,0e6 a 7,8e6 pares/s (razao dos numeros da tabela acima). O proximo degrau de
cada primo custaria, na mesma maquina: `p=2, m=17` ~ 8,6e9 pares (~35 min); `p=3, m=11` ~ 1,6e10
(~60 min); **`p=5, m=8` ~ 7,6e10 (~4 h)**. Parei em ~20 min de contagem.

**A fronteira que tenho de declarar (instrucoes secao 4):** `p=5` ficou em `m=7`, **um degrau
abaixo** do `m=8` que `17` linha 32 declara. Para `p=5`, portanto, **a faixa que `17` publica
nao foi coberta pela enumeracao**. Para `p=2` a enumeracao passou de 15 para 16, e para `p=3`
alcancou exatamente o 10 declarado.

**Metodo secundario, declarado como secundario (instrucoes secao 4).** A identidade de Legendre
`carries(x,y) = (s_p(x) + s_p(y) - s_p(x+y))/(p-1)`, somada por linha via prefixo de somas de
digitos, custa `O(p^m)` em vez de `O(p^(2m))`. **Isso e recorrencia sobre digitos, nao
enumeracao**, e por isso nao substitui o primario. Ela alcanca `p=2, m<=22`; `p=3, m<=14`;
`p=5, m<=10` em 0,2 a 0,6 s por primo — cobrindo, para os tres primos, a faixa inteira que `17`
declara e indo alem dela. **Diferenca exata `0` em todos os 46 pontos**, e **0 divergencias
contra a enumeracao em `T_p(p^m)` em toda a faixa comum** (`p=2` m=1..16, `p=3` m=1..10, `p=5`
m=1..7). O `m=8` de `p=5` esta coberto **por este metodo secundario e por nenhum outro**.

## 4. Ground truth — cinco portoes, no output do programa (papel secao 3)

Nenhum resultado deste documento vale se algum tivesse falhado. Saida verbatim de
`outbox/contagem-carries.py`:

```
[PORTAO 1] carries contra fatoracao de C(n,k), p em [2, 3, 5], n<=60: 5673 coeficientes, 0 divergencias
[PORTAO 2] enumeracao vetorizada contra escalar, p em [2, 3, 5], n<400: 1200 linhas, 0 divergencias
[PORTAO 3] Legendre (secundario) contra enumeracao (primario), p em [2, 3, 5], n<2000: 0 divergencias
[PORTAO 4] CSV congelado do script 16 (Observed_Cumulative): 23 linhas comparadas, 0 divergencias, 0 fora da faixa medida
[PORTAO 5] mu publicados na Rota 21 linhas 69-73: 4 valores comparados, 0 divergencias
PORTOES: TODOS PASSARAM
```

O **portao 1 e o mais forte e o unico que nao depende de nenhuma Rota**: fatora `C(n,k)` de
fato (`math.comb`, divisao sucessiva por `p`) e compara o expoente `p`-adico com o numero de
carries contado. E o Teorema de Kummer (1852) usado como tabela conhecida — o mesmo teorema que
a auditoria `P-012` de `REGISTRY.md` linha 208 nomeia como conhecido para os itens 1 e 2 de
`C-093`. Se a contagem de carries estivesse errada, ele quebra antes de qualquer outra coisa.

O **portao 4** e a corroboracao de proveniencia que a instrucao 3.2 pede, **nao** substituto da
contagem: as 23 linhas de `Observed_Cumulative` do CSV congelado do script `16` reproduzem
exatamente a minha contagem independente. A ressalva de `OP-153` (nenhum bundle diz de qual
versao do produtor o numero saiu) continua valendo — por isso ele e portao 4 e nao portao 1.

## 5. A decisao, par a par (criterio de aceitacao 1 e 2)

`outbox/contagem-carries.csv` tem 79 linhas: 33 do metodo primario (enumeracao) e 46 do
secundario. Colunas: `mu_contada`, `termo_linear`, `erro_observado`, `epsilon_rota21`,
`diferenca_exata` — todas em racionais exatos, mais a coluna float de cada uma.
`outbox/contagem-carries.py` nao importa nem reimplementa a forma fechada da Rota 20 no lado
medido: as unicas rotinas do lado medido sao `carries_scalar`, `row_sum_scalar` e
`row_sums_enumerated`, e nenhuma delas contem `(m-1)*(p**m+1)`.

**Resultado, metodo primario (enumeracao), amostra nos extremos de cada primo:**

| `p` | `m` | pares `(n,k)` | `T_p(p^m)` contado | `mu` contada | erro observado | `(p+1)/((p-1)(p^m+1))` | diferenca exata |
|---|---:|---:|---:|---|---|---|---|
| 2 | 1 | 3 | 0 | `0` | `1` | `1` | **0** |
| 2 | 9 | 131 328 | 394 752 | `514/171` | `1/171` | `1/171` | **0** |
| 2 | 16 | 2 147 516 416 | 13 958 955 008 | `851987/131074` | `3/65537` | `3/65537` | **0** |
| 3 | 1 | 6 | 0 | `0` | `1/2` | `1/2` | **0** |
| 3 | 6 | 266 085 | 532 899 | `731/365` | `1/365` | `1/365` | **0** |
| 3 | 10 | 1 743 421 725 | 6 973 745 949 | `118101/29525` | `1/29525` | `1/29525` | **0** |
| 5 | 1 | 15 | 0 | `0` | `1/4` | `1/4` | **0** |
| 5 | 5 | 4 884 375 | 8 550 000 | `912/521` | `1/2084` | `1/2084` | **0** |
| 5 | 7 | 3 051 796 875 | 8 392 500 000 | `35808/13021` | `1/52084` | `1/52084` | **0** |

Os 33 pontos estao no CSV. **Zero diferencas nao nulas, em racionais exatos, nos 33 pontos
enumerados e nos 46 pontos do metodo secundario.**

### 5.1 Tolerancia de float, declarada — e por que a minha nao e o teste

A tarefa pede "dentro do limite de float". Fiz as duas comparacoes, e **as duas dizem coisas
diferentes**:

- **Racionais exatos (o teste que decide).** `mu = 2T/(p^m(p^m+1))` e razao de inteiros exatos,
  e `epsilon` tambem. A comparacao e `Fraction == Fraction`, tolerancia **zero**, sem escolha
  de limiar. Sensibilidade: a diferenca exata vale `(T_contado - T_Rota20) / (p^m(p^m+1)/2)`,
  entao **um unico carry contado a mais ou a menos** em `p=2, m=16` produziria diferenca
  `1/2 147 516 416 = 4,66e-10 != 0`. O teste enxerga um erro de um carry em 2,1e9 pares.
- **Float (informativo, e degenerado no meu caso).** A coluna `diferenca_float` do meu CSV e
  `0,000e+00` em todos os 33 pontos, com tolerancia declarada
  `4 * eps_maquina * max|erro| = 8,882e-16` (`p=2`). **Isso nao e informacao independente:**
  `erro` e `epsilon` sao a *mesma* `Fraction`, logo `float()` das duas devolve o mesmo bit. O
  zero em float e consequencia do zero exato, nao confirmacao dele. Registro isso porque
  apresenta-lo como segunda evidencia seria exatamente o genero que `OP-160` mede.

O teste de float **com** conteudo esta na secao 7.1.

### 5.2 Modelo nulo — o que a faixa exclui e o que ela nao exclui (criterio de aceitacao 4)

Exigido pela instrucao secao 5. Cada familia recebeu o **melhor ajuste que ela consegue**
(minimos quadrados em `log`), nos **mesmos pontos** `(p,m)` enumerados. Desvio relativo maximo
contra o erro medido:

| familia | livres | `p=2` (m=1..16) | `p=3` (m=1..10) | `p=5` (m=1..7) | veredito |
|---|---:|---:|---:|---:|---|
| **A** `(p+1)/((p-1)(p^m+1))` — a lei declarada | 0 | `0` | `0` | `0` | **nao excluida** |
| **B** `c*p^-m` | 1 | 4,207e-01 | 2,749e-01 | 1,610e-01 | **excluida** |
| **C** `c*q^-m`, `q` ajustado | 2 | 2,566e-01 | 1,574e-01 | 8,485e-02 | **excluida** |
| **D** `c*m^-a` (lei de potencia) | 2 | 1,030e+01 | 4,229e+00 | 2,668e+00 | **excluida** |
| **E** `c*p^-2m` | 1 | 2,562e+02 | 1,779e+02 | 1,441e+02 | **excluida** |

A base ajustada de **C** cai perto de `p` mas nao nele: `q=1,967523` para `p=2`
(`|q-p|/p = 1,624e-02`), `q=2,9362257` para `p=3` (`2,126e-02`), `q=4,888252` para `p=5`
(`2,235e-02`). **A classe `O(p^-m)` esta confirmada; a familia geometrica pura nao reproduz os
pontos.**

**O poder da faixa, medido e nao suposto (`OP-118`).** `OP-118` mede que um nulo entra como
controle sem que ninguem confira se ele *podia* rejeitar. A rival mais proxima de **A** e
**B** com `c = (p+1)/(p-1)`, que e o limite assintotico exato de **A**. A separacao relativa
`|A-B|/A` por ponto:

| `p` | separacao em `m=1` | separacao no topo da faixa |
|---|---:|---:|
| 2 | 5,000e-01 | 1,526e-05 (`m=16`) |
| 3 | 3,333e-01 | 1,694e-05 (`m=10`) |
| 5 | 2,000e-01 | 1,280e-05 (`m=7`) |

**A leitura, e ela limita o resultado:** a exclusao de **B** vem quase toda do **`m` pequeno**.
No topo de cada faixa a separacao ja caiu para ~1,3e-05, e continua caindo como `p^-m`. Uma
medicao restrita ao `m` grande — que e onde o custo esta e onde a palavra "assintotico" aponta
— **teria poder desprezivel** contra a geometrica pura. O que sustenta a forma exata da lei e o
regime de bloco pequeno, nao o assintotico. Isso nao esta dito em lugar nenhum da Rota 21.

**Ressalva de status do modelo nulo, que registro para nao inflar o resultado:** como a
diferenca exata deu `0` em todos os pontos, a sequencia de erro medida **coincide** com a
expressao analitica `epsilon`. Logo a comparacao entre familias, embora feita nos pontos
medidos como a instrucao pede, e aritmetica sobre valores que resultaram iguais a uma funcao
fechada. O conteudo empirico esta em "a contagem reproduz `epsilon` exatamente"; a separacao de
familias e propriedade de `epsilon` avaliada na grade alcancada. **Se a contagem tivesse
divergido, os ajustes teriam mudado** — o teste nao era vazio a priori, mas seu poder de
discriminar familias nao e independente do primeiro resultado.

## 6. O que esta medicao **de fato** testa — o achado mais importante deste documento

`RC-T-060` Achado 1 (`maior`, `aberta`, congelado no bundle) diz, verbatim:

> qualquer script dela, salvo recontar carries do zero, sera tautologico por construcao

Recontei carries do zero. **E a consequencia que a instrucao secao 3.4 antecipou se confirma, e
eu a confirmo como identidade algebrica e nao como impressao.** Sendo `N = p^m(p^m+1)/2`:

```
erro_observado(m) - epsilon(m) = ( T_contado - T_Rota20 ) / N
```

Conferido em racionais exatos para `(p,m)` em `{2,3,5} x {1,4,9}`: o lado esquerdo com
`T = T_Rota20` da `0` nos nove casos, e com `T = T_Rota20 + 1` da exatamente `1/N` nos nove.

**Portanto: `erro_observado == epsilon` se e somente se `T_contado == T_Rota20`.** Os dois
testes tem o mesmo conteudo, sem perda e sem ganho. O que ficou testado empiricamente por estes
6,9e9 pares e a **forma fechada `T_p(p^m)` da Rota 20**; `epsilon` da Rota 21 segue por algebra
das linhas 42 a 49 do documento dela, e nao adquire lastro independente.

**O que isso muda, e o que nao muda:**

- **Nao muda** que a validacao que a Rota 21 linha 63 declara passou a existir: antes desta
  tarefa `T_contado` nao existia em faixa nenhuma alem da do script `16` (`p=2` m<=9, `p=3`
  m<=6, `p=5` m<=5). Agora existe ate `m=16 / 10 / 7`, e por metodo secundario ate `22 / 14 / 10`.
- **Muda** a leitura de que isto seja validacao *da Rota 21*. Nao e. E validacao da Rota 20,
  estendida, com a Rota 21 seguindo por identidade. **Nao promovo claim e nao rebaixo nenhum**
  — a barra e `AGENTS.md` 2.5 e quem a atravessa e o `revisor-integrador`. Registro a medicao e
  a consequencia; o julgamento de merito e do `revisor-critico`, e `OP-160` ja aponta o
  `papel_alvo` para ele.
- **Contesto uma parte** da leitura da instrucao 3.4, e declaro que e contestacao e nao
  medicao: a secao 5.2 mostra que a faixa **separa** `epsilon` de quatro familias rivais, com o
  poder concentrado em `m` pequeno. Essa separacao e conteudo sobre a **forma** de `epsilon` que
  o teste de identidade sozinho nao produz — ainda que, pela ressalva ao fim da 5.2, ela seja
  aritmetica sobre valores ja fixados pelo primeiro resultado.

## 7. Anomalia — reportada antes de interpretada (papel secao 7)

### 7.1 A coluna `Difference` do CSV congelado de `17` nao e exatamente `epsilon`

**Esperado:** o CSV que `17` produz calcula `diff = avg_val - asymp_val` (linha 43), que pela
algebra das linhas 42 a 49 da Rota 21 **e** `epsilon`. Se `epsilon` fosse recuperado sem perda,
a coluna `Difference` bateria com o racional exato ate o ultimo bit.

**Observado**, comparando as 33 linhas de `kummer_asymptotic_valuation.csv` (congelado, lido
integralmente) contra o meu `epsilon` exato:

```
33 linhas, 27 com desvio != 0, maior |desvio| absoluto 2,221e-16, maior relativo 5,607e-11
```

**Por que e estranho:** a Rota 21 linha 66 afirma, verbatim, que a discrepancia *"foi
**exatamente zero** (ou dentro do limite de maquina $10^{-16}$) para todos os casos"*. Em 27 das
33 linhas do proprio CSV, o valor **nao** e exatamente zero contra a lei analitica.

**Teste que distingue bug de fenomeno, e ele decide por fenomeno:** e cancelamento
catastrofico, nao erro de contagem. `avg_val ~ m/2` e `asymp_val ~ m/2`, e a diferenca e
`epsilon ~ p^-m`; a subtracao da linha 43 perde `~ log10(avg_val/epsilon)` digitos. Predicao:
o desvio **relativo** deve crescer como `1/epsilon`, isto e, como `p^m`. Confirmado: cresce de
`~1e-14` no `m` baixo ate `5,607e-11` em `p=5, m=8`, o ponto de menor `epsilon` do CSV.

**Confirmacao independente pelo meu proprio dado:** passei o meu `T_contado` pelo **mesmo
pipeline float das linhas 37 a 43 de `17`** e comparei com o `epsilon` exato, na faixa
enumerada:

| `p` | pontos | com desvio != 0 | maior \|desvio\| absoluto | maior relativo |
|---|---:|---:|---:|---:|
| 2 (m=1..16) | 16 | 13 | 2,221e-16 | 6,066e-13 (`m=13`) |
| 3 (m=1..10) | 10 | 8 | 1,565e-16 | 4,619e-12 (`m=10`) |
| 5 (m=1..7) | 7 | 6 | 2,140e-16 | 1,115e-11 (`m=7`) |

Mesma anatomia, com contagem que eu sei estar certa pelos cinco portoes. **Este e o teste de
float com conteudo** que a secao 5.1 prometeu: a rota float do procedimento que a Rota 21
descreve devolve `epsilon` com erro absoluto de ate `~2,2e-16`, e o erro relativo cresce como
`p^m`.

**O que isto NAO afirma.** Nao afirma que os numeros do CSV estao errados: `2,2e-16` absoluto e
compativel com o parenteses *"ou dentro do limite de maquina $10^{-16}$"* da linha 66 na leitura
absoluta, e **incompativel** com o *"exatamente zero"* da mesma linha. Nao afirma tampouco que
essa comparacao exista no artefato — `OP-160` ja mediu que ela **nao** existe; a comparacao
acima e minha, feita nesta tarefa. Nao toquei em `legacy/` (secao 8 das instrucoes).

### 7.2 Nenhuma outra anomalia

Procurei ativamente por: divergencia so numa regiao de `m` (nao ha — 79 pontos, zero
divergencias exatas), residuo com padrao (o residuo e identicamente zero), convergencia mais
rapida que a teoria preve (a razao `erro(m)/erro(m+1)` tende a `p` como a lei manda), e
simetria nao pedida. Nada a reportar.

## 8. Ambiente e benchmark (papel secao 5)

Corretude antes de tempo: os cinco portoes rodaram **antes** de qualquer numero deste documento
ser produzido.

| item | valor |
|---|---|
| runtime | CPython 3.14.7, numpy 2.4.4 |
| maquina | Intel64 Family 6 Model 186 Stepping 2, `cpu_count=12` |
| SO | Windows 11 |
| threads | default do numpy, **nenhuma flag setada** |
| entrada | deterministica e exaustiva; **nao ha seed** |
| comando | `python outbox/contagem-carries.py --max-m "2:16,3:10,5:7" --max-m-legendre "2:22,3:14,5:10"` |
| tempo | 1 221,4 s de enumeracao; 1,1 s dos tres passes secundarios |
| memoria | lotes de 4e6 pares; pico nao instrumentado |

**Sobre os controles do papel secao 4:** o piso de 20 seeds **nao se aplica** — nao ha dado
sintetico, aleatorio nem simulado aqui; a enumeracao e exaustiva e deterministica, e rodar de
novo devolve os mesmos inteiros. Os tres controles de dependencia (shuffle, jitter, binning)
**nao se aplicam** — nenhuma medida de dependencia (informacao mutua, correlacao, R²,
qui-quadrado) foi feita. O controle que o bundle exige no lugar deles e o modelo nulo da secao
5.2, e ele foi rodado.

**Sobre constante numerica (papel secao 4):** nao declaro match com nenhuma constante universal
e nao comparei valor medido contra tabela de constantes. `epsilon` e uma identidade exata com
zero parametros livres, nao um ajuste.

## 9. O que eu NAO medi (criterio de aceitacao 5)

Explicito, e nada aqui foi silenciado:

1. **`p=5, m=8` por enumeracao.** Coberto **so** pelo metodo secundario (Legendre). O custo era
   ~7,6e10 pares, ~4 h. **A faixa que `17` linha 32 declara para `p=5` nao foi coberta pela
   contagem exaustiva.**
2. **Qualquer `p` fora de `{2,3,5}`.** A tarefa fixou os tres. Nao sei se a lei se comporta
   igual em `p=7` ou em `p` grande, e nao testei.
3. **`m` alem de 16 / 10 / 7 por enumeracao** e alem de 22 / 14 / 10 por recorrencia. O
   comportamento assintotico verdadeiro (`m -> infinito`) nao e alcancavel por contagem nenhuma;
   toda afirmacao sobre o limite continua sendo algebra.
4. **A corretude matematica das provas das Rotas 20 e 21.** Nao auditei as linhas 30 a 70 da
   Rota 20 nem as 32 a 57 da Rota 21. Medi que a forma fechada bate com a contagem, o que e
   outra coisa.
5. **Os graficos `outputs/plots/*.png`.** Fora do bundle por serem binarios (limite conhecido da
   montagem). Nao verifiquei se o painel 2 de `kummer_asymptotic_valuation.png` sofre do
   cancelamento da secao 7.1.
6. **Os scripts `12` a `15` e as Rotas 16 a 19.** Fora do alvo, excluidos da montagem.
7. **O `Status` R4 da Rota 21 linha 7 e o estado de `C-093`.** Julgamento de merito e promocao
   nao sao deste papel. `OP-160` ja roteia a reavaliacao do `Status` para `revisor-critico`.
8. **Memoria de pico.** Nao instrumentada; declarei o tamanho de lote no lugar.
9. **Comparacao de tempo contra o script `16`.** Nao rodei `16` — ele exigiria matplotlib e
   pandas e escreveria em `legacy/`, o que e proibido. Portanto **nao ha comparacao de
   benchmark** aqui, so custo absoluto do meu proprio contador.

## 10. Oportunidades registradas

`outbox/propostas.md` traz o que achei e que **nao e desta tarefa**. Nao julgo o que propus, e
nao criei nada diretamente — quem cria e o revisor ao confirmar (papel secao 9.5).
