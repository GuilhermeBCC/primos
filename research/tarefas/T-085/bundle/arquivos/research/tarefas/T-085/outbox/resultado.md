---
id: RES-T-085
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-085
papel: agente-cientifico
ator: agente-2
estado_execucao: passou
motivo_estado: nenhuma das tres clausulas do criterio de morte disparou; a medicao pre-registrada rodou ate o fim e devolveu veredito
nivel_rigor: R2
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# T-085 — resultado

## 0. Saída, em uma linha

**Estado de execução: `passou`. Nenhuma das três cláusulas do critério de morte disparou. A
lista de `## Arquivos Técnicos` (`:64-68`) não é proveniência íntegra nem bibliografia: ela é
mista, e a mistura tem uma fronteira medida — `:65` e `:66` carregam par escala × quantidade
dentro do próprio documento, `:67` só carrega número se você sair do documento, e `:68`
(`hecke_ap.js`) não carrega número atribuível sob nenhuma das duas leituras de escopo.**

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
propósito, e a direção do erro que ela comete é conhecida e declarada: ela subconta
atribuição, nunca sobreconta — o que importa porque o veredito desta tarefa é uma negativa.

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

## 4. Decisão: o que a lista afirma

**A lista não é homogênea, e chamá-la de "proveniência" ou de "bibliografia" inteira é uma
escolha que o texto não sustenta.** A medição separa três regimes:

1. **`:65` e `:66` se comportam como proveniência.** O documento não só os nomeia: ele
   atribui a cada um a escala e a quantidade que exibe nas suas próprias tabelas.
   `m2_ec_fast.cpp` aparece em `:40`, `:47`, `:50` e `:65`, e o par (50.8M, θ=0.894) é o mesmo
   em `:47` e em `:65`. `m2_ec_psiE.cpp` aparece em `:48` e `:66`, com o par (5.7M, θ=1.50) —
   grafado `θ=1.5` em `:66` e `1.50` em `:48`, mesma quantidade com um algarismo significativo
   a menos no item.
2. **`:67` se comporta como proveniência só se você sair do documento.**
   `m2_ec_detrended.cpp` é nomeado **uma única vez** no documento inteiro, na própria linha da
   lista, e essa linha não traz número. O número existe — `LOG_PESQUISA.md:34` dá θ_EC ≈ 0.96
   a 10M primos — mas em **outro** documento. Dentro do documento base, a linha `:67` afirma
   um papel (`versão com detrend linear`) que nenhuma tabela dele instancia; é o mesmo achado
   que `T-084` §4.2 mediu pelo lado das tabelas, agora medido pelo lado da lista.
3. **`:68` não se comporta como proveniência sob nenhuma leitura.** `hecke_ap.js` é nomeado
   uma vez no documento e duas no corpus (`RESUMO.md:33` e `:55`), e em nenhuma das três há
   escala ou quantidade. Os únicos algarismos da linha `:68` são `4`, `2` e `27`, coeficientes
   da identidade `4p = L² + 27M²` — constante algébrica, não medição.

O que a lista **afirma**, então, é parentesco temático com um subconjunto de itens em que a
proveniência também é verdadeira. Ela não distingue os dois, e é essa indistinção que faz
`OP-151` procedente pelo lado que `T-084` não alcançava: um leitor que trate `:64-68` como
proveniência íntegra vai atribuir a `hecke_ap.js` uma participação na produção de θ=0.894 que
o documento nunca afirma e que o corpus não sustenta.

**Isto é veredito sobre o que a lista afirma, e sobre nada mais.** Não digo nada sobre o
mérito de `C-012` nem sobre `R-09` estar certo ou errado — o portão de precedência do briefing
é respeitado, e o que a medição sugeriu nessa direção virou proposta de oportunidade (§6), não
conclusão aqui.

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
  tetos diferentes por três ordens de magnitude, o que é compatível com serem dois programas
  reais e não com um erro de nome. **Não rodei esse teste: ele é outra pergunta** e está
  proposto em `outbox/propostas.md`.

### 5.2 O corpus dá duas escalas incompatíveis para `m2_ec_detrended.cpp`

- **Esperado:** uma escala por programa.
- **Observado:** `LOG_PESQUISA.md:34` diz "`m2_ec_detrended.cpp` (10M primos)";
  `resultados_m2_ec_2026-05-14.md:54` diz "`m2_ec_detrended.cpp` (26s, **664K** primos)".
  10M e 664K diferem por fator ≈ 15.
- **Por que é estranho:** é o único item cujo número só existe fora do documento base, e as
  duas fontes externas discordam sobre qual é o número.
- **Teste que distingue:** `664579` é π(10⁶), valor tabelado (o mesmo que `T-056` verificou),
  o que é compatível com "664K primos" ser um run até 10⁶ e "10M primos" ser um run posterior
  até o `MAX_P = 10000000` do fonte. Isso é **leitura**, não medição: eu não rodei nenhum dos
  dois binários, e não os rodaria dentro desta tarefa.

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
- **A evidência de forma do Conflito 1 não entrou no veredito.** A cópia de `labs/` grafa três
  dos quatro itens como caminho relativo (`codigo/m2_ec_fast.cpp` etc.) e esses caminhos casam
  com a árvore congelada. Isso é comportamento de ponteiro e alcança a pergunta, mas alcança-a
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

- **Estado de execução:** `passou`. Significa apenas que a execução satisfez o critério
  pré-registrado — não é hipótese provada nem claim confirmado.
- **Rigor alcançado:** R2. Medição determinística e regenerável por um comando
  (`node research/tarefas/T-085/outbox/codigo/medicao.js`) sobre bytes com `sha256` conferido,
  com o critério declarado antes do resultado. Não sobe de R2 porque o veredito depende de uma
  regra de atribuição escolhida por mim (escala × quantidade na mesma linha), e regra escolhida
  pelo executor não é regra validada.
- **Quem julga mérito:** `revisor-critico`. Não promovo esta conclusão.
