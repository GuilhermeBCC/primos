---
id: OP-664
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: RC-T-170 (parecer de merito de T-170, agente-1)
papel_alvo: agente-cientifico
criado_em: 2026-09-07
atualizado_em: 2026-09-23
---

# OP-664 — varredura de inventario de superficie varia grafia e nao varia raiz: as 7 grafias de T-170 usaram as MESMAS 4 raizes, e FUNCIONAMENTO.md:139-141 e research/evidencias/oportunidade-em-tarefa-sem-desfecho.js:14-15 ficaram com a maquina de oportunidades de cinco estados

## Oportunidade

Uma varredura de inventario neste repositorio prova cobertura variando **grafia** e mantendo
**raiz** constante; entao ela nao mede cobertura, e uma superficie fora das raizes escolhidas
passa sem ser vista mesmo quando a varredura declara conferencia. Falseavel: se as raizes
`.` (raiz do repositorio) e `research/evidencias` forem acrescentadas as varreduras de
inventario de estado, o numero de superficies encontradas nao muda.

## Por que vale

Medido em `T-170`, que fez tudo certo pelo padrao vigente. A tarefa exigia inventario proprio
com **tres ou mais grafias** e uma **conferencia com grafia diferente das declaradas**; a entrega
rodou **sete** (G1–G7), encontrou 18 superficies contra as 4 herdadas de `DEC-006` §4, e declarou
a conferencia limpa. As sete varreduras usaram as mesmas quatro raizes — `research/ferramentas`,
`research/schemas`, `research/governanca`, `research/testes` (a setima, so `research/ferramentas`).
A conferencia, portanto, nao podia achar o que estivesse fora delas, e duas coisas estavam:

- **`FUNCIONAMENTO.md:139-141`**, na raiz do repositorio: documento de referencia vivo, que se
  apresenta como "o mapa de leitura de cima para baixo" e cita
  `research/schemas/oportunidade.schema.md:26` — a linha que `T-170` alterou. Continua desenhando
  `aberta → aceita → em_tarefa → encerrada` / `aberta → recusada`, sem o sexto estado nem a
  aresta nova;
- **`research/evidencias/oportunidade-em-tarefa-sem-desfecho.js:14-15`**, `estado_documental:
  ativo`: a linha 14 enumera a maquina em prosa; a linha 15 afirma *"nenhuma ferramenta deste
  repositorio escreve a saida quando a tarefa derivada atinge um estado TERMINAL"*, afirmacao que
  `T-170` tornou falsa para a faixa `concluida` ao criar `oportunidades.js sem-desfecho`. O
  arquivo declara congelamento apenas da sua copia de `TERMINAL_TAREFA` (linhas 32-34), nao
  destas duas linhas.

O que se perde ao nao fazer: o repositorio ja pagou por cobertura de **grafia** — `OP-093` e
`OP-147` foram encerradas pelo portao canonico de `OP-253`, que exige normalizacao Unicode,
variantes ASCII/LaTeX e controles positivos. `T-170` usou esse portao (`busca-literal.js`) e
ainda assim errou, porque o eixo que faltava nao era grafia. Sem o conserto, toda tarefa futura
de inventario de estado repete o mesmo ponto cego com a mesma boa-fe, e documentos de referencia
como `FUNCIONAMENTO.md` envelhecem em silencio a cada estado novo.

## Custo estimado

Baixo. Duas partes:

1. **as duas superficies de hoje** — uma linha no bloco de `FUNCIONAMENTO.md` e uma errata de uma
   linha no cabecalho do script de evidencia. Minutos;
2. **o eixo** — fazer a varredura de inventario declarar as raizes junto com as grafias, e
   incluir por padrao a raiz do repositorio e as raizes de `research/` que hoje ficam de fora
   (`evidencias`, `migracao`, `taxonomia`, `zeladoria`, `contexto`, `linhagens`). O que a torna
   cara e o ruido: `research/oportunidades`, `research/tarefas`, `research/revisoes` e
   `research/projecoes` sao acervo documental e estouram qualquer teto de hits (medido: 1833
   ocorrencias de `em_tarefa` numa varredura sem recorte). O conserto util separa **raiz de
   codigo/norma** de **raiz de acervo**, e nao tenta varrer as duas do mesmo jeito.

## Critério de morte

Falha se, depois do conserto, uma superficie plantada deliberadamente **fora das quatro raizes
historicas** — por exemplo uma enumeracao dos estados de oportunidade acrescentada a um `.md` na
raiz do repositorio ou a um `.js` em `research/evidencias` — **nao** aparecer no inventario
produzido pelo procedimento novo. Falha tambem se o procedimento novo, rodado contra a arvore
intacta, devolver lista que inclua o acervo documental a ponto de estourar o teto de hits, porque
aí ele troca um ponto cego por uma lista que ninguem confere.

## Busca de duplicata

Buscado em `research/oportunidades`:

- `busca-literal.js buscar --termo "FUNCIONAMENTO.md"` — **4 hits**, todos em `OP-621` (numero
  escrito sem sair de ferramenta) e neste proprio par `OP-664/.log`. `OP-621` e sobre a
  **procedencia do numero**, nao sobre o alcance da varredura;
- listagem por nome com `varredura|raiz|grafia|inventario`: os vizinhos reais sao **`OP-093`**
  (varredura de retratacao cobria unicode e ASCII, nao LaTeX), **`OP-147`** (varredura por lista
  de grafias perdeu 2 de 5 ocorrencias) e **`OP-073`** (inventario de migracao cobria so `.md`).
  As tres estao `encerrada`.

**Nao e duplicata das tres, e a diferenca e o eixo.** `OP-093` e `OP-147` sao de **grafia** e
foram absorvidas pelo portao de `OP-253`, que `T-170` usou corretamente. `OP-073` e a mais
proxima — cobertura por **tipo de arquivo** (`.md` contra nao-`.md`) — e ainda assim e outro
eixo: aqui o tipo estava certo e a **raiz** estava errada. Nenhuma das tres teria pego este caso.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. As duas superfícies paradas que ela achou (`FUNCIONAMENTO.md:139-141` e `research/evidencias/oportunidade-em-tarefa-sem-desfecho.js:14-15`, com a máquina de oportunidades de cinco estados) são texto desatualizado e podem sair por zeladoria sem esperar a tarefa de método.

Seis perguntas: (1) vivo pela leitura; (2) morte observável com superfície plantada; (3) —; (4) sem duplicata; (5) conserto nomeado (variar raiz); (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
