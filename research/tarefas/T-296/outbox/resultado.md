---
id: RES-T-296
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-296
ator: cientista-t296
criado_em: 2026-11-23
atualizado_em: 2026-11-23
---

# RES-T-296 — cotas de coeficiente e rearranjo da decomposição de Vaughan de RES-T-292 §4.1, conferidos por enumeração exata

**Estado de execução: `passou`.** Rigor: **R2** (enumeração em aritmética exata sobre grade declarada de `D`, com controles positivos; mais prova curta de uma a cinco linhas, **minha, não revisada**). `passou` significa só que a execução satisfez o critério de morte pré-registrado: **o critério não disparou**. Não é teorema, não é claim, não promove nada, e H1\* **segue hipótese**.

**Esta entrega não aplica nada.** Não toquei em dossiê, lab, `fontes-externas/`, `fontes-legadas/`, `README.md` nem `OBJETIVOS.md`; sem `git commit`. As notas saem prontas em `propostas.md`. Autoria: a hipótese, a forma candidata e a linha de pesquisa são de **Guilherme Farias Lima**. A identidade usada é de **R. C. Vaughan** (1977/1980; **não li** o original, ver §6); a Proposição 4.1 de Liu–Wu–Yang leva o crédito dos autores. Ordem direta do dono (Guilherme) em chat, 2026-11-23: "Sim, abrir"; ela manda executar e não dispensa o critério.

## 1. Veredito

Fonte única dos números: `node research/tarefas/T-296/outbox/codigo/vaughan-cotas.js <modo>` (Node v26.7.0, Windows), saídas em `tabelas/`. Domínio e definições copiados no manifesto de montagem (`research/tarefas/T-296/manifesto-montagem.md`, seção "DEFINICOES COPIADAS ANTES DE MEDIR") **antes** da primeira execução e do código; nada mudou depois.

| item | quantidade medida | resultado |
|---|---|---|
| (a) `\|c(r)\| ≤ log r + 1e−12`, **todo** `r ≤ ⌊D^(2/3)⌋` (não só os ativos) | violações | **0**; maior `\|c(r)\| − log r` = `1,776e−15` (grandes) e `0` (pequeno); igualdade (folga `< 1e−9`) em `44330 + 980` pares `(D,r)` |
| (b) `\|β(e)\| ≤ log e + 1e−12`, **todo** `e ≤ B = ⌊2001D/1000⌋` | violações | **0**; maior `\|β(e)\| − log e` = `1,776e−15`; igualdade em `1847006 + 549079` pares `(D,e)` |
| (c) coeficiente de `ψ(x/n)`, LE = LD, vetor inteiro em `log p`, todo `n ∈ (D, B]` | `n` com falha | **0 em 6739839** valores de `n`; float independente (1 `n` em 25): `2,887e−15` (pequeno), `2,842e−14` (grandes) |
| (d) pares ativos de `A₃` com `b ∈ (U, B/V]` e `e ∈ (V, B/U]`; de `A₂` com `r ≤ D^(2/3)` | pares fora | **0** em `A₃` (`5397304 + 3609466` ativos) e **0** em `A₂` (`10781339 + 9276024` ativos); **0** divisores `r > D^(2/3)` de `n` com alguma parcela `(b,c)` |
| controles positivos (devem falhar) | `D ∈ [27, 700]` | **os cinco falharam** (§3.3) |
| **critério de morte** | | **NÃO DISPAROU** |

Domínio (declarado antes): `D` = **todo inteiro** de `27` a `3000` (`2974` valores) e mais `{10^4, 10^5, 123456, 999999, 10^6}`, `n ∈ (D, ⌊2001D/1000⌋]`. Os números "`+`" somam o modo `pequeno` (`D ≤ 3000`) e o modo `grandes` (os cinco `D` grandes); são duas execuções, não uma.

## 2. Pré-registro

Cabeçalho de `codigo/vaughan-cotas.js` e manifesto de montagem, ambos anteriores à primeira execução. Hipótese: as quatro afirmações de `RES-T-292` §4.1 valem como escritas. Predição: `0` violações. Critério de morte: o de `tarefa.md`, à letra (a) a (d), em qualquer `D` do domínio. Sucesso: `0` em tudo e os cinco controles falhando. **Leitura declarada:** pares ativos são os de coeficiente não nulo (`μ(b)β(e) ≠ 0` em `A₃`, `c(r) ≠ 0` em `A₂`); `c(r)` e `β(e)` calculados **pela definição** (soma sobre divisores com `μ` e `Λ` do crivo), e não pelo caminho de `T-295`.

## 3. Medição

### 3.1 Ground truth (no output; antes de qualquer resultado)

`π(10^4) = 1229`, `π(10^5) = 9592`, `π(10^6) = 78498` e `ψ(10^6)/10^6 = 0,99959` (esperado `≈ 0,9996`), todos `OK` na primeira linha das três saídas; falha aqui aborta o programa. **O que isso exercita:** o crivo `spf` e o `Λ`; **não** exercita `c(r)`, `β(e)` nem os cortes, que são o objeto novo. Para o que o ancoramento não cobre, o controle de §3.3 é o que prova que o verificador pega erro nos cortes.

### 3.2 Como cada item é conferido

- **Limites exatos.** `b ≤ U ⇔ b³ ≤ D` (`Ub = ⌊D^(1/3)⌋` por `BigInt`, conferido `Ub³ ≤ D < (Ub+1)³`); `r ≤ D^(2/3) ⇔ r³ ≤ D²` (idem); `b ≤ B/V ⇔ D b³ ≤ B³ ⇔ b³ ≤ ⌊B³/D⌋` (idem). O programa aborta se algum limite não confere com o teste de cubo.
- **(a).** Para cada `r ≤ R2`, `c(r)` pela definição (todo divisor `c` de `r` com `c ≤ V`, `b = r/c ≤ U`, `Λ(c) ≠ 0`, peso `μ(b)`), como combinação inteira de `log p`; compara-se `\|Σ k_p log p\|` com `log r`. **Extra exato:** `\|k_p\| ≤ v_p(r)` para todo `p` (`0` violações), que implica a cota sem ponto flutuante.
- **(b).** Para todo `e ≤ B`, `β(e)` pela definição (`m_p = #{j ≥ 1 : p^j | e, p^j > V}`). **Extra exato:** `m_p ≤ v_p(e)` (`0` violações).
- **(c).** Para cada `n`, três vetores de inteiros indexados pelos primos de `n`: `A₁` (`Σ_{b|n,b≤U} μ(b)·(v(n) − v(b))`), `A₂` (`−Σ_{r|n, r≤R2} c(r)`), `A₃` (`Σ_{b|n,b>U,e=n/b>V} μ(b)β(e)`), e `Λ(n)`; igualdade **coeficiente a coeficiente por primo**. Como `log p` são linearmente independentes sobre `ℚ`, igualdade de vetores é igualdade real; não há tolerância em (c). Em separado, uma avaliação em ponto flutuante direta das definições (um `n` em 25) confere a camada de vetores.
- **(d).** Em cada `n`, cada divisor `b` de `n` é testado como par `(b, e = n/b)` de `A₃` e, como `r = b`, de `A₂`. Para `A₂` enumera-se **todo divisor `r` de `n`**, também os `r > D^(2/3)`, e exige-se que **nenhum** tenha parcela `(b,c)` com `b ≤ U`, `c ≤ V` (`d_A2_r_gt_cota_com_termos = 0`): não se confia no corte do índice.

### 3.3 Controle positivo (o verificador pega erro)

`node codigo/vaughan-cotas.js controles` (`D ∈ [27, 700]`, `674` valores), saída em `tabelas/cotas-controles.saida.txt`. Sem mutação: `a_viol = b_viol = c_falhas = d = 0`. Com mutação, **cada uma falhou**:

| mutação | contagem que deve ser `> 0` | medido |
|---|---|---|
| sinal de `A₂` trocado | `c_falhas` | `118062`, em `674` de `674` `D` |
| índice de `A₂` com `r < D^(2/3)/2` | `c_falhas` | `21546`, em `667` de `674` `D` |
| limite de (a) trocado por `0,5·log r` | `a_viol` | `5540`, em `674` de `674` |
| limite de (b) trocado por `0,5·log e` | `b_viol` | `416967`, em `674` de `674` |
| faixa de `b` em `A₃` reduzida a `(U, B/(2V)]` | `d_A3_viol` | `86103`, em `674` de `674` |

**O que cada controle exercita, e o que não.** Os cinco movem o objeto medido (os cortes de `A₂`, os limites das duas cotas e a faixa de `A₃`). O controle `faixaA3` só prova que o teste de (d) **sabe** acusar quando a faixa está curta: e ela está justa de fato, não folgada — nas `2974` grades pequenas, `28` valores de `D` têm `b = ⌊(B³/D)^(1/3)⌋` (a cota) atingido por par ativo, `51` têm `e` na cota, e `61` têm `r = ⌊D^(2/3)⌋` ativo (`tabelas/cotas-por-D-pequeno.csv`, colunas `A3_b_max`/`b3`, `A3_e_max`/`b3`, `A2_r_max`/`R2`; contagem por `node -e` sobre o CSV). Nos cinco `D` grandes nenhuma cota é atingida (razão máxima `0,9901`). A igualdade em (a) e (b) também é frequente: a cota `log r`, `log e` é **justa**, não frouxa.

### 3.4 Execução

`pequeno`: `2974` `D`, `4504152` `n`, exit `0`. `grandes`: `5` `D`, `2235687` `n`, exit `0` (`D = 10^6`: `26 s`). Tempos de parede são informativos, sem uso como denominador; não medi carga da máquina nem núcleos (o programa é de um só fio).

## 4. Prova curta de (a), (b), (d) e do rearranjo (c)

Estas provas são **minhas**, não revisadas; o crítico deve refazê-las. A enumeração **confere a transcrição das definições para o código**; ela não acrescenta evidência além de provas tão curtas, e o texto não finge que sim (é o ponto de `RC-T-295` achados 1 e 2).

**Lema 0.** Para `r ≥ 1`, `Σ_{c|r} Λ(c) = log r`. Se `r = ∏ p^a`, os divisores com `Λ ≠ 0` são `p^j`, `1 ≤ j ≤ a`, cada um contribui `log p`, e a soma é `Σ a log p = log r`.

**(a)** `c(r) = Σ_{bc=r, b≤U, c≤V} μ(b)Λ(c)`. O par `(b,c)` com `bc = r` é determinado por `c` (`b = r/c`), logo as parcelas são indexadas por um subconjunto dos divisores `c` de `r`. Com `|μ| ≤ 1` e `Λ ≥ 0`: `|c(r)| ≤ Σ_{c in subconjunto} Λ(c) ≤ Σ_{c|r} Λ(c) = log r`. Vale para todo `r ≥ 1`, sem tocar em `U` nem `V`.

**(b)** `β(e) = Σ_{c|e, c>V} Λ(c)` tem parcelas `≥ 0` e é subsoma de `Σ_{c|e} Λ(c)`; logo `0 ≤ β(e) ≤ log e`, e `|β(e)| ≤ log e`.

**(d)** `A₃`: `b > U`, `e > V`, `be ≤ B` dão `b ≤ B/e < B/V` e `e ≤ B/b < B/U`. `A₂`: `c(r) ≠ 0` exige um par `(b,c)` com `r = bc ≤ UV = D^(2/3)`, logo `r ≤ ⌊D^(2/3)⌋`; para `r` acima disso o conjunto de parcelas é **vazio**, que é o que a enumeração conferiu com `d_A2_r_gt_cota_com_termos = 0`. A faixa de `A₃` ainda tem lado inferior: `b > U` e `e > V` são o índice. Os dois extremos superiores de `A₃` são **estritos** na prova (`< B/V`); a enumeração acha `b = ⌊B/V⌋` ativo em `28` `D`, o que é consistente com `≤` (inteiros).

**(c) rearranjo.** O objeto é o coeficiente, em cada `n > V`, de `ψ(x/n)`. Da identidade de Möbius, `Λ(n) = Σ_{b|n} μ(b) log(n/b) = Σ_{b|n} μ(b) Σ_{c | n/b} Λ(c)`. Parta o par `(b,c)` por `b ≤ U` ou `b > U`: a região `b ≤ U` (todo `c`) é `A₁(n)` (porque `Σ_{c|n/b}Λ(c) = log(n/b)`); a região `b > U`, `c > V` é `A₃(n)`; resta `b > U`, `c ≤ V`, que vale `Σ_{c≤V, c|n} Λ(c) Σ_{b | n/c, b>U} μ(b)`. Escreva `Σ_{b>U} = Σ_{todo b} − Σ_{b≤U}`; `Σ_{b|m} μ(b) = [m = 1]`, e `m = n/c = 1` exige `c = n > V`, excluído; o restante é `−Σ_{b≤U, c≤V, bc|n} μ(b)Λ(c) = A₂(n)`. Logo `Λ(n) = A₁(n) + A₂(n) + A₃(n)` para todo `n > V`, e como `n > D > V`, vale em todo `n ∈ (D, B]`. Os índices de `4.1`: o coeficiente de `ψ(x/n)` em `Σ_{b≤U}μ(b)Σ_k (log k) ψ(x/(bk))` é `Σ_{b|n,b≤U} μ(b) log(n/b)`; em `−Σ_{r≤D^(2/3)} c(r) Σ_k ψ(x/(rk))` é `−Σ_{r|n,r≤D^(2/3)} c(r)`, que é `A₂(n)` porque `c(r)` já reúne os pares `(b,c)` com `bc = r` e todo par admissível tem `r ≤ D^(2/3)`; em `Σ_{b>U}Σ_{e>V} μ(b)β(e)ψ(x/(be))` é a região `A₃`. O `A₂` **não** depende de `k`: o coeficiente `1` em `k` no tipo II de `RES-T-292` §4.1 é consequência da definição de `c(r)`. Não conferi esta derivação contra o texto de Vaughan (1980, fórmula (3)), que **não li**.

## 5. Anomalias (§7 do papel)

Nenhuma. Duas observações que não são anomalia: (i) a cota `\|c(r)\| ≤ log r` é **justa** (igualdade em `r` primo `≤ D^(2/3)` e em outros, p. ex. toda potência de primo com `p^j ≤ V`), de modo que um "mais folgado" em (a) não seria verdade; (ii) o maior excesso medido é `1,776e−15`, da ordem do erro de arredondamento de `Math.log`, `≪ 1e−12`.

## 6. Limites e o que não foi feito

- **Domínio.** `D` contíguo só até `3000`; acima, cinco valores escolhidos (`10^4`, `10^5`, `123456`, `999999`, `10^6`). Para "todo `D`" valem as provas de §4, não a enumeração. Os `U = V` inteiros efetivamente exercitados são `17` valores distintos (`Ub = 3…14` e `21, 46, 49, 99, 100`); a identidade (c) é por `n` e por `U`.
- **O que (c) acrescenta sobre `T-295`.** `T-295` já reproduzira a identidade por vetores exatos (sua `Parte B`); aqui repete-se com `c(r)` e `β(e)` calculados pela definição, sem reaproveitar o código dele. É verificação independente de implementação, não resultado novo sobre a matemática.
- **O que não foi medido.** As cotas de soma de `§4.2` e `§4.3` (Vaaler, van der Corput, separação), os expoentes `11/24` e `3/7`, e a comparação com Vaughan 1980 fórmula (3) e com Graham–Kolesnik A.6, Ma–Wu e o LWY publicado (`OP-985`). A `§4.1` do original (LWY) segue `[SÓ CITADA]`.
- **Domínio de `n`.** `n ∈ (D, ⌊2001D/1000⌋]`, a letra da tarefa. Não rodei `n ∈ (D, 2D]` porque não é o domínio fixado; ele seria subconjunto, e (a)-(d) valem a fortiori para `(c)` e `(d)`.
- **`β(e)`.** Testei `e` em `1..B`, todo `e`, não só os que aparecem como `n/b`; é domínio mais amplo que o necessário.

## 7. Transferência (§8 do papel)

**Sim.** Estrutura abstrata: identidade aritmética com índices cortados e sinais, usada em cadeia de cotas, conferida por (i) vetores inteiros indexados por primo (igualdade coeficiente a coeficiente, sem tolerância), (ii) enumeração de **todo** índice e não só dos ativos, e (iii) controle por **mutação** (trocar sinal ou limite e exigir falha). Frentes candidatas: qualquer passo do projeto que invoque identidade de Vaughan ou de Heath-Brown, ou cortes `b ≤ U`, `c ≤ V`, "por leitura" (a nota da cadeia de `H1*` em `OP-981` tem esse passo; outros labs que cortem somas de `Λ` ou `μ` por limiar). Custo real: minutos de código e segundos de CPU. Risco de falsa analogia: a enumeração confere **a transcrição** de uma identidade exata e as cotas que seguem da desigualdade triangular; não confere a validade analítica de cotas de soma exponencial, que não são identidades.

## 8. Arquivos

Todos em `research/tarefas/T-296/outbox/`; `sha256` com LF/CRLF como estão no disco (arquivos novos, sem normalizar).

| arquivo | sha256 |
|---|---|
| `codigo/vaughan-cotas.js` | `2d8d93480eb9996f8734cadd890bb358072d4a2be4631df0c87d858c40afd7d0` |
| `tabelas/cotas-controles.saida.txt` | `3e7ff9b4a818930802b3e1315c57a8710a31ca6d33ae5fa67a35a0a25ac330e9` |
| `tabelas/cotas-pequeno.saida.txt` | `637239b183192c512caf40dd3d91d98a332d8dc1cd28596afbebe6fec598e4cf` |
| `tabelas/cotas-grandes.saida.txt` | `fd9681648de2b91e528c109b71bb91cfdfe20285fe5908c03d6977db624ddc31` |
| `tabelas/cotas-por-D-pequeno.csv` | `5c497251351d117ca0cd22d875ca772c7620478e5e100282a8153ace181c4fda` |
| `tabelas/cotas-por-D-grandes.csv` | `e233eed51c1a84734be832341563698e1b7b7e26183a02f175e85ba64dcf87f0` |
| `tabelas/cotas-pequeno.stderr.txt`, `tabelas/cotas-grandes.stderr.txt` | `exit 0` |
| `propostas.md` | notas prontas e oportunidades |

Reprodução: `node codigo/vaughan-cotas.js controles`, `... pequeno`, `... grandes` (a partir de `outbox/`). O modo `completo` junta os dois últimos; não foi o executado.

[relato: as contagens de §1 e §3 vêm das saídas `tabelas/cotas-controles.saida.txt` (`118062`, `21546`, `5540`, `416967`, `86103`, `674` valores de `D`), `tabelas/cotas-pequeno.saida.txt` (`2974` `D`, `4504152` `n`) e `tabelas/cotas-grandes.saida.txt` (`2235687` `n`; `D = 123456` e `999999` entre os cinco), e `0,9901` é o máximo de `max(A3_b_max, A3_e_max)/b3` em `tabelas/cotas-por-D-grandes.csv` (`node -e` sobre o CSV, `0,99010445…`); `6739839 = 4504152 + 2235687` por `echo $((…))`.]
