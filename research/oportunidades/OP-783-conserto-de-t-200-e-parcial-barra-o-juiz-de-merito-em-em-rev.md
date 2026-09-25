---
id: OP-783
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-200 (parecer de merito de agente-2, 2026-09-25)
papel_alvo: diretor
criado_em: 2026-09-24
atualizado_em: 2026-09-25
---

# OP-783 — Conserto de T-200 e parcial: barra o juiz de merito em em_revisao->falhou, mas (a) a regra REGRA_CRITERIO_MORTE do briefing manda o executor deixar o revisor-critico praticar falhou, e a copia o recusa com QUORUM_INSUFICIENTE; (b) o mesmo juiz fecha em_revisao->cancelada, terminal, sozinho (sonda: ok antes e depois)

## Oportunidade

A copia de `tarefas.js` entregue por T-200 (sha256 `d14b2a35...`) fecha `em_revisao -> falhou` ao juiz de merito, mas nao fecha a familia: (a) a norma que todo executor recebe no briefing continua mandando o `revisor-critico` praticar `falhou --por-criterio-de-morte`, e a maquina passa a recusar exatamente esse ato; (b) `em_revisao -> cancelada`, tambem terminal, continua aberta ao mesmo juiz sozinho. Falseavel: se, com a copia instalada, o ator que abriu `em_revisao` receber erro em `--status cancelada`, e se `REGRA_CRITERIO_MORTE` nao atribuir `falhou` ao critico, esta OP morre.

## Por que vale

Medido por `agente-2` em 2026-09-25, raiz temporaria, com `node sonda-cancelada.js` (scratchpad `agente-2-T-200/`, mesmo fixture de `outbox/codigo/ensaio-tarefas.js`), congelada `c5e9933e...` x corrigida `d14b2a35...`:

| sonda (ator `juiz`, que abriu `em_revisao`) | congelada | corrigida |
|---|---|---|
| `falhou --por-criterio-de-morte`, dry-run | ok | QUORUM_INSUFICIENTE |
| `cancelada --reason`, dry-run | ok | **ok** |
| `cancelada --reason`, real | ok, estado final `cancelada` | **ok, estado final `cancelada`** |
| `falhou` por ator `terceiro` sem parecer nenhum escrito, dry-run | ok | ok |

(a) `grep -n REGRA_CRITERIO_MORTE research/ferramentas/montar-contexto.js`: linha 504, *"deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte"*; o teste `OP-362` de `operacao.test.js` (linha 925) pina esse texto e continua verde com a copia (`T200_USE_COPY=1 node --require .../usar-copia.js --test --test-name-pattern=...OP-362`: 5/5), entao a suite nao ve a divergencia. E a mesma classe que `OP-362` fechou em 2026-08-25: norma prescrevendo ato que a maquina recusa. O comentario de `NEXT.em_revisao.add("falhou")` (*"Merito reprovado encerra na hora"*) tambem fica falso. `OP-639`, congelada no bundle de T-200, ja avisava esta contradicao; o resultado de T-200 nao a menciona, e `montar-contexto.js` foi excluido do bundle "pelo teto".

(b) Com (a) instalado, o juiz barrado de `falhou` tem `cancelada` como saida terminal solo: a forma que `OP-639` mediu (terminal com quorum de um) sobrevive pela aresta vizinha.

Duplicata operacional: `Z-084` nasceu do mesmo achado (a) na primeira tentativa de registro, porque o roteador de `oportunidades.js` desviou o titulo que nomeava so `tarefas.js` para a zeladoria. Esta OP e a que carrega o bloqueio de T-200; `Z-084` pode sair apontando para ela.

## Custo estimado

Pequeno em linhas (texto de `REGRA_CRITERIO_MORTE` e do comentario de NEXT, mais `cancelada` na mesma condicao de quorum ou decisao explicita de mante-la), mas toca norma: decidir quem pratica `falhou` por morte (critico via `em_revisao`, ou integrador via `em_conformidade`) e decidir se `em_revisao -> cancelada` segue existindo. Os dois arquivos estao em `ARQUIVOS_ANCORADOS`? `tarefas.js` sim (quorum de nivel 3); `montar-contexto.js` nao conferido.

## Critério de morte

A tarefa derivada falha se, depois dela, numa raiz temporaria, o ator que abriu `em_revisao` ainda fechar a tarefa em `cancelada` sozinho; ou se `REGRA_CRITERIO_MORTE` (ou qualquer texto de briefing/papel) ainda atribuir ao `revisor-critico` a transicao que a maquina lhe recusa; ou se um critico com parecer bloqueante perder a saida `bloqueada` (testes OP-081 e OP-714); ou se `npm test` tiver fail que a corrida de controle nao tem.

## Busca de duplicata

`grep -l REGRA_CRITERIO_MORTE research/oportunidades/*.md`: so esta. `grep -l -E "em_revisao ?-> ?cancelada" research/oportunidades/*.md`: `OP-195` (encerrada), que lista a aresta num inventario de saidas do integrador, nao a quorum. `OP-362` (encerrada) e o precedente da classe (a), nao duplicata. `Z-084`: duplicata operacional declarada acima.

## Decisão

**Aceita pelo planejador em 2026-09-25 por `planejador-g1`.** O dono pode reverter.

Aceita, **sem tarefa nesta rodada** (a ordem desta rodada autorizou uma única tarefa, dada a `OP-624`). É **classe 1**: `T-200` está `bloqueada` por esta OP (`grep -h '^motivo:' research/tarefas/T-200/eventos/000010*` → *"Rito de integracao impedido por defeito externo a outbox, OP-783"*), então vai à frente da fila na próxima rodada. O conserto não está inteiro nomeado (pergunta 5): quem pratica `falhou` por critério de morte e se `em_revisao -> cancelada` continua existindo são escolhas de desenho do `diretor` (`papel_alvo`), e a tarefa deve nascer com elas feitas ou como reescopo de `T-200`. `tarefas.js` está em `ARQUIVOS_ANCORADOS` (quórum de nível 3); `montar-contexto.js` não carrega âncora (`grep -a -o 'arquivo: "[^"]*"' research/ferramentas/catraca-normativa.js | sort | uniq -c`).

Seis perguntas: (1) vivo, medido por sonda; (2) morte observável; (3) —; (4) `Z-084` é duplicata operacional declarada, não OP; (5) parcial — escolha de desenho; (6) cabe depois da escolha.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
