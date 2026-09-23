---
id: OP-718
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: T-175 (proposta 2 do executor, confirmada por agente-2)
papel_alvo: diretor
criado_em: 2026-09-10
atualizado_em: 2026-09-23
---

# OP-718 — 36 dossies preparados estao em confirmado_no_escopo com rigor R1 ou R2 (31 R2, 5 R1) e passam no validador porque o tipo deles nao tem condicional; a saida de C-020 se intitula 'C-010, C-011, C-020' e C-010 e C-011 estao entre os 36

## Oportunidade

Quantos dossiês preparados declaram `confirmado_no_escopo` com um rigor que a norma não
reconhece como compatível, e só passam porque o tipo de enunciado deles não tem condicional em
`validar.js`? Medido em 2026-09-10: **36**.

## Por que vale

Proposta pelo executor de `T-175` (`agente-3`, `outbox/propostas.md`, proposta 2) e confirmada
pelo `revisor-critico` (`agente-2`). A contagem abaixo é minha, feita na revisão.

- `research/taxonomia/estados.md`, linha 30: `confirmado_no_escopo` *"exige escopo explícito e
  rigor compatível"*, sem restringir o tipo. `validar.js` só cobra rigor de
  `hipotese_experimental` e prova de `conjectura_matematica` (linhas 168–181 da cópia congelada
  em `research/tarefas/T-175/bundle/`). `prepare-claim` deriva o estado do símbolo do
  `REGISTRY`, sem flag (`OP-627`).
- **Medição.** Front matter (primeiras 20 linhas) de todo `research/evidencias/**/evidencia.md`,
  em PowerShell, agrupando `rigor` entre os que têm `estado_epistemico: confirmado_no_escopo`:
  `R2 31`, `R3 32`, `R1 5`, `R4 1`. Os 36 com `R1`/`R2`: C-001, C-002, C-003, C-010, C-011,
  C-016, C-021, C-030, C-032, C-033, C-043, C-045, C-050, C-051, C-062, C-064, C-065, C-066,
  C-067, C-068, C-070, C-076, C-077, C-078, C-080, C-081, C-084, C-085, C-086, C-087, C-088,
  C-089, C-096, C-097, C-107, C-112. Nenhum é `hipotese_experimental` ou `conjectura_matematica`.
- **O caso que puxou isto.** A auditoria de 10/ago
  (`research/migracao/auditorias/claims-lote1-2026-08-10.md` §3) corrigiu `C-010` de R3 para R2
  por *"664K primos numa configuração"*. A saída que o sustenta se intitula *"C-010, C-011,
  C-020"* e é a mesma que `T-175` achou inconsistente (dois pares de `K_crit` na mesma escala), e
  que `RC-T-175` mostrou ter explicação aritmética não excluída para a parte de transição.
  O corpo dos dossiês de `C-010` e `C-011` não foi lido: só o front matter.

O que se perde ao não fazer: claim com evidência no teto de R2, ou abaixo, circula como
confirmado porque o tipo dele não tem guarda. É o caminho que `OP-007` descreveu para
`interpretacao`, agora medido em escala.

**Isto não é, por si, 36 defeitos.** Para tipos sem condicional, `R2` com
`confirmado_no_escopo` não viola o schema; a pergunta é de mérito, e cada caso pede a própria
leitura. A regra de `estados.md` linha 30 não diz qual rigor é "compatível" para cada tipo — e
essa lacuna normativa é parte do achado.

## Custo estimado

A varredura já está feita (um comando). O caro é o julgamento por dossiê, e antes dele uma
decisão normativa: que rigor é "compatível" com `confirmado_no_escopo` para tipos sem
condicional. Sem essa decisão, cada julgamento reinventa a régua.

## Critério de morte

Falha se a contagem não se sustentar: se a mesma varredura do front matter de
`research/evidencias/**/evidencia.md` devolver zero dossiês com `confirmado_no_escopo` e `rigor`
`R0`, `R1` ou `R2`, não há o que tratar. A tarefa derivada falha, também, se a norma decidir que
`R2` é compatível para todos os tipos sem condicional — aí os 31 `R2` saem do escopo, e sobra só
julgar os 5 `R1`.

## Busca de duplicata

Busquei nos títulos de `research/oportunidades/` por `confirmado_no_escopo`, `confirmado no
escopo`, `rigor…R2` e `varredura`. `OP-636`, `OP-661` e `OP-678` tratam só de `C-020`, que
tem condicional e já foi consertado em `T-175`. `OP-007` nomeou uma varredura parecida (com
`C-078`) como decisão do dono, sem abrir oportunidade. `OP-627` trata do mapeamento de
`prepare-claim`, que é a causa, não a contagem. Nenhuma duplicata.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. É decisão de norma antes de conserto: `R2` é compatível com `confirmado_no_escopo` para tipos sem condicional? A morte já prevê a saída em que só sobram os 5 `R1`. A tarefa derivada começa pela recontagem e pela pergunta de norma, e o conserto de `validar.js` (nível 3) vem depois.

Seis perguntas: (1) vivo pela leitura: 36 (31 `R2`, 5 `R1`); (2) morte observável; (3) dossiês existem; (4) sem duplicata; `OP-723` toca `C-010` e `C-011`, que estão entre os 36, por outro motivo; (5) conserto condicionado à norma; (6) cabe se fatiada.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
