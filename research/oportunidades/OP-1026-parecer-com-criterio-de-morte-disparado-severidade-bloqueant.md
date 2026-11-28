---
id: OP-1026
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: T-310 (integrador-T310-s1, conferencia da correcao #3 de RC-T-310)
papel_alvo: revisor-integrador
criado_em: 2026-11-28
atualizado_em: 2026-11-28
---

# OP-1026 — Parecer com criterio de morte disparado: severidade bloqueante ou maior nao esta decidida em norma, e o autor rebaixou o proprio parecer de T-310 antes do portao sem regra que o autorize ou proiba

## Oportunidade

Decidir, em norma, a severidade de um parecer cuja conclusao e "o criterio de morte disparou, o rotulo `passou` nao se sustenta, as medicoes sim", e dizer se o autor do parecer pode reclassificar o proprio parecer antes de transicionar a tarefa.

## Por que vale

Fatos, cada um com o comando que o mostra (todos lidos nesta rodada por `integrador-T310-s1`):

1. `research/governanca/papeis/revisor-critico.md` §8 define `bloqueante` como "a conclusao nao se sustenta como escrita" e §8 (ultimo paragrafo) proibe so o **integrador** de rebaixar (`sed -n` das secoes 8 e 2 de `revisor-integrador.md`). Nada diz se o **autor** pode corrigir a propria severidade; `revisao-critica.js` tem os comandos `criar`, `resolver` e `retirar` e nenhum de alterar severidade (`grep -n -E "severidade" research/ferramentas/revisao-critica.js`), entao a correcao de T-310 foi edicao manual do arquivo com linha `correcao` no historico (`research/revisoes/RC-T-310-*.log.md`, entrada 3).
2. O portao `PARECER_BLOQUEANTE_ABERTO` (`research/ferramentas/tarefas.js`, "Porta 5") barra `em_conformidade` e `concluida`, mas NAO `falhou`; `maior` ou `bloqueante`, o portao so olha a severidade gravada no arquivo no instante da transicao. O rebaixamento de T-310 ocorreu antes da transicao do evento 000008 (03:05:35Z): o portao nunca viu `bloqueante`.
3. O precedente citado pelo critico (RC-T-292, RC-T-295) e de pareceres emitidos `maior` desde a criacao, com criterio de morte disparado (`grep -n severidade research/revisoes/RC-T-292-*.md RC-T-295-*.md`), seguidos de `falhou` (eventos 000009 de T-292 e T-295). Nao e precedente de rebaixamento por correcao, e sim de escolha inicial.

O que se perde ao nao decidir: com `bloqueante` o criterio disparado trava `em_conformidade` e a tarefa so sai por `resolver`/`retirar`/`bloqueada`, o que obrigaria desfazer a medicao; com `maior`, nao. Duas leituras da mesma tabela dao fluxos diferentes, e a escolha esta com quem escreve o parecer, justo o ator que o portao deveria limitar.

## Custo estimado

Pequeno: decisao de norma de nivel 2 (`research/governanca/`, `DEC-010`), um paragrafo em `revisor-critico.md` §8 e, se a norma proibir correcao pelo autor, uma guarda em `revisao-critica.js`. Cara so se exigir rito completo de edicao de norma.

## Critério de morte

Morre se a norma ja disser, em texto que a leitura desta OP nao viu, qual severidade um criterio de morte disparado recebe e se o autor pode corrigi-la (`busca-literal.js buscar --termo "criterio de morte" --em research/governanca/papeis/revisor-critico.md --controle` retornando enunciado explicito), ou se o planejador julgar que o precedente RC-T-292/RC-T-295 (maior) e a regra e a decidir por registro de DEC.

## Busca de duplicata

`node research/ferramentas/busca-literal.js buscar --termo "criterio de morte" --termo "rebaix" --ignorar-caso --em research/oportunidades` (motor rg-harness; controle positivo `Cogentic` em OP-1020 reencontrado), filtrado por linhas com `severidade|bloqueante` e `rebaix|maior`: zero linhas. Denominador nao contado por mim, so o controle; ausencia fraca. Relacionada, nao duplicata: OP-670 (faixa `falhou`/`cancelada` de DEC-006) trata do destino da OP de origem, nao da severidade.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
