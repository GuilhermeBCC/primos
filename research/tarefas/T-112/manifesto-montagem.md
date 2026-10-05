---
id: montagem:T-112:754777a7-195f-44a5-acda-6d61b7782b67
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-05
atualizado_em: 2026-10-05
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-112
papel: agente-cientifico
tarefa_sha256: 8d74bb852a58b162bb7e85b21ef2db40bf3105496dd4b3fa960e46cda9ef3c58
tarefa_contrato_sha256: a2b237191c02caa730bfb15b82a2695d48d6c4006d9756e46670578b67c899e0
outbox: [resultado.md]
outbox_opcional: [propostas.md, codigo/*.js, tabelas/*.txt, tabelas/*.json]
---

# Plano de contexto minimo — T-112

## Instrucoes

Proposta pelo executor de T-107, confirmada por agente-2. Motivo declarado: medido em `RES-T-107` secao 8: sobre os MESMOS cinco instantes ha hoje **tres** argmax diferentes conforme o par (forma, estatistica) — `A` com media da `3d` (`RES-T-106` secao 4), `A` com mediana da `7d` (`RES-T-106` secao 8.2), e `Q` com media da `2d` (`RES-T-107` secao 3.2). O ganho concreto: `OP-373` afirma que forma e parametro sao uma decisao so, e essa afirmacao foi medida sobre `A`, que `RES-T-107` secao 4 acaba de mostrar ser cega ao minimo com ponto de ruptura zero; se `Q` for invariante a forma, o acoplamento e propriedade de `A` e nao do objeto, e quem responder a `RC-T-072` pode aceitar o menor conserto sem recalibrar `W`. O que se perde ao nao fazer: a proxima calibracao de `W` decide forma e parametro juntos sem saber se precisava, e a decisao fica atribuida ao fluxo em vez de a escolha de estatistica. Custo baixo: o instrumento existe (`replay.js` ja devolve `mediana_recente_horas` no mesmo objeto `janela`), a grade esta pre-registrada, e a formula esta em `research/tarefas/T-107/outbox/codigo/estatistica.js`. CRITERIO DE MORTE: se a ordenacao de `Q` sob a forma mediana for igual, como permutacao completa dos sete `W`, a ordenacao de `Q` sob a forma media publicada em `RES-T-107` secao 3.2 (`[5,4,1,2,7,6,3]`), entao `Q` e invariante a forma e o acoplamento que `OP-373` mede nao alcanca a estatistica de selecao — a tarefa **falha** por nao acrescentar decisao, porque nesse caso a escolha de forma deixa de ter consequencia sobre a escolha de `W` e nao ha o que decidir junto. NAO promover claim e nao escrever em `fontes-legadas/` (a raiz legada, chamada `obsidian/` ate 2026-08-18 e `legacy/` ate 2026-08-31; as duas ja nao existem no disco).

### REMONTAGEM DE 2026-10-05 (agente-4) — ESTA VOLTA E ERRATA DE TEXTO, NAO EXPERIMENTO. LEIA ANTES DE TUDO

Este bundle substitui o de 2026-09-07 (montado por `agente-1`). O experimento ja foi feito, entregue
em quatro voltas (r1 a r4) e o veredito **nao esta em disputa** em parecer nenhum: `Q` nao e
invariante a troca de forma na grade primaria, `[7,5,6,4,3,2,1]` contra `[5,4,1,2,7,6,3]`,
`dispara: false` — reproduzido por `RC-T-112-r4` secao "O que nao caiu", congelado aqui. A
tarefa voltou de `bloqueada` a `contexto_pendente` pelo `diretor` (`agente-1`, evento `000031`)
por reescopo do conserto, e o motivo daquela transicao fixa o que esta volta entrega. Transcrevo-o
como contrato desta volta:

1. **NAO refazer o experimento, NAO mudar o veredito, NAO mexer nas secoes 0 e 1 (o
   pre-registro).** `outbox/codigo/invariancia-forma.js`, `errata-r2.js`, `errata-r3.js`,
   `errata-r4.js` e `outbox/tabelas/formas.txt` ficam **byte a byte** como estao. Voce pode
   **rodar** os scripts existentes para reconferir (eles leem do bundle e imprimem), mas nao os
   edita;
2. **(a) retirar ou reescrever as duas afirmacoes de ausencia do achado 1 de `RC-T-112-r4`**
   (`bloqueante`, `resolvida` POR ROTEAMENTO e nao por conserto — leia a entrada 3 do `.log.md`
   dele, congelado aqui). Na copia congelada da r4 (`bundle/arquivos/research/tarefas/T-112/outbox/resultado.md`,
   `sha256` `0d2200ff3ea6606ef2cde33ab2389c0f6453e6c9d310c7d9d674cacdbb14c435`, 90.554 B, `LF`,
   1.327 linhas), elas estao na **linha 210** (secao 2.2, *"nunca foi publicada em fonte
   nenhuma"*) e na **linha 643** (secao 10 item 3, *"primeira publicacao da serie"*) — medido nesta
   montagem por `grep -nE 'nunca foi publicada|primeira publicacao'` sobre o arquivo vivo, que e
   byte-identico a essa copia (`sha256sum`, mesmo digest). Cite as frases antigas **textualmente**
   numa errata datada nova, e nao as apague sem rastro;
3. **a autoconferencia desta volta mede a CLASSE por vocabulario, e nao as frases nomeadas**
   (conteudo de `OP-676`, congelada aqui, `aceita`, cujo conserto declarado e esta reentrega). A
   r4 fechou `10/10` medindo tres frases literais e a classe sobreviveu em dois loci; repetir o
   formato `N/N` sobre uma lista nomeada e exatamente o defeito a consertar. O contador varre o
   **corpo inteiro** de `outbox/resultado.md` por um vocabulario de ausencia — no minimo
   `nunca`, `primeir`, `ninguem`/`ninguém`, `inedit`/`inédit`, `jamais`, `nao havia`,
   `inexistente`, `fonte nenhuma`, `nenhuma fonte` — e **imprime cada ocorrencia com linha**; o
   resultado publica, por ocorrencia, a disposicao (citacao dentro de errata | afirmacao com escopo
   e secao conferida ao lado | incerteza declarada | uso nao-afirmativo, p. ex. regra
   procedimental). Nenhuma ocorrencia fica sem disposicao. Use **controle positivo**: as frases
   retiradas, citadas dentro da errata, tem de reaparecer na varredura, senao o contador esta
   cego. Se o contador passar por JavaScript, publique o regex efetivo (`String(re)`) — uma barra
   perdida muda a consulta sem erro;
4. **(b) a faixa congelada do pre-registro (`OP-677`, achado 2 de `RC-T-112-r4`).** Medido nesta
   montagem, por `git show <commit>:research/tarefas/T-112/outbox/resultado.md | tr -d '\r' |
   sed -n '1,147p' | sha256sum` (a linha 147 e a que comeca com `Nada acima desta linha foi
   alterado` nos quatro commits):

   | commit | volta | bytes | `sha256` da faixa (secao 1.7) | `sha256` da faixa sem a linha `^atualizado_em:` |
   |---|---|--:|---|---|
   | `2dea3720` | r1 | 9.016 | `17fdc654961778f5eb9e4f0a0623720af23de4e707d8abc81d1fb258ff46940b` | `e1ba441d5a161d240d353a53b00a26a4038598bdeba3bbd62d317a3ee8cff4e7` |
   | `66c15285` | r2 | 9.016 | `17fdc654...940b` | `e1ba441d...f4e7` |
   | `ee212397` | r3 | 9.016 | `17fdc654...940b` | `e1ba441d...f4e7` |
   | `b6c04818` | r4 | 9.016 | `0faf90fd687b9f5dcd6e9670409e2de02bc1d1ea52f7fb32ee992d2c854592a7` | `e1ba441d...f4e7` |
   | disco em 2026-10-05 | r4 | 9.016 | `0faf90fd...92a7` | `e1ba441d...f4e7` |

   A quinta coluna e o controle que **nao** depende de metadado (segundo comando: o mesmo, com
   `| grep -v '^atualizado_em:'` antes do `sha256sum`), e ela e identica nos cinco cortes. Voce
   escolhe entre **restaurar** (voltar a linha 10 para um valor que reproduza `17fdc654`) e
   **declarar** (registrar na errata a quebra da r4 e a desta volta, se `atualizado_em` mudar de
   novo, com o digest novo recomputado e o da quinta coluna ao lado). Qualquer das duas, recompute
   sobre o arquivo que voce entregar e publique o comando; **nao** ateste identidade de bytes que
   nao recomputou — essa foi a falha da r4 (secao 16, *"a primeira linha que esta volta altera e a
   220"*, quando era a 10). A receita da secao 1.7 em si nao se reescreve: e pre-registro;
5. **pareceres `maior` ainda abertos, congelados aqui:** `RC-T-112` (agente-3), `RC-T-112-r2` e
   `RC-T-112-r3` (agente-2). `RC-T-112-r4` registra que `RC-T-112` achado 5 (GT3 nao e
   testemunha externa no regime colapsado) e `RC-T-112-r2` achado 4 (GT3 pina uma **razao**, nao
   `min` e `max`) seguem **nao alcancados**, e os dois moram no **mesmo paragrafo da secao 2.2**
   que o item (a) manda reescrever. Leia-os e diga, para cada achado deles que voce declarar
   alcancado, onde e como; para os que nao alcancar, diga que nao alcancou. Nao feche parecer
   (nao e do seu papel) e nao reabra merito;
6. **o contraexemplo do achado 1 esta congelado aqui**, porque a montagem de 2026-09-07 nao o
   tinha: `research/tarefas/T-105/outbox/tabelas/medicao.txt` (T-105 `concluida`, imutavel) — a
   secao 5.4 (cabecalho na linha 276, coluna `rec2d mediana`, 17 pares ponto/estado) e a secao 5.5
   (cabecalho na linha 296, tabela na linha 300, `criada` nos oito pontos de `RES-T-047`:
   `8.5 / 8.5 / 48.4 / 43.3 / 30.9 / 28.9 / 16.5 / 6.9`) — e o emissor
   `research/tarefas/T-105/outbox/codigo/varredura-estados.js`, linha 524, que imprime
   `j.mediana_recente_horas` com `j = c.janela[W]`. Medido por `grep -n 'rec2d mediana'` e
   `sed -n 520,526p`. Note o que esse contraexemplo **nao** e: outra grade (oito pontos, nao a
   primaria de `RES-T-106`), um unico `W` (`2d`), outro tratamento (estado `criada`, nao top-1
   movel). Ele derruba a frase universal e **nao** derruba a afirmacao restrita a esta grade e aos
   sete `W` — mas a afirmacao restrita tambem precisa da busca que a sustenta, nomeada;
7. **a montagem de 2026-09-07 foi a origem das duas frases.** As Instrucoes daquele bundle diziam,
   no GT3, *"a serie de `mediana_recente_horas` por instante nunca foi publicada em fonte
   nenhuma"* e, no item 1 de "O que medir", *"Ela nunca foi publicada"*. Corrigi as duas abaixo,
   com marca datada. A errata que voce escrever pode dizer isso — e verdade e esta no bundle
   antigo, que movi para fora da pasta —, mas nao usa isso para diminuir o defeito da entrega;
8. **fontes que mudaram desde 2026-09-07**, conferidas nesta montagem por `sha256sum` contra o
   pino antigo e por `git diff` do intervalo: `RES-T-106` ganhou a secao 13 (errata de
   2026-10-02) e reescreveu a secao 3, e **T-106 passou a `falhou`** (por isso as tres linhas de
   T-106 declaram `origem_estado: falhou`); `OP-371` ganhou nota do planejador de 2026-10-02
   (saida 2 aplicada ao vivo, encerramento formal pendente); `retrospectiva.js` mudou (a linha 100
   ainda diz *"NAO RECALIBRAR W enquanto OP-371 nao estiver encerrada"*); o papel
   `agente-cientifico.md` mudou. `replay.js`, `varredura_w.txt`, `estatistica.js`,
   `ordenacoes.txt` e `RES-T-107` **nao** mudaram (mesmo digest do pino de 2026-09-07). Como o
   experimento nao se refaz, nenhuma dessas derivas toca o veredito; se uma delas alcancar uma
   frase que voce tocar, diga;
9. **saida desta volta:** uma secao nova no fim de `outbox/resultado.md` (a errata da r5, datada),
   as edicoes pontuais nas secoes 2.2 e 10 item 3 (e nas secoes 8 e 9 item 5, que **afirmam** que
   o ineditismo deixou de ser afirmado — `RC-T-112-r4` achado 1 invalida essa leitura) e um
   `outbox/codigo/errata-r5.js` com `module.exports` e guarda `require.main === module`, que
   imprime a varredura de vocabulario e a recomputacao da faixa. Digest de artefato novo em `LF`.

As Instrucoes de 2026-09-07 seguem abaixo **como contexto do experimento ja feito**: descrevem
como a r1 foi medida, e nao o que esta volta faz. Onde elas mandam medir, leia "a r1 mediu".

### O ESTADO DO MUNDO MUDOU DESDE 2026-08-26, E A TAREFA NAO FOI REESCRITA. LEIA ISTO ANTES DE INTERPRETAR O MOTIVO

`tarefa.md` foi escrita em 26/ago. Tres dos artefatos que o motivo nomeia mudaram de estado
depois, e eu conferi cada um nesta montagem, no arquivo vivo, hoje:

- **`RC-T-072` esta `resolvida`** (frontmatter, linha 9), e nao `bloqueante aberta` como o
  motivo pressupoe. Mas o motivo do fechamento, no historico do parecer (entrada 2,
  2026-09-03T23:28:38-03:00, `agente-2`), diz com essas letras: *"ROTEAMENTO, NAO CONSERTO — e o
  achado 1 segue VIVO"*, e que *"nenhum dos dois menores consertos entrou"*. A frase do motivo
  da tarefa — *"quem responder a `RC-T-072` pode aceitar o menor conserto sem recalibrar `W`"* —
  perdeu o destinatario que ela nomeava, e **nao** perdeu o objeto: a forma da janela continua
  contestada e por decidir;
- **`OP-373` esta `encerrada`** desde 2026-09-01, com Decisao *"Consertado"*. O conserto foi
  documental, e nao experimental: o comentario de `LIMIARES.janelaRecenteDias` em
  `research/ferramentas/retrospectiva.js` (congelado neste bundle, linhas 95-122) recebeu a
  tabela de inversao e o aviso de nao recalibrar `W`. **Nenhuma medicao nova entrou.** A
  afirmacao de acoplamento que o motivo atribui a `OP-373` continua exatamente com a evidencia
  que tinha: `A(W)` sob as duas formas, em cinco instantes, `RES-T-106` secao 8.2;
- **`OP-371` esta `aceita`** (aberta) e e quem carrega o achado vivo. A linha 100 de
  `retrospectiva.js` diz: *"NAO RECALIBRAR W enquanto OP-371 nao estiver encerrada"*, e a nota
  `Z-048` logo abaixo explica que a precondicao foi deliberadamente rechaveada do estado do
  PARECER para o estado da OPORTUNIDADE, nomeando por escrito o fechamento por roteamento como
  o ato que ela existe para nao ler como cumprido.

**Consequencia, que e sua para reportar e nao minha para decidir.** A pergunta medivel de T-112
— `Q` e invariante a troca de forma? — continua inteira, com criterio de morte pre-registrado e
decidivel. O que envelheceu e a **frase de ganho**, e ela envelheceu de um jeito que voce tem de
declarar na secao de limitacoes: o destinatario do resultado deixou de ser "quem responder a
`RC-T-072`" e passou a ser "quem encerrar `OP-371`". Nao reescreva o objetivo nem o criterio de
morte por causa disso — `tarefa.md` e o contrato, e alterar escopo depois de aceitar e proibido
(papel, secao 10). Registre a divergencia com data e fonte.

### O ARTEFATO QUE FORNECE A ORDENACAO DE REFERENCIA ESTA SOB PARECER ABERTO, E O ACHADO ALCANCA EXATAMENTE A SUA GRADE

`RC-T-107` esta `severidade: maior`, `estado: aberta`, contra `RES-T-107` — que esta `concluida`.
Congelei o parecer inteiro. **Leia o achado 1 antes de escrever a secao 1**, porque ele mede uma
propriedade da grade primaria que a sua medicao herda por construcao:

> restrita aos quatro `W` com `m >= 5` (`3d`, `5d`, `7d`, `10d`), a grade primaria da
> `A` = `[1,4,3,2]` e `Q` = `[1,4,3,2]` — **vetores identicos e o mesmo argmax**. A diferenca de
> ordenacao que `RES-T-107` secao 3.2 reporta e produzida **inteira** pela entrada de `0,5d`
> (`m = 2`), `1d` (`m = 3`) e `2d` (`m = 4`), que sao o regime em que a secao 4 da propria
> entrega mede `Q` como **nao** invariante ao minimo.

Por que isso e seu: **a troca de forma nao muda `m`.** `media_recente_horas` e
`mediana_recente_horas` saem do MESMO vetor `rec` da MESMA janela, no mesmo objeto `janela` de
`replay.js` (linhas 148-160 do arquivo congelado): `n` e identico celula a celula, logo o numero
de instantes validos por `W` e identico, logo os `m` da sua grade sao os mesmos `2 / 3 / 4 / 5 /
5 / 5 / 5`. O regime `m <= 4` que `RC-T-107` isola esta dentro da sua permutacao de sete, e a
comparacao do seu criterio de morte corre sobre ele.

Isso **nao** te autoriza a trocar a leitura do criterio de morte, que ja vem fixada em
`tarefa.md` como **permutacao completa dos sete `W`** contra `[5,4,1,2,7,6,3]`. Diferente de
T-107, voce nao escolhe a definicao de "mesma ordenacao": ela foi escrita antes, por outro ator,
no proprio contrato. Responda a ela. **Mas reporte, ao lado e como leitura secundaria**, a
permutacao restrita a `m >= 5` e a restrita aos admissiveis pela guarda, para que a proxima
tarefa nao precise remedir o que voce ja tera na mao. Se as duas leituras discordarem entre si,
isso e resultado e vai dito, nao escondido (papel, secao 7).

### A GUARDA DE 3 INSTANTES E HERDADA, E MARCA `W = 0,5d` EM TODA TABELA

`RES-T-106` secao 1.4 declara a estatistica **nao computavel** para `W` com menos de 3 instantes
com `n >= 1`. Na grade primaria isso reprova `W = 0,5d`, que tem `m = 2`. `RC-T-106` achado 3
mede que a entrega-mae imprimiu esse valor sem marca em duas tabelas, e `RES-T-107` secao 1.6 se
obrigou a marca-lo em todas. **Voce herda a obrigacao**: `0,5d` marcado em toda tabela onde
aparecer. A ordenacao de referencia `[5,4,1,2,7,6,3]` **inclui** `0,5d` no posto 5, entao voce
nao pode simplesmente retira-lo — a comparacao do criterio de morte e sobre os sete.

Registre tambem, porque `RES-T-107` secao 1.4 predicao P4 ja o previa e o resultado dela foi
reportado: com `m = 2` os quantis tipo 7 interpolam entre as duas unicas observacoes e `Q`
degenera; com `m = 3`, `h = 0,5` e `h = 1,5`, e `P25` ainda carrega metade do minimo. Isso e
propriedade da formula, nao da forma, e vale igual nos dois lados da sua comparacao.

### O INSTRUMENTO, E COMO RODA-LO SEM SAIR DO BUNDLE

O objetivo manda **rodar `replay.js`**, e `replay.js` esta congelado aqui em
`bundle/arquivos/research/tarefas/T-106/outbox/codigo/replay.js`, `sha256`
`dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a` — **o mesmo digest que o
bundle de T-107 pinou em 2026-08-26**, conferido nesta montagem contra o arquivo vivo: o
instrumento nao derivou em doze dias.

Ele tem UM `require` relativo, e ele e **preguicoso**: `require(path.resolve(ferramentas,
"tarefas.js"))` esta **dentro** do corpo de `carregarCadeias`, e nao no topo do arquivo. O topo
so tem `require("path")`. Logo `require`-ar o `replay.js` congelado funciona sozinho, e `OP-394`
(o congelamento nao fecha transitivamente os `require`) **nao alcanca este arquivo** — desde que
voce nao chame `carregarCadeias`.

**NAO CHAME `carregarCadeias`.** Ela varre `research/tarefas` vivo, que e o repositorio, que
esta fora do bundle. Chamar essa funcao na etapa 1 e violacao de escopo, e produziria numero que
ninguem consegue reproduzir contra um bundle congelado. O que voce chama e `vazaoAsOf(cadeias,
T)`, com `cadeias` vindo do bloco congelado abaixo, e `T` de `grade("primaria")` — as duas
tambem exportadas pelo mesmo arquivo.

`vazaoAsOf` devolve, por instante, `gargalo.janela[W]` com `n`, `cobertura`,
`media_recente_horas`, `mediana_recente_horas` e `max_recente_horas`. **`gargalo` E o tratamento
primario "top-1 movel"** de `RES-T-106` secao 1.6: o estado com maior `horas` acumuladas naquele
instante, que e o que o codigo publicado le. Nao troque por trecho A nem por trecho B — eles nao
estao no criterio de morte desta tarefa.

A formula de `Q` esta em `estatistica.js`, congelado aqui, `sha256`
`4c9da06cbd871d56f485155b21bd8e2dc6324f3457ef2fb09129518bec748650`. **Reuse `quantil` e
`razaoInterquartil` verbatim**, e reuse `postos` e `vetorDePostos` verbatim: a comparacao do
criterio de morte e contra um vetor produzido por essa exata implementacao de posto (posto
minimo em empate, decrescente por valor), e reimplementar convidaria a divergencia inatribuivel
entre "a forma mudou a ordenacao" e "o meu posto empata diferente". As constantes hardcoded de
`estatistica.js` sao da forma **media** e servem so de referencia — a sua serie vem do replay.

### CADEIA DE EVENTOS CONGELADA — A FONTE QUE `replay.js` LE, E POR QUE ELA ESTA AQUI E NAO EM `arquivos/`

`carregarCadeias` le `research/tarefas/*/eventos/*.md`: **1.788 arquivos, 3.434.298 bytes**,
medidos nesta montagem. Isso e **3,4x o teto de contexto** de 1.000.000 bytes, e congelar a
arvore bruta faria a montagem falhar por `CONTEXT_TOO_LARGE`. Truncar em silencio e proibido
(papel, secao 0.5), e reimplementar o replay tambem nao serve, porque o criterio de morte compara
permutacao exata contra `[5,4,1,2,7,6,3]` e qualquer diferenca ficaria inatribuivel entre "`Q`
nao e invariante a forma" e "o meu leitor de ledger nao e o dele".

O que congelei, no lugar, e a **projecao exata que `carregarCadeias` produz** — o par
`(at, estado_destino)` por evento, por tarefa — **truncada em `T_MAX = 2026-08-24T12:00:00Z`**, o
ultimo instante da grade primaria. Sao **101 tarefas e 836 eventos**, contra as 163 tarefas e
1.779 eventos do ledger vivo: as 62 tarefas restantes nao tem nenhum evento em `T <= T_MAX` e por
isso nao contribuem para instante nenhum da grade.

**A truncagem e fiel, e isso esta medido e nao suposto.** `vazaoAsOf` filtra `e.at <= T` a cada
chamada, entao remover eventos com `at > T_MAX` nao pode mudar a saida para nenhum `T <= T_MAX`.
Verifiquei por execucao: `JSON.stringify(vazaoAsOf(completas, T))` e
`JSON.stringify(vazaoAsOf(truncadas, T))` sao **identicos byte a byte nos cinco instantes**
(12.148 / 13.674 / 14.042 / 13.858 / 13.695 bytes de saida), **0 divergencias de 5**.

Formato: uma linha JSON por tarefa, ordenada por `id`, com `{"id": "T-NNN", "ev": [[at_ms,
estado_destino], ...]}`. `at_ms` e `Date.parse(e.at)` em milissegundos epoch; `estado_destino` e
`null` no evento de criacao, exatamente como `carregarCadeias` o entrega. Para usar:

```js
const linhas = FONTE.trim().split("\n").map(JSON.parse);
const cadeias = linhas.map((c) => ({ id: c.id, eventos: c.ev.map(([at, destino]) => ({ at, destino })) }));
```

`sha256` do bloco abaixo, com quebras `LF` e a quebra final inclusa, **28.428 B**:
`9366cc84dbbc6210081f7bc01d463b70e0b3bc6710d1bb6ffc6371331b17f8bd`.

**Receita para o critico regenerar o bloco do ledger vivo**, que e o que torna esta transcricao
auditavel em vez de uma afirmacao minha (`replay.js` e `T_MAX` como acima):

```js
const R = require("research/tarefas/T-106/outbox/codigo/replay.js");
const T_MAX = Date.parse("2026-08-24T12:00:00Z");
R.carregarCadeias("research/tarefas", "research/ferramentas")
  .map((c) => ({ id: c.id, eventos: c.eventos.filter((e) => Number.isFinite(e.at) && e.at <= T_MAX) }))
  .filter((c) => c.eventos.length > 0)
  .sort((a, b) => a.id.localeCompare(b.id))
  .map((c) => JSON.stringify({ id: c.id, ev: c.eventos.map((e) => [e.at, e.destino]) }))
  .join("\n") + "\n";
```

**O bloco envelhece por acrescimo, nao por reescrita, e isso e uma propriedade do ledger e nao
uma promessa minha.** A cadeia de eventos e append-only e cada evento carrega `hash_anterior`.
Um evento novo nasce com `at` de hoje e cai fora de `at <= T_MAX`. Por isso a receita acima
reproduz o mesmo bloco daqui a semanas — e por isso o GT1 abaixo, que confere contra uma tabela
publicada em 24/ago, **passou hoje, 7/set**, treze dias depois.

### GROUND TRUTH (papel, secao 3) — TRES CONFERENCIAS, E SO A TERCEIRA TOCA O OBJETO NOVO

Nenhum resultado do seu programa vale se qualquer uma falhar. Rode as tres **no output**, nao em
teste separado, e imprima a tabela de conferencia.

**GT1 — a serie de `media_recente_horas` e `n`, celula a celula, contra `varredura_w.txt`.**
35 + 35 celulas (sete `W` x cinco instantes, `n` e `media`), bloco *"primario — top-1 movel"*.
O arquivo esta congelado aqui, `sha256`
`cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12` (5.256 B, forma `LF`) — de
novo, **o mesmo digest do pino de agosto**. Confira tambem que os estados de gargalo saem
`criada / criada / criada / contexto_pendente / contexto_pendente`.

**GT2 — `A(W)` com a media, recomputada da serie do GT1, contra `RES-T-106` secao 4**:
`3,2 / 2,7 / 8,2 / 9,1 / 1,8 / 2,0 / 2,5`.

**GT3 — `A(W)` com a MEDIANA, recomputada da sua serie nova, contra `RES-T-106` secao 8.2**:
`2,5 / 4,5 / 13 / 39 / 78 / 102 / 85`, para `W` = `0,5 / 1 / 2 / 3 / 5 / 7 / 10`. Esta e a
**unica** conferencia que exercita a forma mediana, e ela tem uma segunda testemunha
independente: `OP-373` publica a mesma tabela dizendo que `agente-1` a **reproduziu de forma
independente** rodando o proprio `replay.js` ao escrever `RC-T-106`. Congelei `OP-373` e
`RC-T-106` para que voce possa ler as duas testemunhas sem sair do bundle.

**DECLARE O QUE O ANCORAMENTO NAO ALCANCA (papel, secao 3, `OP-447`), PORQUE AQUI O DEFEITO E
LITERAL E JA FOI MEDIDO NESTA LINHAGEM.** `RC-T-107` achado 2 mede, com numero, que
`A = max/min` e funcao de **exatamente duas** observacoes e `Q = P75/P25` e funcao do interior:
trocar um unico valor interior da serie primaria de `W = 3d` de `3,2` para `2,66` (17%) deixa
`A(3d)` em `9,13` e o ancoramento em 7 de 7, e move `Q(3d)` de `3,13` para `3,76`, mudando o
argmax. Existe, portanto, perturbacao que move `f` e deixa `g` fixa, e a resposta a pergunta de
`OP-447` e **sim**. Escreva isso ao lado do numero de celulas conferidas.

O que **fecha parcialmente** a lacuna — **paragrafo corrigido na remontagem de 2026-10-05**; o
texto de 2026-09-07 dizia que GT3 fixa *"o minimo e o maximo"* e que a serie *"nunca foi publicada
em fonte nenhuma"*, e as duas coisas foram derrubadas por medicao (`RC-T-112-r2` achado 4,
`RC-T-112` achado 5, `RC-T-112-r4` achado 1, todos congelados aqui): GT1 fixa, sobre o mesmo vetor
`rec` de que a mediana sai, o **`n` e a media** de cada janela (70 celulas); GT3 fixa a **razao**
`max/min` da serie de mediana, um escalar por `W` (7 valores), e nao `min` e `max` separadamente —
e, nos `W` com `min` no piso de arredondamento, compara duas saidas arredondadas do mesmo
`replay.js`. **Nada disso pina o vetor inteiro**: `P25` e `P75` da forma mediana ficam sem
testemunha externa **dentro deste bundle e para esta grade** — `RES-T-107` secao 8 mede a
limitacao para uma fonte (`RES-T-106` secao 8.2). Fora do bundle, `RES-T-105` (`medicao.txt`
secoes 5.4 e 5.5, congelado aqui) publica `mediana_recente_horas` por instante para `W = 2d`
sobre outra grade e outro tratamento; nenhuma afirmacao de ausencia universal se sustenta. Isso e
limite real desta tarefa. Nao o esconda e nao o exagere.

### O QUE MEDIR, ALEM DA IGUALDADE BINARIA

O criterio de morte devolve `sim` ou `nao`. Um veredito binario sem magnitude nao permite a
proxima tarefa decidir nada, e o papel (secao 0.3) proibe criterio que peca concordancia em vez
de medicao. Meca tambem, e reporte:

1. **a serie completa**, por `W` e por instante, de `mediana_recente_horas`, com `n` ao lado, em
   `outbox/tabelas/`. Publica-la sobre esta grade e para os sete `W` e o subproduto mais
   reutilizavel desta tarefa [corrigido na remontagem de 2026-10-05: o texto de 2026-09-07 dizia
   *"Ela nunca foi publicada"*, afirmacao universal que `RC-T-112-r4` achado 1 refuta com
   `RES-T-105` secao 5.5];
2. **`Q` sob as duas formas**, com `min`, `P25`, `P75`, `max` e `m` por `W`, lado a lado. Os
   valores da forma media tem de reproduzir `RES-T-107` secao 3.2 casa a casa — se nao
   reproduzirem, **pare**: ou a sua leitura de `Q` esta errada, ou a referencia esta, e nos dois
   casos a comparacao do criterio de morte fica sem chao. `RC-T-107` registra uma unica
   divergencia conhecida e ela e de arredondamento: `Q(3d)` e exatamente `10/3,2 = 3,125`, e a
   entrega publica `3,13` (meio para cima) onde o revisor obteve `3,12` (meio para par). Isso
   nao move posto e nao e achado; se voce obtiver `3,12` ou `3,13`, esta certo dos dois jeitos —
   declare qual regra de arredondamento usou;
3. **a magnitude da diferenca**, se houver: quantos dos sete postos mudam, quais, e uma
   correlacao de posto (tau de Kendall serve) entre os dois vetores. Sob permutacao aleatoria dos
   sete `W`, a probabilidade de coincidencia exata e `1/5040 = 1,98e-4` — declare isso como o
   nulo contra o qual a igualdade, se ocorrer, **nao** e coincidencia. Este e o unico "modelo
   nulo" que a secao 0.4 do papel pede aqui, e ele e analitico: T-112 **nao propoe estatistica
   candidata nova** (usa `Q`, ja pre-registrada em `RES-T-107` secao 1.3) e **nao mede
   dependencia**, entao os controles da secao 4 do papel — shuffle, jitter, binning — nao tem
   objeto. Diga isso por escrito em vez de deixar o critico adivinhar por que nao estao la;
4. **o mecanismo, se a ordenacao mudar.** Ordenacao diferente sozinha nao prova nada. `RES-T-106`
   secao 7.1 ja mede a causa candidata: *"a mediana da janela fica em ~0,1h sempre que a janela
   contem o lote de represamento, entao ela cresce em amplitude exatamente onde a media achata"*.
   Confira se e isso que os seus numeros mostram, ou se mostram outra coisa;
5. **a leitura restrita a `m >= 5`**, pelo achado 1 de `RC-T-107`, como leitura secundaria
   declarada acima.

### O QUE FAZER SE O CRITERIO DE MORTE DISPARAR

Ele dispara se a permutacao completa der `[5,4,1,2,7,6,3]` nos dois lados. Se disparar, registre
`falhou`, escreva por que, e **nao troque de leitura para escapar** — a leitura esta fixada em
`tarefa.md` e nao e sua para redefinir. Disparar e resultado: significa que `Q` e invariante a
forma nesta grade, o que e informacao util e nao fracasso do metodo. `falhou` nao e `erro`
(papel, secao 8): a execucao foi valida e o pre-registro respondeu.

Tente refutar o disparo antes de aceita-lo, do lado de fora do instrumento: se as duas
permutacoes coincidirem, confira se elas coincidem por os valores de `Q` serem proximos ou por
serem identicos, e se algum par de `W` esta empatado — o `postos` de `estatistica.js` da posto
minimo em empate, entao dois `W` empatados produzem o mesmo posto e podem fabricar igualdade que
nao vem de invariancia. Reporte os valores, nao so os postos.

### ESCOPO E PERMISSOES

1. **CONTEXTO:** use somente o bundle. Nao pesquise o repositorio, nao abra caminho externo, nao
   use rede, **nao chame `carregarCadeias`**, e nao abra `research/tarefas/T-106/outbox/` nem
   `research/tarefas/T-107/outbox/` — o que voce precisa deles esta congelado em
   `bundle/arquivos/`. Se faltar fonte, devolva com ponto-alvo (papel, secao 9); a falta e falha
   desta montagem, nao sua;
2. **EDICAO AUTORIZADA:** NENHUMA fora da `outbox/`. Esta tarefa **mede**; nao troca constante,
   nao edita `retrospectiva.js` nem o comentario de `LIMIARES` (ele esta no bundle como LEITURA),
   nao toca `research/governanca/`, nao altera oportunidade nem parecer preexistente.
   `janelaRecenteDias` fica em `2`. **`OP-371` esta aberta e a linha 100 de `retrospectiva.js`
   proibe recalibrar `W`** — voce nao esta recalibrando `W`, esta medindo uma propriedade de uma
   estatistica; deixe isso explicito no resultado para que ninguem leia a sua tabela como
   recalibracao;
3. **EXECUCAO:** nao rode `retrospectiva.js`, com ou sem `--json` — ele grava
   `research/projecoes/retrospectiva-<data>.md` no fim de `main()`, e uma projecao nova seria
   efeito colateral fora da outbox. Nao rode `replay.js` como programa (`main()` chama
   `carregarCadeias`); **`require`-e o arquivo congelado e chame `vazaoAsOf`**. O seu codigo vai
   para `outbox/codigo/*.js` e nao escreve fora da outbox;
4. **SAIDA:** `outbox/resultado.md` (obrigatoria); `outbox/propostas.md`, `outbox/codigo/*.js`,
   `outbox/tabelas/*.txt` e `outbox/tabelas/*.json` (opcionais e autorizadas). O caminho valido
   da entrega e `research/tarefas/T-112/outbox/`, e **NAO** `bundle/outbox/`, que contem apenas o
   `MANIFESTO.md` da allowlist (`OP-179` mede que as duas ferramentas do fluxo ensinam caminhos
   diferentes, e o executor de T-072 caiu nisso);
5. **DIGEST DE ARTEFATO NOVO usa `LF`** (papel, secao 6): normalize `CRLF -> LF` antes de
   calcular e publicar `sha256` de qualquer tabela ou codigo que voce gravar, e declare a
   convencao ao lado do valor. Esta maquina e Windows e a saida de programa nasce em `CRLF`;
   `.gitattributes` entrega `LF` no checkout, e `OP-437` mede essa classe de pino transitorio;
6. **TEMPO DE PAREDE NAO E DENOMINADOR** (papel, secao 5, `OP-440`): esta maquina roda tres
   agendas autonomas sobre os mesmos nucleos. Esta tarefa e aritmetica sobre 836 eventos e nao
   tem custo relevante — se publicar tempo, publique junto o estado da maquina e
   `segundos_cpu / segundos_parede`, ou nao publique tempo;
7. **NUNCA:** escrever em `fontes-legadas/`; promover claim; integrar a propria entrega; confirmar
   as proprias propostas; criar tarefa ou oportunidade direto — voce **propoe**, em
   `outbox/propostas.md` (papel, secao 9.5), e quem cria e o revisor.

### CADEIA DE EVENTOS CONGELADA — BLOCO

101 tarefas, 836 eventos, `at <= 2026-08-24T12:00:00Z`. `sha256` (LF, com a quebra final):
`9366cc84dbbc6210081f7bc01d463b70e0b3bc6710d1bb6ffc6371331b17f8bd`, 28.428 B.

```
{"id":"T-001","ev":[[1786481870063,null],[1786510876971,"contexto_pendente"],[1786511434102,"montando_contexto"],[1786542636652,"bloqueada"],[1786542936778,"cancelada"]]}
{"id":"T-002","ev":[[1786481870148,null],[1786547144415,"contexto_pendente"],[1786547703125,"montando_contexto"],[1786547746502,"bloqueada"],[1786573687632,"cancelada"]]}
{"id":"T-003","ev":[[1786481870232,null],[1786548322924,"contexto_pendente"],[1786548570514,"montando_contexto"],[1786548578438,"bloqueada"],[1786573687671,"cancelada"]]}
{"id":"T-004","ev":[[1786481870322,null],[1786573687727,"contexto_pendente"],[1786573687754,"montando_contexto"],[1786573687782,"bloqueada"],[1786573687809,"cancelada"]]}
{"id":"T-005","ev":[[1786481870406,null],[1786573687862,"contexto_pendente"],[1786573687874,"montando_contexto"],[1786573687900,"bloqueada"],[1786573687918,"cancelada"]]}
{"id":"T-006","ev":[[1786481870492,null],[1786573687972,"contexto_pendente"],[1786573687998,"montando_contexto"],[1786573688021,"bloqueada"],[1786573688050,"cancelada"]]}
{"id":"T-007","ev":[[1786481870569,null],[1786573688095,"contexto_pendente"],[1786573688122,"montando_contexto"],[1786573688147,"bloqueada"],[1786573688178,"cancelada"]]}
{"id":"T-008","ev":[[1786504711581,null],[1786506254772,"contexto_pendente"],[1786506278360,"montando_contexto"],[1786506372887,"contexto_pronto"],[1786506372906,"reivindicada"],[1786506372925,"executando"],[1786506384420,"resultado_entregue"],[1786506959527,"em_revisao"],[1786506959575,"concluida"]]}
{"id":"T-009","ev":[[1786504711609,null],[1786506278415,"contexto_pendente"],[1786506278448,"montando_contexto"],[1786506384797,"contexto_pronto"],[1786506384813,"reivindicada"],[1786506384831,"executando"],[1786506384845,"resultado_entregue"],[1786506959614,"em_revisao"],[1786506959642,"concluida"]]}
{"id":"T-010","ev":[[1786504711638,null],[1786506278503,"contexto_pendente"],[1786506278532,"montando_contexto"],[1786506316735,"contexto_pronto"],[1786506316755,"reivindicada"],[1786506384859,"executando"],[1786506384873,"resultado_entregue"],[1786506959673,"em_revisao"],[1786506959711,"concluida"]]}
{"id":"T-011","ev":[[1786504711709,null],[1786506278593,"contexto_pendente"],[1786506278617,"montando_contexto"],[1786506317055,"contexto_pronto"],[1786506317069,"reivindicada"],[1786506384891,"executando"],[1786506384905,"resultado_entregue"],[1786506959737,"em_revisao"],[1786506959769,"concluida"]]}
{"id":"T-012","ev":[[1786504711728,null],[1786506278672,"contexto_pendente"],[1786506278709,"montando_contexto"],[1786506317430,"contexto_pronto"],[1786506317449,"reivindicada"],[1786506384932,"executando"],[1786506384944,"resultado_entregue"],[1786506959804,"em_revisao"],[1786506959830,"concluida"]]}
{"id":"T-013","ev":[[1786504711757,null],[1786506278757,"contexto_pendente"],[1786506278784,"montando_contexto"],[1786506317780,"contexto_pronto"],[1786506317793,"reivindicada"],[1786506384959,"executando"],[1786506384971,"resultado_entregue"],[1786506959855,"em_revisao"],[1786506959896,"concluida"]]}
{"id":"T-014","ev":[[1786504711790,null],[1786506278838,"contexto_pendente"],[1786506278863,"montando_contexto"],[1786506318105,"contexto_pronto"],[1786506318118,"reivindicada"],[1786506384989,"executando"],[1786506385002,"resultado_entregue"],[1786506959932,"em_revisao"],[1786506959957,"concluida"]]}
{"id":"T-015","ev":[[1786504711818,null],[1786506278917,"contexto_pendente"],[1786506278948,"montando_contexto"],[1786506318402,"contexto_pronto"],[1786506318414,"reivindicada"],[1786506385016,"executando"],[1786506385028,"resultado_entregue"],[1786506959990,"em_revisao"],[1786506960018,"concluida"]]}
{"id":"T-016","ev":[[1786542891127,null],[1786573688227,"contexto_pendente"],[1786573688250,"montando_contexto"],[1786573688279,"bloqueada"],[1786573688301,"cancelada"]]}
{"id":"T-017","ev":[[1786542908845,null],[1786573688355,"contexto_pendente"],[1786573688388,"montando_contexto"],[1786573688411,"bloqueada"],[1786573688440,"cancelada"]]}
{"id":"T-018","ev":[[1786542908964,null],[1786573688494,"contexto_pendente"],[1786573688528,"montando_contexto"],[1786573688550,"bloqueada"],[1786573688583,"cancelada"]]}
{"id":"T-019","ev":[[1786542928441,null],[1786573688634,"contexto_pendente"],[1786573688659,"montando_contexto"],[1786573688684,"bloqueada"],[1786573688709,"cancelada"]]}
{"id":"T-020","ev":[[1786542928561,null],[1786573688757,"contexto_pendente"],[1786573688774,"montando_contexto"],[1786573688799,"bloqueada"],[1786573688824,"cancelada"]]}
{"id":"T-021","ev":[[1786573687649,null],[1786712731977,"contexto_pendente"],[1786712920024,"montando_contexto"],[1786713186388,"contexto_pronto"],[1786713922458,"reivindicada"],[1786714208090,"executando"],[1786714215499,"resultado_entregue"],[1786715332969,"em_revisao"],[1786715938993,"em_conformidade"],[1786719933251,"concluida"]]}
{"id":"T-022","ev":[[1786573687706,null],[1786721124535,"contexto_pendente"],[1786721406951,"montando_contexto"],[1786721686333,"contexto_pronto"],[1786722530864,"reivindicada"],[1786722725989,"executando"],[1786722985929,"resultado_entregue"],[1786727140898,"em_revisao"],[1786728022813,"em_conformidade"],[1786728325490,"concluida"]]}
{"id":"T-023","ev":[[1786573687839,null],[1786729733559,"contexto_pendente"],[1786730016593,"montando_contexto"],[1786730311095,"contexto_pronto"],[1786734335251,"reivindicada"],[1786734411915,"executando"],[1786734718625,"resultado_entregue"],[1786735525060,"em_revisao"],[1786736051351,"em_conformidade"],[1786736933796,"concluida"]]}
{"id":"T-024","ev":[[1786573687946,null],[1786741534351,"contexto_pendente"],[1786741829735,"montando_contexto"],[1786742216264,"contexto_pronto"],[1786742727522,"reivindicada"],[1786743015175,"executando"],[1786743025091,"resultado_entregue"],[1786744134967,"em_revisao"],[1786744668205,"em_conformidade"],[1786748736282,"concluida"]]}
{"id":"T-025","ev":[[1786573688073,null],[1786747918272,"contexto_pendente"],[1786747918290,"montando_contexto"],[1786747918312,"bloqueada"],[1786747918338,"cancelada"]]}
{"id":"T-026","ev":[[1786573688201,null],[1786747918390,"contexto_pendente"],[1786747918412,"montando_contexto"],[1786747918431,"bloqueada"],[1786747918449,"cancelada"]]}
{"id":"T-027","ev":[[1786573688331,null],[1786747918490,"contexto_pendente"],[1786747918508,"montando_contexto"],[1786747918536,"bloqueada"],[1786747918553,"cancelada"]]}
{"id":"T-028","ev":[[1786573688472,null],[1786747918585,"contexto_pendente"],[1786747918604,"montando_contexto"],[1786747918622,"bloqueada"],[1786747918641,"cancelada"]]}
{"id":"T-029","ev":[[1786573688611,null],[1786747918684,"contexto_pendente"],[1786747918720,"montando_contexto"],[1786747918745,"bloqueada"],[1786747918763,"cancelada"]]}
{"id":"T-030","ev":[[1786573688735,null],[1786747918797,"contexto_pendente"],[1786747918820,"montando_contexto"],[1786747918842,"bloqueada"],[1786747918868,"cancelada"]]}
{"id":"T-031","ev":[[1786573688850,null],[1786747918916,"contexto_pendente"],[1786747918933,"montando_contexto"],[1786747918959,"bloqueada"],[1786747918978,"cancelada"]]}
{"id":"T-032","ev":[[1786573843820,null],[1786582939840,"contexto_pendente"],[1786582994537,"montando_contexto"],[1786583085894,"bloqueada"],[1786583809687,"contexto_pendente"],[1786583809796,"montando_contexto"],[1786583810308,"contexto_pronto"],[1786584061905,"reivindicada"],[1786584310321,"executando"],[1786584571176,"resultado_entregue"],[1786660698868,"em_revisao"],[1786661386809,"falhou"]]}
{"id":"T-033","ev":[[1786573843860,null],[1786667454840,"contexto_pendente"],[1786667813848,"montando_contexto"],[1786668065950,"contexto_pronto"],[1786670996215,"reivindicada"],[1786677822596,"executando"],[1786678454476,"resultado_entregue"],[1786711073357,"em_revisao"],[1786711075903,"em_conformidade"],[1786711076274,"concluida"]]}
{"id":"T-034","ev":[[1786573843907,null],[1786749926789,"contexto_pendente"],[1786750793940,"montando_contexto"],[1786750845940,"contexto_pronto"],[1786751323536,"reivindicada"],[1786751382288,"executando"],[1786752420282,"resultado_entregue"],[1786765985751,"em_revisao"],[1786887083087,"em_conformidade"],[1786927861194,"concluida"]]}
{"id":"T-035","ev":[[1786747918368,null],[1786751337027,"contexto_pendente"],[1786751883686,"montando_contexto"],[1786751914685,"contexto_pronto"],[1786770338587,"reivindicada"],[1786770722159,"executando"],[1786770732533,"resultado_entregue"],[1786771529893,"em_revisao"],[1786771979072,"em_conformidade"],[1786773166128,"concluida"]]}
{"id":"T-036","ev":[[1786747918472,null],[1786755189315,"contexto_pendente"],[1786755189424,"montando_contexto"],[1786766121975,"contexto_pronto"],[1786777539026,"reivindicada"],[1786777610407,"executando"],[1786777798732,"resultado_entregue"],[1786778730770,"em_revisao"],[1786779258767,"em_conformidade"],[1786780470416,"concluida"]]}
{"id":"T-037","ev":[[1786747918571,null],[1786766355999,"contexto_pendente"],[1786766356109,"montando_contexto"],[1786766489646,"contexto_pronto"],[1786784740669,"reivindicada"],[1786784855268,"executando"],[1786785141566,"resultado_entregue"],[1786785933801,"em_revisao"],[1786786685879,"em_conformidade"],[1786794791007,"concluida"]]}
{"id":"T-038","ev":[[1786747918672,null],[1786766727003,"contexto_pendente"],[1786766727109,"montando_contexto"],[1786766832177,"contexto_pronto"],[1786791959282,"reivindicada"],[1786792133480,"executando"],[1786792677188,"resultado_entregue"],[1786793133594,"em_revisao"],[1786830867191,"cancelada"]]}
{"id":"T-039","ev":[[1786747918785,null],[1786766929330,"contexto_pendente"],[1786766929451,"montando_contexto"],[1786767033933,"contexto_pronto"],[1786799144782,"reivindicada"],[1786799254647,"executando"],[1786799822069,"resultado_entregue"],[1786800334993,"em_revisao"],[1786800830134,"em_conformidade"],[1786801957648,"concluida"]]}
{"id":"T-040","ev":[[1786747918899,null],[1786767080497,"contexto_pendente"],[1786767080620,"montando_contexto"],[1786767203616,"contexto_pronto"],[1786806346377,"reivindicada"],[1786806682892,"executando"],[1786806893700,"resultado_entregue"],[1786807534881,"em_revisao"],[1786844512225,"em_conformidade"],[1786845017367,"resultado_entregue"],[1786886844652,"em_revisao"],[1786887133355,"bloqueada"],[1787141400155,"contexto_pendente"]]}
{"id":"T-041","ev":[[1786747919003,null],[1786767317253,"contexto_pendente"],[1786767317363,"montando_contexto"],[1786767448858,"contexto_pronto"],[1786813546869,"reivindicada"],[1786813653637,"executando"],[1786814266394,"resultado_entregue"],[1786814736675,"em_revisao"],[1786815533910,"em_conformidade"],[1786816531333,"concluida"]]}
{"id":"T-042","ev":[[1786811887459,null],[1786842333084,"contexto_pendente"],[1786842798617,"montando_contexto"],[1786842835281,"contexto_pronto"],[1786907975029,"reivindicada"],[1786908429422,"executando"],[1786908436793,"resultado_entregue"],[1786914505524,"em_revisao"],[1786915103365,"em_conformidade"],[1786927332535,"concluida"]]}
{"id":"T-043","ev":[[1786811887495,null],[1786849512306,"contexto_pendente"],[1786849747824,"montando_contexto"],[1786850359560,"contexto_pronto"],[1786909688613,"reivindicada"],[1786910879483,"executando"],[1786910888428,"resultado_entregue"],[1786915541733,"em_revisao"],[1786916455604,"em_conformidade"],[1786927641194,"concluida"]]}
{"id":"T-044","ev":[[1786811887540,null],[1786886841667,"contexto_pendente"],[1786887519832,"montando_contexto"],[1786888054435,"contexto_pronto"],[1786916890242,"reivindicada"],[1786917629970,"executando"],[1786917637433,"resultado_entregue"],[1786922966433,"em_revisao"],[1786923785975,"em_conformidade"],[1786927723522,"concluida"]]}
{"id":"T-045","ev":[[1786811887582,null],[1786906902379,"contexto_pendente"],[1786907246994,"montando_contexto"],[1786907498509,"contexto_pronto"],[1786924095830,"reivindicada"],[1786924758092,"executando"],[1786924769702,"resultado_entregue"],[1786926758173,"em_revisao"],[1786928795143,"em_conformidade"],[1786930093955,"resultado_entregue"],[1786935898365,"em_revisao"],[1786936031098,"bloqueada"],[1787141400195,"contexto_pendente"],[1787197732596,"montando_contexto"],[1787199313285,"contexto_pronto"],[1787199924103,"reivindicada"],[1787200419769,"executando"],[1787200429290,"resultado_entregue"],[1787201564440,"em_revisao"],[1787201667337,"em_conformidade"]]}
{"id":"T-046","ev":[[1786811887613,null],[1786931316059,"contexto_pendente"],[1787102712478,"montando_contexto"],[1787103170980,"contexto_pronto"],[1787104118858,"reivindicada"],[1787104561431,"executando"],[1787104569621,"resultado_entregue"],[1787108809194,"em_revisao"],[1787109303491,"em_conformidade"],[1787146082747,"resultado_entregue"],[1787153118197,"em_revisao"],[1787153478771,"bloqueada"],[1787181715120,"contexto_pendente"],[1787203527320,"montando_contexto"],[1787204015528,"contexto_pronto"],[1787205935028,"reivindicada"],[1787206175129,"executando"],[1787206188086,"resultado_entregue"],[1787207125762,"em_revisao"],[1787209110795,"em_conformidade"]]}
{"id":"T-047","ev":[[1786811887648,null],[1786931342901,"contexto_pendente"],[1786931478365,"montando_contexto"],[1786931726790,"bloqueada"],[1787066971533,"contexto_pendente"],[1787183331025,"montando_contexto"],[1787183656515,"contexto_pronto"],[1787187675458,"reivindicada"],[1787188213169,"executando"],[1787188222820,"resultado_entregue"],[1787189535993,"em_revisao"],[1787189984756,"em_conformidade"],[1787190770166,"concluida"]]}
{"id":"T-048","ev":[[1786811887678,null],[1786937085433,"contexto_pendente"],[1786937226576,"montando_contexto"],[1787003627599,"bloqueada"],[1787066971650,"contexto_pendente"],[1787187715815,"montando_contexto"]]}
{"id":"T-049","ev":[[1786811887710,null],[1787003447403,"contexto_pendente"],[1787111363459,"montando_contexto"],[1787112199005,"contexto_pronto"],[1787139549517,"reivindicada"],[1787140140781,"executando"],[1787140148658,"resultado_entregue"],[1787141115286,"em_revisao"],[1787141602382,"bloqueada"],[1787281996941,"contexto_pendente"]]}
{"id":"T-050","ev":[[1786812011655,null],[1786827911837,"contexto_pendente"],[1786828948934,"montando_contexto"],[1786828979627,"contexto_pronto"],[1786888147217,"reivindicada"],[1786888969078,"executando"],[1786888980556,"resultado_entregue"],[1786892906111,"em_revisao"],[1786893685843,"em_conformidade"],[1786907821955,"resultado_entregue"],[1786908282206,"em_revisao"],[1786908428111,"bloqueada"],[1787141400231,"contexto_pendente"],[1787187747589,"montando_contexto"],[1787188093661,"bloqueada"],[1787336330540,"contexto_pendente"]]}
{"id":"T-051","ev":[[1786830851831,null],[1787037901749,"contexto_pendente"],[1787038665278,"montando_contexto"],[1787038815987,"contexto_pronto"],[1787039309074,"reivindicada"],[1787039415902,"executando"],[1787039854385,"resultado_entregue"],[1787043911150,"em_revisao"],[1787044580252,"em_conformidade"],[1787045386657,"concluida"]]}
{"id":"T-052","ev":[[1786887358566,null],[1787006367595,"contexto_pendente"],[1787140125195,"montando_contexto"],[1787140473255,"bloqueada"],[1787141351644,"contexto_pendente"],[1787144726108,"montando_contexto"],[1787145495574,"contexto_pronto"],[1787147326596,"reivindicada"],[1787147953859,"executando"],[1787147966314,"resultado_entregue"],[1787151985313,"em_revisao"],[1787152821913,"bloqueada"],[1787282023701,"contexto_pendente"],[1787309906309,"montando_contexto"],[1787311569497,"contexto_pronto"],[1787315129848,"reivindicada"],[1787315814243,"executando"],[1787315833204,"resultado_entregue"],[1787317034826,"em_revisao"],[1787317332981,"bloqueada"]]}
{"id":"T-053","ev":[[1786892796122,null],[1787010543967,"contexto_pendente"],[1787195703762,"montando_contexto"],[1787196814655,"contexto_pronto"],[1787196855480,"reivindicada"],[1787199515817,"executando"],[1787199532014,"resultado_entregue"],[1787200175949,"em_revisao"],[1787202443123,"em_conformidade"]]}
{"id":"T-054","ev":[[1786908734013,null],[1787006391457,"contexto_pendente"],[1787006894420,"montando_contexto"],[1787007290573,"contexto_pronto"],[1787007954416,"reivindicada"],[1787015229704,"executando"],[1787016800958,"resultado_entregue"],[1787018330907,"em_revisao"],[1787023638437,"em_conformidade"],[1787030974147,"concluida"]]}
{"id":"T-055","ev":[[1786908734045,null],[1787088335885,"contexto_pendente"],[1787088418468,"montando_contexto"],[1787088827771,"contexto_pronto"],[1787089744109,"reivindicada"],[1787090391071,"executando"],[1787090399106,"resultado_entregue"],[1787091659870,"em_revisao"],[1787094535284,"bloqueada"],[1787141400265,"contexto_pendente"]]}
{"id":"T-056","ev":[[1786915536162,null],[1787010576093,"contexto_pendente"],[1787010925772,"montando_contexto"],[1787011449919,"contexto_pronto"],[1787016337330,"reivindicada"],[1787016825518,"executando"],[1787016833193,"resultado_entregue"],[1787022466677,"em_revisao"],[1787023076701,"em_conformidade"],[1787025177121,"resultado_entregue"],[1787029510063,"em_revisao"],[1787029588706,"em_conformidade"],[1787032519836,"resultado_entregue"],[1787032536515,"bloqueada"],[1787141400299,"contexto_pendente"]]}
{"id":"T-057","ev":[[1786925974417,null],[1787009139397,"contexto_pendente"],[1787009316657,"montando_contexto"],[1787009493323,"bloqueada"],[1787066971377,"contexto_pendente"],[1787154525371,"montando_contexto"],[1787154746963,"contexto_pronto"],[1787159150422,"reivindicada"],[1787159705213,"executando"],[1787159730719,"resultado_entregue"],[1787160638284,"em_revisao"],[1787161053859,"em_conformidade"],[1787162066609,"concluida"]]}
{"id":"T-058","ev":[[1786926375375,null],[1787036710135,"contexto_pendente"],[1787037050247,"montando_contexto"],[1787037121918,"bloqueada"],[1787141429650,"cancelada"]]}
{"id":"T-059","ev":[[1787018310162,null],[1787046513687,"contexto_pendente"],[1787215769211,"montando_contexto"],[1787216791339,"contexto_pronto"],[1787225128444,"reivindicada"],[1787225870911,"executando"],[1787225890592,"resultado_entregue"],[1787227244781,"em_revisao"],[1787227599113,"em_conformidade"]]}
{"id":"T-060","ev":[[1787018310189,null],[1787046538461,"contexto_pendente"],[1787047134202,"montando_contexto"],[1787047204617,"contexto_pronto"],[1787051110167,"reivindicada"],[1787051697018,"executando"],[1787051707420,"resultado_entregue"],[1787052587405,"em_revisao"],[1787053149717,"em_conformidade"],[1787053914654,"concluida"]]}
{"id":"T-061","ev":[[1787022398106,null],[1787058315168,"contexto_pendente"],[1787237338828,"montando_contexto"],[1787237837102,"contexto_pronto"],[1787241940274,"reivindicada"],[1787250182907,"executando"],[1787250195808,"resultado_entregue"],[1787250979106,"em_revisao"],[1787251932924,"em_conformidade"]]}
{"id":"T-062","ev":[[1787052575344,null],[1787058352431,"contexto_pendente"],[1787058565622,"montando_contexto"],[1787058818410,"contexto_pronto"],[1787059506553,"reivindicada"],[1787060025753,"executando"],[1787060033806,"resultado_entregue"],[1787061037159,"em_revisao"],[1787061684482,"em_conformidade"],[1787065733785,"resultado_entregue"],[1787066108293,"em_revisao"],[1787066483886,"bloqueada"],[1787141400335,"contexto_pendente"]]}
{"id":"T-063","ev":[[1787052575365,null],[1787066706434,"contexto_pendente"],[1787067165424,"montando_contexto"],[1787067521976,"contexto_pronto"],[1787068119987,"reivindicada"],[1787077451519,"executando"],[1787077459644,"resultado_entregue"],[1787080231354,"em_revisao"],[1787080668255,"em_conformidade"],[1787081541063,"concluida"]]}
{"id":"T-064","ev":[[1787061032339,null],[1787082545659,"contexto_pendente"],[1787244561592,"montando_contexto"],[1787245449138,"contexto_pronto"],[1787245539227,"reivindicada"],[1787246284978,"executando"],[1787246294637,"resultado_entregue"],[1787247466548,"em_revisao"],[1787248210362,"em_conformidade"]]}
{"id":"T-065","ev":[[1787080021455,null],[1787082575655,"contexto_pendente"],[1787083019231,"montando_contexto"],[1787083792427,"contexto_pronto"],[1787087145051,"reivindicada"],[1787089950368,"executando"],[1787089957960,"resultado_entregue"],[1787093581748,"em_revisao"],[1787094049328,"em_conformidade"],[1787097754291,"concluida"]]}
{"id":"T-066","ev":[[1787091629352,null],[1787095540584,"contexto_pendente"],[1787263579606,"montando_contexto"],[1787264692547,"contexto_pronto"],[1787265485731,"reivindicada"],[1787266015450,"executando"],[1787266406772,"resultado_entregue"],[1787267680053,"em_revisao"],[1787273531028,"bloqueada"],[1787282023869,"contexto_pendente"]]}
{"id":"T-067","ev":[[1787093418243,null],[1787095564436,"contexto_pendente"],[1787095786318,"montando_contexto"],[1787096373873,"contexto_pronto"],[1787101536978,"reivindicada"],[1787108894832,"executando"],[1787108904054,"resultado_entregue"],[1787110124400,"em_revisao"],[1787110916624,"bloqueada"],[1787141400379,"contexto_pendente"]]}
{"id":"T-068","ev":[[1787109998600,null],[1787111320337,"contexto_pendente"],[1787322358868,"montando_contexto"],[1787323883789,"contexto_pronto"],[1787335543103,"reivindicada"],[1787350092601,"executando"],[1787350103125,"resultado_entregue"],[1787351742340,"em_revisao"],[1787352596118,"em_conformidade"]]}
{"id":"T-069","ev":[[1787160597774,null],[1787166328227,"contexto_pendente"],[1787166456000,"montando_contexto"],[1787166951790,"contexto_pronto"],[1787167523026,"reivindicada"],[1787168309046,"executando"],[1787168319145,"resultado_entregue"],[1787169440504,"em_revisao"],[1787173656674,"em_conformidade"],[1787181384653,"concluida"]]}
{"id":"T-070","ev":[[1787160597787,null],[1787174719330,"contexto_pendente"],[1787175074453,"montando_contexto"],[1787175106816,"contexto_pronto"],[1787176128286,"reivindicada"],[1787176984134,"executando"],[1787176990454,"resultado_entregue"],[1787180173275,"em_revisao"],[1787180944852,"em_conformidade"],[1787182323206,"concluida"]]}
{"id":"T-071","ev":[[1787180114036,null],[1787181671625,"contexto_pendente"]]}
{"id":"T-072","ev":[[1787189529409,null],[1787191535280,"contexto_pendente"]]}
{"id":"T-073","ev":[[1787189529458,null],[1787191572217,"contexto_pendente"],[1787191684950,"montando_contexto"],[1787192427227,"contexto_pronto"],[1787192726252,"reivindicada"],[1787193480305,"executando"],[1787193490295,"resultado_entregue"],[1787194546649,"em_revisao"],[1787195279273,"em_conformidade"]]}
{"id":"T-074","ev":[[1787199947996,null],[1787200990282,"contexto_pendente"]]}
{"id":"T-075","ev":[[1787199948019,null],[1787201014718,"contexto_pendente"],[1787201565237,"montando_contexto"],[1787202132985,"contexto_pronto"],[1787209533359,"reivindicada"],[1787210155297,"executando"],[1787210168603,"resultado_entregue"],[1787211198071,"em_revisao"],[1787211625036,"em_conformidade"],[1787212530640,"concluida"]]}
{"id":"T-076","ev":[[1787211089631,null],[1787213135712,"contexto_pendente"],[1787213504603,"montando_contexto"],[1787213973420,"contexto_pronto"],[1787214326600,"reivindicada"],[1787218324721,"executando"],[1787218574318,"resultado_entregue"],[1787219758731,"em_revisao"],[1787220490409,"bloqueada"],[1787281978494,"contexto_pendente"]]}
{"id":"T-077","ev":[[1787211089653,null],[1787214355577,"contexto_pendente"],[1787214721221,"montando_contexto"],[1787215355531,"contexto_pronto"],[1787215735094,"reivindicada"],[1787222557646,"executando"],[1787222566904,"resultado_entregue"],[1787223676713,"em_revisao"],[1787224047303,"em_conformidade"]]}
{"id":"T-078","ev":[[1787223382866,null],[1787228730184,"contexto_pendente"]]}
{"id":"T-079","ev":[[1787227048050,null],[1787228750618,"contexto_pendente"],[1787228987279,"montando_contexto"],[1787229607178,"contexto_pronto"],[1787230135859,"reivindicada"],[1787234551525,"executando"],[1787234563177,"resultado_entregue"],[1787234979093,"em_revisao"],[1787235622641,"em_conformidade"],[1787236272731,"concluida"]]}
{"id":"T-080","ev":[[1787227048081,null],[1787230170107,"contexto_pendente"],[1787230797791,"montando_contexto"],[1787231206274,"contexto_pronto"],[1787238340062,"reivindicada"],[1787239304216,"executando"],[1787239317242,"resultado_entregue"],[1787239705079,"em_revisao"],[1787241073392,"bloqueada"],[1787281997080,"contexto_pendente"]]}
{"id":"T-081","ev":[[1787239621654,null],[1787241989275,"contexto_pendente"],[1787242145313,"montando_contexto"],[1787242790786,"contexto_pronto"],[1787243130793,"reivindicada"]]}
{"id":"T-082","ev":[[1787239621683,null],[1787243161099,"contexto_pendente"],[1787243622053,"montando_contexto"],[1787243745422,"bloqueada"]]}
{"id":"T-083","ev":[[1787247445834,null],[1787253955699,"contexto_pendente"],[1787254563653,"montando_contexto"],[1787255214030,"contexto_pronto"],[1787255342062,"reivindicada"],[1787261967712,"executando"],[1787265383007,"resultado_entregue"],[1787266574761,"em_revisao"],[1787266773547,"em_conformidade"],[1787270883219,"devolvida"],[1787283153030,"bloqueada"]]}
{"id":"T-084","ev":[[1787250628733,null],[1787255368780,"contexto_pendente"],[1787255875832,"montando_contexto"],[1787257382265,"contexto_pronto"],[1787257532060,"reivindicada"],[1787258522409,"executando"],[1787258533219,"resultado_entregue"],[1787259345414,"em_revisao"],[1787260036103,"em_conformidade"]]}
{"id":"T-085","ev":[[1787259334020,null],[1787262554969,"contexto_pendente"],[1787262642437,"montando_contexto"],[1787263266822,"contexto_pronto"],[1787263542623,"reivindicada"],[1787268538133,"executando"],[1787269036870,"resultado_entregue"],[1787270070827,"em_revisao"],[1787274489609,"bloqueada"],[1787281997299,"contexto_pendente"]]}
{"id":"T-086","ev":[[1787266463669,null],[1787276155066,"contexto_pendente"]]}
{"id":"T-087","ev":[[1787267413178,null],[1787276182086,"contexto_pendente"],[1787276351696,"montando_contexto"],[1787276851696,"contexto_pronto"],[1787276943480,"reivindicada"],[1787280302781,"executando"],[1787280313446,"resultado_entregue"],[1787282156281,"em_revisao"],[1787285494922,"em_conformidade"],[1787286637435,"concluida"]]}
{"id":"T-088","ev":[[1787269968609,null],[1787277943898,"contexto_pendente"],[1787278051179,"montando_contexto"],[1787278572442,"contexto_pronto"],[1787280368456,"reivindicada"],[1787281123320,"executando"],[1787281140250,"resultado_entregue"],[1787285385264,"em_revisao"],[1787289293138,"em_conformidade"],[1787290190045,"concluida"]]}
{"id":"T-089","ev":[[1787281890826,null],[1787284151113,"contexto_pendente"]]}
{"id":"T-090","ev":[[1787281890855,null],[1787284178841,"contexto_pendente"],[1787284991867,"montando_contexto"],[1787285053610,"contexto_pronto"],[1787309906311,"reivindicada"],[1787313415917,"executando"],[1787313423830,"resultado_entregue"],[1787314472150,"em_revisao"],[1787317607627,"em_conformidade"],[1787320340856,"devolvida"],[1787322331697,"reivindicada"],[1787329165681,"executando"],[1787329187597,"resultado_entregue"],[1787331943395,"em_revisao"],[1787332127114,"em_conformidade"],[1787334771206,"concluida"]]}
{"id":"T-091","ev":[[1787285236676,null],[1787287743952,"contexto_pendente"],[1787287871665,"montando_contexto"],[1787288317060,"contexto_pronto"],[1787309941144,"reivindicada"],[1787310906866,"executando"],[1787310917296,"resultado_entregue"],[1787311627924,"em_revisao"],[1787313010990,"em_conformidade"]]}
{"id":"T-092","ev":[[1787311621755,null],[1787318730001,"contexto_pendente"]]}
{"id":"T-093","ev":[[1787314353539,null],[1787318759708,"contexto_pendente"],[1787318901025,"montando_contexto"],[1787319596973,"contexto_pronto"],[1787321142241,"reivindicada"],[1787329215959,"executando"],[1787329224914,"resultado_entregue"],[1787330252048,"em_revisao"],[1787331019242,"em_conformidade"]]}
{"id":"T-094","ev":[[1787330133790,null],[1787333134720,"contexto_pendente"],[1787333302516,"montando_contexto"],[1787334153481,"contexto_pronto"],[1787335592271,"reivindicada"],[1787336019592,"executando"],[1787336702194,"resultado_entregue"],[1787337234385,"em_revisao"],[1787347758463,"bloqueada"]]}
{"id":"T-095","ev":[[1787336299837,null],[1787348963759,"contexto_pendente"],[1787349123560,"montando_contexto"],[1787349880212,"contexto_pronto"],[1787349944242,"reivindicada"],[1787354782741,"executando"],[1787354791691,"resultado_entregue"],[1787356967414,"em_revisao"],[1787358393907,"em_conformidade"]]}
{"id":"T-096","ev":[[1787337198472,null],[1787349983953,"contexto_pendente"],[1787350407419,"montando_contexto"],[1787351453379,"contexto_pronto"],[1787354742330,"reivindicada"]]}
{"id":"T-097","ev":[[1787337198493,null],[1787354785372,"contexto_pendente"],[1787355229342,"montando_contexto"],[1787355961246,"contexto_pronto"],[1787357144472,"reivindicada"],[1787358459666,"executando"],[1787358466386,"resultado_entregue"]]}
{"id":"T-098","ev":[[1787337466168,null]]}
{"id":"T-099","ev":[[1787337466192,null]]}
{"id":"T-100","ev":[[1787351619785,null]]}
{"id":"T-101","ev":[[1787356883801,null]]}
```

### LACUNAS DECLARADAS — o que o bundle nao supre, e por que isso nao e referencia nao resolvida

Na montagem de 2026-09-07 estas quatro linhas estavam na tabela de `Referencias nao resolvidas`.
Movi-as para ca na remontagem de 2026-10-05 porque nenhuma delas e fonte que exista e falte: sao
grandezas que nao estao em arquivo nenhum do bundle, e a tabela da ferramenta trata cada linha
como bloqueio de congelamento. A primeira linha foi **reescrita**: na versao de 2026-09-07 ela
dizia que a serie *"por definicao nao existe antes dela"*, afirmacao universal da mesma classe que
`RC-T-112-r4` achado 1 derrubou.

- **serie de `mediana_recente_horas` por instante e por `W` sobre a grade primaria de `RES-T-106`,
  para os sete `W`** — era o objeto da medicao da r1, e esta publicada **pela propria entrega**
  (`outbox/tabelas/formas.txt` e secao 3.1 da r4, congelada aqui). Antes dela, `RES-T-107` secao 8
  mede que `RES-T-106` secao 8.2 publica os valores de `A` sob essa forma e nao a serie por
  instante. Para **outra** grade e **um** `W`, `RES-T-105` (`medicao.txt` secoes 5.4 e 5.5,
  congelado aqui) publica a mesma grandeza. Esta montagem nao buscou alem dessas fontes, e por
  isso nao afirma ausencia da serie em nenhuma outra;
- **`P25` e `P75` da forma mediana com testemunha fora do instrumento** — GT1 pina `n` e media
  por instante; GT3 pina a razao `max/min` por `W` (nao `min` e `max` separadamente:
  `RC-T-112-r2` achado 4). O interior da serie fica sem testemunha externa dentro do bundle. E o
  limite que `RC-T-107` achado 2 mede sobre este par de estatisticas;
- **serie em qualquer instante posterior a `2026-08-24T12:00:00Z`** — a cadeia congelada esta
  truncada em `T_MAX` de proposito; nada nesta tarefa mede instante fora da grade pre-registrada;
- **serie de `vazao.paradas` filtrada por estado ao longo do tempo** — herdada de `RES-T-047`
  secao 5, `RES-T-072` secao 12 item 5, `RES-T-106` limitacao 4 e do bundle de T-107; nao alcanca
  o objeto de T-112.

## Portao de precedencia

Executado por `node research/ferramentas/portao-precedencia.js buscar` em 2026-09-07, sobre
`fontes-legadas/brain/REGISTRY.md` e `fontes-legadas/brain/.research/RETRACTIONS.md`
(2 arquivos varridos, os dois UTF-8). Busca por **constante e termo tecnico exato**, e nao por
tema, com a lista derivada do objetivo e do criterio de morte de `tarefa.md` — nao de uma
escolha a mao depois de ver o resultado.

**Consultas executadas, 22** (a lista efetiva, nao a pretendida; a ferramenta publica consulta
normalizada e code points de cada uma): `mediana_recente_horas`, `media_recente_horas`,
`razao interquartil`, `interquartil`, `P75/P25`, `percentil`, `quantil`, `invariancia a forma`,
`janelaRecenteDias`, `janela recente`, `amplitude`, `max/min`, `estatistica de selecao`,
`selecao de janela`, `ordenacao`, `permutacao`, `acoplamento`, `mediana`, `robusta`,
`ponto de ruptura`, `dispersao`, `disp_min`.

**Controles positivos, 2 de 2 passaram** — `dispersao::fontes-legadas/brain/REGISTRY.md` e
`disp_min::fontes-legadas/brain/.research/RETRACTIONS.md`. Controle que nao reaparece invalidaria
o negativo; os dois reapareceram, entao a receita de busca esta viva nos dois arquivos e nas duas
classes de grafia (palavra acentuada normalizada e identificador com sublinhado).

**Resultado: 7 hits, todos concentrados em 2 dos 22 termos** (`dispersao` e `disp_min`), e
**zero para os outros 20**. Os hits sao: `REGISTRY.md:150` (`C-030`, "Simpson Paradox: faixa
[0,10M] infla dispersão", CONFIRMADO), `REGISTRY.md:152` (`C-032`, "Dispersão decresce
monotonicamente com H", CONFIRMADO), `REGISTRY.md:154` e `:228` e `RETRACTIONS.md:11` (as tres
copias de `C-034` / `R-08`, "disp_min = 1-6/π² = 0.3921", RETRATADO em 16/mai por "Drift ln(x) +
confirmation bias").

**Nao ha precedencia a respeitar, e a razao e de objeto.** Os cinco enunciados sao aritmeticos
sobre a distribuicao de gaps de primos; T-112 mede a invariancia de uma estatistica de selecao de
parametro de alarme de fluxo a uma troca de forma da grandeza. Alem disso, **T-112 nao afirma
novidade cientifica e nao pede promocao de claim**: ela responde a um criterio de morte
pre-registrado sobre dois artefatos internos do proprio repositorio.

**O que o registro carrega e metodologico, e vale aqui.** `R-08` foi retratado por escolher uma
medida de dispersao que confirmava a hipotese de quem a escolheu. T-112 **nao escolhe** medida —
`Q = P75/P25` vem pre-registrada de `RES-T-107` secao 1.3 e a leitura de "mesma ordenacao" vem
fixada em `tarefa.md` por outro ator. Essa e a mitigacao estrutural desta tarefa contra aquela
anatomia, e ela e mais forte do que a de T-107, que teve de escolher a candidata.

**O negativo dos outros 20 termos e artefato da lista** (`OP-074`, `OP-093`, `OP-253`): o
denominador correto e **"zero hits para estas 22 consultas nestes 2 arquivos"**, e nunca "zero
precedentes" nem "o tema nao aparece". Ausencia de precedente nao foi estabelecida e nao prova
originalidade. `OP-093` mede que a varredura cobre unicode e ASCII mas nao LaTeX; aqui nao ha
simbolo matematico em jogo — os termos sao palavras, identificadores e uma razao escrita como
`P75/P25` —, entao a lacuna de LaTeX nao alcanca esta varredura.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 13c56b98548fcee43761749d0b469d10769fca3120ac7e868cf290211635af58 | papel integral do executor, porque bundle/papel.md e apenas ponteiro (OP-143). Versao atual (mudou desde 2026-09-07) |  |
| RES-T-112-r4 | research/tarefas/T-112/outbox/resultado.md | 0d2200ff3ea6606ef2cde33ab2389c0f6453e6c9d310c7d9d674cacdbb14c435 | A ENTREGA A CONSERTAR, congelada como estava antes desta volta: e o 'antes' que a errata cita textualmente (linhas 210 e 643 do achado 1 de RC-T-112-r4; secao 16 do achado 2). Byte-identico ao digest julgado em RC-T-112-r4. A copia de trabalho e outbox/resultado.md; esta e testemunha imutavel | montando_contexto |
| RC-T-112-r4 | research/revisoes/RC-T-112-r4-a-r4-varreu-a-classe-de-ineditismo-por-coordenadas-e-duas-af.md | 5a6d5488f13156e8e97bbaa46381f49758b5336821d33fe708512fbd8199a65f | o parecer BLOQUEANTE cujo achado 1 (duas afirmacoes de ausencia, linhas 210 e 643) e achado 2 (faixa congelada mudou um byte na linha 10) esta volta conserta; traz o menor conserto de cada um. Estado resolvida POR ROTEAMENTO, nao por conserto |  |
| research.historico.revisoes-rc-t-112-r4-a-r4-varreu-a-classe-de-ineditismo-por-coordenadas-e-duas-af | research/revisoes/RC-T-112-r4-a-r4-varreu-a-classe-de-ineditismo-por-coordenadas-e-duas-af.log.md | 577cfa229ae8c5e4c4b454369ab43b3630e14f21388b97f1f05039f48518ae43 | entrada 3: o fechamento por roteamento sob OP-582, nomeando OP-676 como sobrevivente e declarando NAO CONSERTADO |  |
| RC-T-112 | research/revisoes/RC-T-112-a-receita-de-congelamento-da-secao-1-7-nao-reproduz-o-propri.md | 403183cccc976b2345c96c4ced50e152836cb21a443c616392d0ca15f3062b9f | parecer MAIOR aberto (agente-3); achado 5 (GT3 nao e testemunha externa no regime colapsado) mora na secao 2.2 e segue nao alcancado segundo RC-T-112-r4 |  |
| research.historico.revisoes-rc-t-112-a-receita-de-congelamento-da-secao-1-7-nao-reproduz-o-propri | research/revisoes/RC-T-112-a-receita-de-congelamento-da-secao-1-7-nao-reproduz-o-propri.log.md | 8b36f16002e0928ed3def9a7201b23d2aecbfbcc65a1f99e5ed4f26093984aca | historico do parecer |  |
| RC-T-112-r2 | research/revisoes/RC-T-112-r2-a-errata-r2-conserta-os-tres-defeitos-formais-e-introduz-um-.md | 7a4b3d7b79d1a7a7b1fcee819d57ef58b25500a87f3d1a478f913576f4a75bc3 | parecer MAIOR aberto (agente-2); achado 4 (GT3 pina uma razao, nao min e max) mora na secao 2.2 e segue nao alcancado segundo RC-T-112-r4 |  |
| research.historico.revisoes-rc-t-112-r2-a-errata-r2-conserta-os-tres-defeitos-formais-e-introduz-um- | research/revisoes/RC-T-112-r2-a-errata-r2-conserta-os-tres-defeitos-formais-e-introduz-um-.log.md | 77d6f0ba8ca49732531b451e4be4e16f8943561ed51851989db2f9cd25be731a | historico do parecer |  |
| RC-T-112-r3 | research/revisoes/RC-T-112-r3-a-r3-retira-a-leitura-de-tau-b-nas-secoes-4-6-e-14-e-deixa-a.md | 978b5c11fca542dd9b2b16811fa4c2d110e8bc0f6bb3546bc4be43aeefec0bb2 | parecer MAIOR aberto (agente-2); seus achados foram alcancados pela r4 segundo RC-T-112-r4, que o executor confere e declara |  |
| research.historico.revisoes-rc-t-112-r3-a-r3-retira-a-leitura-de-tau-b-nas-secoes-4-6-e-14-e-deixa-a | research/revisoes/RC-T-112-r3-a-r3-retira-a-leitura-de-tau-b-nas-secoes-4-6-e-14-e-deixa-a.log.md | 1d78dadff6d0691b5b2413426f541212de623485fd380d731933496667138c06 | historico do parecer |  |
| OP-676 | research/oportunidades/OP-676-autoconferencia-de-errata-mede-as-frases-nomeadas-e-a-entreg.md | 4d2bcc6cdeeed2ca78f772570aaa09558f69fb43ff7163275bbf1d2f0378dc9e | aceita; a autoconferencia por frase nomeada nao mede a classe; conserto declarado e esta reentrega; fixa o vocabulario minimo de ausencia |  |
| research.historico.oportunidades-op-676-autoconferencia-de-errata-mede-as-frases-nomeadas-e-a-entreg | research/oportunidades/OP-676-autoconferencia-de-errata-mede-as-frases-nomeadas-e-a-entreg.log.md | 88062d71f03f02c94b84275c604133d4857de7f328dc8be00c500c2172c5910b | triagem de 2026-09-23 (planejador-g1): conserto e a reentrega de T-112 |  |
| OP-677 | research/oportunidades/OP-677-nenhuma-guarda-mede-a-faixa-congelada-de-um-pre-registro-em-.md | a1d71a776a2e9978541bb16bb416cac1d66bc60aa5847892971d35f3f6fa1e25 | aceita; a faixa congelada mudou de sha256 por um byte de atualizado_em; a errata pontual da secao 16 vai nesta reentrega, a guarda e outra tarefa |  |
| research.historico.oportunidades-op-677-nenhuma-guarda-mede-a-faixa-congelada-de-um-pre-registro-em- | research/oportunidades/OP-677-nenhuma-guarda-mede-a-faixa-congelada-de-um-pre-registro-em-.log.md | 757ccb11483febbbda348a3964a8a38ec77bac33de0f43d93128621eda003bae | triagem de 2026-09-23 |  |
| medicao.txt (T-105) | research/tarefas/T-105/outbox/tabelas/medicao.txt | 621c8570ef60b9867930cf2353b0769192053c449a10470e0a1bc6a8a44c3827 | O CONTRAEXEMPLO do achado 1 de RC-T-112-r4: secao 5.4 (linha 276) e secao 5.5 (linhas 296-300) publicam a coluna 'rec2d mediana', mediana_recente_horas por instante para W=2d sobre os oito pontos de RES-T-047. T-105 concluida: imutavel |  |
| varredura-estados.js (T-105) | research/tarefas/T-105/outbox/codigo/varredura-estados.js | 88994fcb81ad7f7d8a9ba25960aacd87f99917d25f61cedf2c9b79e1edc1cf84 | o emissor da coluna: linha 524 imprime j.mediana_recente_horas com j = c.janela[W]; prova que a coluna e literalmente a grandeza. LEITURA, nao programa. T-105 concluida: imutavel |  |
| RES-T-107 | research/tarefas/T-107/outbox/resultado.md | 18d20c673d84d3e65ccf0f4b448152ab630007c00ef13f95b8b03b668c5d6c19 | a fonte da ordenacao de referencia do criterio de morte: secao 3.2 publica Q sob a forma media na grade primaria e o vetor de postos [5,4,1,2,7,6,3]; secao 1.3 define Q e o quantil tipo 7; secao 1.6 define as tres leituras de ordenacao; secao 4 mede a invariancia de Q ao minimo por regime de m; secao 8 e a limitacao que criou T-112. T-107 esta concluida: artefato imutavel |  |
| RC-T-107 | research/revisoes/RC-T-107-a-diferenca-de-ordenacao-da-grade-primaria-vem-inteira-do-re.md | ef6d7d246fc7de16a4260b3c50406e68ec2a4976f8f6c8cac401c9a44b32e50b | parecer MAIOR e ABERTO contra a entrega que fornece a ordenacao de referencia. Achado 1 mede que a diferenca de ordenacao da grade primaria vem inteira do regime m<=4, e a troca de forma NAO muda m; achado 2 e a instancia medida de OP-447 sobre este exato par (A, Q); a secao 'O que nao caiu' reproduz a aritmetica inteira por implementacao independente em Python e e o que sustenta o numero de referencia |  |
| RES-T-106 | research/tarefas/T-106/outbox/resultado.md | 06d691cc5c8f002d98e2e76002e089a7c197ed3386b64b17ce523190fe8a7e3a | secao 1.3.2 fixa a grade primaria; secao 1.4 define A, o criterio C e a guarda de 3 instantes que o executor herda; secao 1.6 define o tratamento primario top-1 movel; secao 4 e o GT2; secao 7.1 e o mecanismo candidato da inversao; secao 8.2 e o GT3, a publicacao de A sob a forma mediana. Mudou desde 2026-09-07 (secao 3 reescrita e secao 13, errata de 2026-10-02). T-106 esta falhou | falhou |
| RC-T-106 | research/revisoes/RC-T-106-o-veredito-falha-por-falta-de-dado-e-negado-pela-propria-ent.md | 04b8e27d70e99ad49a1027ebff9be8844093be728e0b38a5c793f39ad8e6ef00 | segunda testemunha do GT3: e o parecer em que agente-1 reproduziu a tabela de A sob as duas formas rodando replay.js de forma independente. Achado 3 e a obrigacao de marcar W=0,5d em toda tabela. Estado resolvida |  |
| replay.js (T-106) | research/tarefas/T-106/outbox/codigo/replay.js | dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a | O INSTRUMENTO da r1. Devolve mediana_recente_horas no mesmo objeto janela que media_recente_horas. Unico require relativo e preguicoso (dentro de carregarCadeias). Digest identico ao pino de 2026-08-26 e ao de 2026-09-07. T-106 esta falhou | falhou |
| varredura_w.txt (T-106) | research/tarefas/T-106/outbox/tabelas/varredura_w.txt | cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12 | GT1: a serie publicada de n e media_recente_horas por instante e por W, grade primaria, top-1 movel. Digest identico ao pino de 2026-08-26, forma LF por OP-437. T-106 esta falhou | falhou |
| estatistica.js (T-107) | research/tarefas/T-107/outbox/codigo/estatistica.js | 4c9da06cbd871d56f485155b21bd8e2dc6324f3457ef2fb09129518bec748650 | A FORMULA: quantil tipo 7, razaoInterquartil, amplitude, postos (posto minimo em empate) e vetorDePostos. T-107 concluida: imutavel |  |
| ordenacoes.txt (T-107) | research/tarefas/T-107/outbox/tabelas/ordenacoes.txt | c57e20cfae7fcc3bb61e004ddf5b13a6294d0218228ffce7d497089fa104afe1 | a saida tabelada de estatistica.js, com A, Q e os vetores de posto das tres grades sob a forma media. T-107 concluida: imutavel |  |
| OP-373 | research/oportunidades/OP-373-a-escolha-de-janelarecentedias-inverte-sob-a-forma-mediana-d.md | ebf3be758b6c3e44e9b25dca54be6077f088ef02dc814c2631361cac25b4ddc0 | a afirmacao de acoplamento que o criterio de morte de T-112 testa, com a tabela de A sob as duas formas. Estado encerrada desde 2026-09-01 |  |
| OP-371 | research/oportunidades/OP-371-o-disparo-vivo-de-gargalo-espera-recente-e-um-lote-de-destra.md | 4e417448f1aae5b3111bfd306ea8101ea077c80618c401d54e961e1070396b6d | a oportunidade ACEITA que gatilha a precondicao NAO RECALIBRAR W; nota do planejador de 2026-10-02 (saida 2 aplicada ao vivo, encerramento formal pendente). Destinatario real do resultado de T-112 |  |
| research.ferramentas.retrospectiva | research/ferramentas/retrospectiva.js | 58f89ff4229962fae59431cae548193f4da52a3bf5f763bee4f553f38479b6b8 | LEITURA, nao alvo e nao programa: LIMIARES, medirVazao e o comentario de janelaRecenteDias (linha 100: NAO RECALIBRAR W enquanto OP-371 nao estiver encerrada). NAO carregavel: OP-394, require relativos fora do bundle |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/*/eventos/ (serie inteira) | a fonte que carregarCadeias le. Excluida em bloco porque congelar a arvore bruta passa do teto (medido em 2026-09-07: 1.788 arquivos, 3.434.298 B). SUPRIDA por transcricao da projecao (at, estado_destino) truncada em T_MAX = 2026-08-24T12:00:00Z, nas Instrucoes, sha256 9366cc84dbbc6210081f7bc01d463b70e0b3bc6710d1bb6ffc6371331b17f8bd. Nesta volta o experimento nao se refaz; o bloco fica para que os scripts existentes da outbox possam ser re-rodados |
| research/tarefas/T-112/outbox/codigo/ (invariancia-forma.js, errata-r2.js, errata-r3.js, errata-r4.js) e research/tarefas/T-112/outbox/tabelas/formas.txt | a propria outbox do executor, nao fonte: ficam byte a byte (Instrucoes, remontagem item 1) e sao lidos e rodados no lugar. Nao congelados para nao servir dois exemplares do mesmo arquivo; resultado.md e a excecao porque e o 'antes' que a errata cita |
| research/tarefas/T-112/outbox/propostas.md | canal de propostas da propria tarefa, 4/4 decididas por agente-3 segundo RC-T-112-r4; lido no lugar |
| research/tarefas/T-105/outbox/resultado.md, propostas.md, codigo/reentrega.js, tabelas/reentrega.txt, e research/tarefas/T-105/bundle/ | o resto da entrega de T-105. O achado 1 de RC-T-112-r4 precisa so da coluna publicada (medicao.txt) e do emissor dela (varredura-estados.js). OP-836 e OP-837 (chegaram nesta ordem) tratam a reentrega de T-105 e as contagens de travessias, que nao tocam a coluna rec2d mediana nem T-112 |
| research/revisoes/RC-T-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0.md e seu .log.md | o parecer que propos a forma mediana. Fora do objeto desta volta (errata de texto); o estado e o destinatario que sobrou (OP-371) estao nas Instrucoes de 2026-09-07 abaixo, e OP-371 esta congelada |
| RES-T-072 (research/tarefas/T-072/outbox/resultado.md) e RES-T-047 (research/tarefas/T-047/outbox/resultado.md) | segunda grade do criterio de morte de T-107, fora do criterio de morte de T-112 |
| research/projecoes/ (retrospectiva-*.md, serie inteira presente no disco) | exclusao EM BLOCO da serie inteira: nenhuma projecao e fonte desta errata; RC-T-106 e RC-T-107 item 5 registram busca literal com zero ocorrencias de media_recente_horas e mediana_recente_horas em projecoes, nas datas deles |
| research/tarefas/T-106/bundle/, research/tarefas/T-107/bundle/ | copias congeladas mais antigas das mesmas fontes; servir duas versoes do mesmo arquivo no mesmo bundle e proibido |
| bundle de 2026-09-07 de T-112 | movido para o scratchpad do ator antes desta remontagem; substituido por este. Suas duas frases de ausencia estao citadas e corrigidas nas Instrucoes |
| research/oportunidades/OP-582, OP-631, OP-656 | OP-582 e a porta sob a qual RC-T-112-r4 fechou por roteamento; OP-631 e OP-656 sao vizinhas citadas por RC-T-112-r4 como nao duplicadas. Nenhuma muda o que esta volta escreve; o parecer congelado as resume |
| research/oportunidades/OP-138, OP-143, OP-179, OP-367, OP-394, OP-437, OP-440, OP-447, OP-522 | achados de processo resumidos nas Instrucoes de 2026-09-07 com o que o executor precisa fazer; nenhum muda o objeto desta errata |
| research/oportunidades/OP-786, OP-826, OP-829, OP-830, OP-832, OP-833, OP-834, OP-835, OP-836, OP-837 | chegaram na ordem de despertar de 2026-10-05 por papel_alvo ou por citar ferramenta/artefato; lidos os titulos, nenhum trata de T-112, da serie mediana_recente_horas da grade primaria nem da faixa congelada. OP-832 e regra de montagem (origem_estado=falhou), aplicada nas tres linhas de T-106 |
| historico git dos quatro commits da linhagem (2dea3720, 66c15285, ee212397, b6c04818) | fora do bundle por natureza; o que a errata precisa dele (sha256 da faixa e da faixa sem atualizado_em em cada commit) foi medido nesta montagem e transcrito nas Instrucoes com o comando |
| research/ferramentas/tarefas.js | require relativo de retrospectiva.js (e, para tarefas.js, o require preguicoso de carregarCadeias em replay.js). Excluido porque retrospectiva.js entra como LEITURA e nao como programa, e vazaoAsOf nao o toca; congelar tarefas.js abriria a porta para varrer o ledger vivo na etapa 1 |
| research/ferramentas/metadata.js | require relativo de retrospectiva.js (e, para tarefas.js, o require preguicoso de carregarCadeias em replay.js). Excluido porque retrospectiva.js entra como LEITURA e nao como programa, e vazaoAsOf nao o toca; congelar tarefas.js abriria a porta para varrer o ledger vivo na etapa 1 |
| research/ferramentas/revisao-critica.js | require relativo de retrospectiva.js (e, para tarefas.js, o require preguicoso de carregarCadeias em replay.js). Excluido porque retrospectiva.js entra como LEITURA e nao como programa, e vazaoAsOf nao o toca; congelar tarefas.js abriria a porta para varrer o ledger vivo na etapa 1 |
| research/ferramentas/labs.js | require relativo de retrospectiva.js (e, para tarefas.js, o require preguicoso de carregarCadeias em replay.js). Excluido porque retrospectiva.js entra como LEITURA e nao como programa, e vazaoAsOf nao o toca; congelar tarefas.js abriria a porta para varrer o ledger vivo na etapa 1 |
| research/ferramentas/oportunidades.js | require relativo de retrospectiva.js (e, para tarefas.js, o require preguicoso de carregarCadeias em replay.js). Excluido porque retrospectiva.js entra como LEITURA e nao como programa, e vazaoAsOf nao o toca; congelar tarefas.js abriria a porta para varrer o ledger vivo na etapa 1 |
| research/migracao/propriedade.md | lido para validar a montagem, nao fonte desta tarefa |
| fontes-legadas/ | nenhuma fonte legada e necessaria a uma errata de texto sobre estatistica de alarme de fluxo; a varredura de precedencia de 2026-09-07 esta na secao propria |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
