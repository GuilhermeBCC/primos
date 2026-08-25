---
id: RES-T-052
tipo_documento: operacao.resultado
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
ator: agente-2, agente-1
tarefa_id: T-052
bundle_id: bundle:e0fcf20f-19ba-4c0c-8c4c-402cee2bef1f
rodada: 3
criado_em: 2026-08-21
atualizado_em: 2026-08-25
---

# RES-T-052 (rodadas 2 e 3) — separar o destino das duas pernas: a retratação cobre só o `1,17`, e o rótulo `O(log p)` desce a contestado

> **Este arquivo substitui no disco a entrega da rodada 1**, escrita por `agente-3` em
> 2026-08-19. O original está preservado em
> `bundle/arquivos/research/tarefas/T-052/outbox/resultado.md` (`sha256`
> `1d138562…0651`, congelado nesta remontagem exatamente para isso) e é citado abaixo como
> `RES-T-052/r1`. Nada da rodada 1 foi apagado: o que mudou é o **texto proposto**, e a
> §9 diz item por item o que mudou e por quê.

## 0. Aceite do bundle (papel §1)

Conferido por `sha256sum` arquivo a arquivo, comando abaixo, contra a tabela
`## Fontes incorporadas` de `bundle/prova-contexto.md`:

```
awk -F'|' 'NF>=7 {gsub(/^ +| +$/,"",$3); gsub(/^ +| +$/,"",$5);
  if ($5 ~ /^[0-9a-f]{64}$/) print $5, $3}' bundle/prova-contexto.md
```

**49 de 49 conferem**, `0` divergências, `0` ausentes. Também conferem
`contexto_sha256` (`f5fcf8ab…ac11`, sobre `bundle/contexto.md`) e `tarefa_sha256`
(`4941301f…6676`, sobre `bundle/tarefa.md`).

`diff bundle/tarefa.md tarefa.md` devolve **duas linhas e só duas**:
`estado_operacional` (`contexto_pronto` → `reivindicada`) e `atualizado_em`. Objetivo,
instruções e critério de morte estão byte a byte idênticos ao que foi congelado — a tarefa
não foi reescopada por baixo do bundle.

Um objetivo, critério de morte presente, `outbox/` declarando `resultado.md` e
`propostas.md`. **Aceito.**

**Uma ressalva registrada no aceite, não escondida:** o bundle contém `RC-T-052` com
`estado: aberta` e `severidade: bloqueante`. O papel §1 manda recusar quando *"há conflito
bloqueante aberto"*. Não recuso, e o motivo é que **este parecer é o objeto da rodada, não
um obstáculo a ela**: o dono reescopou a tarefa exatamente para saná-lo (evento `000013`),
e as instruções §"Encerramento" dizem que ele segue aberto de propósito e que quem encerra
o resolve. Recusar aqui seria recusar o trabalho que me foi dado.

## 1. O que esta rodada é — e o que ela deliberadamente não refaz

A rodada 1 mediu e o parecer confirmou a medição. `RC-T-052` §"O que não caiu" registra que
o crítico reproduziu os 9 números da §4.3 dígito a dígito em compilação independente, mediu
os três critérios de morte por conta própria (nenhum disparou) e confirmou as três anomalias
levantadas contra `MED-C081`. **A medição sobreviveu à crítica.**

O que não sobreviveu foi o **texto**. `RC-T-052` achado 1, o único bloqueante:

> *"a retratação proposta derruba duas coisas com um único `R-NN`"* — (A) o `1,17` como
> medida de 95 primos, que tem artefato regenerável e cai; e (B) o rótulo *"consistente com
> ω=O(log p)"*, que só cai pelo passo Graham–Ringrose (1990), **que ninguém nesta cadeia leu
> na fonte**. A `§10` da própria entrega declarava isso; a linha append-only afirmava (B)
> sem ressalva, e *"a `outbox/` não viaja junto com a linha appendada"*.

O dono escolheu a **saída 1** do parecer (evento `000013`, verbatim nas instruções): a perna
(B) desce a **contestado** e a retratação cobre só o que tem artefato. Esta entrega executa
essa escolha. **O trabalho desta rodada é o texto.**

## 2. Reconferência da medição — feita, mas não é o trabalho

As instruções dizem que reproduzir do zero não é mais o trabalho desta rodada. Rodei mesmo
assim, porque o papel §6 me obriga a citar fonte regenerável para todo número que eu
**escrevo**, e eu ia reescrever os números dentro do texto de retratação. Não quero
transcrever de `RES-T-052/r1` nem do parecer: os valores abaixo são da minha execução.

Ambiente: Windows 11, `gcc.exe (MinGW-W64 x86_64-ucrt-posix-seh, r7) 15.2.0`
(`gcc --version`), Node.js para a estatística e para os dois `.js` legados. Compilado e
executado em diretório temporário **fora** do bundle e fora da `outbox/`, conforme a
permissão da nota de montagem §3. Nenhum binário ou `.csv` foi escrito como entrega.

```
gcc -O2 -o omega_paley omega_paley.c -lm    # de bundle/arquivos/research/evidencias/omega-paley-exato.c
./omega_paley 1493  > exato.csv             # 2,626 s de parede (time), 116 linhas de dado
./omega_paley 200 b > brute.csv             # 21 linhas de dado
node complexity_analysis.js > ca.out        # de bundle/arquivos/legacy/labs_archive/ramsey_paley_clique/src/
node pattern_search.js      > ps.out        # idem
```

### 2.1 Ground truth antes de usar (papel §3)

| verificação | como medi | resultado |
|---|---|---|
| âncoras `ω(P₁₃)=3`, `ω(P₁₇)=3`, `ω(P₄₁)=5`, `ω(P₁₀₁)=5`, `ω(P₁₀₉)=6` | filtro sobre o meu `exato.csv` | **batem as 5** |
| redução arco-transitiva × B&B no grafo inteiro, `p ≤ 200` | `join` das colunas `ω` de `brute.csv` × `exato.csv` | **21 comparados, 0 divergências** |

O produtor não imprime bloco de auto-verificação — é a limitação que `RES-T-052/r1` §6.3 já
registrou e que virou `OP-206`. As âncoras são o substituto disponível dentro do bundle.

### 2.2 Os 9 números, regenerados na minha compilação

| quantidade (95 primos, `13 ≤ p ≤ 1201`) | `MED-C081` §4 | `RES-T-052/r1` §4.3 | **minha execução** |
|---|:--:|:--:|:--:|
| média de `ω/ln p` (razão adimensional) | 1,5512 | 1,5512 | **1,5512** |
| mediana | 1,5729 | 1,5729 | **1,5729** |
| mínimo | 1,0589 (`p=17`) | 1,0589 (`p=17`) | **1,0589** (`p=17`) |
| máximo | 1,9263 (`p=853`) | 1,9263 (`p=853`) | **1,9263** (`p=853`) |
| 1ª metade (`p ≤ 557`, n=47) → 2ª (`p ≥ 569`, n=48) | 1,4123 → 1,6872 | 1,4123 → 1,6872 | **1,4123 → 1,6872** |
| mínimos quadrados pela origem | 1,6007 | 1,6007 | **1,6007** |
| razão das médias | 1,5794 | 1,5794 | **1,5794** |
| ajuste com intercepto | `ω ≈ 2,3517·ln p − 4,6378` | idem | **`ω ≈ 2,3517·ln p − 4,6378`** |
| `ω(P₁₂₀₁)` (contagem, não razão) | 13 | 13 | **13** |

Contagem da amostra conferida pelo próprio filtro: **95** primos em `13 ≤ p ≤ 1201`, de
**116** linhas de dado até `p=1493`.

### 2.3 Os três critérios de morte, medidos de novo: nenhum disparou

| critério de morte da tarefa | o que a minha execução deu | disparou? |
|---|---|:--:|
| alguma execução de `complexity_analysis.js` produzir `ω₀/ln p ≈ 1,17` sobre 95 primos | `grep -c` de `1.17` em `ca.out` = **0**, em 97 linhas de saída | **não** |
| média exata em `13 ≤ p ≤ 1201` cair em `[1,10; 1,25]` | **1,5512** | **não** |
| `ω(P₁₂₀₁) ≠ 13` | **13** | **não** |

A tarefa sobrevive aos três, pela segunda vez e por medição independente da primeira.

## 3. A decisão de desenho desta rodada (achado 1)

O defeito do texto da rodada 1 não era um erro de fato — era **um veredito só para duas
afirmações de status epistêmico diferente**. `revisor-critico.md` §7 classifica retratação em
binário:

| classe | exigência | efeito sobre o claim |
|---|---|---|
| ✅ **confirmada** | artefato regenerável, demonstração formal, ou fonte publicada que estabelece o erro | vai a **retratado** |
| ⏳ **pendente** | só argumento, analogia ou medição não reproduzível | vai a **contestado** |

Aplicando a tabela às duas pernas, uma de cada vez:

- **perna (A)** — *o `1,17` não é medida de 95 primos*. Artefato regenerável: script,
  comando e saída, que **eu** regenerei na §2.2 (média `1,5512`, `ω(P₁₂₀₁)=13`). Classe
  **✅ confirmada** → **retratado**;
- **perna (B)** — *o rótulo "consistente com ω=O(log p)" é falso*. O passo 1 da cadeia
  (`ω(P_p) ≥ n(p)`) tem verificação numérica; o **passo 2** — Graham–Ringrose (1990),
  `n(p)=Ω(log p·log log log p)` para infinitos `p` — é o único que torna `O(log p)` falso, e
  não tem produtor nomeado em lugar nenhum desta cadeia. `MED-C081` §6 o sustenta com a frase
  *"Citação conferida contra a literatura em 2026-08-16"*, sem teorema, sem página e sem
  marcador de profundidade no formato `[LIDO — §N, Teorema N.N]` (é o que `OP-209` mede, e eu
  confirmo lendo `MED-C081` §6 dentro do bundle: procurei `LIDO` no arquivo e não há
  ocorrência). Classe **⏳ pendente** → **contestado**.

**Consequência de desenho, e é a única mudança estrutural desta rodada:** onde a rodada 1
tinha **uma** linha `R-NN` cobrindo as duas pernas, esta entrega tem **duas peças separadas e
de natureza diferente** — uma linha de retratação para (A), que entra em `RETRACTIONS.md`, e
uma **nota de contestação** para (B), que **não** é retratação e **não** entra em
`RETRACTIONS.md`. Elas nunca mais podem ser lidas com o mesmo veredito.

Isso também resolve o achado 3 (*"§7 pede uma causa"*) sem esforço extra: separadas as
pernas, cada peça tem naturalmente uma causa só. A §5 explicita.

## 4. Entrega 1 — linha de retratação, só a perna (A), uma causa

**Não escrevi em superfície canônica nenhuma.** O que segue é **texto proposto**; quem
enacta é o `revisor-integrador`, pela barra de `AGENTS.md §2.5`, que eu não atravesso.

### 4.1 O número `R-NN` continua não sendo meu para escolher

`RETRACTIONS.md` (congelado no bundle) termina em `R-13` — conferido por leitura do arquivo
inteiro, que tem 2.593 B. `OP-203`, também congelada, mede que **três** retratações distintas
já reservaram `R-14` em prosa e nenhuma foi enactada: `P-017` (preprint *Primorial Hyperplane
Geometry*, texto da linha já redigido, aguardando o dono desde 02/ago), `OP-053` (`C-013`) e
`OP-105`/esta tarefa.

Escrevo com o marcador **`R-NN`**. Quem enactar substitui pelo próximo ID livre **no momento
da enação** e resolve a disputa. `RETRACTIONS.md` é append-only por regra escrita no próprio
arquivo, e ID errado ali não se corrige depois.

### 4.2 Linha para `legacy/brain/.research/RETRACTIONS.md`

Formato do arquivo, do cabeçalho dele: `R-NN | data | claim original | motivo | evidência`.

```
R-NN | 24/mai/2026 (registro 21/ago/2026) | "C-081: Conjectura polilogarítmica empírica: ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201)" — a AFIRMAÇÃO NUMÉRICA, e só ela; o rótulo "consistente com ω=O(log p)" da mesma célula NÃO é retratado por esta linha, vai a CONTESTADO (ver REGISTRY §2, célula C-081, nota de contestação) | CAUSA ÚNICA — MIGRAÇÃO DE ESCOPO: o 1,17 não é medida da amostra que a célula declara. Medição exata de ω(P_p) sobre os 95 primos p≡1(mod 4), 13≤p≤1201: média de ω/ln p = 1,5512 (razão adimensional), faixa [1,0589 em p=17; 1,9263 em p=853], deriva 1,4123 (n=47, p≤557) → 1,6872 (n=48, p≥569), e ω(P₁₂₀₁)=13 em contagem, contra os ~8,3 que 1,17 implicaria. COMO SE SABE QUE É MIGRAÇÃO E NÃO ERRO DE CÁLCULO (evidência da causa única, não segunda causa): o valor 1.170 é impresso pela tabela P7 de pattern_search.js — evidência de C-078 — sobre 5 primos (13,17,29,37,41), e a média dessas 5 razões como impressas vale 1,1742; a evidência que C-081 cita, complexity_analysis.js, roda 8 primos, mede tempo de swap e não imprime ω/ln p em lugar nenhum (0 ocorrências de "1.17" em 97 linhas de saída executada). LIMITE DESTA ATRIBUIÇÃO, declarado e não escondido: ela é INFERÊNCIA DATADA, não fato — o que foi executado é o estado dos dois scripts em 21/ago/2026, e o repositório não guarda o estado deles em 24/mai (OP-210), logo a hipótese rival "uma versão anterior de complexity_analysis.js imprimia a razão sobre amostra maior" não é excluível por artefato. A RETRATAÇÃO NÃO DEPENDE DELA: 1,5512 e ω(P₁₂₀₁)=13 são fatos sobre ω(P_p) e valem qualquer que seja o script que gerou o 1,17. Sobrevive intacta a conjectura ω(P_p)=O(polylog p). C-076 e C-078 NÃO são tocados: mediram o que mediram, em 8 e em 5 primos, e estão certos no escopo deles | research/evidencias/externas/MED-C081-omega-exato-ate-1493.md; regenerável em 2,6 s por research/evidencias/omega-paley-exato.c (116 primos até p=1493, Tomita MCQ com redução arco-transitiva, cross-check sem a redução 21/21 idênticos em p≤200, âncoras 5/5); OP-105; T-052/RES-T-052 rodada 2; parecer RC-T-052
```

### 4.3 Linha para `legacy/brain/REGISTRY.md` §3 (mesma tabela de `R-01..R-13`)

Colunas: `| ID | Claim Original | Data | Motivo | Evidência |`.

```
| R-NN | "C-081: ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201)" — **só a afirmação numérica**. O rótulo "consistente com ω=O(log p)" da mesma célula **não** é retratado aqui: vai a **contestado** (§2, célula C-081) | 24/mai (registro 21/ago) | **Causa única — migração de escopo:** o 1,17 não é medida dos 95 primos declarados. Exato sobre a amostra da célula: média **1,5512**, faixa [1,0589; 1,9263], deriva 1,4123 → 1,6872 (corte em p=569), **ω(P₁₂₀₁)=13** (não ~8,3). *Evidência da causa* (não segunda causa): 1.170 é a linha p=13 da tabela P7 de `pattern_search.js` (evidência de **C-078**, 5 primos p≤41; média das 5 como impressas = 1,1742), e `complexity_analysis.js`, a evidência citada, roda 8 primos, mede tempo de swap e nunca imprime essa razão. **A atribuição a `pattern_search.js` é inferência datada de 21/ago, não fato:** o repositório não guarda o estado de 24/mai dos dois `.js` (`OP-210`), e a retratação não depende dela. **Sobrevive ω = O(polylog p)**. C-076 e C-078 intactos | `MED-C081-omega-exato-ate-1493.md`, `omega-paley-exato.c` (2,6 s, 116 primos); OP-105; T-052 (r2); RC-T-052 |
```

E a linha de rodapé da §3, hoje `> **Retratações registradas**: 13 (R-01..R-13)`, passa a
`14 (R-01..R-NN)` — **se e somente se** o ID enactado for de fato o 14º, o que depende de
como `OP-203` for resolvida.

### 4.4 Entrega 1b — a peça nova: nota de contestação da perna (B)

**Isto não é retratação e não vai para `RETRACTIONS.md`.** Texto proposto para a célula de
`C-081` em `legacy/brain/REGISTRY.md` §2, ao lado da substituição da §6:

```
⚠️ CONTESTADO (não retratado) — o rótulo "consistente com ω=O(log p)": o argumento que o tornaria falso é a cadeia de MED-C081 §6 — passo 1, ω(P_p) ≥ n(p) porque {0,…,n(p)-1} é clique (verificado numericamente: 0 violações em 116 primos, MED-C081 §2); passo 2, Graham–Ringrose (1990), n(p)=Ω(log p·log log log p) para infinitos p; logo ω/log p ilimitado. O passo 2 é o único que produz a falsidade e NINGUÉM NESTA CADEIA O LEU NA FONTE: MED-C081 §6 o sustenta com a frase "Citação conferida contra a literatura em 2026-08-16", sem teorema, sem página e sem marcador de profundidade (OP-209, aberta). Por revisor-critico.md §7, argumento apoiado em fonte não lida é retratação PENDENTE, que suspende e não derruba. Efeito: o rótulo fica registrado como disputa aberta e NÃO sustenta resultado novo nem entra em preprint (taxonomia estados.md: contestado "impede uso silencioso como premissa"). O que a medição desta cadeia sustenta por conta própria é mais fraco e é um fato: ω/ln p não é constante na faixa medida — sobre os 95 primos, 13 <= p <= 1201, cresce de 1,4123 (n=47, p <= 557) para 1,6872 (n=48, p >= 569) entre as metades, e sobre os 116 medidos chega a 2,0945 em p=1289 —, o que basta para derrubar o 1,17 e NÃO basta para derrubar O(log p), porque 116 primos não decidem ilimitação. Para o rótulo subir a retratado falta uma linha: o enunciado de Graham–Ringrose (1990) registrado com marcador de profundidade [LIDO — §N, Teorema N.N] por quem tenha acesso ao artigo. Enquanto isso não existir, esta contestação é o estado correto.
```

**Por que esta peça é o coração da rodada:** o achado 1 media exatamente que *"a honestidade
da §10 fica na `outbox/`; a afirmação sem ressalva é que vai para o registro permanente"*.
A ressalva agora **é** o texto permanente, não uma nota de rodapé da entrega. E fecha o
círculo que o parecer apontou: retratar um erro chamado *"falso por citação"* usando uma
citação não lida reproduziria o modo de falha dentro da retratação. Com a separação, a linha
de retratação não cita Graham–Ringrose para nada.

## 5. Uma causa por peça (achado 3), auditado

`revisor-critico.md` §7: *"uma retratação declara **uma** causa: duas causas materialmente
distintas para o mesmo fato é defeito documental que se resolve antes de a retratação
valer."* O texto da rodada 1 abria com **"Dois defeitos independentes."** e carregava de
fato três causas materiais. Auditoria do texto novo, causa a causa:

| peça | causa declarada | o que ficou subordinado, e como | causas materiais |
|---|---|---|:--:|
| linha `R-NN` (§4.2/§4.3) | **migração de escopo** | a citação errada de evidência (`complexity_analysis.js` não imprime a razão) entra rotulada *"COMO SE SABE QUE É MIGRAÇÃO"* — é a evidência da causa, resposta à pergunta *"como se sabe"*, e o texto diz isso com todas as letras | **1** |
| nota de contestação (§4.4) | **fonte não lida no passo 2** | nada; é peça própria e não é retratação | **1** |

A terceira causa material da rodada 1 — a falsidade do rótulo `O(log p)` — deixou de ser
causa de retratação: virou o **objeto** da peça de contestação, com veredito próprio.

## 6. Entrega 2 — substituição da tabela empírica pela exata

A célula de `C-081` em `legacy/brain/REGISTRY.md` §2 (fronteira F-09) hoje carrega o
enunciado original **mais** a nota de alerta de `§2.4`. Texto proposto para depois da enação
de `R-NN`:

| campo | conteúdo proposto |
|---|---|
| ID | `C-081` |
| Claim | ~~Conjectura polilogarítmica empírica: ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201)~~ → **Medição exata de `ω(P_p)`, `p ≡ 1 (mod 4)`, `p ≤ 1493` (116 primos): `ω/ln p` não é constante na faixa medida — sobre os 95 primos, `13 ≤ p ≤ 1201`, cresce de 1,4123 (`p ≤ 557`, n=47) para 1,6872 (`p ≥ 569`, n=48), e sobre os 116 passa de 2 em `p=1289` e `p=1481`** |
| Status | ❌ `R-NN` **quanto ao número**; ⚠️ **contestado** quanto ao rótulo `O(log p)` (nota de §4.4) — os dois vereditos são distintos e nenhum implica o outro |
| Evidência | `research/evidencias/omega-paley-exato.c` (Tomita MCQ com redução arco-transitiva; 2,6 s; cross-check sem a redução: 21/21 idênticos em `p ≤ 200`; âncoras 5/5), `MED-C081-omega-exato-ate-1493.md` |
| Data | 24/mai → 21/ago |

A tabela empírica de 5 primos que `C-078` produziu **permanece onde está**, como evidência de
`C-078`, correta no escopo dele. A que a substitui em `C-081` é a exata:

**Amostra declarada por `C-081` (95 primos, `13 ≤ p ≤ 1201`)**

| quantidade | valor exato | fonte |
|---|:--:|---|
| média de `ω/ln p` (razão adimensional) | **1,5512** | `omega-paley-exato.c` → `exato.csv`, filtro `13 ≤ p ≤ 1201` |
| mediana | 1,5729 | idem |
| faixa | [1,0589 (`p=17`) ; 1,9263 (`p=853`)] | idem |
| 1ª metade (`p ≤ 557`, n=47) | 1,4123 | idem |
| 2ª metade (`p ≥ 569`, n=48) | 1,6872 | idem |
| mínimos quadrados pela origem | 1,6007 | idem |
| razão das médias | 1,5794 | idem |
| ajuste com intercepto | `ω ≈ 2,3517·ln p − 4,6378` | idem |
| `ω(P₁₂₀₁)` (contagem, não razão) | **13** | idem |

**Faixa fresca `p > 1201`, que o registro nunca tocou — as 20 linhas, não uma seleção**

Correção do achado 4: a rodada 1 publicava **3** linhas sob um cabeçalho que nomeava a faixa
inteira, com critério de escolha não declarado. O `exato.csv` tem 20 primos com `p > 1201`
(filtro `$1>1201` sobre a coluna `p`), e publicá-los todos custa uma tabela e elimina o
defeito:

| p | `ω(P_p)` | `ω/ln p` | | p | `ω(P_p)` | `ω/ln p` |
|---:|:--:|:--:|---|---:|:--:|:--:|
| 1213 | 13 | 1,8308 | | 1321 | 13 | 1,8090 |
| 1217 | 13 | 1,8299 | | 1361 | 12 | 1,6630 |
| 1229 | 12 | 1,6868 | | 1373 | 14 | 1,9378 |
| 1237 | 13 | 1,8257 | | 1381 | 12 | 1,6596 |
| 1249 | 13 | 1,8233 | | 1409 | 13 | 1,7929 |
| 1277 | 11 | 1,5380 | | 1429 | 13 | 1,7895 |
| **1289** | **15** | **2,0945** | | 1433 | 13 | 1,7888 |
| 1297 | 13 | 1,8137 | | 1453 | 12 | 1,6480 |
| 1301 | 13 | 1,8129 | | **1481** | **15** | **2,0547** |
| | | | | 1489 | 13 | 1,7794 |
| | | | | 1493 | 12 | 1,6419 |

`2,0945` em `p=1289` é o **máximo global** do meu `exato.csv` (116 primos, não só os 20), e
a razão passa de 2 **exatamente duas vezes** em toda a medição — as duas em negrito. Os dois
fatos foram medidos, não lidos.

**Nota para quem enactar:** `MED-C081` §5 escreve `1,9380` para `p=1373` e a §9 do mesmo
documento escreve `1,9378`. A minha execução dá `1.937782` no `exato.csv` bruto, ou seja
**`1,9378`** — a §9 está certa. É `OP-205`, já na fila; a tabela acima já usa o valor certo.

## 7. Entrega 3 — o claim vivo que sobrevive

**Proposta de registro, não promoção.** Enunciado sugerido para o que resta de pé:

> `ω(P_p) = O(polylog p)` — **conjectura em aberto da literatura**, não achado deste projeto.
> Não é derrubada pela retratação de `R-NN`, que atinge um número e não um expoente. O estado
> da arte **provado** é `√(p/2)·(1+o(1))` (Hanson–Petridis 2021), conforme
> `research/labs/ramsey-paley-clique/lab.md` linha 28, que já declara que **este lab não fecha
> por resolvê-la**.

**Mudança em relação à rodada 1, e ela importa.** O texto anterior dizia que `O(polylog p)`
sobrevive *"porque o que `R-NN` derruba é `O(log p)`, um caso estritamente mais forte"* — o
que fazia a sobrevivência do claim vivo **depender da perna (B)**, a não verificada. Com a
separação, a formulação acima não depende dela: `O(polylog p)` sobrevive por não ser objeto
de nenhuma das duas peças. Se a contestação de (B) um dia subir a retratado por `OP-209`,
nada aqui muda.

O que a medição desta tarefa acrescenta é uma observação numérica com escopo declarado:
`ω/ln p` cresce dentro da faixa medida e chega a `2,0945` em `p=1289`, sobre 116 primos até
`p=1493`. **Isso é compatível com `O(polylog p)` e não decide `O(log p)`** — 116 primos não
provam ilimitação, e é precisamente por isso que (B) está contestado e não retratado.

**Não classifico rigor e não promovo.** Se isso vira célula do `REGISTRY`, com qual ID e com
qual status, é de quem integra — `AGENTS.md §2.5`, que eu não atravesso e cujo texto não está
no bundle (exclusão declarada em `prova-contexto.md`; não o reconstruo de memória).

## 8. Anomalia, reportada antes de interpretar (papel §7)

### 8.1 A superfície canônica **já** afirma a perna (B) sem ressalva, hoje

O que era esperado: que o defeito do achado 1 — afirmar (B) em tom estabelecido em superfície
permanente — fosse um risco **futuro**, contido ao impedir que a linha `R-NN` o cometesse.

O que foi observado: **já aconteceu**. A nota de alerta de `§2.4` que hoje vive na célula de
`C-081` em `legacy/brain/REGISTRY.md` (lida no bundle, linha 130) afirma, sem nenhuma
ressalva:

> *"O rótulo consistente com ω=O(log p) é **falso por citação**: ω(P_p) ≥ n(p) (…) e
> Graham–Ringrose (1990) dá n(p)=Ω(log p·log log log p) para infinitos p ⟹ ω/log p
> ilimitado."*

Por que é estranho: essa nota foi posta como **sinalização** da `§2.4` — a tarefa e
`MED-C081` §7 dizem os dois, com todas as letras, que ela *"NÃO é a retratação"*. Mas ela
publica a conclusão da perna (B) em tom de fato estabelecido, no `REGISTRY`, que é superfície
canônica. O achado 1 impede que a linha append-only cometa o defeito e **não alcança a nota
que já o cometeu**.

O teste que distingue defeito de leitura minha: abrir a célula e procurar ressalva sobre o
passo 2. Fiz, dentro do bundle — `grep -n 'C-081'` em `legacy/brain/REGISTRY.md`, linha 130
lida inteira. Não há ressalva, não há `[LIDO`, não há menção a que a citação não foi conferida
na fonte.

**Efeito sobre esta entrega, e é por isso que não é escopo novo:** o item (2) do escopo é a
substituição do conteúdo dessa mesma célula, então a §6 já propõe o texto que a corrige — o
campo `Status` passa a distinguir os dois vereditos, e a nota de §4.4 substitui a afirmação
sem ressalva pela contestação. **Não toquei a célula**; proponho, como tudo aqui.

Registro como anomalia em vez de tratar como rotina porque ela mostra que o defeito do achado
1 tem **uma ocorrência já publicada** que ninguém mediu — nem a rodada 1, nem o parecer. Vira
proposta de oportunidade em `propostas.md`.

### 8.2 Não repito as anomalias da rodada 1

As três que `RES-T-052/r1` §6 levantou contra `MED-C081` (o `26/26` que são `21/21`, o
`1,9380` × `1,9378`, e a §8 que não regenera `n(p)`) foram confirmadas pelo parecer e já estão
na fila como `OP-204`, `OP-205` e `OP-206`. Reencontrei as duas primeiras nesta execução
(21 comparados no cross-check; `1.937782` no `exato.csv`) e **não** abro nada novo: seria
duplicata. A terceira não reverifiquei — não reimplementei a checagem de `n(p)` nesta rodada,
porque o texto de §4.4 não afirma o passo 1 como medição minha, e sim como o que `MED-C081`
§2 registra.

## 9. Os quatro achados de `RC-T-052`, item por item

| achado | severidade | onde foi tratado | o que mudou em relação à rodada 1 |
|---|---|---|---|
| **1** — perna `O(log p)` escrita como confirmada | `bloqueante` | §3, §4.2, §4.4 | a linha `R-NN` **não menciona Graham–Ringrose nem `O(log p)` como retratados**; (B) virou peça própria de contestação, com a ressalva **dentro** do texto permanente |
| **2** — provenance não excluível | `maior` | §4.2, §4.3 | a atribuição a `pattern_search.js` passou de fato a **inferência datada de 21/ago**, com o rival nomeado, a limitação de `OP-210` citada, e a declaração de que a retratação não depende dela |
| **3** — duas causas onde §7 pede uma | `maior` | §5 | *"Dois defeitos independentes"* saiu; uma causa por peça, com a evidência rotulada como evidência e auditada em tabela |
| **4** — 3 de 20 linhas sob cabeçalho da faixa | `menor` | §6 | as **20** linhas publicadas, sem seleção e sem critério oculto |

## 10. O que esta entrega NÃO mediu, e o limite do que afirma

- **Não retratei nada.** Nenhuma superfície canônica foi tocada. `RETRACTIONS.md` e
  `REGISTRY.md` estão no bundle como leitura; a `outbox/` é a única coisa que escrevi. O que
  existe aqui é **texto proposto**;
- **não escolhi o ID.** `R-14` segue em disputa entre três reivindicantes (`OP-203`), e a
  escolha é de quem enacta;
- **não li Graham–Ringrose (1990)**, e a rodada inteira foi desenhada para não precisar. Não
  há rede neste papel e o artigo não está no bundle. Onde a cadeia dele aparece — §4.4 —
  aparece **declarada como não lida**, que é o conteúdo da peça, não uma falha dela. Esta
  entrega não afirma que `O(log p)` é falso, e também não afirma que é verdadeiro;
- **não verifiquei o passo 1 nesta rodada.** A cota `ω(P_p) ≥ n(p)` foi reimplementada e
  confirmada por `agente-3` (rodada 1, §6.3: 0 violações em 116 primos) e reproduzida pelo
  crítico. Eu **não** a reimplementei — o produtor não computa `n(p)` (`OP-206`) e o texto de
  §4.4 a cita como o que `MED-C081` §2 registra, não como medição minha;
- **a atribuição do `1,17` a `pattern_search.js` não é excluível**, e o texto de retratação
  agora diz isso. O que eu medi é que o `pattern_search.js` **de hoje** imprime `1.170` na
  linha `p=13` e que o `complexity_analysis.js` **de hoje** não imprime a razão. O histórico
  de git que sustenta *"não existe versão de 24/mai"* eu **não** rodei: é leitura de
  `RC-T-052` achado 2 e de `OP-210`, ambos congelados no bundle, e o papel me proíbe de sair
  do bundle para conferir. Reporto **como leitura**, não como medição minha;
- **não medi nada acima de `p = 1493`.** O `MAXN` do produtor é 1600 (linha 22 do `.c`).
  Nenhuma afirmação assintótica sai desta execução;
- **não medi `ω` por um segundo algoritmo independente.** O cross-check `21/21` compara duas
  buscas do **mesmo** B&B (com e sem a redução arco-transitiva); um bug compartilhado passaria
  pelas duas. O que sustenta o valor contra isso são as 5 âncoras da §2.1 e a cota `n(p)` da
  rodada 1;
- **não elevei nem declarei rigor.** As instruções desta rodada proíbem classificar rigor. A
  rodada 1 declarou `R1` por igualdade com `MED-C081` e registrou em `OP-208` que a escala
  `R0–R4` não tem definição alcançável de dentro do bundle. Nada mudou nisso;
- **não decidi o estado do `LAB-RAMSEY-PALEY-CLIQUE`.** Se `ω/ln p = 2,0945` em `p=1289` conta
  como exceder a faixa assumida pelo critério de encerramento é juízo do `diretor` —
  `OP-106`;
- **não toquei `C-076` nem `C-078`.** `OP-178` segue aberta por conta própria.

## 11. Declaração sobre o achado 1 (exigida pelas instruções)

As instruções mandam o executor declarar se considera o achado 1 sanado e por quê. **A
resolução do parecer não é minha** — `RC-T-052` segue `aberta` e `bloqueante`, e quem o
resolve é quem encerra.

**Considero o achado 1 sanado, e o critério é o que o próprio parecer escreveu:** *"basta o
achado 1: separar o destino das duas pernas da retratação, de modo que a superfície
append-only não afirme como estabelecido o que a §10 da própria entrega declara como não
verificado."* Confrontando com o que está na `outbox/`:

| exigência do parecer | onde está | verificável por |
|---|---|---|
| os destinos das duas pernas separados | §3 (classificação uma a uma), §4.2 (retratação) × §4.4 (contestação) | são duas peças, com dois vereditos e dois destinos de arquivo diferentes |
| a superfície append-only não afirma (B) | §4.2 | a linha `R-NN` **não contém** as palavras Graham–Ringrose, `O(log p)` ou "falso por citação" como coisa retratada; só declara que o rótulo **não** é retratado por ela |
| a ressalva viaja com o texto permanente | §4.4 | *"NINGUÉM NESTA CADEIA O LEU NA FONTE"* está **dentro** do texto proposto para o `REGISTRY`, não na `outbox/` |
| saída 1 e não a 2 | §4.4 | (B) vai a **contestado**, e o que falta para subir está nomeado (`OP-209`) sem ser exigido |

**O que eu não afirmo:** que os achados 2, 3 e 4 estejam sanados. Tratei os três (§9), mas
`maior` e `menor` são juízo do crítico, e o parecer disse que sozinhos não impedem
integração. Quem julga se o tratamento serve é o próximo ator, não eu.

## 12. Classificação da saída (papel §8)

- **Estado de execução:** `passou` — a execução satisfez o critério pré-registrado e nenhum
  dos três critérios de morte disparou (§2.3), pela segunda vez e em medição independente da
  primeira. `passou` significa **apenas** isso: não é hipótese provada, não é claim
  confirmado, não é retratação enactada;
- **rigor:** não declarado nesta rodada, por instrução explícita (§10);
- **o que mudou:** nada em superfície canônica. Existe agora texto de retratação em que **as
  duas pernas têm destinos separados** — uma retratação com uma causa, e uma contestação que
  carrega a própria ressalva —, com o ID declarado em disputa em vez de escolhido por corrida.

## 13. Rastro da rodada 3 — antes e depois das duas ocorrências (critério de aceitação de `tarefa.md`)

Esta seção foi escrita por `agente-1` na rodada 4, em 2026-08-25, para sanar o defeito formal
registrado no evento `000029` desta tarefa. Ela **não altera nenhuma das duas peças**: apenas
exibe, verbatim, o texto de antes e o de depois, que até aqui só existiam no campo `motivo` do
evento `000026` e no diff de `git`.

**Procedência do texto citado abaixo, e um erro de instrumento que corrigi antes de citar.** O
*antes* saiu de `git show 75c85efb:research/tarefas/T-052/outbox/resultado.md` e o
*depois* do arquivo em disco, sem redigitação manual. `75c85efb` é o pai de `3965756`, o commit
que aplicou as duas edições (2 inserções, 2 deleções, e são exatamente estas duas linhas).
**Escrevi a referência como `3965756^` na primeira tentativa e ela devolveu o próprio
`3965756`**: `child_process.execSync` do Node neste host roda por `cmd.exe`, onde `^` é o
caractere de escape e some da linha de comando. O sintoma foi um bloco *antes* idêntico ao
*depois* — isto é, um rastro que provaria que nada mudou. Refiz com o SHA do pai por extenso e
o script passou a abortar se o *antes* e o *depois* coincidirem, se o *antes* contiver o rótulo
de amostra ou se o *depois* não contiver. Registrado aqui porque um antes/depois errado é pior
que antes/depois nenhum: o primeiro afirma, o segundo apenas falta.

### 13.1 Ocorrência 1 — linha 206, nota de contestação da §4.4

Antes:

```
⚠️ CONTESTADO (não retratado) — o rótulo "consistente com ω=O(log p)": o argumento que o tornaria falso é a cadeia de MED-C081 §6 — passo 1, ω(P_p) ≥ n(p) porque {0,…,n(p)-1} é clique (verificado numericamente: 0 violações em 116 primos, MED-C081 §2); passo 2, Graham–Ringrose (1990), n(p)=Ω(log p·log log log p) para infinitos p; logo ω/log p ilimitado. O passo 2 é o único que produz a falsidade e NINGUÉM NESTA CADEIA O LEU NA FONTE: MED-C081 §6 o sustenta com a frase "Citação conferida contra a literatura em 2026-08-16", sem teorema, sem página e sem marcador de profundidade (OP-209, aberta). Por revisor-critico.md §7, argumento apoiado em fonte não lida é retratação PENDENTE, que suspende e não derruba. Efeito: o rótulo fica registrado como disputa aberta e NÃO sustenta resultado novo nem entra em preprint (taxonomia estados.md: contestado "impede uso silencioso como premissa"). O que a medição desta cadeia sustenta por conta própria é mais fraco e é um fato: ω/ln p não é constante na faixa medida — cresce de 1,4123 para 1,6872 entre as metades e chega a 2,0945 em p=1289 —, o que basta para derrubar o 1,17 e NÃO basta para derrubar O(log p), porque 116 primos não decidem ilimitação. Para o rótulo subir a retratado falta uma linha: o enunciado de Graham–Ringrose (1990) registrado com marcador de profundidade [LIDO — §N, Teorema N.N] por quem tenha acesso ao artigo. Enquanto isso não existir, esta contestação é o estado correto.
```

Depois:

```
⚠️ CONTESTADO (não retratado) — o rótulo "consistente com ω=O(log p)": o argumento que o tornaria falso é a cadeia de MED-C081 §6 — passo 1, ω(P_p) ≥ n(p) porque {0,…,n(p)-1} é clique (verificado numericamente: 0 violações em 116 primos, MED-C081 §2); passo 2, Graham–Ringrose (1990), n(p)=Ω(log p·log log log p) para infinitos p; logo ω/log p ilimitado. O passo 2 é o único que produz a falsidade e NINGUÉM NESTA CADEIA O LEU NA FONTE: MED-C081 §6 o sustenta com a frase "Citação conferida contra a literatura em 2026-08-16", sem teorema, sem página e sem marcador de profundidade (OP-209, aberta). Por revisor-critico.md §7, argumento apoiado em fonte não lida é retratação PENDENTE, que suspende e não derruba. Efeito: o rótulo fica registrado como disputa aberta e NÃO sustenta resultado novo nem entra em preprint (taxonomia estados.md: contestado "impede uso silencioso como premissa"). O que a medição desta cadeia sustenta por conta própria é mais fraco e é um fato: ω/ln p não é constante na faixa medida — sobre os 95 primos, 13 <= p <= 1201, cresce de 1,4123 (n=47, p <= 557) para 1,6872 (n=48, p >= 569) entre as metades, e sobre os 116 medidos chega a 2,0945 em p=1289 —, o que basta para derrubar o 1,17 e NÃO basta para derrubar O(log p), porque 116 primos não decidem ilimitação. Para o rótulo subir a retratado falta uma linha: o enunciado de Graham–Ringrose (1990) registrado com marcador de profundidade [LIDO — §N, Teorema N.N] por quem tenha acesso ao artigo. Enquanto isso não existir, esta contestação é o estado correto.
```

A diferença é de rótulo de amostra e de nada mais. O trecho
`cresce de 1,4123 para 1,6872 entre as metades e chega a 2,0945 em p=1289` passou a
`sobre os 95 primos, 13 <= p <= 1201, cresce de 1,4123 (n=47, p <= 557) para 1,6872 (n=48,
p >= 569) entre as metades, e sobre os 116 medidos chega a 2,0945 em p=1289`. Os três valores —
`1,4123`, `1,6872`, `2,0945` — e o `p=1289` são os mesmos, caractere a caractere; o que a edição
acrescentou foi o escopo de cada um.

### 13.2 Ocorrência 2 — linha 240, campo `Claim` da §6

Antes:

```
| Claim | ~~Conjectura polilogarítmica empírica: ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201)~~ → **Medição exata de `ω(P_p)`, `p ≡ 1 (mod 4)`, `p ≤ 1493` (116 primos): `ω/ln p` não é constante na faixa medida — cresce de 1,4123 (`p ≤ 557`) para 1,6872 (`p ≥ 569`) e passa de 2 em `p=1289` e `p=1481`** |
```

Depois:

```
| Claim | ~~Conjectura polilogarítmica empírica: ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201)~~ → **Medição exata de `ω(P_p)`, `p ≡ 1 (mod 4)`, `p ≤ 1493` (116 primos): `ω/ln p` não é constante na faixa medida — sobre os 95 primos, `13 ≤ p ≤ 1201`, cresce de 1,4123 (`p ≤ 557`, n=47) para 1,6872 (`p ≥ 569`, n=48), e sobre os 116 passa de 2 em `p=1289` e `p=1481`** |
```

De novo só o rótulo: `cresce de 1,4123 (p ≤ 557) para 1,6872 (p ≥ 569)` passou a
`sobre os 95 primos, 13 ≤ p ≤ 1201, cresce de 1,4123 (p ≤ 557, n=47) para 1,6872 (p ≥ 569,
n=48)`, e `passa de 2 em p=1289 e p=1481` ganhou o sujeito `e sobre os 116`. Nenhum número
mudou. O texto riscado do claim antigo, o `116 primos`, o `p ≤ 1493` e a faixa `p ≡ 1 (mod 4)`
seguem idênticos.

### 13.3 Nenhuma medição foi refeita

**Declaro que nenhuma medição foi refeita nas rodadas 3 e 4.** Nada foi compilado, nada foi
executado e nada foi recalculado, conforme as Instruções de `tarefa.md` (*“Não compile, não
execute e não recalcule”*). Os valores `1,4123`, `1,6872` e `2,0945` continuam sendo os da
medição da rodada 2, cuja fonte está na §2 desta entrega; as duas edições acrescentaram escopo
amostral a números que já estavam ali. Os rótulos `n=47` e `n=48` também não são medição nova:
são leitura da tabela dos 9 números da §2.2 desta mesma entrega, e `47 + 48 = 95` fecha com a
amostra nomeada.

### 13.4 O critério de morte da tarefa, conferido

O `criterio_de_morte` de `T-052` manda reler a `outbox/` antes de editar e, se o campo `Claim`
da §6 e a nota da §4.4 **já** nomearem os 95 primos, `13 ≤ p ≤ 1201`, ao lado de `1,4123` e
`1,6872`, registrar que o conserto já estava aplicado e não alterar o texto. **Reli, e o
conserto já estava aplicado** — a rodada 3 o aplicou em `3965756`, e os blocos *depois* acima
são a leitura do disco de hoje. Por isso as linhas 206 e 240 estão **intocadas** nesta rodada 4:
o que mudou foi o frontmatter de proveniência (linhas 7, 10 e 12, mais o título da linha 15) e
esta §13.

### 13.5 O que esta seção não faz

Não julga mérito, não resolve nem rebaixa `RC-T-052-r3` (aberta, severidade menor), não toca
superfície canônica, não escreve em `legacy/` e não promove claim. O achado menor 1 daquele
parecer — *a rodada 3 não deixa rastro na entrega* — descreve o mesmo buraco que esta seção
preenche, mas quem declara o parecer sanado não sou eu. O achado menor 2 do mesmo parecer, a
terceira peça canônica da §4.3, **segue de pé e não foi tocado**: está fora do escopo que a
`tarefa.md` autoriza, que nomeia duas peças e não três.
