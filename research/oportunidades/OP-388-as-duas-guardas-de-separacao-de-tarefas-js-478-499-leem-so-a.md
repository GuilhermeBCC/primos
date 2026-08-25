---
id: OP-388
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-052, ordem de revisor-integrador servida a agente-3 em 2026-08-25
papel_alvo: revisor-integrador
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# OP-388 — as duas guardas de separacao de tarefas.js:478-499 leem so a rodada mais recente por atorDe, entao em T-052 nem a execucao da rodada 1 nem o parecer da rodada 2 de agente-3 aparecem, e o objeto da tarefa E o conserto que RC-T-052-r2 exigiu: o integrador serviria de arbitro do proprio parecer, e nenhuma saida legal existe de em_conformidade alem de concluida e devolvida

## Oportunidade

`exigirSeparacao` (`research/ferramentas/tarefas.js:478-499`) decide as duas recusas de
separacao com `atorDe`, que devolve **so o ator mais recente** de cada degrau. Numa tarefa de
varias rodadas isso apaga as participacoes anteriores do mesmo ator, e a guarda passa a
autorizar exatamente o que a norma escrita proibe.

Medido em `T-052`, cadeia de 28 eventos, tres rodadas completas:

| rodada | executor | abriu `em_revisao` | fechou `em_conformidade` | parecer |
|---|---|---|---|---|
| 1 | **agente-3** (`000008`-`000010`, 19/ago) | agente-1 (`000011`) | — (foi a `bloqueada`) | `RC-T-052`, bloqueante, resolvida |
| 2 | agente-2 (`000016`-`000018`, 21/ago) | **agente-3** (`000019`) | — (foi a `bloqueada`) | **`RC-T-052-r2`**, bloqueante, resolvida |
| 3 | agente-1 (`000024`-`000026`, 25/ago) | agente-2 (`000027`) | agente-2 (`000028`) | `RC-T-052-r3`, menor, aberta |

No estado atual (`em_conformidade`), o `despertar --reservar` serviu a ordem de
`revisor-integrador` a **`agente-3`**, e as duas guardas a deixariam passar:

- `executor` resolve para `agente-1` (rodada 3), entao a porta `executor === ator` de
  `tarefas.js:491` nao ve que `agente-3` **executou a rodada 1** desta mesma tarefa;
- `juizesDeMerito = [criticoAbriu, criticoFechou]` resolve para `[agente-2]` (rodada 3),
  entao a porta `QUORUM_INSUFICIENTE` de `tarefas.js:497` nao ve que `agente-3` **abriu o
  degrau de merito da rodada 2** e assinou `RC-T-052-r2`.

`DESPERTAR.md` secao 1 enuncia as duas recusas violadas — *"o executor nunca coincide com
montador, critico ou integrador"* e *"o critico nunca coincide com o integrador"* — e afirma
que elas *"sao de codigo, e nao so de conduta"*. Nesta cadeia sao so de conduta: a ordem foi
servida, e a transicao teria passado.

**A agravante, que e o achado proprio desta oportunidade e nao aparece em `OP-386`:** o
objeto de `T-052` **e** o conserto que `RC-T-052-r2` exigiu. `tarefa.md` abre com *"Aplicar o
menor conserto do parecer bloqueante `RC-T-052-r2`"*, e o criterio de aceitacao repete as duas
pecas que aquele parecer nomeou. Atestar o rito aqui nao e apenas julgar depois de ter
julgado: e arbitrar se o conserto satisfaz a **propria** critica — o requisito e o carimbo do
requisito na mesma mao, que e a definicao de quorum de um.

**Correcao a `OP-386`, medida.** `OP-386` sustenta o conflito em `outbox/AVAL-RC-T-052-r2`
ser *"peca da propria entrega a atestar"*. Nao e. `bundle/outbox/MANIFESTO.md` de `T-052`
lista a allowlist inteira — `resultado.md` e `propostas.md (opcional)` — e
`avaliacao.revisao_critica.md` nao esta nela: e residuo da rodada 2 no diretorio, fora da
entrega. Consertar `OP-386` como escrita (excluir por autoria na outbox) deixaria a ordem de
`T-052` **ainda** sendo servida a `agente-3`, porque a desqualificacao real e a linha da
tabela acima, e nao o arquivo solto.

**Sem saida legal, que e o segundo defeito.** De `em_conformidade` o `NEXT` de
`tarefas.js:71-94` admite **duas** transicoes: `concluida` e `devolvida`. `BLOQUEAVEIS` nao
contem `em_conformidade`. Ambas as saidas sao julgamento de rito, as duas barradas por
conduta ao mesmo ator — entao quem recebe esta ordem indevida nao tem nenhum ato legal a
executar, nem o de `DESPERTAR.md` secao 5.5 (registrar e **bloquear**), porque bloquear dali
e recusado. `OP-354` ja mediu essa perna por outro caminho; aqui ela e o que impede a rodada
de se encerrar por conta propria, e a tarefa fica parada esperando um ator que o despertar
nao sabe escolher.

## Por que vale

O ganho e a recusa deixar de depender da mao do agente. `DESPERTAR.md` secao 1 ja registra
tres casos (`T-040`, `T-050`, `T-062`) em que *"a separacao so se manteve porque o agente
parou a mao"*, e `T-052` e o quarto — com a agravante de o arbitro ser o autor do requisito.
Enquanto `atorDe` colapsar a historia na ultima rodada, toda tarefa que passa por duas
devolucoes recicla os mesmos atores e o quorum encolhe em silencio: nada no evento registra
que a separacao foi obtida por conduta e nao por porta.

O que se perde ao nao fazer: o carimbo continua disponivel para quem escreveu o parecer, e a
proxima cadeia longa fecha sem que ninguem note — porque o unico sinal e um agente que
resolve parar, e agente que para nao gera evento.

## Custo estimado

Baixo para a guarda, medio para a saida.

Trocar `atorDe` por um coletor de **todos** os atores de cada degrau (`atoresDe`, devolvendo
conjunto) e mudanca local em `tarefas.js:478-499`, mais o filtro espelho de `despertar.js`
que serve a ordem. `OP-220`, `OP-242`, `OP-383`, `OP-385`, `OP-386` e `OP-387` medem a mesma
raiz em arestas diferentes: um conserto so as fecha juntas, e trata-las uma a uma e o que vem
produzindo residuo.

O caro e o efeito colateral ja previsto no comentario de `tarefas.js:494-496`: proibir demais
deixa a tarefa sem nenhum ator elegivel. Numa agenda de poucos agentes, uma tarefa de tres
rodadas pode esgotar o quorum — e por isso o conserto precisa vir com a saida que hoje nao
existe (admitir `em_conformidade -> bloqueada`, ou um estado de espera por ator elegivel),
sob pena de trocar carimbo indevido por travamento.

## Critério de morte

Qualquer uma mata esta oportunidade:

- reconstruir a cadeia de `T-052` e **nao** encontrar `agente-3` como ator de
  `000008`-`000010` (execucao da rodada 1) nem de `000019` (abertura do merito da rodada 2) —
  a tabela acima estaria errada e nao haveria conflito;
- `tarefa.md` de `T-052` **nao** derivar seu objeto de `RC-T-052-r2` — cai a agravante, e o
  caso volta a ser duplicata de `OP-386`;
- `NEXT.em_conformidade` admitir `bloqueada`, ou `BLOQUEAVEIS` conter `em_conformidade` — cai
  a perna "sem saida legal", e `DESPERTAR.md` secao 5.5 basta;
- `avaliacao.revisao_critica.md` constar da allowlist de `bundle/outbox/MANIFESTO.md` de
  `T-052` — cai a correcao a `OP-386`, que passaria a estar certa como escrita.

## Busca de duplicata

Buscadas as oportunidades que a propria ordem roteou (campo `oportunidades` do despertar),
mais varredura por `atorDe` e por `T-052` na fila.

- **`OP-386`** — mesma ordem, mesmo ator, e nomeia `juizesDeMerito` em `tarefas.js:488-489`.
  **Sobreposta em parte, e corrigida acima:** a perna que ela usa para sustentar o conflito
  (`outbox/AVAL-RC-T-052-r2` ser peca da entrega) nao sobrevive a allowlist do manifesto, e
  ela nao mede nem a execucao da rodada 1 nem o fato de o objeto da tarefa ser o conserto do
  proprio parecer. Esta oportunidade **nao a substitui**: as duas apontam a mesma raiz, e quem
  triar deve fechar as duas no mesmo conserto;
- **`OP-385`** — `atorDe` devolvendo so o executor mais recente, servindo `revisor-critico` ao
  autor da entrega. Mesma raiz, **outra aresta** (critico, nao integrador);
- **`OP-220`, `OP-242`, `OP-383`, `OP-387`** — a mesma leitura parcial nas arestas
  `devolvida -> reivindicada`, devolucao em formato legado, primeiro degrau de merito e
  `executando`. Nenhuma cobre `em_conformidade -> concluida` com executor de rodada anterior;
- **`OP-354`** — `em_conformidade -> bloqueada` recusada. **Sobreposta** na segunda perna;
  aqui ela entra como o que impede a rodada de se encerrar, e nao como achado autonomo;
- **`OP-219`** — o conserto que criou `criticoFechou`. E o conserto de que esta oportunidade e
  residuo: ele alcancou o segundo degrau de merito, e nao a segunda rodada.

Nao encontrada oportunidade que meca a leitura por rodada **e** a ausencia de saida legal no
mesmo achado.

## Decisão

**Encerrada por absorcao em 2026-08-25.** A cegueira entre rodadas foi consolidada em
`OP-220`. A parte nao absorvida — o risco de esgotar todos os atores ao corrigir a guarda —
permanece explicitamente aberta em `OP-404`, que deve acompanhar o conserto.
