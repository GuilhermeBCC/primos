---
id: OP-459
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-050 (ordem de diretor por esgotamento, agente-1, 2026-08-26)
papel_alvo: diretor
criado_em: 2026-08-26
atualizado_em: 2026-08-27
---

# OP-459 — esgotamento correto em em_conformidade nao tem saida que preserve o trabalho: em T-050 os 3 atores do quadro estao barrados por atos reais, e das saidas que a escalada oferece ao diretor nenhuma conclui - cancelar descarta merito ja julgado e bloquear so devolve ao humano, enquanto arquiteto e codex-root, ja no ledger, nao sao barrados para concluida

## Oportunidade

`OP-453` fez a escalada de esgotamento **chegar** ao `diretor`; medido agora que ela chega,
o `diretor` **nao tem saida que preserve o trabalho** — e a causa nao e defeito de guarda,
e o tamanho do quadro.

**O que e novo aqui nao e o quarto ator.** `OP-322`, `OP-404`, `OP-406` e `OP-442` ja o
nomeiam (ver *Busca de duplicata*). O que nenhuma delas mede e o que esta ordem tornou
observavel pela primeira vez: a escalada **e servida** e, servida, **e esteril** — o menu do
`diretor` a partir de `em_conformidade` nao contem nenhuma opcao que conclua. `OP-404`
construiu a aresta `em_conformidade -> bloqueada` e deixou explicitamente para depois "o
criterio de quando ela vale ... o que `OP-322` deixou sem decidir". Esta oportunidade e esse
criterio, medido num caso concreto.

MEDIDO em 2026-08-26, do ledger de `T-050` (23 eventos), reimplementando `atoresDe` de
`research/ferramentas/tarefas.js` sobre o frontmatter dos eventos:

| conjunto de `exigirSeparacao` | atores |
|---|---|
| `executores` = `atoresDe(ev,"resultado_entregue","executando")` | `agente-3` (ev 000007), `agente-2` (ev 000021) |
| `abriu merito` = `atoresDe(ev,"em_revisao")` | `agente-1` (ev 000008), `agente-2` (ev 000011), `agente-3` (ev 000022) |
| `fechou merito` = `atoresDe(ev,"em_conformidade","em_revisao")` | `agente-1` (ev 000009, ev 000023) |
| **barrados para `concluida`** (`executores` ∪ `juizesDeMerito`) | **`agente-3`, `agente-2`, `agente-1` — o quadro inteiro** |

**Os tres estao barrados por atos reais.** Nao ha aqui o falso positivo de `OP-442` (codigo
lendo a assinatura em vez do trabalho) nem o de `OP-435`: cada um executou ou julgou merito
de fato. O esgotamento que o despertar declarou esta **correto**.

E as saidas que a escalada nomeia (`porque` da ordem: *"reescopar, decompor em filhas, ou
'bloqueada' com --oportunidade"*) nao resolvem. Medido reexecutando o trecho declarativo de
`tarefas.js` (`STATES`/`NEXT`/`TERMINAL`):

```
em_conformidade -> concluida, falhou, cancelada, devolvida, bloqueada
em_conformidade permite contexto_pendente?  false
```

- **`concluida`** — barrada aos tres, que e o proprio esgotamento;
- **reescopar** — `contexto_pendente` **nao e aresta** de `em_conformidade`; so se alcanca
  via `bloqueada`, em dois passos. E reexecutar `T-050` fabricaria trabalho: o merito ja foi
  julgado **duas** vezes (`RC-T-050` resolvida, `RC-T-050-r2` `menor`) e nao sobrou nada a
  executar. Pior, a volta nova **barraria mais atores**, agravando o esgotamento;
- **`cancelada`** — e aresta, e descarta uma entrega completa e duas vezes julgada de uma
  tarefa `prioridade: 0`, junto com 23 eventos encadeados por hash. O evento `000013` ja
  recusou a versao fraca deste argumento (*"uma filha nova perderia o historico de eventos
  encadeado por hash sem ganhar nada"*);
- **`bloqueada`** — e o que `tarefas.js` documenta para este caso (comentario de
  `NEXT.em_conformidade.add("bloqueada")`: *"OP-404 acrescentou o segundo caso: sem esta
  aresta, tornar a memoria de atores estrita pode deixar `em_conformidade` sem nenhum ator
  elegivel"*), mas **so devolve a tarefa ao humano**. `T-050` ja foi bloqueada duas vezes
  (eventos `000012` e `000015`) e nas duas o `arquiteto` a destravou a mao (eventos `000013`
  e `000016`), sempre para `contexto_pendente` — isto e, para a saida errada.

**E aqui esta o achado mais duro desta rodada, e ele inverte a prescricao escrita.** Medido
do mesmo `NEXT`:

```
bloqueada -> contexto_pendente, cancelada
```

`concluida` **nao e sucessor de `bloqueada`**. Logo, para uma tarefa esgotada em
`em_conformidade` cujo trabalho esta completo, **bloquear destroi a unica saida barata que
ainda existia**: antes do bloqueio um quarto ator assina `concluida` e a tarefa fecha; depois
do bloqueio esse ato deixa de ser alcancavel, e sobram apenas reexecutar (`contexto_pendente`)
ou descartar (`cancelada`). O bloqueio nao *preserva* o trabalho a espera de quem decida — ele
**gasta** a opcao de fecha-lo.

`DESPERTAR.md` §5.5 manda *"registre o achado, depois bloqueie a tarefa"*, e o `porque` desta
ordem repete `bloqueada` como saida. Para esta faixa a prescricao esta **invertida**: o
correto e registrar o achado e **nao transicionar**, mantendo `em_conformidade`, que e o unico
estado a partir do qual `concluida` e alcancavel. Foi o que esta rodada fez.

Verificado tambem que nenhuma outra porta impede o quarto ator hoje: `RC-T-050` esta
`resolvida`, `RC-T-050-r2` esta `aberta` mas e `menor` (a porta so trava em `bloqueante`), as
3 propostas de `outbox/propostas.md` estao todas decididas, e `PROPOSTAS_PENDENTES` so vale
para `status === "em_revisao"` (`tarefas.js:868-877`). A assinatura esta livre; falta o
assinante.

**O que preserva o trabalho e um quarto ator, e ele ja existe no ledger.** Os atores nao
barrados para `concluida` em `T-050` sao `arquiteto` e `codex-root`: nenhum dos dois esta em
`executores` nem em `juizesDeMerito` — `codex-root` so montou (eventos `000017`/`000018`), e
a montagem **nao** entra nas exclusoes do degrau terminal, apenas nas portas de montagem.

**Por que isso e estrutural, e nao azar de `T-050`.** Com quadro de 3, uma tarefa que passa
por devolucao e segunda volta consome, na volta 1, executor + quem abre + quem fecha o
merito, e na volta 2 mais um executor e mais um abridor — a uniao alcanca 3 na maioria dos
arranjos. O despertar desta rodada declarou **nove** tarefas esgotadas em `em_conformidade`
(`T-040 T-050 T-053 T-055 T-059 T-085 T-094 T-107 T-113`, conforme `OP-453`), o que e
evidencia de que o arranjo generico e o que esgota, nao o excepcional.

Registro tambem, sem clamar causalidade: `agente-2` reivindicou a volta 2 em
`2026-08-25T05:24:59Z` (evento `000019`) ja sendo devolvedor (evento `000010`) e abridor de
merito (evento `000011`). O `atoresDe` acumulador que hoje barraria isso na porta
`reivindicada` entrou em `2026-08-25 15:21` (`git log -S'function atoresDe'`), cerca de 10h
**depois**. Nao afirmo que essa passagem causou o esgotamento — refiz o arranjo contrafactual
com `agente-3` executando a volta 2 e a uniao ainda alcanca os tres.

## Por que vale

O ganho concreto: `T-050` e `prioridade: 0`, o carro-chefe do dono, e esta a **um unico ato
de rito** de `concluida` — merito julgado, `RC-T-050` resolvida, `RC-T-050-r2` `menor`,
`preflight` passando. Hoje esse ato nao tem quem o assine, e o mesmo vale para as outras
oito. Todo o custo ja pago (montagem, execucao, dois pareceres, tres voltas) nao vira
resultado por falta de **uma assinatura**.

O que se perde ao nao fazer: o sorvedouro que `OP-453` descreveu deixa de ser de despacho e
passa a ser de **quadro**. `OP-453` consertou a metade que impedia a ordem de sair; esta e a
metade que impede a ordem de **servir para alguma coisa**. Sem quarto ator, cada rodada de
`diretor` sobre uma esgotada so pode escolher entre descartar o trabalho (`cancelada`) ou
devolve-lo ao humano (`bloqueada`) — e a segunda e o livelock que `DESPERTAR.md` §5.5
descreve, com `T-050` ja em sua terceira volta nele.

Ha um custo de segunda ordem: enquanto isso durar, o `diretor` sera chamado repetidamente
sobre as nove e produzira, na melhor das hipoteses, nove bloqueios — exatamente o
*"nada mudou desde a confirmacao do anterior"* que §5.5 condena.

## Custo estimado

**Baixo, e o que a torna barata e que nada precisa mudar no codigo de separacao.** As
guardas estao certas; falta ator. Tres formas, em ordem crescente de custo:

1. **usar um ator ja existente e nao barrado** — `arquiteto` ou `codex-root` fecham
   `em_conformidade -> concluida` de `T-050` hoje, sem alterar uma linha. Custo: uma rodada
   humana. Nao escala para nove, mas destrava a `prioridade: 0`;
2. **acrescentar `agente-4` ao quadro** (uma agenda a mais, como as tres que existem) — custo
   de configuracao, e resolve as nove de uma vez e as futuras;
3. **rever se a montagem deve barrar do rito** — nao e desta oportunidade, mas fica
   registrado: `codex-root` montou o bundle da volta 2 e o codigo o aceitaria como integrador
   dela. Se essa exclusao for julgada necessaria, a opcao 1 encolhe para `arquiteto` so.

O que precisa de julgamento — e e do `diretor`/dono, nao desta oportunidade — e se o quadro
deve crescer com o passivo ou se o teto de voltas por tarefa e que deve baixar.

## Critério de morte

Se um ator fora do quadro de tres — `arquiteto`, `codex-root` ou um `agente-4` novo —
executar

```
node research/ferramentas/tarefas.js transition --root research/tarefas --id T-050 \
  --status concluida --ator <ATOR> --reason "<...>"
```

e a transicao for **recusada** por `SEPARACAO_VIOLADA` (ou por qualquer porta de separacao),
entao o quadro nao e a restricao que prende `T-050` e esta oportunidade esta errada sobre a
causa: a saida teria de ser outra, e as opcoes 1 e 2 do custo nao valeriam nada.

Falsificacao simetrica, mais barata e sem efeito colateral: reimplementar
`executores ∪ juizesDeMerito` sobre o ledger de `T-050` e encontrar **algum** dos tres
agentes fora do conjunto — o que tornaria o esgotamento falso e reduziria o caso a `OP-442`.
Medido nesta rodada: os tres estao dentro.

E, para a clausula que inverte `DESPERTAR.md` §5.5: se `NEXT.bloqueada` contiver `concluida`
— ou se qualquer aresta levar de `bloqueada` de volta a `em_conformidade` sem passar por
reexecucao — entao bloquear **nao** gasta a opcao de fechar, a prescricao escrita esta certa,
e a recomendacao de *nao transicionar* desta rodada estava errada. Medicao: reexecutar o
trecho `STATES`/`NEXT`/`TERMINAL` de `tarefas.js` e inspecionar `NEXT.bloqueada`. Medido
nesta rodada: `{contexto_pendente, cancelada}`.

## Busca de duplicata

Buscado em `research/oportunidades/`, com as contagens medidas nesta rodada (`grep -ril`):
`esgotamento` **14** arquivos, `quadro` **11**, `agente-4` **8**, `quarto ator` **6**,
`roster` **1**.

**A ideia de "quarto ator" NAO e nova, e a busca inicial desta oportunidade errou ao
registra-la como zero ocorrencias.** Ela ja esta escrita em pelo menos quatro lugares:

- **`OP-322`** (`recusada`, 2026-08-21): *"A alternativa e um quarto ator"* — mesmo modo de
  falha (deadlock dos tres), mas na aresta `devolvida -> reivindicada` e sob a regra
  `montador != executor`, hoje **aposentada**. Nao cobre o degrau terminal;
- **`OP-404`** (`encerrada`): nomeia `arquiteto` e `codex-root` como quartos atores *"que ja
  aparecem nos eventos"* e mede que *"`devolvida` tem tres sucessores laterais e
  `em_conformidade` nao tem nenhum"*. Foi ela que **construiu** a aresta que uso — e deixou
  em aberto, por escrito, *"o criterio de quando ela vale"*. **E esse criterio que esta
  oportunidade preenche**;
- **`OP-406`** (`encerrada`): registra tarefas *"em `em_conformidade` esperando um quarto
  ator — hoje ha tres"*, como observacao lateral do seu proprio eixo (executor x integrador);
- **`OP-442`** (`aberta`): *"Fechar T-092 exige um quarto ator"*.

O que resta de novo, e que nenhuma das quatro mede:

1. **a escalada e servida e e esteril.** As quatro foram escritas quando a ordem de `diretor`
   sobre esgotada **nunca saia** (`OP-453`, encerrada hoje). Nenhuma pode ter medido o menu do
   `diretor`, porque nenhum `diretor` foi chamado. Esta mede: `NEXT.em_conformidade` reexecutado
   do fonte, `contexto_pendente` **nao** e aresta, e das restantes nenhuma conclui;
2. **o esgotamento aqui e CORRETO, e isso separa esta de `OP-442`** — a mais proxima em
   estado. `OP-442` e o **oposto em sinal**: la o codigo barra de menos (le a assinatura, nao
   o trabalho) e serve a ordem a quem deveria estar barrado. Aqui os tres estao barrados por
   atos reais, verificados um a um. Consertar `OP-442` **aumenta** o numero de esgotadas e
   torna esta mais aguda, nao menos;
3. **`OP-384`** (`encerrada`, mesma origem `T-050`) explica por que a volta 3 existiu — parecer
   de rodada anterior servido como veredito da atual — mas nao toca o esgotamento.

**Conclusao honesta da busca:** esta oportunidade **nao e independente** de `OP-404`; e a
continuacao declarada dela, e deve ser lida junto. Se o `planejador` julgar que "o criterio de
quando a aresta vale" cabe em `OP-404` reaberta em vez de num id novo, **recusar esta e
reabrir aquela e a decisao certa** — o conteudo importa, o id nao. Registro tambem que
`OP-442` e esta deveriam ser decididas na mesma rodada, porque a primeira muda o **tamanho**
do passivo que a segunda tem de drenar.

## Decisão

**Encerrada em 2026-08-27, absorvida pelo mecanismo de subator de `DESPERTAR.md` §5.6 e
pelo vínculo implementado em `OP-475`.** A saída escolhida preserva `em_conformidade`: em
vez de bloquear ou reexecutar, a ordem aloca um ator limpo e agora o desperta com a própria
tarefa por `--tarefa`. A leitura atual por `Get-Content research/tarefas/T-NNN/tarefa.md`
dos dez casos enumerados nesta oportunidade encontrou sete `concluida`, duas `falhou` e uma
`cancelada`; nenhuma permanece no esgotamento descrito aqui.

A regressão do mecanismo foi executada por
`node --test --test-name-pattern "subator" research/testes/operacao.test.js`: **2 passaram,
0 falharam**.
