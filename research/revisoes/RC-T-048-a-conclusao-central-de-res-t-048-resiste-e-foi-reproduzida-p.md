---
id: RC-T-048
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-048
ator: agente-2
severidade: maior
estado: resolvida
origem: T-048, parecer de merito sobre RES-T-048
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# RC-T-048 — a conclusao central de RES-T-048 resiste e foi reproduzida por mim, mas a secao 1 declara como defeito de ferramenta um erro de chamada: validateOutboxWrite confere a allowlist corretamente quando recebe o bundle, e nega PROIBIDO.md

## Contrato e execução

**Prometido.** `T-048` promete medir se `labs.js encerrar` aceita o encerramento pelo próprio
ator que dirigiu o lab — a única transição destrutiva do sistema sem separação de atores,
conforme `OP-056`.

**Medido.** `RES-T-048` mede exatamente isso, e mede mais: §3 lê o código congelado
(`sha256 f4a86e8e…`), §4.2 roda o critério pré-registrado, §4.3 varre quatro identidades ×
três controles, §4.4 reporta quatro anomalias achadas ao reproduzir, §5 entrega uma sonda
`node:test` executável.

**Conferi tudo à mão, e não pelo relato.** Postura de refutação: rodei as medições de novo, em
raiz descartável em `%TEMP%`, com cópia fiel de `research/labs/caminho-b`, e nada em
`research/labs/` do repositório foi tocado.

| afirmação de RES-T-048 | o que eu medi | veredito |
|---|---|---|
| 18 `lab.md`, nove campos cada | `18` de cada um dos nove campos, zero de qualquer outro | **confere** |
| zero campos `diretor/ator/dirigido_por/responsavel` | `grep -rniE` devolve `0` | **confere** |
| 51 entradas de histórico: 36 `arquiteto`, 15 `diretor` | 51 entradas, 36 e 15 | **confere** |
| `labs.js:25-27` exige três módulos irmãos | `historico.js`, `metadata`, `tarefas` | **confere** |
| `labs.js:186` é o **único** consumidor de `--ator` | `grep -n "ator" labs.js` acha só a 186 | **confere** |
| `labs.js:176` grava antes de `labs.js:183` registrar | confere no fonte | **confere** |
| critério de morte: mesmo ator dirige e encerra, `exit=0` | Passo A `exit=0`, Passo B `exit=0`, `estado_lab: encerrada`, `desfecho: abandonada`, entradas 4 e 5 nomeando `agente-1` | **confere** |
| M1: falha declarada deixa o lab encerrado sem rastro | `exit=1`, `[LABS] historico ausente`, e em disco `encerrada`/`abandonada`, `ls` devolve só `lab.md` | **confere** |
| sonda: 3 verdes, 5 vermelhos | idêntico, bloco a bloco | **confere** |
| `npm run research:preflight` passa | `PASSOU: 3734 documentos, 3734 IDs` | **confere** |
| §1: a allowlist "não pôde ser conferida pela ferramenta" | **falso** — ver achado 1 | **cai** |
| §4.1: "o diretor do lab **não é um dado do sistema**" | mais forte que o medido — ver achado 2 | **escopo menor** |

**A lacuna.** Não está na medição do objeto: sobre `labs.js`, `RES-T-048` mede o que promete e
eu reproduzi item por item. Está em duas afirmações *sobre outras coisas* — o validador da
outbox (achado 1) e a impossibilidade de comparar contra o diretor (achado 2) — que a entrega
publica com o mesmo peso das medições que fez, sem que tenham o mesmo lastro.

## Achados

### 1 — `maior`. §1 declara defeito de ferramenta o que é erro de chamada, e o atribui a uma OP que é de outra função

`RES-T-048` §1 afirma que rodar `validateOutboxWrite("research/tarefas/T-048", "resultado.md")`
devolve `ENOENT` para os quatro nomes testados, "inclusive um nome propositalmente proibido",
e conclui: *"o validador procura o manifesto em `outbox/` e ele está em
`bundle/outbox/MANIFESTO.md`. É **OP-179**, já aberta e já roteada; não abro duplicata."*

**O validador não procura o manifesto em `outbox/`.** `montar-contexto.js:522` é
`validateOutboxWrite(bundlePath, relative)`, e monta
`path.join(path.resolve(bundlePath), "outbox", "MANIFESTO.md")`. O primeiro argumento é o
**bundle**, não a pasta da tarefa. Passando o bundle, ele funciona:

```
node research/ferramentas/montar-contexto.js validate-outbox --bundle research/tarefas/T-048/bundle --path <nome>

resultado.md                  -> { "path": ".../T-048/outbox/resultado.md" }
propostas.md                  -> { "path": ".../T-048/outbox/propostas.md" }
codigo/labs-separacao.test.js -> { "path": ".../T-048/outbox/codigo/labs-separacao.test.js" }
PROIBIDO.md                   -> [OUTBOX_DENIED] Saida nao autorizada: PROIBIDO.md
../../../AGENTS.md            -> [INVALID_PATH] saida invalido: ../../../AGENTS.md
```

Aceita exatamente os três nomes autorizados, **nega o nome proibido**, e barra travessia de
caminho. A afirmação de que "a allowlist não pôde ser conferida pela ferramenta" é falsa, e a
frase "inclusive um nome propositalmente proibido" — usada para mostrar que o validador está
cego — é o `ENOENT` do argumento errado, que precede qualquer checagem de nome.

É o caso da pergunta 2 do papel (*o resultado pode ser artefato de implementação?*): o
resultado é artefato da chamada, e foi lido como defeito do objeto.

E a atribuição a `OP-179` não fecha. `OP-179` é sobre `tarefas.js#validateDeliveryReady`, que
lê `bundle/outbox/MANIFESTO.md` (linha 121) e resolve a entrega em `outbox/` (linha 133) — o
achado dela é que *nenhum documento do bundle diz isso ao executor*. Outra função, outro
arquivo, outro defeito. `OP-179` de fato ilumina a causa remota — o executor não tinha onde ler
qual argumento passar — mas não é o que a §1 diz ter medido.

**Menor conserto:** trocar o parágrafo por: "conferi a allowlist com
`montar-contexto.js validate-outbox --bundle research/tarefas/T-048/bundle`, que aceita os três
nomes declarados e nega `PROIBIDO.md`; a primeira tentativa passou a pasta da tarefa como
`--bundle` e devolveu `ENOENT`, e `OP-179` mede por que o bundle não diz qual caminho passar".
Nenhuma medição de `labs.js` muda.

### 2 — `maior`. §4.1 afirma ausência mais forte do que mediu, e a proposta 1 herda a afirmação

§4.1 conclui: *"`labs.js encerrar` não pode comparar `--ator` com 'o diretor do lab' porque
**o diretor do lab não é um dado do sistema**"*, e `propostas.md` repete: *"Não há onde ler 'o
diretor do lab' hoje, então exigir `--ator` distinto dele é exigir comparação contra dado
inexistente"* — o que sustenta a ordem declarada, com a proposta 1 como pré-requisito da 2.

O que foi medido sustenta uma afirmação mais fraca. A própria §4.2 da entrega mostra o
contrário, e eu reproduzi:

```
node research/ferramentas/labs.js atualizar --lab caminho-b --ator agente-1 --objeto "..."
-> | 4 | 2026-08-25 | agente-1 | labs.js atualizar | correcao | campos atualizados: lab, ator, objeto | ... |
```

`--ator agente-1` **entra no registro como identidade legível**. O mecanismo existe e funciona;
o que não existe é um campo *próprio* — a identidade cai na coluna `papel`, que é a coluna
errada, e isso é exatamente o que a §4.4 (M4) da mesma entrega mede. E as 51 entradas dos 18
labs reais estão vazias de identidade porque `--ator` nunca foi passado, não porque não haja
onde gravar.

A versão que sobrevive: *"não existe lugar **correto** para ler o diretor — a única coluna em
que a identidade aterrissa hoje é `papel`, e usá-la seria construir sobre o defeito que M4
mede; por isso a proposta 1 vem antes"*. A conclusão prática (proposta 1 antes da 2) fica de
pé; a justificativa é que muda.

Isso importa porque `T-110` já nasceu com essa frase colada nas instruções.

**Menor conserto:** reescrever a "Consequência" de §4.1 e o `porque` da proposta 1 na versão
acima, citando M4 como a razão de a coluna `papel` não servir.

### 3 — `menor`. §2 diz que o critério de morte "dispara" e §6 declara `estado_execucao: passou`

O critério pré-registrado em `tarefa.md` é: *"Rodar `labs.js encerrar` com o mesmo ator
registrado como diretor do lab: se a transição for aceita, **a tarefa derivada** falhou."*
§2 anota que, "sob a leitura literal, o critério **dispara**"; §6 declara
`estado_execucao: passou`. As duas frases convivem sem serem reconciliadas.

Não é reinterpretação pós-hoc do executor — o texto pré-registrado já dizia "a tarefa
derivada", e essa é a leitura correta. Mas a consequência não está escrita: **`T-048` foi
criada sem critério de morte próprio.** Nenhum resultado que ela pudesse medir a mataria; o
critério é um teste de aceitação de um conserto futuro, que agora é `T-111`. Isso é defeito da
tarefa como redigida — o campo `Instrucoes` de `tarefa.md` é uma colagem truncada de `OP-056` —
e não do executor.

Não é bloqueante porque não toca a conclusão: a medição foi feita, é reprodutível, e eu a
reproduzi.

**Menor conserto:** uma linha em §6 — "o critério pré-registrado julga a tarefa derivada (hoje
`T-111`), não `T-048`; `T-048` foi criada sem critério que a pudesse matar, e `passou` se
refere só à execução da medição".

### 4 — `menor`. "duas bancadas independentes" superestima a independência

§6 justifica R3 com "reproduzido em duas bancadas independentes (bateria manual da seção 4 e a
sonda `node:test` da seção 5)". As duas montam raiz descartável em `os.tmpdir()`, copiam
`research/ferramentas/*.js` e invocam o mesmo CLI de `labs.js`; diferem no *fixture* — a §4
copia `caminho-b`, a sonda sintetiza `LAB-COBAIA`. São a mesma técnica escrita duas vezes: uma
peculiaridade do parser de flags de `labs.js` seria herdada pelas duas.

O R3 **não cai** por isso, e por um caminho que a entrega não invocou: o método alternativo de
verdade é a §3, a leitura do fonte congelado, que estabelece a ausência da porta sem executar
nada. Fonte e execução são independentes entre si; as duas execuções não são.

**Menor conserto:** em §6, trocar "duas bancadas independentes" por "duas bancadas — leitura do
fonte (§3) e execução (§4 e §5) — que são métodos independentes entre si; as duas execuções
compartilham a técnica e diferem só no fixture".

## Explicação rival

Construí três, do mais barato ao mais caro. **Nenhuma sobreviveu, e a terceira eu tive de
excluir por medição minha, porque a entrega não a tinha excluído.**

**Rival A — "`labs.js` simplesmente não valida nada."** Se a ferramenta fosse frouxa em geral,
"aceitou o mesmo ator" não seria achado sobre separação. **Excluída pela própria entrega**,
§4.3: `--desfecho lixo` sai com `exit=1`; sem `--desfecho`, `exit=1`; `--lab nao-existe`,
`exit=1` — e os três deixam o lab parado em `suspensa`. `encerrar` valida desfecho e existência
do lab, e não valida quem está encerrando. A lacuna é específica.

**Rival B — "o teste nunca registrou ninguém como diretor, então não havia o que comparar."**
Seria a explicação mais barata de todas: o critério não teria sido executado, só simulado.
**Excluída, e de forma robusta:** §4.3 mostra que *qualquer* identidade produz o mesmo
encerramento — o diretor, nenhuma, a string `"true"`, e um ator inexistente. Qualquer que venha
a ser a definição de "diretor", `encerrar` aceita. O achado 2 acima, de que `--ator` **de fato**
aterrissa no log, até fortalece isto: houve registro, e não adiantou.

**Rival C — "a separação é imposta por um invólucro, e chamar `labs.js` na mão é sair do
protocolo."** Se existisse um comando sancionado que envolvesse `encerrar` com a checagem, o
achado seria sobre uso indevido, não sobre a ferramenta. **A entrega não excluiu esta.** Eu
excluí:

```
grep -rn "labs.js|require.*labs" research/ferramentas/*.js package.json
-> despertar.js:26 (ler, semTarefaViva) e retrospectiva.js:39 (ler) — nenhum chama encerrar
-> despertar.js:489 e propor.js:149 sao strings de instrucao, nao chamadas

grep -n "labs" package.json
-> "research:labs": "node research/ferramentas/labs.js"
```

`encerrar` não tem nenhum outro chamador em todo `research/ferramentas/`, e o script npm é
passagem direta. Não existe invólucro. **Rival C morre**, e a conclusão fica.

## O que não caiu

**A conclusão central, inteira.** `labs.js encerrar` não exige segundo ator, e o ator que
dirigiu o lab encerra o próprio lab. Ataquei por leitura do fonte, por reexecução, por três
explicações rivais e pela busca de invólucro; sobreviveu a todas, e eu a reproduzi em rodada
independente da do executor.

**M1, e ele é mais grave que o objeto da tarefa.** Reproduzi na mão: `exit=1`,
`[LABS] historico ausente: … — use 'criar'` impresso, e em disco `estado_lab: encerrada`,
`desfecho: abandonada`, com `ls` devolvendo só `lab.md`. Um comando que **declara ter falhado**
encerrou o lab e não deixou rastro. Somado a M3 (`labs.js criar` não pareia `lab.log.md`), todo
lab nascido da ferramenta está nesse estado. Registrado em `OP-391` e `OP-392`.

**R3 se sustenta**, pelo caminho corrigido no achado 4: sete configurações em §4.3, dois
métodos genuinamente independentes (leitura do fonte em §3, execução em §4 e §5), objeto
determinístico. O piso do papel — "2+ escalas, ou 3+ configurações, ou método alternativo, ou
5+ pontos" — é atingido com folga.

**A honestidade dos limites, e ela é acima da média.** §7.4 se recusa a afirmar a premissa
herdada de `OP-056` ("a única transição destrutiva sem separação") por não ter lido
`tarefas.js`, `despertar.js` e `oportunidades.js` — exatamente a postura que a pergunta 9 do
papel exige, e a afirmação de ausência que passaria seria justamente essa. §7.5 se recusa a
afirmar que algum lab real já foi encerrado pelo próprio diretor, e nomeia a inauditabilidade
como parte do achado. §7.3 declina de reportar ⟨θ⟩ ± σ com a razão certa. §1 declara a lacuna
do bundle em vez de silenciá-la.

**O gate de tautologia (§3 do papel) não se aplica** e não foi forjado: não há fórmula fechada
sobre quantidade aritmética aqui. **Nenhuma palavra que esconde ausência de prova**
(`trivial`, `óbvio`, `claramente`, `consequência direta`, `basta ver`): `grep -niE` sobre
`resultado.md` devolve zero.

**A sonda é honesta sobre a própria polaridade.** Os cinco vermelhos afirmam o comportamento
desejado, e o arquivo diz por escrito que **não** deve entrar no `npm test` antes do conserto.
Os três verdes existem para provar que a bancada sabe detectar recusa — sem eles, "tudo foi
aceito" seria indistinguível de "a bancada não mede nada". Isso é controle, não decoração.

**Nada do que aponto derruba um único número da entrega.** Os quatro achados são sobre o que a
entrega afirma *além* do que mediu; as medições em si, todas, conferem.

## Menor conserto

Este parecer é `maior`, não `bloqueante`: a conclusão se sustenta como escrita, e é o escopo
que precisa encolher. Bastam duas edições em `outbox/resultado.md` e uma em
`outbox/propostas.md` — nenhuma re-execução, nenhuma medição nova:

1. **§1** — substituir o parágrafo da allowlist pela conferência que de fato passa
   (`--bundle research/tarefas/T-048/bundle`), e reposicionar `OP-179` como causa remota — o
   bundle não diz qual caminho passar — em vez de causa medida. *(achado 1)*
2. **§4.1 "Consequência" e o `porque` da proposta 1** — trocar "o diretor do lab não é um dado
   do sistema" por "não existe lugar **correto** para lê-lo: a identidade aterrissa na coluna
   `papel`, que é o defeito que M4 mede". *(achado 2)*
3. **§6** — uma linha reconciliando `passou` com "o critério dispara" (o critério julga a tarefa
   derivada, hoje `T-111`), e trocar "duas bancadas independentes" por "leitura do fonte e
   execução". *(achados 3 e 4)*

`T-110` nasceu com a frase do achado 2 colada nas instruções; quem a executar deve ler este
parecer junto.

## Oportunidades

Confirmei as sete propostas de `outbox/propostas.md` (papel §12) e as encaminhei, com
`--executor agente-1` declarado. Duas viraram tarefa; cinco viraram oportunidade, com corpo
preenchido por mim no mesmo ato e histórico registrado:

| # | destino | o que é |
|---|---|---|
| 1 | **`T-110`** | gravar em `lab.md` quem dirige o lab — pré-requisito, com a ressalva do achado 2 |
| 2 | **`T-111`** | `encerrar` exige segundo ator distinto do diretor; a sonda já está vermelha |
| 3 | **`OP-391`** | escrita não atômica: falha declarada deixa o lab encerrado e sem rastro (M1) |
| 4 | **`OP-392`** | `labs.js criar` não pareia `lab.log.md` (M3) |
| 5 | **`OP-393`** | `encerrar` não é guardado por estado; reencerrar troca o desfecho (M2) |
| 6 | **`OP-394`** | `montar-contexto` congela ferramenta sem fechar transitivamente os `require` |
| 7 | **`OP-395`** | coluna `origem` do histórico é o literal `labs.js atualizar` mesmo em `encerrar` (M4) |

Recusei uma metade: a segunda parte de M4 — `| 2 | undefined |` na coluna `data` de
`research/labs/caminho-b/lab.log.md` — é `OP-069` (`historico.js` grava a data literal
`undefined` quando chamado como módulo), já registrada e `encerrada`. Não abro duplicata; está
dito dentro de `OP-395`.

`OP-394` é distinta de `OP-141` (`encerrada`), que media a ausência **total** de congelamento de
ferramentas pela rota `// research-meta`; aqui a ferramenta é congelada e o que falta são as
dependências dela.

Não abri oportunidade para o achado 1: não há defeito de ferramenta a registrar —
`validateOutboxWrite` funciona —, e a causa remota, o bundle não dizer ao executor qual caminho
passar, já é `OP-179`, aberta e roteada a `montador-contexto`.

**O que este parecer não julga.** Conformidade é do `revisor-integrador`, e não a toquei. Não
promovi claim, não classifiquei entidade, não escrevi em `legacy/`, não reescrevi a entrega nem
propus tese substituta, e não exigi experimento novo como condição do parecer — os quatro
achados se resolvem por edição do que já está escrito.
