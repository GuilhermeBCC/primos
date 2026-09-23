---
id: OP-630
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: T-159
papel_alvo: diretor
criado_em: 2026-09-06
atualizado_em: 2026-09-23
---

# OP-630 — uma pasta em contexto_pronto espera indefinidamente por um unico ator elegivel e nada mede a espera: T-127 ficou 109.921 h e as duas unicas linhas de tentativas.jsonl nunca sao lidas por gatilho nenhum

## Oportunidade

Em `contexto_pronto` o conjunto de atores elegiveis tem tamanho 1 (`ator_montagem`), e essa e a unica faixa da escada sem nenhum mecanismo que note a espera: nao ha posse que expira, nem claim lease, nem lease de veredito.

<!-- uma frase falseável -->

## Por que vale

Medido nos eventos de `research/tarefas/T-127/eventos/`: a tarefa ficou em `contexto_pronto` de `2026-09-02T00:13:51.606Z` (evento 000004) a `2026-09-06T14:09:07.422Z` (evento 000005), isto e `395715816 ms = 109.921 h`, conferido por `Date.parse` sobre os dois carimbos. `montando_contexto` tem `MONTAGEM_TTL_MS` de 4 h, `executando` e `reivindicada` tem claim lease, os degraus de veredito tem lease de veredito. As duas unicas linhas de `research/tarefas/T-127/tentativas.jsonl` sao as recusas de `agente-3` e `agente-2` naquele estado: elas foram gravadas e nenhum gatilho as le.

Ganho: saber, sem inspecao manual, que uma pasta com bundle ja pago esta parada ha dias esperando uma unica pessoa. Perda ao nao fazer: `OP-626` olhou exatamente esta pasta, leu `executando`, e concluiu "reivindicacao abandonada ha seis dias" — errou estado, causa e duracao, porque nao existia no fluxo nada medindo a espera que de fato havia.

<!-- ganho concreto, e o que se perde ao não fazer -->

## Custo estimado

Baixo para medir, media para decidir. Ler os eventos e derivar horas-em-estado por pasta e uma varredura de `research/tarefas/*/eventos/`. O que e caro e a decisao de norma: `contexto_pronto` e singleton por desenho (quem montou executa, desde a aposentadoria do `montador-contexto`; `Z-019` ja chamou a faixa de singleton), entao expirar a posse ali devolveria a pasta a um quadro que nao pode monta-la — nao e o mesmo conserto de `montando_contexto`.

<!-- ordem de grandeza, e o que a torna cara -->

## Critério de morte

A tarefa derivada FALHA se a varredura dos eventos de todas as pastas mostrar que `contexto_pronto` NAO e a faixa com maior mediana de horas-em-estado entre as faixas de trabalho — nesse caso a espera de T-127 e caso isolado e nao propriedade da faixa, e a premissa cai.

<!-- obrigatório: a medição que faria a tarefa derivada falhar -->

## Busca de duplicata

Buscado em `research/oportunidades/` e `research/zeladoria/` por `contexto_pronto` e por espera/singleton. `Z-019` nomeia a faixa como singleton mas trata da elegibilidade, nao da medicao da espera; `OP-626` toca a mesma pasta pelo estado errado (`executando`) e por isso nao cobre este achado. `OP-514`, `OP-581` e `OP-625` tratam de repeticao de ordem, nao de espera por ator unico.

<!-- o que foi buscado, e o que foi encontrado -->

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. A morte manda medir primeiro se `contexto_pronto` é a faixa de maior espera, e isso decide se há defeito de faixa.

Seis perguntas: (1) vivo pela leitura: `T-127` com 109.921 h; (2) morte observável; (3) eventos existem; (4) vizinha de `OP-632` (freio da escada), mas com outro objeto (espera em faixa singleton sem gatilho); (5) conserto a decidir depois da medição; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
