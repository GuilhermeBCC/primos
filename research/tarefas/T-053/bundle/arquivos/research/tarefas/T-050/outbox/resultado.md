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
atualizado_em: 2026-08-16
---

# T-050 — S1-311: graus individuais 7..14 e caudas no gate completo

## 0. Estado de execucao

- **execucao:** `falhou --por-criterio-de-morte` — a metade **cientifica** do criterio
  de morte disparou. Nenhum candidato sobreviveu.
- **rigor alcancado:** R2 (computacional local, reprodutivel, com dois controles
  pre-registrados medidos).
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
residuos uniformes e independentes, o esperado seria `464 × Π_p (1/(p-5))` ≈ 464 / 29.399.424 —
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
impares, `E_7` zera pela antissimetria `c(n,d) = (-1)^d · c(14-n,d)` no grau central `d = 7`.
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
counts nao muda coisa alguma — o nulo confirma o diagnostico por via independente.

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

**Portanto e fenomeno, nao bug de implementacao.** As duas implementacoes independentes
concordam, contagem por contagem. Nao interpreto o fenomeno — esta fora do escopo desta tarefa e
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
como as Instrucoes mandam. Sob qualquer das duas leituras o veredito nao muda, porque §6.2
refuta os dois extras fora do gate.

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
