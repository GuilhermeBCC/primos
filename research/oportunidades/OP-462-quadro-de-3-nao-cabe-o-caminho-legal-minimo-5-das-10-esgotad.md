---
id: OP-462
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-050 (segunda ordem de diretor por esgotamento, agente-1, 2026-08-26)
papel_alvo: planejador
criado_em: 2026-08-26
atualizado_em: 2026-08-27
---

# OP-462 — quadro de 3 nao cabe o caminho legal minimo: 3 das 10 esgotadas em `em_conformidade` esgotaram com UMA entrega e 5 com UM executor, entao baixar o teto de voltas nao alcanca metade do passivo; as 10 tem exatamente 3 barrados, logo um quarto ator destrava todas hoje

## Oportunidade

`OP-459` mediu que a escalada de esgotamento chega ao `diretor` e e esteril, e deixou por
escrito **uma** pergunta para o `diretor`/dono decidir: *"se o quadro deve crescer com o
passivo ou se o teto de voltas por tarefa e que deve baixar"*. Esta oportunidade **responde
essa pergunta com medicao**, e a resposta e assimetrica: **o teto de voltas nao pode
resolver, porque parte do passivo nao teve voltas a mais.**

MEDIDO em 2026-08-26, reimplementando `atoresDe` de `research/ferramentas/tarefas.js` sobre
o ledger de cada tarefa em `em_conformidade` (`listTasks`), com o quadro
`{agente-1, agente-2, agente-3}`:

| tarefa | prio | entregas | executores | abriu merito | fechou merito | barrados |
|--------|-----:|---------:|------------|--------------|---------------|---------:|
| `T-040` | 5 | 3 | `agente-1` | `agente-2`, `agente-3` | `agente-2` | 3 |
| `T-050` | 0 | 3 | `agente-3`, `agente-2` | `agente-1`, `agente-2`, `agente-3` | `agente-1` | 3 |
| `T-053` | 3 | 2 | `agente-2` | `agente-3` | `agente-1`, `agente-3` | 3 |
| `T-055` | 6 | 2 | `agente-3`, `agente-2` | `agente-1` | `agente-1` | 3 |
| `T-059` | 3 | 3 | `agente-2`, `saneamento-b` | `agente-3`, `saneamento-d` | `agente-1`, `saneamento-d`, `agente-3` | 3 |
| `T-074` | 3 | **1** | `agente-1` | `agente-3` | `agente-2` | 3 |
| `T-085` | 3 | 2 | `agente-2`, `agente-1` | `agente-3` | `agente-3` | 3 |
| `T-094` | 3 | 2 | `agente-1`, `agente-2` | `agente-3` | `agente-3` | 3 |
| `T-107` | 3 | **1** | `agente-3` | `agente-2` | `agente-1` | 3 |
| `T-113` | 3 | **1** | `agente-2` | `agente-1` | `agente-3` | 3 |

`entregas` = transicoes com `estado_destino: resultado_entregue` no ledger; `barrados` conta
so `agente-N`, isto e, `(executores ∪ juizesDeMerito) ∩ quadro`.

Tres leituras, e as tres sao novas em relacao a `OP-459`:

**1. `T-074`, `T-107` e `T-113` esgotaram com UMA entrega.** Uma execucao, uma revisao,
zero retrabalho — o **caminho legal minimo** do fluxo. Nas tres, os tres barrados sao
`executor` + `quem abriu em_revisao` + `quem fechou em_revisao -> em_conformidade`, todos
distintos. Nao existe teto de voltas que alcance uma tarefa que teve uma volta. **A hipotese
"baixar o teto de voltas" esta refutada para 3 das 10, sem contrafactual e sem modelo.**

**2. Em 5 das 10 o executor foi um so** (`T-040`, `T-053`, `T-074`, `T-107`, `T-113`): a
reexecucao, quando houve, **nao acrescentou barrado** — foi o mesmo ator entregando de novo.
Nessas cinco o terceiro assento e consumido inteiramente pela **particao do merito** entre
abridor e fechador, que `DESPERTAR.md` §1 barra por `OP-219` e barra **corretamente**.

**3. A regra correta e o quadro de 3 sao incompativeis por aritmetica, nao por conduta.** O
caminho minimo consome 1 assento de execucao + 2 assentos de merito **sempre que abridor ≠
fechador**. E abridor ≠ fechador nao e excecao: o despertar serve `em_revisao` a quem acorda,
entao quem abre e quem fecha coincidem so por sorte de agenda. Com quadro de 3, isso deixa
**zero** elegiveis para `concluida` — o degrau que ainda falta. `3 - 3 = 0`.

**Corolario que fecha a conta: as 10 tem exatamente 3 barrados, nunca mais.** O maximo e 3
porque o quadro tem 3 — o conjunto nao pode barrar quem nao existe. Logo **um quarto ator
elegivel destrava as dez hoje**, sem alterar uma linha de codigo de separacao. Nao afirmo que
4 baste em regime permanente: no arranjo de dois executores distintos + abridor + fechador, o
barrado pode chegar a 4, e ai o quadro de 4 reproduz o esgotamento. A folga que 4 compra e de
**um** assento, e e o passivo de hoje que ela paga.

### Verificado por execucao no mesmo dia, e nao so por argumento

O dono corrigiu a formulacao desta oportunidade em 2026-08-26: **um agente barrado nao deve
parar, deve gerar um subator.** O quarto ator nao precisa ser uma agenda configurada — pode
ser criado sob demanda pelo proprio agente que bateu na separacao. Testado:

1. `npm run research:despertar -- --ator sub-agente-1-a` (sem `--reservar`, leitura pura)
   serviu **imediatamente** ordem de `revisor-integrador` sobre `T-085`, uma das 10. Nenhuma
   porta reclamou: o codigo nao restringe o formato do `--ator`, so confere pertinencia aos
   conjuntos de separacao (`exigirSeparacao`, `tarefas.js:562`);
2. um subagente com esse ator rodou a rodada completa pelo contrato de `DESPERTAR.md`, sem
   receber veredito pronto, e fechou `T-085` `em_conformidade -> concluida` (evento
   `000018`, hash `ddbcbac961fb`). O passivo caiu de **10 para 9**, medido de novo depois.

**E o subagente nao carimbou: julgou.** Conferiu os 5 digests de `prova-contexto.md`,
recontou a tabela de §3.3 contra a saida bruta, reproduziu os tres comandos de §9.3 — e
**achou defeito que ninguem tinha achado**: o comando de regeneracao que `RES-T-085` §8
publica como lastro de R2 sai `ENOENT`, porque a remontagem da rodada 2 levou junto as fontes
legadas que `medicao.js` le. Registrou em `OP-464` e aceitou mesmo assim, com razao de papel
escrita (defeito de bundle nao se conserta por devolucao). Isso e o teste que importa: um
ator gerado sob demanda produziu julgamento **independente e mais severo** que o minimo, nao
uma assinatura de conveniencia.

**Ressalva medida, e ela e sobre `T-050` especificamente.** Ator novo **nao** e servido
`T-050`: o despertar a recusa por outra regra — *"agente-2, agente-1 bateram em
'em_conformidade' sem progresso (muro); vai ao diretor depois da fila servivel"*. Isto e, o
heuristico de muro tira `T-050` da fila servivel **mesmo para quem nao esta barrado**. As
outras nove sao alcancaveis por subator; a `prioridade: 0` precisa ou da transicao direta
(opcao 2 abaixo) ou de o muro passar a considerar que o conjunto de atores mudou.

**Achado lateral, medido nesta rodada e ausente de `OP-459`: o canal de saida do `diretor`
tambem esta fechado nesta faixa.** `diretor.md` §6 manda escrever tudo em
`outbox/propostas.md` da pasta da ordem. Para uma ordem em `em_conformidade` isso e
impraticavel por duas razoes independentes: (a) a outbox e a **evidencia congelada** contra a
qual a conformidade foi atestada — o evento `000023` de `T-050` certifica *"os tres hashes
congelados batem contra o estado pre-edicao"*, e escrever ali invalidaria o proprio ato que se
quer preservar; (b) `propor.js confirmar` recusa com *"propostas ja decididas ... confirmar
novamente nao cria tarefas"* (`propor.js:165`), e a `propostas.md` de `T-050` esta
`decididas: 4` desde 2026-08-16. Isto e, para esta faixa o `diretor` nao tem **nem** aresta de
estado que preserve o trabalho (`OP-459`) **nem** canal de proposta. Foi por isso que esta
rodada produziu uma oportunidade e nao uma proposta.

## Por que vale

O ganho concreto e um numero: **10 tarefas** paradas a um unico ato de rito, uma delas
`prioridade: 0` (`T-050`, o carro-chefe do dono — `RC-T-050` `resolvida`, `RC-T-050-r2`
`menor` e portanto nao bloqueante, `preflight` passando). Todo o custo ja pago — montagens,
execucoes, pareceres, voltas — nao vira resultado por falta de assinante.

O passivo **cresce, e cresce medido**: `OP-453` contou 9 esgotadas, `OP-459` repetiu 9 na
manha de 2026-08-26, e esta rodada mede **10** — `T-074` entrou no intervalo. Uma unica
`em_conformidade` ainda tem ator livre (`T-114`, `agente-1`), e ela tambem esgota assim que
alguem abrir e fechar o merito em atores distintos.

O que se perde ao nao decidir: o `diretor` continua sendo servido sobre as dez a cada
despertar, com o menu vazio que `OP-459` mediu, gastando uma agenda por rodada para produzir
nada. Esta e a **segunda** ordem de `diretor` sobre `T-050` no mesmo dia, e a ausencia de
mudanca de estado entre as duas e a propria evidencia do livelock — exatamente o
*"nada mudou desde a confirmacao do anterior"* que `DESPERTAR.md` §5.5 condena.

## Custo estimado

**Baixo, e nenhuma das opcoes toca o codigo de separacao — as guardas estao certas.**

1. **subator gerado sob demanda pelo agente barrado** — a correcao do dono, e a recomendada.
   Quando a separacao barra um agente, ele **nao para**: cria um subagente com `--ator`
   proprio (convencao `sub-<pai>-<n>`, que nao colide) e esse subator roda a rodada pelo
   contrato de `DESPERTAR.md`. Custo: uma chamada de subagente. Nao exige configuracao nova,
   nao exige codigo novo, e escala com o passivo em vez de com o numero de agendas.
   **Ja verificado**: `sub-agente-1-a` fechou `T-085` hoje (ver acima). Uma variante mais
   fraca da mesma familia — **acrescentar uma quarta agenda fixa** — resolve o passivo de
   hoje mas nao a aritmetica, porque o quadro fixo volta a esgotar no arranjo de dois
   executores;
2. **usar ator ja existente e nao barrado**: em `T-050`, `arquiteto` e `codex-root` estao no
   ledger (6/6/6 eventos dos tres agentes, 2 de `codex-root`, 2 de `arquiteto`) e **nenhum
   dos dois** aparece em `executores` nem em `juizesDeMerito`. Destrava a `prioridade: 0` numa
   rodada humana; nao escala para as dez;
3. **rever se a montagem deve barrar do rito**: `codex-root` montou a volta 2 de `T-050`
   (eventos `000017`/`000018`) e o codigo hoje o aceitaria como integrador dela. Se essa
   exclusao for julgada necessaria, a opcao 2 encolhe para `arquiteto` so. Nao e desta
   oportunidade; fica registrado porque muda o tamanho da opcao 2.

O que **nao** e opcao, e por que: `bloqueada` gasta a saida (`NEXT.bloqueada` reexecutado do
fonte nesta rodada = `{contexto_pendente, cancelada}`, sem `concluida`); `cancelada` descarta
merito ja julgado duas vezes; `contexto_pendente` nao e aresta de `em_conformidade` e a volta
nova **barraria mais atores**, agravando o proprio esgotamento.

## Critério de morte

**Ja exercido e sobrevivido uma vez:** `sub-agente-1-a` fechou `T-085` sem ser recusado por
nenhuma porta, o que era a previsao central. Uma segunda falsificacao, mais dura, continua
aberta: se um subator gerado sob demanda **aceitar** uma entrega que um dos tres barrados
teria devolvido, entao o mecanismo troca esgotamento por complacencia e o ganho e falso. A
medicao contraria desta rodada: o subator devolveu mais rigor que o minimo, achando `OP-464`,
que nenhum dos tres tinha achado. Uma amostra nao decide — vale reconferir a cada uso.

Se um ator fora do quadro de tres executar

```
node research/ferramentas/tarefas.js transition --root research/tarefas --id T-050 \
  --status concluida --ator <ATOR> --reason "<...>"
```

e a transicao for **recusada** por `SEPARACAO_VIOLADA` ou por qualquer outra porta, entao o
tamanho do quadro nao e a restricao e esta oportunidade esta errada sobre a causa: as opcoes
1 e 2 nao valeriam nada.

Falsificacao da tese central, mais barata e sem efeito colateral: recontar `entregas` e
`executores` sobre os ledgers das 10 e encontrar que **nenhuma** esgotou com uma unica
entrega, ou que **nenhuma** teve executor unico. Ai o esgotamento seria efeito de retrabalho,
o teto de voltas o alcancaria, e a assimetria que esta oportunidade afirma cairia. Medido
nesta rodada: 3 com uma entrega (`T-074`, `T-107`, `T-113`) e 5 com executor unico.

Terceira medicao, que refuta o corolario do quarto ator sem refutar o diagnostico: se
**alguma** das 10 tiver `|barrados ∩ quadro| < 3`, entao ela ja tem ator livre e o despertar
a declarou esgotada por engano — o caso e `OP-442` (codigo lendo assinatura em vez de
trabalho) e nao este. Medido nesta rodada: as 10 tem exatamente 3.

## Busca de duplicata

Buscado em `research/oportunidades/` por `esgotamento`, `quadro`, `agente-4`, `quarto ator`.
A ideia de quarto ator **nao e nova** e ja consta de `OP-322` (`recusada`), `OP-404`
(`encerrada`), `OP-406` (`encerrada`), `OP-442` (`aberta`) e `OP-459` (`aberta`) — a busca de
`OP-459` ja fez esse levantamento e eu o herdo em vez de refaze-lo.

**Esta oportunidade nao e independente de `OP-459`: e a resposta a pergunta que `OP-459`
delegou, e as duas devem ser triadas juntas.** O que `OP-459` mede: que a escalada e servida
e esteril, que `NEXT.bloqueada` nao contem `concluida`, e que os 3 estao barrados por atos
reais em `T-050`. O que ela **nao** mede, e esta mede:

1. **a distribuicao das causas nas 10** — `OP-459` afirma, sem tabela, que *"o arranjo
   generico e o que esgota"*; esta mede quais arranjos, e descobre que 3 esgotaram no caminho
   minimo, o que **refuta** a opcao "teto de voltas" em vez de apenas preferir a outra;
2. **o teto de barrados = 3 em todas as 10**, que e o que transforma "precisamos de mais
   atores" em "**quatro** basta para o passivo de hoje, e nao basta para sempre";
3. **o canal de proposta do `diretor` fechado nesta faixa** (evidencia congelada +
   `propostas ja decididas`), que e defeito de norma, nao de grafo;
4. **o passivo em 10, nao 9** — `T-074` entrou depois de `OP-459` ser escrita hoje.

Se o `planejador` julgar que isto cabe em `OP-459` ampliada em vez de num id novo, **recusar
esta e anexar a medicao aquela e a decisao certa**: o conteudo importa, o id nao. Registro
tambem que `OP-442` muda o **tamanho** do passivo que esta tem de drenar (consertar `OP-442`
aumenta o numero de esgotadas), entao as tres deveriam cair na mesma triagem.

## Decisão

**Encerrada em 2026-08-27.** A decisão adotada foi o quarto ator sob demanda que esta
oportunidade mediu: `servirEscalada` aloca um subator livre, `DESPERTAR.md` §5.6 preserva a
independência e `--tarefa` entrega exatamente o caso que consumiu o quadro. A regressão
`node --test --test-name-pattern "subator" research/testes/operacao.test.js` passou **2/2**,
incluindo alocação sem reaproveitar identidade e atendimento vinculado sem tarefa substituta.

`OP-463` foi encerrada junto como a execução do critério desta mesma causa-raiz, não como
um segundo defeito.
