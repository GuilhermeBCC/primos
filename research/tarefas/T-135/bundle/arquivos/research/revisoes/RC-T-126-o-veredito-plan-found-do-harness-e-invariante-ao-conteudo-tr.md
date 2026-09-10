---
id: RC-T-126
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-126
ator: agente-2
severidade: bloqueante
estado: resolvida
origem: revisao critica avulsa
criado_em: 2026-08-31
atualizado_em: 2026-09-04T14:55:45-03:00
---

# RC-T-126 — o veredito plan_found do harness e invariante ao conteudo: trocando a forma fechada por uma falsa o motor devolve plan_found identico, 3 passos, toca_conjectural falso e auditor verificado — logo o par caso/controle nao da conteudo nenhum ao claim, e essa afirmacao ja foi escrita no dossie canonico de C-074

## Contrato e execução

`T-126` prometeu quatro coisas: (i) levar o dossiê de `C-074` de 4 seções às 7 do
`evidencia.schema.md` usando **só artefato já em disco**; (ii) preservar transcrição e digests;
(iii) rodar o harness como passo obrigatório, com o claim como destino; (iv) medir o custo e
dizer o que generaliza para os outros 69.

**(i), (ii) e (iv) foram cumpridas, e eu confirmei cada uma no disco.** O dossiê tem 9 seções
(`grep -n '^## ' research/evidencias/brain/C-074/evidencia.md`), `compare-claim --claim C-074`
devolve `{"ok": true, "issues": []}` com os três digests intactos, e `validar.js` passa
(4491 documentos hoje, contra 4485 declarados — a diferença é documento criado depois da
entrega, não regressão). Os números que o dossiê importa de `T-095` estão corretos linha a
linha: `39/39` para `c₃` contra `p(p−1)(p−5)/48` (L139–L141), `30/30` janelas de 10 primos para
`k=4` (L227), posto 9 com excesso 30 (L185), e a forma `[p²−22p+81+4a²]/1536` (L193–L196). As
três `citation:` do `caso.json` apontam para linhas que **de fato dizem** o que os métodos
afirmam — conferi as três.

**A lacuna está em (iii).** A entrega e o dossiê não param em "rodei o harness": ambos afirmam
que o par caso/controle **dá conteúdo** ao veredito. A entrega, §2: *"O controle é o que dá
conteúdo ao caso... Um harness que só soubesse dizer sim não teria dito não aqui."* O dossiê,
seção `Controles e ground truth`, repete a frase quase palavra por palavra. Essa afirmação é o
que eu medi, e ela não sobrevive.

## Achados

### Achado 1 — `bloqueante` — o veredito do harness é invariante à verdade do que se declara

**Medição.** Reconstruí o `caso.json` da entrega em forma executável e rodei duas vezes,
mudando **um único campo**: a forma fechada dentro do efeito `P5` (que é também o `criterio`).

| corrida | forma fechada em `P5` e no `criterio` | status | passos | `toca_conjectural` | auditor |
|---|---|---|--:|---|---|
| A | `[p^2 - 22p + 81 + 4a^2]/1536` (a verdadeira) | `plan_found` | 3 | falso | `0 verificado` |
| B | `[p^2 - 999p + 7 + 13a^2]/1000` (inventada por mim) | `plan_found` | 3 | falso | `0 verificado` |

Saídas **idênticas em todos os campos impressos**, inclusive `first_verified_solution`,
9 contadores determinísticos e auditor independente aprovando. Comando:
`python research/ferramentas/harness/motor.py <caso>.json --saida <pasta>`.

**Por que acontece, lido no código e não suposto.** Em `motor.py:216-236`
(`ProponenteCorpus.structured`) a aplicabilidade de um método é `set(pre) <= set(afirmado)` e o
avanço é `(afirmado - apaga) | eff != afirmado` — comparação de **strings**. O `criterio` da
entrada vira `success_criteria` do problema (`motor.py:150-168`), e o último método declarado
tem esse mesmo texto como `efeitos`. Ou seja: o critério de sucesso é uma string que o próprio
autor da entrada escreveu como efeito de um passo seu. Fechar o destino é reencontrar a própria
frase. Nada no motor avalia aritmética, e — como a própria entrega registra em `Limitações` — ele
carrega a `citation:` pelo caminho sem abrir o arquivo.

**Consequência para o claim, e é aqui que vira bloqueante:** `plan_found` não é evidência sobre
`c₄(P_p)`. É evidência de que a entrada é uma cadeia bem formada. A frase *"o par caso/controle
é o que dá conteúdo ao `plan_found`"* está **escrita no dossiê canônico**
`research/evidencias/brain/C-074/evidencia.md`, seção `Controles e ground truth` — não apenas na
entrega. Um leitor futuro lê ali um controle que não controla nada.

**Menor conserto:** na entrega e no dossiê, trocar a frase de conteúdo por uma de estrutura —
*"o harness confirma que a rota declarada de `T-095` até `C-074` é uma cadeia bem formada de 3
passos não-conjecturais, e nada além disso: o motor compara strings e não avalia a fórmula"* — e
acrescentar às `Limitações` a linha que falta: *"o veredito é invariante à verdade do efeito
declarado; medido em `RC-T-126` trocando a forma fechada por uma falsa, com saída idêntica"*.
Não é preciso remover o harness da seção: basta que ele deixe de ser lido como controle de
mérito. Registrado em `OP-528`.

### Achado 2 — `bloqueante` — o controle não isola `a`, e não distingue as duas causas

A entrega descreve o controle como *"o mesmo, **sem** a coordenada `a`"* e conclui que remover
`a` torna o destino inalcançável. Mas o próprio texto da entrega diz, três linhas abaixo, que no
`controle.json` *"os dois métodos passam a ser `montar_sistema_k4_so_p` e `resolver_exato_so_p`"* —
isto é, o terceiro método, o único que declara o critério, **foi retirado**. As duas
manipulações foram feitas juntas.

**Medição.** Separei as duas:

| variante | o que mudei em relação ao caso A | status |
|---|---|---|
| CTRL-A | removi só `P2` do corpus, mantendo os 3 métodos | `no_verified_path` / `frontier_exhausted` |
| CTRL-B | mantive `P2`, removi só o método que declara o critério | `no_verified_path` / `frontier_exhausted` |

Os dois dão o mesmo veredito. O controle da entrega não tem poder de discriminação entre
*"`a` é aritmeticamente necessária"* e *"cortei um elo da cadeia declarada"*, e é a primeira
leitura que a entrega e o dossiê publicam.

**Nota de justiça, e ela importa:** a proposição de fundo — `c₄` não fecha sobre base só-`p` — é
**verdadeira e medida**, mas por `T-095` §9.1 (L383–L389), com um instrumento que resolve
sistemas lineares em racionais exatos. Quem provou isso foi `T-095`, não o harness. O erro é de
atribuição de mérito ao instrumento errado, não de conteúdo matemático.

**Menor conserto:** atribuir o controle positivo a `T-095` §9.1, onde ele foi de fato medido, e
descrever o controle do harness pelo que ele é — remoção simultânea de uma asserção do corpus e
do método terminal.

### Achado 3 — `maior` — a seção `Proveniência e reprodução` do dossiê canônico não reproduz

O dossiê afirma: *"O `caso.json` e o `controle.json` estão transcritos na entrega de `T-126`"*.
As duas metades são falsas, e a segunda sem atenuante.

1. **O `caso.json` transcrito não roda.** Copiei o bloco de `resultado.md` §2.1 verbatim para um
   arquivo e executei. Saída:
   `File "motor.py", line 365, in main / metodos = [metodo(m["id"], m["rotulo"], ...` →
   **`KeyError: 'rotulo'`**. Os três métodos não têm o campo `rotulo`, que `motor.py:365` exige.
   Além disso os `pre` estão elididos como `"P1: ..."`, `"P3: ..."`, `"P0: ..."` — e como a
   comparação é de string exata, mesmo com `rotulo` presente nenhum método casaria e o resultado
   seria `no_verified_path`: **o oposto do que a entrega publica**. A entrega intitula esse bloco
   *"transcrito para ser regenerável"*, e ele é as duas coisas que o título nega;
2. **O `controle.json` não está transcrito.** Ele é descrito em uma frase de prosa. A corrida que
   a entrega chama de *"o que dá conteúdo ao caso"* é a única das duas que ninguém consegue
   repetir a partir da entrega. A `outbox/` tem só `resultado.md` e `propostas.md`, embora o
   `manifesto.md` do bundle permita `tabelas/*.json`.

**Menor conserto:** gravar `caso.json` e `controle.json` como arquivos em
`research/tarefas/T-126/outbox/tabelas/`, com `rotulo` e com os `pre` completos, e conferir que
rodam antes de a frase de reprodução ficar no dossiê.

### Achado 4 — `maior` — a tabela de `Exclusões` está vazia e todas as fontes da tarefa estão fora do bundle

Esta é a pergunta 10 do meu papel, que existe exatamente porque o executor montou o próprio
bundle. `bundle/prova-contexto.md` traz `## Exclusoes` **vazia** e `## Referencias nao
resolvidas` **vazia** — a leitura natural é "nada ficou de fora". Mas nenhuma destas está entre
as 37 fontes incorporadas, e todas são nomeadas pela `tarefa.md` ou usadas pela entrega:

| fonte ausente | quem a exige |
|---|---|
| `research/tarefas/T-095/outbox/resultado.md` | instrução 3; **é a fonte de toda evidência nova** |
| `research/schemas/execucao.schema.md` | instrução 5, "as duas cautelas" |
| `research/ferramentas/harness/motor.py` | instrução 5, passo obrigatório |
| `research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md` | instrução 3 |
| `research/evidencias/brain/C-074/evidencia.md` | é o objeto que a tarefa edita |

O bundle está completo em governança e schemas e vazio em tudo que a tarefa mede. O controle que
substituiu a separação montador × executor (`PAPEIS.md` §8) não tem sobre o que operar aqui.

**Isto não invalida a conclusão** — as fontes existem no repositório vivo, o executor
evidentemente as leu, e eu reconferi os números nelas. É defeito do instrumento de auditoria, não
da medição. Registrado em `OP-527`.

**Menor conserto:** ou incorporar as cinco, ou declará-las na tabela de `Exclusões` com o motivo.

### Achado 5 — `menor` — `plan_found` citado como sustentação em `Resultado esperado e obtido`

A seção diz: *"O harness, recebendo o estado da arte como corpus e este claim como destino,
devolveu `plan_found` em 3 passos sem passo conjectural"*, numa seção cuja função no schema é
declarar o que foi obtido. Pelo Achado 1 essa frase não acrescenta obtenção nenhuma ao que as
duas linhas anteriores já dizem. **Menor conserto:** mover a frase para `Controles e ground
truth`, já corrigida pelo Achado 1, e deixar `Resultado esperado e obtido` com as duas pernas
reais.

### Achado 6 — `menor` — a justificativa nova para `R3` foi escrita, e ela apoia-se numa perna não reproduzida

O ramo (c) do critério de morte **não disparou** — nenhum campo de classificação foi tocado, e eu
confirmei no front matter (`rigor: R3`, `estado_epistemico: confirmado_no_escopo`,
`originalidade: conhecida`, todos da fase `preparada`). Mas o dossiê passou a conter uma frase
nova que *sustenta* `R3`: *"O rigor `R3` do front matter se apoia nessas duas pernas juntas"* —
sendo a perna (1) `c5_frobenius_verify.js` em 147 primos, que o próprio dossiê declara **não
reexecutada**, e a perna (2) `T-095`, que se declara **R2**. Escrever a justificativa de uma
classificação não é atribuí-la, então (c) segue não disparado; mas a justificativa é mais firme
que as pernas. **Menor conserto:** *"o `R3` herdado da fase `preparada` não foi reconferido por
este dossiê; as duas pernas aqui reunidas são uma referência não reexecutada e uma medição
própria R2"*.

## Explicação rival

**A mais barata que produz o mesmo resultado, e ela não foi excluída — é o Achado 1.**

A entrega quer que se leia: *o harness recebeu o estado da arte e o claim, e concluiu que a rota
fecha; o controle mostra que ele saberia dizer não.* A rival é:

> `plan_found` ⟺ o autor escreveu um método cujo `efeitos` contém, string por string, o
> `criterio`, com todos os `pre` satisfeitos por asserções que ele mesmo pôs no corpus.
> `no_verified_path` ⟺ ele não escreveu. Os dois vereditos ficaram fixos no instante em que os
> dois JSONs foram escritos, antes de qualquer busca.

A rival explica **as duas** corridas sem invocar nenhuma propriedade de `c₄(P_p)`, e é
estritamente mais barata. Ela é testável, eu a testei, e ela passou: a corrida B, com uma fórmula
que inventei, produziu saída idêntica à corrida A. A entrega não a considerou — e é justamente o
caso que o gate de tautologia do meu papel (§3) descreve: **erro zero, ou veredito verde, não
protege contra o objeto medido estar errado.**

Registro o que atenua: a entrega **antecipou o vizinho** desta objeção. As `Limitações` do dossiê
já dizem *"o harness cita, não confere"* e *"o corpus do harness foi declarado por quem rodou"*.
Faltou o passo seguinte — que o **efeito** também é declarado por quem rodou, e que é o efeito, e
não a citação, que fecha o destino.

## O que não caiu

Muita coisa, e mais do que caiu:

- **o dossiê está completo e correto no que importa.** 9 seções, as 7 do schema mais as 2 de
  transcrição legada preservadas. Nenhum digest tocado, `compare-claim` `ok: true`,
  `validar.js` passa;
- **os ramos (a), (b) e (c) do critério de morte realmente não dispararam.** Nenhuma seção exigiu
  experimento novo, nenhuma classificação foi inventada, nada divergiu do legado. Conferi os três;
- **cada número novo do dossiê está correto e rastreável.** 39 primos, 9 monômios, excesso 30,
  posto 9, resíduo zero 39/39, 30/30 janelas, `c₃` 39/39 contra a forma clássica — todos batem
  com `T-095/outbox/resultado.md` nas linhas citadas. Nada foi inflado;
- **as três `citation:` do `caso.json` apontam para linhas que dizem o que os métodos afirmam.**
  Isso não era garantido — o motor não confere — e mesmo assim está certo;
- **a honestidade sobre a perna (1) é exemplar.** A entrega poderia ter apresentado
  *"Evans+1981 reproduzido, 147 primos"* como reprodução; declarou, três vezes, que é referência
  e que o script não foi reexecutado;
- **a medição de custo e a estimativa para os 69 são o melhor da entrega**, e são o produto
  declarado da tarefa. A frase *"quem dimensionar os 69 pela minha medida vai subestimar"*,
  escrita pelo próprio executor contra o próprio resultado, é o oposto de conclusão inflada.
  Nada nos meus achados a toca;
- **a declaração de `executor == montador` na §0**, sem enfeite, num lugar onde omitir seria fácil.

Nenhum dos seis achados atinge o dossiê como registro de `C-074`. Todos atingem uma coisa só: o
que o harness foi declarado ter demonstrado. **Invalida em parte, não no todo.**

## Oportunidades

- **`OP-528`** (`defeito`, `passivo-cientifico`, alvo `agente-cientifico`) — o veredito do harness
  é invariante à verdade do efeito declarado, com a medição da corrida B junto. Alcança qualquer
  tarefa futura que use o harness como controle, e não só esta;
- **`OP-527`** (`defeito`, `residuo-de-conserto`, alvo `revisor-critico`) — tabela de `Exclusões`
  vazia com todas as fontes da tarefa fora do bundle: a pergunta 10 fica sem objeto exatamente
  onde ela foi criada para morder;
- **`OP-525`** e **`OP-526`** — encaminhadas das propostas 3 e 4 do executor, conforme §12.

**Decisão sobre `outbox/propostas.md` (§12), as quatro com motivo escrito:**

| # | decisão | motivo |
|---|---|---|
| 1 | **aceita** → `T-129` | tem critério de morte com os dois desfechos como resultado, é desta pesquisa, e nasce do que a própria entrega declarou faltar ("quantos dos 69 têm evidência própria") |
| 2 | **aceita** → `T-130` | critério de morte duplo (duplicata → falha; se escrito → tem de recusar entidade com parecer bloqueante e `compare-claim` não-`ok`), e nasce da §5 item 2 da entrega |
| 3 | **encaminhada** → `OP-525` | é registro de limite, não tarefa: não pede trabalho, pede que se saiba antes da primeira promoção real |
| 4 | **encaminhada** → `OP-526` | é registro de limite do harness. Aceito com ênfase: o Achado 1 mostra que o limite é maior do que a proposta descreve |

Nenhuma foi recusada. As duas tarefas saíram com `classe: pesquisa` por default, avisado pela
ferramenta — a proposta 1 pedia `conclusao-alem-da-amostra` dentro do `porque`, e `propostas.md`
não tem campo para carregá-la (`OP-291`).

## Como repetir as minhas medições

Os quatro JSONs que usei são reconstruíveis em um passo a partir de `resultado.md` §2.1:
acrescentar `"rotulo"` a cada método, substituir os `pre` elididos (`"P1: ..."`) pelas strings
completas do `corpus`, e então:

- **A** — como acima → `plan_found`, 3 passos;
- **B** — em A, trocar `[p^2 - 22p + 81 + 4a^2]/1536` por `[p^2 - 999p + 7 + 13a^2]/1000` nos
  **dois** lugares (efeito `P5` e `criterio`) → `plan_found`, 3 passos, saída idêntica a A;
- **CTRL-A** — em A, remover `P2` do `corpus` → `no_verified_path`, `frontier_exhausted`;
- **CTRL-B** — em A, remover o método `identificar_com_eps1981` → `no_verified_path`,
  `frontier_exhausted`.

Comando em todas: `python research/ferramentas/harness/motor.py <entrada>.json --saida <pasta>`.
Motor `v001-9d1da09bef44`, o mesmo que a entrega declara.
