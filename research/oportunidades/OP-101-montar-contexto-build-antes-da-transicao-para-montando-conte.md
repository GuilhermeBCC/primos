---
id: OP-101
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-042 (agente-1, montador-contexto)
papel_alvo: montador-contexto
criado_em: 2026-08-15
medido_em:
  - research/governanca/papeis/montador-contexto.md@36a94ab552cb
  - research/tarefas/T-042/bundle/instrucoes.md@3cb8ec580e6b
  - research/tarefas/T-042/bundle/prova-contexto.md@4dca09f527fa
  - research/tarefas/T-042/manifesto-montagem.md@8d3748324bc2
atualizado_em: 2026-08-26
---

# OP-101 — montar-contexto build antes da transicao para montando_contexto produz bundle que a porta BUNDLE_NOT_READY recusa, e a mensagem 'Hash da tarefa diverge' se le como corrupcao e nao como ordem errada

## Oportunidade

`montar-contexto.js build` congela `tarefa.md` no bundle e grava o digest em
`prova-contexto.md:tarefa_sha256`; toda transicao de estado reescreve `atualizado_em` dentro de
`tarefa.md` e muda esse digest. Quem monta antes de transicionar para `montando_contexto` produz
um bundle ja invalido, e nenhuma das duas ferramentas avisa — o custo so aparece na porta de
`contexto_pronto`, com a mensagem `BUNDLE_NOT_READY: Hash da tarefa diverge`.

## Por que vale

**O medido, em T-042 (2026-08-15).** A montagem correu nesta ordem: `build` -> transicao para
`montando_contexto` -> transicao para `contexto_pronto`. O digest congelado e o vivo divergiram
exatamente uma vez, pela transicao intermediaria:

| momento | `sha256(tarefa.md)` |
|---|---|
| no `build` | `9624332091335b00af2eccdb673f93a02321162cc1c9bf96b5c600057e8861ec` |
| apos `montando_contexto` | `40cfd53973f598d2abdc8ce641ab803efe7a2aef72a9fe640e47b9d61cec3f02` |

O unico campo alterado foi `atualizado_em` (`2026-08-15T16:38:07.459Z` -> `2026-08-16T01:13:18.617Z`).
Nenhuma fonte cientifica mudou; nenhum byte de `arquivos/` mudou. O bundle de 417.132 B teve de
ser apagado e refeito, e `manifesto-montagem.md` teve de ter `tarefa_sha256` reescrito a mao,
porque `mountContext` compara os dois antes de qualquer coisa (`HASH_MISMATCH: Tarefa/papel/hash
divergem do manifesto`).

**O defeito nao e a comparacao — e a ausencia de sinal.** `validateBundleReady`
(`tarefas.js:117`) confere `proof.tarefa_sha256` contra o arquivo vivo, e esta certa em conferir:
e ela que garante que o executor recebe a tarefa que de fato existe. O que falta e alguem dizer
**quando** montar. Nem `DESPERTAR.md`, nem `research/governanca/papeis/montador-contexto.md`, nem
o `--help` de `montar-contexto.js` mencionam que o `build` tem de vir **depois** da entrada em
`montando_contexto`. A ordem correta e descobrivel so lendo `NEXT` e `validateBundleReady` no
codigo — que e exatamente o que o §3 do papel proibe o montador de fazer (*"nao procure norma
fora dele"*).

**A mensagem empurra para o diagnostico errado.** `Hash da tarefa diverge para T-042` descreve o
sintoma, nao a causa, e o proprio codigo ja sabe disso: o comentario em `tarefas.js:156-158`
registra que essa mensagem *"se le como bundle corrompido e nao como 'a projecao ganhou um
campo'"*. E a mesma leitura errada, por outra causa. O montador que a receber tem tres hipoteses
plausiveis — fonte alterada sob os pes, bug de encoding (`OP-026`), bundle truncado — e a
verdadeira (*"voce montou cedo demais"*) nao esta entre as tres.

**O que se perde ao nao fazer.** O caminho de menor resistencia para quem bate nisso e refazer o
bundle sem entender por que, ou pior: editar `prova-contexto.md` a mao para o digest bater, o que
desliga a unica porta que garante que o bundle e da tarefa vigente. O erro e reincidente por
construcao — todo montador que acorda encontra a tarefa em `contexto_pendente` e nada na sua norma
diz que ha um degrau antes do `build`.

## Custo estimado

Baixo, e cai em tres pedacos independentes, do mais barato ao mais caro:

1. **norma, uma frase** — `montador-contexto.md` §3 ou §7 dizendo que o `build` vem depois da
   entrada em `montando_contexto`, porque a transicao reescreve `atualizado_em`;
2. **mensagem** — `validateBundleReady` distinguir os dois casos. Se `tarefa.md` difere do
   congelado **somente** em `atualizado_em`, dizer isso (*"o bundle e de uma versao anterior da
   projecao; remonte apos a transicao"*) em vez de `Hash da tarefa diverge`;
3. **estrutural** — o digest congelar a tarefa **sem** os campos que o proprio fluxo reescreve a
   cada transicao (`atualizado_em`, `estado_operacional`), ou `build` recusar rodar fora de
   `montando_contexto`.

O que encarece o (3): decidir o que o digest deve garantir. Hoje ele garante "a projecao inteira,
byte a byte"; excluir campos e afrouxar deliberadamente uma porta, e isso e decisao do dono, nao
do montador.

## Critério de morte

A tarefa derivada **falha** se, montando um bundle **ja dentro** de `montando_contexto` e
transicionando em seguida para `contexto_pronto`, `validateBundleReady` ainda recusar — nesse caso
a causa medida aqui esta errada e o defeito e outro.

Falha tambem se o levantamento dos bundles ja montados mostrar que **nenhum** outro montador bateu
nisto — isto e, se em todas as tarefas com bundle a ordem `montando_contexto` -> `build` ja tiver
sido seguida. Nesse caso `T-042` e ocorrencia unica, a norma nao muda nada, e o unico item que
sobrevive e o (2), a mensagem.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` por `BUNDLE_NOT_READY`, `Hash da tarefa diverge`,
`atualizado_em` e pelos titulos que citam `bundle`, `hash` ou `montagem`. Encontradas e conferidas
como eixo diferente:

- **`OP-026`** (45 hashes do legado certificam bytes que o git nunca armazenou) — hash divergente
  tambem, mas por CRLF/LF na **fonte**; aqui a fonte nao mudou e o arquivo e a propria `tarefa.md`;
- **`OP-071`** (`criado_em` carimba a data da migracao) — campo de data tambem, mas em documento
  **preparado**, e o defeito e de conteudo, nao de digest congelado;
- **`OP-043`**, **`OP-046`** (`instrucoes.md` truncado) — defeito de `montar-contexto.js` tambem,
  mas de conteudo entregue, nao de ordem de execucao;
- **`OP-016`**, **`OP-095`** (teto de 1 MB) — falha de `build`, mas por tamanho;
- **`OP-098`** (UTF-16LE recusado com `INVALID_TEXT`) — aborto de `build` tambem, e a mais proxima
  em forma (*"o montador descobre por tentativa e erro, no fim do trabalho"*), mas a causa la e
  **encoding da fonte** e aqui e **ordem da transicao**. Consertar `OP-098` nao alcanca este caso.

Nenhuma cobre "montar antes de transicionar invalida o bundle". Nova.

## Decisão

**Encerrada em 2026-08-26, absorvida pelo agrupamento `OP-157` + `OP-273` + `OP-420`.** A
saída estrutural prevista no item 3 foi aplicada: estado e relógio operacional não integram
mais o digest do contrato. Portanto uma transição intermediária não converte uma fotografia
íntegra em falso `BUNDLE_NOT_READY`.

A ordem normativa continua sendo
`contexto_pendente -> montando_contexto -> montar -> contexto_pronto`, agora documentada em
`research/governanca/protocolos/ciclo-tarefa.md`. A porta também deixou de emitir a mensagem
ambígua única: distingue hash da fotografia adulterada, digest declarado incompatível com a
fotografia e contrato vivo substantivamente diferente. A suíte completa após essa mudança
passou **90/90**.
