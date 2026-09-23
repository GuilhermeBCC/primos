---
id: OP-751
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: recusada
origem: T-172, revisao critica RC-T-172
papel_alvo: agente-cientifico
criado_em: 2026-09-17
atualizado_em: 2026-09-23
---

# OP-751 — RE_B2 so checa T-NNN existente, nao se e o vinculo semanticamente certo

## Oportunidade

O criterio de morte de `T-172` (`falsos_positivos_re_b2`) so verifica se o `T-NNN` casado por
`RE_B2` EXISTE em `research/tarefas/`; nao verifica se e o `T-NNN` semanticamente certo para
aquela oportunidade. Uma redacao futura como "Tarefa derivada: `T-050`" dentro de um trecho
que cita `T-050` por outro motivo (nao como o carimbo de encaminhamento) passaria pelo
criterio de morte hoje declarado — o `T-NNN` existe — mesmo sendo um vinculo errado.

## Por que vale

Medido nesta revisao: sobre os 748 documentos vivos de 2026-09-17, os nove pares que `RE_B2`
recupera (OP-003, OP-007 a OP-012, OP-015, OP-105) foram todos conferidos manualmente contra o
`## Decisao`/`.log.md` de origem e sao vinculos corretos — a lacuna e teorica, nao um defeito
medido hoje. Vale registrar antes de `T-191` instalar `RE_B2` num instrumento vivo (proposta
confirmada nesta mesma rodada), porque e mais barato apertar o criterio agora do que depois de
um vinculo errado silencioso aparecer em producao.

## Custo estimado

Baixo — a tarefa que instalar `RE_B2` (`T-191`) pode, alem do teste "T-NNN existe", exigir que
o casamento ocorra dentro da secao `## Decisao` (ou do `.log.md`), nao em qualquer lugar do
documento, reduzindo a chance de um "Tarefa derivada:" incidental fora de contexto ser lido
como carimbo.

## Critério de morte

Falha se, apos a tarefa derivada desta oportunidade, uma redacao "Tarefa derivada: `T-NNN`" ou
equivalente escrita FORA da secao `## Decisao` do documento (citando um `T-NNN` existente por
outro motivo que nao encaminhamento) continuar sendo lida por `RE_B2` como vinculo valido.

## Busca de duplicata

Buscado por "falso positivo", "vinculo errado", "T-NNN errado" e "semantic" em
`research/oportunidades/`; nenhuma oportunidade aberta ou fechada cobre esta lacuna especifica
entre "T-NNN existe" e "T-NNN e o vinculo certo" para o carimbo B2.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: absorvida por `OP-752`.** Esta OP levanta a hipótese de que `RE_B2` aceitaria um vínculo escrito fora da seção `## Decisão`. `OP-752` mediu a instância real, esta própria OP lida como `OP-751 -> T-050`, e ficou `aceita` com o conserto encaminhado a `T-191`. O critério de morte desta é o mesmo teste, e vai junto.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
