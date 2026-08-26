---
id: OP-336
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-068 (agente-2, montador-contexto)
papel_alvo: montador-contexto
criado_em: 2026-08-21
medido_em:
  - research/tarefas/T-067/outbox/resultado.md@e69655b96988
atualizado_em: 2026-08-26
---

# OP-336 — montar-contexto.js congela .md de outbox de tarefa NAO concluida sem conferir estado_operacional: T-068 congelou RES-T-067 de uma tarefa em contexto_pendente cujo evento de reescopo declara a outbox como alvo das edicoes, e quatro passagens dela estao reprovadas por parecer bloqueante aberto

## Oportunidade

`montar-contexto.js` decide se um `.md` do lado `research/` e congelavel comparando o campo `id`
do frontmatter com a entidade pedida (`researchFrameworkSource`, linhas 114-121) e **nao consulta
o `estado_operacional` da tarefa que produziu o arquivo**; por isso o bundle congela, sem aviso,
artefato de `outbox/` que ainda vai ser reescrito.

Falseavel: se algum ponto do resolvedor ou do `build` recusar — ou ao menos declarar — fonte de
`outbox/` de tarefa nao concluida, este achado morre.

## Por que vale

**Medido nesta montagem (`T-068`, 2026-08-21).** O bundle de `T-068` congelou
`research/tarefas/T-067/outbox/resultado.md` (`RES-T-067`, digest
`eeb9117625c6c100cbe4d5cbef32dadd11ac06e4b95d14dfcb5821625572166b`). O estado de `T-067` no
momento da montagem:

| medicao | valor |
|---|---|
| `estado_operacional` de `research/tarefas/T-067/tarefa.md` | **`contexto_pendente`** |
| parecer contra a entrega | `RC-T-067`, severidade **`bloqueante`**, estado **`aberta`** |
| passagens que o parecer manda reescrever | `RES-T-067` secoes **1, 9, 13 e 15.1** |
| o que o evento de reescopo (`bloqueada -> contexto_pendente`, ator `arquiteto`) declara | *"AVISO ao proximo montador e ao proximo executor: a outbox atual ja existe e NAO deve ser apagada na remontagem - ela e o alvo das edicoes"* |
| o resolvedor recusou ou avisou? | **nao**; resolveu por `id: RES-T-067` e congelou |

O aviso do arquiteto e endereçado literalmente *"ao proximo montador"* e vive no log de eventos
de `T-067`. O montador de `T-068` so o leu porque foi ler a cadeia de eventos da tarefa vizinha
por conta propria — **nada no fluxo o entrega**, e o papel do montador manda montar a partir da
pasta da tarefa, nao das pastas das vizinhas.

**O que se perde ao nao consertar.** O digest garante *integridade* (o executor sabe qual byte
recebeu) e nao garante *vigencia* (se aquele byte ainda e a leitura valida). A assimetria e
silenciosa nos dois sentidos:

- o executor de `T-068` recebe as quatro passagens **pre-correcao** como se fossem a entrega
  vigente, e a secao que motiva a tarefa dele e exatamente uma delas;
- quando `T-067` for reexecutada e reescrever a outbox, o bundle de `T-068` continuara valido
  por digest e **divergente por conteudo**, sem que nenhuma porta acuse.

**E o par exato de `OP-174`, na direcao oposta, no mesmo ponto do codigo.** `OP-174` mede que
`.py` e `.csv` de `outbox/` **nao** congelam nem quando a tarefa esta `concluida` e o artefato e
imutavel por construcao. Aqui o `.md` congela **mesmo** quando a tarefa nao esta concluida e o
artefato e declaradamente mutavel. As duas saem de `researchFrameworkSource` resolver por
`frontmatter.id` e por nada mais: o criterio nao mede o que deveria medir nos dois sentidos.

**`OP-174` ja previa este caso, como hipotese, e nunca o mediu.** O criterio de morte dela, item
2, diz que a tarefa derivada falha se *"o conserto abrir caminho para congelar arquivo de
`outbox/` de tarefa **nao concluida**, isto e, mutavel: o digest do manifesto deixaria de ser
garantia"*. Esta medicao mostra que **o caminho ja esta aberto hoje**, antes de qualquer
conserto, pela porta do `.md` — logo o conserto de `OP-174` nao pode se limitar a nao piorar
isto: ele tem de fechar.

**Mitigacao aplicada em `T-068`, e ela nao substitui o conserto.** O manifesto de montagem
declarou o limite (12.2), congelou `RC-T-067` integral ao lado e nomeou as quatro passagens, de
modo que o executor recebe a leitura corrigida junto com o texto sob correcao. Isso depende de o
montador **ter ido olhar** o estado da tarefa vizinha. O proximo pode nao ir.

## Custo estimado

**Baixo para medir** — a medicao esta acima e sai de um `grep` em `tarefa.md` e da leitura do
ultimo evento. **Baixo para a saida minima, media para a completa:**

- **minima (declarar)**: `planContext`/`mountContext` resolvem o `T-NNN` a partir do caminho
  `research/tarefas/T-NNN/outbox/...`, leem `estado_operacional` e emitem a linha na tabela
  `Arquivos` ou numa coluna nova (`origem_estado`). Nao bloqueia nada, mata a parte silenciosa
  do defeito. Ordem de grandeza: uma tarefa pequena;
- **completa (decidir)**: definir quais estados de origem autorizam congelamento. `concluida` e
  `cancelada` sao imutaveis por construcao; `em_revisao` e `em_conformidade` estao em julgamento
  e nao deveriam mudar; `contexto_pendente`, `montando_contexto`, `executando` e `bloqueada` sao
  mutaveis. Congelar dos tres primeiros grupos e seguro, do ultimo exige declaracao explicita —
  ou recusa. Isto e decisao de norma, nao do montador, e **deve ser decidida junto com o conserto
  de `OP-174`**, porque as duas mexem no mesmo predicado;
- **nao consertar**, e escrever no papel do montador que fonte de `outbox/` viva entra por conta
  e risco de quem monta. Legitimo, desde que deixe de ser silencioso.

O que a encarece: ela nao pode ser consertada sozinha sem contradizer `OP-174`. As duas pedem o
mesmo predicado com sinais opostos.

## Critério de morte

A tarefa derivada **falha** se:

1. depois do conserto, montar um bundle pedindo `research/tarefas/T-067/outbox/resultado.md` com
   `T-067` em estado mutavel ainda congelar **sem declarar** o estado de origem — o que
   significaria que a causa nao e a que este documento mede;
2. o conserto recusar tambem fonte de tarefa `concluida` ou `cancelada`, quebrando as montagens
   de `T-065`, `T-067` e `T-068`, que dependem de congelar `RES-T-063`/`RES-T-065`/`RES-T-067`:
   a cura seria pior que a doenca;
3. a medicao acima nao reproduzir — `T-067` aparecer hoje com `estado_operacional` terminal, ou
   o resolvedor ja emitir aviso, o que indicaria que alguem consertou e esta OP morre por isso;
4. ficar demonstrado que o digest **sozinho** ja resolve, isto e, que existe porta posterior no
   fluxo que compara o digest congelado com a fonte viva no momento da execucao e falha. Nao
   encontrei nenhuma; encontra-la mata este achado.

## Busca de duplicata

Busca sobre os 130+ arquivos de `research/oportunidades/`, por termo e por superficie.

| busca | achado |
|---|---|
| `OP-174` lida integralmente | **par direto, direcao oposta, mesmo ponto do codigo**; o item 2 do criterio de morte dela antecipa este caso como hipotese futura e nunca o mede. Nao e duplicata: la o artefato **nao** congela, aqui congela de mais |
| `congel` em todas as oportunidades (120 arquivos com o termo) | `OP-151` (bundle congela documento base sem congelar os produtores) e `OP-153` (congela o fonte sem congelar proveniencia de versao) — **mesma familia de consequencia, objeto diferente**: as duas tratam de *completude* e de *proveniencia* do que foi congelado, nenhuma de *vigencia do estado da tarefa de origem* |
| `OP-113` lida integralmente | fonte legada **viva** que muda entre `plan` e `build`, derrubando a montagem com `HASH_MISMATCH`. Adjacente e distinta: la a corrida e **dentro** da montagem e o fluxo **acusa**; aqui a mudanca vem **depois** da montagem e nada acusa |
| `mutavel`, `nao concluida`, `estado_operacional`, `reescopo` nos corpos | `OP-030`, `OP-083`, `OP-101`, `OP-167`, `OP-211`, `OP-244`, `OP-271`. So `OP-244` chega perto: ela mede **vigencia de parecer** apos reescopo (`despertar.js` servindo `RC-T-046` pre-reescopo como merito ja julgado da entrega pos-reescopo). Mesma doenca — *existencia conferida no lugar de vigencia* — em **outra ferramenta e outro artefato**: la o parecer, aqui a fonte congelada no bundle. Complementares |
| `outbox de tarefa` nos corpos | `OP-174` e `OP-249` (allowlist da outbox negando os artefatos do pacote minimo do integrador). `OP-249` e sobre **escrita** na outbox, nao sobre leitura dela por outro bundle |
| `OP-328` lida | `tarefa_sha256` divergindo por causa da propria transicao. E sobre o digest da **tarefa**, dentro da mesma pasta, e esta `recusada`. Nao cobre fonte de outra tarefa |

Nenhuma cobre: **o resolvedor congelar artefato de `outbox/` sem conferir o estado da tarefa que
o produziu.**

## Decisão

**Encerrada em 2026-08-26 junto de `OP-445`, `OP-448` e `OP-458`.** Todo caminho sob
`research/tarefas/T-NNN/outbox/` deixou de escapar pela porta documental do front matter. Em
estado vivo, `.md`, código e dados só entram quando a linha do manifesto declara
`origem_estado` exatamente igual ao estado atual da produtora; ausência ou valor envelhecido
deixa a fonte não resolvida com motivo explícito.

O comando `node --test --test-name-pattern "OP-174|OP-336 OP-445"
research/testes/operacao.test.js` passou **2/2**, incluindo recusa sem declaração, aceite em
`em_revisao` declarado e recusa quando o estado mudou depois do plano.
