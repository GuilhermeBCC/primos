---
id: OP-755
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: Z-076
criado_em: 2026-09-17
atualizado_em: 2026-09-23
---

# OP-755 — validar.js falha para sempre em evento imutavel de T-179 (000004) por conter o texto literal `[[wikilink]]` em prosa, sem excecao de escopo para eventos historicos

## Oportunidade

`validar.js` casa qualquer `[[...]]` no corpo de qualquer arquivo, inclusive dentro de
`research/tarefas/*/eventos/**`, e falha se o alvo não existir no disco como caminho de
arquivo. Eventos são prosa histórica imutável (protocolo de historico-de-arquivo.md §1: o
`hash` gravado no próprio evento cobre o `motivo`, e reescrever o texto para tirar o
`[[wikilink]]` literal invalidaria esse hash). `research/tarefas/T-179/eventos/000004-tarefa-transicao.md:18`
cita a sintaxe `[[wikilink]]` como exemplo em prosa, não como link real, e por isso
`npm run research:preflight` reporta `Wikilink nao resolvido '[[wikilink]]'` sobre este
evento, permanentemente — não é um erro transitório, é estrutural: qualquer evento futuro que
cite a sintaxe de wikilink como exemplo cai na mesma armadilha, sem canal de correção porque
o evento já escrito não se reescreve.

O mesmo efeito de cauda já se replicou duas vezes nesta própria rodada de zeladoria, em
arquivos `.log.md` (histórico append-only, também nunca reescrito): `Z-076`'s entrada 1 e
`OP-755`'s entrada 1 (este documento) carregam o texto literal `[[wikilink]]` sem crase na
coluna `motivo`, porque o título passado a `oportunidades.js criar` / `zeladoria.js criar` é
gravado verbatim na tabela de histórico no mesmo ato de criação — antes de haver chance de
escapar. Não é só `research/tarefas/*/eventos/**`: é qualquer histórico append-only
(`historico-de-arquivo.md` §1) que grave título ou motivo contendo a sintaxe de wikilink como
exemplo em prosa.

Falseável: se `validar.js` passar a isentar `research/tarefas/*/eventos/**` e as tabelas de
`*.log.md` (histórico append-only) da varredura de wikilink — ou se o dono registrar este
falso-positivo como exceção permanente e citável —, `npm run research:preflight` deixa de
reportar erro sobre `T-179/eventos/000004`, `Z-076.log.md` e `OP-755.log.md` sem que nenhum
outro caso real de wikilink não resolvido pare de ser pego.

## Por que vale

Sem conserto, todo `research:preflight` desta base carrega um falso-positivo permanente e
conhecido, o que treina quem lê a saída a ignorar `Wikilink nao resolvido`, exatamente o tipo
de alerta que a varredura existe para não deixar passar. Achado original: `Z-076`.

## Custo estimado

Baixo: ou um ajuste de escopo em `validar.js` (uma exclusão de caminho na varredura de
wikilink, isentando `research/tarefas/*/eventos/**` e `**/*.log.md`), ou registrar a exceção
permanente em norma. Exige decisão de norma porque muda o comportamento de uma ferramenta do
fluxo (`validar.js`) ou registra exceção formal — por isso não coube num ato de zeladoria.

## Critério de morte

`npm run research:preflight` continua reportando `Wikilink nao resolvido` sobre
`research/tarefas/T-179/eventos/000004-tarefa-transicao.md`, `Z-076.log.md` ou
`OP-755.log.md` depois do conserto proposto, ou o conserto silencia um wikilink não resolvido
real em outro arquivo que deveria ter sido pego.

## Busca de duplicata

Busquei em `research/oportunidades/` e em `research/zeladoria/` por `wikilink` e por
`validar.js` antes de forçar esta criação; `Z-076` e `Z-077` (aberto na mesma rodada, criado
como efeito colateral de uma primeira tentativa de `oportunidades.js criar` sobre este mesmo
título, que foi roteada de volta para a zeladoria por nomear `validar.js`) são os únicos itens
sobre este achado. Nenhuma OP preexistente cobria o tema.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`.** Encaminhada para `T-192`.

As seis perguntas de `planejador.md` §2, cada uma com o comando que rodei em 2026-09-23:

1. **Critérios vivos?** Sim. `npm run research:preflight` saiu com exit 1 e `[RESEARCH] FALHOU (5 erro(s))`, os cinco sobre o texto literal de exemplo em `T-179/eventos/000004`, neste `.log.md` (duas linhas), `Z-076.log.md` e `Z-077.log.md`. Nada na evidência escrita já satisfaz o sucesso. Sem modelo nulo.
2. **Critério de morte?** Sim, mas o da OP mistura sucesso e falha do conserto; reescrevi no escopo da tarefa (teste que falha antes e passa depois, sem regressão em `.md` comum, base de `validar.js` e `npm test`, âncoras da catraca, quórum de nível 3).
3. **Artefato produzível?** Sim: `research/ferramentas/validar.js` (`validateLinksAndBlocks`, `maskMarkdownCode`) e testes de wikilink em `research/testes/nucleo.test.js` (grep `Wikilink nao resolvido`, linhas 671-701).
4. **Duplicata?** Não. `grep -rl "OP-755|Z-076|Z-077" research/tarefas/*/tarefa.md` devolveu vazio; `Z-076` e `Z-077` estão `promovida` para esta OP (`grep ^estado:`); `OP-754` é outro defeito (truncagem do objetivo em `planejar.js`).
5. **Menor conserto nomeado?** Sim: exclusão de caminho na verificação de wikilink para `research/tarefas/*/eventos/**` e `*.log.md`. Custo medido por `grep -rno` sobre `research`: em `*.log.md` há 5 wikilinks, 1 real (em `OP-001-120-causas-raiz.log.md:13`, resolve hoje) e 4 literais; em eventos, 2, ambos literais. A tarefa declara que o link real deixa de ser conferido.
6. **Cabe num ciclo?** Sim: uma exclusão e um teste. `validar.js` está em `ARQUIVOS_N3` (`catraca-normativa.js`), então o quórum de nível 3 foi declarado na tarefa.

Classe 1 do §4 (defeito que bloqueia): o portão reprova toda integração enquanto isto estiver aberto.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
