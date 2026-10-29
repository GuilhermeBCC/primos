---
id: OP-961
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: integracao de T-278 (integrador-T278-s1): rerun do critico regravou outbox/tabelas/resumo_t278.json com 3788/3496 eventos; critico restaurou 3787/3495 por sed; sha256 atual f1190562...2308 confere com resultado.md sec.5 (comando sha256sum). Script grava por padrao em outbox/tabelas (linhas 83-84, grep writeFileSync); reproducao sem --saida-dir sobrescreve; saida cresce com cada transicao nova no repositorio, entao o sha declarado so reproduz sobre o snapshot da execucao. Edicao de artefato do executor por critico e ato fora do papel; merito nao decidido aqui.
papel_alvo: planejador
criado_em: 2026-10-28
atualizado_em: 2026-10-28
---

# OP-961 — classificar_bloqueios_t278.js regrava a propria saida na outbox ao ser reproduzido e a saida depende do repositorio vivo (+1 evento); revisao editou artefato do executor para restaurar sha256

## Oportunidade

O classificador de T-278 grava a saida por padrao dentro da outbox do executor e produz saida dependente do repositorio vivo; reproduzi-lo sem --saida-dir altera o artefato entregue (falseavel: rodar duas vezes com um evento novo entre elas e comparar sha256).

## Por que vale

Reproducao por revisor nao deve exigir editar artefato do executor. Em T-278 o rerun do critico gravou 3788/3496 eventos e o critico restaurou 3787/3495 por sed. Sem conserto, todo revisor repete o dilema.

## Custo estimado

Baixo: padrao de --saida-dir para diretorio temporario e/ou congelar o snapshot de entrada. Decidir se editar artefato do executor para restaurar sha e falta de papel do critico e do planejador.

## Critério de morte

Morre se duas execucoes consecutivas do script, com saida em diretorio temporario, produzirem sha256 identicos E o script, no padrao, nao tocar a outbox.

## Busca de duplicata

Nao buscada pelo integrador alem de ls research/oportunidades em OP-96x (OP-960 e outra, de medicao de horas).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
