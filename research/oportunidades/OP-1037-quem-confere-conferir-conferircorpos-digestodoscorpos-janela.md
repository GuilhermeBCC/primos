---
id: OP-1037
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: T-317, outbox/resultado.md secao limite (casos QG e LE)
papel_alvo: planejador
criado_em: 2026-11-30
atualizado_em: 2026-11-30
---

# OP-1037 — quem confere (conferir, conferirCorpos, digestoDosCorpos, janelaDe, normalizar) nao tem digesto de corpo: o laco de reescrever o conferidor continua so por quorum (T-317)

## Oportunidade

Em fixture, uma tarefa que reescreve o corpo de `exigirQuorumNivel3` e recalcula `CORPOS_DIGESTOS`, `CORPOS_SHA256` e o espelho no teste num ato so (casos QG e LE de `research/tarefas/T-317/outbox/codigo/exp-quorum-e-laco-t317.js`) continua passando em `catraca-normativa.js conferir` e fecha em `concluida` com uma linhagem, porque as funcoes que CONFEREM (`conferir`, `conferirCorpos`, `digestoDosCorpos`, `localizarDeclaracao`, `janelaDe`, `normalizar`) nao tem digesto de corpo.

## Por que vale

T-317 fechou o laco de QC a QF (quem decide o quorum) e deixou aberto o laco de quem confere: o digesto mora no mesmo arquivo que a tabela. Guardar o conferidor por digesto nao fecha o laco (a tabela continua editavel junto), mas torna a reescrita total mais ampla: mais funcoes, mais linhas no diff, mais um ponto onde o revisor-critico procura.

## Custo estimado

Medio e com limite conhecido. Acrescentar as funcoes do conferidor a `CORPOS_GUARDADOS` e barato; o que nao se resolve com codigo e a circularidade: o digesto e conferido por codigo que a mesma edicao pode reescrever. Um digesto fora do repositorio ou fora do alcance do fluxo seria a unica saida, e esbarra em `AGENTS.md` secao 2.12 (o que e so do dono).

## Critério de morte

Morre se o caso QG ou LE, reexecutado com o conferidor tambem guardado, continuar sendo aceito sem nenhum arquivo alem dos tres que ja se editam (catraca, teste, tarefas), de modo que a guarda nao acrescente exigencia nenhuma; nesse caso a tarefa deve registrar o limite e encerrar sem desfecho.

## Busca de duplicata

Relacionadas: `OP-1035` (de onde esta nasce), `OP-1034` (afrouxamento por adicao), `DEC-010` secao 5 (o laco fecha com codigo mais quorum). Nao busquei duplicata fora do corpus de T-317.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
