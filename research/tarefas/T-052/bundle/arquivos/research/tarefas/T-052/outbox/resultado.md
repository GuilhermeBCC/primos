---
id: RES-T-052
tipo_documento: operacao.resultado
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
ator: agente-3
tarefa_id: T-052
bundle_id: bundle:8eab4164-596a-4d39-8844-25187edf9822
criado_em: 2026-08-19
atualizado_em: 2026-08-19
---

# RES-T-052 — preparar a retratação de `C-081` e a substituição da tabela empírica pela exata

## 0. Aceite do bundle (papel §1)

Conferi por `sha256sum` as **44** entradas de `bundle/arquivos/` contra a tabela
`## Fontes incorporadas` de `bundle/prova-contexto.md`: **44 de 44 conferem**, byte a byte,
`0` divergências. Também conferem `tarefa_sha256` (`74c99e52…896c`, sobre `bundle/tarefa.md`)
e `contexto_sha256` (`f9c58277…9477`, sobre `bundle/contexto.md`).
`## Referencias nao resolvidas` está vazia.

Um objetivo, critério de morte presente, `outbox/` declarando `resultado.md` e
`propostas.md`, nenhum conflito bloqueante aberto no bundle. **Aceito.**

## 1. Hipótese, antes de código (papel §2)

- **Hipótese:** se o `1,17` de `C-081` não vem da amostra que a célula declara, então
  nenhuma execução da evidência citada (`complexity_analysis.js`) o produz sobre 95 primos,
  e a medição exata sobre os 95 primos declarados cai longe de `1,17` — porque o valor foi
  copiado da tabela P7 de `pattern_search.js`, que é evidência de `C-078` e roda sobre 5
  primos.
- **Predição:** ao compilar e rodar `omega-paley-exato.c` nos dois modos e ao executar os
  dois `.js` legados, espera-se: `complexity_analysis.js` sem nenhuma ocorrência de `1,17`
  e sem tabela de razão; `pattern_search.js` imprimindo a tabela P7 com `1.170` na linha
  `p=13`; e média exata de `ω/ln p` sobre `13 ≤ p ≤ 1201` bem acima de `1,25`.
- **Critério de sucesso:** apoiada se a média exata cair fora de `[1,10; 1,25]` **e**
  nenhuma execução de `complexity_analysis.js` produzir a razão.
- **Critério de morte (o da tarefa, herdado):** abandonada se alguma execução de
  `complexity_analysis.js` produzir `ω₀/ln p ≈ 1,17` sobre 95 primos; **ou** se a média
  exata cair em `[1,10; 1,25]`; **ou** se `ω(P₁₂₀₁) ≠ 13`.
- **Rigor pretendido:** `R1` — a mesma faixa que `MED-C081` declara. **Não elevo o rigor**:
  quem julga mérito é o `revisor-critico`.

## 2. O que rodei, e onde

Compilei e executei **fora do bundle**, em diretório temporário, conforme a permissão
explícita da nota de montagem §3. Nenhum binário, `.csv` ou `.out` foi escrito na `outbox/`
nem dentro de `bundle/`.

Ambiente: Windows 11, `gcc.exe (MinGW-W64 x86_64-ucrt-posix-seh, r7) 15.2.0`
(`gcc --version`), Node.js para os dois `.js` legados e para a estatística.

```
gcc -O2 -o omega_paley omega_paley.c -lm     # de bundle/arquivos/research/evidencias/omega-paley-exato.c
./omega_paley 1493  > exato.csv              # reducao arco-transitiva
./omega_paley 200 b > brute.csv              # B&B no grafo inteiro, cross-check
node complexity_analysis.js > ca.out         # de bundle/arquivos/legacy/labs_archive/ramsey_paley_clique/src/
node pattern_search.js      > ps.out         # idem
```

Tempo de parede do modo exato: **2,303 s** (`time`), contra os `2,2 s` que `MED-C081` §1
declara — mesma ordem, mesma máquina-classe. `exato.csv` tem **116** linhas de dado.

## 3. Ground truth primeiro (papel §3)

O produtor não imprime bloco de auto-verificação, então conferi as âncoras que `MED-C081`
§2 nomeia, a partir do meu próprio `exato.csv`:

| verificação | fonte da minha medição | resultado |
|---|---|---|
| valores conhecidos `ω(P₁₃)=3`, `ω(P₁₇)=3`, `ω(P₄₁)=5`, `ω(P₁₀₁)=5`, `ω(P₁₀₉)=6` | `exato.csv` | **batem os 5** |
| redução arco-transitiva × B&B no grafo inteiro, `p ≤ 200` | `diff` de `exato.csv` × `brute.csv`, coluna `ω` | **21/21 idênticos**, `diff` vazio |
| cota inferior `ω(P_p) ≥ n(p)`, `n(p)` = menor não-resíduo quadrático | `checks.js`, escrito por mim (o produtor **não** computa `n(p)` — ver §6.3) | **0 violações em 116 primos** |

Nenhuma verificação falhou. Os resultados abaixo valem.

## 4. A medição reproduzida

### 4.1 A evidência que `C-081` cita não produz o número

`complexity_analysis.js` **executado** (não lido): 97 linhas de saída, **0 ocorrências** de
`1.17` e **0 ocorrências** de `95`. A amostra é a da linha 85 do fonte,
`const primes = [13, 17, 29, 37, 41, 53, 61, 73]` — **8 primos**. As únicas menções a
`log p` na saída são prosa teórica estática (`"ω ≈ ½·log₂(p) (conjectura…)"`,
`"Cenário 2: ω = O(log p)"`), sem tabela de razão.

### 4.2 Onde o número mora de fato

`pattern_search.js` **executado**, amostra da linha 147 do fonte,
`const PRIMES = [13, 17, 29, 37, 41]` — **5 primos**. Bloco P7 impresso:

| p | √p | ω₀ | ω₀/√p | ln(p) | ω₀/ln(p) |
|---:|:--:|:--:|:--:|:--:|:--:|
| 13 | 3.61 | 3 | 0.832 | 2.56 | **1.170** |
| 17 | 4.12 | 3 | 0.728 | 2.83 | 1.059 |
| 29 | 5.39 | 4 | 0.743 | 3.37 | 1.188 |
| 37 | 6.08 | 4 | 0.658 | 3.61 | 1.108 |
| 41 | 6.40 | 5 | 0.781 | 3.71 | 1.346 |

Os `ω₀` impressos (3,3,4,4,5) batem com o `ω` exato do meu `exato.csv` nos cinco primos.
Média das cinco razões **como impressas**: **1,1742**; média exata dos mesmos cinco primos:
**1,1741** (`checks.js`). As duas leituras — a linha `p=13` e a média das 5 — moram na
mesma tabela de **5 primos `p ≤ 41`**, e qual delas foi copiada não é decidível pelo
artefato.

### 4.3 O valor exato sobre a amostra que `C-081` declara

95 primos `p ≡ 1 (mod 4)`, `13 ≤ p ≤ 1201` (`P₅` fora, trivial). Contagem confirmada pelo
filtro sobre `exato.csv`: **95**. Todos os valores abaixo saem de `stats.js`, escrito por
mim sobre o `exato.csv` que eu gerei — e **regeneram** o que `MED-C081` §4 registra, dígito
a dígito:

| quantidade | registrado em `C-081` | `MED-C081` §4 | **minha execução** |
|---|:--:|:--:|:--:|
| média de `ω/ln p` (razão adimensional) | 1,17 | 1,5512 | **1,5512** |
| mediana | — | 1,5729 | **1,5729** |
| mínimo | — | 1,0589 (`p=17`) | **1,0589** (`p=17`) |
| máximo | — | 1,9263 (`p=853`) | **1,9263** (`p=853`) |
| 1ª metade (`p ≤ 557`, n=47) → 2ª (`p ≥ 569`, n=48) | tratado como constante | 1,4123 → 1,6872 | **1,4123 → 1,6872** |
| mínimos quadrados pela origem | — | 1,6007 | **1,6007** |
| razão das médias | — | 1,5794 | **1,5794** |
| ajuste com intercepto | — | `ω ≈ 2,3517·ln p − 4,6378` | **`ω ≈ 2,3517·ln p − 4,6378`** |
| `ω(P₁₂₀₁)` (contagem, não razão) | ~8,3 implicado por 1,17 | 13 | **13** |

Faixa fresca `p > 1201`, que o registro nunca tocou: `ω(P₁₂₈₉)=15` (razão **2,0945**),
`ω(P₁₃₇₃)=14` (**1,9378**), `ω(P₁₄₈₁)=15` (**2,0547**). A razão passa de 2 duas vezes; o
máximo global do meu `exato.csv` é **2,0945**.

## 5. Critérios de morte: nenhum disparou

| critério de morte da tarefa | medido | disparou? |
|---|---|:--:|
| alguma execução de `complexity_analysis.js` produzir `ω₀/ln p ≈ 1,17` sobre 95 primos | 0 ocorrências de `1.17` em 97 linhas; amostra de 8 primos; sem tabela de razão | **não** |
| média exata em `13 ≤ p ≤ 1201` cair em `[1,10; 1,25]` | **1,5512** | **não** |
| `ω(P₁₂₀₁) ≠ 13` | **13** | **não** |

A tarefa sobrevive aos três. A célula do `REGISTRY` **não** está certa, e a retratação
**não** é o erro.

## 6. Anomalias, reportadas antes de interpretar (papel §7)

Três achados sobre `MED-C081` — a fonte que eu deveria reproduzir. **Nenhum derruba a
conclusão dela**, e digo isso explicitamente para não inflar o achado. Cada um vira
proposta de oportunidade em `propostas.md`.

### 6.1 `MED-C081` §2 declara "26/26 primos idênticos" no cross-check; existem 21

O cross-check é `./omega_paley 200 b` × modo com redução, `p ≤ 200`. `brute.csv` tem
**21** linhas de dado, e há exatamente **21** primos `p ≡ 1 (mod 4)` com `p ≤ 200`
(`5,13,17,29,37,41,53,61,73,89,97,101,109,113,137,149,157,173,181,193,197` — filtro sobre
`exato.csv`). O `diff` das colunas `ω` é vazio: **21/21 idênticos**.

O que a verificação afirma (a redução arco-transitiva não muda `ω`) **está confirmado**. O
denominador é que não regenera: `26` não é o número de primos naquela faixa por nenhum
critério que eu consiga rodar.

### 6.2 `MED-C081` §5 escreve `1,9380` para `p=1373`; a §9 da mesma medição escreve `1,9378`

Minha execução dá **1,937782**, ou seja **1,9378** — a §9 está certa e a §5 está errada na
quarta casa. Divergência interna ao mesmo documento, sem efeito em nenhuma conclusão (a
afirmação da §5 é "a razão passa de 2 duas vezes", e `1,9378` não passa de 2 tanto quanto
`1,9380` não passa).

### 6.3 O produtor nomeado em `MED-C081` §8 não regenera a coluna `n(p)` nem a checagem da cota

`omega-paley-exato.c` imprime **exatamente três colunas** — o `printf` de cabeçalho da
linha 84 é `p,omega,ratio` — e não há nenhuma menção a resíduo, não-resíduo ou `n(p)` no
fonte inteiro (`grep` vazio). Mas `MED-C081` §9 publica uma coluna `n(p)` para 116 primos,
e a §2 publica "0 violações em 116 primos" para a cota `ω(P_p) ≥ n(p)` — e a §8 oferece só
os dois comandos do `.c` como reprodução.

Isso importa porque a cota `ω ≥ n(p)` é **o passo 1 da §6**, o argumento que torna
`ω = O(log p)` falso. Reimplementei a checagem por conta própria (`checks.js`: menor
não-resíduo por peneira de quadrados mod `p`) e ela **confirma**: `0` violações em 116
primos, com `n(13)=2`, `n(17)=3`, `n(41)=3`, `n(101)=2`, `n(109)=2`, `n(1009)=11`,
`n(1201)=11`, todos idênticos à tabela da §9. A conclusão está de pé; o caminho de
reprodução declarado é que está incompleto.

## 7. Entrega 1 — texto da retratação, com o ID em disputa

**Não escrevi em superfície canônica nenhuma.** O que segue é texto proposto; quem enacta é
o `revisor-integrador`, pela barra de `AGENTS.md §2.5`.

### 7.1 O número da retratação NÃO é meu para escolher

Conforme a nota de montagem §1 e `OP-203` (congelada neste bundle, `papel_alvo:
revisor-integrador`): `RETRACTIONS.md` termina em `R-13` e **três** retratações distintas já
reservaram `R-14` em prosa — `P-017` (preprint *Primorial Hyperplane Geometry*, com o texto
da linha já redigido, aguardando o dono desde 02/ago), `OP-053` (`C-013`) e
`OP-105`/`T-052` (esta). Nenhuma foi enactada.

Escrevo o texto abaixo com o marcador **`R-NN`**. Quem enactar substitui pelo próximo ID
livre **no momento da enação**, e resolve a disputa — `RETRACTIONS.md` é append-only por
regra escrita no próprio arquivo, e ID errado ali não se corrige depois.

### 7.2 Linha para `legacy/brain/.research/RETRACTIONS.md` (append-only, no fim do arquivo)

Formato do arquivo: `R-NN | data | claim original | motivo | evidência`.

```
R-NN | 24/mai/2026 (registro 19/ago/2026) | "C-081: Conjectura polilogarítmica empírica: ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201)", com evidência complexity_analysis.js e rótulo "consistente com ω=O(log p)" | Dois defeitos independentes. (a) MIGRAÇÃO DE ESCOPO: o 1,17 é da tabela P7 de pattern_search.js — evidência de C-078 —, que executada roda sobre 5 primos (linha 147: 13,17,29,37,41); a linha p=13 vale 1.170 e a média das 5 vale 1.1742. C-081 reescreveu o mesmo valor como medida de 95 primos p≤1201. (b) CITAÇÃO ERRADA DE EVIDÊNCIA: complexity_analysis.js executado roda sobre 8 primos (linha 85), mede tempo de swap, e não imprime a razão ω/ln p em lugar nenhum (0 ocorrências de "1.17" na saída). Medição exata sobre os 95 primos declarados: média 1,5512, faixa [1,0589; 1,9263], deriva 1,4123→1,6872 entre as metades (corte em p=569), e ω(P₁₂₀₁)=13, não ~8,3. O rótulo "consistente com ω=O(log p)" é falso por citação: ω(P_p) ≥ n(p) (o segmento inicial é clique; 0 violações em 116 primos) e Graham–Ringrose (1990) dá n(p)=Ω(log p·log log log p) para infinitos p, logo ω/log p é ilimitado — cota PUBLICADA para cliques de Paley, não achado deste projeto. Sobrevive intacta a conjectura ω(P_p)=O(polylog p). C-076 e C-078 NÃO são tocados: mediram o que mediram e estão certos no escopo deles; o defeito é a migração de escopo entre C-078 e C-081 | research/evidencias/externas/MED-C081-omega-exato-ate-1493.md; regenerável em 2,3 s por research/evidencias/omega-paley-exato.c (116 primos, Tomita MCQ, cross-check 21/21 sem a redução); OP-105; OP-106; T-052/RES-T-052
```

### 7.3 Linha para `legacy/brain/REGISTRY.md` §3 (append-only, mesma tabela de R-01..R-13)

Colunas: `| ID | Claim Original | Data | Motivo | Evidência |`.

```
| R-NN | "C-081: ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201)" + rótulo "consistente com ω=O(log p)" | 24/mai (registro 19/ago) | Migração de escopo: o 1,17 é a tabela P7 de `pattern_search.js` (evidência de **C-078**, 5 primos p≤41 — a linha p=13 vale 1.170, a média das 5 vale 1.1742), reescrito como medida de 95 primos. A evidência citada, `complexity_analysis.js`, roda 8 primos, mede tempo de swap e nunca imprime essa razão. Exato sobre os 95 declarados: média **1,5512**, faixa [1,0589; 1,9263], deriva 1,4123→1,6872, **ω(P₁₂₀₁)=13**. Rótulo `O(log p)` falso por citação: ω ≥ n(p) + Graham–Ringrose (1990) ⟹ ω/log p ilimitado (literatura, não achado do projeto). **Sobrevive ω = O(polylog p)**. C-076 e C-078 intactos | `MED-C081-omega-exato-ate-1493.md`, `omega-paley-exato.c`; OP-105, OP-106; T-052 |
```

E a linha de rodapé da §3, que hoje diz `> **Retratações registradas**: 13 (R-01..R-13)`,
passa a `14 (R-01..R-NN)` — **se e somente se** o ID enactado for de fato o 14º.

## 8. Entrega 2 — substituição da tabela empírica pela exata

A célula de `C-081` em `legacy/brain/REGISTRY.md` §2, fronteira F-09, hoje carrega o
enunciado original **mais** a nota de alerta de `§2.4` (sinalização, não retratação). Texto
proposto para depois da enação de `R-NN`:

| campo | conteúdo proposto |
|---|---|
| ID | `C-081` |
| Claim | ~~Conjectura polilogarítmica empírica: ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201)~~ → **Medição exata de `ω(P_p)`, `p ≡ 1 (mod 4)`, `p ≤ 1493` (116 primos): `ω/ln p` não é constante — cresce de 1,4123 (`p ≤ 557`) para 1,6872 (`p ≥ 569`) e passa de 2 em `p=1289` e `p=1481`** |
| Status | ❌ `R-NN` |
| Evidência | `research/evidencias/omega-paley-exato.c` (Tomita MCQ com redução arco-transitiva; 2,3 s; cross-check sem a redução: 21/21 idênticos em `p ≤ 200`; cota `ω ≥ n(p)`: 0 violações em 116 primos), `MED-C081-omega-exato-ate-1493.md` |
| Data | 24/mai → 19/ago |

A tabela empírica de 5 primos que `C-078` produziu **permanece onde está**, como evidência
de `C-078`, correta no escopo dela. A tabela que a substitui em `C-081` é a exata:

**Amostra declarada por `C-081` (95 primos, `13 ≤ p ≤ 1201`)**

| quantidade | valor exato | fonte |
|---|:--:|---|
| média de `ω/ln p` | **1,5512** | `omega-paley-exato.c` → `exato.csv`, filtro `13 ≤ p ≤ 1201` |
| mediana | 1,5729 | idem |
| faixa | [1,0589 (`p=17`) ; 1,9263 (`p=853`)] | idem |
| 1ª metade (`p ≤ 557`, n=47) | 1,4123 | idem |
| 2ª metade (`p ≥ 569`, n=48) | 1,6872 | idem |
| mínimos quadrados pela origem | 1,6007 | idem |
| ajuste com intercepto | `ω ≈ 2,3517·ln p − 4,6378` | idem |
| `ω(P₁₂₀₁)` (contagem) | **13** | idem |

**Faixa fresca que o registro nunca tocou (`p > 1201`)**

| p | `ω(P_p)` | `ω/ln p` |
|---:|:--:|:--:|
| 1289 | 15 | **2,0945** |
| 1373 | 14 | 1,9378 |
| 1481 | 15 | **2,0547** |

A tabela completa dos 116 primos já está publicada em `MED-C081` §9 e regenera em 2,3 s;
não a duplico aqui, para não criar um terceiro portador do mesmo número.

**Nota para quem enactar:** `MED-C081` §5 escreve `1,9380` para `p=1373` e a §9 do mesmo
documento escreve `1,9378`. O valor exato é `1,937782`. Use `1,9378` — ver §6.2 e a
proposta de oportunidade correspondente.

## 9. Entrega 3 — o claim vivo que sobrevive

**Proposta de registro, não promoção.** Enunciado sugerido para o que resta de pé:

> `ω(P_p) = O(polylog p)` — **conjectura em aberto da literatura**, não achado deste
> projeto. Não é derrubada pela refutação de `R-NN`: o que `R-NN` derruba é `O(log p)`, um
> caso estritamente mais forte. O estado da arte **provado** é `√(p/2)·(1+o(1))`
> (Hanson–Petridis 2021), conforme `research/labs/ramsey-paley-clique/lab.md` linha 28, que
> já declara que **este lab não fecha por resolvê-la**.

O que a medição desta tarefa acrescenta é uma **cota inferior verificada numericamente**:
`ω(P_p) ≥ n(p)` sem violação em 116 primos, e `ω/ln p` chegando a `2,0945` em `p=1289`.
Isso é compatível com `O(polylog p)` e incompatível com `O(log p)`.

**Não classifico e não promovo.** Se isso vira célula do `REGISTRY`, com qual ID e com qual
status, é decisão de quem integra — `AGENTS.md §2.5`, que eu não atravesso e cujo texto,
aliás, não está no bundle (exclusão declarada em `prova-contexto.md`, e eu não o reconstruo
de memória).

## 10. O que esta entrega NÃO mediu, e o limite do que afirma

- **Não retratei nada.** Nenhuma superfície canônica foi tocada. `RETRACTIONS.md` e
  `REGISTRY.md` estão no bundle como leitura; a `outbox/` desta tarefa é a única coisa que
  escrevi. O que existe aqui é **texto proposto**.
- **Não escolhi o ID da retratação.** Ele está em disputa entre três reivindicantes
  (`OP-203`) e a escolha é de quem enacta.
- **Não toquei `C-076` nem `C-078`**, como o escopo manda. Não medi o `O(p^1,88)` de
  `C-076`, e `OP-178` (congelada no bundle) segue aberta por conta própria.
- **Não decidi o estado do `LAB-RAMSEY-PALEY-CLIQUE`.** Se `ω/ln p = 2,0945` em `p=1289`
  conta como exceder a faixa assumida pelo critério de encerramento é juízo do `diretor` —
  `OP-106`.
- **Não verifiquei a citação a Graham–Ringrose contra o artigo original.** Não há rede
  neste papel e o artigo não está no bundle. Reporto essa cadeia **como leitura** de
  `MED-C081` §6, que declara ter conferido contra a literatura em 2026-08-16, e não como
  medição minha. O que **eu** medi do passo 1 dessa cadeia é a cota `ω ≥ n(p)`: 0 violações
  em 116 primos.
- **Não medi nada acima de `p = 1493`.** O `MAXN` do produtor é 1600 (linha 22 do `.c`);
  qualquer afirmação assintótica está fora do que esta execução sustenta. `ω/ln p` crescer
  até 2,09 em 116 primos **não prova** que é ilimitado — quem dá isso é a literatura citada,
  não meu `exato.csv`.
- **Não elevei o rigor.** Declaro `R1`, a mesma faixa de `MED-C081`. A definição da escala
  `R0–R4` não está no bundle (`evidencia.schema.md` só diz `rigor: <R0-R4>`) — registro a
  lacuna em vez de reconstruí-la de memória.
- **Não medi `ω` por um segundo algoritmo independente.** O cross-check `21/21` compara duas
  buscas do **mesmo** programa (com e sem a redução arco-transitiva); um bug no B&B
  compartilhado passaria pelas duas. O que sustenta o valor contra isso são as cinco âncoras
  conhecidas da §3 e a cota `n(p)`.

## 11. Nota de separação de atores, declarada e não escondida

`agente-3` — este ator — transicionou `T-052` de `contexto_pendente` para
`montando_contexto` em 2026-08-19 (evento `000003`) e a **bloqueou** logo em seguida
(evento `000004`, `OP-197`: o `.c` não podia ser congelado). O bundle que executei **não é
meu**: foi montado por `agente-1` depois do conserto do `arquiteto` (eventos `000006`,
`000007`), e é o único registrado em `tentativas.jsonl`.

O portão não me barrou, e eu concordo que não deveria — não executei dentro de contexto que
eu montei, porque a minha tentativa de montagem não produziu contexto nenhum. Mas registro
o fato aqui em vez de deixá-lo implícito, e proponho a oportunidade correspondente sobre o
ledger de tentativas.

## 12. Classificação da saída (papel §8)

- **Estado de execução:** `passou` — a execução satisfez o critério pré-registrado da §1, e
  nenhum dos três critérios de morte disparou. `passou` aqui significa **apenas** isso: não
  é claim confirmado, não é retratação enactada.
- **Rigor alcançado:** `R1`, não elevado.
- **O que mudou:** nada em superfície canônica. Existe agora texto de retratação pronto para
  o rito, com o conflito de ID declarado em vez de resolvido por corrida.
