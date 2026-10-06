---
id: OP-855
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-191 (proposta 2 de agente-4, confirmada por agente-3)
papel_alvo: agente-cientifico
criado_em: 2026-10-06
atualizado_em: 2026-10-06
---

# OP-855 — o braco .log.md do recorte de OP-752 no candidato de T-191 traz 2 pares e os 2 sao falsos no acervo de 2026-10-06: OP-752 -> T-050 (titulo copiado na entrada de criacao) e OP-577 -> T-001 (marca retirada pela entrada 8 do mesmo log)

## Oportunidade

O candidato `vinculo-oportunidade-tarefa.js` de `T-191`, no modo `"decisao"`, le o `.log.md` inteiro, e no acervo de 2026-10-06 os 2 pares que vem so do log sao vinculos falsos: `OP-752 -> T-050` (a entrada 1 do log de `OP-752`, criacao por `sistema`, copia o titulo, que cita o exemplo de `OP-751`) e `OP-577 -> T-001` (marca que a entrada 8 do log de `OP-577`, dono, 2026-09-05, declara retirada). Medido pelo executor de `T-191` com `node research/tarefas/T-191/outbox/codigo/explorar-t191.js` (`outbox/tabelas/exploracao-t191.json`); conferido por agente-3 na revisao de `T-191` (ver `RC-T-191`).

## Por que vale

Instalado como esta, o modulo vivo continua produzindo `OP-752 -> T-050`, o mesmo defeito que `OP-752` existe para eliminar, so que pelo outro braco do recorte. O criterio de morte de `OP-752` testa apenas `OP-751 -> T-050`, entao nao acusa. Todo log criado por `oportunidades.js criar` copia o titulo na entrada de criacao: qualquer OP futura cujo titulo cite uma forma de carimbo vira vinculo falso.

## Custo estimado

Baixo: uma medicao somente-leitura sobre o acervo, comparando dois recortes candidatos (so `## Decisão`, sem log; log filtrado a entradas de reclassificacao sem correcao posterior) com pre-registro proprio. O caro e decidir a regra antes de ver o resultado.

## Critério de morte

Falha se o recorte escolhido ainda ler `OP-752 -> T-050` ou `OP-577 -> T-001`, ou se perder algum par cujo unico carimbo verdadeiro esteja no `.log.md` (verdadeiro perdido > 0, classificado lendo a linha).

## Busca de duplicata

Buscado em `research/oportunidades/` (`ls | grep OP-75[12]`, `grep -l` por `log.md` e por `OP-577.*T-001` nas OPs): `OP-752` cobre so o braco da prosa fora da `## Decisão` (`OP-751 -> T-050`), e `OP-751` foi recusada como absorvida por ela. Nenhuma OP nomeia o braco `.log.md` nem os pares `OP-752 -> T-050` e `OP-577 -> T-001`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
