---
id: RES-T-085
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-085
papel: agente-cientifico
ator: agente-2 (medicao original, secoes 1-3 e 5-7); agente-1 (conserto textual das secoes 0, 4 e 8 e secao 9, rodada 2)
estado_execucao: passou
motivo_estado: nenhuma das tres clausulas do criterio de morte disparou e a medicao das secoes 1-3 sobrevive inteira; a segunda metade do objetivo -- decidir a natureza da lista -- fica NAO DECIDIDA apos o achado 1 de RC-T-085, ver secao 4.3
nivel_rigor: R2
criado_em: 2026-08-20
atualizado_em: 2026-08-31
---

# T-085 — resultado

## 0. Saída, em uma linha

**Estado de execução: `passou` quanto ao critério de morte pré-registrado — nenhuma das três
cláusulas disparou. Quanto à segunda metade do objetivo, a natureza da lista de
`## Arquivos Técnicos` (`:64-68`) fica NÃO DECIDIDA: a régua escala × quantidade separa dois
itens dos outros dois, mas nesta amostra ela não separa *proveniência* de *repetição da linha
de tabela*, porque as duas partições coincidem em 4 de 4.**

Dos quatro arquivos, dois têm número atribuível dentro do documento — `:65` (`m2_ec_fast.cpp`)
e `:66` (`m2_ec_psiE.cpp`) — e são exatamente os dois com linha na tabela de `:47-48`; os dois
sem número — `:67` (`m2_ec_detrended.cpp`) e `:68` (`hecke_ap.js`) — são exatamente os dois sem
linha ali. A medição que produz essa partição está nas seções 1 a 3 e sobrevive inteira. O que
foi retirado é a decisão que a seção 4 tirava dela; o porquê está na seção 4.2, e o registro do
conserto na seção 9.

O instrumento é `outbox/codigo/medicao.js`, a saída integral é
`outbox/tabelas/saida_medicao.txt`, e todo número abaixo é contagem de ocorrência ou `sha256`
— nenhum é grandeza estatística candidata (§7 da saída).

## 1. Hipótese pré-registrada

- **Hipótese:** se a lista de `:64-68` for proveniência, então cada um dos quatro nomes terá,
  no documento, ao menos um número atribuível pelo cruzamento escala × quantidade, porque uma
  lista de proveniência aponta para quem *produziu* os números que o documento exibe; se for
  bibliografia, a atribuição estará ausente e a lista se sustentará só por parentesco temático.
- **Predição:** ao rodar o cruzamento nome × número linha a linha sobre a cópia autoritativa,
  espera-se um resultado *não* uniforme entre os quatro — foi o que `T-084` §7.3 deixou aberto.
- **Critério de sucesso:** apoiada se a medição classificar os quatro itens sem empate, com a
  regra de atribuição declarada antes de olhar o resultado.
- **Critério de morte:** o pré-registrado em `bundle/tarefa.md`, três cláusulas, aplicadas na
  seção 3 abaixo.
- **Rigor pretendido:** R2.

## 2. Aceite (papel §1) e verificação de âncoras (papel §3)

Aceitei. O digest confere: `sha256` da cópia autoritativa recomputado nesta execução dá
`26ed0e49ac92aa1729288bbd3170e08abdc93c188f5ec87a511ca18715a4d2ae`, 3.038 B, igual ao que
`bundle/prova-contexto.md` registra para a entidade `PSQ-RESULTADOS-M2-EC-2026-05-16`. A cópia
de `labs/` dá `18b482a770cd46e2437b86bd7e0e29bc404da3ba1dac13847fd92bc4c7a54797`, 3.007 B —
esse valor foi recomputado por mim, e **não** herdado do briefing, porque a cópia de `labs/`
não tem entidade em `propriedade.md`.

Este programa não computa aritmética: ele lê texto. Por isso a verificação de §3 do papel não
podia ser π(10⁶) = 78498 — o análogo exato é conferir que os bytes lidos são os bytes
declarados e que as linhas que o objetivo nomeia por número são de fato aquelas. As seis
âncoras de linha conferem (`:64` é o cabeçalho, `:65-68` são os quatro itens na ordem
esperada, `labs:63` é o cabeçalho deslocado em 1). O script aborta com exit 1 se qualquer uma
falhar, antes de imprimir qualquer resultado.

**Não remedi** o crivo de `T-056` nem o cruzamento linha × programa de `T-084`, como o
briefing instrui.

## 3. As três cláusulas do critério de morte

### 3.1 Cláusula 3 — os dois gatilhos seguem citados em `:64-68`? Sim; não dispara

`hecke_ap.js` está em `:68` e `m2_ec_detrended.cpp` em `:67`, medido por `includes` sobre o
bloco `LA[63..67]`. **Não dispara.**

### 3.2 Cláusula 2 — o documento declara que a lista é bibliográfica? Não; não dispara

Testada em duas etapas, e a segunda existe porque a primeira dá falso positivo.

A varredura **ampla** (nove padrões do campo semântico bibliográfico, sobre o documento
inteiro) devolve **1** candidato: `:65`, pelo padrão `/refer[eê]ncia/i`, casando com
"resultado de referência". O teste **estrito** o descarta, por duas condições medidas
independentemente: a ocorrência está dentro da locução de produção `resultado de referência`
(que predica o *resultado de um programa*, não a natureza da lista), e a linha não predica a
lista nem a seção.

Sobrevivem ao estrito: **0**. **Não dispara.**

Registro o candidato descartado com o motivo em vez de calá-lo, porque um leitor que rodasse
só a varredura ampla veria a cláusula disparar. A varredura de produção, pelo contraste,
devolve **4** ocorrências (`:64` "Arquivos Técnicos", `:65` "resultado de referência", `:66`
"experimento com", `:67` "versão com"), todas dentro do próprio bloco da lista.

Refiz esta verificação por conta própria, como o briefing manda; não a herdei da montagem.

### 3.3 Cláusula 1 — os quatro têm número atribuível no documento? Não; não dispara

A regra de atribuição, declarada antes de rodar: um número é atribuível a um arquivo se
aparece **na mesma linha** que nomeia aquele arquivo, e a linha traz **escala** (contagem de
primos, teto de `p`, tempo de run) e **quantidade** (θ, R², L(E,1)). A regra é restritiva de
propósito. Como ela subconta atribuição, torna a ausência mais fácil de encontrar e aponta na
mesma direção da negativa; portanto **não** é conservadora para este veredito. O controle
relaxado registrado em `RC-T-085` achado 3 preserva o caso decisivo: `hecke_ap.js` aparece três
vezes no corpus congelado e nenhuma ocorrência traz escala e quantidade.

Leitura 1, a literal do critério ("no documento"), sobre a cópia autoritativa:

| item | arquivo | menções no doc | escala | quantidade | par? |
|---|---|---:|---:|---:|:--:|
| `:65` | `m2_ec_fast.cpp` | 4 | 2 | 6 | **SIM** |
| `:66` | `m2_ec_psiE.cpp` | 2 | 1 | 2 | **SIM** |
| `:67` | `m2_ec_detrended.cpp` | 1 | 0 | 0 | **NÃO** |
| `:68` | `hecke_ap.js` | 1 | 0 | 0 | **NÃO** |

Leitura 2, o corpus legado congelado (Conflito 3 do briefing), seis documentos varridos:

| arquivo | menções no corpus | escala | quantidade | par? |
|---|---:|---:|---:|:--:|
| `m2_ec_fast.cpp` | 2 | 4 | 0 | NÃO |
| `m2_ec_psiE.cpp` | 0 | 0 | 0 | NÃO |
| `m2_ec_detrended.cpp` | 2 | 3 | 1 | **SIM** |
| `hecke_ap.js` | 2 | 0 | 0 | NÃO |

União das duas — o teste mais generoso que a lista pode receber:

| arquivo | doc | corpus | união |
|---|:--:|:--:|:--:|
| `m2_ec_fast.cpp` | SIM | NÃO | **SIM** |
| `m2_ec_psiE.cpp` | SIM | NÃO | **SIM** |
| `m2_ec_detrended.cpp` | NÃO | SIM | **SIM** |
| `hecke_ap.js` | NÃO | NÃO | **NÃO** |

**Não dispara**, e não dispara pelas duas leituras isoladas nem pela união. Como o briefing
manda, entrego as duas nomeadas em vez de escolher uma e calar a outra — e aqui elas
**concordam** no veredito da cláusula, divergindo apenas em qual item falha: pela leitura 1
falham dois (`:67` e `:68`), pela leitura 2 falham três, e pela união falha exatamente um,
`hecke_ap.js`.

## 4. O que a régua discrimina, e o que fica NÃO DECIDIDO

### 4.1 O que a medição separa

A régua escala × quantidade, declarada em §3.3 antes de rodar, devolve esta partição sobre a
leitura literal do critério ("no documento"). As duas primeiras colunas estão em
`outbox/tabelas/saida_medicao.txt` §3; a terceira também, nos blocos `:65` e `:66`, que exibem
as linhas `:47` e `:48` verbatim:

| item | arquivo | par escala × quantidade no documento? | tem linha em `:47-48`? |
|---|---|:--:|:--:|
| `:65` | `m2_ec_fast.cpp` | **SIM** | SIM (`:47`) |
| `:66` | `m2_ec_psiE.cpp` | **SIM** | SIM (`:48`) |
| `:67` | `m2_ec_detrended.cpp` | **NÃO** | NÃO |
| `:68` | `hecke_ap.js` | **NÃO** | NÃO |

**Dois dos quatro arquivos têm número atribuível no documento, e são exatamente os dois com
linha na tabela de `:47-48`.** As duas colunas coincidem em 4 de 4.

### 4.2 Por que essa partição não decide a natureza da lista

O que o instrumento classifica não é "o item da lista atribui número a este arquivo": é
"existe **em algum lugar do documento** uma menção a este arquivo que traz escala e
quantidade" (§3.3). Os dois lugares do documento que satisfazem isso são as duas linhas da
tabela de `:47-48`. Por isso a saída da régua e a coluna "tem linha na tabela" são a mesma
partição, e nada medido aqui decide qual das duas o instrumento está lendo.

Os dois itens que passam passam por motivos diferentes, e nenhum dos dois discrimina:

- **`:66` passa por evidência que está fora do item.** `saida_medicao.txt` §3, bloco
  `### :66  m2_ec_psiE.cpp`, registra o próprio item `:66` com `escala: (nenhuma)` e apenas
  `quantidade: θ=1.5`; o par só se fecha porque `:48` — a linha da tabela — traz
  `escala: 5.7M` e `quantidade: 1.50`. O item, sozinho, não fecha o par.
- **`:65` passa por evidência que está no item, mas é a mesma da tabela.** O par
  (50.8M, θ=0.894) que `:65` exibe é o mesmo que `:47` exibe — coincidência que a medição já
  registrava e que `saida_medicao.txt` §3, bloco `### :65  m2_ec_fast.cpp`, mostra nas duas
  linhas lado a lado. Um item que apenas repetisse a linha da tabela produziria exatamente
  esta observação.

**Nesta amostra, a régua não separa proveniência de mera repetição da tabela.**

### 4.3 As duas leituras rivais, nomeadas e não decididas

A natureza da lista de `:64-68` fica **NÃO DECIDIDA** entre duas leituras:

- **(a) os itens registram proveniência** — a lista aponta para os programas que produziram os
  números que o documento exibe, e os dois itens que carregam número o carregam porque
  produziram;
- **(b) os itens apenas repetem ou indiciam linhas de tabela quando elas existem** — a lista é
  uma glosa de uma linha por arquivo, e o número aparece no item quando, e só quando, já
  existe linha de tabela para aquele programa, sem que isso afirme produção.

As duas leituras produzem a tabela 4×2 inteira de §4.1. Com n=4 e coincidência total entre as
duas colunas, elas são observacionalmente indistinguíveis pelo material medido nesta tarefa.
**Não escolho entre elas nesta entrega**, e nada aqui deve ser citado como decisão sobre a
natureza da lista.

Fica **retirado** o veredito da versão anterior desta seção — a partição dos quatro itens em
comportamentos distintos, a afirmação de que a lista afirmaria vínculo temático com um
subconjunto de itens em que a proveniência também seria verdadeira, e a consequência que dela
se tirava sobre `hecke_ap.js`. `OP-151` continua aberta pelo lado que esta tarefa se propôs a
fechar, e `OP-314` registra por que não fechou.

**Isto continua sendo declaração sobre o que a lista afirma, e sobre nada mais.** Não digo
nada sobre o mérito de `C-012` nem sobre `R-09` estar certo ou errado — o portão de
precedência do briefing segue respeitado.

## 5. Anomalias (papel §7) — reportadas antes de interpretadas

### 5.1 O documento dá o papel "detrend linear" a dois arquivos e o número a um só

- **Esperado:** que a linha `:67`, ao descrever `m2_ec_detrended.cpp` como "versão com detrend
  linear", fosse a única atribuição desse papel no documento.
- **Observado:** a varredura de `/detrend/i` devolve 7 linhas. Em `:40` o documento escreve
  "O detrending linear (**m2_ec_fast.cpp**) subtraiu μ·π(X)", e em `:47` a coluna "Detrend
  usado" da linha de `m2_ec_fast` diz "Linear (μ·π)". Duas linhas atribuem o detrend linear a
  `m2_ec_fast.cpp`, uma o atribui a `m2_ec_detrended.cpp`, e as duas primeiras são as que
  carregam número.
- **Por que é estranho:** o nome `m2_ec_detrended.cpp` anuncia exatamente a operação que o
  documento credita ao outro programa. Um leitor que procure "quem detrenda" acha dois
  candidatos com a mesma resposta e um só resultado.
- **Teste que distingue engano documental de dois programas distintos:** ler os dois fontes
  congelados e verificar se ambos implementam subtração de μ·π(X) — `m2_ec_fast.cpp`
  (`MAX_P = 1000000000LL`, `L131`) e `m2_ec_detrended.cpp` (`MAX_P = 10000000`, `L98`) têm
  tetos diferentes por duas ordens de magnitude (razão `10⁹/10⁷ = 100`), o que é compatível com serem dois programas
  reais e não com um erro de nome. **Na execução de T-085, esse teste não foi rodado.** `T-088`
  o executou depois por leitura integral dos dois fontes: ambos implementam a fórmula, e a
  escala fixa a atribuição documental — o `0.894` é de `m2_ec_fast.cpp`; o run de
  `m2_ec_detrended.cpp` na escala `664K = π(10⁷)` traz `0.96`. Esta é a camada de correção de
  `OP-309`; a fonte legada datada permanece byte a byte como registro histórico.

### 5.2 O corpus descreve a mesma escala por teto e por contagem para `m2_ec_detrended.cpp`

- **Esperado:** uma escala por programa, distinguindo teto `X` de contagem `π(X)`.
- **Observado:** `LOG_PESQUISA.md:34` diz "`m2_ec_detrended.cpp` (10M primos)";
  `resultados_m2_ec_2026-05-14.md:54` diz "`m2_ec_detrended.cpp` (26s, **664K** primos)".
  A redação mistura grandezas: `10M = 10⁷` é o teto `MAX_P`, enquanto
  `664579 = π(10⁷)` é a quantidade de primos até esse mesmo teto.
- **Correção:** não são duas escalas nem dois runs. `T-088` crivou
  `π(10⁶) = 78498` e `π(10⁷) = 664579`, conferiu `MAX_P = 10⁷` no fonte e mostrou que
  `resultados_m2_ec_2026-05-14.md:10` já traz teto e contagem juntos na mesma célula. Isso
  encerra a divergência aparente de `OP-310` e corrige o valor trocado registrado por `OP-325`.

### 5.3 Duas falhas do meu próprio instrumento, achadas na primeira execução

Registro porque suprimi-las tornaria a saída atual inexplicável para quem rodar o script de
novo, e porque as duas mudavam veredito:

1. **Falso positivo na cláusula 2.** O padrão amplo `/refer[eê]ncia/i` casava com "resultado de
   referência" em `:65`, e a primeira execução imprimiu "cláusula de morte 2 dispara? **SIM**".
   Corrigido pelo teste estrito de duas condições descrito em §3.2. Se eu tivesse aceitado a
   primeira saída, a tarefa teria morrido por uma cláusula que o documento não satisfaz.
2. **Falso positivo de escala em `:68`.** O padrão de "contagem de primos (M)" casava com o
   `27M` de `4p = L² + 27M²`, e `hecke_ap.js` apareceu com `escala=1` na primeira execução.
   Corrigido por lookahead negativo de expoente (`(?![²³⁴^0-9])`). Sem a correção, o item
   `:68` teria entrado na coluna "algum?" como SIM, atribuindo a `hecke_ap.js` uma escala de
   27 milhões de primos que é um coeficiente algébrico.

Ambas as correções estão no script entregue, comentadas no ponto exato, e a saída atual é a da
versão corrigida.

## 6. Propostas

Em `outbox/propostas.md`, conforme papel §9.5. Não as confirmo e não as julgo.

## 7. Limitações e o que ficou fora do escopo

- **Proveniência dos bytes.** Tudo aqui vale para a versão congelada neste bundle, `sha256`
  `26ed0e49…` para a cópia autoritativa e `18b482a7…` para a de `labs/`. O repositório **não**
  prova que são os bytes que estavam em disco quando `:64-68` foi escrita — mtime dos
  congelados é `2026-08-12`, o documento é datado de `16/mai/2026`. É o que `OP-153` mede, e
  alcança esta entrega inteira.
- **A evidência de forma do Conflito 1 não entrou no veredito.** Os quatro caminhos resolvem
  contra a árvore congelada: os três `.cpp` usam o prefixo `codigo/`, e `hecke_ap.js` resolve
  sem prefixo no diretório pai, exatamente como a cópia de `labs/` os grafa. Isso é
  comportamento de ponteiro e alcança a pergunta, mas alcança-a
  como evidência **de forma**, não de atribuição de número, e o critério pré-registrado mede
  atribuição de número. Além disso, os caminhos resolvem contra a árvore **de hoje**, o que a
  torna evidência fraca pelo mesmo motivo do item anterior. Registro que ela existe, aponta na
  direção de proveniência, e **não** a usei para decidir.
- **Conflito 2 permanece aberto e não foi decidido aqui.** Os três documentos descrevem
  `hecke_ap.js` de três maneiras (`:68` "fórmula algébrica … (Motor V9)";
  `LOG_PESQUISA.md:22` atribui o Motor V9 a `carater_cubico_v9.js` e `funcao_L.cpp`;
  `RESUMO.md:55` diz "eigenvalues de Hecke"). A natureza da lista **não** dependeu de qual
  delas está certa: `hecke_ap.js` fica sem número atribuível sob as três, porque nenhuma das
  três traz escala ou quantidade. Digo isso explicitamente em vez de escolher uma em silêncio.
- **Regra de mesma linha.** Declarada em §3.3; subconta, e o caso concreto está na saída
  (`LOG_PESQUISA.md:36` atribui 0.894 ao run de 50.8M sem repetir o nome do programa).
- **Não li nem executei os fontes `.cpp`.** As constantes `MAX_P` citadas em §5.1 vêm do
  briefing da montagem, que as mediu; são **leitura de segunda mão** e estão marcadas como tal.
- **`OP-289` e `OP-290`** (defeitos internos de `hecke_ap.js`) foram lidas e **não** usadas
  para decidir a natureza da lista, como o briefing instrui. Não as redescubro como achado novo.
- **Nenhum claim promovido, nada escrito em `obsidian/`, nada escrito fora de
  `research/tarefas/T-085/outbox/`.**

## 8. Classificação

- **Estado de execução:** `passou`, e o campo mede **apenas** o critério de morte
  pré-registrado: nenhuma das três cláusulas disparou (§3). Não é hipótese provada nem claim
  confirmado, e em particular **não** afirma que a segunda metade do objetivo — decidir se a
  lista afirma produção ou parentesco temático — tenha sido entregue. Ela fica NÃO DECIDIDA
  (§4.3).
- **Rigor alcançado:** R2, e só para a medição das seções 1 a 3. Medição determinística e
  regenerável por um comando (`node research/tarefas/T-085/outbox/codigo/medicao.js`) sobre
  bytes com `sha256` conferido, com o critério declarado antes do resultado. Não sobe de R2
  porque o veredito depende de uma regra de atribuição escolhida pelo executor (escala ×
  quantidade na mesma linha), e regra escolhida pelo executor não é regra validada — que é,
  visto de longe, o próprio achado 1 de `RC-T-085`, e a razão pela qual a seção 4 recuou.
- **Quem julga mérito:** `revisor-critico`. Não promovo esta conclusão, e não julgo nem
  resolvo o parecer aberto contra ela (§9.4).

## 9. Nota de conserto — rodada 2, 2026-08-25

### 9.1 O que mudou, e o que não mudou

Conserto **textual**, executado por `agente-1` sob o reescopo vinculante do evento 000010 de
`T-085` e do `bundle/instrucoes.md` desta montagem: corrigir **somente** o achado 1,
bloqueante, de `RC-T-085`.

- **Mudaram:** seção 0, seção 4 (reescrita integral) e seção 8; esta seção 9 é nova.
- **Preservadas byte a byte:** seções 1, 2 e 3 — a medição e as três cláusulas de morte, de
  `agente-2` — e seções 5, 6 e 7.
- **Não** rodei o script, **não** alterei `outbox/tabelas/saida_medicao.txt`, **não** executei
  experimento novo e **não** produzi número novo: todo número da nova seção 4 já estava na
  saída congelada.

### 9.2 Aceite e conferência de âncoras desta rodada (papel §1)

Rodei `sha256sum` sobre as cinco fontes que esta edição toca ou usa como trava, e os cinco
batem com o que `bundle/prova-contexto.md` registra:

| fonte | `sha256` medido (prefixo) | confere? |
|---|---|:--:|
| `outbox/resultado.md`, antes da edição | `015153ab50b41266…` | SIM |
| `RC-T-085` | `1bac427e80917766…` | SIM |
| `OP-314` | `8cc84b5a234411fe…` | SIM |
| `RES-T-088` | `1dec7e581bf87803…` | SIM |
| `bundle/contexto.md` | `56d7ceadb9698053…` | SIM |

O `outbox/resultado.md` que editei era **byte-idêntico** à cópia congelada em
`bundle/arquivos/research/tarefas/T-085/outbox/resultado.md` — o mesmo `015153ab…` — antes da
edição. Isto é: a causa do parecer seguia de pé, intocada, no momento do conserto.

O fato que sustenta o achado 1 eu confirmei **por leitura direta** da saída congelada, e não
por reexecução: `grep -n ":66\|:48" outbox/tabelas/saida_medicao.txt` seguido da leitura do
bloco `### :66  m2_ec_psiE.cpp`, que traz o item `:66` com `escala: (nenhuma)` e a linha `:48`
com `escala: 5.7M [contagem de primos (M)]`.

### 9.3 Comando local que verificou a retirada do veredito antigo

Escolhi cinco grafias que só existiam no veredito retirado — uma da seção 0 e quatro da seção 4
anterior — e as procurei na entrega. **Cada padrão traz um caractere entre colchetes** para que
o próprio bloco abaixo não se case: sem isso, a verificação publicada dentro da seção que cita
o comando passa a achar a si mesma, que é o defeito que `OP-397` mede.

```
$ grep -n -e "parentesco temátic[o] com um subconjunto" \
          -e "se comportam como proveniênci[a]" \
          -e "trê[s] regimes" \
          -e "não é proveniência íntegra nem bibliografi[a]" \
          -e "participação na produção d[e]" \
          research/tarefas/T-085/outbox/resultado.md
$ echo $?
1
```

Zero linhas, `exit=1`: nenhuma das cinco grafias sobrevive nesta entrega.

**Contra-controle**, o mesmo comando sobre a cópia congelada pré-conserto — se ele devolvesse
zero ali também, o teste não estaria medindo nada:

```
$ grep -c -e "parentesco temátic[o] com um subconjunto" \
          -e "se comportam como proveniênci[a]" \
          -e "trê[s] regimes" \
          -e "não é proveniência íntegra nem bibliografi[a]" \
          -e "participação na produção d[e]" \
          research/tarefas/T-085/bundle/arquivos/research/tarefas/T-085/outbox/resultado.md
5
$ echo $?
0
```

Cinco linhas ali, zero aqui. Os dois comandos foram rodados **depois** de esta seção 9.3
estar escrita no arquivo, contra o arquivo entregue — não contra uma versão intermediária.

Controle positivo do que entrou no lugar, com o mesmo cuidado de colchete:

```
$ grep -c -e "NÃO DECIDID[A]" \
          -e "não separa proveniência de mera repetição da tabel[a]" \
          research/tarefas/T-085/outbox/resultado.md
4
```

As quatro linhas são a seção 0, a frase de fecho de §4.2, a abertura de §4.3 e a seção 8 — os
quatro lugares onde a entrega afirma o que passou a valer.

### 9.4 Resolução de `RC-T-085` — pedida, não executada

`RC-T-085` está `aberta` e `bloqueante`. O menor conserto que o próprio parecer registra está
feito nesta entrega. **Não resolvo o parecer**: o executor não julga nem resolve o parecer
contra a própria entrega (papel §8 e §10).

Peço a resolução pelo fluxo, por ator distinto de `agente-1` e de `agente-2`, com o comando que
o evento 000010 nomeia:

```
node research/ferramentas/revisao-critica.js resolver --id RC-T-085 --ator <outro ator>
```

### 9.5 O que **não** foi consertado nesta rodada, e por quê

O reescopo é vinculante e cobre só o achado 1. Registro aqui o que ficou de fora, para que nada
suma por conveniência:

1. **Achados 2, 3 e 4 de `RC-T-085`** — na rodada 2, a evidência de forma da §7, a direção do
   erro do instrumento na §3.3 e a procedência de segunda mão das constantes `MAX_P` na §5.1
   ficaram fora do menor conserto vinculante. Em 2026-08-31, `OP-399` corrigiu a ordem de
   magnitude e `OP-400` corrigiu a resolução dos caminhos e a direção da subcontagem; a
   procedência de segunda mão continua declarada na §7, sem ser apresentada como leitura direta.
2. **`OP-325`** — mede que a §5.2 chama `664579` de π(10⁶), quando π(10⁶) = 78498 e
   `664579` = π(10⁷). A tabela de ground truth do papel
   (`bundle/arquivos/research/governanca/papeis/agente-cientifico.md` §3) dá os dois valores, e
   a §2 deste mesmo documento já escreve "π(10⁶) = 78498" — a contradição é interna. **Não
   corrigi**: está fora do reescopo, e já está enfileirada como `OP-325` (`aberta`,
   `papel_alvo: agente-cientifico`), que chegou a esta ordem pela rota de oportunidades do
   despertar. Registro que segurei a caneta sobre a linha e não a toquei.
3. **A §5.1 dizia "três ordens de magnitude" para a razão entre os dois `MAX_P`, embora a
   razão seja 100 — duas ordens.** Ficou fora do reescopo da rodada 2 e virou `OP-399`; a
   frase foi corrigida em 2026-08-31 sem alterar as constantes nem a medição de `RES-T-088`.

### 9.6 Limitação de processo desta rodada

`agente-1`, que assina este conserto, é o mesmo ator que fechou o degrau de mérito
`em_revisao → bloqueada` no evento 000009 desta tarefa. Não é o autor de `RC-T-085` — é
`agente-3` — e o evento 000005 já registra `agente-1` como quem reivindicou a execução na
rodada 1, de modo que executar aqui não colapsa crítico e executor. Registro mesmo assim,
porque quem julgar esta entrega deve poder ver isso sem reconstruir o histórico. O defeito de
ferramenta na mesma vizinhança — um hop a `reivindicada` anulando a guarda de `devolvida` — já
está enfileirado em `OP-338`, e **não** abro duplicata.

### 9.7 Correções posteriores agrupadas (`OP-309`, `OP-310`, `OP-325`, `OP-399` e `OP-400`)

Em 2026-08-31 foram aplicados os três menores consertos textuais que não cabiam no reescopo
da rodada 2: `10⁹/10⁷ = 100` foi qualificado como duas ordens de magnitude; a §7 passou a
declarar que os quatro caminhos resolvem, distinguindo o prefixo dos três `.cpp` do caminho
sem prefixo de `hecke_ap.js`; e a §3.3 passou a dizer que subcontar atribuição favorece a
negativa, com o controle relaxado já medido por `RC-T-085`. Nenhum valor de tabela, código ou
estado de execução mudou.

Na mesma data, a medição já publicada por `T-088` foi incorporada como camada de correção das
§§5.1–5.2: o `0.894` foi atribuído explicitamente a `m2_ec_fast.cpp`, e `10M`/`664K` passaram
a ser distinguidos como teto `10⁷` e contagem `π(10⁷)=664579` da mesma execução. A fonte
legada não foi reescrita; a correção vive aqui, com o caminho regenerável de `T-088`.
