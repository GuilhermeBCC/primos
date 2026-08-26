---
id: T-053-resultado
tipo_documento: operacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-2
tarefa_id: T-053
papel: agente-cientifico
prefixo: STV
criado_em: 2026-08-20
atualizado_em: 2026-08-25
---

# T-053 — S1-311, clausula final: orbitas de D4 sob `G = S4 x C2`

## 0. Estado de execucao

- **execucao: `passou`.** Nenhuma das duas metades do criterio de morte disparou, e o
  criterio de sucesso **como esta pre-registrado** — *"nao e identidade formal em `Z[p]`"* —
  e satisfeito por **36** candidatos. As duas leituras do controle decisivo discordam sobre
  esses 36, mas nao sao co-iguais: a formula pre-registrada nomeia o anel, e por isso vincula
  a leitura de §7.2; §7.1 e uma operacionalizacao dela que a **propria entrega mede
  invalida** (36 falsos positivos). O veredito sob a outra leitura tambem esta emitido em §8,
  e a divergencia de montagem segue registrada em `OP-236`. Detalhe em §8. **`passou`
  significa apenas que a execucao satisfez o criterio pre-registrado** (papel §8): nao e
  hipotese provada nem claim confirmado, e §7.5 continua valendo integralmente.
- **rigor alcancado:** R2 (computacional local, reprodutivel, ground truth conferido contra
  tabela congelada antes de qualquer resultado, dois controles pre-registrados medidos,
  incluindo o **poder** do nulo que `RC-T-050` achado 1 cobra).
- **metade formal do criterio de morte:** **nao** disparou. Todos os artefatos do gate
  reproduziram; nada foi devolvido; o bundle bastou.

Isto **nao** e claim promovido nem classificacao. Quem julga merito e o `revisor-critico`;
quem integra e o `revisor-integrador`.

## 1. Hipotese pre-registrada

Escrita antes de qualquer medicao, em `outbox/hipotese-pre-registrada.md`
(sha256 dos primeiros 16 hex: `72e927dc855dbec8`).

- **Hipotese:** se a camada vertical de `c4(Gamma_e)` deixa residuo aritmetico numa resolucao
  mais fina que os estratos `(zeros, negs)`, entao alguma orbita `O` sob `G = S4 x C2` tem
  `T_O(p) ≡ 0 mod (p-5)` nos quatro primos **e** nao e identidade formal.
- **Criterio de sucesso:** `>=1` candidato fecha nos quatro primos **e** nao e identidade
  formal **e** o nulo de emparelhamento tem poder medido `> 0` e o candidato fecha com
  frequencia baixa sob ele.
- **Criterio de morte (verbatim de `tarefa.md`):** nenhuma orbita fechar nos quatro primos,
  **ou** toda orbita que fecha ter vetor de coeficientes identicamente zero.

Duas **predicoes estruturais** foram registradas junto, para que a conferencia fosse
falseavel e nao retrospectiva. Ambas se confirmaram:

| predicao | medicao | fonte |
|---|---|---|
| `zeros = 0` em todo `D4`; histograma vive em `{-1,+1}^14`, `<= 16384` padroes | confirmada: `estratos_negs_ocupados` = 15 em `p=97`, e a coluna `zeros` bate 0 nas 15 linhas congeladas | `outbox/tabelas/saida_gate_orbitas_s1_311.txt` |
| `W_S` constante em cada orbita, logo `T_O = |O| · W_rep` | confirmada: 114.688 pares (orbita, primo) conferidos, **0 violacoes**, desvio maximo 0 | idem, secao `[PREDICAO_2_W_CONSTANTE_NA_ORBITA]` |

A segunda predicao tem consequencia que importa para ler o resto: a orbita nao produz um
objeto novo alem da soma de caracteres individual — ela a **pesa** por `|O|`. Sob `G`, nao
existe refinamento mais fino de `e_d` do que este.

## 2. Rota do enumerador (criterio de aceitacao 7 / conflito 1 / `OP-174`)

O enumerador parametrizado de `T-050` nao esta no bundle. Reescrevi a partir do ancestral
congelado `arquivos/legacy/labs/sato_tate_vertical_cliques/validacoes/granular_p97_estratos_sinais.cpp`,
em `outbox/codigo/enumera_padroes_sinais.cpp`. Duas mudancas, exatamente as que as Instrucoes
preveem, e nada mais:

1. **`p` parametrizado:** `std::array<int, 97> chi` → `std::vector<int> chi(p)`, `p` vem de
   `argv`. `all_factors()`, `factor_value()`, `mod_norm()` e a construcao de `chi` estao
   verbatim do ancestral;
2. **acumulador trocado:** `count[zeros][negs]` → histograma sobre o **padrao de sinal**
   (mascara de 14 bits, bit `i` = 1 sse `chi(fator_i) = -1`).

A mudanca 2 e mais forte do que "agregar por orbita", e de proposito: o padrao de sinal e
estritamente mais fino que `(zeros, negs)` **e** que a orbita, entao os dois se recuperam
dele sem reenumerar `D4`. Como `zeros = 0` sempre (predicao 1), ha no maximo `2^14 = 16384`
padroes, e a soma sobre orbita sai de `T_O = Σ_{S∈O} W_S` com `W = ` transformada de
Walsh-Hadamard do histograma — `14 × 16384` operacoes por primo em vez de reenumerar.

**A perda medida foi a que as Instrucoes anteciparam** ("poucas linhas"), e nao maior:
confirmo, e nao ha achado aqui. Custo total, medido por `time` sobre o laco unico que gera os
20 histogramas do zero: **34,529 s** de parede para `p = 13` a `p = 197`, somando
**6.361.735.296** quadruplas de `D4` (`Σ_p (p-2)(p-3)(p-4)(p-5)` sobre os 20 primos).
Ambiente: `g++ -O2 -march=native`, MinGW-W64 x86_64-ucrt-posix-seh 15.2.0, Windows 11,
execucao de um nucleo (sem threads).

## 3. Ground truth — conferido antes de qualquer interpretacao (papel §3)

Nenhum numero abaixo foi lido antes destas conferencias passarem. Todas saem no **output**
dos proprios programas, nao em teste separado.

| conferencia | quantidade | divergencias | fonte |
|---|--:|--:|---|
| sha256 das fontes congeladas do bundle contra `prova-contexto.md` | 65 | **0** | conferido no aceite |
| celulas de `granular_p97_estratos_sinais.csv` recomputadas pelo enumerador novo | 120 | **0** | `enumera_padroes_sinais.exe 97 ... <csv congelado>` |
| valores-resumo do `.txt` congelado de `p=97` (`grau7_res=68`, `grau8_res=48`, `grau7_plus_8_res=24`, `todos_graus_positivos_res=8`, `produto_formula_res=8`) | 5 | **0** | idem |
| celulas das 3 tabelas de estratos congeladas (61/73/89/97), 57 linhas | 228 | **0** | `gate_orbitas_s1_311.js` |
| linhas do gate congelado `mapa_estratos_nao_globais_s1_309.csv` reproduzidas | 29 | **0** | idem |
| `91` pares → 7 classes `Q1..Q7` nos tamanhos que o modulo congelado declara | 7 | **0** | idem |
| `|D4| = (p-2)(p-3)(p-4)(p-5)` nos 20 primos (`d4_count` = `expected_d4`, `d4_ok`) | 20 | **0** | enumerador |
| `chi` de Legendre: `Σ chi = 0`, imagem em `{-1,0,1}`, `chi(-1) = +1` | 20 primos | **0** | enumerador |
| mascaras reconferidas pela rota verbatim (`factor_value` + `chi`) contra a rota rapida | 193/primo | **0** | enumerador |

**Correcao de fonte, exigida pela devolucao formal do evento `000016` e medida por mim antes
de escrever.** A linha do `|D4|` atribuia a conferencia dos 20 primos a
`gate_orbitas_s1_311.js`, pela cadeia de `idem` que comeca na linha das tabelas de estratos.
A atribuicao estava **errada**: aquele script imprime `|D4|=` em **7** primos
(`TODOS = GATE_PRIMES + FORA_DO_GATE = 61, 73, 89, 97, 101, 109, 113`, linhas 21-23 e 152-160),
e `tabelas/saida_gate_orbitas_s1_311.txt` tem exatamente **7** linhas `|D4|=`. A fonte certa e
o **enumerador**, que imprime `d4_count`, `expected_d4` e `d4_ok` para cada `p` que recebe
(`enumera_padroes_sinais.cpp` linhas 171 e 179) e que rodou nos 20 primos de `p=13` a `p=197`
(§2). Reconferi regenerando `p=13` com o `.exe` congelado da outbox: `d4_count=7920`,
`expected_d4=7920`, `d4_ok=True`, `status_ground_truth: PASSOU`, e
`tabelas/hist_sinais_p13.csv` saiu com o mesmo `sha256`
(`d55c354c968f1f5c60f82bf6b95f1e05101ac34c58180bb8e7ca4051795e2643`). **O denominador 20 esta
certo e o preambulo desta secao continua valendo**: a conferencia sai no output do programa.
A mesma conferencia existe ainda como `throw` silencioso em `modelo_p_u_blind.js` linhas
110-111 (`AJUSTE` de 16 + `CEGOS` de 4 = 20) e em `polinomialidade_anti_r13.js` linhas
104-105 (16 primos), mas essas sao redundantes e **fora** do output, e por isso nao sao a
fonte que a tabela cita.

`grupo_ordem = 48`, `orbita_respeita_classe = true`: a acao `transform_factor(f, perm,
swap_anchor)` que reconstrui em JS reproduz a particao congelada dos 91 pares em
`{Q1:4, Q2:12, Q3:12, Q4:24, Q5:24, Q6:12, Q7:3}`.

**Conferencia independente do item 3 da montagem.** `N_all_positive(p)` medido pela minha
enumeracao: `0, 0, 0, 1680, 0, 1680, 2520` para `p = 61, 73, 89, 97, 101, 109, 113` —
identico ao que `OP-115` congela. A montagem esta certa neste item.

## 4. Multiplicidade — o denominador, antes de qualquer fechamento (criterio 4)

| quantidade | valor |
|---|--:|
| subconjuntos dos 14 fatores | 16.384 |
| orbitas sob `G` (incluindo o conjunto vazio) | 572 |
| **orbitas ao gate, graus `d = 1..14`** | **571** |
| candidatos de nivel 2 (5 agrupamentos pre-registrados sobre o rotulo de grau da orbita) | 27 |
| **total de candidatos ao gate** | **598** |
| fecham nos quatro primos (nivel 1) | 256 |
| fecham nos quatro primos (nivel 2) | 4 |
| **total de fechamentos** | **260** |

Orbitas por grau, e quantas fecham:

| grau | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| orbitas | 2 | 7 | 18 | 40 | 68 | 96 | 108 | 96 | 68 | 40 | 18 | 7 | 2 | 1 |
| fecham | 2 | 7 | 18 | 40 | 49 | 73 | 30 | 28 | 4 | 3 | 1 | 1 | 0 | 0 |

**Leitura da multiplicidade, e ela e o contrario da de `T-050`.** `T-050` levou 464
candidatos e teve 11 fechamentos (~2,4 %). Aqui sao 260 fechamentos em 598 candidatos —
**43,5 %**. Uma taxa dessa ordem nao e "candidato raro sobrevivendo ao acaso": e sinal de que
o gate esta medindo uma propriedade que quase metade da familia tem. §7 mede qual.

Tabela por candidato: `outbox/tabelas/gate_orbitas_s1_311.csv` (571 linhas) e
`outbox/tabelas/gate_agrupamentos_orbitas_s1_311.csv` (27 linhas).

## 5. `primos_presentes` em toda linha (criterio 5 / conflito 2 / `OP-116`)

Toda linha das duas tabelas traz `primos_presentes` e `status_incompleto`. Medicao:
**`primos_presentes = 4` em 598 de 598 linhas; `INCOMPLETO` em 0; linhas `INCOMPLETO`
contadas como fechamento: 0.**

**A familia de orbitas nao herda o defeito de `OP-116`, e a razao e estrutural, nao sorte.**
`T_O(p) = Σ_{x ∈ D4(p)} Σ_{S∈O} Π_{f∈S} chi(f(x))` e uma soma sobre **todo** `D4`, que e
nao-vazio em todo primo do gate. Nao existe "orbita ausente num primo" do jeito que existe
"estrato ausente num primo". A previsao da montagem — "sob orbitas o risco e maior, nao
menor" — **nao se confirmou**, e registro isso como o achado que e: o risco previsto vinha de
orbitas produzirem grupos de suporte estreito, mas o suporte de um candidato de orbita e o
`D4` inteiro, nao um estrato. Isto **nao** desfaz `OP-116`, que segue valendo para a familia
de estratos de `T-050`.

## 6. Controle 1 — nulo de emparelhamento, com o **poder medido** (criterio 6)

`RC-T-050` achado 1 mediu que este nulo teve poder **exatamente zero** em `T-050` (`57/57`
counts divisiveis por 4). Nao herdei nem assumi nenhum dos dois lados: medi para a minha
familia. O analogo para orbitas e permutar o histograma entre os 16.384 padroes de sinal
dentro de cada primo — preserva `|D4|` e a marginal do padrao.

| metrica | valor |
|---|---|
| permutacoes `M` | 200 (piso do papel: 20) |
| fechamentos por permutacao | ⟨·⟩ = **0,010** ± 0,099, min **0**, max **1** |
| observado real | **260** |
| candidatos que fecham em `200/200` permutacoes | **0** de 260 |
| **poder do nulo, por candidato que fechou** | **1,000** para os 260 (cada um fecha em `0/200`) |
| percentil extremo resolvivel | `1 − 1/200` = p99,5 |

**Aqui o nulo e um controle de verdade, ao contrario de `T-050`** — e a diferenca tem
mecanismo: em `T-050` os candidatos que fechavam tinham coeficiente identicamente zero, e
embaralhar `count` nao mexia neles; aqui o fechamento depende da estrutura geometrica de
`D4`, que a permutacao destroi.

**E, mesmo assim, ele nao decide a pergunta desta tarefa.** O nulo separa "estrutura" de
"acaso". Nao separa **estrutura aritmetica** de **identidade formal** — uma identidade formal
tambem e destruida pela permutacao e tambem daria poder 1,000. As Instrucoes ja diziam qual e
o controle decisivo, e e o proximo.

## 7. Controle 2 (decisivo) — anti-`R-13`, e ele **explica o gate inteiro**

### 7.1 Leitura literal do criterio pre-registrado

Instrucoes, controles, item 2, verbatim: *"Avalie o candidato como expressao em `p` **fora**
do gate: em primos `p = 1 mod 4` nao usados no gate (`101, 109, 113`) [...]. Se a igualdade
persistir ali, o candidato e identidade formal em `Z[p]`."*

Medicao: **os 260 fechamentos persistem em `101, 109, 113`.** Nenhum e refutado.
Ampliei para 16 primos `≡ 1 mod 4` (`13` a `157`): **os 260 fecham em 16/16.**

Pela letra deste criterio, **260 de 260 sao identidade formal** e a linha morre aqui.

### 7.2 Leitura verbatim de `R-13`, que e mais estrita e discorda

`RETRACTIONS.md` linha 21 define o modo de falha: *"sao polinomios puros em `p` → identidade
formal em `Z[p]` (vale composto/negativo/zero), sem conteudo aritmetico"*. O marcador nao e
"persiste noutros primos" — e **ser polinomio em `p`**, o que se testa e vale onde a
aritmetica nem existe.

Implementei esse teste em aritmetica exata (`BigInt` racional, sem ajuste numerico):
ajuste de polinomio em 5 primos, **predicao fora da amostra em 11**. Ground truth do proprio
testador: `|D4|` e polinomio de grau 4 conhecido, e o testador tem de redescobri-lo — grau
medido 4, `11/11` predicoes exatas, `P(5) = 0`.

| classe | orbitas | |
|---|--:|---|
| **FECHA e e polinomio em `p`** | **220** | identidade formal, no sentido exato de `R-13` |
| **FECHA e nao e polinomio em `p`** | **36** | sobrevivem a este criterio |
| FALHA e e polinomio em `p` | **0** | — |
| FALHA e nao e polinomio | 315 | — |

Para os 220, a identidade foi confirmada **onde a interpretacao aritmetica nao existe**,
como `R-13` exige — e o resultado e `220/220` em cada braco:

- `P(5) = 0` exato: **220/220**;
- `(p-5) | P(p)` em `p` composto `{9, 15, 21, 25, 33, 49}`: **220/220**;
- em `p` negativo `{-3, -7, -11}`: **220/220**;
- em `p = 0`: **220/220**.

Graus: 108 de grau 1, 103 de grau 2, 9 de grau 3.

**`FALHA & polinomio = 0` e o numero que importa: ser polinomio em `p` e condicao
suficiente para fechar o gate, sem uma excecao em 220.**

### 7.3 O mecanismo, testado como explicacao rival e nao como narrativa

Explicacao rival: `D4` e **vazio** em `p = 5` — conferido por enumeracao direta, nao por
extrapolacao: `F_5` tem so 3 valores fora de `{0,1}`, e nao ha 4 distintos, logo `|D4| = 0`.
Entao toda forma fechada de `T_O` se anula em `p = 5`; e **quando `(p-5)` divide a forma
identicamente**, o residuo `mod (p-5)` e zero em todo primo e o gate fecha por construcao.

Isso e falseavel, e prediz algo especifico: fechar `⟺` divisibilidade **identica** por
`(p-5)`, e **nao** apenas anular-se no ponto. Medido sobre as 439 orbitas que tem forma
fechada exata:

| | `(p-5)` divide identicamente | nao divide |
|---|--:|--:|
| **FECHA** | **249** | **0** — celula livre |
| **FALHA** | **0** — **forcada por algebra** | **190** |

**A celula `FALHA & divisivel` nao poderia ser diferente, e por isso nao e evidencia.** Se a
forma fechada e exata e `(p-5)` a divide identicamente, entao `T_O(p) ≡ 0 mod (p-5)` em todo
primo e o candidato fecha **necessariamente**: `FALHA & divisivel = 0` e consequencia
algebrica, nao medicao. O conteudo empirico do quadro esta inteiro na outra celula, e o que
se pode afirmar dela e **zero excecao na unica celula livre** (`FECHA & nao divide = 0`, em
249 fechamentos com forma fechada) — nao "concordancia 100,00 %", que soma o teorema à
medicao. E o discriminante e mesmo a divisibilidade identica, nao o ponto: **439 de 439**
modelos se anulam em `(p, u²) = (5, 1)` — inclusive os 190 que falham.

**Consequencia, e ela e sobre o gate e nao sobre os candidatos:** sobre as orbitas que
admitem forma fechada exata, o gate `mod (p-5)` de `S1-309`/`S1-311` se comporta como
**detector de divisibilidade por `(p-5)` na forma fechada**. Ele nao mede conteudo
aritmetico; mede uma propriedade algebrica da forma fechada do candidato. **O denominador,
declarado porque a frase nao vale como universal:** o quadro cobre **439 de 571** orbitas —
as que admitem forma fechada exata na escada de bases de §7.4 — e explica **249 de 256**
fechamentos. As **7** orbitas que fecham sem forma fechada (§7.4) ficam **fora** deste
mecanismo e nao estao cobertas pela afirmacao. Nao interpreto alem disso, e registro como
oportunidade.

### 7.4 Os 36 que sobrevivem a §7.2 — reportados antes de interpretar (papel §7)

**Esperado:** que o pivo para orbitas repetisse `T-050` — fechamentos colapsando em
identidade. **Observado:** 36 orbitas fecham nos 16 primos e **nao** sao polinomio em `p`.
**Por que e estranho:** `FALHA & polinomio = 0` diz que polinomialidade e suficiente para
fechar; estes fecham sem ela.

Testes que distinguem bug de fenomeno, e os resultados:

1. **fecham nos 16 primos, ou so nos 4 do gate?** — `36/36` fecham em 16/16;
2. **sao quasi-polinomios (polinomio dentro de cada classe `p mod 8`)?** — **0 de 36**;
3. **o ajuste foi azarado?** Reajustei numa amostra disjunta (`13,17,29,37,41`) —
   **0 de 36** viraram polinomio, e o **controle passou**: `220/220` dos ja classificados
   como polinomio seguem polinomio na outra amostra;
4. **tem forma fechada em `(p, u²)`, com `p = u² + v²` e `u` impar?** Ajuste exato em 16
   primos, predicao **cega** em 4 primos (`173, 181, 193, 197`) que foram **enumerados
   depois** de a hipotese ser formada. **Isto e busca de modelo, e a escada de bases fica
   declarada aqui e nao so no codigo:** `outbox/codigo/modelo_p_u_blind.js` linhas 73-79 tem
   **tres** bases de monomios `p^i (u²)^j` — **6, 10 e 15** monomios, graus totais 2, 3 e 4 —
   e escolhe, por candidato, a **menor que ajusta exato** (linhas 156-160). Distribuicao
   medida, recontada de `outbox/tabelas/modelo_p_u2.csv` coluna `base_usada`: das **439** com
   modelo exato, **425 usaram a base de 6**, **14 a de 10** e **0 a de 15**; entre os **29**
   sobreviventes com modelo, **24 usaram 6**, **5 usaram 10** e **0 a de 15**. Em todos,
   `livres = 0` (coluna `livres`, 0 linhas com valor diferente de zero em 439) — o sistema e
   determinado, o `rank` iguala o tamanho da base. Com 16 primos de ajuste, isso e 10 ou 6
   restricoes satisfeitas exatamente **alem** do ajuste, mais as 4 predicoes cegas:

| | |
|---|--:|
| dos 36, com modelo `(p, u²)` exato predizendo `4/4` cegos | **29** |
| destes, que dependem de `u` (algum coeficiente de `u²` nao nulo) | **29** |
| dos 36, sem modelo em nenhuma base testada (grau total `<= 4`) | **7** |

Ground truth do ajustador, nos dois sentidos: rejeita as bases de grau `<= 2` e `<= 3` para
o alvo `|D4|` de grau 4 (`true`, `true`), aceita a de grau `<= 4`, prediz `4/4` cegos, e da
coeficientes de `u²` exatamente **zero** — como tem de dar, porque `|D4|` nao depende de `u`.

Forma fechada legivel, exibida porque e curta e verificavel (orbita 38, grau 6, `|O| = 24`),
com coeficientes exatos na base `[1, p, u², p², p·u², u²²]` = `480, -336, 480, 48, -96, 0`:

```
T_O(p) = 48 · (p - 5) · (p - 2 - 2u²)
```

O fator `(p-5)` aparece **explicito** — e por isso ela fecha, pelo mecanismo de §7.3.

**O gate de tautologia nao foi aplicado as 29 formas em `(p, u²)`, e declaro por que.** Para
os 220 polinomios em `p`, §7.2 o roda inteiro (composto, negativo, zero — `220/220` em cada
braco). Para as formas em `(p, u²)` a avaliacao **nao existe**: conferi
`outbox/codigo/modelo_p_u_blind.js` e ele nao avalia em `p` composto, negativo ou zero. A
razao e que `u` vem de `p = u² + v²` com `u` impar, e **fora dos primos `≡ 1 mod 4` esse `u`
nao esta definido, ou esta ambiguo** — `25 = 3² + 4²` da `u = 3` sem ambiguidade, mas
`65 = 1² + 8² = 4² + 7²` da dois valores, e em `p` negativo ou zero a representacao nao
existe. O gate e, portanto, **parcialmente** aplicavel (compostos `≡ 1 mod 4` de
representacao unica), e nao o rodei nem nesse caso. **Consequencia declarada: as 29 formas em
`(p, u²)` permanecem nao testadas pelo gate de tautologia**, e nada nesta entrega as promove —
§7.5 diz explicitamente que nao afirmo conteudo aritmetico para elas.

**As 7 sem forma fechada** (orbitas 102, 103, 224, 479, 491, 517, 547; graus 7, 8, 7, 8, 12,
8, 11) sao o unico residuo desta tarefa para o qual **nao tenho forma fechada nenhuma** e que
mesmo assim fecham em 16/16 primos. Nao as investiguei alem disso: seria escopo de outra
tarefa, e vai como proposta.

### 7.5 O limite que nao se omite

**`R-13` sobreviveu a cinco predicoes cegas out-of-sample com erro zero e ainda assim era
erro semantico.** Predicao exata fora da amostra **nao** estabelece conteudo aritmetico.
O que §7.4 mede e apenas que os 36 nao sao polinomio em `p` — o modo de falha de `R-13` na
letra — e que 29 deles tem forma fechada em `(p, u²)`. **Se forma fechada em `Z[p,u]` e
conteudo aritmetico ou apenas a mesma identidade formal num anel maior, esta tarefa nao
decide, e eu nao decido.**

Registro tambem, sem cruzar: as Instrucoes anotam `C-074` (confirmado) como `c4(P_p)` via
**Somas de Jacobi**, "polinomial em `(p,u)`". A forma que medi e polinomial em `(p, u²)`. Os
objetos sao declaradamente distintos (`c4(P_p)` × `c4(Gamma_e)`), mas a **forma** e do mesmo
tipo, e isso e colisao de metodo que o `revisor-critico` precisa ver — foi exatamente busca
por tema, e nao por forma, que deixou uma cadeia algebricamente identica passar meses como
inedita.

## 7.6 Dependencia de massa all-positive — a declaracao que `S1-311` exige textualmente

Medida do jeito que decide: removida a massa all-positive dos primos do gate, o **veredito**
muda?

| | |
|---|--:|
| `N_all_positive` nos primos do gate | `61:0  73:0  89:0  97:1680` |
| fecham COM a massa | 256 |
| fecham SEM a massa | **0** |
| **dependem, no sentido de o veredito mudar** | **256 de 256** |

**Mas a dependencia nao distingue candidato nenhum, e o mecanismo mostra por que.** A mascara
`0` entra em `W_S` com coeficiente `+1` para **todo** `S`, entao remover `N_all_positive(97) =
1680` desloca todo `T_O` por `-1680·|O|` em `p=97`. Como `1680 = 18·92 + 24`, isto e
`1680 ≡ 24 mod 92`, o deslocamento so preservaria o residuo se `92 | 24·|O|` — o que nao vale
para **nenhum** dos 256 (conferido: `0 de 256`). A dependencia e consequencia de a massa
all-positive existir so em `p=97` entre os quatro primos do gate, nao propriedade dos
candidatos. Registro como limite da medicao.

## 8. O veredito: `passou` sob o criterio pre-registrado, e por que nao `falhou` nem `inconclusivo`

**O criterio de morte, como esta escrito em `tarefa.md`, nao disparou — nos dois ramos:**

- *"nenhuma orbita fechar nos quatro primos"* — **falso**: 256 fecham;
- *"toda orbita que fecha ter vetor de coeficientes identicamente zero"* — **falso**:
  `0 de 256` tem `T_O = 0` como inteiro. Como qualquer orbita com `T_O ≡ 0` fecharia
  necessariamente, isso implica que **nenhuma** das 571 orbitas tem `T_O` identicamente zero.
  Esse ramo do criterio e **insatisfazivel por construcao** para a familia de orbitas — e a
  mesma anatomia que `RC-T-050` achado 1 encontrou na terceira conjuncao de `T-050`. Vai como
  oportunidade.

**O criterio de sucesso pre-registrado nomeia o anel, e e essa formula que decide.** Verbatim
de `outbox/hipotese-pre-registrada.md` (sha registrado antes de qualquer medicao, §1):
*"apoiada se `>=1` candidato fecha nos quatro primos (com `primos_presentes = 4`), **e** nao e
identidade formal em `Z[p]`, **e** o nulo de emparelhamento tem poder medido maior que zero e
o candidato fecha com frequencia baixa sob ele."*

**"Identidade formal em `Z[p]`" e uma afirmacao sobre o anel de polinomios — e e exatamente o
marcador de §7.2.** As duas leituras nao sao definicoes rivais: e uma **definicao** (§7.2, o
verbatim de `R-13`: polinomio puro em `p`, valido em composto, negativo e zero) e uma
**operacionalizacao** dela (§7.1: persistir fora do gate). E esta entrega mede a
operacionalizacao **invalida**: persistir noutros primos e condicao necessaria de identidade
polinomial, nao suficiente, e §7.2 exibe as 36 testemunhas — fecham em 16/16 primos e **nao**
sao polinomio em `p`, com o controle do ajustador passando (`220/220` seguem polinomio numa
amostra disjunta, §7.4 teste 3). Uma regra de decisao que a propria medicao demonstra gerar 36
falsos positivos nao empata com a definicao que ela pretendia operacionalizar. O codigo
entregue ja adota a definicao: `outbox/tabelas/saida_polinomialidade.txt` linha 16 anota, de
proprio punho do programa, `FECHA  & ~polinomio  = 36   <- unicos candidatos possiveis de
conteudo aritmetico`.

**Emito os dois vereditos, e declaro qual governa:**

| leitura | quantos colapsam | criterio de sucesso | estado |
|---|--:|---|---|
| **§7.2 — verbatim de `R-13`, "polinomio puro em `p`, vale composto/negativo/zero"; e a definicao que a formula pre-registrada `em Z[p]` nomeia** | 220 de 256 | **satisfeito** por 36 candidatos | **governa: `passou`** |
| §7.1 — literal das Instrucoes, "a igualdade persiste fora do gate ⟹ identidade formal" | 260 de 260 | **nao** satisfeito | operacionalizacao medida invalida; sob ela a linha vertical de `S1` encerraria |

**Veredito sob o contrato que vincula: `passou`, R2.** Os 36 satisfazem as tres conjuncoes do
criterio pre-registrado: fecham nos quatro primos com `primos_presentes = 4`, nao sao
identidade formal em `Z[p]` no sentido exato de `R-13`, e o nulo de emparelhamento tem poder
medido 1,000 com frequencia de fechamento 0,000 sob permutacao.

**O que `passou` nao significa aqui, e o limite e o mesmo de §7.5.** Satisfazer o criterio
pre-registrado nao estabelece conteudo aritmetico: dos 36, **29** tem forma fechada exata em
`(p, u²)` que pode ser identidade formal num anel **maior** (`Z[p,u]`) em vez de conteudo
aritmetico — rival que esta entrega **nao** exclui e nao afirma contra — e **7** nao tem forma
fechada em base nenhuma testada, o que a explicacao mais barata atribui a base curta demais.
Nao promovo claim sobre nenhum dos 36. Quem julga merito e o `revisor-critico`; quem integra e
o `revisor-integrador`.

**A divergencia entre as duas leituras permanece registrada como `OP-236`, e e de montagem,
nao de merito.** O que estava em aberto nunca foi o veredito sob um contrato — sob cada uma
das duas leituras havia resposta determinada, e ambas estao acima. O que estava em aberto e
qual contrato o bundle deveria ter fixado, e isso e defeito de montagem: nenhuma fonte
congelada arbitra entre a letra das Instrucoes e o verbatim de `R-13`, e cada montagem futura
escolheria uma sem saber que escolheu. `OP-236` fica **aberta** por isso.

## 9. O que medi, o que nao medi, e o limite do que afirmo (criterio 1)

**Medi:**

- as 571 orbitas de subconjuntos dos 14 fatores sob `G = S4 x C2` e os 27 candidatos dos 5
  agrupamentos pre-registrados sobre o rotulo de grau, no gate completo dos quatro primos;
- o histograma completo de padroes de sinal sobre `D4` em 20 primos `≡ 1 mod 4`, de `p=13` a
  `p=197`, com `|D4|` conferido contra `(p-2)(p-3)(p-4)(p-5)` em todos;
- o nulo de emparelhamento com 200 permutacoes, **com o poder medido por candidato**;
- o teste anti-`R-13` nas duas leituras, com aritmetica exata, incluindo avaliacao em `p`
  composto, negativo e zero para os 220 em que ele e formavel;
- a explicacao rival do mecanismo (divisibilidade identica por `(p-5)`), como predicao
  falseavel, sobre as 439 orbitas com forma fechada;
- a dependencia de massa all-positive no sentido que muda veredito.

**Nao medi:**

- as 7 orbitas sem forma fechada, alem de constatar que fecham em 16/16 primos e nao cabem em
  nenhuma base de grau total `<= 4` em `(p, u²)`;
- bases com potencia **impar** de `u` (isto e, com o **sinal** de `u` normalizado), que sao a
  proxima base natural e que esta tarefa nao autoriza inventar depois de ver residuo;
- primos `p ≡ 3 mod 4`: `chi(-1) = +1` — de que depende a invariancia de `W_S` sob
  `swap_anchor`, predicao 2 — so vale em `p ≡ 1 mod 4`, e o lab trabalha nessa faixa;
- agrupamentos fora dos 5 pre-registrados, e grupos fora de `G = S4 x C2`;
- `X_k` e `W_3`, excluidos por escrito;
- se o lab avancou depois de 04/ago e ja rodou orbitas no legado. Nao ha fonte no bundle que
  permita, como a propria montagem registrou (conflito 4). **Nao encontrei sinal de que tenha
  avancado**, mas ausencia de sinal num bundle congelado nao e evidencia.

**O limite do que afirmo:** afirmo que, **na familia pre-registrada nesta montagem e nos 20
primos que enumerei**, 256 de 571 orbitas fecham o gate completo; que 220 delas sao identidade
formal no sentido exato de `R-13`, confirmado onde a aritmetica nao existe; que, nas 439
orbitas com forma fechada exata, fechar o gate acompanha `(p-5)` dividir a forma
identicamente com **zero excecao na unica celula livre** (`FECHA & nao divide = 0`, em 249
fechamentos com forma fechada) — e **nao** com "concordancia 100 %", porque a celula
`FALHA & divisivel = 0` e forcada por algebra e nao e medicao (§7.3), e porque as **7**
orbitas que fecham sem forma fechada ficam fora da afirmacao; e que 36 fechamentos nao sao
polinomio em `p`, dos quais 29 tem forma fechada em `(p, u²)` que prediz 4 primos cegos
exatamente. **Nao afirmo que os 36 tenham
conteudo aritmetico** — `R-13` e a prova viva de que este tipo de evidencia nao basta. Nao
afirmo originalidade: o portao de precedencia da montagem mediu ausencia destes simbolos em
tres arquivos, numa data, e ausencia de precedente nao prova originalidade.

## 10. Conferencia dos itens que a montagem declarou (criterio 8)

Confiro os quatro, porque e barato, e nenhum e criterio de aceitacao disfarcado:

| item da montagem | veredito | como |
|---|---|---|
| 1. o grupo `G = S4 x C2`, ordem 48, existe em codigo congelado | **certo** | reproduzi a particao dos 91 pares em 7 classes com os tamanhos declarados |
| 2. o gate completo e o mesmo de `S1-309` e se reusa sem alterar | **certo** | 29/29 linhas do CSV congelado reproduzidas, residuo a residuo |
| 3. `N_all_positive` = `0,0,0,1680,0,1680,2520` | **certo** | enumeracao independente, valor a valor |
| 4. `LOG.md` fora do bundle; se precisar dele, e falha da montagem | **nao precisei** | nada em §§3–7 dependeu dele |

**Uma previsao da montagem nao se confirmou**, e registro como achado e nao como erro de
fato: "sob orbitas o risco [de `OP-116`] e maior, nao menor". Medido: `INCOMPLETO` em 0 de
598 linhas, pela razao estrutural de §5. A previsao era razoavel e o resultado a contraria.

## 11. Artefatos

Codigo (`outbox/codigo/`): `enumera_padroes_sinais.cpp` (enumerador parametrizado),
`gate_orbitas_s1_311.js` (gate + nulo + anti-`R-13` literal), `polinomialidade_anti_r13.js`
(anti-`R-13` verbatim, exato), `anomalia_36_sobreviventes.js` (T1–T4 sobre os 36),
`modelo_p_u_blind.js` (teste cego em `(p,u²)`), `mecanismo_e_massa.js` (explicacao rival +
massa all-positive), `legado-copia/` (copia dos scripts congelados, para nao rodar de dentro
de `legacy/`).

Tabelas e saidas integrais (`outbox/tabelas/`): `hist_sinais_p*.csv` (20 histogramas),
`gate_orbitas_s1_311.csv`, `gate_agrupamentos_orbitas_s1_311.csv`, `anti_r13_orbitas.csv`,
`polinomialidade_orbitas.csv`, `modelo_p_u2.csv`, `anomalia_36_sobreviventes.csv`,
`mecanismo_divisibilidade.csv`, `dependencia_all_positive.csv`, e os `saida_*.txt`.

Propostas: `outbox/propostas.md` — **6 oportunidades e 2 tarefas** (as duas tarefas com
criterio de morte; oportunidade nao o exige). As duas ultimas sao desta volta de conserto
formal e nao das medicoes: a 7 e sobre a escalada por esgotamento, a 8 e sobre a devolucao
do evento `000016` ter ditado texto com premissa medida errada (§3). Escrevi todos os campos em **uma linha** de proposito: `OP-138` (aberta, e chegou a
esta ordem pela rota de oportunidades) mede que `propor.js` le cada campo com regex de uma
linha e descarta a continuacao, e o nome do campo e `papel_alvo` porque o parser aceita so
`[a-z_]+`. Conferi que os **8** blocos parseiam com os campos inteiros, sem truncamento.

**Preflight:** `npm run research:preflight` → `PASSOU: 2708 documentos, 2708 IDs, 1 aviso`.
O aviso e `OP-233` ("mudou fora do protocolo — digest nao bate com a ultima entrada do
historico"). **Nao e meu**: nao toquei em `research/oportunidades/` nesta rodada, e o aviso
nao e falha. Registro sem consertar, como manda o contrato de despertar §6.

Na volta de conserto formal de 2026-08-26 (sub-agente-1-f), `npm run research:preflight` →
`PASSOU: 4184 documentos, 4184 IDs`, **sem aviso**: o `OP-233` acima ja nao aparece. As duas
medicoes ficam lado a lado porque sao de datas diferentes e nenhuma se reescreve.

**Nada foi escrito em `legacy/` nem em `obsidian/`.** Os dois scripts congelados que montam
caminho de saida (`granular_p97_estratos_sinais.cpp` pela variavel `base`,
`mapa_estratos_nao_globais_s1_309.py` derivando `RESULTADOS` de `__file__`) nao foram
executados a partir da copia congelada; o enumerador novo recebe o caminho de saida por
`argv`.
