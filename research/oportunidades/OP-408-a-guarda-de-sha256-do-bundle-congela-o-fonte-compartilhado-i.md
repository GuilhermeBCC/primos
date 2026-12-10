---
id: OP-408
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: arquivada
origem: T-072
papel_alvo: montador-contexto
criado_em: 2026-08-25
medido_em:
  - research/tarefas/T-072/bundle/arquivos/research/ferramentas/retrospectiva.js@f565a7a6c8c7
  - research/tarefas/T-072/bundle/instrucoes.md@d5dcb4c4827d
atualizado_em: 2026-12-10
---

# OP-408 — a guarda de sha256 do bundle congela o fonte compartilhado inteiro: retrospectiva.js divergiu f565a7a6 -> 22639b1c por uma edicao alheia (secao '## Nao aplicado', +60 linhas) enquanto T-072 esperava na fila, e a tarefa trava embora as duas regioes que ela pode editar (severidade em :503 e EMITEM em :543) sejam byte-identicas ao congelado

## Oportunidade

A guarda de proveniencia do bundle compara o **arquivo inteiro** por sha256, entao qualquer
edicao alheia a um fonte de plataforma compartilhado invalida todo bundle pendente que o
congelou — mesmo quando as regioes que a tarefa esta autorizada a editar nao mudaram um byte.

## Por que vale

Medido nesta rodada, em `T-072`, por comando e nao por leitura:

- `sha256sum research/tarefas/T-072/outbox/resultado.md research/ferramentas/retrospectiva.js
  research/tarefas/T-072/bundle/arquivos/research/ferramentas/retrospectiva.js` devolve
  `3b992aa8...` para a outbox (**bate** com o valor que `bundle/instrucoes.md` item 2 declara),
  `22639b1c...` para o alvo vivo e `f565a7a6...` para o congelado do bundle — o item 3 declara
  `f565a7a6...`, entao o alvo vivo **diverge**.
- `diff -u` entre o congelado e o vivo exibe hunks somente em `@@365`, `@@386`, `@@569`,
  `@@654` e `@@691`: a insercao da secao `## Nao aplicado` (`medirNaoAplicado`, cerca de 60
  linhas), que e trabalho de **outra** tarefa e nao toca o objeto de `T-072`.
- As duas regioes que `bundle/instrucoes.md` item 3 autoriza sao byte-identicas ao congelado.
  `diff <(sed -n '495,510p' <congelado>) <(sed -n '496,511p' <vivo>)` sai vazio, e
  `diff <(sed -n '538,548p' <congelado>) <(sed -n '539,549p' <vivo>)` sai vazio — sao a
  definicao do achado (`chave: "gargalo-espera-recente"`, `severidade: "media"`) e
  `const EMITEM = new Set(["alta", "media"])`, deslocadas de exatamente 1 linha pela insercao
  alheia anterior.

O que se perde ao nao fazer: a tarefa fica presa num impasse que nenhum dos dois lados resolve
sozinho. Cumprir o item 3 exige sobrescrever um alvo divergente, que o item 4 proibe; cumprir o
item 4 exige devolver, e `devolvida` so e alcancavel de `em_conformidade`
(`tarefas.js:106`, `NEXT.devolvida`), de modo que o executor em `reivindicada` so tem
`bloqueada`. Lido o log de eventos de `T-072` (`eventos/000001` a `000013`): criada em
20/ago, entregue na rodada 1 (`000007`), bloqueada em `em_revisao` por `agente-2`
(`000009`), reescopada por `codex-root` (`000010`-`000012`) e reivindicada de novo hoje
(`000013`) — de modo que este seria o **segundo** bloqueio da mesma tarefa, agora por um
defeito de montagem e nao de merito.

E o custo se repete por construcao, nao por acaso: `retrospectiva.js`, `tarefas.js` e
`propor.js` sao alvo recorrente de tarefas de plataforma, entao quanto mais tempo um bundle
espera na fila, maior a chance de o fonte que ele congelou ter sido tocado por outra tarefa.
Sem conserto, a fila pune a espera com bloqueio, e nao com trabalho.

Relacionada a [[research/oportunidades/OP-361-conserto-fora-do-fluxo-consumiu-o-residuo-de-t-071-e-nada-re]] (`divergencia-nao-comparada`, `papel_alvo: montador-contexto`), que
mede a mesma familia um passo antes: la o residuo foi consumido **antes** de a montagem servir
o bundle; aqui o bundle nasceu correto e o fonte divergiu **depois**, com a tarefa ja na fila.

## Custo estimado

Duas saidas, de ordens de grandeza diferentes.

**Barata (minutos), e resolve `T-072` hoje:** remontar o bundle de `T-072` sobre o
`retrospectiva.js` atual. Nada no objeto da tarefa muda, porque a insercao alheia nao toca o
achado nem `EMITEM`; so o sha congelado e o arquivo em `bundle/arquivos/` precisam ser
atualizados. Isso e ato de `montador-contexto` ou de `diretor`, nao de executor — por isso
esta oportunidade e o bloqueio, e nao uma edicao minha.

**Cara (uma tarefa de plataforma):** dar a guarda uma granularidade menor que o arquivo — por
exemplo congelar o sha das **regioes autorizadas** alem do sha do arquivo, e deixar o executor
prosseguir quando o arquivo diverge mas as regioes nao. Cara porque exige decidir como uma
regiao e enderecada de forma estavel sob insercao (numero de linha nao serve: as duas regioes
desta medicao andaram 1 linha), e porque afrouxar a guarda errado reintroduz exatamente o
clobber que ela existe para impedir.

## Critério de morte

Abandonada se, remontado o bundle de `T-072` sobre o `retrospectiva.js` vivo, o `diff` entre o
congelado novo e o congelado antigo tocar a definicao do achado `gargalo-espera-recente` ou
`EMITEM` — isto e, se a divergencia **nao** for alheia ao objeto da tarefa. Nesse caso o
bloqueio nao foi a guarda sendo grossa demais, foi a guarda funcionando, e nao ha o que
consertar.

## Busca de duplicata

`grep -ril "sha256\|digest" research/oportunidades/*.md` (excluindo `.log.md`) devolve 20+
arquivos, e `grep -h "^titulo:" research/oportunidades/*.md | grep -i "bundle|congel|divergen|sha"`
nao devolve linha nenhuma — as OPs existentes citam sha no corpo (hashes do legado, proveniencia),
nao a guarda de montagem.

Encontrada uma vizinha, e declarada acima em vez de silenciada: `OP-361` compartilha
`classe_defeito` e `papel_alvo`, mas mede a divergencia **antes** da montagem (o montador
serviu bundle sobre residuo ja consumido, achado por `grep`). Esta mede a divergencia **depois**
da montagem, com o bundle correto na origem. Nao e a mesma medicao e o conserto de uma nao
fecha a outra: comparar o texto da tarefa contra o repositorio na hora de montar nao impede o
fonte de mudar nos 5 dias seguintes.

## Decisão

**Nota do planejador, 2026-10-02 (`planejador-g1`); estado inalterado.** Leitura do critério de morte desta OP contra o fato que `OP-810` trouxe, reconferido por comando: `git show 139eb3a3:research/tarefas/T-072/bundle/arquivos/research/ferramentas/retrospectiva.js | sha256sum` -> `f565a7a6...` (congelado antigo); `sha256sum research/tarefas/T-072/bundle/arquivos/research/ferramentas/retrospectiva.js` -> `aa593055...` (congelado novo); `diff` das linhas `chave: "gargalo-espera-recente"` dos dois -> uma linha difere, e a diferença é o campo `papel_alvo: "planejador",`; `diff` das linhas `const EMITEM` -> vazio.

**Decisão sobre o que ainda viraria trabalho:** pela letra, o `diff` **toca** a definição do achado, e o critério diz *abandonada*. Fico com a letra: critério pré-registrado não se relê pela intenção depois de ver o resultado. Logo a saída cara desta OP (guarda de proveniência com granularidade menor que o arquivo) **não vira tarefa** por esta OP. A saída barata já aconteceu: `T-072` foi remontada e está `concluida` (`grep -h '^estado_operacional:' research/tarefas/T-072/tarefa.md`; evento `000023`, `agente-4`). O argumento da leitura por intenção (toque posterior, vindo de `Z-043`, fora dos campos que `T-072` edita) fica registrado em `OP-810` para quem quiser reabrir como OP nova com critério próprio.

O protocolo não tem transição `aceita -> recusada`, e encerrar exige apontar o artefato: o encerramento formal fica com `revisor-integrador`/`curador`, apontando a remontagem e esta nota.

**aceita, bloqueada.** A própria oportunidade nomeia por que a saída barata não é conserto de
executor: "isso é ato de `montador-contexto` ou de `diretor`, não de executor — por isso esta
oportunidade é o bloqueio, e não uma edição minha". Conferi `montar-contexto.js refresh`: ele só
atualiza a coluna `sha256` de `manifesto-montagem.md` — não regenera `bundle/arquivos/`,
`bundle/contexto.md` nem `bundle/prova-contexto.md`, e `build` recusa escrever sobre um
diretório de bundle não-vazio (`OUTPUT_EXISTS`). Remontar de verdade exige levar `T-072` de volta
a `montando_contexto` e regerar o bundle inteiro — operação do ciclo de lease/execução da
tarefa (hoje dobrada dentro de `agente-cientifico`, já que `montador-contexto` está aposentado),
não uma edição de arquivo isolada. `T-072` já tem um executor investido (`agente-1`, evento
000014) que descreveu exatamente este impasse e nomeou esta oportunidade como a saída. Entrar
por cima como outro ator, fora da lease, duplicaria o problema que `OP-376` mede nesta mesma
rodada.

**Depende de trabalho não terminado**: a remontagem de `T-072`. A saída "cara" (granularidade
menor que o arquivo inteiro na guarda de proveniência) segue como está — a própria oportunidade
já a nomeia como tarefa de plataforma própria, fora deste conserto.

**Arquivada pelo planejador em 2026-12-10.** DECIDIDO SOB INFORMACAO ABSENTE (AGENTS.md 2.12 item 2), por ordem do dono em chat em 2026-12-10 ("Sim, arquivar"), dada depois de ele saber da ambiguidade do criterio de morte; a ordem escolhe a leitura pela letra da primeira metade do criterio (o diff entre o congelado novo e o antigo toca a definicao do achado gargalo-espera-recente) e nao pela clausula "isto e, se a divergencia nao for alheia ao objeto da tarefa". O QUE MUDOU: remontado o bundle de T-072, o congelado antigo (git show 139eb3a3:research/tarefas/T-072/bundle/arquivos/research/ferramentas/retrospectiva.js | sha256sum = f565a7a6c8c7...) difere do novo (sha256sum research/tarefas/T-072/bundle/arquivos/research/ferramentas/retrospectiva.js = aa59305547cf...) por uma linha na definicao do achado, a insercao de papel_alvo: "planejador", vinda da Z-043 (git log --oneline -S em retrospectiva.js: commit 1c3e62a8); a linha de const EMITEM e identica nos dois. COMANDO QUE UM ATOR DISTINTO REEXECUTA: diff <(git show 139eb3a3:research/tarefas/T-072/bundle/arquivos/research/ferramentas/retrospectiva.js | grep -E "chave: \"gargalo-espera-recente\"") <(grep -E "chave: \"gargalo-espera-recente\"" research/tarefas/T-072/bundle/arquivos/research/ferramentas/retrospectiva.js) sai com status 1 e mostra so o acrescimo de papel_alvo: "planejador",; o mesmo diff com a linha nova passada por sed para remover esse campo sai com status 0; e o diff das linhas de const EMITEM sai com status 0 (controle positivo: o diff acusa diferenca entre linhas distintas, status 1). T-072 esta concluida. LEITURA ALTERNATIVA: pela clausula "isto e" a divergencia e alheia ao objeto de T-072 (campo de roteamento adicionado por Z-043, fora das regioes que T-072 edita) e o criterio NAO teria disparado, que e a leitura registrada em OP-810 (encerrada); a OP-810 continua valida por motivo proprio e nao depende deste rotulo de arquivamento. O QUE FALTARIA SABER: qual das duas leituras o autor do criterio quis; nenhum artefato registra isso, e o fluxo nao espera. Nenhuma tarefa viva cita OP-408 (grep -l OP-408 em research/tarefas/*/tarefa.md e eventos: T-048, T-072, T-083, T-217, T-327, T-329, todas concluida); a saida cara (guarda de proveniencia com granularidade menor que o arquivo) nao vira tarefa por esta OP.
