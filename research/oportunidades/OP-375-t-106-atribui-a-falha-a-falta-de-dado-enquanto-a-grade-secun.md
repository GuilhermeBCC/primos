---
id: OP-375
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-106 / RC-T-106
papel_alvo: diretor
criado_em: 2026-08-24
medido_em:
  - research/ferramentas/retrospectiva.js@f565a7a6c8c7
  - research/tarefas/T-106/outbox/codigo/replay.js@dd7b0433fbea
  - research/tarefas/T-106/outbox/resultado.md@02f813fc798f
atualizado_em: 2026-12-10
---

# OP-375 — T-106 atribui a falha a falta de dado enquanto a grade secundaria e a serie de fechamentos apontam granularidade em lote

## Oportunidade

Corrigir a causa registrada em `research/tarefas/T-106/outbox/resultado.md` e no comentário
de `research/ferramentas/retrospectiva.js`: o critério de morte disparou, mas a entrega
atribui o resultado a "falta de dado" enquanto a grade secundária e a série de fechamentos
apontam que duas janelas são menores que a granularidade em lote observada.

## Por que vale

O diagnóstico atual prescreve esperar por mais dados. A medição já reproduzida em
`RC-T-106` distingue essa hipótese da explicação rival: aumentar de 5 para 21 instantes não
levanta as mesmas duas janelas, e a série apresenta dez zeros contíguos seguidos de salto
para 15. Sem a correção, uma repetição futura tende a reproduzir o mesmo bloqueio e a
documentação viva comunica uma causa que a própria entrega contradiz.

## Custo estimado

Baixo: correção textual em três trechos já nomeados pelo parecer, sem experimento novo,
seguida de nova entrega e revisão pelo fluxo. Os quatro achados menores do parecer também
cabem em edições locais de uma linha cada.

## Critério de morte

Se a reprodução já gravada em `research/tarefas/T-106/outbox/codigo/replay.js` mostrar que a
grade secundária eleva `W=0,5d` e `W=1d` acima do piso de 10, ou que a assinatura de lote
descrita na seção 7.1 não está nos dados, a correção causal proposta não se sustenta e a
tarefa derivada falha.

## Busca de duplicata

Executado `rg -n -i "T-106|falta de dado|granularidade de lote|janela.*lote"
research/oportunidades --glob '*.md'`. `OP-373` cobre a inversão da escolha de janela sob a
forma mediana; `OP-374` cobre o carimbo incorreto de `propor.js`. Nenhuma cobre a causa
contraditória que bloqueia `RC-T-106`.

## Decisão

**aceita, parcialmente consertada, bloqueada no resto.** `RC-T-106` achado 1 (bloqueante) nomeia
o "menor conserto" exato — trocar a causa em três lugares, mantendo `falhou` e o critério de
morte como disparou: `RES-T-106` §3, `RES-T-106` §10, e o comentário de
`research/ferramentas/retrospectiva.js` linhas 70-73.

**Consertei o terceiro** (o único que não é outbox de tarefa alheia): reescrevi o comentário de
`LIMIARES.janelaRecenteDias` para não afirmar mais "falhou por FALTA DE DADO" e passar a
declarar a causa medida — duas das sete janelas da grade (`0,5d`, `1d`) mais curtas que a
granularidade em lote do fluxo, confirmado pela grade secundária de 21 instantes (mesmos dois
`W`, medianas 3 e 6) e pela assinatura de dez zeros seguidos de salto para 15.

**Não toquei** `research/tarefas/T-106/outbox/resultado.md` (§3, §10) nem
`outbox/propostas.md` (achados 2-5 do parecer): são conteúdo de outbox de `T-106`, que está
`bloqueada` e no meio de um reescopo próprio (evento 000010, 2026-08-31, ator `arquiteto`,
`OP-452` — restauração mecânica de contrato truncado, critério de morte igual ao que
`RC-T-106` critica). Escrever nessa outbox por fora da lease/execução da tarefa é exatamente a
separação de atores que este projeto impõe por código (`executor != quem monta`, outbox só
escrita por quem está executando) — e `OP-408`, nesta mesma rodada, mede o preço real de um
bundle divergir da fonte viva por escrita fora do fluxo. **Depende de trabalho não terminado**:
a próxima montagem/execução de `T-106` aplica o resto do menor conserto de `RC-T-106`.
