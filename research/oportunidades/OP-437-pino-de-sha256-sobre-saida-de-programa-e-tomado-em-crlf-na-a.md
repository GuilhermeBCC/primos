---
id: OP-437
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-092 via RC-T-092
papel_alvo: revisor-integrador
criado_em: 2026-08-26
atualizado_em: 2026-08-30
---

# OP-437 — pino de sha256 sobre saida de programa e tomado em CRLF na arvore de trabalho enquanto gitattributes declara LF, e os dois pinos de T-091 nao conferem a partir de um checkout

> Proposta pelo executor de `T-092` e encaminhada por `agente-1` ao confirmar
> `outbox/propostas.md`. **Reconferi a medição antes de propagá-la** e ela bate exatamente
> nos quatro digests (`RC-T-092`, seção `O que não caiu`).

## Oportunidade

Um sha256 pinado sobre saída de programa neste repositório é tomado sobre a árvore de
trabalho em `CRLF`, enquanto `.gitattributes` declara `LF` como o nível reproduzível; o pino
resultante não confere a partir de um checkout limpo, e a falha é indistinguível de
adulteração para quem só vê o número.

## Por que vale

**O que foi medido.** `git config core.autocrlf` devolve `true` e `.gitattributes` declara
`* text=auto eol=lf`, com o comentário dizendo explicitamente que «LF é o que o git de fato
guarda, então LF é o máximo de reprodutibilidade alcançável». Mas os binários C++ escrevem
`.txt` em `CRLF` no Windows, e o digest acaba sendo tomado sobre a árvore. Nos dois pinos
que `T-092` herdou, reconferidos por `agente-1` em `RC-T-092` com
`sha256sum <path>` e `git cat-file -p ":<path>" | sha256sum`:

| artefato | árvore de trabalho (o valor pinado) | blob do git (o que um checkout entrega) |
|---|---|---|
| `research/tarefas/T-091/outbox/tabelas/divergencias.csv` | `d28c145fee3aa158...` | `f2355522a4a4d34d...` |
| `research/tarefas/T-091/outbox/tabelas/saida_divergencia.txt` | `cfa51617149d2209...` | `4eb6f048317d71c5...` |

O primeiro é o valor pinado na tabela de Exclusões do `manifesto.md` de `T-092`; o segundo é
o pinado em `prova-contexto.md`. **Nenhum dos dois confere a partir de um checkout.**

**Por que não é a mesma coisa que `OP-026`, e a diferença importa.** `OP-026` registra a
mesma anatomia para os 45 hashes legados, mas aqueles certificam um estado transitório
**anterior** ao versionamento, e o próprio `.gitattributes` diz que não há política que os
reproduza. Estes são artefatos **novos**, produzidos depois de a política existir, e
portanto evitáveis. É passivo que continua crescendo, não passivo herdado.

**O ganho concreto.** A integridade por digest é o controle central desta arquitetura: é
o que faz `prova-contexto.md`, a tabela de Exclusões e o aceite de bundle significarem
alguma coisa. Um pino que não confere por normalização gasta o crédito desse controle
exatamente na situação em que ele deveria funcionar — alguém clonando e conferindo.

**O que se perde ao não fazer.** Cada tarefa que congela ou pina saída de programa em
Windows acrescenta um pino inconferível. `T-092` consertou o próprio caso publicando as
duas colunas (`LF` e `CRLF`) em `resultado.md` §11 e declarando qual vale para conferência —
o que é a resposta certa localmente —, mas é remendo por tarefa. O que falta é a montagem e
a revisão tomarem o digest de saída de programa sobre os bytes normalizados por padrão.

## Custo estimado

Baixo para a regra, médio para o passivo. A regra é uma linha nos pontos onde o digest é
tomado (`tr -d '\r'` antes do `sha256sum`, ou tomar o digest do blob). O que exige cuidado é
decidir o que fazer com os pinos **já gravados**: reescrevê-los altera documentos com
histórico append-only, e deixá-los exige que cada um declare a convenção usada — que é o que
`RES-T-092` §11 faz à mão.

## Critério de morte

Morre se, num checkout limpo do repositório em plataforma com `core.autocrlf` desligado,
todos os pinos de saída de programa gravados depois de `2026-08-18` conferirem sem
normalização — e nesse caso o resultado é que o defeito é local a `T-091`/`T-092` e não uma
propriedade da política de digest.

## Busca de duplicata

Busquei `crlf` em `research/oportunidades/` (`grep -ril`). Encontrei `OP-026`
(45 hashes do legado), `OP-098`, `OP-101`, `OP-113` e `OP-120`. **`OP-026` é a mais
próxima** e é explicitamente sobre o legado pré-versionamento; a distinção — artefato novo,
produzido depois de a política existir — está argumentada acima e é a razão de esta não ser
duplicata. As outras três tratam de montagem e wikilink, não de convenção de fim de linha em
pino de digest.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
