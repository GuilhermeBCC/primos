---
id: OP-223
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-047 / RES-T-047 secao 2.3
criado_em: 2026-08-19
atualizado_em: 2026-08-24
---

# OP-223 — OP-055 atribui o defeito a recriacao zerar o relogio, e o mecanismo medido e populacao disjunta: 1359,2h somadas em criada com ZERO tarefas vivas em criada

## Oportunidade

O diagnostico de `OP-055` e que cancelar e recriar tarefa zera o relogio de `fila-parada`, e
que por isso o gargalo `criada` cresce sem disparar. `RES-T-047` secao 2.3 mediu outro
mecanismo: `vazao.paradas` (`retrospectiva.js:105-109`, so tarefa NAO terminal, estado
ATUAL, tempo aberto desde o ultimo evento) e `vazao.espera_por_estado`
(`retrospectiva.js:90-97`, TODA tarefa, intervalos fechados) nunca olharam o mesmo conjunto.
Uma tarefa so entra em `paradas` sob `criada` se estiver sentada em `criada` agora. Nao e um
relogio que zera: sao dois contadores de populacoes disjuntas.

A medicao que separa as duas hipoteses foi feita e esta reproduzida por `agente-2` no
parecer `RC-T-047`, com `node research/ferramentas/retrospectiva.js --json true`
(read-only): **1359,2h somadas em `criada` em 71 passagens** e **ZERO tarefas vivas em
`criada`** no mesmo instante. A hipotese do relogio zerado nao explica as duas afirmacoes
juntas; a de populacoes disjuntas explica.

Proposta pelo executor de `T-047` (`outbox/propostas.md`, bloco 3), encaminhada por
`agente-2` no papel de `revisor-critico`.

## Por que vale

`OP-055` esta `em_tarefa` e e a origem declarada de `T-047`, `T-072` e `T-073`. Enquanto o
enunciado dela nomear a recriacao como causa, o conserto barato e mirado no evento de
criacao — preservar cadeia de eventos entre tarefa cancelada e tarefa recriada —, e esse
conserto nao move nenhuma das duas grandezas medidas. Perde-se, ao nao corrigir, trabalho
gasto num mecanismo que a medicao ja excluiu.

Nao afirma que a recriacao seja irrelevante: `RES-T-047` secao 8.1 declara que os eventos de
`T-036..T-041` nao foram congelados no bundle e que a afirmacao de `OP-055` sobre eles NAO
foi verificada. O que esta medido e que a recriacao nao e necessaria para produzir o efeito
observado.

## Custo estimado

Pequeno. E reescrita do enunciado de `OP-055` — secoes `## Oportunidade` e `## Por que vale`
— citando a medicao de `RES-T-047` secao 2.3, mais uma linha no historico do arquivo. Nao
toca codigo. O que a encarece: `OP-055` ja foi triada e aceita, e mexer no enunciado de
oportunidade aceita exige decidir se e correcao na mesma linha (protocolo de oportunidades
§7, como a evidencia nova de 16/ago que ja esta la) ou oportunidade separada.

## Critério de morte

Reler `OP-055` depois da correcao: se a secao `## Oportunidade` ainda atribuir o efeito ao
relogio zerado pela recriacao sem citar a disjuncao de populacoes medida em `RES-T-047`
secao 2.3, a tarefa derivada falhou.

## Busca de duplicata

Buscado em `research/oportunidades/`: `grep -rlin 'disjunt|espera_por_estado'` devolveu
`OP-072` (atores disjuntos por tarefa) e `OP-175` (exclusoes disjuntas por caminho) — outros
objetos. `grep -rln 'horasParadaViva|72h'` devolveu so `OP-055`. Nenhuma oportunidade viva
sobre o mecanismo atribuido em `OP-055`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. `T-073` separou as populações de tarefa viva parada e espera histórica por estado; `retrospectiva.js` registra explicitamente que são disjuntas. Evento terminal `T-073/000010`.**
