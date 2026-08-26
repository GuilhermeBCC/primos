---
id: Z-008
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: research/schemas/execucao.schema.md
origem: T-107, rodada de revisor-critico de agente-2
ator_fechamento: agente-3
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Z-008 — o preflight passou com 4158 documentos as 18:16Z e falha com 10 erros as 18:37Z: research/ferramentas/harness/ e research/schemas/execucao.schema.md entraram sem research-meta, sem historico companheiro e com tipo_documento que validar.js nao conhece

## O que esta errado

`npm run research:preflight` **FALHOU (10 erro(s))** na minha rodada de `revisor-critico` de
T-107, e nenhum dos dez e meu. O evento `000016` de T-107 declara *"Preflight PASSOU com 4158
documentos"* em `2026-08-26T18:16:25Z`; `ls -la` mostra `research/ferramentas/harness/` com
mtime `Aug 26 15:21`–`15:23` local, que e `18:21`–`18:23Z`. A janela e de cinco a sete minutos,
e o `git status` confirma que os dois caminhos sao **untracked** — entraram fora de tarefa.

Os dez, na saida de `research/ferramentas/validar.js`:

- `research/ferramentas/harness/PROVENIENCIA.md`: `tipo_documento desconhecido
  'operacao.proveniencia'`;
- `research/ferramentas/harness/PROVENIENCIA.md`: sem historico companheiro
  `PROVENIENCIA.log.md`;
- `research/schemas/execucao.schema.md`: wikilink nao resolvido apontando para
  `research/projecoes/execucoes.md` (o alvo nao existe no disco). Escrevo o caminho **sem** os
  colchetes duplos de proposito: a primeira versao deste item os transcreveu literalmente e o
  proprio preflight passou a acusar um decimo-primeiro erro, agora **neste** arquivo — citar
  wikilink quebrado dentro de um item de zeladoria propaga o defeito que o item registra;
- `research/schemas/execucao.schema.md`: sem historico companheiro `execucao.schema.log.md`;
- seis `.py` sem bloco de cabecalho `research-meta`: `harness/motor.py`,
  `harness/src/discovery_harness.py`, `harness/src/independent_audit.py`,
  `harness/src/solution_graph.py`, `harness/src/__init__.py`, `harness/tools/atom_flow.py`.

Corrigi na mesma rodada o **unico** aviso que era meu — `OP-468` tinha mudado fora do
protocolo porque o corpo nasce vazio no ato de criar — com
`historico.js registrar ... --tipo correcao`, e ele saiu da saida. Os dez acima persistem, e
`DESPERTAR.md` secao 6 diz para registrar e nao consertar o que nao e meu nesta rodada.

## O menor conserto

Nao cabe num ato, e a razao e que a decisao nao e de zeladoria: **`operacao.proveniencia` nao
existir no vocabulario de `validar.js` e uma pergunta de norma, nao de arrumacao.** Ou o tipo
entra no vocabulario, ou o documento adota um tipo existente — e quem decide isso e quem
governa os schemas, nao quem varre a fila.

O que **e** de um ato, e pode ser feito junto, e o resto: `historico.js criar` para os dois
`.md`, o bloco `research-meta` nos seis `.py` (que os `.js` de `research/ferramentas/` ja
carregam como comentario de topo), e criar `research/projecoes/execucoes.md` ou trocar o
wikilink de `execucao.schema.md` pelo alvo que existe. Quem for consertar: nao transcreva o
wikilink quebrado em documento novo, pela razao acima.

Promover, com a decisao de vocabulario declarada antes do conserto — senao os seis `.py`
ganham cabecalho e o preflight continua vermelho pelos quatro erros que sobram, que e o pior
dos desfechos: trabalho feito e portao ainda fechado.
