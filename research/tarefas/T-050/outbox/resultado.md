---
id: T-050-resultado
tipo_documento: operacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-3
tarefa_id: T-050
papel: agente-cientifico
prefixo: STV
criado_em: 2026-08-16
atualizado_em: 2026-08-25
---

# T-050 — S1-311: graus individuais 7..14 e caudas no gate completo

## 0. Estado de execucao

- **execucao:** `falhou --por-criterio-de-morte` — a metade **cientifica** do criterio
  de morte disparou. Nenhum candidato sobreviveu.
- **rigor alcancado:** R2 (computacional local, reprodutivel). O R2 se apoia na
  **reprodutibilidade** — quatro primos no gate mais tres fora, por duas rotas —, nao na
  contagem de controles. Dos dois controles pre-registrados, so o teste de identidade formal
  (secao 6.2) tem poder de refutacao: o nulo de emparelhamento teve **poder nulo** contra os
  13 fechamentos realizados, porque `57/57 counts sao congruentes a 0 mod 4` (medida de
  `RC-T-050`, achado 1, sobre a coluna `count` das quatro tabelas do gate) e portanto os 13
  fechariam em toda permutacao. Ele **nao** e contado aqui como um dos controles que
  sustentam o rigor; detalhe em 6.1.
- **metade formal do criterio de morte:** **nao** disparou. Todos os artefatos do gate
  reproduziram; nada foi devolvido.

Isto **nao** e claim promovido, nem classificacao. Quem julga merito e o
`revisor-critico`; quem integra e o `revisor-integrador`.

## 1. Hipotese pre-registrada

- **Hipotese:** se a camada `J(p)=2u` deixa residuo aritmetico em graus mais altos de
  `c₄(Γ_e)`, entao algum grau individual `d ∈ 7..14`, ou alguma cauda `T_s = Σ_{d=s..14} e_d`,
  fecha o gate completo em `p = 61,73,89,97` sob um dos 5 agrupamentos pre-registrados,
  porque o fechamento simultaneo nos quatro modulos `p-5` distintos e improvavel por acaso.
- **Predicao:** ao aplicar o gate congelado com a contribuicao trocada de `e₇+e₈` para cada
  especificacao de grau, espera-se ≥1 candidato com residuo zero nos quatro primos e que
  **sobreviva** aos dois modelos nulos.
- **Criterio de sucesso:** apoiada se ≥1 candidato fecha nos quatro primos **e** nao e
  identidade formal **e** fecha com frequencia baixa sob o nulo de emparelhamento.
- **Criterio de morte:** abandonada se nenhum candidato fecha, **ou** se todo candidato que
  fecha colapsa para identidade pelo teste anti-`R-13`.
- **Rigor pretendido:** R2.

**Resultado: criterio de morte atingido pelo segundo ramo.** Fecharam 11 — e os 11 sao
identidade formal. Detalhe em §5 e §6.

**Nota sobre o criterio de sucesso, registrada apos `RC-T-050` (achado 1).** A terceira
conjuncao — "fecha com frequencia baixa sob o nulo de emparelhamento" — era
**insatisfazivel para o conjunto de candidatos realizado**: os 13 que fecharam fechariam em
toda permutacao (os 11 por coeficiente identicamente zero; os 2 restantes porque `57/57`
counts sao congruentes a 0 mod 4 e o fechamento de `T_9` em `p=97` reduz a `N ≡ 0 mod 4`).
Nenhum resultado possivel deste experimento poderia te-la satisfeito. Isso nao afeta o
**criterio de morte**, que e o ramo que de fato disparou.

## 2. Rota escolhida (criterio de aceitacao 5)

**Forma fechada**, nao reenumeracao, para o resultado principal. `elementary_coeff(nonzero,
negs, degree)` — congelada em
`bundle/arquivos/obsidian/labs/sato_tate_vertical_cliques/validacoes/contra_auditoria_p61_e7_e8.py`
— depende so de `(nonzero, negs, degree)` e nao de `p`, entao os graus individuais e as caudas
saem das quatro tabelas de estratos sem repetir a enumeracao de `D4`.

Reenumerei `D4` **apenas como controle** (§7), nunca para produzir o resultado. As duas rotas
estao declaradas porque as Instrucoes pedem exatamente isso.

O criterio de gate e reusado verbatim de
`bundle/arquivos/.../validacoes/mapa_estratos_nao_globais_s1_309.py`: somar a contribuicao por
estrato dentro do agrupamento, reduzir `mod (p-5)` em cada primo, `FECHA` sse **todos** os
residuos sao zero. `group_key` e os 5 agrupamentos foram copiados sem alteracao. Nenhum
agrupamento novo foi inventado.

## 3. Ground truth — conferido antes de qualquer interpretacao

Script: `outbox/codigo/gate_graus_caudas_s1_311.py`. Saida integral:
`outbox/tabelas/saida_gate_graus_caudas_s1_311.txt`.

| conferencia | quantidade | divergencias |
|---|--:|--:|
| colunas congeladas das 3 CSVs recomputadas pela forma fechada (celulas) | 244 | **0** |
| `Σ count` por primo contra `\|D4\| = (p-2)(p-3)(p-4)(p-5)` | 4 primos | **0** |
| gate `e₇+e₈` de `S1-309` reproduzido pela rota da forma fechada | 29 linhas | **0** |

Valores de `|D4|`, batidos exatamente: `p=61` → 10.923.024; `p=73` → 23.319.240;
`p=89` → 53.421.480; `p=97` → 76.405.080.

**Consequencia:** as tabelas congeladas sao particao **completa** de `D4` por `negs`, nao
amostra. E a coluna `zeros` e constante igual a 0 nas 57 linhas — coerente com o dominio `D4`,
que exclui `x=0`, `x=1` e repeticoes, de modo que nenhum dos 14 fatores se anula.

A montagem afirmou (item 1) que o gate reproduz; **confirmo, por rota independente**: as 29
linhas de `resultados/mapa_estratos_nao_globais_s1_309.csv` sao reproduzidas uma a uma pela
forma fechada, com os mesmos residuos e o mesmo `status_gate`.

## 4. Multiplicidade — o denominador, antes de qualquer fechamento (criterio 4)

| quantidade | valor |
|---|--:|
| agrupamentos pre-registrados | 5 |
| grupos distintos (uniao dos 5 agrupamentos) | 29 |
| especificacoes de grau declaradas | 16 |
| — graus individuais `E_7..E_14` | 8 |
| — caudas `T_s = Σ_{d=s..14} e_d`, `s = 7..14` | 8 |
| especificacoes redundantes (`T_14 ≡ E_14`) | 1 |
| **candidatos levados ao gate** | **464** |
| candidatos sem a spec redundante | 435 |
| fecham no gate congelado | 13 |
| **fecham nos quatro primos** | **11** |

`T_7` e a spec `grau7 + cauda8_14` que o proprio `contra_auditoria_p61_e7_e8.py` ja computa;
nao e spec inventada. Tabela por candidato: `outbox/tabelas/gate_graus_caudas_s1_311.csv`
(464 linhas).

**Leitura da multiplicidade:** 11 fechamentos em 464 testes e ~2,4 %. Sob a hipotese ingenua de
residuos uniformes e independentes, o esperado seria `464 × Π_p (1/(p-5))` ≈ 464 / 29.428.224 —
ou seja, ~0. Observar 11 ja diz, antes de qualquer nulo, que os fechamentos **nao** vem de
sorte aritmetica. Vem de estrutura — e a estrutura, medida abaixo, e trivial.

## 5. Os 11 fechamentos nos quatro primos sao identidade formal

Os 11 sao:

| spec | agrupamento::grupo | estratos `negs` | soma em cada primo |
|---|---|---|---|
| `E_7` | `individual::n=1` | {1} | 0, 0, 0, 0 |
| `E_7` | `individual::n=3` | {3} | 0, 0, 0, 0 |
| `E_7` | `individual::n=5` | {5} | 0, 0, 0, 0 |
| `E_7` | `individual::n=7` | {7} | 0, 0, 0, 0 |
| `E_7` | `individual::n=9` | {9} | 0, 0, 0, 0 |
| `E_7` | `individual::n=11` | {11} | 0, 0, 0, 0 |
| `E_7` | `individual::n=13` | {13} | 0, 0, 0, 0 |
| `E_7` | `paridade::negs_impar` | {1,3,5,7,9,11,13} | 0, 0, 0, 0 |
| `E_9` | `individual::n=7` | {7} | 0, 0, 0, 0 |
| `E_11` | `individual::n=7` | {7} | 0, 0, 0, 0 |
| `E_13` | `individual::n=7` | {7} | 0, 0, 0, 0 |

Em **todos os 11**, `elementary_coeff(14, n, d) = 0` para **todo** estrato `n` do grupo. A soma
nao e zero *mod* `p-5`: ela e zero **como inteiro**, em cada um dos quatro primos, e continuaria
zero para qualquer atribuicao de `count` e para qualquer `p`.

O mecanismo e visivel na funcao geradora dos coeficientes elementares de um multiconjunto com
`n` sinais `-1` e `14-n` sinais `+1`:

```
(1+x)^(14-n) · (1-x)^n = (1-x²)^n · (1+x)^(14-2n)
```

Para `n = 7` o segundo fator e `1`, sobra `(1-x²)^7`, que so tem potencias pares: **todo grau
impar zera**, o que da `E_7`, `E_9`, `E_11`, `E_13` em `n=7` de uma vez. Para os demais `n`
impares, `E_7` zera por **pareamento**: em `(1-x²)^n (1+x)^(14-2n)` com `n` impar **≤ 7**, os
termos `j` e `n-j` tem binomios iguais (`C(14-2n, 7-2j) = C(14-2n, 7-2n+2j)`) e sinais opostos,
e cancelam aos pares; para `n` impar **> 7**, a antissimetria `c(n,d) = (-1)^d · c(14-n,d)`
reduz a `n' = 14-n < 7`, que ja e zero — a antissimetria entra como **segundo** passo, nao
como o passo. Sozinha ela daria apenas `c(n,7) = -c(14-n,7)`, o que nao forca nenhum dos dois
a zero (em `n=2`, `c(2,7) = -264 ≠ 0`). A avaliacao numerica do script confirma os 11 zeros
independentemente deste argumento.
`paridade::negs_impar` fecha porque e a soma dos sete `n` impares, cada um ja zero.

**Isto e literalmente o colapso que `S1-311` manda pivotar** — "se falhar ou colapsar para
identidade, pivotar para orbitas" — e e o mesmo modo de falha de `R-13`, na forma mais completa
possivel: nao apenas identidade em `Z[p]`, mas identidade que nem depende de `p`.

## 6. Os dois modelos nulos, medidos no mesmo conjunto de pontos (criterio 3)

### 6.1 Nulo de emparelhamento

Permutei a coluna `count` entre os estratos, dentro de cada primo — preservando `|D4|` por primo
e a forma fechada dos coeficientes — e reapliquei o gate as 464 combinacoes.

| metrica | ⟨·⟩ ± σ | min | max | M |
|---|---|--:|--:|--:|
| fechamentos por permutacao (gate congelado) | 13,020 ± 0,140 | 13 | 14 | 200 |
| fechamentos por permutacao (exigindo os 4 primos) | 11,020 ± 0,140 | 11 | 12 | 200 |

- observado real: **13** no gate congelado, **11** nos quatro primos;
- permutacoes com ao menos 1 fechamento nos quatro primos: **200/200**;
- 200 permutacoes, acima do piso de 20 exigido. ⚠️ Com `M=200`, o percentil extremo resolvivel
  e `1 − 1/200` = p99,5; nada aqui e afirmado alem disso.

**Leitura:** o valor real (11) e igual a media do nulo (11,02) e igual ao **minimo** observado
em 200 permutacoes. O fechamento nao carrega **nenhuma** informacao sobre o emparelhamento
estrato↔contagem. Isso e o esperado dado §5: se os coeficientes sao identicamente zero, embaralhar
counts nao muda coisa alguma. Mas o nulo nao e via independente: e consequencia deterministica da secao 5, e o
mesmo vale para os 2 fechamentos restantes, porque 57/57 counts sao congruentes a 0 mod 4.
Poder de refutacao contra os 13 fechamentos realizados: nulo.

### 6.2 Teste de identidade formal (anti-`R-13`)

Script: `outbox/codigo/nulo2_fora_do_gate.py`. Saida: `outbox/tabelas/saida_nulo2_fora_do_gate.txt`.

**Para os 11 de §5:** a soma e zero para qualquer `count` e qualquer `p` — incluindo `p` composto
e `p` negativo, porque `p` nao aparece na expressao. Colapso confirmado, sem necessidade de
avaliacao numerica.

**Para os 2 fechamentos restantes** (§8): sao o mesmo objeto sob dois agrupamentos — `T_9` sobre
o grupo do estrato all-positive, que aparece como `individual::n=0` e `complemento::pair=0`.
Esses **nao** tem coeficientes zero, e foram avaliados fora do gate em primos `p ≡ 1 mod 4` nao
usados no gate:

| p | tipo | `N_all_positive(p)` | `S(p) = N · 3473` | `mod = p−5` | residuo | fecha | massa |
|--:|---|--:|--:|--:|--:|---|---|
| 61 | gate | 0 | 0 | 56 | 0 | sim | **vazia** |
| 73 | gate | 0 | 0 | 68 | 0 | sim | **vazia** |
| 89 | gate | 0 | 0 | 84 | 0 | sim | **vazia** |
| 97 | gate | 1680 | 5.834.640 | 92 | 0 | sim | real |
| 101 | fora do gate | 0 | 0 | 96 | 0 | sim | **vazia** |
| 109 | fora do gate | 1680 | 5.834.640 | 104 | **32** | **nao** | real |
| 113 | fora do gate | 2520 | 8.751.960 | 108 | **72** | **nao** | real |

`3473 = Σ_{d=9..14} C(14,d) = 23 × 151`.

**Mecanismo do fechamento em `p=97`:** `mod = 92 = 4 × 23`. O fator 23 vem do **coeficiente**,
que e constante em `p`; o fator 4 vem de `N_all_positive(97) = 1680 = 4 × 420`, que e especifico
de `p=97`. Nao e identidade formal — e **coincidencia aritmetica de um unico primo**, refutada
por `p=109` e `p=113`, que tem massa all-positive real e nao fecham.

**Braco composto/negativo, declarado e nao simulado:** para `T_9` sobre `negs=0`, `S(p)` contem
`N_all_positive(p)`, que nao tem forma fechada no bundle. O candidato **nao e expressao
polinomial em `p`**, entao o modo de falha exato de `R-13` nao e nem formavel para ele. Nao
avaliei esse braco e **nao afirmo nada sobre ele**; o braco que importava — primos reais fora do
gate — foi avaliado e refutou o candidato.

## 7. Dependencia de massa all-positive — a declaracao que `S1-311` exige textualmente

**Dos 464 candidatos, exatamente 2 dependem de `N_all_positive`** (o estrato `zeros=0, negs=0`),
e sao os dois de §6.2. Os 11 de §5 **nao** dependem: seus grupos nao contem o estrato `negs=0`.

E aqui esta a razao pela qual a dependencia importa, que e uma **anomalia** e nao um detalhe:

```
p       61     73     89     97    101    109    113
N       0      0      0     1680    0     1680   2520
|D4|/2^14  666,7 1423,3 3260,6 4663,4 5514,2 7559,5 8773,0
```

`N_all_positive` e **zero** em `p = 61, 73, 89` e `101`, e nao-zero apenas em `97, 109, 113` — a
ordens de magnitude do heuristico `|D4|/2^14`, que suporia todos os 14 fatores independentes.
Todos os sete primos sao `≡ 1 mod 4`; `p mod 8` e `p mod 32` nao separam os casos.

**O teste que distingue bug de fenomeno, e o resultado dele.** As tabelas de `p=61/73/89` vieram
de um modulo Python (`auditoria_classificacao_quadratica_c4_gamma`) que **nao esta no bundle**, e
a de `p=97` veio do `.cpp` que **esta**. A montagem conferiu as colunas de **coeficiente** contra
a forma fechada (86 linhas, 0 divergencias) mas a coluna **`count` nunca foi conferida entre as
duas implementacoes**. Reenumerei `D4` do zero com `FACTORS`, `chi` e `factor_value` copiados
verbatim do `.cpp` congelado (`outbox/codigo/reenumera_counts_controle.cpp`, parametrizado em `p`,
gravando **fora** de `obsidian/`):

- `d4_count == (p-2)(p-3)(p-4)(p-5)` nos sete primos: **ok**;
- **57 estratos comparados contra as tres CSVs congeladas, 0 divergencias**
  (`outbox/tabelas/saida_controle_counts.txt`), incluindo a ausencia de `negs=0` em 61/73/89.

**Portanto e fenomeno, nao bug de implementacao** — com a independencia qualificada. Dos 57
estratos comparados, a independencia e **real nos 42** de `p=61/73/89` (modulo Python ausente
× definicoes do `.cpp`) e **definicional nos 15** de `p=97`, porque `FACTORS`, `chi` e
`factor_value` do controle sao copia verbatim de `granular_p97_estratos_sinais.cpp`, o mesmo
programa que produziu a tabela congelada de `p=97`. Os zeros que constituem a anomalia estao
em 61/73/89, exatamente os estratos onde a comparacao e genuinamente cruzada. Nao interpreto o fenomeno — esta fora do escopo desta tarefa e
vai como oportunidade em `propostas.md`.

## 8. Achado sobre o proprio gate — reportado antes de interpretar

**Esperado:** cada linha do gate julga os quatro primos. **Observado:** 2 dos 29 grupos —
`individual::n=0` e `complemento::pair=0` — existem em **um** primo so (`p=97`), porque
`N_all_positive = 0` nos outros tres. O gate congelado ignora estrato ausente, entao julga esses
grupos com **um** residuo e ainda assim escreve `FECHA`/`FALHA` na mesma coluna que os grupos
completos.

**Por que e estranho:** `S1-311` diz textualmente que o candidato "deve fechar nos quatro
primos". Um grupo com um residuo so nunca satisfez isso, mas o artefato nao registra a diferenca.

**Por que passou despercebido ate agora:** em `S1-309`, com a spec `e₇+e₈`, esses dois grupos
deram `FALHA` (residuo 64 em `p=97`). O defeito era latente. Sob graus e caudas ele **acorda**:
com `T_9` os dois passam a `FECHA` com um unico residuo.

**Medi as duas leituras, lado a lado:**

| leitura | fecham nos 4 primos |
|---|--:|
| gate congelado (estrato ausente e ignorado) | 11 |
| variante materializada (estrato ausente entra com `count=0`) | 13 |

Na variante materializada os 2 extras fecham em `p=61,73,89` por **soma vazia** — `0 = 0` porque
nao ha massa —, com cancelamento real so em `p=97`. Reportei as duas porque nenhuma e obviamente
a certa, e **nao adotei uma como criterio**: o resultado principal (§0) usa o gate congelado,
como as Instrucoes mandam. Sob as duas leituras o **veredito** e o mesmo, mas o
**criterio que o sustenta** nao e. Sob o gate **congelado**, fecha o ramo pre-registrado do
criterio de morte de §1: todo candidato que fecha nos quatro primos colapsa para identidade.
Sob a variante **materializada**, esse ramo **nao** dispara — os 2 extras fecham nos quatro
primos e nao sao identidade (`coeficientes_todos_zero=False` na saida do proprio script), e
para `T_9` o anti-`R-13` de §6.2 nem e formavel, porque o candidato nao e polinomio em `p`. O
que os refuta e a avaliacao em `p=109` e `p=113` — primos **fora do gate declarado**, isto e,
um **teste substituto**, nao pre-registrado.

## 9. O que medi, o que nao medi, e o limite do que afirmo (criterio 1)

**Medi:**
- as 464 combinacoes de 5 agrupamentos pre-registrados × 16 especificacoes de grau, no gate
  completo dos quatro primos, pela forma fechada;
- o nulo de emparelhamento com 200 permutacoes;
- o teste anti-`R-13` fora do gate em `p = 101, 109, 113`;
- a coluna `count` das tres CSVs congeladas contra reenumeracao independente de `D4`.

**Nao medi:**
- agrupamentos fora dos 5 pre-registrados — proibido pelas Instrucoes, e seria inventar familia
  depois de ver o resultado;
- graus `d < 7`, fora da faixa que `S1-311` declara;
- orbitas — `S1-311` manda pivotar para elas **se** o gate reprovar, e o pivo nao e desta tarefa;
- `X_k` e `W_3` — excluidos por escrito;
- o braco composto/negativo do anti-`R-13` para `T_9` (§6.2), nao formavel;
- se o lab avancou depois de 04/ago e ja executou `S1-311` no legado — nao ha fonte no bundle
  que permita, como a propria montagem registrou. **Nao encontrei sinal de que tenha avancado**,
  mas ausencia de sinal num bundle congelado nao e evidencia.

**O limite do que afirmo:** afirmo que, **nas quatro tabelas de estratos congeladas neste
bundle**, nenhuma das 464 combinacoes de grau/cauda × agrupamento produz candidato que fecha nos
quatro primos e sobrevive aos dois controles. Nao afirmo nada sobre graus/caudas em outros
agrupamentos, em outros primos, ou sobre `c₄(Γ_e)` fora da decomposicao por estratos de sinais.
Nao afirmo originalidade: o portao de precedencia da montagem mediu ausencia destes simbolos em
tres arquivos do `brain`, e ausencia de precedente nao prova ineditismo.

## 10. Sobre a montagem (criterio 6)

Conferi os quatro itens medidos na montagem. **Os quatro estao corretos**, e a conferencia foi
mais ampla que a original (244 celulas contra 86 linhas, 0 divergencias em ambas). O item 2 e a
razao pela qual esta tarefa custou minutos em vez de horas: sem ele, eu teria reenumerado `p=97`
por habito.

Um desvio de redacao, nao de medicao: as Instrucoes falam em "as tres CSVs" (item 1) e "as quatro
CSVs de entrada" (itens 2 e 3). Sao **tres arquivos** cobrindo **quatro primos** —
`classificacao_excecoes_agregados_e7_padroes.csv` traz `p=73` e `p=89` juntos. Nao muda nenhum
numero; registro para nao silenciar.

Uma lacuna real, que nao e erro da montagem mas limita a auditoria: o modulo
`auditoria_classificacao_quadratica_c4_gamma` (de onde vem `FACTORS` e `chi` para `p=61/73/89`)
**nao esta no bundle** e nao aparece nas exclusoes de `prova-contexto.md`. Contornei reenumerando
com as definicoes do `.cpp` (§7) e as contagens bateram, entao a lacuna esta fechada **para esta
tarefa** — mas segue aberta para a proxima montagem deste lab. Vai como oportunidade.

## 11. Reproducao

Da raiz do repositorio:

```bash
cd research/tarefas/T-050/outbox && python codigo/gate_graus_caudas_s1_311.py
```

```bash
cd research/tarefas/T-050/outbox && g++ -O2 -o codigo/reenumera_counts_controle.exe codigo/reenumera_counts_controle.cpp && ./codigo/reenumera_counts_controle.exe > tabelas/reenumera_counts_controle.csv && python codigo/confere_counts_controle.py && python codigo/nulo2_fora_do_gate.py
```

Ambiente: Windows 11, Python 3.14.7, g++ (MinGW-W64 UCRT) 15.2.0, `-O2`, monothread. A
reenumeracao dos sete primos leva 12,8 s de relogio; o resto e instantaneo. Nenhum dos scripts
escreve fora de `research/tarefas/T-050/outbox/`; os scripts congelados do legado, que gravam por
caminho hardcoded em `obsidian/`, **nao foram executados**.

Toda tabela desta entrega sai de:
`outbox/codigo/gate_graus_caudas_s1_311.py` (§3–§6.1, §8),
`outbox/codigo/reenumera_counts_controle.cpp` + `confere_counts_controle.py` (§7),
`outbox/codigo/nulo2_fora_do_gate.py` (§6.2, §7).
Entradas: as tres CSVs congeladas em
`bundle/arquivos/obsidian/labs/sato_tate_vertical_cliques/resultados/`, com os sha256 de
`bundle/prova-contexto.md` conferidos no inicio da rodada.

## 12. Conserto de texto aplicado a partir de `RC-T-050` (T-050, reescopo de 2026-08-25)

**Nenhuma medicao foi refeita e o gate nao foi reexecutado.** Nada aqui altera numero,
veredito, rigor, retratacao ou escopo: sao as sete edicoes de texto da secao `Menor conserto`
de `RC-T-050`, mais a reconciliacao do rotulo da saida que a devolucao nomeou. O negativo
cientifico de `S1-311` fica de pe e o rigor segue **R2**.

**Verificacao previa (comandos rodados nesta rodada, so leitura e aritmetica):**

- `sha256sum outbox/resultado.md outbox/codigo/gate_graus_caudas_s1_311.py
  outbox/tabelas/saida_gate_graus_caudas_s1_311.txt` — os tres bateram com os hashes
  congelados em `bundle/instrucoes.md` (`1662eb1f…`, `73cc6549…`, `4826e253…`) antes da
  edicao;
- `python -c "print(56*68*84*92)"` -> `29428224`, confirmando o produto do item 6;
- `grep -c` por `via independente`, `insatisfaz`, `poder nulo`, `29.399.424`, `29.428.224`,
  `pareamento`, `definicional`, `veredito_pos_anti_R13`, `estagio` em `outbox/resultado.md`:
  **nenhuma** das sete edicoes estava aplicada, entao o ramo do criterio de morte que manda
  registrar divergencia em vez de editar nao disparou para nenhum item;
- `python -m py_compile outbox/codigo/gate_graus_caudas_s1_311.py` — apenas checagem de
  sintaxe da edicao; **o gate nao foi executado**.

### Item 1 — secoes 0 e 6.1: o nulo de emparelhamento teve poder nulo

**Antes (secao 0):**

```
- **rigor alcancado:** R2 (computacional local, reprodutivel, com dois controles
  pre-registrados medidos).
```

**Depois (secao 0):** o R2 e mantido, agora apoiado explicitamente na reprodutibilidade
(quatro primos no gate mais tres fora, por duas rotas); declara que o nulo teve **poder
nulo** contra os 13 fechamentos realizados, com `57/57 counts congruentes a 0 mod 4` como
razao (medida de `RC-T-050`, achado 1), e que ele **nao** e contado como um dos controles que
sustentam o rigor. Texto integral no inicio da secao 0.

**Antes (secao 6.1, ultima frase):**

```
o nulo confirma o diagnostico por via independente.
```

**Depois (secao 6.1, ultima frase):**

```
Mas o nulo nao e via independente: e consequencia deterministica da secao 5, e o
mesmo vale para os 2 fechamentos restantes, porque 57/57 counts sao congruentes a 0 mod 4.
Poder de refutacao contra os 13 fechamentos realizados: nulo.
```

### Item 2 — secao 1: a terceira conjuncao do criterio de sucesso era insatisfazivel

**Antes:** a secao 1 encerrava em *"Fecharam 11 — e os 11 sao identidade formal. Detalhe em
§5 e §6."*, sem nenhuma nota sobre a satisfatibilidade do criterio de sucesso.

**Depois:** paragrafo novo, imediatamente apos, registrando que a terceira conjuncao —
"fecha com frequencia baixa sob o nulo de emparelhamento" — era **insatisfazivel para o
conjunto de candidatos realizado**, com a razao (os 13 fechariam em toda permutacao), e que
isso **nao** afeta o criterio de morte, que foi o ramo que disparou.

### Item 3 — secao 8: veredito separado do criterio

**Antes:**

```
Sob qualquer das duas leituras o veredito nao muda, porque §6.2
refuta os dois extras fora do gate.
```

**Depois:** o veredito e o mesmo nas duas leituras, mas o **criterio que o sustenta** nao e:
sob o gate congelado fecha o ramo pre-registrado do criterio de morte; sob a variante
materializada esse ramo **nao** dispara (os 2 extras fecham e nao sao identidade,
`coeficientes_todos_zero=False`; para `T_9` o anti-`R-13` nem e formavel), e o que os refuta e
a avaliacao em `p=109` e `p=113`, primos **fora do gate declarado** — teste substituto, nao
pre-registrado.

### Item 4 — secao 5: argumento de pareamento no lugar da antissimetria

**Antes:**

```
Para os demais `n`
impares, `E_7` zera pela antissimetria `c(n,d) = (-1)^d · c(14-n,d)` no grau central `d = 7`.
```

**Depois:** pareamento como argumento principal — para `n` impar `<= 7` os termos `j` e `n-j`
tem binomios iguais e sinais opostos e cancelam aos pares; para `n` impar `> 7` a antissimetria
reduz a `n' = 14-n < 7`, ja zero. A frase registra que a antissimetria sozinha daria apenas
`c(n,7) = -c(14-n,7)` (contraexemplo `c(2,7) = -264`), e que a avaliacao numerica do script
confirma os 11 zeros independentemente.

### Item 5 — secao 7: independencia qualificada

**Antes:**

```
**Portanto e fenomeno, nao bug de implementacao.** As duas implementacoes independentes
concordam, contagem por contagem.
```

**Depois:** mesma conclusao, com a independencia qualificada — **real nos 42** estratos de
`p=61/73/89`, **definicional nos 15** de `p=97`, porque `FACTORS`, `chi` e `factor_value` do
controle sao copia verbatim de `granular_p97_estratos_sinais.cpp`; e a nota de que os zeros da
anomalia estao em 61/73/89, onde a comparacao e genuinamente cruzada.

### Item 6 — secao 4: o produto `(p-5)`

**Antes:** `464 / 29.399.424`

**Depois:** `464 / 29.428.224`

Conferido por `56*68*84*92 = 29428224`. A leitura da secao 4 era de ordem de grandeza e nao
muda; o valor nao e usado em nenhuma outra conta do documento.

### Item 7 — artefato: o estagio nomeado na linha final

**Antes** (`outbox/codigo/gate_graus_caudas_s1_311.py:454`):

```
    print(f"  veredito_do_gate: {'REPROVOU_GRAUS_E_CAUDAS' if not fecham4 else 'HA_CANDIDATO'}")
```

**Depois:**

```
    veredito_estagio = (
        "REPROVOU_GRAUS_E_CAUDAS" if not fecham4 else "HA_CANDIDATO(%d)" % len(fecham4)
    )
    print("  estagio: graus_e_caudas (gate congelado, antes dos controles)")
    print(f"  veredito_do_estagio_graus_e_caudas: {veredito_estagio}")
    print("  veredito_final_pos_anti_R13: NENHUM_SOBREVIVENTE"
          " -- fora deste estagio; ver nulo2_fora_do_gate.py e resultado.md secao 6.2")
```

### Reconciliacao adicional — `tabelas/saida_gate_graus_caudas_s1_311.txt:94`

**Antes:**

```
  veredito_do_gate: HA_CANDIDATO
```

**Depois:**

```
  estagio: graus_e_caudas (gate congelado, antes dos controles)
  veredito_do_estagio_graus_e_caudas: HA_CANDIDATO(11)
  veredito_final_pos_anti_R13: NENHUM_SOBREVIVENTE -- fora deste estagio; ver nulo2_fora_do_gate.py e resultado.md secao 6.2
```

`HA_CANDIDATO` foi **preservado** como veredito daquele estagio, agora nomeado, e distinguido
do veredito final apos os controles — que e o "nenhum candidato sobreviveu" da secao 0. A saida
foi reconciliada **a mao**, sem reexecutar o programa, como as Instrucoes mandam; ela reproduz
literalmente o que o `print` editado emitiria com `len(fecham4) = 11`, o valor que a propria
linha `fecham_nos_quatro_primos=11` da saida ja publica. Terminacao de linha CRLF preservada.

**Fora de escopo, nao tocado:** `RC-T-050` (severidade e estado sao do revisor), o negativo
cientifico, o rigor R2, as propostas, e qualquer superficie canonica. Nada foi escrito fora de
`outbox/`.
