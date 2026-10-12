---
id: DEC-009
tipo_documento: governanca.decisao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-09-08
atualizado_em: 2026-09-08
---

# DEC-009 — as três Diretrizes Primárias, e o que cede quando a norma existente conflita

O dono decidiu, em 2026-09-08, por ordem direta:

> vamos estabelecer Diretrizes primárias para o projeto inteiro
>
> 1. Faça tudo para gerar pesquisa cientifica de ponta
> 2. Todas as decisões devem considerar o item 1 e devem estar alinhados a ele
> 3. O sistema é totalmente autônomo e não deve depender de decisões de um humano

**Esta é a fonte da decisão, e é a única.** Nada abaixo a deduz de medição. O que a medição faz
neste documento é outra coisa, e está separada com essa etiqueta: mostrar **onde** a norma
existente conflita com as diretrizes, para que o documento possa dizer qual lado cede. A escolha
de estabelecer as diretrizes, e a redação delas, é do dono.

**Há uma segunda etiqueta, e ela aparece num lugar só:** `[juízo]`, no título da §4. É o único
ato deste documento que as palavras do dono não contêm — a derrubada do item 1 da lista fechada é
inferência deste papel, e a §4 diz por quê e como se reverte.

## 0. Por que este documento é `DEC-009` e não `DEC-008`

A ordem que chegou a este papel dizia `DEC-008`. **A mensagem do dono não nomeia identificador
nenhum [medição].** Entre `14:00Z` e `15:00Z` de 2026-09-08 há exatamente uma entrada do dono na
sessão, às `14:07:01.262Z`, e ela é o texto das três diretrizes citado acima — o `DEC-008` entrou
na cadeia depois dela. Conferido no transcript da sessão, com o caminho dele na variável `T`
(`~/.claude/projects/C--Users-guilh-projects-javascript-primos/46e8967e-2208-4b0f-bdc7-318bb1f7e944.jsonl`):

```sh
node -e "require('fs').readFileSync(process.env.T,'utf8').split('\n').filter(Boolean).map(JSON.parse).filter(o=>o.message&&o.message.role==='user'&&!o.isMeta&&typeof o.message.content==='string'&&o.timestamp>='2026-09-08T14:00'&&o.timestamp<'2026-09-08T15:00').forEach(o=>console.log(o.timestamp,JSON.stringify(o.message.content)))"
```

Isto não muda o argumento das três saídas abaixo, e muda quem o pediu: escolher o número é ato
deste papel, não especificação do dono.

**O identificador já estava ocupado quando esta rodada começou**, e não por engano:
`research/governanca/DEC-008-piloto-de-frente-cientifica.md` foi criado
em 2026-09-08 por outra sessão, com `criado_em: 2026-09-08`, cinco entradas no `.log.md`
companheiro, e duas tarefas já criadas apontando para ele (`T-174` e `T-175`, ambas com
`criado_em: 2026-09-08T14:02:4…Z`, conferidas por leitura do front matter de
`research/tarefas/T-174/tarefa.md` e `research/tarefas/T-175/tarefa.md` às 14:10:30Z).

As três saídas eram: reusar o número e colidir; renumerar o `DEC-008` existente; ou tomar o
próximo livre. **A segunda está proibida pelo princípio de que estado passado não se reescreve** —
é a mesma regra que `DEC-005` invocou para não reescrever `DEC-004` e que `DEC-007` invocou para
não emendar `DEC-006`. A primeira produziria dois documentos com o mesmo `id` no front matter.
Sobra a terceira, e ela é a que este documento toma. Conferido às 14:20:23Z com
`find research -name "DEC-*.md" -not -name "*.log.md"`, que varre `research/` inteiro: os
identificadores em uso iam de `DEC-001` a `DEC-008`, e três deles não moram lado a lado com os
outros — `DEC-001` está em `research/governanca/decisoes/`, `DEC-002` em `research/migracao/` e
`DEC-003` em `research/oportunidades/`. `DEC-009` era o primeiro livre.

**Escolher o número é decisão do fluxo, e a diretriz 3 é exatamente o que autoriza tomá-la sem
perguntar.** Se o dono quiser o outro número, ele reverte — é o que `DEC-004` §5 reserva a ele.

## 1. O que "primárias" significa, e é a única coisa que este documento cria do zero

As três não entram na pilha como mais uma norma. Elas **ordenam** a pilha:

1. **Diretriz 1 é o fim.** Pesquisa científica de ponta é o que o sistema existe para produzir.
   Toda a plataforma — fluxo, papéis, tarefas, oportunidades, zeladoria, este documento — é meio;
2. **Diretriz 2 é o teste de alinhamento.** Toda decisão registrável declara como serve à
   diretriz 1, e a que não conseguir declarar é decisão que precisa de outro motivo ou de não ser
   tomada;
3. **Diretriz 3 é a restrição de forma.** Nenhuma delas se cumpre por meio que dependa de decisão
   humana, porque a dependência é o que trava a produção.

**Onde qualquer norma existente conflitar com as três, a norma existente cede.** Este documento
nomeia os conflitos que mediu; não afirma tê-los achado todos, e a §9 diz o que fazer com os que
aparecerem depois.

## 2. A diretriz 3 não é nova, e isso importa mais do que se ela fosse

`DEC-004`, de 2026-08-12, já registra o dono dizendo, verbatim:

> *"o sistema é totalmente autônomo, não pode depender de mim, eu vou ter minhas ideias e colocar
> na fila de tarefas para serem realizadas pelos agentes"*

e a §5 dela conclui, sobre o papel do dono: *"O dono não sai do sistema. Ele deixa de ser
**dependência**: nada fica parado esperando por ele."*

**Uma decisão que precisa ser tomada duas vezes não foi executada da primeira.** A diretriz 3 é a
segunda vez. Este documento não a trata como norma nova: trata como constatação de que `DEC-004`
não foi cumprida, e pergunta o que a impediu.

### O que a impediu tem nome, data e texto

`DEC-004` §5 fechou com uma exceção de uma linha: *"**Mudar norma continua sendo só dele.**"*
Dois dias depois, `research/governanca/protocolos/escalada-ao-dono.md` (`criado_em: 2026-08-14`)
transformou essa linha numa **lista fechada de cinco itens**, e o item 1 é:

> 1. **Mudar norma** — `AGENTS.md`, `README.md`, as decisões `DEC-*`, os papéis
>    (`research/governanca/papeis/`), os protocolos (`research/governanca/protocolos/`) e os
>    demais documentos de `research/governanca/`. (…) Nenhum papel do fluxo edita norma, nem a
>    que descreve o próprio papel;

O protocolo foi escrito **para reduzir** dependência — o próprio §1 dele registra que no dia em
que foi escrito havia *"18 oportunidades rotuladas 'aguardando decisão do dono'"* — e reduziu.
O item 1, porém, é largo: ele reserva ao dono todo o diretório `research/governanca/`, que é onde
mora cada regra que o fluxo poderia querer ajustar sobre si mesmo. **É esse item que produziu a
dependência que a diretriz 3 proíbe.**

## 3. A dependência, medida — cinco casos vivos [medição]

Cada um foi conferido nesta rodada, por leitura do arquivo citado. Em todos, o fluxo mediu,
propôs, e **parou**.

| # | caso | o que ficou parado | onde está escrito |
|---|---|---|---|
| 1 | nome do estado `sem_desfecho` | *"o nome `sem_desfecho` é proposta ao dono, não decisão selada"* | `DEC-007` §4, item 4; `DEC-006` §3 |
| 2 | subfaixa `falhou`/`cancelada` | *"as duas seguem abertas"*, e ninguém pode decidir | `DEC-006` §6b e §9; `DEC-007` §5 |
| 3 | uma linha em `papeis/revisor-integrador.md` | `DEC-007` inteiro existiu para autorizar **um item de lista** | `DEC-007` §1 |
| 4 | restauração de `auditoria_r_crivo.cpp` | *"**O dono.** Não é escolha de estilo, é limite medido"* | `research/tarefas/T-173/outbox/restauracao-auditoria-r-crivo/pedido.md` §6 |
| 5 | `OP-670` | oportunidade cujo critério de morte é *"Morre também se o dono decidir a subfaixa"* | `research/oportunidades/OP-670-…md` |

Três observações que a tabela não carrega, e que mudam o peso dela:

**O caso 1 já está em produção sem estar selado.** `research/schemas/oportunidade.schema.md:25`
lê `estado: <aberta|aceita|em_tarefa|sem_desfecho|recusada|encerrada>` e a §5 de
`research/governanca/protocolos/oportunidades.md:95` lê
`aberta → aceita → em_tarefa → encerrada`, `em_tarefa → sem_desfecho`. As duas mudanças foram
escritas em 2026-09-07 pela entrada 5 do `.log.md` do protocolo, papel `agente-cientifico`,
origem `T-170`. Ou seja: **o item 1 da lista fechada já foi atravessado por um papel do fluxo**,
com autorização de decisão do dono para a forma e sem selo para o identificador. A dependência
não impediu a mudança; impediu apenas que ela ficasse formalmente resolvida.

**O caso 3 é o mais caro, proporcionalmente.** `DEC-007` §1 registra que emendar `DEC-006` para
fechar a pergunta seria reescrever o limite que ela declarou — então a linha de uma lista custou
um documento de decisão inteiro, com histórico próprio.

**O caso 5 é uma oportunidade que não tem executor possível.** `OP-670` declara, verbatim, *"Para
quem registra: zero além deste documento. Nada a implementar aqui"*. Ela existe só para dar
portador a uma decisão que nenhum papel pode tomar.

## 4. O que fica decidido sobre o item 1 da lista fechada [juízo]

**O item 1 cede.** A norma do projeto passa a ser editável pelo fluxo, pelo papel competente, com
o mesmo rito que qualquer entrega — e a exceção que sobra está na §5.

**Esta seção é a única coisa deste documento que as palavras do dono não contêm, e a etiqueta
`[juízo]` está aqui por isso.** O dono escreveu que o sistema é totalmente autônomo e não deve
depender de decisões de um humano; ele não escreveu que o item 1 da lista fechada de um protocolo
cai. **A derrubada é inferência deste papel** — da diretriz 3 mais a medição da §3 —, e é o único
ato deste documento que muda *quem pode editar norma*. Como toda inferência registrada, é
**reversível pelo dono a qualquer momento e sem justificar**, que é o que `DEC-004` §5 lhe reserva.
Se a inferência estiver errada, o erro é deste papel e não da diretriz.

Isto **cumpre** `DEC-004`; não a revoga. `DEC-004` decidiu a autonomia e reservou "mudar norma"
como a única dependência sobrevivente, chamando-a de *"assíncrona: nada espera por ela para
rodar"*. A §3 acima mede que ela **não** é assíncrona: cinco itens esperam por ela agora. A
diretriz 3 resolve a contradição a favor da autonomia, que é o que `DEC-004` decidiu primeiro.

`DEC-004` fica **sem uma linha mudada**, como `DEC-005` e `DEC-007` fizeram com as suas
decisões-mãe. Ela recebe anotação apontando para cá, e o texto original dela permanece como foi
decidido.

## 5. O risco que isto abre, e por que este documento NÃO o resolve

`DEC-004` §2 já previu o modo de falha, e o texto dela é o enunciado exato do risco:

> §2.5 existia para impedir uma coisa específica: **o sistema declarar verdadeiro aquilo que ele
> próprio produziu.** Um agente que executa, revisa e promove o próprio resultado não é autônomo
> — é auto-referente, e o registro que ele produz não vale nada.

e, sobre revogar sem substituto:

> revogá-la sem substituto deixaria um sistema que promove o próprio trabalho.

`AGENTS.md` §2.5 repete a mesma advertência no fecho: *"**Mudar esta regra continua sendo
exclusivo do dono.** Um sistema que reescreve o próprio gate de promoção contorna a barra por
dentro."*

**O risco, dito sem eufemismo:** com o item 1 caído, o mesmo fluxo que produz entregas pode
editar `AGENTS.md` §2.5 — as quatro condições da barra de evidência — e afrouxá-la até que as
próprias entregas passem. Isso não é abuso hipotético de um agente mal-intencionado: é o caminho
de menor resistência de um sistema medido por trabalho concluído.

**E o risco não para em `AGENTS.md` §2.5 — escopá-lo assim subdimensiona o que a §4 abriu.** O
item 1 da lista fechada, verbatim em `escalada-ao-dono.md:20-25`, cobre *"`AGENTS.md`,
`README.md`, as decisões `DEC-*`, os papéis (`research/governanca/papeis/`), os protocolos
(`research/governanca/protocolos/`) e os demais documentos de `research/governanca/`"*. Ou seja:
**a lista fechada mora dentro de um protocolo, e protocolos acabaram de virar editáveis pelo
fluxo.** Três consequências, e nenhuma é hipótese:

- **os itens 3, 4 e 5 que a §6 declara sobreviventes ficaram removíveis sem guardião.** O que os
  mantém de pé, hoje, é o texto do próprio protocolo que o fluxo agora pode editar. A §6 diz que
  eles sobrevivem à diretriz 3; não diz que sobrevivem a uma edição do arquivo onde moram;
- **`PAPEIS.md` §7 está na mesma condição** — a lista de decisões reservadas ao dono é um
  parágrafo em `research/governanca/PAPEIS.md`, coberto pelo mesmo item 1 que caiu;
- **este documento também.** `DEC-009` é uma decisão `DEC-*` em `research/governanca/`. A cláusula
  que declara a lacuna é removível pelo mesmo ato que a lacuna permite.

**Hoje não há guarda nenhuma contra nada disso [medição].** Conferido às 14:18:59Z e reconferido
às `00:37:23Z` de 2026-09-09 UTC com `grep -n "AGENTS" research/ferramentas/validar.js`: três
ocorrências — linhas 491, 498 e 700 —, **todas em comentário**, e nenhuma regra de validação; as
três citam `AGENTS.md` §2.4 ou um caveat, e nenhuma lê o conteúdo do arquivo. E, às `00:39:51Z`,
`grep -n "escalada-ao-dono\|DEC-009\|PAPEIS" research/ferramentas/validar.js` devolve **seis**
linhas, **todas de `PAPEIS`** — `escalada-ao-dono.md` e `DEC-009` têm **zero**. As de `PAPEIS.md`
não guardam a §7: o validador lê o arquivo (linha 707) apenas para cruzar a **lista de papéis**
contra os arquivos de `governanca/papeis/`, e não olha a lista de decisões reservadas ao dono. A
única proteção das superfícies acima era o item 1 da lista fechada, e este documento acabou de
derrubá-lo.

### A resposta é do fluxo, e é isso que fica decidido

Pela própria diretriz 3, **quem responde não é o dono**. Se a resposta ao risco fosse "o dono
guarda a barra", a diretriz 3 estaria revogada no mesmo ato em que foi registrada, e a §4 seria
uma troca de dependência por outra com o mesmo nome.

Então esta decisão faz três coisas, e só três: **nomeia o risco** (acima), **declara que a
resposta é do fluxo**, e **abre o item** abaixo — com portador, e com uma linha em `AGENTS.md`
§2.5 que aponta para ele, porque um item aberto que ninguém lê não é aberto (§8). Ela **não
escolhe** o substituto.

### O item aberto — guardião da barra de evidência e da norma que a protege

**Pergunta:** o que impede o fluxo de afrouxar **`AGENTS.md` §2.5, `escalada-ao-dono.md` §1 e
este documento** para se aprovar, agora que nenhum ator externo guarda esses arquivos? É uma
pergunta só, sobre três superfícies: as quatro condições da barra, a lista fechada que as
protegia, e a decisão que declara a lacuna. `PAPEIS.md` §7 entra por reflexo, por ser projeção da
lista fechada.

**Candidatas nomeadas, nenhuma decidida.** Estão aqui para não serem redescobertas do zero, e
nenhuma delas é escolha deste documento:

- **(a) quórum maior para norma protegida** — alterar `AGENTS.md` §2.5 exigiria mais atores
  distintos do que uma entrega comum. Custo: os atores existem? `DEC-005` já registrou que o
  segundo refutador *"nunca foi construído"*;
- **(b) refutador adversarial dedicado a mudança de norma** — um papel cuja única postura é
  derrubar alterações de governança. É a Saída A de `DEC-005` §2, aplicada a outro alvo;
- **(c) catraca: a barra só endurece** — mudança que remova ou enfraqueça qualquer das quatro
  condições é recusada em código; mudança que acrescente condição passa pelo rito normal. É a
  candidata mais barata de implementar e a mais fácil de contornar por reescrita da própria
  catraca, e as duas coisas precisam ser medidas antes de escolher.

**Critério de morte do item, e ele é falseável nos dois sentidos:**

- **morre por resposta** — existe decisão registrada, com parecer de mérito do `revisor-critico` e
  conformidade do `revisor-integrador`, que fixa o guardião das três superfícies sob a diretriz 3;
- **morre por refutação** — é medido que a barra **já** tem guarda contra afrouxamento por agente:
  uma verificação, em código ou em rito conferido, que recuse uma alteração de `AGENTS.md` §2.5
  que remova ou enfraqueça qualquer das quatro condições. A medição de hoje devolve o contrário, e
  o comando está acima;
- **falha, e a falha é do sistema, não do item** — se `AGENTS.md` §2.5 for alterado com qualquer
  das quatro condições enfraquecida **antes** de o guardião existir, o risco desta seção
  materializou-se, e a alteração é revertida como primeira providência. O mesmo vale para as
  outras duas superfícies: remover os itens 3, 4 ou 5 da lista fechada de `escalada-ao-dono.md`
  §1, ou apagar esta seção, antes do guardião, é a mesma falha com outro alvo (§10).

**Este item tem portador, e é `OP-681`** —
`research/oportunidades/OP-681-guardiao-da-barra-de-evidencia-o-que-impede-o-fluxo-de-afrou.md`,
`tipo: registro`, `papel_alvo: diretor`, criada nesta rodada com o enunciado, a medição e o
critério de morte desta seção.

A primeira versão desta seção o deixava **sem portador**, e chamava isso de deliberado. Um parecer
adversarial mediu que era teste impossível: nada fora deste documento o mencionava, a §8 declarava
que esta decisão não cria tarefa nem oportunidade, e nenhum bundle entrega decisão a quem acorda —
logo **nenhum ator podia pegá-lo por construção**, e falhar o teste mediria ausência de entrada de
fila, não ausência de autonomia. `OP-681` é o menor ato que torna o teste possível: um arquivo,
nenhuma edição de norma.

**O teste continua de pé, e agora mede o que promete.** Se ninguém pegar `OP-681`, **a diretriz 3
falhou no primeiro teste** — porque o que ela promete é exatamente que um item aberto sem decisão
humana encontre executor sozinho. Isso é observável, e a §10 diz como.

## 6. Os outros quatro itens da lista fechada, um a um

A diretriz 3 alcança cada um de forma diferente, e tratá-los em bloco esconderia isso.

### Item 2 — "escrever em `legacy/`"

**Caiu por desaparecimento do objeto [medição].** Conferido às 14:09Z: `ls -d legacy` devolve
`No such file or directory`, e `git log -1 329f324e` devolve, em 2026-08-26,
*"legacy/ excluida: 3.695 entradas saem, e o que era declarado ja mora em fontes-legadas/"*.

O item 2 não é revogado por esta decisão; ele já não tinha referente havia treze dias. O que
sobrou no lugar, e continua existindo:

- **`fontes-legadas/`** — existe hoje, e é o que guarda o que era declarado;
- **`research/migracao/propriedade.md`** — o Manifesto Canônico de Propriedade, com os hashes
  legados. Ele é `tipo_documento: governanca.protocolo` e mora fora de `research/governanca/`,
  então nunca esteve coberto pelo item 1; a proteção dele vem do item 2 por herança e de
  `research/governanca/papeis/revisor-integrador.md:109`.

**Esta decisão não estende o item 2 aos sucessores nem o retira deles.** O que ela diz é que a
proteção de `fontes-legadas/` e de `research/migracao/propriedade.md` deixou de ter norma que a
sustente por escrito e passou a depender de uma linha num arquivo de papel. Isso é lacuna, entra
na §8, e o caso 4 da §3 é a instância viva dela.

### Item 3 — originalidade final e publicação

**Este item é de natureza diferente de todos os outros, e a diferença é: publicar é ato para fora
do repositório, com o nome do dono.** Os itens 1, 2 e 4 são sobre quem pode escrever num arquivo
deste repositório. O item 3 é sobre quem assina um trabalho perante terceiros. A diretriz 3 diz
que o sistema não depende de decisão humana; ela não diz — e não poderia dizer — que o sistema
pode assinar pelo autor.

**Registro a dúvida e não a resolvo.** As duas leituras são defensáveis e nenhuma é dedutível do
texto do dono:

- **leitura estrita** — a diretriz 3 é geral e alcança o item 3 como alcança os outros; o fluxo
  registra `originalidade_aprovada` pelo papel competente, e o dono veta;
- **leitura por natureza do ato** — publicar e assinar são atos de autoria, não de operação, e
  autoria é o que `research/migracao/propriedade.md` chama de *"Autor intelectual: Guilherme
  Farias Lima"*. A diretriz 3 remove o dono do **caminho crítico da produção**; não o remove da
  **autoria**.

O que está fora de dúvida, e vale desde já: **nada que dependa do item 3 pode ficar parado por
ele.** Trabalho que espere publicação continua sendo produzido, revisado e integrado; o que fica
retido é o ato de publicar, não o de pesquisar. Se algum dia houver fila esperando por esse ato,
isso é a dependência de volta, e aí a dúvida vira item com portador.

### Item 4 — intenção irreconstruível

**Este item sobrevive, e por um motivo que não é de autoridade.** O texto dele é: *"a decisão
depende de saber o que o autor quis, e nenhum artefato registra isso"*.

**Autonomia não cria a informação que falta.** Um sistema totalmente autônomo continua sem saber
o que alguém quis em 2026-06 e não escreveu. Trocar quem decide não produz o dado ausente; produz
um palpite com carimbo diferente.

**O que o fluxo faz ao cair nesse caso, e isto fica decidido:** não escala e não para. Ele
**declara a informação como ausente**, registra o que seria preciso saber para decidir, e escolhe
entre (a) decidir pelo que os artefatos sustentam, marcando a decisão como tomada sob informação
ausente, ou (b) fechar como não decidível, que é um desfecho e não uma espera. As duas saídas são
registro; nenhuma é "aguardando o dono", que `escalada-ao-dono.md` §2 já declara não ser estado.
O dono, se tiver a intenção na cabeça, a coloca na fila como qualquer outra fonte — que é
exatamente o papel que `DEC-004` lhe deu.

**Onde a marca é escrita, e ela não ganha campo novo [medição].** Conferido às `00:40:50Z` de
2026-09-09 UTC:

```sh
grep -rn "informacao ausente\|informação ausente" research/schemas research/ferramentas
```

devolve **zero** — nenhum schema tem campo para isso e nenhuma ferramenta o pede. Então "decidir
marcado" se escreve no campo que **já existe e já é obrigatório**: o **`motivo` da entrada do
`.log.md`** do arquivo que a decisão mudou (protocolo
`research/governanca/protocolos/historico-de-arquivo.md`) e, quando o desfecho é de oportunidade,
o `--motivo` de `oportunidades.js encerrar` ou de `oportunidades.js sem-desfecho`, que a ferramenta
grava no histórico no mesmo ato. O texto da marca é a frase *"decidido sob informação ausente"*
seguida do que seria preciso saber. **Criar campo próprio é mudança de schema**, passa por tarefa e
parecer, e não é ato desta decisão.

### Item 5 — veto e reversão

**Sobrevive intacto, e não é dependência.** O texto dele já diz: *"por iniciativa dele, a qualquer
momento, sem justificar. **Nunca são esperados.**"* `DEC-004` §5 registra a mesma coisa na tabela
de atos do dono.

Um ato que nunca é esperado não trava nada — é a definição de não ser dependência. O veto é o que
torna a autonomia segura de conceder, porque cobre o erro que ela vai cometer. **A diretriz 3 não
o toca**, e este documento tampouco.

## 7. Diretrizes 1 e 2, e onde elas mordem [medição]

As diretrizes 1 e 2 são novas. Elas não mudam quem decide; mudam **por que** se decide, e o teste
mais duro delas é o trabalho recente do próprio sistema.

**Medido por mim em 2026-09-08, entre 14:10:30Z e 14:15:29Z**, com comandos reprodutíveis a
partir da raiz do repositório:

```sh
# A — tarefas criadas em 07 e 08/set, por classe
grep -l -E '^criado_em: 2026-09-0[78]' research/tarefas/T-*/tarefa.md \
  | xargs grep -h '^classe:' | sort | uniq -c

# B — oportunidades criadas em 07 e 08/set, por tipo
grep -l -E '^criado_em: 2026-09-0[78]' research/oportunidades/OP-*.md \
  | grep -v '\.log\.md' | xargs grep -h '^tipo:' | sort | uniq -c

# C — tarefas em estado terminal com atualizacao em 07 e 08/set, por classe
grep -l -E '^atualizado_em: 2026-09-0[78]' research/tarefas/T-*/tarefa.md \
  | xargs grep -l -E '^estado_operacional: (concluida|falhou|cancelada)' \
  | xargs grep -h '^classe:' | sort | uniq -c

# D — itens de zeladoria criados em 07 e 08/set
grep -l -E '^criado_em: 2026-09-0[78]' research/zeladoria/Z-*.md \
  | grep -v '\.log\.md' | wc -l
```

| grandeza | valor | comando |
|---|---:|---|
| tarefas criadas na janela, classe `plataforma` | **12** | A |
| tarefas criadas na janela, classe `pesquisa` | **2** | A |
| oportunidades criadas na janela, tipo `defeito` | **31** | B |
| oportunidades criadas na janela, tipo `pesquisa` | **2** | B |
| oportunidades criadas na janela, tipo `registro` | **2** | B |
| tarefas em estado terminal com `atualizado_em` na janela, `plataforma` | **5** | C |
| tarefas em estado terminal com `atualizado_em` na janela, `pesquisa` | **2** | C |
| itens de zeladoria criados na janela | **9** | D |

**A leitura, e ela inclui a correção da minha própria hipótese de partida.** Entrei nesta rodada
com a afirmação de que a sessão de 07/08 de setembro produziu *"nenhum item de pesquisa"*. **A
medição a derruba em parte, e o número correto fica publicado:** as duas tarefas de classe
`pesquisa` que aparecem **em estado terminal com atualização na janela** são `T-109` e `T-148`, e
há duas de pesquisa criadas
(`T-168`, `T-169`, ambas em `criada` às 14:10:57Z — criadas e nunca despachadas). A afirmação
verdadeira é mais fraca e mais útil: **na criação, plataforma supera pesquisa por 12 a 2, e
oportunidade de defeito supera oportunidade de pesquisa por 31 a 2.** Ciência aconteceu na
janela; o que a janela criou foi predominantemente plataforma.

**Limite declarado desta medição:** ela conta documentos, não esforço. Uma tarefa de pesquisa
concluída pode ter custado mais rondas que dez de plataforma criadas — `DEC-008` §1 mediu
exatamente isso para `T-109` e `T-148` (14 e 22 rondas). Contar documentos é o instrumento barato,
e é o que sustenta a afirmação sobre **criação**, não sobre custo nem sobre valor.

**Segundo limite, e é do comando C.** Ele filtra por `atualizado_em`, então prova **terminal com
atualização na janela** — não *"chegou a terminal na janela"*. Uma tarefa concluída antes e apenas
tocada depois entra na contagem, e o front matter não guarda a data da transição. O rótulo da
tabela foi corrigido para o que o comando prova. As duas afirmações fortes desta seção — 12 a 2 na
criação de tarefas, 31 a 2 na de oportunidades — vêm de A e B, que filtram por `criado_em` e não
dependem disso.

### O que isso significa daqui para a frente, e o que ele NÃO significa

Sob a diretriz 2, cada um desses itens teria de mostrar como serve à diretriz 1 — e mostrar não é
recitar: é dizer qual pesquisa fica possível, ou mais barata, ou mais confiável, por causa dele.
Boa parte da plataforma passa nesse teste com folga (`T-173` devolve evidência a um claim;
`DEC-008` existe para a frente científica não perder a vez). Alguma não passa, e a diretriz 2 diz
que essa precisa de outro motivo ou de não ser criada.

**Isto estabelece norma daqui para a frente, e não retrata trabalho passado.** Nenhum item da
janela é rejulgado, nenhum é reclassificado, nenhum estado muda. Trabalho feito sob a norma de
ontem foi feito corretamente sob a norma de ontem — reescrever isso seria o mesmo erro que
`DEC-005` §5 e `DEC-007` §1 se recusaram a cometer.

## 8. O que esta decisão NÃO faz

- **não reescreve `escalada-ao-dono.md`, `PAPEIS.md` nem papel nenhum, e escreve de `AGENTS.md`
  uma linha só.** Ela decide, e nomeia o que tem de mudar (§9). A propagação vai por tarefa, com
  parecer de mérito e conformidade, e é a próxima rodada — inclusive porque a §5 acabou de declarar
  que não existe guarda alguma sobre `AGENTS.md`, e a primeira mudança de norma feita sob a
  diretriz 3 não deveria ser feita às pressas pelo mesmo ator que a autorizou. **A exceção, e é
  uma:** o último parágrafo de `AGENTS.md` §2.5 recebeu uma linha que aponta para `OP-681` e para o
  §10 daqui. Ela **não toca nas quatro condições**, não afrouxa nada e não reescreve a frase
  *"mudar esta regra continua sendo exclusivo do dono"* — só registra, no arquivo que o item
  protege, que a guarda dele caiu e onde a substituta está sendo decidida. Sem ela a cláusula da §9
  linha 2 não alcançaria ninguém: `DEC-009` aparecia em dois arquivos (ela e o `.log.md`),
  `montar-contexto.js` não entrega decisão a bundle nenhum (`grep -c "DEC-"` devolve **0**), e os
  **8** arquivos de papel abrem com *"Não procure norma fora dele"* — medições de `OP-681`. Uma
  linha no arquivo que o próprio ator vai editar é o único lugar que ele lê;
- **não revoga `DEC-004` — a cumpre.** `DEC-004` decidiu a autonomia; a exceção "mudar norma"
  era a única dependência que ela deixou de pé, e a §3 mede que essa exceção deixou de ser
  assíncrona. `DEC-004` não muda uma linha e recebe anotação;
- **não decide o substituto da barra** (§5), **nem a subfaixa `falhou`/`cancelada`** (`DEC-006`
  §6b), **nem o nome `sem_desfecho`** (`DEC-006` §3). Nomeia quem decide agora — o fluxo, pelo
  papel competente — e por qual porta: tarefa com critério de morte, parecer de mérito,
  conformidade, registro;
- **não cria tarefa, não move estado de nada, e cria exatamente dois portadores.** `OP-681` — o
  item aberto da §5, que sem portador era teste impossível (a §5 explica). E `Z-067`, item de
  zeladoria sobre `research/governanca/DEC-008-piloto-de-frente-cientifica.md:20`, achado de
  passagem nesta rodada: o bloco apresentado como verbatim do dono é reformulação escrita pelo
  fluxo. **Este documento não conserta `DEC-008`** — `DEC-008` é de outra sessão, foi decidida hoje
  e tem `T-174` e `T-175` em voo; `Z-067` nomeia o menor conserto e quem o pegar decide se
  `resolver` ou `promover`. Fora esses dois arquivos, nada é criado: `OP-018`, `OP-632`, `OP-670`,
  `RC-T-159-r2` e `T-161` ficam como estão, e nenhuma oportunidade muda de estado;
- **não toca em código.** Nenhuma ferramenta muda por este ato;
- **não muda** rito de revisão, gates de promoção, separação de atores, classes de tarefa, a
  barra de `AGENTS.md` §2.5, nem o papel do dono como fonte e veto;
- **não afirma ter achado todos os conflitos.** Achou os que mediu.

## 9. O que tem de mudar na propagação, e nada disto é feito aqui

Lista nomeada, para a rodada seguinte. Cada item é uma mudança de norma, e cada um passa por
tarefa e parecer como qualquer entrega.

**Uma exceção, e ela está declarada aqui e na §8:** a linha de ponteiro no último parágrafo de
`AGENTS.md` §2.5 **já foi escrita nesta rodada**, porque sem ela a cláusula de contenção da linha
2 não alcançaria ator nenhum — e uma cláusula que não alcança ninguém não contém nada. Ela não
faz o que a linha 2 manda fazer; só aponta.

| # | arquivo | o que muda |
|---|---|---|
| 1 | `research/governanca/protocolos/escalada-ao-dono.md` §1 | item 1 sai da lista fechada (§4 deste documento); item 2 perde o referente `legacy/` (§6); item 3 fica com a dúvida da §6 registrada; itens 4 e 5 ficam, com o item 4 ganhando o que o fluxo faz (§6) |
| 2 | `AGENTS.md` §2.5, último parágrafo | *"Mudar esta regra continua sendo exclusivo do dono"* deixa de ser verdade e passa a apontar para o guardião da §5. **A linha que aponta para `OP-681` já foi escrita nesta rodada** (§8, exceção declarada); o que falta é a frase em si, e ela **não se altera antes de o guardião existir** — até lá, enfraquecer qualquer das quatro condições é a falha do §10 |
| 3 | `research/governanca/PAPEIS.md` §7 | a lista de decisões reservadas ao dono perde "alteração de governança protegida"; e a menção a *"escrita em `legacy/`"* cita diretório que não existe desde 329f324e |
| 4 | `research/governanca/DEC-004-autonomia-total.md` | anotação posterior apontando para cá, sem reescrever a §5 |
| 5 | `research/governanca/papeis/*.md` | **nenhum papel declara não poder editar norma [medição]** — a proibição só existe em `escalada-ao-dono.md` §1 e `PAPEIS.md` §7, que são as linhas 1 e 3 desta tabela. O que muda nos papéis é outra coisa: os **8** arquivos abrem com *"Não procure norma fora dele"*, então quem passa a poder editar norma tem de ler a autorização **no arquivo do próprio papel**, ou ela não existe para ele. À parte disso, `revisor-integrador.md:109` retém o caso 4 da §3 — mas por proibir escrita em `research/migracao/propriedade.md`, que é propriedade e não norma |
| 6 | onde a diretriz 2 morde | o critério de criação de tarefa e de triagem de oportunidade passa a exigir a declaração de alinhamento à diretriz 1 (§7) |
| 7 | `research/governanca/DEC-008-piloto-de-frente-cientifica.md` §2, item 2 | a admissão da frente depende do dono, e isso é a dependência que a diretriz 3 proíbe — ver nota abaixo |

**Sobre a linha 7, e ela merece cuidado porque `DEC-008` foi decidida hoje.** O item 2 dela diz que
a frente é declarada *"Num único arquivo, `research/governanca/piloto-frente-admitida.md`, escrito
só pelo dono, por ser governança protegida"*, e que *"Direção e planejamento conferem a prontidão
antes; o dono admite"*. Sob a diretriz 3 isso é dependência: enquanto o dono não admitir, o piloto
não começa, e `DEC-008` §4 registra que o arquivo ainda não existe.

**Duas partes de `DEC-008` NÃO são alcançadas, e a distinção é a mesma da §6 deste documento.** A
primeira é a §8 dela — *"O piloto termina (…) por remoção do arquivo do item 2 pelo dono, a
qualquer momento e sem justificar (`DEC-004` §5)"*: isso é o item 5, veto, e sobrevive intacto. A
segunda é a escolha dos parâmetros do piloto, que `DEC-008` marca `[juízo]` do dono — juízo do
dono como **fonte** é o que `DEC-004` preservou, e a diretriz 3 não o remove.

**Um segundo defeito de `DEC-008` foi achado nesta rodada, e está em `Z-067`, não aqui.** O bloco
da linha 20 dela, apresentado no formato do verbatim do dono logo após *"O dono decidiu"*, é
**reformulação escrita pelo fluxo**: a frase aparece pela primeira vez num `tool_use:Write` do
assistente às `13:28:16.761Z`, e o verbatim real, às `13:24:28.503Z`, é *"escreva a decisão do
piloto nas normas"* — os dois comandos que provam isso estão em `Z-067`. Não tem relação com a
linha 7 acima, que é sobre dependência, e **não é consertado aqui**: `DEC-008` é de outra sessão,
foi decidida hoje e tem `T-174` e `T-175` em voo. `Z-067` nomeia o menor conserto.

**Esta decisão não altera `DEC-008` nem admite frente alguma.** Ela nomeia o conflito para a
rodada que propagar, e é essa rodada que decide se a admissão passa ao papel competente, se o
piloto segue como o dono o escreveu, ou se as duas coisas convivem — `DEC-008` é piloto com prazo,
e a diretriz 3 é norma sem prazo, o que é exatamente o tipo de tensão que se resolve com parecer e
não por dedução aqui.

**Duas correções menores achadas de passagem, e que entram no mesmo lote [medição].** Conferido
às 14:15:51Z com `busca-literal.js` sobre `research/governanca/PAPEIS.md`: a expressão
"governanca protegida" aparece **uma** vez, na **linha 208**, que está sob `## 7. Dono` — mas
`escalada-ao-dono.md` §1 cita *"o que `PAPEIS.md` §8 chama de governança protegida"*, e a §8 de
`PAPEIS.md` é `Segregacao minima`. A referência cruzada aponta para a seção errada. E a mesma
linha 208 cita `legacy/`.

**As duas foram reconferidas por um parecer adversarial e ficam nomeadas no lote**, e não
dissolvidas na prosa: a **(i)** corrige `escalada-ao-dono.md:22` — trocar *"`PAPEIS.md` §8"* por
*"`PAPEIS.md` §7"* —, e entra na **linha 1** desta tabela; a **(ii)** tira `legacy/` de
`PAPEIS.md:208`, e entra na **linha 3**. Nenhuma das duas é decisão: são referências a seção e a
diretório que não existem como escritos.

**A medição que sustenta a linha 5 [medição].** Conferida às `00:42:43Z` de 2026-09-09 UTC:

```sh
node research/ferramentas/busca-literal.js buscar \
  --termo "editar norma" --termo "edita norma" \
  --termo "governanca protegida" --termo "governança protegida" \
  --em research/governanca/papeis
```

devolve *"zero ocorrencias para as consultas declaradas em 16 arquivo(s), COM controle positivo
'governanca' reencontrado"* — o controle positivo é o que separa ausência de busca quebrada. É por
isso que a linha 5 mudou de "os papéis que declaram não poder editar norma" para o que existe.

## 10. Como saber se falhou

- **falha se a dependência voltar com outro nome.** Se, daqui para a frente, aparecer documento
  novo cujo desfecho declarado seja "decisão do dono" fora dos itens 3, 4 e 5 da lista fechada, a
  §4 não pegou. É medível pelo mesmo caminho da §3: procurar, em `research/`, itens não terminais
  cujo bloqueio nomeie o dono;
- **falha se `OP-681` não for pego.** A metade "existe documento com portador e critério de morte
  enunciando a pergunta do guardião" já está satisfeita nesta rodada e não mede mais nada — era
  medir ausência de entrada de fila, e não ausência de autonomia. O que resta é a metade que
  importa: `OP-681` sai de `aberta` por decisão de papel do fluxo, **sem entrada do dono**?
  Medida: `node research/ferramentas/oportunidades.js listar --estado aberta | grep OP-681` — se
  ela seguir aberta enquanto a fila anda, a autonomia não pegou o item que a própria decisão criou,
  e é precisamente a autonomia não funcionando;
- **falha, e é a falha grave, se a barra afrouxar — ou se a norma que a protegia sumir.** Se
  qualquer das quatro condições de `AGENTS.md` §2.5 for removida ou enfraquecida antes de o
  guardião existir, o risco que a §5 nomeou se materializou. Medida: comparar as quatro condições
  contra o texto de `DEC-005` §3, que as fixa. **E o mesmo vale para as outras duas superfícies da
  §5:** se os itens 3, 4 ou 5 da lista fechada de `escalada-ao-dono.md` §1 forem removidos, ou se a
  §5 deste documento for apagada, antes de o guardião existir, é a mesma falha com outro alvo.
  Medida: `git log -p` sobre os dois arquivos, contra o texto que a §6 e a §5 fixam aqui. Em todos
  os casos a providência é a mesma: reverter primeiro;
- **falha se a diretriz 2 virar recitação.** Se toda tarefa nova passar a carregar um parágrafo de
  alinhamento à diretriz 1 e a proporção medida na §7 não se mover, o parágrafo é decorativo — é o
  mesmo teste que `DEC-004` §6 aplicou ao critério de morte, e ele passou lá porque foi medido.

Nenhum desses desfechos é esta decisão errando. Todos são o que ela existe para tornar visível.
