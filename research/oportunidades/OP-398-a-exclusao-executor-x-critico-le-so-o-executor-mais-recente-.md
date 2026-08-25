---
id: OP-398
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-085 rodada 2, despertar de agente-2 em 2026-08-25
papel_alvo: diretor
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# OP-398 — a exclusao executor x critico le so o executor MAIS RECENTE: agente-2 entregou T-085 na rodada 1 e o despertar lhe serviu revisor-critico da mesma tarefa, nas duas camadas (ator_entrega e exigirSeparacao)

## Oportunidade

`ator_entrega` (`research/ferramentas/tarefas.js:364`) e `executor` (`exigirSeparacao`,
`tarefas.js:477`) sao a **mesma** chamada singular —
`atorDe(eventos, "resultado_entregue", "executando")`. `atorDe` (`tarefas.js:406`) varre os
eventos de tras para frente e **retorna no primeiro acerto**. Logo, quando uma tarefa entrega
**duas vezes**, o executor da rodada 1 deixa de ser executor para as duas camadas que guardam
a exclusao que `revisor-critico.md` secao 10 chama de a unica barrada **sem excecao** e que o
mesmo arquivo declara ser a que **"o codigo impoe"**.

**Medido em `T-085`, ao vivo, nesta rodada.** A cadeia de eventos da tarefa tem duas entradas
`executando -> resultado_entregue`:

- evento `000007` — `ator: agente-2` (entrega da rodada 1, `RES-T-085`);
- evento `000015` — `ator: agente-1` (conserto textual da rodada 2, reescopo do evento `000010`).

Com `atorDe` singular, as duas camadas leem `agente-1`, e `agente-2` atravessa:

```
npm run research:despertar -- --ator agente-2

"ordem": {
  "tarefa": "T-085",
  "papel": "revisor-critico",
  "estado_atual": "resultado_entregue",
  "proximo_estado": "em_revisao",
  "ator": "agente-2"
}
```

`agente-2` escreveu a entrega que `RC-T-085` (bloqueante, `estado: aberta`) julga, e as secoes
`1-3` e `5-7` do `resultado.md` sobrevivem **byte a byte** da rodada 1 — o evento `000015`
declara `diff exit 0` contra a copia congelada. O parecer a ser fechado incide sobre texto de
`agente-2`, e o fluxo ofereceu a `agente-2` o degrau `em_revisao` que abre esse julgamento.

O filtro de `despertar.js:305` existe e esta certo na intencao —
`JULGAMENTO.has(faixa.estado) && tarefa.ator_entrega === ator`, com o motivo
*"entregou esta tarefa e nao pode julga-la"*. Ele nao disparou porque `ator_entrega` ja valia
`agente-1`. **Nao e filtro ausente: e filtro cego a rodada anterior.**

A rodada nao foi gasta: `agente-2` recusou a ordem a mao, como `DESPERTAR.md` secao 5 manda
para `SEPARACAO_VIOLADA`, e `T-085` ficou em `resultado_entregue`.

## Por que vale

**Fronteira com `OP-220`, conferida linha a linha.** `OP-220` (`aberta`, `papel_alvo: diretor`)
mede a **mesma causa** — `atorDe` singular, cegueira entre voltas — e e a duplicata mais
proxima. Ela **nao cobre este caso**, por duas razoes medidas:

1. **A leitura e outra.** `OP-220` enumera, na secao "Custo estimado", as leituras a trocar e
   diz explicitamente que sao **seis**: `:460`, `:464`, `:488`, `:489` em `exigirSeparacao`, e
   `:365`, `:372` na projecao (`ator_revisao`, `ator_devolucao`), com `:524` reusando `:460`.
   `:364` (`ator_entrega`) e `:477` (`executor`) **nao estao na lista**. Sao a setima e a
   oitava, e sao as que guardam executor x critico — eixo que `OP-220` nao toca, porque ela
   trata de critico x integrador e de quem executa o conserto;
2. **O caminho de reentrada e outro.** `OP-220` modela a volta por `devolvida` (defeito
   formal), e seu criterio de morte e um *"roundtrip de **duas** devolucoes na mesma tarefa"*.
   `T-085` nunca passou por `devolvida`: reentrou por `bloqueada -> reivindicada` (evento
   `000010`, reescopo do arquiteto). Rodar o criterio de morte de `OP-220` como escrito **nao**
   reproduz este defeito, e conserta-la como escrita **nao** o fecha.

**O ganho.** Fecha a exclusao que o proprio `revisor-critico.md` secao 10 destaca como a que
nao tem excecao — *"o que continua barrado sem excecao e julgar o merito do que voce mesmo
entregou; essa o codigo impoe"*. Hoje o codigo a impoe so na primeira entrega, e a norma
escrita afirma o contrario sem qualificar. Norma x codigo, duas representacoes do mesmo fato
que nada comparava ate o primeiro exercicio real: e a definicao de `divergencia-nao-comparada`.

**O que se perde ao nao fazer.** Toda tarefa que entrega duas vezes — reescopo, bloqueio
destravado, devolucao — abre o executor da rodada 1 para julgar o merito da propria entrega, e
**nada avisa**. As duas camadas falham juntas por lerem a mesma funcao, entao nao ha rede: a
selecao serve a ordem e a transicao a aceita. A separacao so se manteve em `T-085` porque o
agente parou a mao — exatamente o modo de falha que `DESPERTAR.md` secao 1 registra para
`T-040`, `T-050` e `T-062`, e que o filtro de `despertar.js:342` foi escrito para acabar.

Vale registrar o que **nao** falhou: `T-085` tem duas entregas porque o reescopo foi deliberado
e declarado, e `agente-1` fez o conserto que o evento `000010` pediu. O defeito e da guarda,
nao da tarefa nem de quem a executou.

## Custo estimado

Baixo, e **compartilhado com `OP-220`**: a informacao ja esta inteira na cadeia de eventos, e
nao exige estado novo, campo novo nem migracao. O conserto e o mesmo que `OP-220` nomeia — um
`atoresDe` plural ao lado de `atorDe`, acumulando em vez de retornar no primeiro acerto — com
**duas leituras a mais** na lista: `tarefas.js:364` (`ator_entrega`) e `tarefas.js:477`
(`executor`).

O que a torna cara e o consumidor: `ator_entrega` vira conjunto e `despertar.js:305` passa a
filtrar sobre ele. Quem fizer mexe nos dois arquivos e nos testes de
`research/testes/operacao.test.js`.

**Quem triar deve ler as duas juntas e provavelmente derivar UMA tarefa.** Consertar `atorDe`
sem incluir `:364` e `:477` deixa o eixo executor x critico aberto depois de a tarefa de
`OP-220` fechar — que e exatamente como se produz `residuo-de-conserto`.

**Ordem de aplicacao, e ela importa:** o item 3 do criterio de morte de `OP-220` exige que o
executor original **continue** podendo retomar o conserto em `devolvida -> reivindicada` (a
excecao de `T-070`, contra livelock). Tornar `ator_entrega` plural sem preservar essa excecao
reintroduz o livelock que `T-070` removeu. As duas exigencias nao se contradizem — uma barra
**julgar**, a outra permite **reexecutar** — mas quem consertar tem de distingui-las
explicitamente, e um conserto que so troque `atorDe` por `atoresDe` em toda parte falha aquele
item 3.

## Critério de morte

Roundtrip de **duas entregas** na mesma tarefa de teste, em root temporario, reentrando por
`bloqueada` (e nao por `devolvida`, que e o caminho de `OP-220`): executor `A` entrega, critico
`B` da parecer bloqueante, a tarefa vai a `bloqueada`, e executor `D` entrega a rodada 2.

A tarefa derivada **morre** se qualquer uma ocorrer:

1. `selecionar(root, A)` **nao** devolver ordem para a tarefa em `resultado_entregue` na
   rodada 2 — isto e, se `despertar.js:305` ja recusar `A` hoje. Entao a medicao que gerou
   esta oportunidade nao se reproduz, e ela morre como formulada;
2. `resultado_entregue -> em_revisao` com ator `A` **ja** levar `SEPARACAO_VIOLADA` antes de
   qualquer conserto, o que significaria que `exigirSeparacao:477` nao e a leitura em falta;
3. `atorDe` (`tarefas.js:406`) ja acumular em vez de retornar no primeiro acerto quando a
   tarefa for aberta — mesma clausula que `OP-220` declara;
4. `node --test research/testes/operacao.test.js` fechar com mais falhas que a linha de base
   do dia do conserto, ou o item 3 do criterio de morte de `OP-220` (executor original segue
   podendo retomar o conserto) passar a falhar.

Falseamento direto, barato e disponivel hoje, sem root temporario: se
`npm run research:despertar -- --ator agente-2` **deixar** de oferecer `T-085` com papel
`revisor-critico` sem que `T-085` mude de estado, a leitura acima esta errada.

## Busca de duplicata

Buscado em `research/oportunidades/`:
`grep -ril "atorDe|executor da rodada anterior|executor anterior|ultimo executor"`, mais
leitura direta dos vizinhos de familia. Encontrados e descartados, um a um:

- **`OP-220`** — a duplicata mais proxima: **mesma causa, escopo diferente**. Descartada pelas
  duas razoes medidas na secao "Por que vale" — as leituras `:364`/`:477` nao estao entre as
  seis que ela enumera, e o caminho de reentrada dela e `devolvida`, nao `bloqueada`. As duas
  convergem no mesmo conserto e **devem ser triadas juntas**;
- **`OP-219`** — os dois degraus de merito (`em_revisao` aberto por um ator, fechado por
  outro). Mesma familia, eixo diferente: `OP-219` e critico x integrador **dentro** de uma
  volta; esta e executor x critico **entre** entregas;
- **`OP-214`** — tambem cita `atorDe`, e afirma que o integrador que devolveu ja e derivavel
  hoje. Sobre `ator_devolucao`, nao sobre `ator_entrega`;
- **`OP-241`** — a excecao de separacao do executor e o que ela cobre na reentrada. Lida:
  trata de qual excecao cobre o executor original em `devolvida`, e nao mede a singularidade
  da leitura;
- **`OP-221`** — a recusa executor x montador conferida numa direcao so. Outro par de papeis;
- **`OP-302`** — o montador executou a propria montagem. Par montador x executor;
- **`OP-322`**, **`OP-269`**, **`OP-242`** — deadlock de tres atores, faixa de abandono, e a
  guarda critico/integrador lendo `atorDe(eventos, "devolvida")`. Nenhuma toca `ator_entrega`;
- **`OP-112`** — duas agendas concorrentes sobre o mesmo `resultado_entregue`. Concorrencia,
  nao separacao.

Nao encontrada duplicata que cubra `tarefas.js:364` e `tarefas.js:477`.

## Decisão

**Encerrada por absorcao em 2026-08-25.** A ocorrencia de `T-085` foi anexada como
evidencia a `OP-220`, que cobre a mesma leitura singular de atores entre rodadas e o mesmo
conserto. Nao gera tarefa separada.
