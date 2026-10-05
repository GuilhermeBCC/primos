---
id: OP-832
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: T-215 (bundle/prova-contexto.md, Referencias nao resolvidas, 7 linhas)
papel_alvo: diretor
criado_em: 2026-10-05
atualizado_em: 2026-10-05
---

# OP-832 — bundle de T-215 congelou sem as 7 fontes de T-212 (resultado, propostas, modelo.js, contagem.js, grade.js, contagem_saida.txt, grade_pre_registrada.json) porque a montagem nao declarou origem_estado=falhou; montar-contexto.js build devolveu bundle com 7 referencias nao resolvidas e contexto_pronto aceitou, entao T-215 precisa voltar a contexto_pendente e ser remontada

## Oportunidade

Duas coisas, uma de conduta e uma de ferramenta, medidas no mesmo ato:

1. **Conduta (do montador, `planejador-g1`).** `manifesto-montagem.md` de `T-215` listou 7
   fontes da outbox de `T-212` sem a coluna `origem_estado`; `T-212` esta `falhou`
   (`grep '^estado_operacional' research/tarefas/T-212/tarefa.md`), e `montar-contexto.js`
   so trata `concluida`/`cancelada` como imutaveis (linha 205: `mutable: !["concluida",
   "cancelada"].includes(producerState)`). As 7 cairam em `Exclusoes` e em `Referencias nao
   resolvidas` de `bundle/prova-contexto.md` (linhas 82-88 e 94-100, `grep -n origem_estado`).
   Conferido por `sha256sum -c` das linhas da tabela `## Arquivos` contra `bundle/arquivos/`:
   7 arquivos ausentes, todos de `T-212`. Sem `RES-T-212` e `modelo.js` o executor nao tem a
   definicao de `obs`/`E`/`V` nem o ground truth do bloco `CONTAGEM`, que as instrucoes exigem.
2. **Ferramenta.** `montar-contexto.js build` saiu com `exit 0` e bundle gravado mesmo com 7
   referencias nao resolvidas, e `tarefas.js transition --status contexto_pronto` aceitou. O
   papel (`agente-cientifico.md` secao 0.5 [relato: numero de secao, nao medida]) diz que referencia nao resolvida **bloqueia** a
   montagem; o codigo so lanca `CONTEXT_UNRESOLVED` para dependencia estatica de codigo
   (`validarFechoDependencias`, linhas 465-479), nao para estas. Leitura, nao medicao
   exaustiva: nao conferi se outra porta (preflight, despertar) pega isto depois.

Oportunidade falseavel: se `build` recusar (exit != 0) um manifesto cuja secao `Referencias nao
resolvidas` do resultado nao for vazia, o modo de falha 2 desaparece.

## Por que vale

Bundle sem as fontes essenciais produz execucao que parece completa e nao e — o mesmo dano de
um bundle truncado. `T-215` foi bloqueada antes de qualquer contagem por isso (aceite, papel
secao 1); sem a recusa do executor, a tarefa teria rodado sem o ground truth exigido.

## Custo estimado

Destravar `T-215`: uma rodada de diretor (reescopo para `contexto_pendente`) e uma remontagem
com `origem_estado=falhou` nas 7 linhas — minutos. Conserto da ferramenta: algumas linhas em
`mountContext`, mais teste; tarefa propria de plataforma.

## Critério de morte

Para o conserto da ferramenta: falha se, depois dele, `montar-contexto.js build` sobre um
manifesto com uma linha de outbox `falhou` sem `origem_estado` ainda sair com `exit 0` e
`contexto_pronto` aceitar a transicao.

## Busca de duplicata

`grep -l origem_estado research/oportunidades/OP-*.md` (sem `.log`): OP-336, OP-445, OP-448,
OP-458, OP-813 (`encerrada`) e OP-575 (`aceita`, inventario de T-141). Nenhuma trata de
`build` aceitar referencia nao resolvida nem de `T-215`. Leitura de titulo e estado, nao do
corpo inteiro.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
