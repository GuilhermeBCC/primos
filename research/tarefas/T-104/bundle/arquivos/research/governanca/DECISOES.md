---
id: research.governanca.decisoes
tipo_documento: governanca.decisao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-11-28
atualizado_em: 2026-12-09
---

# Decisões do dono

Registro único das decisões `DEC-*`: o que cada uma decidiu e o que ainda vale. A regra viva já
está em `AGENTS.md`, [[research/governanca/FLUXO.md]] ou no arquivo do papel; aqui fica de onde
ela veio. O texto completo das decisões consolidadas está no Git, no commit `348f3182`
(`git show 348f3182:research/governanca/<arquivo>`).

Decisão nova entra **neste arquivo**, como seção nova com o número seguinte, e a regra que ela
cria vai para um dos três lugares de norma. Não se cria arquivo novo por decisão.

| id | data | em uma linha | vale? |
|---|---|---|---|
| `DEC-001` | 2026-08-04 | `research/` nasce, migração incremental, sem dual-write, sem `brain.db` | sim |
| `DEC-002` | 2026-08 | ROADMAP é histórico; `objetivos` e `fronteiras` são projeção | sim — [[research/migracao/DEC-002-regra-dos-talvez.md]] |
| `DEC-003` | 2026-08 | decisão das dez oportunidades abertas da época | registro — [[research/oportunidades/DEC-003-decisao-das-oportunidades-abertas.md]] |
| `DEC-004` | 2026-08-12 | autonomia total: a barra de evidência substitui o dono como gate | sim, com as emendas abaixo |
| `DEC-005` | 2026-08-12 | a condição 3 é um refutador, mais um auditor de rito | sim |
| `DEC-006` | 2026-09-07 | oportunidade cuja tarefa concluiu sem resolvê-la vai para `sem_desfecho` | sim |
| `DEC-007` | 2026-09 | quem move a oportunidade ao concluir é o `revisor-integrador` | sim |
| `DEC-008` | 2026-09-08 | piloto de frente científica: a frente admitida é servida antes de tudo | sim, enquanto existir `piloto-frente-admitida.md` |
| `DEC-009` | 2026-09-08 | três diretrizes primárias; a norma passa a ser editável pelo fluxo | sim |
| `DEC-010` | 2026-09-08 | o quórum para mudar norma escala com o nível dela | sim |
| `DEC-011` | 2026-09-09 | publicação retida até um problema do milênio resolvido | sim |
| `DEC-012` | 2026-10-07 | duas semanas só de pesquisa | **expirou** em 2026-10-21 |
| `DEC-013` | 2026-11-28 | a norma é consolidada em três lugares; um agente com subagentes opera o fluxo | sim |
| `DEC-016` | 2026-12-09 | estado `arquivada`: oportunidade `aceita` cujo alvo ou premissa deixou de existir sai por uma aresta própria, terminal | sim |

## DEC-001 — convivência controlada (2026-08-04)

Criação de `research/` na raiz, migração incremental, propriedade explícita por entidade,
proibição de dual-write, projeções derivadas e Git local como recuperação. Item não migrado
continua canônico no legado (hoje `fontes-legadas/`, `AGENTS.md` §4); item migrado tem
`research/` como única origem. `brain.db` não é fonte, cache nem fallback. Vive em `AGENTS.md`
§2.7 e §4 e em `FLUXO.md` §11.

## DEC-004 — autonomia total (2026-08-12)

O dono disse: *"o sistema é totalmente autônomo, não pode depender de mim, eu vou ter minhas
ideias e colocar na fila de tarefas para serem realizadas pelos agentes"*.

- **A barra de quatro condições substitui a aprovação do dono** (`AGENTS.md` §2.5). Ela vale
  também para ele: ele veta, não promove por assinatura.
- **O dono é fonte e veto.** Criar tarefa é opcional e entra na frente; aceitar oportunidade é do
  `planejador`; vetar é a qualquer momento, sem justificar.
- **A autonomia não autoriza:** o planejador criar tarefa que promove; tarefa sem critério de
  morte; silenciar.
- **Emendas:** a condição 3 foi trocada por `DEC-005`. "Mudar norma continua exclusivo do dono"
  caiu por `DEC-009`. O teto de fila foi desligado por ordem do dono em 2026-09-01
  (`TETO_PADRAO = Infinity` em `planejar.js`), e isso desligou junto a cota por classe; se a cota
  deve voltar sozinha segue em `OP-567`.

## DEC-005 — um refutador mais um auditor (2026-08-12)

A norma dizia "quórum adversarial de dois atores, cada um instruído a refutar", e o sistema nunca
fez isso: o segundo ator é o integrador, que confere rito. A condição 3 passou a ser **um parecer
de mérito** do `revisor-critico`; a condição 4 assume o segundo ator. O termo "quórum
adversarial" saiu da norma. **Fica desprotegido, e é dito:** erro de mérito que um único crítico
não enxerga atravessa. O texto das condições 3 e 4 é o de `AGENTS.md` §2.5.

## DEC-006 — `sem_desfecho` (2026-09-07)

Pergunta: que estado tem a oportunidade quando a tarefa dela termina sem resolvê-la? O dono:
*"Estado novo, ex. `sem_desfecho`."* Aresta única `em_tarefa → sem_desfecho`, só com tarefa
`concluida`, por ato com rastro (`FLUXO.md` §7). O passivo de órfãs anterior segue sem decisão; a
faixa `falhou`/`cancelada` foi decidida em 2026-11-28 (nota abaixo). Nota de
2026-11-27, decisão do dono, texto literal *"Sim, ligar OP à tarefa"*: `tarefas.js create
--oportunidade OP-NNN` grava o vínculo e leva a OP a `em_tarefa` (`T-309`); a saída automática
de `em_tarefa` continua sem gancho. **Nota de 2026-11-28:** a faixa `falhou`/`cancelada` foi
decidida pelo fluxo (`T-311`, `OP-670`; `DEC-009` §4 tirou a decisão do dono e o dono ordenou que
nada dependa dele): `cancelada` e `falhou` com `--oportunidade` vão a `sem_desfecho`; `falhou` por
critério de morte vai a `sem_desfecho` se o gatilho difere do da OP e a `encerrada` (por `encerrar`)
se coincide. `DEC-006` §6b dizia "decidir essa subfaixa ou escalar de novo"; o parágrafo de 2026-09-07 do
documento original (commit `348f3182`) fica como foi escrito. Dono, em chat, 2026-11-28: *"uma das premissas
do projeto é ele andar sozinho sem mim, então não existe 'é uma decisão que só você pode tomar', tem que ter
um fluxo de validação que siga sem mim"*. A regra, o fundamento por caso (`OP-1020 → T-310`, `OP-681 →
T-176`, `OP-598 → T-150`, `OP-694 → T-179`, `OP-018 → T-032`), a guarda de duplicata remedida e o custo de
`sem_desfecho` não ter saída (`OP-1028`; a saída `sem_desfecho → encerrada`, só do integrador e com artefato, foi instalada por `T-315` em 2026-11-29) estão em `FLUXO.md` §7 e no item 10 de
`papeis/revisor-integrador.md`. Isto resolve a parte (2) de `Z-111` para este texto.

## DEC-007 — quem move a oportunidade (2026-09)

O dever de mover a oportunidade de origem ao concluir a tarefa é do `revisor-integrador`, e está
escrito no papel dele (item 10 da ordem de verificação): transicionar primeiro, mover depois; "ou
registre por que não" é parte do dever. Não estendeu `sem_desfecho` a `falhou`/`cancelada`; essa
faixa foi decidida depois (`T-311`, nota de `DEC-006` acima).

## DEC-008 — piloto de frente científica (2026-09-08)

A etapa elegível da frente declarada em `research/governanca/piloto-frente-admitida.md` — tarefa
e lab — é servida **antes da zeladoria e de todas as faixas**, com as mesmas guardas de separação
e lease; sem etapa elegível, a recusa vai para `tentativas.jsonl` e a escada segue igual. O
arquivo da frente é escrito pelo dono ou por quem ele autorizou; ausência dele é o comportamento
anterior. Cotas: preparação 12 rondas; ciência 24 rondas ou 7 dias; sem prorrogação automática.
Manutenção só interrompe a frente por impedimento demonstrado. Com o preflight vermelho, a frente
pode executar e ser revisada, mas nada se integra. O piloto termina por cota, prazo ou remoção do
arquivo; o código fica, inativo.

## DEC-009 — diretrizes primárias (2026-09-08)

1. **Diretriz 1 é o fim:** pesquisa científica de ponta. Toda a plataforma é meio.
2. **Diretriz 2 é o teste:** toda decisão registrável declara como serve à diretriz 1.
3. **Diretriz 3 é a forma:** nada se cumpre por meio que dependa de decisão humana.

Onde norma existente conflita com as três, a norma cede. O item "mudar norma é do dono" caiu: a
norma passou a ser editável pelo fluxo, pelo papel competente, com o rito de qualquer entrega. O
item "escrever em `legacy/`" perdeu o objeto quando a pasta saiu. Sobreviveram originalidade e
publicação, intenção irreconstruível e veto — hoje `AGENTS.md` §2.12. **O risco nomeado:** o
fluxo pode afrouxar a própria barra; a resposta é do fluxo, não do dono (`DEC-010`). **Como saber
se falhou:** a dependência do dono volta com outro nome; ou a barra ou a lista do dono afrouxa —
e aí se reverte primeiro.

## DEC-010 — quórum por nível (2026-09-08)

O dono: *"o sistema deve ser totalmente alterável pelos agentes, porém precisamos criar mecanismos
para alterações de normas mais importantes, exemplo: quanto maior o nível da norma mais agentes
independentes de concordar com a alteração"*. O desenho foi entregue por `T-176`/`T-177` (catraca
de nível 3 e cobrança de quórum em `tarefas.js`) e está em `FLUXO.md` §14. A catraca protege o
próprio mecanismo, e isso é um laço que código sozinho não fecha: fecha-se com código mais quórum.

## DEC-011 — publicação retida (2026-09-09)

O dono: *"não vamos submeter até ter resolvido um dos problemas do milenio.. vamos incorporar tudo
que aprendemos para o projeto"*. Lido como reter **submeter ou publicar** qualquer artefato do
projeto. "Resolvido", para o fluxo: existe claim em `research/evidencias/brain/` cujo enunciado-alvo
é o enunciado oficial de um dos sete problemas do Clay Mathematics Institute (ou um caso que o
próprio enunciado nomeia como suficiente), passando as quatro condições com demonstração formal e
rigor `R4`. Publicar continua ato do dono; o fluxo só confere a condição. Nada espera por isso:
artigos prontos ficam prontos e não submetidos. Portadores das lições: `OP-691` a `OP-694`.

## DEC-012 — duas semanas só de pesquisa (2026-10-07 a 2026-10-21)

O dono escolheu a opção *"Duas semanas só de pesquisa"*: o planejador e o diretor não criaram
tarefa de plataforma ou migração, salvo para destravar pesquisa viva ou preflight vermelho.
**Expirou em 2026-10-21** e não vale mais.

## DEC-013 — a norma em três lugares, operada por um agente com subagentes (2026-11-28)

O dono, verbatim: *"preciso simplificar isso (abaixo), vc vai trabalhar sozinho nisso, vai usar um
subagente como revisor. o processo desse chat vai seguir fora do fluxo normal (fluxo proprio, vc e
o subagente revisor critico). A quantidade de arquivo de regras está absurdo, na pratica estou
usando apenas um agente (com subagentes) para realizar o fluxo completo."*

**O que fica decidido:**

1. **A norma mora em três lugares:** `AGENTS.md`, `research/governanca/FLUXO.md` e
   `research/governanca/papeis/`. Este arquivo registra as decisões. Dos 34 arquivos que havia
   em `research/governanca/`, saem 25 — dez `DEC-*`, `DESPERTAR.md`, `PAPEIS.md`,
   `FONTES-E-ESCRITA.md`, `PROTOCOLO-DE-CONVIVENCIA.md`, os dez protocolos e o arquivo do papel
   aposentado —, cada um com o seu `.log.md`, e o texto dos dois está no commit `348f3182`
   (`FLUXO.md` §9). Dois ficaram até `T-311` terminar, porque ela os editava: `DEC-006` e
   `protocolos/oportunidades.md`. **Nota de 2026-11-28:** `T-311` fundiu o §5 deles em `FLUXO.md` §7 e na
   seção DEC-006 deste arquivo e os apagou com os `.log.md`; os dois já estão entre as 25 remoções contadas contra `348f3182` (`git diff --name-status 348f3182 HEAD -- research/governanca/`, só as linhas D, sem `.log.md`: 25), e não somam a elas. `FLUXO.md` foi reescrito para
   absorvê-los; os sete papéis e `piloto-frente-admitida.md` ficaram.
2. **Um agente orquestra e subagentes executam e julgam**, cada um com `--ator` próprio. A
   separação de atores continua cobrada pelo código (`FLUXO.md` §2).
3. **A lista do dono, a barra, as três diretrizes e a proteção do legado são nível 3**, todas em
   `AGENTS.md` (§2.0, §2.5, §2.12, §4). A catraca foi reapontada e guarda 28 âncoras, como antes:
   as de `escalada-ao-dono.md` §1 e de `DEC-009` foram para `AGENTS.md`. As quatro condições não
   mudaram uma palavra.
4. *(Revertido por `DEC-014`.)* **Subagentes de um orquestrador são uma linhagem só** (`FLUXO.md` §1): assinam
   `sub-<orquestrador>-<letra>`, nunca nome de papel, e o nível 3 pede três orquestradores.

**Como foi feito, e o limite.** Por ordem do dono, fora do rito de tarefa: um agente escreveu e um
subagente revisor-crítico atacou a consolidação. Não houve tarefa, integrador separado nem três
linhagens — o que o nível 3 pediria. É o dono exercendo a norma diretamente, e é reversível por
ele a qualquer momento. A revisão crítica achou dez falhas; as corrigidas aqui foram regras que
sumiram (corte de migração, lease, raiz alheia, pasta órfã, promoção de claim nativo, filtros
do bloqueio, autoridade do legado), as diretrizes sem nível 3, ponteiros errados e `FLUXO.md`
fora do bundle. O último achado — nome de papel contava como linhagem própria — virou código:
`linhagensDaTarefa` não conta linhagem cujo nome é papel (`critico-x`, `integrador-y`, `diretor`). **Como saber se falhou:** uma regra que valia antes não está em nenhum dos
três lugares e faz falta numa rodada; ou volta a nascer arquivo novo de norma.

## DEC-014 — subagente independente conta como linhagem própria (2026-11-28)

O dono, verbatim, ao saber que `T-311` não conclui por `QUORUM_N3_INSUFICIENTE` (uma linhagem de
três): *"os ajudantes independente contam como 1 separado"*.

**O que fica decidido:** reverte o item 4 de `DEC-013`. No quórum de nível 3, cada subagente
independente — lançado do zero, com `--ator` próprio e sem herdar o contexto de quem executou ou
julgou a etapa anterior — conta como **uma** linhagem. O nível 3 continua pedindo três; muda o que
conta como uma.

**O que não muda:** as quatro condições de `AGENTS.md` §2.5, a separação de atores do `FLUXO.md`
§2 e a âncora de teste `linhagemDe`. Nome de papel sozinho (`critico`, `diretor`) continua não
contando: a linhagem é o rótulo do subagente, não o papel.

**Diretriz 2:** serve à diretriz 1 porque destrava o fluxo, que sob `DEC-013` opera com um
orquestrador e assim nunca alcançaria três orquestradores; sem isso nenhuma mudança que toque
nível 3 fecha, nem a que conserta o próprio quórum (`OP-1029`). Serve à diretriz 3 porque deixa
de depender de uma pessoa abrir três sessões.

**O risco, dito:** um orquestrador passa a poder fechar sozinho mudança de nível 3, com três
subagentes. A independência é de contexto, não de modelo nem de quem escreve o pedido. É o
caminho que `AGENTS.md` §2.12 descreve; aqui ele vem do dono (veto e reversão), não do fluxo, e é
reversível por ele. **Como saber se falhou:** uma mudança de nível 3 fecha com três subagentes e
um quarto ator acha nela um defeito de mérito que os três deviam ter visto.

**Implementação:** pelo rito, numa tarefa a partir de `OP-1029` (código em
`catraca-normativa.js` e texto em `FLUXO.md` §1 e §14).

## DEC-015 — estado da arte primeiro: progresso se mede contra a fronteira publicada (2026-12-02)

O dono, verbatim, em chat (2026-12-02, registrado em `OP-1051`): *"Não tem motivos para esse
projeto, depois de tanto tempo, não ter uma progresso sequer.. o progresso é só pegar algo que
nunca foi feito e tentar (temos um resultado novo)... o que estamos fazendo nesse projeto está
errado temos que ter diretrizes melhores, alinhamentos que não deixe redescobrir a roda, temos
que pegar o estado da arte e buscar um progresso"*.

**O que fica decidido:** vale `AGENTS.md` §2.13.

- Progresso é só o que muda o estado da arte publicado: resolver ou refutar enunciado que fonte
  publicada declara aberto; melhorar número publicado contra o melhor valor publicado; prova nova
  ou contraexemplo para afirmação publicada. Reproduzir, reformular ou medir objeto que só o lab
  define é instrumento.
- Nenhuma linha de pesquisa começa sem `fronteira.md` (melhor resultado publicado com marcador da
  §2.11, problema aberto como a fonte o enuncia, delta alvo, prazo de delta). Ideia do dono é
  posicionada na fronteira, não recusada.
- A busca externa vem antes do experimento; precedente achado depois é defeito de processo
  (oportunidade `defeito`). Prazo vencido sem mover número da fronteira: a linha fecha ou troca
  de alvo, com registro.
- Linha nova escreve a fronteira antes do primeiro experimento; linha viva, na próxima sessão que
  tocar nela. Nenhum lab para por isso.

**O que não muda:** as quatro condições de `AGENTS.md` §2.5 e a lista da §2.12. Nada passa a
esperar pelo dono: o delta é nomeado pelo papel competente (planejador, diretor,
`agente-cientifico`).

**Diretriz 2:** serve à diretriz 1 porque pesquisa de ponta é mover o estado da arte, e o fluxo
media rito e correção, não distância até a fronteira: medido em `OP-1051`, Hoede-Li entrou no lab de
clique 11 dias depois da abertura, Krpan-Povh 26 dias depois, e C-100, C-101 e C-105 eram o
Teorema 1 de Zagier 2017, achado só em 2026-12-02. Serve à diretriz 3 porque o delta é nomeado por
papel, sem decisão humana para abrir linha.

**O risco, dito:** a fronteira vira mais um rito preenchido sem leitura (delta genérico, marcador
de leitura copiado). Linha nova que só faz sentido por medida interna pode ser barrada por falta
de delta publicado, e o custo disso é pesquisa exploratória que a regra empurra para "instrumento".
**Como saber se falhou:** uma linha nova abre sem `fronteira.md`; um precedente publicado aparece
depois do primeiro experimento sem oportunidade `defeito`; ou, passados os prazos, nenhuma
fronteira teve número movido e nenhuma linha fechou ou trocou de alvo.

**Implementação:** `T-319`, a partir de `OP-1051` (texto em `AGENTS.md` §2.13, `FLUXO.md` §1,
`diretor.md` §2, `planejador.md` §2 e `agente-cientifico.md` §0.2). Cobrança em código fica em
oportunidade própria.

## DEC-016 — estado `arquivada` para oportunidade aceita obsoleta (2026-12-09)

O dono, verbatim, em chat (2026-12-09, registrado no contrato de `T-327`, aberta a partir de `OP-827`): *"crie um estado arquivado e passe as obsoletas para la"*.

**O que fica decidido:** vale `FLUXO.md` §7 e `research/schemas/oportunidade.schema.md`.

- Existe o estado `arquivada`: a oportunidade `aceita` cujo **alvo ou premissa** deixou de existir ou foi superado, sem que nada a resolvesse e sem que ninguém a recusasse. Não é `recusada` (decisão sobre oportunidade `aberta`, nunca trabalhada), nem `encerrada` (há artefato que resolveu), nem `sem_desfecho` (a tarefa a caminho terminou sem resolver).
- A aresta é uma só, `aceita → arquivada`, ato do `planejador`: `oportunidades.js arquivar --id OP-NNN --motivo "<o que mudou, com o comando que prova>" --papel planejador`, motivo com no mínimo 20 caracteres, gravado na seção `## Decisão` e no `.log.md` no mesmo ato. `arquivada` é terminal: não há aresta `arquivada → *`, e ela derruba a causa de bloqueio de tarefa presa a ela, como `recusada`.
- "Passe as obsoletas para lá" é uma **etapa posterior**: quem decide quais oportunidades `aceita` estão obsoletas é o `planejador`, em tarefa própria, uma por uma e com o comando que prova a obsolescência. `T-327` instala o estado e a aresta e não arquiva nenhuma oportunidade real.

**O que não muda:** as quatro condições de `AGENTS.md` §2.5, a lista da §2.12 e as demais arestas de oportunidade (`aberta → aceita`, `→ encerrada`, `em_tarefa → sem_desfecho`, `aberta → recusada`).

**Diretriz 2:** serve à diretriz 1 porque oportunidade `aceita` que ninguém vai executar disputa a atenção do planejador com a pesquisa viva, e hoje não tinha saída que dissesse a verdade: `encerrada` exige artefato que resolveu, `recusada` não tem aresta desde `aceita`, e sobrava editar o campo à mão. Em 2026-12-09, numa cópia do repositório, `node research/ferramentas/oportunidades.js listar --estado aceita` devolve 224 oportunidades (medido em `research/tarefas/T-327/outbox/resultado.md`). Serve à diretriz 3 porque quem arquiva é o papel competente, com o critério escrito no motivo, sem decisão humana.

**O risco, dito:** `arquivada` vira cesto de oportunidade incômoda, arquivada sem prova de obsolescência; e o validador cobra o motivo escrito, não o rastro do ato, então documento posto em `arquivada` à mão com a seção preenchida passa. **Como saber se falhou:** uma oportunidade `arquivada` cujo comando do motivo, reexecutado, não confirma a obsolescência; ou uma `arquivada` sem entrada no `.log.md` com origem `oportunidades.js arquivar`.

**Implementação:** `T-327`, a partir de `OP-827` (`oportunidades.js`, `validar.js`, `despertar.js`, `retrospectiva.js`, `oportunidade.schema.md`, `FLUXO.md` §3 e §7, teste `oportunidades-arquivada.test.js`).
