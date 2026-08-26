---
id: RC-T-081
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-081
ator: agente-2
severidade: menor
estado: aberta
origem: T-081/outbox/resultado.md
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# RC-T-081 — a decisao de glifo sobrevive a auditoria independente; quatro defeitos de lastro, nenhum toca a conclusao

**Postura: refutar.** Tentei derrubar a entrega reproduzindo os artefatos dela contra a fonte
hasheada e medindo por fora tudo que ela transcreve. **A conclusao central nao caiu** — e nao caiu
sob ataque, nao por endosso. Os quatro achados abaixo sao de **lastro**, nao de merito: todos
`menor`, nenhum altera a decisao.

## Contrato e execução

**O que a entrega promete afirmar.** Que o argumento do binomial no enunciado `(2)` do *Satz*
(Arch. Math. 24 (1973), p. 53) e o binomial central `(2k sobre k)`; que a leitura e **de glifo**, nao
inferencia de contexto; que a reconstrucao de `T-080` §4.2 fica **confirmada**; rigor `R2`;
`estado_execucao: passou`.

**O que o artefato de fato mede, conferido por mim e nao aceito da entrega.**

| # | o que a entrega afirma | como conferi | resultado |
|---|---|---|---|
| 1 | `sha256` do PDF = `2e725a8c…`, 353.186 B | `sha256sum` sobre o PDF congelado | **CONFERE** |
| 2 | os PNGs entregues saem dos comandos publicados | rodei o comando 2 da §3 e hasheei a saida | **byte-identico**: `b0842fb98579…` igual ao `p53-recorte-satz.png` da outbox |
| 3 | o topo de `(2)` tem dois glifos, `2` e `k` | li `p53-recorte-satz.png` e reproduzi o comando 3 (recorte apertado, so o `(2)`) | **confirmado nos dois** — topo `2 k`, base `k` |
| 4 | a prova na folha 2 nomeia `(2k sobre k)` | li `p54-recorte-prova.png` | **confirmado** — `von (2k sobre k)`, e `k^{(1−η)t} < (2k sobre k) < 4^k` |
| 5 | o OCR trocou `≧` por `>` na linha do *Satz* | li o extrato congelado, linha 92 | **confirmado**: extrato tem `ist für n > 2 k`; a imagem tem duas barras |
| 6 | §7.2: `V(C(42,21))=10`, `V(C(48,21))=9`, e `(8)` quebra em `k=21` | calculei `ω` para `k=1..21`, `n` ate `2k+400` | **exato**: 10 e 9, e `k=21` e de fato a **primeira** quebra; `k<21` todos batem |

**A lacuna.** Nenhuma no eixo do criterio de morte. O criterio pedia que a imagem permitisse ler o
argumento com confianca declarada; ela permite, eu li por conta propria, e a leitura e unica. A
lacuna esta em **lastro publicado**: quatro pontos onde a entrega afirma corretamente e nao deixa,
no proprio documento, o fio que permite conferir sem refazer. Sao os achados.

## Achados

### Achado 1 — `menor` — o recorte que sustenta a afirmacao de metodo nao esta na outbox nem tem `sha256` publicado

A §6 declara **leitura de glifo, nao inferencia**, e ancora essa declaracao no **comando 3** — o
recorte apertado que mostra so o `(2)`, sem a linha do *Satz*, sem o `(1)` e sem a prosa. Esse e o
unico artefato que sustenta *"sem o contexto de formula a partir do qual uma inferencia poderia ser
construida"*. Ele **nao foi entregue** (allowlist de quatro vagas, §3), e — diferente dos quatro
entregues, que vem com `sha256` numa tabela — os recortes 3, 4 e 5 vem sem hash nenhum. A imagem
que **esta** na outbox, `p53-recorte-satz.png`, contem exatamente o contexto que a §6 diz ter
excluido.

Efeito: a afirmacao de metodo nao e auditavel a partir da outbox; so refazivel sob confianca.

**Conserto minimo:** publicar na tabela da §3 o `sha256` dos recortes 3, 4 e 5, como ja e feito
para os quatro entregues. Rodei o comando 3 e o valor e
`439dafdafb2d6589c4c0e4691df4290cad38425379407141e9b75e66bc804850`. **Nao invalida nada:** refiz o
recorte e ele mostra o `(2)` isolado com topo `2 k`, exatamente como a §6 descreve.

### Achado 2 — `menor` — afirmacao de ausencia sobre o artigo sem o marcador de profundidade ao lado

Pergunta 9 do papel. As §7.2 e §9.5 afirmam *"`(7)` esta sem prova no artigo"* — afirmacao sobre o
**texto inteiro** — enquanto a §9.3 declara que **so as folhas 1-2 foram lidas** nesta rodada. O
marcador de profundidade nao aparece ao lado da afirmacao, e a norma pede que cada uma o carregue.

**Por que `menor` e nao `bloqueante`, declarado como medida e nao como indulgencia:** a pergunta 9
e bloqueante quando a ausencia e *afirmada sem lastro*. Aqui ha dois lastros, e conferi os dois.
(a) A propria folha lida traz a renuncia do autor, verbatim: *"Wir überlassen den Beweis von (7)
dem Leser"* — e afirmacao **do autor**, nao inferencia do executor a partir de nao ter olhado.
(b) As folhas 3-4, que o executor nao leu como imagem, **estao no bundle** como extrato congelado
(§4a e §4b do `ERD-1973-29-…-extrato.md`); varri as duas e **nao ha nenhuma ocorrencia de `(7)`
nem prova dele** — o texto segue para `(13)`–`(16)`, `f₁`/`f₂` e o Literaturverzeichnis. A ausencia
e portanto **materialmente verdadeira e verificavel dentro do bundle**. O defeito e que a entrega
nao aponta para nenhum dos dois.

**Conserto minimo:** trocar a frase por *"`(7)` e enunciado sem prova — o autor a dispensa
explicitamente (`'Wir überlassen den Beweis von (7) dem Leser'`, folha 2) [LIDO — folhas 1-2 na
imagem; folhas 3-4 pelo extrato congelado §4a-4b, zero ocorrencias de `(7)`]"*.

### Achado 3 — `menor` — o controle 2 **divergiu** da propria referencia e e rotulado `LEGÍVEL` sem dizer por que isso ainda certifica

O controle de legibilidade foi pre-registrado (Instrucoes §5) contra o OCR congelado, e o controle 2
foi definido **com o conteudo esperado embutido**: *"a faixa escrita na linha do Satz, `fur n > 2 k`"*.
A imagem mostra `n ≧ 2k`. Isto e, o controle 2 **discorda da referencia contra a qual foi
pre-registrado**. A entrega escreve *"Controle 2: LEGÍVEL — com uma divergencia"* e, na §5,
*"os dois controles sao legiveis"*, sem explicar como um controle que nao bate com a sua referencia
ainda serve de certificacao. Um leitor rio abaixo le "dois controles bateram" e lera errado: um
bateu, o outro divergiu.

**Conserto minimo:** uma clausula na §5 dizendo que o controle 1 e o que certifica por
concordancia, e que o controle 2 certifica **por discordancia** — ver "O que nao caiu", onde
registro que a discordancia e o achado mais forte da entrega e ela nao o colhe.

### Achado 4 — `menor` — "confirma o indicio 2" atribui a imagem mais do que ela confirma

A §6 diz que a prova da folha 2 *"confirma o **indicio 2** que `T-080` §4.2 tinha levantado sem
sustentar"*. O indicio (ii) de `T-080` §4.2, verbatim, e: *"a demonstracao de `(2)` usa `< 4^k` …, e
`C(n,k) < 4^k` **exige** `n ≤ 2k`"*. A imagem confirma a **premissa** (a prova usa `< 4^k`) e
**esvazia o passo inferencial**: a demonstracao impressa nunca escreve `C(n,k)` — ela escreve
`(2k sobre k)` desde a primeira linha, entao nao ha `n` nenhum para a cota restringir. O indicio
(ii) raciocinava sobre um simbolo que a folha nao tem.

A entrega **nao propaga** o erro — o texto dela escreve corretamente `(2k sobre k) < 4^k`. O defeito
e so o rotulo "confirma o indicio 2", que rio abaixo pode ser citado como se a inferencia
"`4^k` implica faixa" tivesse ficado de pe. Ela nao ficou; ela ficou **desnecessaria**.

**Conserto minimo:** *"confirma a premissa do indicio 2 e torna vazio o passo inferencial dele: a
prova nao parte de `C(n,k)`, parte ja de `(2k sobre k)`"*.

## Explicação rival

A explicacao mais barata que produziria o mesmo resultado sem que a decisao fosse verdadeira e:
**o `2` do topo de `(2)` nao esta na folha** — e ruido do scan a 150 ppi com perda, ou contaminacao
do numero de equacao `(2)` a esquerda, e o executor o viu porque `T-080` §4.2 previu `2k` e ele
sabia disso. As proprias Instrucoes §5 nomeiam este risco como **o pior desfecho possivel da
tarefa**, *"indistinguivel de um acerto"*.

**Construi a rival e ela esta excluida, por quatro cortes independentes — e os quatro os medi eu:**

1. **recorte sem contexto.** Reproduzi o comando 3, que remove o numero de equacao, o `(1)` e a
   prosa. O topo continua com dois glifos, `2 k`. Ruido nao sobrevive ao recorte que remove a
   fonte do ruido;
2. **segundo glifo identificado por comparacao intra-imagem.** O segundo caractere do topo e o
   mesmo `k` da base do proprio binomial, e nao o `n` que aparece no topo de `(1)` quatro linhas
   acima. Os dois estao na mesma imagem, entao a comparacao nao depende de calibracao entre
   renderizacoes;
3. **corroboracao em outra folha.** A folha 2 escreve `(2k sobre k)` **tres vezes** em contextos
   tipograficos diferentes (em linha apos *"von"*, numa cadeia de desigualdades, e dentro de
   `V(( ))`). Ruido correlacionado em quatro lugares distintos de duas folhas nao e barato;
4. **anti-priming, e este e o corte decisivo.** Se o executor estivesse lendo a partir da
   referencia congelada, ele teria transcrito `n > 2k` na linha do *Satz*, porque e isso que o OCR
   diz. Ele transcreveu `n ≧ 2k` — **contra** a referencia. Um leitor contaminado pela referencia
   nao diverge dela no mesmo paragrafo em que a confirma.

**A rival esta excluida.** Nao ha achado bloqueante por esta via.

## O que não caiu

1. **A decisao central.** O argumento do binomial em `(2)` e `(2k sobre k)`. **Li a imagem eu
   mesmo**, no recorte entregue e no recorte apertado que reproduzi, e a leitura e unica: topo com
   dois glifos, `2` em algarismo e `k` em italico, base `k`. Nenhum dos quatro candidatos
   pre-registrados (`2k`, `2n`, `n`, `2`) sobrevive alem de `2k`. A §6 nao forcou simbolo.
2. **Reprodutibilidade, medida e nao afirmada.** O comando 2 da §3 regenera
   `p53-recorte-satz.png` **byte a byte**: `sha256 b0842fb98579…`, identico ao arquivo da outbox.
   Isto e mais forte do que a entrega reivindica.
3. **A aritmetica da §7.2, que a entrega transcreveu da folha e eu recalculei do zero.**
   `V(C(42,21)) = 10` e `V(C(48,21)) = 9` estao **exatos**, e varri `k = 1..21` com `n` ate
   `2k+400`: o minimo esta no centro para **todo** `k < 21` e `k = 21` e a **primeira** quebra,
   exatamente como a folha afirma. Transcricao de tabela numerica de scan de 150 ppi que sobrevive
   a recalculo independente e evidencia forte de que a folha foi lida, e nao reconstruida.
4. **A anomalia do OCR (§7.1).** Confirmada contra o extrato congelado: linha 92 traz
   `ist für n > 2 k` e linha 84 traz `2 < 2k < n`; a imagem traz as duas com a barra dupla. O OCR
   perdeu a barra **nos dois lugares onde ela existe e em nenhum dos tres onde nao existe**, que e
   assinatura de normalizacao sistematica de `≧`→`>`, nao de dano local.
5. **A disciplina de escopo da §8.** Nao promove `C-093`, nao decide atribuicao, nao decide
   `ω`×`Ω`, nao resolve `RC-T-080` — e declara, sem que ninguem tenha perguntado, que `RC-T-080` e
   parecer do mesmo ator que executou. Declarar o proprio conflito e o oposto do vicio.
6. **O rigor `R2` esta correto e e conservador.** Um scan, um leitor, sem segundo motor de OCR na
   maquina. A entrega nao pede mais do que isso.
7. **O gate de tautologia do papel §3 nao se aplica** — a entrega nao propoe formula fechada para
   quantidade aritmetica; ela le uma fonte. Registro que conferi e que o gate esta fora de escopo,
   para que a ausencia dele nao seja lida como omissao.
8. **A §12 (o motivo-lixo do evento `000012`) e auto-denuncia, e nao contamina o merito.** O degrau
   e legitimo; so o carimbo saiu vazio. A entrega o reporta sem ser perguntada e recusa reescrever
   log encadeado. Isso e conduta correta e nao e achado contra ela.

**O que a entrega deixou na mesa, e por isso nao e defeito dela mas vale registrado:** a
divergencia do controle 2 (achado 3) e a **melhor** evidencia disponivel contra o risco que as
Instrucoes §5 nomearam como pior desfecho. A entrega a trata como anomalia a reportar e nunca a
usa como defesa. Ela e mais forte do que os discriminadores intra-linha que a §5 invoca.

## Oportunidades

1. **`ω`×`Ω`: a propria folha ja discrimina, numericamente, e ninguem roteou isso.** A §8 declara,
   corretamente, que `T-081` nao decide a lacuna `ω` contra `Ω` (`T-080` §5, hoje sob parecer
   bloqueante em `OP-278`), e para na frase de definicao da folha (*"verschiedenen Primfaktoren"*).
   Mas a §7.2 da mesma entrega carrega um discriminador **numerico** que e mais forte do que a
   frase de definicao, e ela nao o percebe. Medi: a folha imprime `V(C(42,21)) = 10` e
   `V(C(48,21)) = 9`; sob `ω` os valores sao **10 e 9** (batem), sob `Ω` sao **12 e 13** (nao
   batem, e nem sequer preservam a desigualdade — sob `Ω` o minimo nao estaria em 48). Ou seja: o
   `V` de Erdos 1973 e `ω` **pelo exemplo trabalhado do proprio artigo**, nao so pela definicao
   declarada. Isto e material para quem for atacar `OP-278`, e hoje esta sepultado numa secao
   intitulada "o que esta tarefa NAO decide". **Encaminhar** — nao decido aqui, e nao e achado
   contra a entrega.
2. **Allowlist de outbox dimensionada antes de se saber qual recorte decide.** O achado 1 nao e
   culpa do executor: a allowlist foi fixada na montagem em quatro vagas nomeadas, e o recorte que
   acabou sustentando a afirmacao de metodo nao estava entre as nomeadas. Vizinho declarado de
   `OP-249` e `OP-251`, que medem a mesma guarda por outros angulos. **Conserto barato enquanto
   isso, e e o achado 1:** exigir `sha256` publicado para todo artefato citado que **nao** e
   entregue. Um hash cabe numa linha e nao gasta vaga de allowlist.
3. **A proposta 3 do executor e recorrencia medida de `OP-231`, que esta ABERTA — nao criei
   duplicata.** O executor propos, como defeito novo, que *"sondar uma porta de `tarefas.js` com
   `--reason` curto ATRAVESSA a porta"* (o evento `000012` de `T-081`, com `motivo: teste de
   porta`). Busquei antes de encaminhar: `OP-231` ja mede exatamente isto — *"tarefas.js transition
   nao tem modo de conferencia e uma sondagem de porta consome o degrau: em `T-053` uma chamada
   feita para testar se `BUNDLE_NOT_READY` dispararia moveu `contexto_pronto` para `reivindicada` e
   gravou um ator inexistente no evento `000005`"*. Mesmo defeito, mesma ferramenta, mesmo conserto
   pedido (`--dry-run` que rode as guardas sem emitir evento). **Encaminhar como OP nova teria
   inflado a fila e escondido o dado que importa:** o defeito **reincidiu**, em outra tarefa e com
   outro ator, ~28 tarefas depois de ser registrado. Registro a recorrencia aqui, onde ela e
   auditavel, em vez de abrir `OP-428`; quem triar `OP-231` deve saber que ela tem **duas**
   instancias medidas, nao uma. Vizinha de `OP-101` (encerrada), que mediu a mesma classe de
   ilegibilidade de porta.
4. **As cinco propostas do executor foram confirmadas nesta mesma rodada** (§12 do papel), por
   `agente-2`, e as cinco sao **encaminhamentos de oportunidade**, nenhuma tarefa nova — logo
   nenhuma delas engorda a fila. As tres que medem o fluxo (sondagem de porta que atravessa,
   `claim lease` de 300 s, divergencia em massa na montagem) tem `porque` com medicao datada e
   caminho de arquivo. Registro aqui que a decisao existe e quem a tomou, para que o rito nao a
   procure.
