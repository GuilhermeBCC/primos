---
id: OP-361
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-071
papel_alvo: montador-contexto
criado_em: 2026-08-24
medido_em:
  - lib/legado.js@8958f343c784
  - research/tarefas/T-071/bundle/prova-contexto.md@a6fa7b66ebd2
  - research/testes/operacao.test.js@049956260ed3
atualizado_em: 2026-08-28
---

# OP-361 — conserto fora do fluxo consumiu o residuo de T-071 e nada reconciliou o texto da tarefa: o commit 2b5b4c8 de 2026-08-21 trocou as 3 asercoes obsidian/ por lib/legado.js e a tarefa seguiu 3 dias na fila mandando trocar literais que grep nao acha mais

## Oportunidade

Tarefa viva pode ter o residuo consumido por commit fora do fluxo, e nada compara o
texto da tarefa contra o repositorio antes de a montagem servir o bundle: em `T-071` a
divergencia sobreviveu 3 dias e so apareceu porque o montador conferiu por `grep`.

## Por que vale

O que foi medido nesta montagem, por leitura e por `git`:

- `T-071` foi reescopada em 2026-08-19T23:21:11Z (evento `000002`) para os 3 testes de
  `research/testes/operacao.test.js` que apontavam para `obsidian/`;
- o commit `2b5b4c8` (autocommit de 2026-08-21T00:29:28-03:00) trocou as asercoes por
  `raizLegada(PROJECT_ROOT)` e `caminhoLegado(PROJECT_ROOT, ...)`, de `lib/legado.js` — que
  e exatamente a segunda das duas rotas que o texto da tarefa oferece ao executor
  ("derivar o caminho de uma constante unica");
- `git log -S'caminhoLegado' -- research/testes/operacao.test.js` devolve `2b5b4c8` e mais
  nada; `git show 2b5b4c8 -- research/testes/operacao.test.js` mostra as tres linhas
  removidas (`SRC-BRAIN-REGISTRY | obsidian/brain/REGISTRY.md`,
  `SRC-BRAIN-ROADMAP | obsidian/brain/ROADMAP.md`, e o `path.join(PROJECT_ROOT,
  "obsidian/labs/sato_tate_vertical_cliques/...")`);
- a terceira causa saiu pelo mesmo caminho sem tocar no teste: `projetar.js:230-233` le o
  `REGISTRY` por `caminhoLegado`, entao o `ENOENT` de `buildGraph` tambem nao reproduz;
- `grep -n obsidian research/testes/operacao.test.js` devolve 6 linhas, e nenhuma e uma das
  tres: cinco sao o VALOR DE ENUM `origem_atual`/`origin` (`:133`, `:151`, `:153`, `:184`,
  `:1723`), que `lib/legado.js` declara explicitamente que nao normaliza, e `:742` e um
  `destinoCanonico` de fixture, dentro de outro teste.

Sem a conferencia, o bundle entrega ao executor tres instrucoes que `grep` refuta e um
CRITERIO DE ACEITACAO ("nomeia a rota escolhida e o motivo") que nao tem como ser
satisfeito, porque nao ha rota a escolher. E a mesma forma de `OP-082` (montagem obriga o
executor a repetir afirmacao falsa) e de `OP-250` (metade do criterio insatisfazivel por
construcao), agora chegando pela porta do tempo e nao pela do texto.

O que se perde ao nao fazer: a fila continua servindo tarefa cujo objeto sumiu, e o custo
so aparece na rodada do executor. `OP-233` ja mediu a mesma raiz pelo outro lado — 20 das
21 tarefas vivas citando um prefixo que nao existe — mas ali o defeito era o texto errado
desde o inicio; aqui o texto nasceu certo e o repositorio andou por baixo dele.

## Custo estimado

Baixo para o sinal, medio para o conserto.

O sinal e barato: a montagem ja abre a tarefa e ja abre as fontes. Uma comparacao entre os
literais que a secao `Instrucoes` manda trocar e o que existe em disco custa um `grep` por
literal — nesta montagem custou tres.

O conserto e medio porque nao ha campo onde ancora-lo: `tarefa.md` nao declara quais
literais sao seu objeto, entao a extracao teria de ser heuristica sobre a prosa, ou a
criacao da tarefa passaria a exigir o par (literal, arquivo) como dado, o que muda
`planejar.js` e `propor.js`. A versao barata e nao-automatica: obrigar a montagem a
registrar em `prova-contexto.md` o resultado de conferir cada literal citado, que e o que
esta montagem fez a mao.

## Critério de morte

Morre se, aplicada a conferencia as tarefas vivas de hoje, `T-071` for a UNICA em que o
texto diverge do repositorio — porque entao nao ha classe, ha um caso, e o custo do campo
novo nao se paga. A medicao: para cada tarefa em estado vivo, extrair os caminhos literais
citados na secao `Instrucoes` de `tarefa.md` e testar existencia em disco; a hipotese exige
pelo menos 2 tarefas com divergencia que nao seja o prefixo `obsidian/` ja coberto por
`OP-233`.

## Busca de duplicata

Buscado por termo exato na fila e nas 40 oportunidades roteadas a esta ordem:

- `OP-233` — mesma raiz (`rename obsidian/ -> legacy/`), objeto diferente: mede o texto de
  tarefa que ja nascia com prefixo morto, nao o texto que envelheceu. Nao cobre;
- `OP-082` e `OP-250` — mesma consequencia (montagem obriga afirmacao falsa / criterio
  insatisfazivel), causa diferente: la a montagem leu mal a origem, aqui a origem mudou
  depois. Nao cobrem;
- `OP-113` — fonte legada viva muda entre `plan` e `build` e derruba a montagem com
  `HASH_MISMATCH`. E a mesma familia — repositorio andando debaixo da tarefa — mas o
  intervalo e de minutos e a porta existe e dispara; aqui o intervalo e de 3 dias e nao ha
  porta nenhuma. Nao cobre;
- `OP-336` — congelamento de outbox de tarefa nao concluida sem conferir estado. Adjacente,
  nao e o mesmo objeto.

Nenhuma duplicata.

## Decisão

**Recusada pelo critério de morte em 2026-08-29.** Uma varredura das seções `Instrucoes` das
22 tarefas não terminais extraiu caminhos literais sob `research/`, `lib/`, `fontes-legadas/`,
`legacy/` e `obsidian/` e testou cada um contra o disco. Resultado: zero caminhos inexistentes,
zero divergências fora de `obsidian/` e zero tarefas divergentes. Portanto `T-071`, hoje
terminal em `falhou`, foi o caso isolado previsto pelo critério; não há classe medida que
justifique acrescentar um campo novo a `planejar.js` e `propor.js`.
