---
id: OP-752
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-172, revisao de integracao (agente-1)
papel_alvo: agente-cientifico
criado_em: 2026-09-17
atualizado_em: 2026-12-10
---

# OP-752 — RE_B2 ja casa vinculo semanticamente errado no acervo de hoje: OP-751 cita 'Tarefa derivada: T-050' como exemplo ilustrativo (fora da secao Decisao) e RE_B2 le isso como carimbo real

## Oportunidade

Rodando `node research/tarefas/T-172/outbox/codigo/medir-vinculo-b2-full-acervo.js` de novo
(2026-09-17, depois de `RC-T-172` fechar e criar `OP-751`), o alcance passou de 9 para 10 pares
recuperados: o décimo é `OP-751 -> T-050`. `OP-751` não foi encaminhada para `T-050` — a linha
20 do próprio corpo de `OP-751` diz, como EXEMPLO ilustrativo dentro da seção `## Oportunidade`
(não `## Decisão`): *"Uma redacao futura como \"Tarefa derivada: `T-050`\" dentro de um trecho
que cita T-050 por outro motivo... passaria pelo criterio de morte hoje declarado"*. `RE_B2`
não distingue prosa ilustrativa de carimbo real, casa a frase de exemplo, produz `T-050`, e
`T-050` existe em `research/tarefas/` — então o critério de morte de `T-172` (só checa
existência) não acusa nada, mas o vínculo é falso pelo padrão que a própria tarefa persegue
("a regex que liga oportunidade a tarefa"). `OP-751` previu esta lacuna como risco teórico
("não achei nenhuma ocorrência disso no acervo de hoje"); minutos depois, o próprio documento
que a registrou virou a primeira ocorrência real.

## Por que vale

`T-191` (proposta confirmada em `RC-T-172`) vai instalar `RE_B2` num instrumento vivo com
critério de morte "reproduzir 41 de 41 (ou o número do dia) sem casar T-NNN inexistente" —
que este caso já mostra ser insuficiente: ele passaria com o vínculo falso incluído no
alcance. Sem registrar isto agora, `T-191` herda um critério de morte que não pega o próprio
defeito que motivou `OP-751`. O custo de não fazer é instalar em produção um extrator que
promove `OP-751 -> T-050` como vínculo real na próxima vez que alguém rodar o instrumento.

## Custo estimado

Baixo. Mesma solução que `OP-751` já propôs (`Custo estimado`): restringir o casamento de
`RE_B2` à seção `## Decisão` (ou ao `.log.md`) do documento, em vez do texto inteiro — o que
também eliminaria este caso especificamente, porque a frase de exemplo está na seção
`## Oportunidade`, não em `## Decisão`.

## Critério de morte

Falha se, depois da tarefa derivada desta oportunidade, `RE_B2` (ou o instrumento instalado em
`T-191`) ainda ler `OP-751 -> T-050` como vínculo válido ao rodar contra o acervo vivo.

## Busca de duplicata

`OP-751` cobre a mesma classe de defeito como risco teórico ("não achei nenhuma ocorrência
disso no acervo de hoje"). Esta oportunidade não duplica — atualiza `OP-751` com a primeira
instância medida e concreta, achada nesta revisão de integração de `T-172` ao rodar o mesmo
instrumento de novo contra o acervo já com `OP-751` presente. Nenhuma outra oportunidade aberta
ou fechada nomeia `OP-751`, `T-050` ou este par especificamente.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita, **sem tarefa própria**: o conserto pertence a `T-191` (`criada`, título "instalar RE_B2 num instrumento vivo do vínculo OP-para-tarefa"), que vai instalar exatamente a regex que esta OP mede casando um exemplo como vínculo. Quem montar `T-191` deve incluir esta OP no bundle e restringir `RE_B2` à seção `## Decisão`, e a morte desta OP vira controle negativo da entrega. Se `T-191` concluir sem isso, esta OP volta à fila. **Não criar tarefa derivada enquanto `T-191` estiver viva.** `OP-751` (hipótese do mesmo defeito) foi recusada como absorvida por esta, que traz a instância medida.

Seis perguntas: (1) vivo: `RE_B2` (`T-172/outbox/codigo`, linha 46) casa "tarefa derivada:" em qualquer seção; (2) morte observável; (3) —; (4) canônica; absorve `OP-751`; (5) conserto nomeado (restringir à seção Decisão); (6) cabe dentro de `T-191`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
