---
id: OP-515
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aceita
origem: T-122
papel_alvo: planejador
criado_em: 2026-08-31
atualizado_em: 2026-09-01
---

# OP-515 — o criterio de morte de T-122 nao podia disparar sob a leitura literal, e e o segundo caso da mesma linhagem depois de OP-506

## Oportunidade

O `criterio_de_morte` de `T-122` exige que **os cinco degraus** deem os mesmos tres conjuntos por nome que a resolucao de 3 casas; o degrau 1 ja publicava `14/14/12` em `RES-T-120` no instante em que a tarefa foi criada, logo o antecedente e falso por construcao e o criterio literal nunca podia disparar.


## Por que vale

Ganho concreto: uma conferencia mecanica no momento da criacao da tarefa - *o criterio de morte pode disparar contra os numeros ja publicados nas fontes que a propria tarefa cita?* - pega este caso e o de `OP-506` (`T-119`) e custa uma comparacao de listas.

O que se perde ao nao fazer: este e o **segundo** caso na mesma linhagem `T-114`/`T-116`/`T-118`/`T-120`/`T-122`, o que sugere padrao no processo de criacao de tarefa e nao acidente de redacao. Sem a conferencia, a proxima tarefa da linhagem herda um criterio que so a montagem consegue salvar - e desde 2026-08-25 a montagem e do mesmo ator que executa (`agente-cientifico` secao 0), o que concentra num unico ator a definicao E o teste do proprio criterio.


## Custo estimado

Baixo. Uma comparacao de listas na criacao da tarefa, contra os numeros que a propria `tarefa.md` cita. Nao exige dado novo nem re-execucao.


## Critério de morte

Se uma varredura das tarefas ja criadas mostrar que `T-119` e `T-122` sao os **unicos** dois casos em que o antecedente do `criterio_de_morte` era falso contra fonte ja publicada na propria `tarefa.md`, entao nao ha padrao a instrumentar, dois casos isolados nao pagam uma guarda no caminho de criacao, e a tarefa derivada **falha**.


## Busca de duplicata

`OP-506` mede o mesmo defeito em `T-119` (*"o criterio de morte de uma tarefa tem de poder disparar no instante em que a tarefa e criada"*). Esta oportunidade **nao** a duplica: `OP-506` e um caso, esta e a afirmacao de que ha um padrao de linhagem, e o criterio de morte acima e precisamente o teste dessa afirmacao. Origem: proposta 1 de `PROP-T-122`, confirmada por `agente-2` em 2026-08-31.


## Decisão

**Aceita em 2026-09-01, bloqueada.** Achado correto: `T-119` e `T-122` sao dois casos medidos
na mesma linhagem em que o `criterio_de_morte` nao podia disparar sob leitura literal contra
fonte ja publicada no momento da criacao. O proprio criterio de morte desta oportunidade exige
uma varredura de TODAS as tarefas ja criadas para decidir se e padrao (>2 casos, guarda vale) ou
acidente isolado (so estes 2, guarda nao paga); essa varredura e trabalho de medicao que nao fiz
aqui, e o remedio construtivo (uma checagem automatica na criacao de tarefa) exigiria mexer em
ferramenta de criacao de tarefa (`research/ferramentas/`), fora do alcance desta rodada de
triagem de fila. Fica para o `planejador` (papel_alvo ja declarado) rodar a varredura e, se
confirmar padrao, propor a guarda como mudanca de ferramenta.
