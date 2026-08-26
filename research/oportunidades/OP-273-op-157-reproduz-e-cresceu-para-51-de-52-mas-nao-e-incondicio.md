---
id: OP-273
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-061 (agente-3, montador-contexto), montagem do bundle de T-061
papel_alvo: diretor
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-061/bundle/prova-contexto.md@45c6215d8088
  - research/tarefas/T-061/manifesto-montagem.md@c5f4b1c83ec2
atualizado_em: 2026-08-26
---

# OP-273 — OP-157 reproduz e cresceu para 51 de 52, mas nao e incondicional: T-080 tem pin conferindo em contexto_pronto, e o contraexemplo mostra que a saida 2 da propria OP-157 ja funciona quando o bundle e montado depois da transicao

## Oportunidade

`OP-157` esta certa e reproduz — as 8 divergencias que ela mediu continuam divergindo, e hoje
sao 51 de 52 —, mas a frase *"nao e descuido de um montador: e o comportamento normal do fluxo"*
e forte demais: `T-080` tem o pin conferindo **estando em `contexto_pronto`**, e o unico
diferencial mensuravel e que o bundle dele foi escrito **depois** da transicao.

## Por que vale

Medido em 2026-08-20, comparando `bundle/prova-contexto.md:tarefa_sha256` com o `sha256` do
`tarefa.md` irmao, em todas as 52 tarefas do repositorio que tem bundle:

- **51 divergem, 1 confere.** As 8 que `OP-157` nomeia (`T-037`, `T-038`, `T-040`, `T-041`,
  `T-044`, `T-045`, `T-054`, `T-056`) divergem todas — o criterio de morte da propria
  `OP-157` ("a contagem de 8 divergencias nao se reproduzir") **nao** dispara, e ela segue de pe;
- a unica que confere e `T-080`, estado `contexto_pronto`.

O que separa `T-080` das outras 51, medido com `ls --time-style=full-iso` e com os eventos de
`research/tarefas/T-080/eventos/`:

| o que | quando |
|---|---|
| evento `000004-tarefa-transicao` (o que leva a `contexto_pronto`) | 2026-08-20T13:06:46.274Z |
| `tarefa.md` (mtime, igual ao `atualizado_em` gravado) | 10:06:46.275 local |
| `manifesto-montagem.md` (mtime) | 10:09:24.694 local |
| `bundle/prova-contexto.md` (mtime) | 10:09:24.972 local |

O manifesto e o bundle sao **2 min 38 s posteriores** a transicao. Ou seja: o plano foi refeito e
o bundle remontado ja com o `tarefa.md` na versao final, e o pin passou a apontar para um arquivo
que ainda existe.

**O ganho concreto.** `OP-157` lista tres saidas e diz que a 2 ("reconferir e regravar o pin na
propria transicao") custa "uma escrita a mais no bundle". `T-080` e a evidencia de que essa saida
**ja produz o efeito desejado hoje, sem tocar em ferramenta nenhuma** — basta a ordem
plan+build depois da transicao. Isso muda a conversa de "qual das tres reescritas fazer" para
"a saida 2 ja esta demonstrada; falta automatiza-la ou documenta-la".

**O que se perde ao nao registrar.** Duas coisas. Primeiro, a modelagem de `OP-157` prediz
divergencia incondicional, e quem for consertar a partir dela vai desenhar contra um universo de
52/52 que nao existe — o caso que confere e justamente o que mostra o conserto funcionando.
Segundo, `OP-186` mediu exatamente este defeito de fila: achado que segue aberto sem que ninguem
reavalie a medicao que o sustenta. Aqui a medicao foi reavaliada e **cresceu** (8 -> 51), o que
reforca `OP-157` em vez de enfraquece-la; registrar isso e o que impede a proxima rodada de
descobrir o mesmo do zero.

## Custo estimado

Baixo, e menor que o de `OP-157`, porque nao propoe reescrita nova: e uma medicao que restringe
o espaco de solucoes daquela. Se a saida escolhida for a 2, o custo vira **documentar a ordem**
(plan e build depois da transicao para `contexto_pronto`) no papel `montador-contexto`, e a
divergencia para de nascer em bundle novo sem migrar passivo nenhum.

O que a torna cara e o mesmo passivo que `OP-157` ja nomeia: as 51 divergentes continuam
divergentes em qualquer saida, e alguem tem de decidir se o pin so vale para bundles novos.

## Critério de morte

A tarefa derivada **falha** se:

- `T-080` nao reproduzir o pin conferindo no estado atual do repositorio — se ja divergir, o
  contraexemplo era transitorio e esta oportunidade nao tem objeto; **ou**
- montar um bundle novo na ordem de `T-080` (transicao para `contexto_pronto` primeiro, plan e
  build depois) produzir pin **divergente** — a ordem nao e a causa, e a atribuicao aqui esta
  errada; **ou**
- essa mesma ordem for recusada por `validateBundleReady` de tal modo que a transicao nao possa
  acontecer antes do bundle existir — nesse caso a ordem de `T-080` e inalcancavel por
  ferramenta e o que se mediu foi um estado montado a mao, nao um caminho.

## Busca de duplicata

Buscado com `grep -rl "tarefa_sha256|Hash da tarefa diverge|validateBundleReady"` sobre
`research/oportunidades/`, que devolve `OP-101`, `OP-157`, `OP-222`, `OP-231`, `OP-232`,
`OP-239`, `OP-244` e `OP-265`.

- **`OP-157`** — a mais proxima, e esta oportunidade **nao a substitui nem a contradiz**: a
  confirma (as 8 reproduzem) e corrige um qualificador ("comportamento normal do fluxo" ->
  normal em 51 de 52, com uma excecao explicavel). Nao foi aberta como edicao de `OP-157` porque
  `OP-157` e de outro ator e ja tem `papel_alvo: diretor`; esta aponta para o mesmo papel, para
  chegar junto a quem decidir;
- **`OP-101`** — ordem errada de `build` **antes** de `montando_contexto`, com a porta recusando.
  Aqui a porta aceita. Distincao ja feita por `OP-157` e valida igual;
- **`OP-186`** — mesma **classe** de defeito de fila (achado aberto sem reavaliacao da medicao),
  objeto diferente: la o achado reavaliado foi `OP-170` e a reavaliacao o **derrubou**; aqui a
  reavaliacao **sustenta** `OP-157` e so restringe o alcance;
- **`OP-231`** e **`OP-232`** — sobre `transition` nao ter modo de conferencia e sobre lease no
  `--reservar`. Tocam a mesma ferramenta, nao o pin.

## Decisão

**Encerrada em 2026-08-26, absorvida pela correção de `OP-157`.** O contraexemplo de `T-080`
mostrou corretamente que o conteúdo estável da tarefa, e não o relógio operacional, é o
objeto a proteger. A implementação tornou essa distinção explícita, sem depender da ordem
acidental de remontagem: fotografia bruta e contrato agora têm pins separados.

A varredura regenerável após o conserto mediu **79/79** fotografias antigas íntegras e
**79/79** contratos iguais aos vivos. Assim o passivo permanece auditável e o caso especial
de `T-080` deixa de ser necessário como exceção operacional.
