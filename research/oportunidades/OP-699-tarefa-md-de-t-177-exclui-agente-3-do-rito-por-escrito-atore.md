---
id: OP-699
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: T-177, ordem de merito servida a agente-3 em 2026-09-09T19:48Z
papel_alvo: revisor-critico
criado_em: 2026-09-09
atualizado_em: 2026-09-23
---

# OP-699 — tarefa.md de T-177 exclui agente-3 do rito por escrito ('atores distintos entre si, distintos de voce e distintos de agente-3') e o despertar serviu a agente-3 a ordem de revisor-critico assim mesmo: exclusao nomeada no criterio de aceitacao e prosa que nenhum portao le

## Oportunidade

Quando a `tarefa.md` nomeia por escrito um ator excluido do rito, `despertar.js` pode ler
esse nome e nao servir a ordem a ele — a exclusao ja esta em texto literal e determinista,
sem a comparacao de prosa que `OP-652` mediu como cara.

## Por que vale

`OP-652` mediu a versao dificil do mesmo defeito: o revisor cuja **sugestao** foi adotada
volta como critico, e ligar autoria de texto a entrega exige comparar prosa livre. A analise
de custo daquela oportunidade conclui, corretamente, que o sinal completo e caro.

`T-177` mostra a versao **barata**, e ela nao esta coberta. O criterio de aceitacao da
propria `tarefa.md` diz, literalmente:

> parecer de merito do `revisor-critico` e conformidade do `revisor-integrador`, atores
> distintos entre si, distintos de voce e distintos de `agente-3`.

Nao ha prosa a interpretar: o nome do ator excluido esta escrito. Ainda assim, o despertar de
`2026-09-09T19:48:28Z` serviu a `agente-3` a ordem de `revisor-critico` de `T-177`
(evento `research/tarefas/T-177/eventos/000008-tarefa-transicao.md`, `ator: agente-3`), e
nenhuma das tres recusas de `DESPERTAR.md` §1 disparou, porque todas medem **transicao** e
nenhuma le a `tarefa.md`.

O motivo da exclusao esta na mesma `tarefa.md` e e material, nao cerimonial: `agente-3`
planejou `T-177` e escreveu `RC-T-176`, o parecer cujos quatro consertos esta entrega
implementa. Servir-lhe o merito e pedir ao autor da prescricao que julgue se ela foi
cumprida.

O que se perde ao nao fazer: a exclusao vale so enquanto o agente da rodada a le e obedece —
contida **por conduta**, que e exatamente o que `DESPERTAR.md` §1 diz que nao basta
(*"as tres recusas sao de codigo, e nao so de conduta"*). Nesta rodada foi contida assim.

Relacao com `OP-652`: nao e duplicata, e sim o degrau barato da mesma escada. `OP-652` pede
inferir autoria de texto; esta pede ler um nome ja escrito. Consertar esta nao fecha aquela.

## Custo estimado

Baixo. Um campo declarado — por exemplo `atores_excluidos:` no cabecalho da `tarefa.md` —
lido em `despertar.js` na selecao e em `exigirSeparacao` na transicao. O que a encarece e
optar por extrair o nome da **prosa** do criterio de aceitacao em vez de exigir campo: ai
volta a ser heuristica de texto, que e o que `OP-652` ja mediu como caro. A recomendacao e
campo declarado, com a prosa continuando a explicar o motivo.

Migracao: nenhuma. Ausencia do campo significa *"sem exclusao nomeada"*, e as tarefas atuais
seguem iguais.

## Criterio de morte

Falha se, depois do conserto: (1) uma `tarefa.md` com o ator `X` declarado em
`atores_excluidos` ainda receber ordem servida a `X` por
`npm run research:despertar -- --ator X --reservar`, com a saida colada; ou (2) uma transicao
assinada por `X` contra essa tarefa for aceita por `tarefas.js`; ou (3) tarefa **sem** o campo
deixar de ser servida ou de transicionar como hoje, demonstrado por comando.

## Busca de duplicata

Dois comandos, rodados em 2026-09-09:

1. `node research/ferramentas/oportunidades.js listar --papel-alvo revisor-critico --estado aberta`
   — 14 abertas. As da familia de separacao sao `OP-617` (linhagem do subator no lado que
   aceita), `OP-624` e `OP-625` (lease de veredito e contagem de atores) e `OP-652`;
2. `grep -rl "exigirSeparacao\|separacao de atores\|ator excluido\|atores_excluidos" research/oportunidades/*.md`
   — 20+ arquivos, entre eles `OP-072`, `OP-125`, `OP-220`, `OP-221`, `OP-241` e `OP-242`,
   todos sobre pares de papeis (`montador x critico`, `critico x integrador`) e sobre qual
   evento a guarda le. Nenhum sobre **ator nomeado na `tarefa.md`**.

Nao encontrada duplicata. `OP-652` e a vizinha mais proxima e esta tratada acima.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. Toca a separação de atores. O campo `atores_excluidos` é determinístico e evita a comparação de prosa que `OP-652` mediu como cara. A morte já protege tarefas sem o campo.

Seis perguntas: (1) vivo pela leitura; (2) morte observável com três ramos; (3) código existe; (4) sem duplicata: `OP-652` mede o custo da alternativa em prosa; (5) conserto nomeado; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
