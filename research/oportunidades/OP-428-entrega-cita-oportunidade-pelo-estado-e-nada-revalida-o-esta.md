---
id: OP-428
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-040 (agente-2, revisor-critico), achado 1 do parecer do reescopo
papel_alvo: revisor-critico
criado_em: 2026-08-26
atualizado_em: 2026-09-01
---

# OP-428 — entrega cita oportunidade pelo estado e nada revalida o estado na hora de escrever: T-040 secao 5 declara OP-070/OP-071/OP-075 abertas na fila em 2026-08-25 e as tres estao encerradas e consertadas desde 2026-08-15, e o bundle do reescopo nao congelou nenhuma das tres

## Oportunidade

Uma entrega afirma o **estado** de uma oportunidade que cita, e nada entre a escrita e a
revisao confere esse estado contra a fila viva.

## Por que vale

Medido em `T-040` em 2026-08-26, sobre a secao 5 de `outbox/resultado.md` reescrita pela
edicao 3 do reescopo em 2026-08-25T21:48Z. O titulo passou a declarar *"quatro, tres abertas
na fila e uma recusada"*, e a linha seguinte *"todas com `papel_alvo: montador-contexto`"*.
Conferido arquivo a arquivo em `research/oportunidades/`:

| citada | estado real | `papel_alvo` real | fechada em |
|---|---|---|---|
| `OP-070` | `encerrada` (consertada) | `montador-contexto` | 2026-08-15 |
| `OP-071` | `encerrada` (consertada) | `montador-contexto` | 2026-08-15 |
| `OP-075` | `encerrada` (consertada) | **`diretor`** | 2026-08-15 |
| `OP-094` | `recusada` | `montador-contexto` | 2026-08-24 |

**Zero** das quatro esta aberta; a secao declara tres. E o `papel_alvo` de `OP-075` nao e o
que a linha generaliza. As tres primeiras fecharam em 2026-08-15 — mesmo dia da execucao
original, dez dias antes da edicao que reafirmou o estado.

A causa e conferivel e nao e desatencao do executor: `bundle/prova-contexto.md` do reescopo
congelou 36 fontes, e entre elas estao `OP-094` e `OP-102` e **nenhuma** de
`OP-070`/`OP-071`/`OP-075`. A tabela `## Exclusoes` do mesmo arquivo esta **vazia**, entao
nada declarou que aquelas tres ficaram de fora. O papel `agente-cientifico` proibe buscar
fonte fora do bundle, logo o executor so podia revalidar o que estava congelado — e foi
exatamente o que fez: mediu a recusa de `OP-094`, cuja copia estava dentro, e a reportou.
As outras tres nao tinham como ser vistas.

O que se perde ao nao fazer: a `outbox/` de `T-040` vai para a superficie canonica com
`auditoria-fidelidade-stv-s4.md`, cujo `destino_canonico` e
`research/migracao/auditorias/stv-s4-preparada-2026-08-15.md`, e a secao 5 dessa auditoria
diz *"todas ja registradas e abertas"*. Quem ler a auditoria publicada procura na fila
quatro itens; encontra zero.

## Custo estimado

Baixo, e ha duas rotas. Ou a montagem congela toda oportunidade que a `tarefa.md` e o alvo
da edicao citarem por `OP-NNN` (hoje congela as que o reescopo nomeia, e nao as que o texto
alvo nomeia), ou o despertar carrega o estado vivo de cada `OP-NNN` citada, como ja carrega
`id`, `titulo` e `porque` em `oportunidades`.

Registro tambem o degrau mais barato de todos, que nao depende de nenhuma das duas: a tabela
`## Exclusoes` de `prova-contexto.md` sair vazia quando 36 de 3864 documentos entraram e ser
aceita assim. Enquanto ela nao listar nada, a pergunta 10 do `revisor-critico` — *a selecao
de fontes exclui algo que mudaria a conclusao?* — nao tem contra o que ser feita.

## Critério de morte

Montar um bundle para uma tarefa cujo texto alvo cite uma `OP-NNN` que **nao** esteja na
`tarefa.md`, e conferir se a oportunidade citada chega congelada ao bundle ou se o seu
estado vivo chega na ordem do despertar. Morre se chegar por qualquer das duas vias — a
lacuna nao existe. Morre tambem se a `## Exclusoes` do bundle passar a listar as
oportunidades nao congeladas, porque ai a exclusao esta declarada e a pergunta 10 e
exercivel.

## Busca de duplicata

Buscado em `research/oportunidades/` por `estado`, `revalida`, `prova-contexto`, `Exclusoes`
e `papel_alvo`. `OP-094` e o objeto citado, nao a medicao. A proposta 1 de
`research/tarefas/T-040/outbox/propostas.md` (executor `agente-1`, 2026-08-25) mede o mesmo
defeito com **uma** oportunidade — `OP-094` — e foi recusada por `propor.js confirmar` por
falta de `- classe:` (ver `OP-429`); esta oportunidade a absorve com quatro casos medidos e
a causa localizada no bundle. `OP-100` mede parecer bloqueante nao reavaliado quando a causa
cai fora da tarefa: mesmo eixo de estado que envelhece, outro objeto (parecer, nao
oportunidade) e outro consumidor.

## Decisão

Bloqueado. Conferi que o defeito genérico ainda existe hoje: `research/ferramentas/montar-contexto.js`
só preenche `## Exclusoes` quando uma fonte **declarada** (em `spec.files`/`options.entities`)
falha a resolução (`resolveSources`, linhas ~280-338) — nada nesse arquivo varre o texto alvo
de uma edição/reescopo por citações `OP-\d+` em prosa para revalidar o estado vivo delas ou
para registrá-las em `Exclusoes` quando não congeladas. `cruzarRegistro` (mesmo arquivo,
linhas ~567-612) faz cruzamento na direção oposta — acha oportunidades que já citam uma
entidade dada — e não cobre este caso. O caso concreto medido (T-040, OP-070/071/075) já está
fechado e não há mais nada a corrigir nele.

A própria oportunidade oferece duas rotas de conserto (congelar toda `OP-NNN` que o texto
alvo cite, ou o despertar carregar estado vivo de cada uma) e não escolhe entre elas — e
escolher é decisão de arquitetura do fluxo de montagem, que roda em toda tarefa e cujo desenho
é reservado a `arquiteto` (`AGENTS.md` §1: "desenha o fluxo; não faz pesquisa"). A oportunidade
tem `papel_alvo: revisor-critico`, não `agente-cientifico`/executor, o que é outro sinal de que
o conserto correto passa pelo checklist desse papel (pergunta 10 de
`research/governanca/papeis/revisor-critico.md`) e/ou por uma mudança no núcleo de montagem
usado por toda tarefa existente — mudança que precisa de validação contra o corpus de bundles
já congelados, não algo para decidir e aplicar como item avulso de um lote de conserto. Não é
minha decisão escolher a rota nem redesenhar `montar-contexto.js` para todo o pipeline dentro
deste lote.
