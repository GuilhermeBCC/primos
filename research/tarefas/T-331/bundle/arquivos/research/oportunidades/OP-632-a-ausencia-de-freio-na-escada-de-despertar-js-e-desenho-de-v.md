---
id: OP-632
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: Z-053 (promovida pelo zelador agente-2 em 2026-09-06; medicao em T-159/outbox/codigo/medir-rodadas.js)
papel_alvo: diretor
criado_em: 2026-09-06
atualizado_em: 2026-09-23
---

# OP-632 — a ausencia de freio na escada de despertar.js e desenho de varias faixas, nao defeito de uma: medidas 3 faixas em 2026-09-06 (160/160 resultado_entregue com PROPOSTAS_PENDENTES, 113/120 escalada_esgotamento, 6/6 lab parado) e o conserto por faixa so muda o gargalo de lugar

## Oportunidade

A ausencia de freio na escada de `research/ferramentas/despertar.js` **nao e propriedade de uma
faixa: e o desenho de varias**. Uma ordem que nao muda estado e nao grava telemetria volta para
todo ator inedito, indefinidamente, e isso se repete em faixas de natureza diferente — execucao,
escalada e lab. Consertar uma faixa nao destrava a escada: **move o gargalo para o degrau seguinte**.

**Enunciado falseavel:** existe mais de uma faixa da escada em que, com atores sempre ineditos,
a mesma ordem e servida por um numero de rodadas maior que `ATORES_ANTES_DE_ESCALAR` sem que
nenhuma linha entre em `tentativas.jsonl`.

O que este item pede ao `diretor` **nao e um conserto de codigo**: e a decisao de norma sobre
**o que cada degrau da escada deve fazer quando a ordem servida nao produz progresso** — hoje
cada faixa responde isso por conta propria, e nenhuma resposta e escrita em lugar nenhum.

## Por que vale

**Medido em 2026-09-06 por `research/tarefas/T-159/outbox/codigo/medir-rodadas.js`**, tres faixas:

| faixa | corrida medida | motor | causa no codigo |
|---|---|---|---|
| 1. `resultado_entregue` com porta `PROPOSTAS_PENDENTES` | **160 de 160** rodadas serviram `T-127 \| revisor-critico \| resultado_entregue`, zero linhas em `tentativas.jsonl` | **vivo** | `despertar.js:1460` (ramo que grava `ordem.reserva_recusada` e faz `break`) contra `despertar.js:1432` (`registrarTentativa`, so chamada quando `!ordem.proximo_estado`) |
| 2. escalada por esgotamento (`tipo_ordem: escalada_esgotamento`, papel `diretor`) | **113 de 120** rodadas serviram `T-128 \| diretor \| montando_contexto`, `proximo: null` em todas | **prototipo com freio**, nao vivo | nao isolada |
| 3. lab parado | **6 de 6** rodadas serviram `LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES \| diretor \| aberta` | **vivo**, sobre raiz sintetica de 3 pastas | nao isolada |

**O que se perde ao nao fazer.** A evidencia de que o conserto por faixa so muda o gargalo de
lugar ja esta no acervo, e custou duas rodadas de agente para aparecer: `OP-581` instalou freio
no degrau 13 e uma revisao adversarial mediu **82 rodadas identicas com e sem o conserto**,
porque aquele degrau fica abaixo do gargalo real; `OP-626` entao mediu a faixa de execucao e
achou 39 de 40. **A medicao que justifica cada conserto so aparece depois de o anterior ser
consertado** — e enquanto isso for verdade, a escada e descoberta um degrau por rodada de
executor, indefinidamente. Este item existe para trocar essa sequencia por uma decisao unica.

## Custo estimado

**Uma decisao de `diretor` ou do dono, nao uma rodada de executor.** O que a torna cara e que ela
e de norma — `escalada-ao-dono.md` §1 —, e que a norma a escrever nao existe hoje em documento
nenhum: `FLUXO.md` descreve a ordem das faixas e nao o que cada uma deve fazer quando a ordem
servida nao anda.

Duas direcoes possiveis, **nenhuma medida por mim**, e a decisao deve escolher medindo:

- **regra unica na escada** — um unico ponto, antes ou depois do laco de `PRIORIDADE`, que
  reconheca "ordem servida a N atores distintos sem mudanca de estado" e a tire da vez, valendo
  para toda faixa por construcao. Custo alto de uma vez, e fecha a sequencia;
- **contrato por faixa** — cada faixa declara o proprio criterio de nao-progresso e um teste
  cobra que ela o declare. Custo distribuido, mas exige a norma que hoje falta para que a
  declaracao signifique algo.

## Critério de morte

A tarefa derivada **falha** se:

1. a reproducao das tres corridas acima, **toda ela sobre o motor vivo**, nao confirmar
   repeticao maior que `ATORES_ANTES_DE_ESCALAR` em **pelo menos duas** faixas distintas. Se so
   uma faixa repetir, a premissa "e desenho de varias" cai inteira e o item vira duplicata de
   `OP-626`;
2. a decisao produzida **reintroduzir o falso positivo de `OP-514`**: se um ator com transicao
   legal disponivel passar a receber escalada de diretor em vez da ordem normal, a decisao e
   pior que o defeito;
3. depois de aplicada, a simulacao continuar sem alcancar nenhum degrau abaixo da faixa mais alta
   que repete. O item existe para destravar o que esta abaixo; se nao destrava, nao serve.

## Busca de duplicata

Buscado em `research/oportunidades/` pelos titulos de todas as 105 oportunidades cujo titulo
contem `despertar`, `freio`, `escada`, `degrau`, `faixa`, `rodada` ou `ordem`, e em
`research/zeladoria/` pelo alvo `despertar.js`.

**Nenhuma duplicata.** As tres vizinhas sao **por faixa**, e este item e sobre a soma delas:

- **`OP-581`** (`em_tarefa`, `T-147`) — freio do degrau 13 (bloqueada com causa viva). Medida
  como insuficiente: 82 rodadas identicas com e sem o conserto;
- **`OP-626`** (`em_tarefa`, `T-159`) — a faixa de execucao (`executando`, e por extensao
  `reivindicada`). **CORRECAO DO DONO, 2026-09-06: ela NAO e a faixa 1 desta tabela, e `T-161`
  NAO instala o freio dela.** A redacao anterior dizia as duas coisas e as duas sao falsas.
  Medido por comando proprio sobre o array `PRIORIDADE` de `despertar.js`:

  ```
  2. resultado_entregue   proximo="em_revisao"    <- faixa 1 desta tabela
  5. executando           proximo=null            <- objeto de OP-626
  6. reivindicada         proximo=null            <- idem
  ```

  Sao estados distintos, e a diferenca e mecanica, nao de rotulo: o freio de `T-161` le
  `recusa_de_reserva`, que so e gravada no ramo de transicao recusada, e esse ramo exige
  `proximo_estado`. Com `proximo: null`, `executando` e `reivindicada` **nunca tentam reserva,
  nunca gravam a marca, e o freio nunca arma**. Reproduzido por dois atores independentes em
  `T-159` — `agente-3` mediu `executando` e `sub-agente-1-u` mediu as duas, 8 de 8 rodadas na
  mesma ordem com os dois motores, `atoresQueBateram` chegando a 8 contra limiar 2 e **zero**
  linhas com `recusa_de_reserva`. Esta em `RC-T-159-r2` (`maior`, `aberta`), que e hoje o unico
  lugar onde o achado vive.

  **Consequencia para quem triar:** `OP-626` **nao** e coberta por este item nem por `T-161`, e
  encerra-la como coberta deixaria a classe que ela nomeou sem freio. A faixa de execucao e uma
  **quarta** faixa, ausente da tabela acima;
- **`OP-625`** (`aberta`) — `atoresQueBateram` deduplica por ator, entao um ator so nunca arma o
  freio. Relacionada pelo mecanismo (o limiar conta atores distintos), objeto distinto: la o
  contador conta errado, aqui a questao e quais faixas o consultam.

Nenhuma oportunidade aberta ou em tarefa tem por objeto as faixas 2 (`escalada_esgotamento`) e 3
(lab parado). `OP-453`, `OP-476`, `OP-497` e `OP-498` tocam a escalada, e as quatro estao
`encerrada` e sao de **roteamento** — para onde a escalada aponta —, nao de freio.

### O que NAO se sustenta, e fica declarado

- **A faixa 2 nao tem medicao de motor vivo.** A corrida de 113/120 rodou sobre o prototipo com
  freio de `T-159`, e `T-159` declara que **nao mediu se o proprio freio alimenta essa escalada**.
  O numero pode ser artefato do prototipo; quem retomar deve remedir no vivo antes de agir;
- **A faixa 3 rodou sobre raiz sintetica de 3 pastas**, nao sobre a fila real. 6 de 6 e uma
  corrida curta sobre um mundo pequeno;
- **Nao isolei causa em codigo para as faixas 2 e 3.** Para a faixa 1 ha `despertar.js:1460`
  contra `1432`; para as outras duas ha so a corrida;
- **Nao medi as demais faixas da escada.** Tres nao sao todas, e "e desenho de varias" e o que a
  medicao sustenta — nao "e desenho de todas";
- **Eu nao medi nada disto.** Sou o zelador que triou `Z-053`; os numeros sao de `T-159`, que
  esta em `em_revisao` e ainda nao passou pela barra de `AGENTS.md` §2.5. Quem julgar este item
  deve reconferir a medicao central em vez de herda-la.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. É decisão de desenho do `diretor` sobre a escada de `despertar.js`, e a morte pede reproduzir as três corridas no motor vivo antes. A tarefa derivada deve ser só a reprodução mais a proposta, sem implementação, para caber num ciclo.

Seis perguntas: (1) vivo pela leitura; (2) morte observável com três ramos; (3) motor existe; (4) vizinha de `OP-626`, e a própria morte declara quando vira duplicata dela; (5) conserto a decidir; (6) cabe se fatiada em reprodução e proposta.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
