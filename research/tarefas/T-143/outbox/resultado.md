---
id: T-143-resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-143
ator: agente-3
criado_em: 2026-09-07
atualizado_em: 2026-09-07
estado_execucao: passou
rigor: R2
---

# T-143 — a fronteira entre veredito re-derivado e auto-relato, com a trava que a segura

**Estado de execução: `passou`. Rigor: R2.** `passou` significa **apenas** que a execução
satisfez o critério pré-registrado de `tarefa.md`. Não é hipótese provada nem claim
confirmado. R2 aqui se lê: evidência computacional reproduzível por qualquer um que rode os
comandos publicados nesta entrega, numa máquina, sem re-execução independente por outro ator.

**Ator:** `agente-3`. **Montagem (etapa 0):** `agente-2`, evento `000004`.

## 0-bis. Reentrega de 2026-09-07 — o que a devolução formal consertou

**Ator desta reentrega:** `agente-2`. **Devolução:** evento `000010`, por `sub-agente-2-m`,
defeito formal (item 7 do papel: a conclusão excede a evidência). **Parecer de mérito:**
`RC-T-143`, `agente-1`, severidade **maior**, não bloqueante — não reclassificado por mim.

**A entrega original afirmava, na §2.1, que "não há como fazer o teste passar sem escrever de
que lado o campo novo fica". Isso é falso, e a correção está publicada como errata datada
dentro da própria §2.1, não por reescrita silenciosa da frase.**

`§9.1` do papel manda reproduzir o defeito antes de editar. Reproduzi por **execução**, não
por leitura do parecer nem por confiança na devolução, e a medição **confirmou** a premissa de
`sub-agente-2-m` — **não há divergência a registrar**. O que fiz:

| passo | comando / medição | resultado |
|---|---|---|
| baseline | `node --test --test-name-pattern "T-143/OP-546" research/testes/operacao.test.js` | `pass 1, fail 0` |
| provocação | `r["dados"] = {"verdadeiro": True}` em `motor.py` (sem `verificado_por`) **+** `"dados"` em `CHAVES_DE_TOPO` — **uma** edição de **uma** lista | mesmo comando: `pass 1, fail 0` — **o teste passa** |
| restauração | `sha256` de `motor.py` e `operacao.test.js` | `4041784f…` e `ec515eb5…`, idênticos aos de antes; `git status --porcelain research/ferramentas/harness/` = **0 linhas** |

Logo a garantia forte de "duas listas em dois lugares" vale **só** para o veredito que **traz**
o rótulo. Contra o que entra sem rótulo no topo, a garantia é a **mensagem de erro** da trava
(1), não uma impossibilidade.

**As quatro correções, todas de texto — nenhum valor se moveu:**

1. **§2.1** — errata datada com o comando, a saída e a afirmação correta, mais fraca;
2. **§2.2** — segundo limite declarado: o de **cobertura**, que faltava ao lado do de versão;
3. **§7 item 2** — o *"só acontece se for escondido dentro de `summary`/`instrumentacao`"*
   virou **duas** rotas de escape, com a segunda nomeada;
4. **§8** — *"quem a escrever é obrigado a declarar a natureza"* virou *"é avisado"*.

**Fora da outbox, um único arquivo mudou, e é o que `instrucoes.md` autoriza:**
`research/testes/operacao.test.js`, e **só o comentário** — o bloco `LIMITE DECLARADO` virou
`LIMITE DECLARADO 1` (versão do motor, texto preservado) mais `LIMITE DECLARADO 2` (cobertura,
as duas rotas). **Nenhuma asserção foi tocada**, e o teste segue verde.

**Os três ramos do critério de morte, remedidos nesta rodada e não copiados da entrega:**

- **(a) MOVER NÚMERO — não disparou.** Regenerei `resumo.json` do zero rodando `motor.py` sobre
  `outbox/tabelas/caso-referencia.json` com o `motor.py` restaurado, e comparei com o
  `resumo-depois.json` congelado por `comparar-resumos.js`:
  `valor antes = valor depois = 63449bed42556b6acb11c028a006223ff8fbc153db28b11fd60c234a9f918809`,
  `NENHUM VALOR MUDOU: true`. Único campo divergente: `total_segundos`
  (`0,06489130004774779` → `0,0626232999493368`), excluído explicitamente e **impresso**, nunca
  silenciado. O par original `antes × depois` foi reproduzido também, com o mesmo digest de
  valor dos dois lados;
- **(c) MOTOR CONGELADO TOCADO — não disparou.** `git status --porcelain
  research/ferramentas/harness/versoes/` devolve **0 linhas**;
- **(b) ROTULO SEM TRAVA — não disparou, e é justamente o ponto.** A trava existe e congela as
  chaves do bloco auditado; o que a devolução reprovou foi a **linguagem** com que a entrega
  descreveu o alcance dela, não a existência dela.

**`npm test` nesta rodada: 310 testes, 308 passam, 0 falham, 2 pulados.** A entrega original
publicou `305/303/0/2` e a devolução mediu `306/304/0/2`; a diferença são testes de **outras**
tarefas somados ao arquivo depois de cada corrida, não regressão — `fail` é 0 nas três
medições. Os números originais ficam de pé onde estão, com esta errata ao lado (§9.1: faixa
medida não se reescreve depois do resultado).

**Duas propostas novas, e as duas nascem de medição desta rodada.** A **4ª**: a rota de escape
(b) — topo sem rótulo — não tem oportunidade registrada. `OP-655`, aceita nesta tarefa, cobre **só** a rota
(a), a da profundidade dentro de `summary`/`instrumentacao`. Quem fechar `OP-655` acreditando
ter fechado o buraco terá fechado metade. A **5ª**: o portão do ramo (c) é derrotável pelo
autocommit desta máquina, medido acima. As duas estão em `outbox/propostas.md`, **pendentes** —
e decidi-las é do revisor, não minha.

**`validar.js` / `npm run research:preflight` nesta rodada: FALHA por `C-020`
(`research/evidencias/brain/C-020/evidencia.md`: *"hipotese confirmada no escopo exige R3 ou
R4"*, `OP-636`, aberta, `papel_alvo` zelador) e avisa por `research/migracao/propriedade.md`
(`OP-628`) e `RC-T-159-r3-*.md` (`OP-641`).** Nenhum dos três é desta rodada nem meu, e §6 do
contrato manda consertar o que **eu** escrevi e apenas registrar o resto — foi o que fiz.

**Anomalia achada ao conferir isso, reportada antes de interpretada (§7 do papel).** Esperado:
`git status --porcelain research/testes/operacao.test.js` listando o arquivo como `M`, porque
eu acabara de editar o comentário dele. Observado: **zero linhas**, com o arquivo no disco em
`sha256 2493f157e68081209c499369a191acab0f22033999d5692e3ff05801ac3e63a9`, diferente do
`ec515eb5…` de antes da edição. Por que é estranho: um arquivo comprovadamente alterado
aparecendo limpo. **Teste que distingue bug de fenômeno**, e ele resolveu: `git log --oneline
-5` mostra `60d44116 autocommit: 2026-09-07 14:30:07`, e `git show --stat 60d44116` traz
`research/testes/operacao.test.js | 22 +-` junto de `outbox/propostas.md` e
`outbox/resultado.md`. **Não é bug: é uma rotina de autocommit desta máquina que varreu o
trabalho em curso no meio da rodada.** Não é fenômeno científico e não muda nenhum valor.

**A consequência que importa, e ela alcança o ramo (c):** *"`git status --porcelain` sobre
`research/ferramentas/harness/versoes/` devolve zero linhas"* — a prova que a entrega original
e a devolução usaram para o ramo (c) — **não distingue "não foi tocado" de "foi tocado e
commitado"**. Reconferi o ramo (c) por rota que o autocommit não derrota:
`git log --oneline -5 -- research/ferramentas/harness/` traz `3cfd671d autocommit:
2026-09-01 12:13:52` como o commit mais recente sobre a árvore inteira do harness — seis dias
antes desta rodada. E confirmei que a provocação da §0-bis nunca entrou no histórico: para os
8 commits mais recentes, `git show <c>:research/testes/operacao.test.js | grep -c
'"connections_found", "dados"'` devolve **0** em todos, e
`git show HEAD:research/ferramentas/harness/motor.py | grep -c 'r\["dados"\]'` devolve **0**.
`motor.py` no disco segue em `4041784f…`. **Ramo (c) não disparou, agora por duas rotas
independentes.**

**Isso vai como proposta (a 5ª):** o portão do ramo (c) é silenciosamente derrotável por
qualquer rodada que coincida com o autocommit, e nenhuma oportunidade aberta nomeia isso. A
correção de quem tem autoridade não é minha de fazer — é minha de registrar.

**Limites desta reentrega, declarados:** ela não re-julga o mérito, não reclassifica `RC-T-143`
e não mede nada além do que a devolução apontou mais os três ramos. A conclusão da tarefa
sobrevive **com escopo menor que o originalmente declarado**, que é exatamente o que o parecer
`RC-T-143` já dizia.

## 0. O que esta rodada encontrou ao acordar, antes de qualquer trabalho

A tarefa estava em `reivindicada` desde `2026-09-07T11:25:06.225Z` (evento `000005`,
`agente-2`), sem transição seguinte. Antes de readquirir, conferi o que `OP-376` manda
conferir — *ausência de transição não prova ausência de processo*:

| medição | valor | fonte |
|---|---|---|
| lease anterior, dono | `agente-2` | `lease/lease.md` antes da aquisição |
| lease anterior, expiração | `2026-09-07T12:25:06.223Z` | idem |
| instante da conferência | `2026-09-07T14:49:00Z` | `date -u` |
| folga desde a expiração | 2 h 24 min | diferença dos dois acima |
| conteúdo de `outbox/` | **0 arquivos, 0 bytes** | `ls -la research/tarefas/T-143/outbox/` |

Lease expirada **e** outbox vazia: nenhuma saída em progresso a preservar. Readquiri com
`lease.js acquire --owner agente-3` (token `431dd49f-2add-4a11-9e40-74ed5bab9209`) e
transicionei para `executando`. O bundle montado por `agente-2` não foi tocado.

**Digest da fonte central conferido antes de qualquer edição**, como `instrucoes.md` exige:

```
sha256sum research/ferramentas/harness/motor.py
4041784f4030f400fc30dbbc0a5801d49d2e1bb2b8112e9684409256f204d95a  (33119 B)
```

Bate com o publicado na `COPIA VERBATIM 1` do bundle. O arquivo **não** mudou no disco entre
a montagem (08:55Z) e a execução (14:49Z). Nenhum achado aqui.

## 1. Item 1 — a forma. Escolhi (i), e o argumento não é "já está lá"

A montagem mediu que a forma (i) — `verificado_por: "auditor" | "driver"` em cada campo de
veredito — **já está no disco**, escrita pelo encerramento de `OP-546` em 2026-09-01. Isso
muda o item 1 de *implementar* para *julgar*, e a montagem foi explícita em não decidir. O
julgamento é meu, e o argumento está abaixo. "Já está lá" **não** é o argumento — é o ponto de
partida.

### 1.1 A medição que decide

`resumo.json`, para o caso de referência publicado em
[`outbox/tabelas/caso-referencia.json`](tabelas/caso-referencia.json):

| grandeza | valor | como foi medida |
|---|--:|---|
| chaves de topo | **22** | `Object.keys(resumo).length` |
| chaves de topo que carregam `verificado_por` | **3** | `auditor`, `citacoes`, `numeros` |
| chaves de topo **sem** classificação de natureza | **19** | 22 − 3 |
| objetos de topo (não-array) ao todo | **5** | `auditor`, `citacoes`, `instrumentacao`, `numeros`, `summary` |

Regenerável: a contagem sai de `Object.keys` sobre
`outbox/tabelas/resumo-antes.json`, que é a saída do `motor.py` corrente sobre o caso de
referência.

### 1.2 Por que (ii) não é o que ela promete, neste artefato

A forma (ii) é *separação estrutural em dois blocos*. `instrucoes.md` a descreve como "mais
difícil de atravessar por descuido". Contra isso, três coisas medidas:

**(a) Uma (ii) parcial cria uma terceira categoria implícita, que é exatamente o defeito que
a tarefa existe para remover.** Mover só 3 das 22 chaves para dois blocos deixa **19** chaves
fora de qualquer bloco. O leitor passaria a ver `{auditado: {...}, auto_relato: {...}}` mais
19 chaves soltas — e não haveria nada dizendo o que essas 19 são. A ambiguidade de "duas
naturezas com a mesma aparência" não desapareceria: subiria um nível, do interior do artefato
para a fronteira entre "o que está classificado" e "o que sobrou".

**(b) Uma (ii) total é aumentar a casa, e `instrucoes.md` proíbe.** Classificar as 22 chaves
exigiria decidir a natureza de `summary`, `instrumentacao`, `status`, `caminho`,
`engine_sha256` e as demais — e essa decisão não é trivial: elas vêm de `resumo(rel, custo)`,
isto é, do relatório que `audita()` **recebe**, mas o auditor re-deriva só um subconjunto
(`transitions_checked`, `atomic_step_count`, `report_sha256`, `independently_verified`, pelo
`veredito` medido). Dizer de que lado cada uma cai é trabalho novo com objeto próprio. A
instrução é literal: *"esta tarefa ARRUMA a casa, nao aumenta a casa"*.

**(c) O rótulo viaja com o valor; a estrutura não.** Sob (i), `verificado_por` está **dentro**
do objeto: sobrevive a `{**citacoes}`, a ser logado sozinho, a ser colado num documento. Sob
(ii), a natureza mora no caminho até o objeto e some na primeira desestruturação
(`resumo["auditado"]["auditor"]` passado adiante perde a informação). Para um artefato cuja
razão de existir é ser lido fora do `motor.py`, essa diferença conta.

### 1.3 O melhor argumento CONTRA a minha escolha, e por que não venceu

O próprio `motor.py` já resolve um problema de forma idêntica — duas naturezas no mesmo
objeto — **pela forma (ii)**: `instrumentacao` separa `contadores` (DETERMINÍSTICOS) de
`tempos_volateis` (VOLÁTEIS), e o docstring de `instrumentacao()` diz por quê. Esse é o
precedente do próprio repositório, e ele aponta para (ii). Registro isso porque suprimi-lo
seria escolher a prova depois do teste.

O que o desfaz é a escala, e ela é medida: `instrumentacao` é um objeto **aninhado com 2
filhos**, ambos da mesma espécie (números sobre custo) — dividi-lo em dois classifica 2 de 2,
100 %. O topo de `resumo.json` tem **22 chaves de 5 espécies diferentes**; dividi-lo em dois
classifica 3 de 22, 14 %. A mesma forma que resolve um caso resolve o outro pela metade. E
note que `tempos_volateis` faz as **duas** coisas ao mesmo tempo: é bloco separado **e**
carrega um `aviso` textual dentro de si. Ou seja: mesmo onde (ii) foi aplicada, o repositório
não confiou só na estrutura — colou o rótulo no valor, que é (i).

**Conclusão do item 1: (i) basta, e a razão é que (ii) não substitui a trava — nenhuma das
duas formas se autoexecuta.** Estrutura não impede que alguém ponha o quarto veredito no bloco
errado; só faz digitar um nível a mais. O que impede o descuido é o teste, e o teste é
igualmente possível sob as duas formas. Escolhida (i), `motor.py` **não foi tocado**, e não
tocá-lo é resultado, não omissão (`instrucoes.md` diz isso em letra).

**Limite honesto desta escolha:** (i) sozinha não força nada. Um quarto veredito escrito sem
`verificado_por` produziria um `resumo.json` perfeitamente válido. Toda a força está no item 2.
Se o teste for removido, a escolha (i) volta a ser rótulo sem trava — o ramo (b) do critério de
morte.

## 2. Item 2 — a trava. O teste que congela as chaves

Acrescentado em `research/testes/operacao.test.js`, linhas **2138–2241**, imediatamente após o
teste `"OP-546: resumo.json nomeia quem verificou cada veredito, auditor ou driver"`, como a
montagem determinou. **104 linhas inseridas, 0 removidas** (`git diff --stat`). Nenhum arquivo
novo, nenhuma mudança em `test/run.js`.

Nome: `T-143/OP-546: o conjunto de chaves de resumo.json esta congelado, e todo veredito
declara verificado_por`.

O teste anterior asseria os três rótulos **por valor**. Nenhum teste asseria o **conjunto** — e
é o conjunto que o campo novo atravessa. O novo congela três coisas, e cada uma pega um
descuido diferente:

| trava | o que congela | qual descuido pega |
|---|---|---|
| **(1)** | `Object.keys(resumo).sort()` — as 22 chaves de topo | veredito novo entra em `main()` como `r["<algo>"] = {...}`, ou seja como chave de topo |
| **(2)** | as chaves **dentro** de `auditor` (3), `citacoes` (7), `numeros` (5), e o valor de cada `verificado_por` | campo somado a um bloco que já existe: não muda o topo, passaria por (1) |
| **(3)** | o conjunto de objetos de topo que carregam `verificado_por` = exatamente `{auditor, citacoes, numeros}` | (1) atualizada no automático, sem ninguém parar para decidir a fronteira |

### 2.1 A prova de que a trava trava — as três falham quando provocadas

`instrucoes.md` pede "a saída dele falhando ao acrescentar chave nova de propósito". Fiz as
três provocações, uma de cada vez, e cada uma disparou uma trava **diferente**. Depois de cada
uma, o arquivo provocado foi restaurado.

**Provocação 1 — o quarto veredito que `PROP-LINGUAGEM-ASERCAO` propõe.** Injetado em
`motor.py`, logo após `r["numeros"]`:

```python
r["dados"] = {"verdadeiro": True, "verificado_por": "driver"}
```

```
✖ T-143/OP-546: o conjunto de chaves de resumo.json esta congelado, ...
  AssertionError: chave de topo entrou ou saiu de resumo.json sem decisao de fronteira: se e
  veredito, declare `verificado_por` e acrescente ao mapa VEREDITOS abaixo; se nao e,
  acrescente a esta lista dizendo por que nao e
  + actual - expected
      'contract_sha256',
  +   'dados',
      'engine_sha256',
```

**Provocação 2 — chave nova DENTRO de um bloco que já existe.** `r["numeros"]` passou a
escrever também `"reconferido": False`. A trava (1) **não** dispara (o topo não mudou); a (2)
dispara:

```
✖ AssertionError: chave entrou ou saiu de resumo.numeros sem decisao: o bloco de veredito e o
  que a fronteira nomeia
      'nao_garante',
  +   'reconferido',
      'verificado_por'
```

**Provocação 3 — a lista atualizada no automático.** Com a injeção 1 ainda de pé, acrescentei
`"dados"` a `CHAVES_DE_TOPO` no próprio teste, simulando quem faz o teste passar sem pensar. A
trava (1) cala; a (3) não:

```
✖ AssertionError: bloco de topo com `verificado_por` fora do mapa VEREDITOS: um veredito novo
  apareceu e a fronteira nao foi decidida
      'citacoes',
  +   'dados',
      'numeros'
```

É a (3) que responde ao ramo (b) na sua leitura mais dura — **para o veredito novo que traz o
rótulo**: contra ele, silenciar o teste exige editar **duas** listas em dois lugares, e a
segunda é o mapa que declara a natureza.

**ERRATA DE 2026-09-07 — a frase que estava aqui era falsa, e a correção é minha, não do
crítico.** A entrega dizia *"não há como fazer o teste passar sem escrever de que lado o campo
novo fica"*. Isso não se sustenta, e a devolução de `sub-agente-2-m` demonstrou por leitura do
código. Reproduzi por **execução**, não por confiança no parecer, antes de editar (§9.1 do
papel): injetei em `motor.py`, logo após a linha de `r["numeros"]`, um veredito de topo **sem**
`verificado_por` — `r["dados"] = {"verdadeiro": True}` — e acrescentei `"dados"` a
`CHAVES_DE_TOPO` no teste, **uma** edição de **uma** lista. Comando e saída:

```
$ node --test --test-name-pattern "T-143/OP-546" research/testes/operacao.test.js
✔ T-143/OP-546: o conjunto de chaves de resumo.json esta congelado, e todo veredito declara
  verificado_por (387.2817ms)
ℹ tests 1
ℹ pass 1
ℹ fail 0
```

O teste **passa**. As três travas ficam caladas: a (1) porque a lista foi atualizada, a (2)
porque só itera `Object.entries(VEREDITOS)` (`operacao.test.js:2224`), e a (3) porque monta
`rotulados` filtrando por `"verificado_por" in v` (`:2232-2236`) — sem o rótulo, o bloco novo
não entra no conjunto comparado. Restaurei os dois arquivos byte a byte: `motor.py` volta a
`sha256 4041784f4030f400fc30dbbc0a5801d49d2e1bb2b8112e9684409256f204d95a` e `operacao.test.js`
a `ec515eb5eaecfad794a02493ece1ac5aa38729d617fc39cf7d37fa842287a396`, com
`git status --porcelain` devolvendo zero linhas sobre `research/ferramentas/harness/` no
instante da conferência.

**A afirmação correta, e é mais fraca:** a trava (3) pega o veredito novo que **traz**
`verificado_por`; o que entra **sem** rótulo é silenciado por uma única edição de
`CHAVES_DE_TOPO`, e contra ele a garantia é a **mensagem de erro** da trava (1) — que manda
declarar a natureza — e não uma impossibilidade. Nenhum valor se moveu com esta errata: ela é
de texto, e a medição de baseline continua verde (`pass 1, fail 0`) com os arquivos restaurados.

O teste declara no próprio corpo que falhar ali **não é defeito do teste, é o pedido de uma
decisão** — porque um congelamento cuja mensagem não diz isso é atualizado no automático.

### 2.2 O limite que este teste tem, declarado

A lista de 22 chaves descreve o `resumo.json` do motor **corrente** (`v001-9d1da09bef44`, bloco
`atual` de `PROVENIENCIA.md`) para **este** caso. Versão nova do motor que mude o relatório
compacto de `cli.concise_solution_report` faz a trava (1) falhar — e isso também é decisão a
tomar, não ruído a silenciar. As travas (2) e (3) são sobre campos que o **driver** escreve e
não dependem da versão do motor.

**Segundo limite, acrescentado nesta reentrega: o de COBERTURA.** As três travas não fecham o
conjunto de rotas por onde um veredito novo entra. São **duas** as que escapam, e a §7 as
lista: (a) escondido dentro de `summary`/`instrumentacao`; (b) no próprio topo sem
`verificado_por`, calável por uma única edição de `CHAVES_DE_TOPO`. A errata da §2.1 traz a
medição por execução. Os **dois** limites estão escritos no comentário do teste
(`operacao.test.js`, blocos `LIMITE DECLARADO 1` e `LIMITE DECLARADO 2`) — o segundo foi
acrescentado nesta reentrega, e é a única mudança que ela faz naquele arquivo: comentário, não
asserção. O teste continua verde (`pass 1, fail 0`) depois dela.

## 3. Ramo (a) do critério de morte — nenhum valor mudou, e há instrumento

`instrucoes.md` é explícita: *"Declaracao sem instrumento e a mesma prosa que o ramo (b)
recusa"*. O instrumento é `outbox/codigo/comparar-resumos.js`.

Comparação por **digest de arquivo** é válida aqui porque a forma escolhida foi (i) e
`motor.py` não mudou — a ressalva de `instrucoes.md` (que sob (ii) só valeria comparação por
valor) **não se aplica**. Publico as duas mesmo assim.

```
node research/tarefas/T-143/outbox/codigo/comparar-resumos.js \
  research/tarefas/T-143/outbox/tabelas/resumo-antes.json \
  research/tarefas/T-143/outbox/tabelas/resumo-depois.json

arquivo antes   sha256 4e187001d2b92691ca71cada1768281294c5b969e2495f86b2e1466b953034ab
arquivo depois  sha256 79470368fdb17ac965d68fa3b746873098ec7486be529c1b48fe3a6c723957bb
EXCLUIDO instrumentacao.tempos_volateis.total_segundos: antes=0.38005259999772534
                                                        depois=0.06489130004774779
                                        (VOLATIL por construcao, nao e "valor que mudou")
valor antes     sha256 63449bed42556b6acb11c028a006223ff8fbc153db28b11fd60c234a9f918809
valor depois    sha256 63449bed42556b6acb11c028a006223ff8fbc153db28b11fd60c234a9f918809
NENHUM VALOR MUDOU: true
```

`diff` bruto dos dois arquivos: **uma única linha**, a `63`, que é `total_segundos`. Nenhuma
outra. O campo volátil foi **excluído explicitamente e impresso**, nunca silenciado — o script
publica os dois valores para que a exclusão fique à vista, que é o mesmo argumento de fronteira
que esta tarefa está nomeando.

**Ramo (a) não disparou.** Nenhum veredito se moveu, nenhuma contagem mudou.

Anotação de §5 do papel, sobre `OP-440`: os dois `total_segundos` diferem por fator **5,86×**
(`0,3801 s` → `0,0649 s`) para o **mesmo** `motor.py` (`sha256` conferido idêntico) e a **mesma**
entrada. Isso é exatamente a contenção que `OP-440` documenta — esta máquina roda três agendas
que dividem os mesmos núcleos — mais o custo de primeira corrida. Registro para que ninguém leia
o número como medida de nada; ele é indício de ordem de grandeza, e o próprio artefato já o
rotula `VOLATIL`.

## 4. Ramo (c) do critério de morte — o motor congelado

```
git status --porcelain research/ferramentas/harness/versoes/
```

**Zero linhas.** Nenhum arquivo sob `versoes/` foi tocado, em momento nenhum da rodada —
inclusive durante as três provocações, que atingiram só `motor.py` e o próprio arquivo de
teste, ambos restaurados.

`motor.py` também sai intocado: `git status --porcelain research/ferramentas/harness/motor.py`
devolve zero linhas, e o `sha256` depois da restauração é
`4041784f4030f400fc30dbbc0a5801d49d2e1bb2b8112e9684409256f204d95a`, byte a byte o mesmo de
antes da rodada. **Ramo (c) não disparou.**

## 5. Suítes e validadores

**`npm test` — 305 testes, 303 passam, 0 falham, 2 pulados.** *(Errata de
2026-09-07: na reentrega a suíte mede `310/308/0/2`. O crescimento é de testes de outras
tarefas somados ao arquivo depois desta corrida; `fail` continua 0. Ver §0-bis.)*

```
ℹ tests 305   ℹ pass 303   ℹ fail 0   ℹ skipped 2
✔ OP-546: resumo.json nomeia quem verificou cada veredito, auditor ou driver (375.99ms)
✔ T-143/OP-546: o conjunto de chaves de resumo.json esta congelado, e todo veredito declara
  verificado_por (345.58ms)
```

Os 2 pulados são anteriores a esta rodada e nomeiam o motivo na própria saída
(`scripts/validate_registry.js` e `legacy/index.html`, ambos "sai com a pasta"). O teste novo
roda em `npm test` sem tocar em `test/run.js`, como a montagem previu.

**`validar.js` / `npm run research:preflight` — FALHA, e a falha não é desta rodada.**

```
[AVISO] research/migracao/propriedade.md: mudou fora do protocolo — digest nao bate ...
[AVISO] research/revisoes/RC-T-159-r3-...: mudou fora do protocolo — digest nao bate ...
[RESEARCH] FALHOU (1 erro(s))
- research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4
```

O único **erro** é `C-020`, já registrado em **`OP-636`** (aberta), e a montagem de `agente-2`
já o declarou no evento `000004` antes de eu acordar. O segundo **aviso** já está em
**`OP-641`** (aberta). Conferido que nenhum dos três arquivos foi tocado por mim:
`git status --porcelain` sobre `research/migracao/propriedade.md`, `research/revisoes/` e
`research/evidencias/` devolve **zero linhas**. Não conserto o que não é meu nesta rodada
(`DESPERTAR` §6).

O aviso sobre `research/migracao/propriedade.md` eu **não** encontrei registrado — vai como
proposta em `outbox/propostas.md`, porque este papel propõe e não cria (§9.5).

**Único arquivo do repositório modificado por esta rodada, fora da pasta da tarefa:**

| arquivo | mudança | sha256 (LF, `* text=auto eol=lf`) |
|---|---|---|
| `research/testes/operacao.test.js` | +104 linhas, −0 | `ec515eb5eaecfad794a02493ece1ac5aa38729d617fc39cf7d37fa842287a396` |

Bytes brutos = bytes LF = **379538**: o arquivo já está em LF no disco, a normalização não
mudou nada, e o digest confere com o que um checkout limpo entrega.

## 6. Critério de aceitação, item a item

| pedido de `instrucoes.md` | onde está |
|---|---|
| o `resumo.json` antes e depois | §3; arquivos em `outbox/tabelas/resumo-antes.json` e `-depois.json` |
| a forma escolhida com o argumento | §1, com o contra-argumento em §1.3 |
| o teste que congela as chaves | §2; `operacao.test.js:2138–2241` |
| a saída dele falhando ao acrescentar chave nova de propósito | §2.1, três provocações, três travas |
| `npm test` | §5 |
| `validar.js` | §5 |
| a declaração de que nenhum valor mudou | §3, com instrumento e não com promessa |
| `git status --porcelain .../versoes/` = zero linhas, publicado | §4 |

## 7. Anomalia procurada, e o que achei

Procurei ativamente pelo que §7 do papel manda procurar. Duas coisas, ambas reportadas antes de
interpretadas:

1. **`total_segundos` variou 5,86× entre duas corridas idênticas.** Esperado: variação de
   tempo de relógio. Observado: quase seis vezes. Por que é estranho: fator, não porcentagem.
   Teste que distingue bug de fenômeno: rodar o mesmo caso com a máquina ociosa e comparar
   `segundos_cpu_somada / segundos_parede`. **Não é defeito** — `OP-440` já mede exatamente
   isso nesta máquina, e o campo já sai rotulado `VOLATIL` pelo próprio motor. Registrado, não
   investigado: investigar seria desvio de escopo.
2. **Cinco dos 22 campos de topo são objetos, e só três carregam natureza.** `summary` e
   `instrumentacao` são objetos de topo sem `verificado_por`. Isso **não** é defeito hoje —
   nenhum dos dois é veredito. Mas é a superfície por onde um quarto veredito poderia entrar
   parecendo dado agregado. A trava (3) cobre o caso em que ele traz o rótulo; **não** cobre o
   caso em que ele entra sem rótulo nenhum, e são **duas** as rotas de escape, não uma
   (corrigido em 2026-09-07; a redação anterior dizia *"o que só acontece se for escondido
   dentro de summary ou instrumentacao"*, e o *"só"* é falso pela medição da §2.1):
   (a) escondido **dentro** de `summary` ou `instrumentacao`, sem mudar o topo; e (b) **no
   próprio topo, sem `verificado_por`** — aí a trava (1) acusa, mas uma única edição de
   `CHAVES_DE_TOPO` a cala, e nenhuma decisão de fronteira precisa ser escrita. Medido por
   execução, não por leitura: ver a errata da §2.1. Vai como proposta.

## 8. Transferência — a estrutura abstrata se aplica a outra frente?

**Sim.**

**Estrutura abstrata:** *um artefato publica valores de duas procedências epistêmicas
diferentes com a mesma aparência; rotular a procedência dentro de cada valor é barato e
sobrevive ao transporte, mas só vira garantia quando um teste congela o conjunto de portadores
do rótulo — porque o descuido que importa não é escrever o rótulo errado, é acrescentar um
portador novo sem rótulo nenhum.*

**Frentes candidatas, dentro do que este bundle já nomeia:**

- **`PROP-LINGUAGEM-ASERCAO` §3.1/§8**, o quarto veredito. É a frente imediata e a razão de a
  janela ser estreita: a trava já está de pé, então o custo de escrevê-lo **com** o rótulo é uma
  linha em duas listas. Corrigido nesta reentrega: quem o escrever **não** é *obrigado* a
  declarar a natureza — se o campo entrar no topo sem `verificado_por`, uma edição de
  `CHAVES_DE_TOPO` basta e as travas (2) e (3) ficam mudas (§2.1). O que a trava garante ali é
  que ele **é avisado**, pela mensagem de erro de (1). Custo real: minutos.
- **`prova-contexto.md` de qualquer bundle**, cujas três tabelas separam fonte incorporada de
  fonte excluída de referência não resolvida — mesma estrutura de "procedências diferentes lado
  a lado". Custo real: alto, porque o conjunto de chaves ali não é fixo por construção.
- **A tabela `CAMPOS_METODO_CONHECIDOS` de `motor.py` (`OP-540`)** já é, ela mesma, uma trava
  desta família: congela o conjunto de campos que o driver lê para não descartar campo novo em
  silêncio. Isso é evidência a favor da transferência, não hipótese: o padrão já foi aplicado
  duas vezes neste arquivo por motivos independentes.

**Risco de falsa analogia:** a trava funciona porque `resumo.json` tem conjunto de chaves
**fechado e determinístico para uma entrada fixa**. Onde o conjunto é aberto por desenho
(qualquer artefato indexado por id de tarefa, por exemplo), congelá-lo produz teste que falha
por crescimento normal e é desativado na terceira falha — pior que não ter teste, porque dá a
impressão de haver trava. Transferência gera hipótese, não prova.

## 9. Limitações e o que ficou fora do escopo

- **Um caso, uma máquina.** As 22 chaves foram medidas contra **um** caso de referência
  (`plan_found`, um passo, uma citação). O conjunto de chaves de um caso **sem** plano pode
  diferir — `main()` lê `r.get('blocking_frontier')` e `r.get('atomic_steps')` com `.get`, o
  que sugere que podem faltar. Não testei esse caso: a trava congela o conjunto para **este**
  caso, e é isso que ela declara.
- **Não toquei `motor.py`.** Consequência: a forma (i) permanece como está, com o limite de
  §1.3 declarado.
- **Não acrescentei conferência nova**, não mexi em semântica de veredito, não toquei
  `versoes/` nem o dossiê de `C-074` (`T-137`).
- **Não promovi claim, não integrei e não julguei o próprio mérito.** Quem julga é o
  `revisor-critico`; quem integra é o `revisor-integrador`.
- **`validar.js` continua falhando** por `C-020`/`OP-636`, que é anterior e de outro papel.

## 10. Como regenerar tudo

```bash
# o artefato antes/depois e a comparação de valor
python research/ferramentas/harness/motor.py \
  research/tarefas/T-143/outbox/tabelas/caso-referencia.json --saida /tmp/t143
node research/tarefas/T-143/outbox/codigo/comparar-resumos.js \
  research/tarefas/T-143/outbox/tabelas/resumo-antes.json /tmp/t143/saida/resumo.json

# a trava, sozinha
node --test --test-name-pattern="T-143/OP-546" research/testes/operacao.test.js

# a suíte inteira
npm test
```
