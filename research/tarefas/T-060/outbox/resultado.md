---
id: RES-T-060
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-060
papel: agente-cientifico
ator: agente-1
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# T-060 — cruzar cada Rota 16 a 21 com o script que ela nomeia como sua validacao

## 0. Estado de execucao e rigor

- **Estado:** `passou` — as seis decisoes foram tomadas, nenhuma ficou indecidivel.
  `passou` aqui significa **apenas** que o criterio pre-registrado foi satisfeito: os seis
  scripts abriram e cada Rota recebeu um veredito. Nao e teorema provado nem claim confirmado.
- **Rigor alcancado:** R2. E leitura de fonte congelada, sem execucao (proibida pela
  instrucao secao 9). Nao sobe de R2 porque nenhuma afirmacao aqui foi verificada rodando
  codigo — so lendo-o.
- **Criterio de morte NAO acionado:** os seis scripts abriram. Contagem por `wc -l` sobre
  `bundle/arquivos/.../experiments/`: `12` 108 linhas, `13` 122, `14` 199, `15` 118,
  `16` 125, `17` 103. Os seis CSV tambem abriram.

## 1. Hipotese pre-registrada

- **Hipotese:** se o genero de defeito medido em `T-054` secao 5 (texto afirma o que o
  script citado contradiz) for uma propriedade do lab e nao da Rota 22 isolada, entao ao
  menos uma das Rotas 16 a 21 nomeia um script cujo modelo implementado difere do modelo
  que o texto declara validado, porque o mesmo autor produziu as sete no mesmo ciclo.
- **Predicao:** ao ler as seis duplas inteiras, espera-se encontrar entre 0 e 6 divergencias.
- **Criterio de sucesso:** apoiada se >= 1 Rota nomear um script que nao implementa o modelo
  que ela declara validado, com a linha citada.
- **Criterio de morte:** abandonada se as seis duplas casarem modelo a modelo, isto e, se o
  defeito da Rota 22 for isolado.
- **Rigor pretendido:** R2 (leitura de fonte congelada, sem execucao).

**Resultado:** hipotese **apoiada**, com 1 de 6 (Rota 21). O criterio de morte nao foi
acionado. As outras cinco casaram no modelo, com ressalvas de metodo registradas na secao 9.

## 2. Metodo de busca, por arquivo (criterio de aceitacao 4)

Declarado por exigencia de `OP-147`, `OP-074` e `OP-093` — negativo de varredura que e
propriedade da lista e nao do arquivo.

| arquivo | metodo |
|---|---|
| as 6 Rotas (16 a 21) | **leitura integral**, `cat -n`, 99/82/96/98/96/83 linhas |
| os 6 scripts (12 a 17) | **leitura integral**, `cat -n`, 108/122/199/118/125/103 linhas |
| `kummer_single_carry.csv` (21 linhas) | **leitura integral**, `cat -n` |
| `kummer_general_carry.csv` (86 linhas) | **leitura integral**, `cat -n` |
| `kummer_cumulative_valuation.csv` (24 linhas) | **leitura integral**, `cat -n` |
| `kummer_asymptotic_valuation.csv` (34 linhas) | **leitura integral**, `cat -n` |
| `kummer_row_carry.csv` (2.375 linhas) | **NAO integral** — `head -1` mais agregacao `awk` |
| `kummer_valuation_sum.csv` (3.004 linhas) | **NAO integral** — `head -1` mais agregacao `awk` |

Os dois CSV grandes foram agregados, nao lidos. Padroes publicados:

```
awk -F, 'NR>1{c[$1]++; if($2+0>mx[$1]) mx[$1]=$2} END{for(p in c) print p, c[p], mx[p]}' kummer_row_carry.csv
awk -F, 'NR>1{c[$1]++; if($2+0>mx[$1]) mx[$1]=$2; if($5+0!=0) d[$1]++} END{...}' kummer_valuation_sum.csv
```

**O que esses padroes nao cobrem:** eles agregam por primo (coluna 1), maximo de `Row_n`
(coluna 2) e, no segundo, contam `Discrepancy` (coluna 5) diferente de zero. **Nao** conferem
valor a valor contra o que a Rota publica, **nao** detectam linha faltante no meio da faixa, e
**nao** leem as colunas `Carry_k` e `Count` do primeiro. Uma linha corrompida no miolo de
qualquer dos dois passaria.

Dois `grep` com padrao publicado, ambos sobre `17_kummer_asymptotic_valuation.py`, ambos
retornando vazio, e ambos **redundantes** com a leitura integral ja feita (rodados como
segunda confirmacao, nao como fonte primaria da decisao):

```
grep -n -E 'p \+ 1|p\+1|epsilon|eps' experiments/17_kummer_asymptotic_valuation.py
grep -n -i -E 'carry|range\(n|% p|// p' experiments/17_kummer_asymptotic_valuation.py
```

## 3. Rota 16 — Teorema do Carry Unico

**Frase que nomeia o script** (`16_Rota_Teorema_Carry_Unico_Kummer.md` linha 65, verbatim):

> Implementamos o experimento no script `experiments/12_kummer_single_carry.py` para medir a consistência da relação analítica sobre múltiplos primos $p$ e ordens $m$.

**Modelo que o texto afirma** (linha 26): razao `= 1 + (m-1)(p-1)^2/(p+1)^2`.

**Linhas do script que decidem** (`12_kummer_single_carry.py`, verbatim):

```
58	        factor = ((p - 1) / (p + 1)) ** 2
68	            exp_ratio = 1.0 + (m - 1) * factor
```

O lado medido nao vem de formula: `val_p` (linha 6) conta carries somando `k` e `n-k` na base
`p` digito a digito, e `compute_counts` (linha 25) varre todos os pares `(n,k)` com `n < p**m`
(linhas 29 e 30).

**Veredito: SUSTENTA.** Forca bruta contra forma fechada, modelos identicos.

**Confere com o CSV.** As 20 linhas de dados de `kummer_single_carry.csv` batem uma a uma com
as 20 linhas da tabela da Rota 16 (linhas 72 a 91), incluindo `p=2, m=8: c1=6561, c2=11664,
razao 1.777778`. A Rota declara discrepancia nula qualificada como *"dentro do limite de ponto
flutuante da maquina"* (linha 68), e o CSV traz de fato 2 linhas de 20 com residuo nao nulo
(`2,7`: `2.22e-16`; `5,4`: `4.44e-16`). **Das seis, esta e a unica que qualifica o zero
corretamente.**

## 4. Rota 17 — Teorema Geral dos Carries

**Frase que nomeia o script** (`17_Rota_Teorema_Geral_Carries_Kummer.md` linha 62, verbatim):

> Implementamos o experimento no script `experiments/13_kummer_general_carry.py` para medir a consistência da relação teórica sob múltiplos primos e carry limits $c \in \{0, 1, 2, 3, 4\}$.

**Modelo que o texto afirma** (linha 27): `R_k = soma_{r=1..k} C(m-k, r) C(k-1, r-1) F^r`, com
`F = (p-1)^2/(p+1)^2` (linha 28), e razao `= soma_{k=0..c} R_k` (linha 25).

**Linhas do script que decidem** (`13_kummer_general_carry.py`, verbatim):

```
45	        val += binomial(m - c, r) * binomial(c - 1, r - 1) * (F ** r)
70	        F = ((p - 1) / (p + 1)) ** 2
85	                for k in range(c + 1):
86	                    exp_ratio += get_expected_R(k, m, F)
```

O parametro chamado `c` em `get_expected_R` (linha 40) e o `k` do documento — a linha 86 passa
`k` nessa posicao. Renomeacao, nao troca de modelo. O lado medido e forca bruta: `val_p`
(linha 6) mais `compute_counts` (linha 24).

**Veredito: SUSTENTA.** Forca bruta contra forma fechada, modelos identicos.

**Anomalia (reportada antes de interpretar).** Esperado: o texto declara na linha 65 *"A
discrepância observada foi exatamente zero em todos os testes"*. Observado:
`kummer_general_carry.csv` traz **18 linhas de 85** com `Discrepancy` diferente de `0.00e+00`,
de `-4.44e-16` a `4.44e-16`. Por que e estranho: e o mesmo genero de dado da Rota 16, que
qualificou o zero corretamente na linha 68 — a diferenca esta no texto, nao na medicao. Teste
que distingue bug de fenomeno: os valores sao todos multiplos de `2.22e-16`, ou seja, 1 ULP de
`float64` perto de 1 a 4 — e residuo de ponto flutuante, nao divergencia de modelo. **Isto nao
muda o veredito** (a pergunta desta tarefa e sobre o modelo), mas o texto afirma exatidao que
o proprio artefato congelado contradiz. Registrado como oportunidade em `propostas.md`.

Os numeros que a Rota exibe nas linhas 68 a 74 conferem com o CSV nos algarismos publicados
(`p=2,m=5,c=4`: doc `2.173`, CSV `2.172839506`; `p=5,m=4,c=2`: doc `3.420`, CSV `3.419753086`).

## 5. Rota 18 — Teorema dos Carries por Linha

**Frase que nomeia o script** (`18_Rota_Teorema_Carry_Linha_Kummer.md` linha 78, verbatim):

> Validamos o teorema através de simulações exaustivas no script `experiments/14_kummer_row_carry.py`.

**Modelo que o texto afirma** (linhas 29 a 34): fatores locais `f(n_j, c_in, c_out)` valendo
`n_j+1`, `p-1-n_j`, `n_j`, `p-n_j` nos quatro casos de transicao.

**Linhas do script que decidem** (`14_kummer_row_carry.py`, verbatim):

```
 8	    if c_in == 0 and c_out == 0:
 9	        return n_j + 1
10	    elif c_in == 0 and c_out == 1:
11	        return p - 1 - n_j if n_j <= p - 2 else 0
12	    elif c_in == 1 and c_out == 0:
13	        return n_j if n_j >= 1 else 0
14	    elif c_in == 1 and c_out == 1:
15	        return p - n_j
```

Os quatro casos batem com os quatro do documento, incluindo as duas guardas de zero que o
texto especifica nas linhas 31 e 32. A soma sobre sequencias de carry com `c_0 = c_m = 0`
(documento linha 26) esta na linha 32 do script: `C = [0] + list(middle) + [0]`. O lado medido
e forca bruta independente: `get_exact_row_carries` (linha 40).

**Veredito: SUSTENTA.** Forca bruta contra forma fechada, modelos identicos.

O `raise ValueError` da linha 97 dispara em qualquer divergencia, e as faixas do script
(linha 78: `row_limits = {2: 256, 3: 150, 5: 100}`, com `range(row_limits[p] + 1)` na linha 83)
batem com as faixas que o texto publica nas linhas 83 a 85. A agregacao `awk` sobre
`kummer_row_carry.csv` confirma `max_n` de 256, 150 e 100 para `p` 2, 3 e 5.

**Ressalva de artefato:** este CSV **nao tem coluna de discrepancia** — as colunas sao
`Prime,Row_n,Carry_k,Count`, e `Count` recebe so o valor observado (linha 104: `"Count": obs`).
O erro zero da linha 88 do documento nao esta no artefato congelado: ele repousa sobre o
`raise` nao ter disparado. E desenho legitimo (falha rapida), mas quem confere o CSV sozinho
nao consegue reproduzir a afirmacao. Contraste com `kummer_valuation_sum.csv`, que grava a
coluna. Registrado como oportunidade.

## 6. Rota 19 — Teorema da Soma de Valoracoes por Linha

**Frase que nomeia o script** (`19_Rota_Teorema_Soma_Valoracoes_Kummer.md` linha 81, verbatim):

> A identidade fechada foi submetida a teste rigoroso no script `experiments/15_kummer_valuation_sum.py`.

**Modelo que o texto afirma** (linha 24): `S_p(n) = (2 F_p(n) - (n+1) s_p(n)) / (p-1)`.

**Linha do script que decide** (`15_kummer_valuation_sum.py`, verbatim):

```
69	            exp = (2 * F_n - (n + 1) * sum_digits_n) // (p - 1)
```

Identica ao documento. `s_p` esta na linha 6, `F_p` na linha 15. O lado medido e
`get_row_valuation_sum_exact` (linha 22), contagem de carries por adicao em base `p`.

**Veredito: SUSTENTA.** Modelos identicos, com a ressalva de metodo da secao 9.

A faixa do script (linha 59: `limit = 1000`) bate com a linha 85 do documento. A agregacao
`awk` sobre `kummer_valuation_sum.csv` da 1.001 registros por primo, `max_n` 1000, e **zero**
linhas com `Discrepancy` nao nula nos tres primos — aqui o "exatamente zero" da linha 88 esta
correto, porque a comparacao e entre inteiros (linha 71: `if obs != exp`).

## 7. Rota 20 — Teorema de Valoracao Acumulada

**Frase que nomeia o script** (`20_Rota_Teorema_Valoracao_Acumulada_Kummer.md` linha 76,
verbatim):

> A lei combinatória exata foi validada exaustivamente no script `experiments/16_kummer_cumulative_valuation.py`.

**Modelo que o texto afirma** (linha 26): `T_p(p^m) = (p^m/4)((m-1)(p^m+1) - 2(p^m-p)/(p-1))`.

**Linhas do script que decidem** (`16_kummer_cumulative_valuation.py`, verbatim):

```
28	    term1 = (m - 1) * (p**m + 1)
29	    term2 = 2 * (p**m - p) // (p - 1)
30	    return (p**m) * (term1 - term2) // 4
```

Termo a termo igual ao documento. O lado medido e `sum_valuations_brute` (linha 6), somado
sobre todas as linhas ate `p**m` (linhas 57 e 63).

**Veredito: SUSTENTA.** Forca bruta contra forma fechada, modelos identicos, com a ressalva
de metodo da secao 9.

As faixas do script (linha 51: `max_m = {2: 9, 3: 6, 5: 5}`) batem com as linhas 81 a 83 do
documento. `kummer_cumulative_valuation.csv`, lido integralmente, traz 22 linhas de dados com
`Discrepancy` igual a `0` em todas — comparacao entre inteiros (linha 67), entao o "exatamente
zero" da linha 86 esta correto.

## 8. Rota 21 — Teorema de Escala Asintotica — **NAO SUSTENTA**

**Frase que nomeia o script** (`21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md`
linha 63, verbatim):

> A lei de escala e o decaimento do erro foram validados empiricamente no script `experiments/17_kummer_asymptotic_valuation.py` para $p \in \{2, 3, 5\}$ e expoentes digitais $m$ amplos.

E a afirmacao de resultado, linha 66, verbatim:

> A discrepância observada entre o erro real e a formulação analítica do teorema foi **exatamente zero** (ou dentro do limite de máquina $10^{-16}$) para todos os casos:

### 8.1 Os dois modelos, lado a lado (criterio de aceitacao 2)

| | modelo que o **texto** afirma ter validado | modelo que o **script** implementa |
|---|---|---|
| quantidade medida | `mu_p(p^m)` obtida empiricamente sobre o triangulo | `mu_p(p^m)` obtida da forma fechada da **Rota 20** (linha 37 chama `get_cumulative_valuation_sum_expected`) |
| quantidade prevista | `epsilon_p(m) = (p+1)/((p-1)(p^m+1))` (documento linha 28) | **ausente do arquivo** |
| comparacao feita | erro real **contra** a formula analitica de `epsilon` | `diff = avg_val - asymp_val` (linha 43), que e a **definicao** de `epsilon` pelo isolamento da linha 43 do documento, nao um segundo calculo |
| coluna de discrepancia | declarada "exatamente zero" | **inexistente no CSV** — cabecalho e `Prime,Power_m,Average_Valuation,Asymptotic_Valuation,Difference` |

### 8.2 As linhas que decidem

`17_kummer_asymptotic_valuation.py` tem **uma** rotina alem de `main` (confirmado por
`grep -n '^def '`, que retorna so as linhas 6 e 13), e ela e a forma fechada da Rota 20,
identica caractere a caractere as linhas 25 a 30 do script `16`:

```
 6	def get_cumulative_valuation_sum_expected(m, p):
 9	    term1 = (m - 1) * (p**m + 1)
10	    term2 = 2 * (p**m - p) // (p - 1)
11	    return (p**m) * (term1 - term2) // 4
```

E o bloco que produz as tres colunas do CSV:

```
37	            total_val = get_cumulative_valuation_sum_expected(m, p)
38	            total_coeffs = (p**m) * (p**m + 1) // 2
39	            avg_val = total_val / total_coeffs
42	            asymp_val = m / 2.0 - 0.5 - 1.0 / (p - 1)
43	            diff = avg_val - asymp_val
```

`asymp_val` (linha 42) e exatamente `m/2 - 1/2 - 1/(p-1)` do documento linha 26. Isso casa.
**O que nao existe no arquivo e a lei de erro da linha 28.** Duas varreduras com padrao
publicado, sobre um arquivo que tambem foi lido integralmente, retornam vazio:

```
grep -n -E 'p \+ 1|p\+1|epsilon|eps' experiments/17_kummer_asymptotic_valuation.py   -> vazio
grep -n -i -E 'carry|range\(n|% p|// p' experiments/17_kummer_asymptotic_valuation.py -> vazio
```

O segundo padrao mostra o outro lado: **nao ha contagem sobre o triangulo de Pascal em lugar
nenhum do arquivo** — nenhum loop de digito em base `p`, nenhuma contagem de carry, nenhuma
varredura de `(n,k)`. Os cinco scripts irmaos tem duas rotinas (uma bruta, uma fechada); este
tem uma, e ela e fechada.

### 8.3 Por que isso e "nao sustenta", e o que **nao** estou afirmando

`diff` (linha 43) e `epsilon` (documento linha 28) sao a mesma expressao algebrica: as linhas
43 a 49 do documento **derivam** a segunda subtraindo a primeira. Entao o "match" nao pode
falhar — nao ha medicao que o refute. E o caso que a instrucao secao 5 nomeia: *erro zero
entre uma forma fechada e ela mesma e consistencia algebrica, nao validacao empirica*. E o
mesmo genero de `OP-149`, onde o cross-check declarado como modelo nulo era a identidade de
base computada duas vezes.

**Nao estou afirmando que os numeros estao errados.** Conferi os quatro casos que o documento
publica nas linhas 69 a 73 contra `kummer_asymptotic_valuation.csv`, lido integralmente, e os
quatro batem: `p=2,m=3` doc `mu=1/3`, `Asymp=0.0`, `eps=1/3` contra CSV linha 4
`0.3333333333333333, 0.0, 0.3333333333333333`; `p=2,m=4` doc `23/34`, `0.5`, `3/17` contra CSV
linha 5 `0.6764705882352942, 0.5, 0.17647058823529416`; `p=3,m=3` doc `4/7`, `0.5`, `1/14`
contra CSV linha 19 `0.5714285714285714, 0.5, 0.0714285714285714`; `p=3,m=4` doc `42/41`,
`1.0`, `1/41` contra CSV linha 20 `1.024390243902439, 1.0, 0.024390243902439046`.

**Tambem nao estou afirmando que o teorema e falso.** A algebra das linhas 34 a 52 do documento
e autocontida e nao depende de script nenhum.

O que **esta** medido: a palavra *"empiricamente"* (linha 63) e a expressao *"discrepância
observada"* (linha 66) descrevem um procedimento que o script nomeado nao executa. O script
avalia uma identidade; nao mede nada. E o `Status` da linha 7 — *"Validado Computacionalmente
com Erro Zero (R4 - Rigor Científico Máximo)"* — repousa nisso.

**Severidade relativa ao caso de referencia:** menor que a da Rota 22. La o script citado
contem uma constante que **contradiz** o texto (`2 - 2*log(2)` onde o texto diz `1.5`). Aqui
o script nao contradiz nada — ele apenas **nao contem** a quantidade que o texto diz ter
comparado, e o que ele calcula e uma tautologia. Defeito de lastro, nao de contradicao.

## 9. Achado transversal — a forca bruta que os textos descrevem nao e a que os scripts rodam

Reportado antes de interpretar, por exigencia do papel secao 7.

**Esperado:** tres Rotas descrevem o lado medido como verificacao de divisibilidade dos
coeficientes binomiais. Verbatim:

- Rota 18 linha 88: *"a contagem por força bruta (verificação de divisibilidade e carries individuais)"*;
- Rota 19 linha 88: *"a soma real de valorações p-ádicas (calculada verificando individualmente a divisibilidade de cada coeficiente binomial)"*;
- Rota 20 linha 86: *"a soma acumulada de valorações medidas diretamente de cada coeficiente"*.

**Observado:** **nenhum dos seis scripts calcula um coeficiente binomial em momento algum.**
As unicas rotinas de "forca bruta" — `val_p` (`12` linha 6 e `13` linha 6),
`get_exact_row_carries` (`14` linha 40), `get_row_valuation_sum_exact` (`15` linha 22),
`sum_valuations_brute` (`16` linha 6) — contam **carries** somando `k` e `n-k` na base `p`. O
unico `math.comb` do conjunto esta em `13` linha 38, dentro de `binomial`, e serve a forma
**fechada** (linha 45), nao ao lado medido.

**Por que e estranho:** contar carries **e** o Teorema de Kummer. Entao o lado chamado de
"forca bruta" ja assume Kummer. Nas Rotas 16, 17, 18 e 20 isso ainda deixa duas computacoes
genuinamente diferentes (contagem exaustiva de carries contra produto combinatorio fechado), e
o erro zero tem conteudo. Na Rota 19 e mais apertado: a forma fechada vem de **Legendre**
(documento linhas 30 a 31) e o lado medido vem de **Kummer** — e o proprio documento reconhece
na linha 39 que a identidade e *"derivável também do Teorema de Kummer"*. O erro zero ali afere
duas formulacoes classicamente equivalentes uma contra a outra.

**Teste que distingue defeito de fenomeno:** calcular `binom(n,k)` como inteiro exato e dividir
por `p` repetidamente, para uma faixa pequena, e comparar com a contagem de carries. Se bater,
os textos estao apenas descritos errado e as medicoes valem; se nao bater, o problema e maior.
Isso exige **rodar**, o que a instrucao secao 9 proibe nesta tarefa — proposto em
`propostas.md`.

**Isto nao rebaixa os cinco vereditos de "sustenta"**, porque a pergunta desta tarefa e se o
script implementa o **modelo** que o texto declara validado, e nos cinco casos implementa. E
uma imprecisao na descricao do **metodo**, medida e registrada separadamente.

## 10. Resumo dos seis vereditos

| Rota | script nomeado | modelo do texto implementado? | veredito |
|---|---|---|---|
| 16 Carry Unico | `12_kummer_single_carry.py` | sim (linhas 58 e 68) | **sustenta** |
| 17 Carries Geral | `13_kummer_general_carry.py` | sim (linhas 45, 70, 85, 86) | **sustenta** |
| 18 Carry por Linha | `14_kummer_row_carry.py` | sim (linhas 8 a 15) | **sustenta** |
| 19 Soma de Valoracoes | `15_kummer_valuation_sum.py` | sim (linha 69) | **sustenta** |
| 20 Valoracao Acumulada | `16_kummer_cumulative_valuation.py` | sim (linhas 28 a 30) | **sustenta** |
| 21 Escala Asintotica | `17_kummer_asymptotic_valuation.py` | **parcial** — a lei de erro da linha 28 esta ausente e nada e medido | **NAO SUSTENTA** |

Cinco de seis sustentam. O genero de defeito de `T-054` secao 5 **reaparece uma vez**, na
Rota 21, em forma mais fraca (ausencia de lastro, nao contradicao).

### 10.1 Correção — gate de tautologia aplicado Rota a Rota (`OP-166`, 2026-08-31)

**Este parecer não muda o veredito da tabela acima** ("modelo implementado corretamente"
permanece verdadeiro para as cinco), mas corrige a leitura de "conteúdo empírico" que a §9
atribuiu às Rotas 16, 17, 18 e 20 ("duas computações genuinamente diferentes... o erro zero
tem conteúdo"). Medido agora, com o mesmo instrumento que `RC-T-062` usou para validar a
comparação de `T-062` (avaliar a forma fechada em `p` **composto** e exigir que ela **falhe**
contra a contagem direta de carries):

- **Rota 16** (`experiments/12_kummer_single_carry.py`; teorema em
  `16_Rota_Teorema_Carry_Unico_Kummer.md` §2, linhas 25–58): a fórmula fechada
  `N_{p²}/N_p = 1 + (m−1)(p−1)²/(p+1)²` **não falha** em `p ∈ {4,6,8,9,10}`, `m ∈ {1..4}` —
  discrepância `0` (até erro de ponto flutuante, `~1e-16`) em todos os 20 pares testados.
  Reproduzido: `research/evidencias/gate-tautologia-rotas-16-20.py`, bloco "ROTA 16".
- **Rota 17** (`experiments/13_kummer_general_carry.py`; teorema em
  `17_Rota_Teorema_Geral_Carries_Kummer.md` §2, linhas 24–56): idem, `0` discrepância em
  `p ∈ {4,6,8,9}`, `m ∈ {2,3,4}`, `c ∈ {0..3}` — 48 pares testados, todos exatos.
  Mesmo script, bloco "ROTA 17".
- **Rota 18** (`experiments/14_kummer_row_carry.py`; teorema em
  `18_Rota_Teorema_Carry_Linha_Kummer.md` §2–3): `get_row_carry_count` (a forma fechada,
  transfer-matrix por dígito) contra `get_exact_row_carries` (contagem direta) para
  `p ∈ {4,6,8,9}`, `n = 0..59`: **0 mismatches** em todos os `k` de cada linha.
- **Rota 20** (`experiments/16_kummer_cumulative_valuation.py`; teorema em
  `20_Rota_Teorema_Valoracao_Acumulada_Kummer.md` §2, linha 26): `T_p(p^m)` fechado contra
  soma direta de carries, `p ∈ {4,6,8,9,10}`, `m ∈ {1..4}`: **igualdade exata** (`match=True`)
  em todos os 20 pares, inclusive em inteiros grandes (`p=10, m=4`: `69.457.500 = 69.457.500`).

**Por que isto acontece — lido nas quatro demonstrações, não só medido.** Nenhuma das quatro
provas analíticas usa a primalidade de `p` em passo algum: `S_0 = p(p+1)/2`, `S_1 = S_2 =
p(p-1)/2` (Rota 16, linhas 32–46) e os fatores locais `f(n_j, c_in, c_out)` (Rota 18, linhas
29–34) são contagens de dígitos em base `p` genérica — o "Teorema de Kummer" citado nas
introduções (ex. Rota 16 linha 15–16, Rota 17 linha 15, Rota 20 linha 16) só serve para
**motivar** a pergunta (traduzir divisibilidade por `p^k` em número de carries, o que exige `p`
primo), nunca entra na álgebra que conta os pares `(k, n−k)`. As quatro Rotas provam — e o
gate confirma por medição — uma identidade combinatória de **dígitos em base `b` qualquer**,
disfarçada de teorema sobre primos. O "erro zero" nelas é garantido pela própria prova, do
mesmo jeito que o de Rota 19 (Legendre = Kummer, ambas identidades clássicas).

**Consequência para a partilha da §9:** a distinção que a §9 fazia — Rotas 16/17/18/20 com
conteúdo vs. Rota 19 sem conteúdo — não se sustenta. Das seis Rotas, **nenhuma** sobrevive ao
gate de tautologia com conteúdo empírico genuíno: 16, 17, 18, 19 e 20 são identidades
combinatórias/clássicas garantidas a priori (por motivos distintos — base genérica nas quatro
primeiras, equivalência clássica na quinta), e a Rota 21 não mede nada (§10, já `NAO
SUSTENTA`). Isto não muda se os scripts implementam fielmente o que os textos declaram — eles
implementam — nem promove ou retrata nenhum claim do `REGISTRY`; nenhuma das seis Rotas está
citada como fonte de um `C-NNN` medido nesta tarefa.

## 11. O que eu NAO medi (criterio de aceitacao 3)

1. **Nao rodei nenhum script.** Proibido pela instrucao secao 9. Tudo aqui e leitura de fonte
   congelada. Nenhuma afirmacao deste documento foi verificada executando codigo;
2. **nao conferi a corretude matematica de nenhum dos seis teoremas.** As demonstracoes
   analiticas das seis Rotas nao foram auditadas. Um teorema pode estar errado e seu script
   ainda assim implementar fielmente o modelo que o texto declara — o que eu medi e so o
   segundo;
3. **nao li dois dos seis CSV integralmente** — `kummer_row_carry.csv` (2.375 linhas) e
   `kummer_valuation_sum.csv` (3.004 linhas) foram agregados por `awk`, com os limites do
   padrao declarados na secao 2. Linha corrompida no miolo passaria;
4. **nao conferi valor a valor** as tabelas das Rotas 18, 19 e 20 contra seus CSV. Para 16, 17
   e 21 conferi (as tres publicam poucos numeros e os CSV sao pequenos). A Rota 18 nao publica
   tabela e as 19 e 20 publicam so faixas de parametro, que conferi;
5. **nao vi nenhum dos graficos.** Os `outputs/plots/*.png` sao binarios e ficaram fora do
   bundle (limite declarado pela montagem na secao 11 da instrucao). O que cada um plota foi
   lido no codigo, mas o conteudo renderizado nao foi verificado — inclusive o Painel 2 da
   Rota 21, que o documento linha 75 diz demonstrar *"o decaimento linear estritamente
   exponencial do erro em escala logarítmica"*;
6. **nao reauditei a Rota 22 nem o script `18`.** Sao o caso de referencia congelado, ja medido
   por `T-054`, e a instrucao secao 2 os declara fora do alvo. Cito o resultado de `T-054` sem
   reproduzi-lo;
7. **nao verifiquei se o defeito da Rota 21 alcanca as Rotas 1 a 15 ou 23 em diante.** O escopo
   foram seis Rotas;
8. **nao decidi nada sobre `C-093`.** Promover ou rebaixar claim e do `revisor-integrador`.
   Nada aqui atravessa a barra de `AGENTS.md` secao 2.5;
9. **nao segui as seis oportunidades abertas que chegaram nesta ordem.** `OP-118`, `OP-138`,
   `OP-144`, `OP-150`, `OP-152` e `OP-158` foram lidas. `OP-138` mudou meu comportamento — as
   propostas em `propostas.md` estao com cada campo em **uma linha**, para nao serem truncadas
   pelo regex de uma linha que `OP-138` mede em `propor.js`. As outras cinco tratam de
   artefatos fora do alcance desta tarefa (`propor.js confirmar`, `m2_ec_psiE.cpp`,
   `preparar-linhagem.js`, Rota 22 regiao 1, controle nulo) e **nao** foram investigadas —
   seguir seria desvio de escopo.

## 12. Limitacoes do que esta afirmado

Todo veredito acima e sobre **correspondencia entre texto e codigo**, lida em copias
congeladas no bundle. Nenhum e sobre a verdade dos teoremas, sobre a corretude dos scripts, ou
sobre o estado de qualquer claim. `sustenta` significa: o script nomeado implementa o modelo
que o texto declara ter validado. Nao significa que a validacao seja suficiente, nem que o
resultado esteja certo.
