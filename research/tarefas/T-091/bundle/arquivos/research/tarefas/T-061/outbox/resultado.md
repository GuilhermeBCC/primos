---
id: T-061/outbox/resultado
tipo_documento: operacao.resultado
estado_documental: final
autoria: Guilherme Farias Lima
tarefa_id: T-061
papel: agente-cientifico
ator: agente-1
criado_em: 2026-08-20
---

# T-061 — resultado

## 0. Saída, em uma linha

**Estado de execução: `passou`. A tarefa MORRE por DUAS das quatro cláusulas do critério de
morte — a segunda e a terceira.** `hecke_ap.js` declara `const LIMIT = 5000n` (`L57`), e
`5 000` está cinco ordens de magnitude abaixo de `9,49e7`; e nenhum dos três `.cpp` que
produzem os números da tabela de `C-012` implementa `4p = L² + 27M²`, a fórmula que o
documento base atribui a `hecke_ap.js`.

**A primeira cláusula NÃO dispara, e a quarta também não.** `hecke_ap.js` multiplica sim dois
resíduos `< p` — em quatro lugares —, mas em **BigInt**, que é exato e não tem teto. Os dois
arquivos existem e conferem por `sha256`.

Rigor alcançado: **R1** — leitura estática de tipo sobre fonte congelada, mais uma execução
diferencial de **uma** função recortada do fonte congelado contra referência exata. Nenhum
claim é promovido, retratado ou enfraquecido. `C-012` sai desta tarefa exatamente como entrou:
**retratado por `R-09`**.

## 1. Hipótese pré-registrada

- **Hipótese:** se `hecke_ap.js` é JavaScript e todo número em JS é IEEE-754 de 53 bits, então
  ele reduz produtos de dois resíduos `< p` em ponto flutuante, e para `p > 94 906 265` o
  produto excede `2^53` e a redução modular erra em silêncio — que é o tipo que `T-056`
  procurou nos `.cpp` e não achou.
- **Predição:** ao ler o tipo da multiplicação no fonte congelado, espera-se encontrar `Number`
  no caminho modular (hipótese viva) ou aritmética exata (hipótese morta).
- **Critério de morte** (transcrito verbatim de `bundle/tarefa.md`, campo `criterio_de_morte`,
  e conferido contra `bundle/arquivos/research/tarefas/T-056/outbox/propostas.md:27`): morre se
  `hecke_ap.js` não multiplicar dois resíduos `< p`; **ou** se ele só rodar abaixo de `9,49e7`;
  **ou** se nenhum número da tabela de `C-012` depender dele; morre também se os dois arquivos
  não existirem mais no repositório.
- **Rigor pretendido:** R1.

## 2. Aceite do bundle, e o instrumento

Conferi os `sha256` dos seis arquivos-fonte contra `bundle/prova-contexto.md` antes de
interpretar qualquer coisa. Rodado com `node research/tarefas/T-061/outbox/codigo/medicao.js`,
saída integral em `outbox/tabelas/saida_medicao.txt`:

```
=== VERIFICACAO 1: fonte congelada confere com prova-contexto.md ===
  hecke_ap.js            sha256=6ece5c5fdbe02062... bytes=8626 OK
  m2_ec_detrended.cpp    sha256=f2c17abe7cdf0489... bytes=12713 OK
  formula_4p.js          sha256=db7164bebba8b572... bytes=3814 OK
  gerador_ap.js          sha256=45cc46901460794c... bytes=3346 OK
  m2_ec_fast.cpp         sha256=4a367ad3ab25bb4b... bytes=13159 OK
  m2_ec_psiE.cpp         sha256=b8b6ea9a7fea1113... bytes=13023 OK
  resultado: OK — os 6 arquivos existem e conferem
```

**Isto já resolve a quarta cláusula: os dois alvos existem, e são os bytes que o bundle
declara. A quarta cláusula não dispara.**

O instrumento é `outbox/codigo/medicao.js`. Ele **não executa** nenhum dos seis arquivos: lê o
texto, remove comentários, resolve o tipo de cada identificador **por escopo** e imprime cada
linha com multiplicação **verbatim**, ao lado do rótulo. A única execução em toda a medição
está em §4, e é de uma função recortada do próprio fonte congelado — não transcrita à mão.

### 2.1 Por que a resolução por escopo não é detalhe de implementação

A primeira versão do instrumento classificava por linha, e errava exatamente onde a resposta
mora: `hecke_ap.js` usa o nome `L` para um `Number` dentro de `decompor4p` (`L47`,
`Math.round`) e para um `BigInt` no laço principal (`L80`, `BigInt(dec.L)`). Um classificador
cego a escopo lê `L * L === rem` (`L48`) como BigInt e conclui o oposto do que o código faz.
Registro porque o rótulo errado teria sobrevivido à revisão — a linha citada seria a certa.

O instrumento imprime as ligações por escopo justamente para que o rótulo seja conferível:

```
    fn decompor4p (L42-L55): BigInt={-} Number/Math={L,M,p4}
```

Onde a heurística não decide, ela escreve `INDEF`/`MISTO?` em vez de chutar. Sobraram quatro
linhas assim, todas por operarem sobre **parâmetros** — que o instrumento deliberadamente não
herda do global de mesmo nome. Resolvo as quatro à mão, pelo sítio de chamada, em §3.3.

### 2.2 Verificação contra tabela conhecida (papel §3)

```
=== VERIFICACAO 2: teto IEEE-754 de 53 bits (valor tabelado 94906265) ===
  floor(sqrt(2^53)) esperado=94906265 obtido=94906265 OK
  p <= teto  p=94906265: 0/820 pares (a,b) proximos de p com a*b inexato em double
  p  > teto  p=94906297: 185/820 pares (a,b) proximos de p com a*b inexato em double
      exemplo: 94906295 * 94906295 double=9007204830627024 exato=9007204830627025

=== VERIFICACAO 3: tabela conhecida de pi(x) (papel agente-cientifico §3) ===
  pi(10^6) esperado=78498 obtido=78498 OK
```

Cada número, e a quantidade exata que ele é:

| número | quantidade | fonte |
|---|---|---|
| `94 906 265` | `floor(sqrt(2^53))`, o maior `p` com `p² < 2^53` — é um **valor**, não contagem de primos | `medicao.js`, `groundTruth()`; bate com `T-056` §4 e `T-043` §2.4 |
| `0/820` e `185/820` | **contagens** de pares `(a,b)` com `p-40 < b ≤ a < p` cujo produto difere entre `double` e exato; o denominador é o total de pares varridos, `820 = 40·41/2` | `medicao.js`, `groundTruth()` |
| `78 498` | `π(10^6)`, **contagem** absoluta — valor tabelado, reproduzido pelo crivo do instrumento | `medicao.js`, `crivo(1000000)` |

`0/820` × `185/820` é o par que dá lastro ao teto: abaixo dele nenhum produto erra, acima dele
erram os que caem fora da grade representável. **Não é estatística e não pede modelo nulo** —
é propriedade determinística e exaustiva da grade IEEE-754 sobre um intervalo fechado, sem
amostragem e sem componente aleatória. Digo isto explicitamente porque `bundle/instrucoes.md`
manda parar e registrar oportunidade se eu produzir número novo sem nulo, e a única leitura
honesta é distinguir "verificação determinística" de "estatística candidata", em vez de deixar
a distinção implícita.

## 3. A medição central — tipo da multiplicação, por arquivo

### 3.1 `hecke_ap.js` — ALVO 1

Quatro lugares multiplicam **dois resíduos `< p`**, e os quatro são BigInt:

| linha | verbatim | por que é "dois resíduos `< p`" |
|---|---|---|
| `L29` | `while (e > 0n) { if (e & 1n) r = (r * b) % m; b = (b * b) % m; e >>= 1n; }` | `powerMod`; `b` é reduzido em `L28` (`b = ((b % m) + m) % m`) e `r` é sempre `% m` |
| `L36` | `let y2 = (x * x * x + D) % p;` | `calcularAp`; `x` percorre `0n..p-1n` (`L35`) |
| `L113` | `let ratio = (L9Mm * modInv(L9Mp, p)) % p;` | ambos os fatores saem de `% p` (`L109-L110`) |
| `L205` | `let ratio = (num * modInv(den, p)) % p;` | ambos os fatores saem de `% p` (`L202-L203`) |

**Logo a primeira cláusula não dispara: ele multiplica dois resíduos `< p`.** Mas a hipótese
que motivou a tarefa morre mesmo assim, e por dentro: o tipo é `BigInt`, que é inteiro de
precisão arbitrária. **O parêntese do critério de morte antecipava a saída errada.** Ele previa
que a fórmula pudesse ser resolvida "só por soma, comparação e raiz verificada por igualdade
inteira" — e é exatamente isso que `decompor4p` faz (§4) —, mas supunha que, se houvesse
multiplicação de resíduos, ela seria em ponto flutuante. Há multiplicação, e não é.

Escala declarada: `L57`, `const LIMIT = 5000n`. **É `const` e não é lido de `argv`** — o
programa congelado não roda acima de `5 000` sem edição de fonte. **A segunda cláusula
dispara.**

### 3.2 `m2_ec_detrended.cpp` — ALVO 2

```
    L  21 [I128  ] long long mulmod(long long a, long long b, long long m) { return (__int128)a * b % m; }
```

Toda multiplicação de dois resíduos passa por `mulmod` ou por `powmod` (`L22-L25`), que chama
`mulmod`: `modinv` (`L26`), `sqrt_mod` (`L41-L48`), `padd` (`L55-L58`), `find_point` (`L69`,
`L71`, `L73`). `smul` (`L61-L64`) não multiplica resíduo diretamente — delega a `padd`, e
chega a `mulmod` por ela. **`__int128` é exato: o teto de `9,49e7` não se aplica**, e o
resultado é o mesmo que `T-056` §3 mediu para os outros três programas.

As `7` linhas `INT` são inteiro de 64 bits sobre quantidades `O(p)` ou `O(√p)` — `eisenstein`
(`L29`, `L30`, `L32`, `L34`) trabalha com `ss, t ≈ √p`. As `10` linhas `FLOAT` são acumulador e
ajuste (`S2`, `S2d`, momentos `M₂`, busca de `α`), a mesma coluna (b) da tabela de `T-056` §3 —
nenhuma delas multiplica dois resíduos.

Escala declarada: `L98`, `const int MAX_P = 10000000;` — `10^7`, também abaixo de `9,49e7`.

### 3.3 As quatro linhas que o instrumento deixou `INDEF`/`MISTO?`

Resolvo pelo sítio de chamada, porque parâmetro não tem tipo declarado em JS:

| arquivo | linha | resolução | por quê |
|---|---|---|---|
| `hecke_ap.js` | `L233` | `Number` | `acertos2`/`total2` são contadores; é formatação de saída, não aritmética sobre resíduo |
| `formula_4p.js` | `L52` (`zmul`) | `Number` | sítio de chamada `L105`, `zmul(W[kD], [Ja, Jb])`: `W` é `const W = [[1,0],[0,1],[-1,-1]]` (`L48`) e `Ja`/`Jb` são contadores `Number` (`L80`) |
| `formula_4p.js` | `L107` | `Number` | `prod` vem de `zmul`, resolvido acima |
| `gerador_ap.js` | `L55` (`powerMod`) | `BigInt` | sítio de chamada `L39`, `powerMod(rhs, (p - 1n) / 2n, p)`: os três argumentos são BigInt |

Nenhuma das quatro muda decisão de cláusula. Registro por completude, e porque deixar `INDEF`
sem resolver seria entregar rótulo em vez de medição.

### 3.4 Os dois vizinhos, que o bundle plantou como contraste

O bundle pediu (`instrucoes.md`, "o que foi congelado") que "quem multiplica dois resíduos
`< p`" fosse respondido contra os vizinhos, e não só contra o arquivo nomeado. Respondo:

- **`formula_4p.js`** multiplica dois resíduos `< p` em BigInt (`L24`, `L37`, `L76`). Seu único
  caminho `Number` é `L96`, `let norm = Ja*Ja - Ja*Jb + Jb*Jb;` — e `Ja`, `Jb` são componentes
  da soma de Jacobi, de módulo `≈ √p`, cujo produto é `≈ p` e **não** `p²`. Escala: `L56`,
  `const LIMIT = 5000n`;
- **`gerador_ap.js`** multiplica dois resíduos `< p` em BigInt (`L31`, `L54`, `L55`, `L70`).
  Seu único `Number` é `L81`, `let hasseLimit = 2 * Math.sqrt(Number(p));`, um limite comparado
  por desigualdade. Escala: `L62`, `const LIMIT = 1000n`. Roda sobre **outra curva** —
  `A = -1n`, `B = 1n`, `y² = x³ - x + 1` (`L11-L12`), sem CM — e não é candidato a produtor de
  `C-012`, que é `y² = x³ + 7`.

**Nenhum dos quatro arquivos JavaScript deste diretório multiplica dois resíduos `< p` em ponto
flutuante.** O tipo que `T-056` procurava não está em nenhum deles.

## 4. O único caminho em `double` de `hecke_ap.js`, e por que o teto dele não é `9,49e7`

`decompor4p` (`L42-L55`) é a implementação de `4p = L² + 27M²`, e é o único bloco do arquivo
inteiramente em `Number`. O instrumento **recortou a função do fonte congelado e a instanciou**
— sem transcrição — e a comparou com uma referência exata em BigInt:

```
=== VERIFICACAO 4: o caminho em double de hecke_ap.js, contra referencia exata ===
  recortado do fonte congelado, L42-L55:
    L  43|     let p4 = Number(4n * p);
    L  45|         let rem = p4 - 27 * M * M;
    L  47|         let L = Math.round(Math.sqrt(rem));
    L  48|         if (L * L === rem) {

  maior produto do caminho: L*L e 27*M*M, ambos <= 4p (pois L^2 + 27M^2 = 4p)
  logo o teto de exatidao NAO e floor(sqrt(2^53))=94906265, e sim 2^53/4 = 2^51 = 2251799813685248

  p             p vs 9,49e7  L,M (double)        L,M (exato)         confere  L^2+27M^2==4p
  4999          abaixo       139,5               139,5               OK       OK
  94906249      abaixo       -1943,3731          -1943,3731          OK       OK
  99999931      ACIMA        19309,1003          19309,1003          OK       OK
  999999937     ACIMA        -47810,7968         -47810,7968         OK       OK
```

**Esta é a medição que fecha a lacuna de `T-056` §6.1, e ela vai além do que o critério de
morte pedia.** O raciocínio que gerou a tarefa era: *JS é 53 bits, logo o risco de `p²` mora
aqui*. Está errado por dois motivos independentes, e cada um bastaria:

1. o caminho modular é BigInt (§3.1) — exato, sem teto;
2. o caminho em `double` **nunca multiplica dois resíduos `< p`**. Os dois produtos são `L·L` e
   `27·M·M`, e a própria identidade `L² + 27M² = 4p` os limita a `4p`. A grandeza é `O(p)`, não
   `O(p²)` — o teto de exatidão é `4p ≤ 2^53`, isto é `p ≤ 2^51 = 2 251 799 813 685 248`, e não
   `p ≤ 94 906 265`. Há **sete ordens de magnitude** entre os dois tetos.

Verificado nos dois lados da fronteira: em `p = 99 999 931` e `p = 999 999 937`, ambos **acima**
de `9,49e7`, o caminho em `double` devolve exatamente o mesmo `(L, M)` que a referência exata, e
`L² + 27M² = 4p` confere nos quatro.

`L48` (`if (L * L === rem)`) é precisamente a "raiz verificada por igualdade inteira" que o
parêntese do critério de morte antecipava — e o parêntese estava certo sobre a forma da
verificação, e errado só sobre a conclusão que tirava dela.

## 5. Terceira cláusula: nenhum número da tabela de `C-012` depende de `hecke_ap.js`

Medido com `grep -nE "27|cornacchia|eisenstein|Motor|V9|L\*L|4\*p|4LL\*p"` sobre os três `.cpp`
congelados. Os três decompõem `p` por outra rota algébrica:

| programa | rota | linha |
|---|---|---|
| `m2_ec_psiE.cpp` | Cornacchia, com `eisenstein_bf` de reserva | `L33`, `L73`, `L105` |
| `m2_ec_fast.cpp` | Cornacchia, com `eisenstein_bf` de reserva | `L17`, `L69`, `L99` |
| `m2_ec_detrended.cpp` | `eisenstein` por força bruta (`s² + st + t² = p`) | `L28`, `L81` |

**Nenhum dos três implementa `4p = L² + 27M²`.** A eles some-se a escala: `hecke_ap.js` roda a
`5 000`, e as linhas da tabela declaram `5.76M` e `50.8M` primos, isto é `10^8` e `10^9`
(`resultados_m2_ec_2026-05-16.md:4`, `:47-48`), que `T-056` §2 casou com `MAX_P` de
`m2_ec_psiE.cpp` e `m2_ec_fast.cpp`.

**A cláusula dispara na leitura mensurável:** nenhum número da tabela pode ter sido *produzido
por* `hecke_ap.js`.

**Ela é indecidível na leitura de proveniência**, e digo isso em vez de escolher a leitura que
fecha melhor. "Depender dele" também pode significar "a fórmula foi validada ali antes de ser
reimplementada" — e isso eu **não posso medir**, pela razão que o próprio bundle declarou: os
bytes congelados são os de hoje, e o baseline versionado é dois meses posterior às corridas de
16/mai/2026 (`instrucoes.md`, seção "Proveniência"; é o que `OP-153` mede). Nada no bundle liga
`hecke_ap.js` a uma corrida, em nenhuma direção.

## 6. Decisão do critério de morte, cláusula por cláusula

| # | cláusula | dispara? | medição |
|---|---|---|---|
| 1 | `hecke_ap.js` não multiplica dois resíduos `< p` | **NÃO** | multiplica em `L29`, `L36`, `L113`, `L205` — em BigInt (§3.1) |
| 2 | ele só roda abaixo de `9,49e7` | **SIM** | `L57`: `const LIMIT = 5000n`, não lido de `argv` (§3.1) |
| 3 | nenhum número da tabela de `C-012` depende dele | **SIM** | nenhum dos três `.cpp` implementa `4p = L² + 27M²` (§5) |
| 4 | os dois arquivos não existem mais | **NÃO** | `sha256` dos dois confere com `prova-contexto.md` (§2) |

**A tarefa morre pelas cláusulas 2 e 3.** Registro que são duas, e não uma, porque escolher uma
delas e omitir a outra seria ajustar o critério ao achado — o mesmo cuidado que `T-056` §4 teve
ao dizer explicitamente qual cláusula *não* disparava.

**Morrer aqui é o resultado bom**, e pela mesma razão que em `T-056`: elimina uma dúvida sobre o
instrumento por leitura de fonte, sem reexecutar nada.

### 6.1 O que isto fecha, e o que não fecha

`T-056` §2 identificou `m2_ec_psiE.cpp` como produtor dos números de `C-012` a `10^8` com
certeza **"alta, não fechada"**, e §6.1 nomeou a razão única da ressalva: dois dos quatro
arquivos técnicos estavam fora do bundle, **e um deles era JavaScript** — o tipo que a hipótese
procurava. Os dois estão agora congelados e medidos, e **nenhum dos dois é ponto flutuante no
caminho modular**.

O que isso faz com o grau de certeza de `T-056` §2 **não é meu para decidir** — é mérito, e
mérito é do `revisor-critico`. Registro só o fato: a lacuna que `T-056` §6.1 declarou como
"a única que impede fechar com certeza total" foi medida, e mediu-se o oposto do que a hipótese
previa.

**O que continua aberto:** `§3.5-B3` (`MED-C108-razao-ate-1e6.md`) segue aberta, exatamente
como `T-056` §5 a deixou. Nada aqui a decide.

## 7. Anomalias — reportadas antes de interpretadas

Cinco, todas propostas como oportunidade em `outbox/propostas.md`, com o comando de
encaminhamento pronto. Resumo do que foi **observado**, sem interpretar:

1. **`hecke_ap.js:216-219` escolhe o candidato comparando com a resposta.** O bloco "TESTE
   SISTEMÁTICO" seleciona entre `v1..v4` testando `Number(v1/2n) === ap_real` — `ap_real` é o
   valor que o bloco deveria prever. *Esperado:* uma taxa de acerto de fórmula. *Observado:*
   `L233` imprime `acertos2/total2` sobre uma seleção que consultou a resposta. *Por que é
   estranho:* o primeiro bloco do mesmo arquivo (`L112-L135`) **não** tem o defeito — decide
   por `ratio === chi3`. *Teste que distingue:* remover `=== ap_real` de `L216-L219` e reexecutar;
   se a taxa cair, a taxa publicada media outra quantidade. **Não reexecutei** — está fora do
   escopo desta tarefa, e é por isso que isto é anomalia registrada e não conclusão;
2. **`m2_ec_detrended.cpp:79-89` repete inteira a anatomia de `OP-152`** — cinco caminhos de
   falha devolvendo `0` num codomínio onde `a_p = 0` é o valor legítimo do primo inerte, sem
   contador na saída. `OP-152` mediu isso em `m2_ec_psiE.cpp` e **alcançou esta ordem por
   `papel_alvo` declarado**: a rota funcionou, e o achado se confirmou no arquivo vizinho;
3. **"Motor V9" nomeia dois algoritmos diferentes.** O documento base (`:68`) o atribui a
   `hecke_ap.js` / `4p = L² + 27M²`; `m2_ec_psiE.cpp:10` o define como "Cornacchia + scalar
   multiplication". Nomes iguais sobre rotas distintas;
4. **`hecke_ap.js:117` tem ramo morto.** `Number.isInteger` sobre resultado de divisão BigInt é
   sempre verdadeiro, porque BigInt trunca; `L119` nunca executa, e o numerador ímpar que `L118`
   diz querer tratar volta truncado em silêncio. `L188-L196`, no mesmo arquivo, testa a paridade
   antes — os dois blocos discordam entre si;
5. **`formula_4p.js` não implementa a fórmula que nomeia.** `grep -nE "4p|4 \* p|4n \* p|27M"`
   sobre ele dá saída vazia: o corpo (`L44-L107`) calcula soma de Jacobi em `Z[ω]`. A
   implementação de `4p = L² + 27M²` está em `hecke_ap.js:42-55`.

**Uma sexta observação, que não virou oportunidade porque é limitação e não defeito:**
`m2_ec_psiE.cpp:135` faz `if (argc > 1) MAX_P = atoll(argv[1]);` — a escala do programa é
**sobrescritível por `argv`**, logo ler `MAX_P` no fonte dá o *padrão*, não a escala da corrida.
Isso não afeta nenhuma cláusula desta tarefa: os dois alvos declaram escala em `const`
(`LIMIT = 5000n`, `MAX_P = 10000000`) e **nenhum dos dois lê `argv`**. Registro porque toca a
leitura de escala que `T-056` §2 fez sobre `m2_ec_psiE.cpp`, e porque omitir seria deixar um
número com fonte mais fraca do que parece.

## 8. Modelo nulo

`bundle/instrucoes.md` dispensa modelo nulo para esta tarefa e condiciona a dispensa: ela cai se
eu produzir "qualquer número novo — uma contagem, uma razão, um ajuste".

**Não produzi estatística candidata.** Os números desta entrega são de três espécies, e nenhuma
delas admite nulo:

- **verificações contra valor tabelado** — `π(10^6) = 78 498`, `floor(sqrt(2^53)) = 94 906 265`,
  os seis `sha256`;
- **verificações determinísticas exaustivas** — `0/820` e `185/820` varrem *todos* os pares de
  um intervalo fechado, sem amostragem; a tabela de §4 compara `double` contra exato em quatro
  primos nomeados;
- **constantes lidas do fonte congelado** — `LIMIT = 5000n`, `MAX_P = 10000000`, e o limite
  derivado `2^51`, que sai da identidade `L² + 27M² = 4p` e não de ajuste a dado.

Nenhum θ, nenhuma correlação, nenhuma razão ajustada, nenhum dado sintético. `OP-118` — nulo
que entra como controle sem que ninguém meça o poder dele — alcança esta ordem por `papel_alvo`
e é a razão de eu dizer isto explicitamente em vez de calar: aqui a resposta não é "o nulo é
fraco", é "não há grandeza estatística a testar".

## 9. Limitações e o que ficou fora do escopo

- **não executei** `hecke_ap.js`, `formula_4p.js` nem `gerador_ap.js` como programas, e **não
  recompilei** nenhum `.cpp`. A única execução foi a de `decompor4p` recortada do fonte
  congelado (§4), e ela está declarada ali;
- **os bytes medidos são os de hoje.** O bundle declara que o baseline versionado é dois meses
  posterior às corridas de `C-012`, e portanto **toda** afirmação de escala desta entrega vale
  "na versão congelada neste bundle" — `hecke_ap.js`, `sha256 6ece5c5f...`; `m2_ec_detrended.cpp`,
  `sha256 f2c17abe...`. Não afirmo nada sobre a versão que produziu a tabela;
- **não medi θ**, não julguei `1.423`, `1.500`, `0.918`, `0.894` nem `1.10`, e **não toquei no
  mérito de `C-012`**. `R-09` sai desta tarefa como entrou;
- **não li nada fora de `bundle/`**, exceto os arquivos das oportunidades que a própria ordem de
  despertar me entregou por caminho;
- **não escrevi em `obsidian/`** e não escrevi fora de `outbox/` — a entrega está em
  `research/tarefas/T-061/outbox/`, irmã de `bundle/`, e não em `bundle/outbox/` (`OP-179`);
- **não promovi claim** e não confirmei nenhuma das minhas próprias propostas.

## 10. Saídas desta tarefa

| arquivo | o que é |
|---|---|
| `outbox/resultado.md` | esta entrega |
| `outbox/propostas.md` | 5 oportunidades + 1 tarefa, todas com campo em linha única (`OP-138`) |
| `outbox/codigo/medicao.js` | o instrumento — leitura estática por escopo, mais a execução diferencial de §4 |
| `outbox/tabelas/saida_medicao.txt` | saída integral, 241 linhas, regenerável por `node research/tarefas/T-061/outbox/codigo/medicao.js` |
