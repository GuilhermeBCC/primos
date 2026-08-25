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
atualizado_em: 2026-08-20
---

# T-053 — S1-311, clausula final: orbitas de D4 sob `G = S4 x C2`

## 0. Estado de execucao

- **execucao: `inconclusivo`.** Nenhuma das duas metades do criterio de morte disparou, e o
  criterio de sucesso pre-registrado so e satisfeito sob **uma** das duas leituras possiveis
  do controle decisivo. As duas leituras discordam sobre 36 dos 256 fechamentos, e a
  desempate e juizo de merito — nao meu. Detalhe em §8.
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
| `|D4| = (p-2)(p-3)(p-4)(p-5)` nos 20 primos | 20 | **0** | idem |
| `chi` de Legendre: `Σ chi = 0`, imagem em `{-1,0,1}`, `chi(-1) = +1` | 20 primos | **0** | enumerador |
| mascaras reconferidas pela rota verbatim (`factor_value` + `chi`) contra a rota rapida | 193/primo | **0** | enumerador |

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
| **FECHA** | **249** | **0** |
| **FALHA** | **0** | **190** |

**Concordancia 100,00 %.** E o discriminante e mesmo a divisibilidade identica, nao o ponto:
**439 de 439** modelos se anulam em `(p, u²) = (5, 1)` — inclusive os 190 que falham.

**Consequencia, e ela e sobre o gate e nao sobre os candidatos:** o gate `mod (p-5)` de
`S1-309`/`S1-311` e um **detector de divisibilidade por `(p-5)` na forma fechada**. Ele nao
mede conteudo aritmetico; mede uma propriedade algebrica da forma fechada do candidato.
Nao interpreto alem disso, e registro como oportunidade.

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
   depois** de a hipotese ser formada:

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

## 8. Por que `inconclusivo`, e nao `passou` nem `falhou`

**O criterio de morte, como esta escrito em `tarefa.md`, nao disparou — nos dois ramos:**

- *"nenhuma orbita fechar nos quatro primos"* — **falso**: 256 fecham;
- *"toda orbita que fecha ter vetor de coeficientes identicamente zero"* — **falso**:
  `0 de 256` tem `T_O = 0` como inteiro. Como qualquer orbita com `T_O ≡ 0` fecharia
  necessariamente, isso implica que **nenhuma** das 571 orbitas tem `T_O` identicamente zero.
  Esse ramo do criterio e **insatisfazivel por construcao** para a familia de orbitas — e a
  mesma anatomia que `RC-T-050` achado 1 encontrou na terceira conjuncao de `T-050`. Vai como
  oportunidade.

**O criterio de sucesso depende de qual leitura do controle decisivo se adota, e as duas
discordam:**

| leitura | quantos colapsam | criterio de sucesso |
|---|--:|---|
| literal das Instrucoes (§7.1): "a igualdade persiste fora do gate ⟹ identidade formal" | 260 de 260 | **nao** satisfeito |
| verbatim de `R-13` (§7.2): "polinomio puro em `p`, vale composto/negativo/zero" | 220 de 256 | **satisfeito** por 36 candidatos |

Sob a segunda leitura os 36 satisfazem as tres conjuncoes: fecham nos quatro primos, nao sao
identidade formal no sentido de `R-13`, e o nulo tem poder 1,000 com frequencia de fechamento
0,000 sob permutacao.

**Nao adoto nenhuma das duas como "a" leitura.** A diferenca entre elas nao e detalhe: e a
diferenca entre encerrar a linha vertical de `S1` e mante-la aberta com 36 candidatos. Escolher
a leitura que produz o resultado mais interessante depois de ver o resultado seria exatamente
o que a §5 das Instrucoes proibe para agrupamentos, aplicado ao criterio. `RC-T-050` achado 2
ja registrou uma entrega confundindo veredito com criterio; nao repito.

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
formal no sentido exato de `R-13`, confirmado onde a aritmetica nao existe; que fechar o gate
e equivalente, com concordancia 100 % nas 439 orbitas com forma fechada, a `(p-5)` dividir a
forma identicamente; e que 36 fechamentos nao sao polinomio em `p`, dos quais 29 tem forma
fechada em `(p, u²)` que prediz 4 primos cegos exatamente. **Nao afirmo que os 36 tenham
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

Propostas: `outbox/propostas.md` — 4 oportunidades e 2 tarefas, cada uma com criterio de
morte. Escrevi todos os campos em **uma linha** de proposito: `OP-138` (aberta, e chegou a
esta ordem pela rota de oportunidades) mede que `propor.js` le cada campo com regex de uma
linha e descarta a continuacao, e o nome do campo e `papel_alvo` porque o parser aceita so
`[a-z_]+`. Conferi que os 6 blocos parseiam com os campos inteiros, sem truncamento.

**Preflight:** `npm run research:preflight` → `PASSOU: 2708 documentos, 2708 IDs, 1 aviso`.
O aviso e `OP-233` ("mudou fora do protocolo — digest nao bate com a ultima entrada do
historico"). **Nao e meu**: nao toquei em `research/oportunidades/` nesta rodada, e o aviso
nao e falha. Registro sem consertar, como manda o contrato de despertar §6.

**Nada foi escrito em `legacy/` nem em `obsidian/`.** Os dois scripts congelados que montam
caminho de saida (`granular_p97_estratos_sinais.cpp` pela variavel `base`,
`mapa_estratos_nao_globais_s1_309.py` derivando `RESULTADOS` de `__file__`) nao foram
executados a partir da copia congelada; o enumerador novo recebe o caminho de saida por
`argv`.
