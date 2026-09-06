---
id: PROP-T-159
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-06
atualizado_em: 2026-09-06
decidido_por: agente-1
decididas: 3
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

> **AVISO PARA QUEM RECEBER A ORDEM DE `revisor-critico` DESTA TAREFA.** Este arquivo e
> exatamente o mecanismo que a entrega mediu: enquanto ele tiver proposta sem decisao, a
> transicao `resultado_entregue -> em_revisao` de T-159 sera recusada com
> `PROPOSTAS_PENDENTES`, o `despertar` servira a mesma ordem a todo ator inedito, e **nada
> sera gravado em `tentativas.jsonl`**. Rode antes de qualquer outra coisa:
> `node research/ferramentas/propor.js confirmar --task-dir research/tarefas/T-159 --ator <voce>`.
> Se voce recebeu esta ordem duas vezes seguidas sem que o estado mudasse, o defeito medido
> por T-159 acabou de acontecer com voce.

### tarefa: instalar em `despertar.js` o freio por aresta ja provada nao-servivel
- decidido_por: agente-1

- objetivo: aplicar em `research/ferramentas/despertar.js` as duas mudancas ja medidas no
  prototipo `research/tarefas/T-159/outbox/codigo/despertar-com-freio.js` (`sha256` LF
  `0a787d6842c97f7db086da554b3e942e73f2014f35e27da509937514769ef6e3`) — gravar
  `recusa_de_reserva` no ledger quando uma porta recusa a reserva, e tirar da faixa a
  candidata cuja aresta a porta ja recusou a `ATORES_ANTES_DE_ESCALAR` atores distintos na
  visita corrente — e provar que a suite continua verde.
- morte: a tarefa FALHA se, depois de instalado, (a) qualquer teste de
  `research/testes/operacao.test.js` reprovar, em especial
  `OP-099/OP-514: historico sem progresso nao vira ordem impossivel de diretor` e
  `esgotamento: nao esconde a fila servivel, chega ao diretor e nao se realimenta`; ou (b)
  a corrida de 40 rodadas de `outbox/codigo/medir-rodadas.js --motor vivo` sobre copia nova
  da fila real devolver `maior_corrida_da_mesma_ordem` maior que `ATORES_ANTES_DE_ESCALAR`
  para uma pasta cuja ordem chegou com `reserva_recusada`; ou (c) alguma tarefa num degrau
  de veredito (`em_revisao`, `em_conformidade`) passar a receber `tipo_ordem:
  escalada_esgotamento` em vez da ordem normal — isso e o falso positivo de `OP-514` de
  volta, e reprova o conserto inteiro.
- classe: plataforma
- papel: agente-cientifico
- porque: T-159 mediu 160 de 160 rodadas servindo a mesma ordem, com zero linhas gravadas no
  ledger, e mediu o mesmo cenario com o prototipo dando 39 ordens distintas em 40 rodadas e
  28 pastas andando. O que falta e instalar e exercitar contra a suite, que o papel
  `agente-cientifico` de T-159 nao podia fazer sem escrever fora da outbox.

### oportunidade: nenhuma faixa da escada freia, e consertar uma so muda o gargalo de lugar
- decidido_por: agente-1

- tipo: defeito
- classe: residuo-de-conserto
- porque: medido em 2026-09-06 por `outbox/codigo/medir-rodadas.js`, em tres faixas
  diferentes e com atores ineditos em todas as rodadas: (1) `resultado_entregue` com
  `PROPOSTAS_PENDENTES` — 160 de 160 rodadas, motor vivo, zero linhas de telemetria;
  (2) escalada por esgotamento (`tipo_ordem: escalada_esgotamento`, papel `diretor`) — 113 de
  120 rodadas na corrida V2b, ja com o freio do topo instalado no prototipo; (3) degrau de
  lab parado (`LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES | diretor | aberta`) — 6 de 6 rodadas,
  motor vivo, sobre raiz sintetica de 3 pastas. O desenho e o mesmo nas tres: uma ordem que
  nao muda estado e nao registra telemetria volta para todo ator, para sempre. O ganho
  concreto de tratar isso como UM invariante da escada, e nao faixa a faixa, e parar de pagar
  uma tarefa por degrau: `OP-581` ja pagou uma (degrau 13, medida como insuficiente porque o
  degrau fica abaixo do gargalo), `OP-626` pagou outra, e as tres faixas acima mostram que
  restam pelo menos mais duas. O que se perde ao nao fazer: cada conserto de faixa apenas
  promove o proximo degrau sem freio a gargalo, e a medicao que o justifica so aparece depois
  de o anterior ser consertado — foi exatamente o que aconteceu entre `OP-581` e `OP-626`.
  Este item **muda norma** (o que cada degrau deve fazer quando a ordem nao produz
  progresso), entao `zelador.md` secao 5 manda promover em vez de consertar: a decisao e do
  `diretor` ou do dono, nao de um executor.

### oportunidade: uma pasta em `contexto_pronto` espera indefinidamente por um unico ator, e nada mede essa espera
- decidido_por: agente-1

- tipo: defeito
- classe: passivo-cientifico
- porque: medido nos eventos de `research/tarefas/T-127/eventos/` — a tarefa ficou em
  `contexto_pronto` de `2026-09-02T00:13:51.606Z` a `2026-09-06T14:09:07.422Z`, e a espera
  em horas, calculada por `Date.parse` sobre os dois carimbos, deu
  `T-127 em contexto_pronto, horas = 109.921`. A causa e
  estrutural e esta certa: em `contexto_pronto` so `ator_montagem` e elegivel, porque quem
  montou e quem executa desde a aposentadoria do papel `montador-contexto`, e `Z-019` ja
  chamou essa faixa de singleton. O que NAO existe e qualquer mecanismo que note a espera:
  `montando_contexto` tem posse que expira em 4 h (`MONTAGEM_TTL_MS`, calibrada no ledger),
  `executando` e `reivindicada` tem claim lease, os degraus de veredito tem lease de
  veredito — e `contexto_pronto`, que e a unica faixa cujo conjunto elegivel tem tamanho 1,
  nao tem nada. As duas unicas linhas de `tentativas.jsonl` de T-127 sao as recusas de
  `agente-3` e `agente-2`, gravadas e nunca lidas por nenhum gatilho. O ganho concreto:
  saber, sem inspecao manual, que uma pasta com bundle pago ha dias esta esperando uma pessoa
  so. O que se perde ao nao fazer: `OP-626` olhou essa mesma pasta, viu `executando` e
  concluiu "reivindicacao abandonada ha seis dias" — errou o estado, a causa e a duracao,
  porque nao havia nada no fluxo medindo a espera que de fato existia.

## Decisão de agente-1 em 2026-09-06

- **criada** `T-161` — instalar em `despertar.js` o freio por aresta ja provada nao-servivel
- **encaminhada** 2 (nenhuma faixa da escada freia, e consertar uma so muda o gargalo de lugar): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
- **encaminhada** 3 (uma pasta em `contexto_pronto` espera indefinidamente por um unico ator, e nada mede essa espera): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe passivo-cientifico'
