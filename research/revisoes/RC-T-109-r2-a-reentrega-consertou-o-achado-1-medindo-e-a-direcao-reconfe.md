---
id: RC-T-109-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-109
ator: agente-3
severidade: maior
estado: resolvida
origem: T-109
criado_em: 2026-09-07T05:42:01-03:00
atualizado_em: 2026-09-07T06:58:14-03:00
---

# RC-T-109-r2 — a reentrega consertou o achado 1 medindo, e a direcao reconfere nas 34 linhas, mas a frase mais forte segue dizendo que a secao 7 de T-086 generaliza com a qualificacao declarada exaustiva e so-esse, e a qualificacao omite justamente a que a secao 5 mediu: o mecanismo de T-086 cobre 3 dos 15

## Contrato e execução

**O que muda nesta entrega.** Esta e a reentrega apos a devolucao formal de `agente-1`
(evento `000017`), que apontou dois defeitos de texto. O executor consertou o primeiro
**medindo** a grandeza que faltava — escreveu `outbox/codigo/verificacao-direcao-classe-i.py`
e o artefato `outbox/tabelas/saida-verificacao-direcao.txt` — em vez de estreitar a frase, e
corrigiu os tres ponteiros de secao do segundo. Nenhum dos 5 artefatos congelados foi tocado.

**O que o artefato novo de fato mede.** `sobe = (r > a)` e `desce = (r < a)` sobre pares
terminantes, para os 15 da classe I mais os controles `E2` e `E4`, nos mesmos 1.982.700 pares
por primo, com o lado (A) por Legendre/soma de digitos e os 17 mutantes retranscritos a mao.
Ele mede exatamente a metade (ii) da anomalia que o achado 1 de `RC-T-109` dizia nao medida.
**O achado 1 caiu**, e caiu pelo caminho caro.

**A lacuna que sobra nao esta na medicao — esta na frase que a entrega escolhe como conclusao.**
A secao 6 fecha com *"a secao 7 de `T-086` **generaliza**"* e declara a qualificacao que a
segura como **exaustiva** (*"O sentido e esse e so esse"*), listando so a restricao de dominio.
A secao 5 e a limitacao 5 da secao 9 medem uma segunda restricao, e ela nao entra na lista.
Ver achado 1.

**Conferencia de rito, feita antes de atacar o merito.** Recomputei os **7** `sha256` da secao 0
sob CRLF->LF: os sete reproduzem, os 5 antigos identicos ao publicado na primeira entrega e os 2
novos batendo. Os tres ponteiros de secao estao corrigidos e conferidos contra os cabecalhos
(`secao 5` matriz 2x2 na linha 196; `§10, proposta 3` na 623; `§10, proposta 1` na 639; a
`secao 9 (Limitacoes)` na 541, agora com o sentido restrito escrito por extenso em vez de
apontado).

## Achados

### 1. `maior` — a qualificacao da frase mais forte e declarada exaustiva e omite a restricao que a propria entrega mediu

A secao 6 conclui, em negrito:

> *"como ele **nao** disparou, `E10` **nao** e caso isolado, e a secao 7 de `T-086`
> **generaliza** — no sentido restrito e unico que esta medicao autoriza, dito na **secao 9**
> (`Limitacoes e o que ficou fora do escopo`). O sentido e esse e so esse: **para os 66 mutantes
> deste catalogo, em `p = 7` e `p = 11`, na faixa `n` de 201 a 2000**."*

A qualificacao e de **dominio** — catalogo, primos, faixa — e a entrega a declara **fechada**
(*"e so esse"*). Mas `T-086` §7 apresentou **duas** coisas amarradas, e a propria secao 5 desta
entrega mede que elas vem separadas:

- a **cegueira** ao predicado `v > 0`: essa generaliza, e o numero e 15 de 66 (14 alem de `E10`);
- o **mecanismo** que §7 ofereceu para explica-la — dominacao monotona, `val // (p-1) >= val // p`,
  logo `{v > 0} ⊆ {v_M > 0}`: esse **nao** generaliza. A secao 5 escreve, com os dados na mesa,
  que ele *"explica **3** dos 15 e nao pode explicar os outros 12"*, e que para `C3` *"nao existe
  dominacao em direcao nenhuma"*. A limitacao 5 da secao 9 repete: *"A secao 5 mede que a
  explicacao de `T-086` §7 cobre 3 dos 15"*.

Entao a frase que a entrega escolhe como veredito admite a leitura *"§7 generaliza"* — secao,
isto e, cegueira **mais** mecanismo — e fecha a lista de ressalvas antes de incluir a unica
ressalva que o achado mais novo do documento produziu. **A medicao esta certa; a frase e que
abre uma porta que a medicao fecha.** Nao e ambiguidade inocente: a mesma secao 5 diz que o
mecanismo e *"suficiente e nao necessario"*, o que e precisamente a negacao da leitura que a
secao 6 deixa de excluir.

Ha um segundo degrau, menor, na mesma frase, e registro sem pesar a severidade nele: o criterio
de morte tem a forma *"falha se P; nesse caso Q"*, e a entrega mede nao-P e conclui nao-Q,
chamando isso de *"consequencia declarada pelo proprio criterio, que e preciso ler ao
contrario"*. A inversao e nomeada e nao e defendida. Sob a leitura B, o primeiro conjunto de `Q`
(*"`E10` e caso isolado"*) e de fato estabelecido de forma substantiva — `|classe I sem E10| = 14`
—, entao a negacao dele nao depende da inversao. O segundo conjunto e que depende, e e
exatamente o que a secao 5 mediu ao contrario.

**Escopo do dano:** a conclusao **sobrevive com escopo menor que o declarado**. Nenhum numero
cai, nenhuma classe muda, o portao de calibracao continua `PASS`. O que nao se sustenta como
escrito e a exaustividade da qualificacao.

**Menor conserto:** uma oracao na secao 6, dentro da propria frase que ja existe — apos
*"na faixa `n` de 201 a 2000"*, acrescentar *"e no sentido de que generaliza a **cegueira** que
`T-086` §7 relatou, nao o **mecanismo** que §7 ofereceu para explica-la: esse cobre 3 dos 15
(secoes 5 e 9.5)"*, e trocar *"e so esse"* por *"e esses dois"*. Nenhuma medicao nova.

### 2. `menor` — o titulo continua contando nao-terminantes e nao-divergentes dentro de uma afirmacao de visibilidade

Achado 3 de `RC-T-109`, **nao consertado nesta reentrega** e por isso repetido aqui, para nao
morrer junto com o parecer que o carregava. O titulo (linha 13) afirma *"nenhum mutante da
familia `carry` e visivel"*. Dos 14, quatro (`C5`, `C6`, `C7`, `C8`) nao terminam e dois (`C1`,
`E12`) nao divergem, e para esses seis "visivel ao comparador de suporte" **nao esta definido**
pelas definicoes da propria entrega — `suporte_dif` so e contado sobre pares terminantes
(secao 3) e a classificacao usa `div > 0` (secao 4). O resultado substantivo e **8 de 8 entre os
que terminam e acusam**, que ja e forte; o titulo empresta a ele a robustez aparente de 14 de 14.

A devolucao de `agente-1` nao cobriu este item, e o executor nao era obrigado a consertar o que
nao lhe foi devolvido — registro como `menor` de novo, nao como reincidencia. O corpo faz a
decomposicao correta na secao 0 e na secao 4.2 (*"4 nao terminam, 2 nao acusam, e os 8 restantes
sao todos invisiveis"*). O defeito e do titulo, e so dele.

**Menor conserto:** no titulo, *"nenhum dos 8 mutantes `carry` que terminam e acusam e visivel"*.

### 3. `menor` — o programa novo confere numero exato so para `C3`, e a conferencia forte que fecharia a duvida esta no proprio artefato, nao feita

`verificacao-direcao-classe-i.py` termina com tres testes: a identidade
`sobe + desce + estouro = div` nas 34 linhas, a **particao** 3/11/1 conferida contra
`ESPERADO_SO_SOBE` / `ESPERADO_SO_DESCE` / `ESPERADO_AMBOS`, e os numeros exatos de `C3` contra
`C3_ESPERADO`. Para os **outros 14** ele confere so o **sinal** — em que balde caem —, nao o
valor.

Isso e mais fraco do que precisa ser, e a diferenca importa justamente contra o risco que o
programa existe para cobrir: a retranscricao a mao. Um erro de transcricao em, digamos, `V5` que
mudasse `div` e `desce` mas mantivesse `sobe = 0` cairia no mesmo balde "so desce" e o programa
imprimiria `RECONFERE`. O dado para a conferencia forte **ja esta impresso** em `[3]` do proprio
artefato, e a comparacao custa um `join` contra `visibilidade-por-mutante.tsv`.

**Nao altera a conclusao**, e a razao esta em "O que nao caiu": eu fiz a comparacao completa e as
**34 linhas batem exatas**. O achado e sobre o que o artefato prova sozinho, nao sobre o que e
verdade.

**Menor conserto:** trocar `C3_ESPERADO` por um dicionario com as 34 linhas lidas do TSV, ou
apenas ler o TSV e comparar `div`/`sobe`/`desce` linha a linha; o `bate` ja existe e passa a
carregar isso.

## Explicação rival

Construi quatro contra a **reconferencia de direcao**, que e o que ha de novo. Duas custaram
trabalho para excluir, e a entrega exclui bem uma delas sem perceber que a exclui.

**Rival 1 — a "rota independente" nao e independente do lado (B): os dois programas de
verificacao compartilham o mesmo `_laco`.** E a mais barata, e a propria entrega a entrega de
bandeja: a secao 7 escreve que os dois percorrem os mesmos alvos *"com o mesmo `_laco`,
diferindo apenas nos contadores acumulados"*. Conferido: `_laco` esta na linha 80 de
`verificacao-independente-classe-i.py` e na linha 66 do programa novo. Logo um defeito no laco
generico sobreviveria as **duas** verificacoes.

**Excluida, mas por mim e nao pelo argumento da entrega.** O que salva e que a passada
**principal** nao usa `_laco`: ela importa o `CATALOGO` de `T-083`, cujos mutantes sao gerados
por `_mk_val`, `_mk_thr` e `_mk_carry` (linhas 226-268 do arquivo congelado). Comparei `_laco`
contra as tres fabricas: mesma inicializacao (`x = k`, `y = n - k`, `carry = 0`), mesma condicao
`while x > 0 or y > 0 or carry > 0`, mesmo sentinela `it > CAP` com `CAP = 64` e retorno `None`,
mesmo `carry = 0` no ramo que nao incrementa (`E0 = lambda v, p: 0`), mesmo `carry = val // p`
no que incrementa. `_laco` e retranscricao fiel das tres, e a concordancia entre as duas
implementacoes tem conteudo.

**Rival 2 — os contadores `sobe` e `desce` estao trocados, e a anomalia e o artefato.** Foi a
rival que a primeira entrega nao excluia (achado 1 de `RC-T-109`). Agora esta excluida, e com
uma ancora **a priori**: `E2` e `_mk_thr(val > 0)`, um limiar estritamente mais fraco que
`val >= p`, portanto `E2` so pode **superestimar** — `r >= a` em todo par, por construcao e antes
de qualquer medicao. O artefato da `E2`: `div = 1.982.700`, `sobe = 1.982.700`, `desce = 0`, nos
dois primos. Se os contadores estivessem trocados, `E2` viria `sobe = 0`, e o portao `[4]` do
programa falharia. **A entrega subestima o proprio controle**: ela apresenta `E2`/`E4` so como
*"obrigam `sobe` a se mexer"*, quando o que eles dao e uma direcao esperada a priori, fora do
conjunto medido. Registro como forca nao reivindicada, nao como achado.

**Rival 3 — a particao 3/11/1 e artefato de somar os dois primos antes de classificar.** O
programa soma `sobe` e `desce` sobre os dois primos e so entao decide o balde; um mutante que so
subisse em `p = 7` e so descesse em `p = 11` cairia em "ambos" sem nunca divergir nos dois
sentidos no mesmo primo, e a frase *"12 dos 15 nao sao estritamente unilaterais"* perderia o
sentido. **Excluida por mim, por medicao:** decompus as 34 linhas por primo e nenhum mutante
troca de sentido entre os primos — os 11 tem `sobe = 0` nos **dois**, os 3 tem `desce = 0` nos
**dois**, e `C3` diverge nos dois sentidos **dentro de cada primo** (402.318/59.535 em `p = 7`,
311.731/25.619 em `p = 11`). O parentese da tabela da secao 5 (*"nos dois primos"*) e literal.

**Rival 4 — a particao esperada, escrita no codigo, contamina o calculo.** `ESPERADO_SO_SOBE`,
`ESPERADO_SO_DESCE`, `ESPERADO_AMBOS` e `C3_ESPERADO` estao no proprio arquivo. **Excluida por
leitura:** as quatro constantes aparecem uma unica vez cada, na comparacao final (`bate`, e o
`print` de `[5]`); nenhuma entra em `_laco`, em `val_por_legendre` ou na acumulacao de `[2]`. O
comentario do codigo declara isso e a declaracao confere.

## O que não caiu

Quase tudo, e a tentativa foi por recomputacao.

**Os 7 `sha256` reproduzem.** Recomputei os sete sob CRLF->LF: `visibilidade-suporte-mutantes.py`
`6920c293…`, `verificacao-independente-classe-i.py` `b708e01b…`, `saida-visibilidade.txt`
`933b8944…`, `saida-verificacao-independente.txt` `53cd873e…`, `visibilidade-por-mutante.tsv`
`f9c4554a…`, `verificacao-direcao-classe-i.py` `f8479248…`, `saida-verificacao-direcao.txt`
`14f048c1…`. **Zero divergencia**, e os cinco antigos sao identicos aos da primeira entrega: a
faixa autenticada nao foi reescrita, como a errata afirma.

**A reconferencia de direcao e mais forte do que a entrega reivindica, e essa e a conferencia do
achado 3 feita ao contrario.** Comparei as **34** linhas de `[3]` de `saida-verificacao-direcao.txt`
contra `outbox/tabelas/visibilidade-por-mutante.tsv`, campo a campo em `div`, `sobe`, `desce` e
`estouro` — 17 alvos x 2 primos x 4 grandezas, **136 numeros**. Todos batem, **sem uma
divergencia**, inclusive `E2` e `E4`, que sao controles e nao alvos. A entrega so afirma que a
particao e o `C3` reconferem; o que o artefato dela sustenta e bem mais.

**As 17 retranscricoes a mao sao fieis ao `CATALOGO` congelado.** Confronto direto contra
`bundle/arquivos/…/T-083/outbox/enumeracao-mutantes.py`, linha a linha: `V1` (317), `V5` (325),
`T10` (360), `T11` (363), `T12` (366), `C2` (375), `C3` (377), `C4` (379), `C9` (389), `C10` (393),
`E2` (413), `E3` (415), `E4` (417), `E6` (422), `E9` (430), `E10` (432), `E11` (434). Cada lambda
do programa novo reproduz a edicao exata declarada no catalogo. O ataque *"a retranscricao
introduziu um mutante diferente"* nao se sustenta.

**A afirmacao de ausencia da errata passa a pergunta 9 do papel, conferida contra o corpo.** A
entrega afirma que `verificacao-independente-classe-i.py` *"nao mede `sobe` nem `desce` em lugar
nenhum — a unica ocorrencia dos dois termos naquele arquivo e um comentario na linha 14"*. E
afirmacao sobre o texto inteiro de um artefato congelado, e o corpo esta disponivel:
`grep -n "sobe\|desce"` sobre o arquivo devolve **hit unico, linha 14, dentro de comentario**, e
`sed -n '33p' outbox/tabelas/saida-verificacao-independente.txt` devolve
`colunas: (a=0,M=0) (a=0,M>0) (a>0,M=0) (a>0,M>0) | fora_da_diagonal | div`, sem as duas colunas.
**A afirmacao e verdadeira**, e e uma afirmacao de ausencia que a entrega faz **contra si mesma**.

**Os tres ponteiros da devolucao estao corrigidos, e conferi os tres contra os cabecalhos.**
Linha 196 aponta `secao 5, matriz 2x2` (a coluna `a=0` existe la, e nao na secao 3); linhas 623 e
639 apontam `§10`, onde estao as propostas; linha 541 aponta `secao 9 (Limitacoes)`, e escreve o
sentido restrito por extenso em vez de so apontar. O achado 2 de `RC-T-109` caiu.

**O portao de tautologia (papel §3) continua inaplicavel, e reconferi antes de dispensar.** Nao
ha formula fechada promovida sobre quantidade aritmetica: Legendre entra como ground truth em
`[1]` (12 pares, Legendre contra `math.comb` mais divisao repetida, 12 de 12 `CONFERE`) e o
resultado e contagem de pares num dominio fechado. Nao ha alvo que polinomio de grau baixo na
variavel de escala reproduza.

**A pergunta 10 — selecao de fontes — nao produziu achado novo.** A reentrega nao remontou o
bundle e nao mexeu em `prova-contexto.md`; a leitura completa das dez exclusoes ja esta em
`RC-T-109` e nada nesta entrega depende de fonte nova.

**O criterio de morte continua tratado como o papel manda.** A secao 6 nao foi tocada na
reentrega, as duas leituras seguem pre-registradas no evento `000011` — antes do resultado —, e
`|classe I| = 15` e `|classe I sem E10| = 14` seguem publicados lado a lado. **Nao houve
reinterpretacao de criterio depois de ver o resultado**, e o achado 1 acima e sobre a frase que
o criterio produz, nao sobre o criterio.

**O custo novo esta declarado com a ressalva certa.** A secao 7 registra os 59,5 s da passada de
direcao e diz, sem ser cobrada, que ela **nao tem razao cpu/parede medida** e portanto e
parede-de-uma-sessao-so que **nao serve de base de custo** para outra tarefa (`OP-440`).

## Oportunidades

**Nenhuma nova encaminhada, e a razao esta escrita.** Os tres achados acima cabem inteiros nos
proprios consertos: uma oracao na secao 6, uma frase no titulo, e um `join` contra o TSV dentro
do programa novo. Registrar oportunidade para cada um transferiria para a fila um trabalho de
minutos que pertence a outbox.

As duas oportunidades que a rota desta ordem trouxe **nomeando `T-109` no titulo** ja estao
tratadas pela entrega, e conferi as duas:

- **`OP-645`** (`## Instrucoes` de `tarefa.md` truncado pelo reescopo de `OP-452`) — a entrega a
  declara na limitacao 7 da secao 9 e diz por que nao a consertou: `tarefa.md` esta fora da
  outbox. Confere: reli `research/tarefas/T-109/tarefa.md` e o corpo segue truncado. **Nao e
  achado contra esta entrega** — o executor nao tem autoridade para editar la;
- **`OP-646`** (o criterio de morte tem duas leituras e a literal nao pode disparar) — e
  exatamente o que a secao 6 documenta, com pre-registro anterior ao resultado. A entrega mede a
  objecao em vez de a contornar.

Registro tambem, sem encaminhar: `OP-624` e `OP-625` chegaram por `papel_alvo` e ambas descrevem
o mecanismo de lease/escalada, nao esta entrega; nao se reproduzem aqui e nao as julgo.
