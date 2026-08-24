---
id: RES-T-084
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-084
papel: agente-cientifico
ator: agente-2
estado_execucao: falhou
motivo_estado: criterio de morte pre-registrado, clausula 1, disparou
nivel_rigor: R2
criado_em: 2026-08-20
atualizado_em: 2026-08-24
---

# T-084 — resultado

## 0. Saida, em uma linha

**O criterio de morte disparou pela clausula 1: nenhuma das 5 linhas das tabelas de
`:8-12` e `:45-48` sobra para `m2_ec_detrended.cpp`.** As tres linhas de `:10-12` casam com
`m2_ec_psiE.cpp`, `:47` casa com `m2_ec_fast.cpp` e `:48` casa com `m2_ec_psiE.cpp`.
`m2_ec_detrended.cpp` e **vizinho e nao produtor** das duas tabelas: e nomeado em `:67` como
arquivo tecnico de `C-012` e os seus numeros publicados estao em outro documento.

Isto e resultado, e nao erro: a tarefa mediu o que prometia e o efeito procurado — uma linha
sobrando para o terceiro programa — nao estava la.

## 1. Aceite (papel §1)

Conferido antes de tocar em dado. Nenhuma condicao de recusa presente:

| condicao de recusa | veredito | como foi conferida |
|---|---|---|
| digest do bundle nao confere | passou | 12 fontes, `sha256` de cada uma contra `bundle/prova-contexto.md` e `bundle/manifesto.md`; 12/12 OK — `saida_medicao.txt` BLOCO 0 |
| tarefa com mais de um objetivo | passou | `bundle/tarefa.md` traz um objetivo: a qual programa pertence cada numero das duas tabelas |
| falta criterio de morte | passou | tres clausulas pre-registradas em `bundle/tarefa.md`, front matter `criterio_de_morte` |
| input inacessivel | passou | os quatro arquivos que o criterio nomeia estao no bundle e legiveis |
| `outbox` nao declara o que pode ser escrito | passou | `bundle/outbox/MANIFESTO.md`: `resultado.md`, `propostas.md`, `codigo/medicao.js`, `tabelas/saida_medicao.txt` |
| conflito bloqueante aberto | passou com ressalva | `OP-293` contesta o **enunciado** da clausula 2 e esta `aberta`, nao bloqueante; `bundle/instrucoes.md` Conflito 2 manda entregar as duas leituras, e §5 abaixo entrega as duas |

**Uma condicao a mais, que o papel nao lista e o bundle exige:** `bundle/instrucoes.md`
declara que `C-012` esta **retratado** (`R-09`, `RETRACTIONS.md:14`; `REGISTRY.md:22` e
`:100`). Nada nesta entrega fala do merito de `C-012`, e §8.1 registra explicitamente o que
a medicao **nao** decide sobre `R-09`.

## 2. Hipotese pre-registrada (papel §2)

Escrita antes de rodar o cruzamento, e antes de abrir `resultados_m2_ec_2026-05-14.md`.

- **Hipotese:** se cada linha das tabelas de `:8-12` e `:45-48` for cruzada com (a) a escala
  declarada de cada programa e (b) o conjunto de quantidades que cada programa declara
  acumular, entao nenhuma linha sobra para `m2_ec_detrended.cpp`, porque a escala congelada
  dele — `MAX_P = 10000000` (`L98`), isto e π(10⁷) = 664 579 primos — nao aparece em nenhuma
  das duas tabelas, cujas escalas sao 5.76M e 50.8M.
- **Predicao:** ao rodar o cruzamento, as 3 linhas de `:10-12` casam com `m2_ec_psiE.cpp`,
  `:47` com `m2_ec_fast.cpp` e `:48` com `m2_ec_psiE.cpp`; `m2_ec_detrended.cpp` casa com 0.
- **Criterio de sucesso:** apoiada se nenhuma linha casar **so** com
  `m2_ec_detrended.cpp`.
- **Criterio de morte** (o pre-registrado em `bundle/tarefa.md`, nao reescrito): morre se toda
  linha casar com `m2_ec_fast.cpp` ou `m2_ec_psiE.cpp` e nenhuma sobrar para o terceiro; morre
  tambem se `π(10⁷) = 664579` aparecer em alguma linha; morre ainda se os tres arquivos nao
  existirem mais.
- **Rigor pretendido:** R2.

## 3. Ground truth primeiro (papel §3)

`outbox/codigo/medicao.js` confere o proprio crivo contra valor tabelado **antes** de emitir
qualquer atribuicao, e aborta com `exit 1` se falhar. Saida verbatim (`saida_medicao.txt`
BLOCO 1):

```
quantidade | esperado (tabela) | obtido (crivo deste script) | veredito
-----------|-------------------|-----------------------------|---------
pi(10^6)   |             78498 |                       78498 | OK
pi(10^7)   |            664579 |                      664579 | OK

crivo ate 10^7 em 0.2 s (node v26.7.0, win32)
```

Valores tabelados de `π(10⁶)` e `π(10⁷)`: tabela do papel `agente-cientifico` §3, congelada
em `bundle/arquivos/research/governanca/papeis/agente-cientifico.md`.

**Duas escalas nao foram recomputadas aqui, e cada uma diz de onde vem** (papel §6):

| quantidade | valor | fonte, e o que ela e |
|---|---|---|
| `π(10⁶)` | 78 498 | crivo deste script, BLOCO 1 — **RODADO** |
| `π(10⁷)` | 664 579 | crivo deste script, BLOCO 1 — **RODADO** |
| `π(10⁸)` | 5 761 455 | crivo de `T-056`, `outbox/contador-primos.md` saida L128, congelado no bundle — **LIDO**; `bundle/instrucoes.md` manda nao remedir |
| `π(10⁹)` | 50 847 534 | tabela do papel §3 — **LIDO**, nao reconferido por crivo nesta tarefa |
| `π(2×10⁶)` | 148 933 | crivo proprio, `node -e` avulso — **RODADO** (usado so em §7.4) |

`π(10⁹)` e o unico numero desta entrega que sustenta uma atribuicao e nao foi conferido por
execucao aqui. A limitacao esta em §8.3.

## 4. A medicao central — cruzamento linha x programa

Regra do cruzamento, **declarada antes de aplicar** (`medicao.js`, BLOCO 4):

1. a escala da linha tem de bater com `π(MAX_P)` declarado do programa;
2. a quantidade da linha tem de ser uma que o programa declara acumular;
3. se a linha traz `R²`, so casa com programa que imprime `R²`.

Uma linha "sobra para `m2_ec_detrended.cpp`" se e so se (1),(2),(3) casarem com ele e **nao**
casarem com `m2_ec_fast.cpp` nem com `m2_ec_psiE.cpp`.

### 4.1 O que cada programa declara (lido do fonte congelado, nao executado)

`saida_medicao.txt` BLOCO 2, verbatim:

```
programa             | linha | constante de escala   | pi(escala)  | grafia
---------------------|-------|-----------------------|-------------|--------
m2_ec_detrended.cpp  | L  98 |              10000000 |      664579 | 665K
m2_ec_fast.cpp       | L 131 |            1000000000 |    50847534 | 50.85M
m2_ec_psiE.cpp       | L 134 |             100000000 |     5761455 | 5.76M
m2_schoof.cpp        | L 322 |                100000 |           - | -
m2_elliptic_grh.cpp  | L  89 |              10000000 |      664579 | 665K
hecke_ap.js          | L  57 |                  5000 |           - | -

programa             | c1  | c2  | c3  | c4  | c5  | c6  | c7
---------------------|-----|-----|-----|-----|-----|-----|-----
m2_ec_detrended.cpp  | .   | .   | X   | .   | X   | X   | .
m2_ec_fast.cpp       | .   | .   | X   | .   | X   | X   | .
m2_ec_psiE.cpp       | X   | X   | X   | X   | .   | .   | X
m2_schoof.cpp        | .   | .   | X   | .   | X   | X   | .
m2_elliptic_grh.cpp  | X   | X   | .   | X   | .   | .   | X
hecke_ap.js          | .   | .   | .   | .   | .   | .   | .
```

`c1` = `S1 = Σ a_p`; `c2` = `ψ_E = Σ a_p·log p`; `c3` = `S3 = Σ a_p/√p`; `c4` = imprime `R²`;
`c5` = imprime `RAW` e `DETRENDED`; `c6` = faz detrend subtraindo `μ`; `c7` = le escala de
`argv`.

### 4.2 O cruzamento

`saida_medicao.txt` BLOCO 4, verbatim:

```
linha | quantidade               | escala   | detrend | fast | psiE | atribuida a
------|--------------------------|----------|---------|------|------|------------
:  10 | S1 = Sigma a_p           |  5761455 | nao     | nao  | CASA | m2_ec_psiE.cpp
:  11 | psi_E = Sigma a_p log p  |  5761455 | nao     | nao  | CASA | m2_ec_psiE.cpp
:  12 | S3 = Sigma a_p / sqrt p  |  5761455 | nao     | nao  | CASA | m2_ec_psiE.cpp
:  47 | S3 = Sigma a_p / sqrt p  | 50847534 | nao     | CASA | nao  | m2_ec_fast.cpp
:  48 | psi_E = Sigma a_p log p  |  5761455 | nao     | nao  | CASA | m2_ec_psiE.cpp

Linhas que casam com m2_ec_detrended.cpp: 0
Linhas sem nenhum dono entre os tres:     0
```

**Origem da escala de cada linha — nenhuma foi inferida por proximidade** (papel §4, a
proibicao de escolher a constante mais proxima):

- `:10`, `:11`, `:12` ← o cabecalho `:4` do proprio experimento: `## Experimento Final: 5.76M
  primos até 10⁸ em C++ (176s)`. A escala esta escrita no documento, nao deduzida do θ;
- `:47` ← a propria linha: `| m2_ec_fast (Σa_p/√p, 50.8M) | 1.10 | **0.894** | Linear (μ·π) |`;
- `:48` ← a propria linha: `| m2_ec_psiE (Σa_p·logp, 5.7M) | 1.50 | N/A | Nenhum |`.

### 4.3 O discriminador que fecha a tabela 1, e ele nao e a escala

A escala sozinha **nao** separa os tres candidatos na tabela 1, porque `m2_ec_psiE.cpp:135`
le `argv` e portanto o `10⁸` de `L134` e padrao sobrescritivel, nao escala congelada
(`bundle/instrucoes.md` Conflito 4; `T-061` §7 ja registrou). O que fecha sao duas leituras
de fonte, independentes da constante:

1. **`R²`.** As tres linhas de `:10-12` trazem coluna `R²` com `0.9999`. `grep -c "R²"`
   devolve **0** em `m2_ec_fast.cpp` e **0** em `m2_ec_detrended.cpp`; em `m2_ec_psiE.cpp`
   as linhas `265-267` imprimem exatamente tres pares θ/`R²`. Nenhum dos outros dois programas
   pode ter produzido uma coluna que nao existe no fonte deles;
2. **o trio de somas.** `m2_ec_psiE.cpp:151-153` declara os tres acumuladores — `psiE`, `S1`,
   `S_sqrt` — que sao os tres nomes de linha de `:10-12`. `m2_ec_fast.cpp:157` e
   `m2_ec_detrended.cpp:119-121` declaram **uma** soma cada, `Σ a_p/√p`.

Isto reproduz e estende `T-056` §2, congelada no bundle, que ja tinha casado a tabela 1 com
`m2_ec_psiE.cpp` pelo trio de somas. O `R²` e o criterio novo desta tarefa, e ele fecha o caso
por ausencia no fonte dos outros dois, que e uma medicao e nao uma inferencia.

### 4.4 Por que nenhuma linha sobra para `m2_ec_detrended.cpp`

`saida_medicao.txt` BLOCO 4, controle, verbatim:

```
  escala declarada dele .......... pi(10^7) = 664579  (10000000, L98)
  escalas presentes nas tabelas .. 5761455, 50847534
  a escala 664579 aparece nas tabelas? NAO
```

Pelas quantidades, `m2_ec_detrended.cpp` acumula so `Σ a_p/√p`, logo nunca poderia produzir
`:10` (`Σ a_p`) nem `:11`/`:48` (`Σ a_p·log p`). Das duas linhas restantes, `:12` fica com
`m2_ec_psiE.cpp` pelo discriminador independente da escala medido em §4.3 (`R²` e o trio de
somas), e `:47` nomeia o proprio produtor no rotulo: `m2_ec_fast (Σa_p/√p, 50.8M)`.

O documento congelado `resultados_m2_ec_2026-05-14.md` localiza a corrida de
`m2_ec_detrended.cpp` fora destas tabelas: `:10` registra `θ_EC(detrended, 664K)` e `:54`
nomeia `m2_ec_detrended.cpp (26s, 664K primos)`. A constante congelada `MAX_P = 10^7` e a
ausencia de 664 579 nas duas tabelas **corroboram** essa separacao textual; nao a determinam.
Como §7.4 e §7.5 medem, uma constante no fonte nao prova por si so a escala da corrida.

## 5. Decisao do criterio de morte

### 5.1 Clausula 1 — DISPARA

> "morre se toda linha casar com `m2_ec_fast.cpp` ou `m2_ec_psiE.cpp` e nenhuma sobrar para
> `m2_ec_detrended.cpp`"

```
  toda linha casa com fast ou psiE .... SIM
  linhas que sobram para detrended ..... 0
  >> CLAUSULA 1: DISPARA
```

### 5.2 Clausula 2 — nao dispara, e entrego as DUAS leituras

`bundle/instrucoes.md` Conflito 2 exige nomear qual leitura foi usada e por que, e entregar as
duas se derem vereditos diferentes. **Rodei as duas, e as duas estao abaixo; nenhuma foi
escolhida depois de ver o resultado.** As duas concordam: a clausula nao dispara.

**Leitura A — literal `664579`, no escopo declarado (as duas tabelas):**

```
    linhas varridas: 9   ocorrencias: 0
    >> nao dispara
    controle - "664579|664K|10M|0.96" no documento base INTEIRO (68 linhas): 0 linha(s)
```

O controle e o que separa "nao ha no recorte" de "nao ha no documento": nao ha em nenhum dos
dois. Reproduz a medicao (a) de `OP-293`.

**Leitura B — por atribuicao, qualquer grafia, nos cinco documentos de `DOCS`:**

```
  documento                       | linha | grafia   | programa nomeado
  --------------------------------|-------|----------|-----------------
  resultados_m2_ec_2026-05-14.md  |    10 | 664K     | m2_ec_detrended.cpp
  resultados_m2_ec_2026-05-14.md  |    54 | 664K     | m2_ec_detrended.cpp
  LOG_PESQUISA.md (brain)         |    34 | 10M primos | m2_ec_detrended.cpp
  LOG_PESQUISA.md (brain)         |   123 | 664K     | funcao_L_v2.cpp
  PREPRINT_SCHOOF_M2.md           |    45 | 10⁷ primos | m2_schoof (banner do bloco)
  PREPRINT_SCHOOF_M2.md           |    48 | 664579   | m2_schoof (banner do bloco)
  m2_schoof_results.utf8.txt (*)  |     2 | 10⁷ primos | m2_schoof (banner do bloco)
  m2_schoof_results.utf8.txt (*)  |    89 | 664579   | m2_schoof (log da corrida inteiro)
  m2_schoof_results.utf8.txt (*)  |    91 | 664579   | m2_schoof (log da corrida inteiro)

    ocorrencias da quantidade nos cinco documentos de DOCS  9
    delas, atribuidas a m2_ec_detrended.cpp .............. 3
    delas, dentro do documento base de C-012 ............. 0
    ocorrencias do literal "664579" ...................... 3, dono: m2_schoof (3x)
    >> nao dispara (o escopo que a clausula 1 declara e o documento base)
```

Zero ocorrencias ficaram `NAO NOMEADO`: cada uma das 9 tem produtor, e o produtor foi lido da
propria linha, do banner do bloco, ou do arquivo inteiro quando o arquivo e o log de uma
corrida. O metodo esta em `medicao.js`, BLOCO 5, com o comentario que registra as duas
correcoes que precisei fazer nele (§7.5).

**As duas leituras concordam, e o resultado e o que `OP-293` previu:** as **3** ocorrencias do
literal `664579` sao **todas** do `m2_schoof`, e as **3** ocorrencias atribuidas a
`m2_ec_detrended.cpp` estao **todas** escritas `664K` ou `10M primos`, **nenhuma** dentro do
documento base de `C-012`. Aplicar a clausula ao literal levaria a concluir que o terceiro
programa e produtor, atribuindo-lhe uma saida do `m2_schoof.exe` — exatamente a rota errada
que `OP-293` mede. Nao a segui, e a razao esta medida na tabela acima, nao assumida.

### 5.3 Clausula 3 — nao dispara

```
  m2_ec_detrended.cpp existe, sha256 conferido no BLOCO 0
  m2_ec_fast.cpp      existe, sha256 conferido no BLOCO 0
  m2_ec_psiE.cpp      existe, sha256 conferido no BLOCO 0
  >> CLAUSULA 3: nao dispara
```

### 5.4 Veredito

```
VEREDITO DO CRITERIO DE MORTE: MORREU
  clausula 1 (nenhuma linha sobra) ........... DISPARA
  clausula 2 leitura A (literal no escopo) ... nao
  clausula 2 leitura B (por atribuicao) ...... nao
  clausula 3 (arquivos sumiram) .............. nao
```

## 6. Conflito 1 do bundle — medido, e nao e contradicao

`bundle/instrucoes.md` registra que o documento base se contradiz sobre quem fez o detrend
linear: `:40-41` atribui a `m2_ec_fast.cpp`, `:67` chama `m2_ec_detrended.cpp` de "versao com
detrend linear". Medido no fonte congelado, **as duas afirmacoes sao verdadeiras**, e nao ha
contradicao:

| programa | onde detrenda | o que subtrai | e linear em π(X)? |
|---|---|---|---|
| `m2_ec_fast.cpp` | `L225`: `samples[i].s2d = samples[i].s2r - mu*(double)samples[i].pi_x;` | `μ·π(X)`, com `π(X)` rastreado exato | sim |
| `m2_ec_detrended.cpp` | `L143`: `S2d[i] = S2d[i-1] + ap[i]/sqrt(primes[i]) - mu_total;` | `μ` por primo acumulado, isto e `μ·(indice+1) = μ·π(X)` | sim |

Os dois fazem detrend linear em `π(X)`, e os dois imprimem o par `RAW`/`DETRENDED`
(`m2_ec_fast.cpp:295-296`, `m2_ec_detrended.cpp:224-225`), como o bundle avisou. Logo "quem
detrenda linearmente" nao separa os dois. A atribuicao de `:47` se apoia primeiro no rotulo
da propria linha, que nomeia `m2_ec_fast`, e no contraste documental com
`resultados_m2_ec_2026-05-14.md:10,54`, que atribui a corrida de 664K a
`m2_ec_detrended.cpp`. As escalas congeladas de 50,8M e 664 579 apenas corroboram essa
atribuicao; nao a estabelecem, porque §7.4 e §7.5 mostram que constante do fonte e escala
da corrida podem divergir.

O que o documento base faz de errado nao e atribuir o detrend linear a dois programas: e
parear numeros dos dois. Ver §7.2.

## 7. Anomalias — reportadas antes de interpretadas (papel §7)

### 7.1 Tres programas do mesmo diretorio compartilham a escala 10⁷, e a escala sozinha nao atribui

Esperado: cada programa numa escala, e a escala identifica o produtor.
Observado, BLOCO 2: `m2_ec_detrended.cpp` (`MAX_P = 10000000`, `L98`) e `m2_elliptic_grh.cpp`
(`LIMIT = 10000000`, `L89`) declaram **a mesma** constante, π = 664 579; e o log da corrida do
`m2_schoof` declara `10⁷ primos` no banner e `664579` no total.
Por que e estranho: o criterio de morte usa `π(10⁷) = 664579` como impressao digital de
`m2_ec_detrended.cpp`, e a medicao mostra que ela e compartilhada por tres.
Teste que distingue: o conjunto de quantidades. `m2_elliptic_grh.cpp` nao acumula `Σ a_p/√p`
(`grep "√p\|sqrt(p)"` → zero ocorrencias) e imprime `R²`; `m2_ec_detrended.cpp` acumula so
`Σ a_p/√p` e nao imprime `R²`. Sao separaveis, mas **nao pela escala**.

**Efeito sobre o veredito: nenhum.** Nenhuma linha das tabelas esta em 664 579, entao a
ambiguidade nunca precisou ser resolvida. Reporto porque se alguma linha estivesse, a clausula
2 teria sido decidida por uma impressao digital que nao e unica.

### 7.2 As linhas `:30` e `:61` pareiam dois numeros que nenhum programa produziu juntos

Esperado: `θ_raw` e `θ_detrended` apresentados como par vem da mesma corrida.
Observado: `:30` escreve "Observado: θ ≈ 0.918 (raw), 0.894 (detrended)" e `:61` repete
"θ_raw = 0.918, θ_linear = 0.894". Pelo cruzamento de §4.2, `0.918` e o θ de `Σ a_p/√p` da
linha `:12`, escala 5.76M, produtor `m2_ec_psiE.cpp`; `0.894` e o θ detrended da linha `:47`,
escala 50.8M, produtor `m2_ec_fast.cpp`.
Por que e estranho: `m2_ec_psiE.cpp` **nao detrenda** — `grep "detrend\|DETRENDED\|drift\|mu"`
devolve zero ocorrencias no fonte dele, e `:48` registra isso na propria tabela (`N/A |
Nenhum`). Logo `0.918` nao tem `0.894` como sua versao detrendada: sao programas diferentes,
escalas diferentes a uma decada de distancia.
Teste que distingue: a propria linha `:41` escreve o par correto e do mesmo programa —
"reduzindo θ de 1.10 → 0.894" —, com `1.10` e `0.894` ambos na linha `:47`. Se `:30` fosse um
par de corrida, `:41` seria redundante; ele nao e.

Proposto como oportunidade (`propostas.md`, proposta 2).

### 7.3 Dois dos quatro Arquivos Tecnicos de `:64-68` nao tem numero nenhum no documento

Esperado: uma lista de "Arquivos Tecnicos" sob um documento de resultado nomeia os produtores
dos numeros dele.
Observado: `:65` (`m2_ec_fast.cpp`) fecha contra `:47`; `:66` (`m2_ec_psiE.cpp`) fecha contra
`:48` e contra `:10-12`; `:67` (`m2_ec_detrended.cpp`) nao fecha contra nada — e o achado
central desta tarefa; e `:68` (`hecke_ap.js`) declara `const LIMIT = 5000n` (`L57`), tres
ordens de magnitude abaixo da menor escala das tabelas.
Por que e estranho: metade da lista nao produziu numero no documento, e a lista nao diz que e
bibliografica.
Teste que distingue: medir se algum numero do documento — fora das duas tabelas — e atribuivel
a `hecke_ap.js` ou a `m2_ec_detrended.cpp`. Fora do escopo desta tarefa, que so cobre
`:8-12` e `:45-48`. Proposto como tarefa (`propostas.md`, proposta 5).

### 7.4 `m2_elliptic_grh.cpp` declara default 10⁷ e a unica corrida registrada e 2×10⁶

Observado: `L89` traz `int LIMIT = 10000000; // default 10M` e `L90` traz
`if (argc > 1) LIMIT = atoi(argv[1])`, enquanto `resultados_m2_ec_2026-05-14.md:53` e
`LOG_PESQUISA.md:33` registram a corrida com **148K primos**. Crivo proprio: π(2×10⁶) =
148 933, e `resultados_m2_ec_2026-05-14.md:34` declara "Escala usada … 10²–2×10⁶".
Por que importa: e o terceiro caso da mesma forma no mesmo diretorio, depois de
`m2_ec_psiE.cpp:135` e do `m2_schoof.cpp` de §7.5. Reforca que **ler `MAX_P` no fonte nao da a
escala da corrida** — e por isso §4.3 nao fechou a tabela 1 pela constante.

Proposto como oportunidade (`propostas.md`, proposta 4).

### 7.5 `m2_schoof.cpp` congelado declara 100K e o log da corrida dele conta 664 579

Observado: a copia congelada em `brain/` (sha256 `81f8412f…`) declara `const i64 MAX_P=100000;
// 100K` em `L322`; `m2_schoof_results.txt` (sha256 `308f95bb…`), a saida bruta daquela corrida,
traz `10⁷ primos` no banner e `Total: 664579 primes` nas linhas 89 e 91.
`bundle/instrucoes.md` Conflito 3 manda: **nao decidir por copia**, e parar e registrar
oportunidade se essa distincao decidir alguma clausula.

**Ela nao decide nenhuma clausula desta tarefa, e digo por que.** A atribuicao do literal
`664579` ao `m2_schoof` na leitura B veio do **log da corrida e do banner do bloco** — texto
que nomeia o programa —, e nao da constante `MAX_P`. Se eu tivesse usado `MAX_P = 100000` para
negar a autoria daquela linha, teria decidido por copia; nao usei. A segunda copia
(`legacy/labs/…`, sha256 `b0c8d03a…`, `MAX_P=cfg.max_p`) esta declarada como exclusao do bundle
e nao foi lida.

Registrado como oportunidade (`propostas.md`, proposta 1), como o Conflito 3 manda.

### 7.6 Duas correcoes no meu proprio instrumento, declaradas em vez de silenciadas

`medicao.js` teve dois defeitos que eu mesmo achei ao conferir a saida, e os dois estao
corrigidos com o comentario da causa no codigo:

1. **falso negativo no marcador `c1`.** A primeira versao so procurava a declaracao do
   acumulador (`double S1 = 0;  // Σ a_p`) e marcou `.` para `m2_elliptic_grh.cpp`, que declara
   `double S1 = 0, S2 = 0, S3 = 0;` (`L98`) sem comentario por soma e so nomeia `S1` no rotulo
   de saida (`L197`). Corrigido para casar as duas grafias;
2. **dono nao resolvido em log de corrida.** A primeira versao procurava o programa na linha e
   numa janela de 6 linhas acima, e deixou `664579` de `m2_schoof_results.utf8.txt:89` e `:91`
   como `NAO NOMEADO`, porque o banner esta na linha 2. Corrigido com um terceiro nivel: o
   arquivo inteiro e a saida de um programa. Tambem faltava `funcao_L_v2.cpp`, dono de
   `LOG_PESQUISA.md:123`.

Nenhuma das duas mudou o veredito de nenhuma clausula. Reporto porque o primeiro defeito e da
mesma familia que `OP-074`, `OP-093` e `OP-253` medem — **negativo que e artefato da lista de
grafias** — e eu o produzi dentro do instrumento desta tarefa, ao conferir uma tarefa cujo
objeto e exatamente esse tipo de negativo.

## 8. Limitacoes e o que ficou fora (papel §8)

### 8.1 O que esta entrega **nao** decide

`C-012` esta retratado por `R-09`. **Nada aqui promove, restaura ou enfraquece `R-09`.** A
medicao diz de qual programa vem cada numero ja publicado; nao diz se algum deles esta certo,
nem se `Σ a_p/√p` e a soma correta, nem se `θ = 0.894` vale. Nenhum θ foi recalculado, nenhum
`.cpp` foi compilado ou executado.

Tambem nao decide: se `m2_ec_detrended.cpp` produziu numeros para **outro** documento (produziu:
`resultados_m2_ec_2026-05-14.md:10` e `:54` lhe atribuem `θ = 0.96` e `CV = 0.78` em 664K
primos — mas isso e leitura daquele documento, nao medicao minha do programa), nem se `0.96` e
reproduzivel.

### 8.2 Proveniencia — os bytes congelados nao sao provadamente os que rodaram

`bundle/instrucoes.md` mede que os `.cpp` e `.md` congelados tem mtime `2026-08-12`, e o
documento base de `C-012` e de `16/mai/2026`. Logo toda afirmacao de escala desta entrega vale
**na versao congelada neste bundle**, com o `sha256` do BLOCO 0, e **nao** "na versao que
produziu a tabela". Onde escrevi "escala declarada", leia-se "escala declarada no fonte
congelado com aquele hash". E o que `OP-153` mede, e alcanca esta entrega inteira.

### 8.3 `π(10⁹) = 50 847 534` foi lido, nao rodado

E o unico numero que sustenta uma atribuicao (`:47` → `m2_ec_fast.cpp`) e que nao passou por
crivo nesta tarefa. Fonte: tabela do papel §3. Um crivo ate 10⁹ nao cabia no custo desta
tarefa. A atribuicao de `:47` **nao depende so dele**: a propria linha `:47` nomeia
`m2_ec_fast` no texto, e `resultados_m2_ec_2026-05-14.md:8-9` atribui `1.10` e `0.894` a "50.8M
primos ate 10⁹". Se `π(10⁹)` estivesse errado, a atribuicao sobreviveria pelas outras duas
rotas.

### 8.4 Modelo nulo: nao se aplica, e digo por que explicitamente

`bundle/instrucoes.md` dispensa modelo nulo, com a condicao de que a dispensa cai se eu produzir
**qualquer numero novo que seja grandeza estatistica**. Nao produzi. Os numeros novos desta
entrega sao de tres especies, todas fora daquela: contagem verificada contra tabela conhecida
(`π(10⁶)`, `π(10⁷)`, `π(2×10⁶)`), `sha256`, e constante lida do fonte. Nenhum θ, nenhuma
correlacao, nenhuma razao estimada. `OP-118` — nulo que entra como controle sem que ninguem
meca o poder dele — alcanca este papel e e a razao de eu declarar isto em vez de omitir.

### 8.5 Gate de tautologia: conferido e **nao aplicavel**, dito em vez de calado

`OP-286` mediu que o gate de tautologia (`revisor-critico.md` §3) e obrigatorio antes de R2+ e
que tres entregas seguidas desta linha nao o rodaram nem disseram que nao rodaram. Declaro R2,
entao confiro: o gate se aplica a "qualquer **formula fechada** que pretenda descrever
quantidade aritmetica". Esta entrega **nao propoe formula nenhuma** — nao ha expressao em `p`,
nao ha ajuste, nao ha alvo que um polinomio na variavel de escala pudesse reproduzir. O gate
nao tem objeto aqui. Digo isso em vez de simplesmente nao rodar, porque foi o silencio, e nao a
ausencia do gate, que `OP-286` mediu.

### 8.6 Busca de duplicata das propostas nao foi rodada

O papel proibe ler o repositorio fora do bundle, e `research/oportunidades/` nao esta no bundle
(entram cinco arquivos: `OP-151`, `OP-153`, `OP-200`, `OP-293`, `OP-294`). As cinco propostas de
`propostas.md` trazem, cada uma, o `grep` de duplicata que falta rodar. Isto e limitacao
declarada, nao lacuna: `OP-294` foi criada na montagem desta mesma tarefa por uma busca de
duplicata com a lista de termos errada, e prefiro entregar a busca por rodar a entregar uma
varredura que nao cobre o termo certo.

## 9. Classificacao da saida (papel §8)

- **Estado de execucao:** `falhou`, **por criterio de morte**. A tarefa mediu o que prometia —
  o cruzamento de cada numero das duas tabelas com a escala e as quantidades de cada programa —
  e o efeito procurado, uma linha sobrando para `m2_ec_detrended.cpp`, nao estava la. Isto e
  resultado, nao erro: a execucao foi valida, o instrumento se conferiu contra tabela conhecida
  antes de emitir numero, e a clausula que disparou e a que estava pre-registrada em
  `bundle/tarefa.md` antes de eu abrir o primeiro arquivo.
- **Rigor alcancado:** R2. Criterio pre-registrado e nao reescrito; ground truth conferido com
  aborto em caso de falha; toda atribuicao regeneravel por `node codigo/medicao.js`; a clausula
  contestada entregue nas duas leituras. Nao subo alem de R2 porque a medicao e de **texto de
  fonte congelado**, e §8.2 diz que os bytes congelados nao sao provadamente os que rodaram —
  nenhum programa foi compilado, e portanto nada aqui foi verificado por execucao do objeto
  medido.
- **Nao promovo claim.** Quem julga merito e o `revisor-critico`; quem integra e o
  `revisor-integrador`.

## 10. Como reproduzir

```
cd research/tarefas/T-084/outbox && node codigo/medicao.js
```

Le somente `research/tarefas/T-084/bundle/arquivos/`. Sem rede. Aborta com `exit 1` se algum
`sha256` divergir (BLOCO 0) ou se o crivo nao bater com `π(10⁶)` e `π(10⁷)` (BLOCO 1). Saida
integral em `outbox/tabelas/saida_medicao.txt`.
