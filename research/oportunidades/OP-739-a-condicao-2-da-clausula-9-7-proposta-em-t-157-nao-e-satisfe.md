---
id: OP-739
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-157 (RC-T-157, achado 1)
papel_alvo: diretor
criado_em: 2026-09-15
atualizado_em: 2026-10-06
---

# OP-739 — a condicao 2 da clausula 9.7 proposta em T-157 nao e satisfeita por nenhum dos quatro caminhos que T-152 promoveu, e e estruturalmente inatingivel para arquivo novo

## Oportunidade

A condição 2 da cláusula `§9.7` proposta em `T-157/outbox/resultado.md` ("o caminho está
congelado no `manifesto-montagem.md`... entre as fontes resolvidas, com `sha256`, não entre
exclusões nem referências não resolvidas") falha, testada literalmente, contra os quatro
caminhos que `T-152` promoveu — o próprio caso que a cláusula cita como coberto. Dois caminhos
(`research/ferramentas/busca-literal.js`, `research/testes/busca-literal.test.js`) não existiam
antes da execução e não aparecem em nenhuma seção do manifesto; dois (`test/run.js`,
`package.json`) aparecem em `Referências não resolvidas` por `OP-609`, seção que a condição 2
explicitamente exclui. Medido em `RC-T-157`, achado 1.

## Por que vale

Se a cláusula for promovida como está, a próxima tarefa no formato de `T-152` — medir e instalar
ferramenta nova na mesma rodada, o caso que `§2` da cláusula nomeia como razão de existir — não
tem como satisfazer a condição 2 por leitura literal, porque um caminho que só passa a existir
durante a execução não pode "aparecer entre as fontes resolvidas" de um manifesto gerado antes
da execução. O que se perde sem o conserto: a cláusula formaliza autoridade só no papel, e a
próxima tarefa reabre exatamente a discussão que `T-157` foi criada para fechar — ou alguém a lê
ao pé da letra e conclui, errado, que a ampliação nunca se aplica a arquivo novo.

## Custo estimado

Baixo: é decisão de redação de uma cláusula ainda não promovida, não código. Quem decompuser
escolhe entre (a) dar à condição 2 um ramo que valha para caminho ainda inexistente (por exemplo,
bastando a condição 1 quando o caminho não existe no momento da montagem) e (b) tratar
`sha256` pinado por transcrição em anexo (o mecanismo que já cobre `package.json`/`test/run.js`
sob `OP-609`) como equivalente a "congelado entre as fontes resolvidas".

## Critério de morte

Se, decomposta, a nova redação da condição 2 ainda deixar algum dos quatro caminhos de `T-152`
fora de cobertura quando testada contra o `manifesto-montagem.md` real daquela tarefa, o conserto
não resolveu o problema medido aqui.

## Busca de duplicata

Busquei por `9.7`, `ampliação nomeada` e `condição 2` em `research/oportunidades/` e
`research/revisoes/`: nada anterior a `RC-T-157` trata desta cláusula, que só passou a existir
com a entrega de `T-157` em 2026-09-15. Sem duplicata.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Sem tarefa nova. O objeto é a redação da cláusula `§9.7` **proposta** em `T-157/outbox/resultado.md`, ainda não promovida. `T-157` está `bloqueada` por esta OP (evento 000009), e o conserto é a reentrega de `T-157` depois do reescopo pelo `diretor` (`FLUXO.md` §3-ter). As duas saídas (a) e (b) estão nomeadas na §Custo.

Seis perguntas: (1) critério vivo, pela leitura de `RC-T-157` achado 1; (2) morte observável: testar a redação nova contra o `manifesto-montagem.md` real de `T-152`; (3) artefato existe (`T-152`, `T-157`); (4) sem duplicata. `OP-609` é a causa de dois dos quatro caminhos estarem em referências não resolvidas e segue como está; (5) conserto nomeado em duas opções; (6) cabe num ciclo.

`aceita` libera o portão `BLOQUEIO_AINDA_ABERTO`, que só barra `aberta`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
