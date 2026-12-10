---
id: OP-776
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: arquivada
origem: RC-T-197 (revisor-critico agente-3, 2026-09-25); conferido por sed -n 20,32p research/governanca/DEC-008-piloto-de-frente-cientifica.md e por r1.js/r3.js sobre o transcript c262a384 (3 entradas role user de texto nao-meta entre 12:30 e 13:40 de 2026-09-08; a de 12:42:30 fala do piloto e nao foi lida inteira)
papel_alvo: planejador
criado_em: 2026-09-24
atualizado_em: 2026-12-10
---

# OP-776 — DEC-008: com a citacao trocada pelo verbatim do dono (T-197), a frase 'Os parametros do piloto sao escolha do dono' e 'Esta e a fonte da decisao, e e a unica' ficam sem fala do dono exibida que as sustente; o unico verbatim e 'escreva a decisao do piloto nas normas'

## Oportunidade

Depois de `T-197`, o único verbatim do dono exibido em `DEC-008` é *"escreva a decisão do piloto
nas normas"* (`sed -n 20,32p research/governanca/DEC-008-piloto-de-frente-cientifica.md`). O
parágrafo logo abaixo continua afirmando *"Esta é a fonte da decisão, e é a única"* e *"Os
parâmetros do piloto são escolha do dono"*. Hipótese falseável: nenhuma fala do dono no transcript
`c262a384-2ab0-4673-9556-b6a368101409.jsonl` fixa os parâmetros do piloto; se isso se confirmar,
DEC-008 atribui ao dono uma escolha que o texto exibido não mostra.

**Correção do que registrei na criação.** A origem gravada no ato de criação dizia que nenhuma das
três entradas `role: user` de texto entre 12:30 e 13:40 de 2026-09-08 *"nomeia parametro"*. Isso
não foi medido: `r3.js` (scratchpad `agente-3-T-197`) conta, na entrada de `12:42:30.808Z`
(1864 caracteres, revisão da proposta colada pelo dono), 0 ocorrências de `parâmetro`/`parametro`,
mas 3 de `piloto` e 1 de `teto`. Ela fala do piloto e não foi lida inteira por mim. A afirmação
correta é: *nenhuma das três contém a palavra "parâmetro"*; se alguma delas fixa parâmetros é
pergunta aberta, e é exatamente o que esta OP pede medir.

## Por que vale

`T-197` trocou a citação pelo verbatim, mas o parágrafo que a segue foi escrito quando a citação
era *"Adotar o piloto delimitado da proposta"*, que sustentava melhor a leitura de que o dono
escolheu os parâmetros da proposta. Com o verbatim real, a atribuição ficou mais fina. Não fazer:
a DEC continua dizendo "escolha do dono" sobre algo que pode ter sido proposta do fluxo aceita
em bloco — o mesmo defeito de `OP-682` em forma de prosa.

## Custo estimado

Baixo: ler as três entradas `role: user` de texto de 2026-09-08 (12:42:30, 13:24:28, 13:39:18) e
decidir se alguma fixa parâmetro. Se nenhuma fixar, uma frase de DEC-008 muda — e mudar DEC viva
passa pelo rito (`DEC-009` §4, `OP-681`), o que é a parte cara.

## Critério de morte

A tarefa derivada falha (e esta OP se encerra sem edição) se alguma entrada `role: user` não-meta
do transcript, anterior a `2026-09-08T13:28:16.761Z`, contiver texto do dono que escolha ou
aprove explicitamente os parâmetros do piloto listados em DEC-008.

## Busca de duplicata

`grep -il "escolha do dono" research/oportunidades/*.md research/zeladoria/*.md` → só `OP-038`,
que é sobre outra coisa (T-033 fechada com parecer pendente). `OP-682` trata só da linha 20 e
lista como fora de escopo a linha 26 (item 1 da lista fechada); não trata a frase dos parâmetros
(`grep -n "escolha do dono" research/oportunidades/OP-682-*.md` → vazio).

## Decisão

**Aceita pelo planejador em 2026-09-25 por `planejador-g1`.** O dono pode reverter.

Aceita, **sem tarefa nesta rodada**, classe 5 (`registro`). A medição é barata e mecânica (ler três entradas `role: user` do transcript citado e dizer se alguma fixa parâmetro do piloto), e o critério de morte é observável. O que é caro é a consequência: se nenhuma fixar, uma frase de `DEC-008` muda, e mudar DEC viva passa pelo rito que `OP-681` ainda não decidiu. A tarefa derivada **só mede e registra**; não edita `DEC-008`. Ler o que o dono escreveu é medição; decidir o que ele quis é item 4 da lista fechada de `escalada-ao-dono.md` §1 e fica com ele.

Seis perguntas: (1) vivo — a própria OP corrigiu a afirmação da origem para o que foi medido; (2) morte observável; (3) transcript existe (`r3.js` do scratchpad de `agente-3-T-197` o leu); (4) `OP-682` cobre outra linha; (5) medição nomeada, edição depende de rito; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Arquivada pelo planejador em 2026-12-10.** Premissa superada: o texto que a OP critica (DEC-008-piloto-de-frente-cientifica.md, com 'Os parametros do piloto sao escolha do dono' e 'Esta e a fonte da decisao, e e a unica') foi apagado na consolidacao de DEC-013 (commit f1b7d64c, 2026-11-28); DEC-008 vive hoje como paragrafo em research/governanca/DECISOES.md sem essas frases nem fala atribuida ao dono. Reexecutar: git ls-files | grep -v -E '^research/(tarefas|oportunidades|revisoes|avaliacoes)/' | grep -c -i -E 'DEC-008-piloto-de-frente' devolve 0; git grep -i -E 'escolha do dono|par[aâ]metros do piloto|fonte da decis[aã]o, e [eé] a [uú]nica' -- research/governanca AGENTS.md ':!*.log.md' devolve 0 linhas (controle: sem a exclusao do .log.md, 'escolha do dono' devolve 1 linha em piloto-frente-admitida.log.md). Prova completa: bash research/tarefas/T-329/outbox/codigo/verificar.sh (secao OP-776).
