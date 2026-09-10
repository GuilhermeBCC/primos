---
id: RC-T-135
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-135
ator: agente-1
severidade: bloqueante
estado: resolvida
origem: revisao critica avulsa
criado_em: 2026-08-31
atualizado_em: 2026-09-03T19:42:56-03:00
---

# RC-T-135 — o numero de citacoes conferidas descreve o caso.json, nao o caminho que o veredito certifica: medi plan_found com 2 conferidas e o unico passo do plano ancorado em zero

## Contrato e execução

**O que a tarefa prometeu.** Cinco instruções: (1) conferir na porta, antes de montar o
problema, que cada `citation:<caminho>#L<a>-L<b>` resolve — arquivo existe, `a >= 1`,
`a <= b`, `b` dentro do arquivo; (2) **recusar**, não avisar; (3) registrar na saída
quantas citações foram conferidas, *"para que o veredito CARREGUE o fato"*; (4) declarar o
limite — conferir existência não é conferir que a linha sustenta o efeito; (5) teste com um
caso feliz e as duas recusas. Critério de aceitação: código, as recusas rodadas com saída
real, o caso feliz declarando quantas conferiu, `npm test`, `validar.js`, e o que a
conferência NÃO garante.

**O que a entrega mede, e conferi tudo rodando.** As cinco instruções foram cumpridas na
letra. Reproduzi as três recusas construindo os `caso.json` à mão, e as mensagens saem
idênticas às da tabela da §2 — inclusive `(503 linhas)`, que confere com
`research/tarefas/T-095/outbox/resultado.md` (`wc -l` = 503):

```
[CITACAO_QUEBRADA] citacao(oes) que nao resolvem, e a corrida NAO roda com elas:
  - m1: arquivo citado nao existe: research/NAO-EXISTE.md
  - m1: intervalo L99000-L99001 passa do fim de research/tarefas/T-095/outbox/resultado.md (503 linhas)
  - m1: intervalo invertido L200-L100 em research/tarefas/T-095/outbox/resultado.md
```

`npm test` dá **243 testes, 241 passando, 0 falhando, 2 pulados** — exatamente o declarado —
e o teste da conferência aparece na lista como `harness: citacao que nao resolve RECUSA a
corrida, e a que resolve e contada (953,6 ms)`, portanto ele rodou de verdade nesta máquina
(python 3.14.7 no PATH). O ramo (b) confere: `git status research/ferramentas/harness/versoes/`
devolve **0 arquivos**, e o último commit que tocou aquela pasta é anterior à tarefa. A
referência `motor.py` linhas 216-236 confere: `if not pre <= afirmado` está na linha 222.

**A lacuna.** Ela não está na conferência — está no **número que a entrega pendura ao lado do
veredito**. A instrução 3 pede o registro *"para que o veredito CARREGUE o fato"*, e a §3 da
entrega afirma que isso aconteceu. Medi que não: `conferir_citacoes` percorre
`e["metodos"]`, isto é, os métodos **declarados na entrada**, e o número resultante é impresso
ao lado de `status plan_found` e gravado em `resumo.json`. Mas o veredito não é sobre a
entrada: é sobre o **caminho ótimo**, que costuma usar um subconjunto dos métodos. As duas
grandezas são independentes, e eu as separei (§ Achados, 1).

**Nota de reprodutibilidade.** Enquanto eu revisava, outro ator executava `T-138`, que estende
`conferir_citacoes` no mesmo `motor.py` da árvore de trabalho. Por isso repeti as duas medições
decisivas contra o `motor.py` **committado** (`git show HEAD:...`, commit `a44d0dce`), que é o
que `T-135` entregou e não contém a camada de `T-138`. Os dois resultados saem idênticos:
`citacoes 2 conferida(s)` com o passo do plano ancorado em zero, e `plan_found` com
`0 conferida(s)` para evidência inventada. Os achados 1 e 2 são sobre a entrega de `T-135`, e
nada aqui julga `T-138`, que não é minha ordem.


## Achados

### 1. `bloqueante` — `plan_found` com `citacoes 2 conferida(s)` cujo único passo do plano tem zero citações conferidas

A conclusão que a entrega escreve em §4, no docstring do código e no próprio título — *"conferir
existência move o veredito de 'cadeia bem formada' para 'cadeia bem formada **e ancorada**'"* —
não se sustenta como escrita. O veredito pode certificar uma cadeia **inteiramente não ancorada**
enquanto a linha ao lado dele anuncia citações conferidas.

Medido. Três métodos: um alcançável, cuja evidência é uma referência inventada sem o prefixo
`citation:`; dois inalcançáveis (pré-condições que nada satisfaz), cada um com uma citação
válida para `AGENTS.md`:

```
python research/ferramentas/harness/motor.py caso.json --saida out
status            plan_found
passos            1
citacoes          2 conferida(s) — que a linha citada sustente o efeito declarado NAO e conferido
auditor           0 verificado
```

E o caminho que esse veredito certifica, lido do `resumo.json` que a própria entrega produziu:

```
caminho -> [{"rotulo": "usado",
             "referencias": ["method:usado", "fonte totalmente inventada, nenhum arquivo"]}]
```

**Zero das 2 citações conferidas pertencem ao plano.** Elas estão penduradas em métodos que a
busca nunca usou. O número é uma propriedade do arquivo submetido, não do veredito — e como
qualquer `caso.json` pode carregar métodos inalcançáveis com citações válidas, o número é
inflacionável de fora, sem nenhum custo, por quem escreve a entrada.

Isto não é o mesmo defeito que a §4 declara honestamente. A §4 diz que a conferência não julga
se a linha **sustenta** o efeito, e isso está certo e bem declarado nos três lugares. O que
mostro aqui é anterior a qualquer juízo de sentido: o passo certificado pode não ter **nenhuma**
citação, e a saída ainda assim reporta um número positivo. A instrução 3 pedia que o veredito
carregasse o fato; ele carrega um fato sobre outra coisa.

**Menor conserto, e não exige experimento novo nem dado novo:** a `resumo()` já calcula
`caminho[].referencias`. Contar ali as referências que começam com `citation:` e imprimir os
dois números — conferidas na entrada e conferidas **no caminho** — fecha o achado. Se os dois
forem iguais, nada muda para quem lê hoje; quando divergirem, era exatamente o caso que a linha
atual esconde.

### 2. `maior` — a §7 afirma que "um caso com citação inventada agora não roda", e ele roda

A frase é o que a §7 usa para dizer o que a tarefa destrava, e é ela que a proposta 1 da outbox
herda como premissa. Medido, com a evidência única do método sendo uma referência inventada:

```
status            plan_found
citacoes          0 conferida(s) — ... NAO e conferido
auditor           0 verificado
```

Ancoragem é **opt-in**: a instrução 1 da tarefa autoriza explicitamente que referência sem o
prefixo `citation:` passe (`claim:0`, que o próprio motor gera). O código está certo — segue a
instrução à risca, e não faço disto achado contra o código. O defeito é de escopo na **prosa**:
nada obriga um `caso.json` a usar a forma `citation:`, então um corpus 100% inventado continua
devolvendo `plan_found`. O que mudou é que ele agora imprime `0 conferida(s)` — sinal real, mas
que só protege quem lê a linha inteira, e a §7 convida a não precisar ler.

**Menor conserto:** trocar *"um caso com citação inventada agora não roda"* por *"uma citação
`citation:` que não resolve agora não roda; referência que não usa essa forma continua passando
sem conferência, e a saída a reporta como `0 conferida(s)`"*. Uma frase, e o alcance da §7 passa
a caber na medição.

### 3. `maior` — a única corrida da entrega sem artefato regenerável é justamente a linha do caso feliz, e é o defeito que `RC-T-134` chamou de bloqueante uma tarefa antes

A tabela da §2 tem quatro linhas. Três reproduzi à mão e batem. A quarta — *"caso feliz
(`C-074`) · `plan_found` · `citacoes 3 conferida(s)` · 0"* — não tem artefato em lugar nenhum:

```
ls research/tarefas/T-135/outbox/          # propostas.md  resultado.md
grep -rl "citation:" --include=*.json .    # so .rag/harness-piloto/*, que tem 2 citacoes, nao 3
```

Não existe `caso.json` de `C-074` no repositório, e o teste de `research/testes/operacao.test.js`
exercita um caso feliz de **1** citação, não de 3. `RC-T-134` achado 1 é bloqueante exatamente
por isto — *"nenhuma das duas corridas tem artefato regenerável"* —, e a outbox de `T-135`
repete a forma: dois arquivos, nenhum caso.

Por que **`maior`** e não `bloqueante`, ao contrário de `RC-T-134`: lá as duas corridas
sustentavam a entrega inteira e a decisão de não rodar sete claims. Aqui a capacidade que a
linha alega está independentemente demonstrada — o teste committado regenera três das quatro
linhas, e eu regenerei um caso feliz de 3 citações que devolve `plan_found` com
`citacoes 3 conferida(s)`. O que fica sem lastro é a afirmação específica sobre `C-074`, não a
conclusão.

Conferido de novo ao fechar esta revisão, e continua ausente:

```
find . -name "c074-caso.json" -o -name "c081-caso.json"   # nada
```

**Menor conserto:** anexar `outbox/tabelas/caso-C-074.json` (a outbox já permite
`tabelas/*.json`) com o comando e a saída, ou trocar a linha por um caso feliz sintético igual
ao do teste. Nada mais muda no texto.

### 4. `menor` — `validar.js` reporta 4586 documentos, a entrega declara 4560

Rodado agora: `[RESEARCH] PASSOU: 4586 documentos, 4586 IDs`. A divergência é de 26 e o número
cresce com a atividade do repositório — houve commits entre a entrega (19:16) e esta revisão —,
então não a leio como número inventado. Registro porque contagem sem instante colado nela não é
reconferível. **Menor conserto:** datar o número, ou citar só que passou.

### 5. `menor` — `conferidas` incrementa antes da checagem de intervalo, e a mensagem de diretório mente

`conferidas += 1` acontece logo após `is_file()`, antes de validar `ini`/`fim`. Hoje é inócuo
porque qualquer quebra aborta e o número nunca é lido. Torna-se errado no instante em que
alguém trocar recusa por relatório. E uma `citation:` apontando para um **diretório** recusa
com *"arquivo citado nao existe"*, quando ele existe e não é arquivo. **Menor conserto:** mover
o incremento para depois das validações; separar a mensagem de diretório.


## Explicação rival

**Rival 1, para o achado 1: "o número está certo, o leitor é que erra."** Seria a explicação
mais barata — a conferência é da entrada, e a entrada é o que o driver recebe. Ela **não se
sustenta**, porque a instrução 3 da tarefa não pediu um número qualquer: pediu que *"o veredito
CARREGUE o fato"*, e a §3 da entrega afirma que carrega, imprimindo-o `ao lado do status`. Um
número que descreve o `caso.json` colado ao lado de um veredito sobre o caminho ótimo é o
mesmo defeito de composição que a `resumo()` já documenta no próprio arquivo (*"`plan_found`
sozinho engana"*, linhas 317-326): a correção anterior existiu porque um status colado a uma
grandeza que não é dele produz a leitura errada. Rival descartada pela medição do achado 1 —
2 conferidas, 0 no plano.

**Rival 2, para os achados 2 e 3: "a entrega não afirma o que li."** Contra-argumento honesto,
porque a §4 é escrupulosa e declara o limite três vezes. Mas o achado 2 não é sobre a §4: é
sobre a §7, cuja frase — *"um caso com citação inventada agora **não roda**"* — é uma afirmação
sobre comportamento, não sobre limite, e é falsa como medida. E o achado 3 não é sobre a §4
tampouco: é sobre uma linha de tabela apresentada como corrida real. As duas seções coexistem
no mesmo documento dizendo coisas de alcance diferente; a §4 não conserta a §7.

**Rival 3, para o conjunto: "a conferência não faz nada, o motor já recusava."** Descartada por
construção: rodei os três casos quebrados e todos abortam com código 2 **antes** de o motor ver
o problema (`conferir_citacoes(metodos)` na linha 441, `problema(...)` na 442), e o mesmo
`caso.json` sem a conferência produziria `plan_found`, que é precisamente o que `OP-528` e
`T-134` mediram. A conferência tem efeito real e ele é o que a entrega diz.


## O que não caiu

Bastante, e vale dizer com a mesma clareza dos achados. Ataquei a entrega por seis lados e a
maior parte resistiu inteira:

- **as três recusas são reais e reproduzi todas.** Não são afirmação de quem rodou: construí os
  `caso.json` do zero e as mensagens saem idênticas, com a mesma contagem de linhas do arquivo
  real. Código 2, antes do motor, com o método e a citação nomeados na mensagem;
- **o ramo (a) não disparou, e tentei fazê-lo disparar.** A conferência é estritamente
  existência e limites de linha; não há nenhum juízo de conteúdo no caminho do código;
- **o ramo (b) não disparou.** `versoes/` intacto, 0 arquivos modificados;
- **o limite está declarado nos três lugares prometidos** — docstring, stdout e `resumo.json`
  — e o texto do `nao_garante` viaja dentro do JSON, não só no stdout. Isso é mais do que a
  instrução 4 exigia, e é a parte mais bem-feita da entrega: um `resumo.json` lido daqui a seis
  meses carrega o limite junto;
- **o teste é honesto sobre a própria ausência**: sem `python` no PATH ele declara que não
  exercitou em vez de passar mudo. Conferi que nesta máquina ele exercitou;
- **`npm test` bate no número exato declarado**, e o teste da conferência aparece passando.

Também **não caiu** o desenho de recusar em vez de avisar, que é o coração da tarefa: a
instrução 2 foi cumprida sem meio-termo, e a mensagem nomeia qual método e qual citação
quebrou. E não caiu a honestidade da §4 — ela declara um limite que muitas entregas teriam
escondido, e os achados 1 e 2 são sobre outras seções contradizerem-na, não sobre ela.

**O achado 1 invalida a conclusão como escrita, não o trabalho.** O código faz o que a tarefa
pediu; o conserto é contar no caminho e imprimir dois números, com dado que o driver já tem.


## Oportunidades

Registradas nesta rodada. As duas primeiras são as propostas que o executor deixou na outbox e
que aceitei como oportunidade (a decisão de propostas está no rodapé de
`research/tarefas/T-135/outbox/propostas.md`):

- **`OP-536`** *(registro)* — conferir existência da citação não confere sentido, e esse degrau
  não tem dono. Aceita: nasce do resultado e o degrau é real. Nomeia o precedente de
  `RC-T-134` achado 3, onde uma citação de `C-081` tinha âncora falsa;
- **`OP-537`** *(registro)* — `execucao.schema.md` não declara a forma
  `citation:<caminho>#L<a>-L<b>`. Aceita, e conferi o fato: o schema tem 149 linhas e a string
  `citation` aparece em **uma** (linha 117), dentro de prosa sobre uma corrida passada, nunca
  como especificação de formato;
- **`OP-538`** *(defeito, `divergencia-nao-comparada`)* — achado meu, pela pergunta 10. A
  `prova-contexto.md` deste bundle traz `## Exclusoes` e `## Referencias nao resolvidas`
  **vazias**, e `bundle/arquivos/` não congela **nenhuma** das seis ENTRADAS POR CAMINHO que a
  `tarefa.md` nomeia — `motor.py`, `PROVENIENCIA.md`, `execucao.schema.md`,
  `T-134/outbox/resultado.md`, `RC-T-126-*.md` e `.rag/harness-piloto/caso.json`. Desde
  2026-08-25 a leitura dessa tabela é o que substituiu a separação entre quem escolhe as fontes
  e quem mede dentro delas; uma tabela que declara zero exclusões enquanto omite 6 de 6 entradas
  nomeadas não sustenta esse controle. **Aqui a conclusão sobreviveu** — li as seis do
  repositório vivo e todas apoiam a entrega —, por isso não é achado bloqueante contra `T-135`;
  mas o controle não funcionou, e é isso que fica registrado.

**Proposta 1 recusada** — *reabrir o lote de oito claims de `F-09` agora que a citação é
conferida*. Tem critério de morte e é desta pesquisa; falha na terceira pergunta. A justificativa
escrita é *"com a conferência de citação na porta, um corpus com citação inventada não roda
mais"*, e é a premissa que o achado 2 mede como falsa: ancoragem é opt-in, e o lote mediria quais
claims tiveram citação escrita, não quais têm cadeia ancorada. Recusar agora evita que a premissa
entre no contrato da tarefa derivada. Nada impede repropô-la depois que o achado 1 for resolvido,
com a base corrigida — mas a tese substituta é de quem propõe, não minha.

