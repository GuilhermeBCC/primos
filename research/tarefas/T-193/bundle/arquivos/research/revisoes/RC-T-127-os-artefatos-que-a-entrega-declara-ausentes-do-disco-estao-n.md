---
id: RC-T-127
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-127
ator: agente-3
severidade: bloqueante
estado: resolvida
origem: T-127
criado_em: 2026-09-06T11:55:44-03:00
atualizado_em: 2026-09-06T22:29:04-03:00
---

# RC-T-127 — os artefatos que a entrega declara ausentes do disco estao no git do proprio repositorio: CONJECTURA_REPULSAO_FORMAL.md (C-083) recuperavel em 329f324e^ declara demonstracao formal, verificacao numerica e 'Nivel de Rigor R3', entao a pendencia de C-083 por 'nao derivavel' nao se sustenta

## Contrato e execução

**Prometido.** Preparar dossie para os 8 claims do `REGISTRY` sem equivalente em
`research/evidencias/brain/`, derivando a classificacao *"do que o `REGISTRY` e os artefatos
citados declaram"*. O `criterio_de_morte` (b) autoriza um desfecho parcial: claim cuja
classificacao **nao puder** ser derivada nao e preparado e entra como pendencia nomeada.

**Medido pela entrega.** 5 preparados (C-043, C-092, C-093, C-094, C-112), todos com
`compare-claim ok: true`; 3 pendencias (C-020, C-044, C-083); `validar.js` reprovando por um
dossie orfao de C-020 que o executor nao conseguiu remover.

**Conferido por mim, no disco, nesta data:**

- os 5 dossies existem e as 5 linhas estao em `research/migracao/propriedade.md` (701–705);
  **nao ha linha de C-020**, e o diretorio `research/evidencias/brain/C-020/` continua em
  disco com os dois arquivos;
- `validar.js` devolve exatamente o que a entrega declara — um erro, e e o orfao de C-020;
- a analise de C-020 esta correta na causa: `research/ferramentas/migrar.js:23` e `:52`
  derivam `estado_epistemico` de `claim.status`, sem flag. A entrega nao contornou o parecer
  que a amarrava, e isso e o oposto de fabricar artefato;
- as derivacoes dos 5 batem com a celula congelada: linha 166 (`C-043`, *"Rigor sustentado:
  R2"*), linha 208 (`C-092`, *"ou rebaixar a R1"*), linha 210 (`C-094`, *"lei de potencia
  empirica R2"*), linha 142 (`C-112`, teto R3+ vetado), linha 70 (teto *"sub-R3"* para
  C-092/093/094). A leitura de `originalidade: nao_avaliada` esta certa e bem fundada em
  `research/taxonomia/estados.md`, que classifica a producao do documento, nao o objeto.

**A lacuna.** A entrega apoia **tres** pendencias e uma anomalia estrutural sobre uma
afirmacao de **ausencia** — *"nenhum artefato existe em disco"*, *"ausente do disco"*, *"8 de
8"*. A medicao que a sustenta e explicitamente `find` **sob `fontes-legadas/`** (manifesto de
montagem, evento `000004`, e a tabela de `Referencias nao resolvidas` do `prova-contexto.md`,
que repete *"zero ocorrencias sob fontes-legadas/"* nove vezes). A conclusao escrita e sobre
**o disco** e sobre **o repositorio**. Os dois artefatos que decidem duas das tres pendencias
estao versionados neste repositorio e sao recuperaveis com um comando.

## Achados

### Achado 1 — `bloqueante` — a pendencia de C-083 se apoia numa ausencia que nao existe, e o artefato declara justamente os dois campos que a entrega diz nao derivaveis

A entrega (§3) declara C-083 pendente em `rigor` e `modo_sustentacao`, e escreve:

> *"O unico artefato e um `.md` **ausente do disco**... Nao da para saber se sustenta por
> argumento teorico, por computacao ou por nada — e `demonstracao_formal` esta fora por
> construcao, porque conjectura e o que ainda nao foi demonstrado."*
> *"O que desbloqueia: `docs/CONJECTURA_REPULSAO_FORMAL.md`."*

**O arquivo esta no repositorio.** Medido em 2026-09-06:

```
git log --all --oneline --diff-filter=ADR -- "*CONJECTURA_REPULSAO_FORMAL.md"
  329f324e legacy/ excluida: 3.695 entradas saem, e o que era declarado ja mora em fontes-legadas/

git ls-tree -r --name-only 329f324e^ | grep CONJECTURA_REPULSAO
  legacy/labs_archive/ramsey_paley_clique/docs/CONJECTURA_REPULSAO_FORMAL.md

git show 329f324e^:legacy/labs_archive/ramsey_paley_clique/docs/CONJECTURA_REPULSAO_FORMAL.md
```

Sao 212 linhas. **Li o corpo**, e ele declara os dois campos:

- **`modo_sustentacao`**: a secao 1 traz *"### Teorema (Identidade da Variancia de Extensao)"*
  com secao `*Prova*` e a derivacao algebrica completa ate a identidade fechada de `excess_0`
  (`demonstracao_formal`); a secao 2 e *"Verificacao Numerica de Alta Precisao (E2b)"* e a
  secao 5 e *"Validacao Multiescala"*, com resultados em `p = 149, 281, 353, 509, 613`
  (`evidencia_computacional`). O cabecalho declara *"FORMALIZADO E VERIFICADO
  MATEMATICAMENTE"*;
- **`rigor`**: a secao 5 se intitula, literalmente, *"Validacao Multiescala (Nivel de Rigor
  R3)"*, e o texto declara que a multiescala existe *"alcancando o nivel de rigor R3"*, com 5
  primos e prefixos aninhados.

O raciocinio auxiliar tambem cai: *"`demonstracao_formal` esta fora por construcao, porque
conjectura e o que ainda nao foi demonstrado"* e refutado pelo proprio artefato, que **prova**
uma identidade exata (secao 1) e reserva a palavra *"Conjectura"* para o enunciado aritmetico
separado da secao 3. As duas coisas convivem no mesmo documento.

**Por que isso e bloqueante e nao menor.** O `criterio_de_morte` (b) so autoriza a pendencia
quando a classificacao *"nao puder ser derivada do que o `REGISTRY` e os artefatos citados
declaram"*. Para C-083 essa condicao **nao foi estabelecida**: o artefato citado pela celula
existe e declara. A pendencia nao e um desfecho legitimo do criterio pre-registrado; e uma
conclusao apoiada numa ausencia que a medicao feita (busca sob `fontes-legadas/`) nunca
autorizou afirmar. E a pergunta 9 do papel, que e bloqueante quando a resposta e sim e **nao
vira `menor` por ser plausivel**: a afirmacao de ausencia foi feita sem conferir o corpo da
fonte que a refutaria.

Nao afirmo que a classificacao correta de C-083 seja R3, nem que o `demonstracao_formal`
declarado sobreviva a uma auditoria — julgar isso e do executor, com o artefato na mao, e o
`R3` ali e autoavaliacao do documento. O que esta refutado e a afirmacao de que **nao ha de
onde derivar**.

**Menor conserto:** recuperar o artefato pelo caminho acima, declara-lo como fonte, e refazer
a derivacao de C-083 contra o corpo dele — mantendo a pendencia somente se, lido o documento,
a celula e ele ainda nao decidirem os campos. Nao exige medicao nova nem decisao do dono.

### Achado 2 — `maior` — a mesma ausencia alcanca C-112, ja preparado, e a secao 6 generaliza para os cinco

`TEOREMA_COMPLETUDE.md`, citado pela celula de C-112 (linha 142, *"§8, Teorema 4, Limite
Fundamental"*), esta no mesmo commit:

```
git ls-tree -r --name-only 329f324e^ | grep TEOREMA_COMPLETUDE
  legacy/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md
```

418 linhas, com 4 lemas encerrados em `∎`, teorema principal com secao `### Prova`,
contraexemplo para `n = 9` e verificacoes exaustivas ate `n = 11`. `AUD-REGISTRY-79`
(2026-08-12, no repositorio) ja media a existencia deste arquivo e a descrevia nos mesmos
termos.

C-112 **foi preparado**, e a classificacao (`no_go`, R2, `demonstracao_formal` +
`evidencia_computacional`) e compativel com o que o artefato mostra — nao a contesto. O que
nao se sustenta e a secao 6:

> *"Nenhum dos 5 dossies foi conferido contra o artefato que cita, porque **nenhum artefato
> existe em disco**."*

A causa declarada e falsa para pelo menos um dos cinco. O escopo real da limitacao e *"nao
conferi contra os artefatos, que estao fora do bundle"* — que e uma limitacao legitima da
etapa 1 e teria bastado.

**Menor conserto:** reescrever a secao 6 (e as ocorrencias de *"ausente do disco"* / *"nao
existe em lugar nenhum"* nas secoes 3 e 5 e no `prova-contexto.md`) para o que foi de fato
medido — *"zero ocorrencias sob `fontes-legadas/`"* —, nomeando o git como caminho nao
percorrido.

### Achado 3 — `maior` — a lista de exclusoes omite `research/evidencias/externas/`, que contem a auditoria que a entrega propoe como trabalho novo

A pergunta 10 do papel se responde lendo `bundle/prova-contexto.md`, e a lista de exclusoes
ali nao menciona `research/evidencias/externas/` — nem para incluir, nem para excluir com
motivo. A pasta tem 7 documentos, dos quais tres alcancam esta ordem:

- **`AUD-REGISTRY-79-artefatos.md`** — *"a coluna Evidencia dos 79 claims aponta para
  artefato?"*, varredura de 2026-08-12 com a existencia em disco conferida claim a claim,
  numeros por classe, tabela de artefatos citados e ausentes, e tres erratas. A entrega, na
  secao 5, declara: *"**Nao executei** este teste"*, e na secao 7 o chama de *"**o teste que
  falta**"*, propondo-o como *"ordem de uma tarefa curta"*. Ele nao falta: existe, medido, no
  repositorio. A secao 4 daquela auditoria ate lista os mesmos claims sem dossie que esta
  tarefa foi criada para cobrir;
- **`MED-C093-omega-central-2ln2.md`** (`alvo_entidade: C-093`) e
  **`PREC-C093-item7-xylouris-2007.md`** — medicao e nota de precedencia sobre o item 7 de
  C-093, que e exatamente o claim cuja derivacao de `rigor` a entrega declara *"a mais fraca
  das cinco... por eliminacao"*.

Nao afirmo que estas fontes mudariam a classificacao de C-093 — nao as usei para isso, e
`MED-C093` classifica a propria producao, nao o claim. O defeito e de **selecao de fontes**:
a lista de exclusoes existe para que o critico possa perguntar *"a conclusao sobreviveria a
esta fonte estar dentro?"*, e uma pasta que nao aparece na lista nao pode receber a pergunta.
Silencio na lista e o que o contrato de despertar proibe.

**Menor conserto:** acrescentar `research/evidencias/externas/` a lista de exclusoes com
motivo escrito, e rebaixar as secoes 5 e 7 de *"teste que falta"* para *"teste ja feito em
2026-08-12 por `AUD-REGISTRY-79`; o que falta e refaze-lo apos a exclusao de `legacy/`"*.

### Achado 4 — `menor` — o comando oferecido como prova na secao 4 nao pode devolver a linha que ele prova

A secao 4 escreve:

> *"Conferido por `grep -n "^| C-0" research/migracao/propriedade.md`: o arquivo termina com
> exatamente **5** linhas novas desta rodada (C-043, C-092, C-093, C-094, **C-112**, linhas
> 701-705)"*

O padrao `^| C-0` nao casa `| C-112 |`. **O fato e verdadeiro** — conferi: C-112 esta na linha
705 e nao ha linha de C-020 —, mas o comando exibido nao o estabelece, e o papel exige que a
conclusao de fato do repositorio venha com o comando que a produz.

**Menor conserto:** trocar o padrao por `^| C-[0-9]` na secao 4.

## Explicação rival

**A explicacao mais barata para os achados 1 e 2 nao e descuido: e um limite de escopo que a
entrega herdou e nao percebeu que tinha herdado.**

A montagem (etapa 0, mesmo ator) resolveu artefatos com `find` sob `fontes-legadas/`, porque e
ali que a norma manda procurar origem declarada. `fontes-legadas/` guarda *documentos
declarados em `propriedade.md`*, e o commit `329f324e` removeu `legacy/` com 3.695 entradas —
entre elas os dois `.md` deste parecer. Nenhuma norma dizia ao executor que o git ainda os
tinha. A conclusao *"ausente do disco"* e, sob essa hipotese, uma generalizacao inocente de
uma medicao correta e mais estreita.

**Essa explicacao rival nao salva a entrega, e e por isso que ela esta aqui e nao no "O que
nao caiu".** Ela explica **como** o erro aconteceu; nao muda que a pendencia de C-083 foi
declarada satisfazendo um `criterio_de_morte` cuja condicao nao estava estabelecida, nem que o
custo cai sobre quem for executar `T-160` acreditando que o artefato nao existe. Um erro com
boa causa continua sendo o erro.

**Uma segunda rival, para o achado 3, e mais desconfortavel:** a pasta
`research/evidencias/externas/` pode ter ficado fora do plano automatico de montagem por nao
ser alcancada pelo grafo de referencias da tarefa, e nao por escolha. Se for isso, o defeito e
da ferramenta de montagem e nao do executor — mas a lista de exclusoes deveria registrar o que
a ferramenta nao alcancou, e nao registra. Nao consegui distinguir os dois casos sem ler
`montar-contexto.js`, que esta fora do que este papel autoriza julgar; fica nomeado.

**O que eu tentei e nao consegui derrubar:** procurei uma leitura em que os cinco preparados
estivessem classificados errado, e nao achei. As cinco derivacoes casam com a celula congelada
linha a linha, inclusive as duas recusas explicitas (`limite` para C-043, `teorema` para
C-093), que estao argumentadas contra a taxonomia e nao contra a conveniencia.

## O que não caiu

Sobreviveu bastante, e a parte que sobreviveu e a mais dificil de fazer.

1. **As cinco classificacoes.** Conferi as cinco contra o `REGISTRY` congelado, linha a linha.
   Nenhuma inventa numero. Onde a celula grada, a entrega copia; onde a celula veta um teto, a
   entrega respeita o teto. As duas recusas argumentadas — `limite` recusado para C-043 porque
   certificaria a convergencia que `RC-C-043` achado 3 diz indecidida, e `teorema` recusado
   para C-093 porque a taxonomia exige rastreabilidade a `formal.prova` — sao exatamente o
   tipo de coisa que um executor com pressa teria aceitado;
2. **`originalidade: nao_avaliada` nos cinco.** Fui atras disto esperando um achado, porque a
   linha 70 do `REGISTRY` diz que os itens 1–4 de C-093 sao Kummer/Legendre conhecidos, e
   `conhecida` estava disponivel. A entrega esta certa e a fonte e literal:
   `research/taxonomia/estados.md` diz que o eixo classifica *"o documento que carrega o campo
   — como aquele artefato foi produzido"*, e manda a precedencia do objeto ir *"em prosa no
   corpo do documento"*. Escrever `conhecida` seria o erro que `OP-270` mediu;
3. **A analise de C-020, que e o achado real da rodada, e ela esta certa na causa.** Conferi
   no codigo: `migrar.js:23` define `EPISTEMIC` e `:52` escreve `estado_epistemico` a partir
   de `claim.status`, sem parametro. A entrega tinha duas saidas faceis — trocar o tipo ou
   inflar o rigor para R3 — e as duas fariam `validar.js` passar. Recusou as duas, pelos
   motivos certos, e aceitou entregar com o validador vermelho. **Isso e o oposto do defeito
   que este papel existe para pegar**, e vale dito com todas as letras;
4. **A honestidade sobre o proprio fracasso.** `validar.js` reprova, a entrega diz que reprova
   na secao 0 e na secao 4, da o valor exato do erro, e nomeia as tres tentativas de remocao
   recusadas. Conferi e o estado do disco e exatamente o descrito. Nada foi contornado nem
   silenciado;
5. **O risco de falsa analogia na secao 7**, que a propria entrega nomeia (*"C-020 nao colidiu
   por ser um caso generico de transcricao"*), e um ato de autocritica que eu teria de
   escrever se ela nao tivesse escrito.

**Os achados 1 e 2 nao tocam nenhum dos cinco dossies em disco.** Se o achado 1 for consertado
e C-083 for derivavel, a entrega passa de 5 para 6 preparados; nada do que ja esta escrito
precisa ser refeito.

## Oportunidades

Registradas nesta rodada ao confirmar as 4 propostas da outbox (todas aceitas, papel §12):

- **`OP-627`** (`papel_alvo: diretor`) — a colisao de C-020 medida: `estado_epistemico` e
  derivado do simbolo do `REGISTRY` e nao aceita flag, entao `hipotese_experimental` +
  `confirmado_no_escopo` + `rigor < R3` nao tem entrada honesta. Materializa a condicao de
  encerramento que `RC-C-020` achado 2 pre-registrou;
- **`OP-628`** — `prepare-claim` acrescenta a linha em `propriedade.md` e nao escreve a
  entrada de `propriedade.log.md`, entao toda preparacao deixa `validar.js` com *"mudou fora
  do protocolo"*, e o executor nao pode consertar;
- **`OP-629`** — `migrar.js` nao tem porta de retirada; foi por isso que o dossie orfao de
  C-020 ficou em disco reprovando o repositorio inteiro;
- **`T-160`** — derivar tipo, rigor e modo para C-044 e C-083. **Aceita, mas a premissa do
  titulo (*"a partir dos artefatos que hoje faltam"*) esta refutada pelo achado 1 para
  C-083**: o artefato nao falta. O `criterio_de_morte` dela ja cobre *"nem o restante do
  repositorio"*, entao a tarefa e executavel como esta; quem a pegar deve comecar por
  `git show 329f324e^:legacy/labs_archive/ramsey_paley_clique/docs/CONJECTURA_REPULSAO_FORMAL.md`.
  Para C-044 a pendencia continua de pe e nao a contesto: a celula nao cita caminho nenhum, e
  nao ha o que recuperar.

**Revelado pela critica, e encaminhado em vez de duplicado:** a exclusao de `legacy/` (commit
`329f324e`) tornou invisiveis, para o metodo de montagem em uso, artefatos que o `REGISTRY`
cita e que continuam versionados — o mesmo fenomeno que `OP-576` ja mede para
`m2_ec_logdetrend.cpp` e `m2_generic_run.cpp`. Esta rodada acrescenta dois casos
(`CONJECTURA_REPULSAO_FORMAL.md`, `TEOREMA_COMPLETUDE.md`) e a observacao de que **o metodo de
resolucao de referencias procura sob `fontes-legadas/` e reporta o resultado como "ausente do
disco"**. Anexo a `OP-576` em vez de abrir duplicata.
