---
id: OP-241
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-046 (agente-3, despertar --reservar recusado em 2026-08-20T05:48Z)
papel_alvo: diretor
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# OP-241 — a excecao de separacao do executor so cobre a reentrada por devolvida: depois de bloqueada -> contexto_pendente -> contexto_pronto a guarda de julgamento barra o proprio executor em contexto_pronto -> reivindicada, e o despertar serve a ordem mesmo assim

## Oportunidade

A exclusao do executor em `exigirSeparacao` (`research/ferramentas/tarefas.js:477-492`) existe
para impedir que quem entregou **julgue** a propria entrega, mas ela e alcancada tambem por
`contexto_pronto -> reivindicada`, que e **executar**, e o unico retorno antecipado que salva
`reivindicada` esta condicionado a `previous === "devolvida"` (`tarefas.js:459`). Logo, toda
tarefa que reentra na execucao pela porta `bloqueada -> contexto_pendente -> montando_contexto
-> contexto_pronto` (`NEXT.bloqueada`, `tarefas.js:75`) barra o executor original com
`SEPARACAO_VIOLADA` e a mensagem `"entregou esta tarefa e nao pode julga-la"` — a regra certa
aplicada ao ato errado, textualmente o mesmo defeito que o comentario de `tarefas.js:451-457`
diz ter sido medido e consertado em T-070, so que para a outra porta de reentrada.

Falseavel: se existir no repositorio qualquer caminho pelo qual `contexto_pronto ->
reivindicada` com `ator === ator_entrega` passe sem excecao manual, este achado morre.

**Segunda metade, do lado da distribuicao.** `despertar.js:291` so compara `ator_entrega`
quando `JULGAMENTO.has(faixa.estado)`, e `JULGAMENTO = {resultado_entregue, em_revisao,
em_conformidade}` (`despertar.js:93`). A faixa `contexto_pronto` compara apenas
`ator_montagem` (`despertar.js:298`). O comentario imediatamente acima da linha 291 diz, ao pe
da letra, *"Entregar a tarefa ao proprio executor e depois recusar a transicao desperdicaria o
ciclo inteiro"* — e e exatamente isso que acontece: o despertar oferece a ordem e o
`--reservar` a recusa.

## Medicao

Medido em T-046, em 2026-08-20, e a medicao e o proprio incidente — a rodada de `agente-3`
terminou sem ordem.

- `node research/ferramentas/despertar.js --ator agente-3 --json` devolveu
  `ordem.tarefa: T-046`, `ordem.papel: agente-cientifico`, `estado_atual: contexto_pronto`,
  `proximo_estado: reivindicada`, e `recusadas` com tres itens (T-045, T-073, T-053), **nenhum
  por esta causa**;
- `node research/ferramentas/despertar.js --ator agente-3 --reservar` imprimiu
  `[DESPERTAR] agente-3 entregou esta tarefa e nao pode julga-la. Merito e conformidade exigem
  ator distinto do executor (research/governanca/protocolos/revisao-critica.md secao 5).` e
  saiu com codigo 1. Nenhuma ordem, nenhum lease, nenhum evento. Reproduzido nas duas formas
  de saida (texto e `--json`);
- `atorDe` sobre os eventos de T-046 imprimiu `executor=agente-3`, `montador=agente-2`,
  `critico_abriu=agente-2`. O estado de T-046 e `contexto_pronto` (evento `000015`, ator
  `agente-2`), alcancado por `bloqueada -> contexto_pendente` no evento `000013`
  (ator `arquiteto`, reescopagem de 2026-08-19);
- o ato barrado nao e julgamento: `tarefa.md` de T-046 pede DUAS edicoes de uma linha cada na
  outbox, e diz explicitamente *"nao remedir ... nao mexer na hipotese nem no veredito, nao
  alterar severidade ou estado de RC-T-046"*. E refazer a entrega, nao julga-la.

**Custo ja pago, medido nos outros dois atores.** Dry-run de `despertar --json` em 2026-08-20:
para `agente-1`, `ordem = T-046 / agente-cientifico`, sem recusa; para `agente-2`, T-046 e
recusada com *"agente-2 montou o contexto desta tarefa e nao pode executa-la"*. T-046 e
prioridade 1 e e a ultima tarefa parada pela serie OP-083/OP-111/OP-155/OP-211: sobrou **um**
ator de tres capaz de executa-la, e os outros dois consomem a rodada sem produzir nada.

## Por que vale

Fecha a mesma classe de furo que T-070 fechou, na porta que T-070 nao percorreu. O comentario
de `tarefas.js:451-457` registra que, sem a excecao, o roundtrip barrava *"o EXECUTOR ORIGINAL
em `devolvida -> reivindicada` com SEPARACAO_VIOLADA e a mensagem 'entregou esta tarefa e nao
pode julga-la' — que e a regra certa aplicada ao ato errado"*. A frase descreve, sem uma
palavra a mudar, o que acaba de ser medido em `contexto_pronto -> reivindicada`. O conserto de
T-070 tratou o sintoma de uma porta em vez da condicao de alcance da guarda, e por isso e
`residuo-de-conserto`.

Nao e o mesmo achado que OP-221, e o par convem ser lido junto: OP-221 mede a **falta** de
recusa no eixo `executor != montador` depois de `bloqueada -> contexto_pendente` (o executor
recebe `montador-contexto` e nada o barra); OP-241 mede a **sobra** de recusa no eixo
`executor != juiz` pela mesma porta de reentrada (o executor e barrado de executar). Direcoes
opostas, mesma porta, arquivos e linhas vizinhas — e o conserto de um nao produz o do outro.

O que se perde ao nao fazer: toda tarefa reescopada a partir de `bloqueada` fica servivel a um
subconjunto do time menor do que a separacao exige, e a rodada de quem a recebe termina em
zero. Diferente de OP-221, aqui a conduta do agente nao salva nada — a porta e de codigo, e
fecha antes de qualquer decisao humana.

## Custo estimado

Baixo, e localizado em duas comparacoes ja escritas em outro ponto dos mesmos dois arquivos.

1. `tarefas.js`: estender o retorno antecipado de `:459` para cobrir a reentrada por
   `contexto_pronto`, mantendo de pe as duas trancas que ele ja instala (quem devolveu e quem
   deu o parecer continuam barrados de executar o conserto). Cuidado de escopo: `atorDe`
   retorna so o ator mais recente (OP-220), entao a tranca vale a volta corrente;
2. `despertar.js`: espelhar a recusa na faixa `contexto_pronto`, comparando `ator_entrega`
   alem de `ator_montagem` — a projecao ja existe (`tarefas.js:364`) e ja e lida em `:291`.

O que a torna cara: nao ha modo de conferencia em `transition` (OP-231), entao cada teste de
porta consome um degrau. Um conserto aqui precisa ser exercitado em tarefa descartavel, nao em
T-046.

## Criterio de morte

Com o conserto aplicado, `contexto_pronto -> reivindicada --ator <executor original>` numa
tarefa reentrada por `bloqueada -> contexto_pendente` tem de **passar**, e as tres recusas tem
de continuar de pe na mesma tarefa: o montador barrado em `reivindicada`, e o executor barrado
em `em_revisao`, `em_conformidade` e `concluida`. Se qualquer uma das tres afrouxar, ou se o
`despertar --reservar` do executor voltar a oferecer ordem que a transicao recusa, a tarefa
derivada falhou.

## Busca de duplicata

Buscado `grep -ril "reivindicada" research/oportunidades/`, que retornou OP-029, OP-030,
OP-077, OP-081, OP-140, OP-220, OP-221, OP-222, OP-231. Lidas na integra OP-220, OP-221 e
OP-231, que sao as tres sobre `exigirSeparacao`/`despertar` e a porta `bloqueada ->
contexto_pendente`:

- **OP-221** — eixo `executor != montador`, recusa **faltando**, faixas `contexto_pendente` e
  `montando_contexto`. Direcao oposta a esta;
- **OP-220** — `atorDe` singular afrouxa as trancas da excecao `devolvida -> reivindicada` da
  segunda volta em diante. Toca a mesma excecao, mas mede afrouxamento dentro da porta que
  existe; aqui a porta nao existe;
- **OP-231** — ausencia de `--dry-run` em `transition`. Restricao de metodo citada no custo
  acima, nao duplicata.

Nenhuma nomeia `contexto_pronto -> reivindicada` barrada para o executor.

## Decisão

Encerrada em 2026-08-25 pela mesma refatoracao que fechou `OP-221` e `OP-390`. Na reentrada
por `contexto_pronto`, a maquina recusa montador e julgadores, mas nao usa `ator_entrega`
como exclusao de execucao. A regressao prova que o executor original recebe a ordem e
atravessa `contexto_pronto -> reivindicada` depois de bloqueio e remontagem por terceiro.
