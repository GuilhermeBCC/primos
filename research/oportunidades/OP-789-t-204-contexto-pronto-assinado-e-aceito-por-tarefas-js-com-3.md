---
id: OP-789
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aceita
origem: T-204 (etapa 0 por agente-4, 2026-09-25)
papel_alvo: diretor
criado_em: 2026-09-25
atualizado_em: 2026-10-01
---

# OP-789 — T-204: contexto_pronto assinado e aceito por tarefas.js com 3 Referencias nao resolvidas no bundle (rg-em-lotes.js e dois arquivos do bundle de T-188, todos dentro de research/ e sem linha em propriedade.md); build saiu com exit 0

## Oportunidade

Em T-204, `node research/ferramentas/montar-contexto.js build --task-dir research/tarefas/T-204 --project-root . --manifest research/tarefas/T-204/manifesto-montagem.md` saiu com exit 0 (bundle:e311528a-7615-4dd6-b31d-801fabf80ca0, totalBytes 578416) e moveu para `Referencias nao resolvidas` tres linhas de `## Arquivos` — `research/ferramentas/rg-em-lotes.js`, `research/tarefas/T-188/bundle/arquivos/research/ferramentas/busca-literal.js` e `research/tarefas/T-188/bundle/arquivos/research/evidencias/brain/C-074/evidencia.md` — com o motivo "entidade ausente do manifesto de propriedade e caminho fora de legacy/ ou obsidian/" (lido em `research/tarefas/T-204/bundle/prova-contexto.md`, linhas 87-93). Os tres arquivos nao estao em `bundle/arquivos/` (`find research/tarefas/T-204/bundle -type f`). A transicao `tarefas.js transition --status contexto_pronto --ator agente-4` foi aceita em seguida, sem recusa. A assinatura foi de agente-4, que nao conferiu o campo `unresolvedReferences` da saida do build antes de assinar; o papel (agente-cientifico §0.5) diz que referencia nao resolvida bloqueia a montagem.

## Por que vale

Dois defeitos juntos: (1) a montagem de T-204 esta assinada sobre um bundle que o proprio papel declara bloqueado, e por isso T-204 foi para `bloqueada` citando esta OP; (2) a porta de `contexto_pronto` (lendo `tarefas.js` linha 1239, `validateBundleReady`) nao recusa bundle com referencia nao resolvida, entao a regra do papel so vale se o montador ler a saida. Difere de OP-771 (em_tarefa, T-203) porque la as linhas sao de caminho FORA de research/ (test/run.js); aqui duas das tres estao dentro de research/ (uma ferramenta viva e dois arquivos de bundle congelado de tarefa concluida), usando entidades cunhadas pelo montador (`caso:T-188:*`, `research.ferramentas.rg-em-lotes`) que nao casam com o id do cabecalho do arquivo (`research.ferramenta.rg-em-lotes.v1`, `EVD-A-BRAIN-C-074`, por `head` dos arquivos).

## Custo estimado

Baixo para destravar T-204: `contexto_pendente` pelo diretor e nova montagem com as tres linhas usando o id do cabecalho, ou movidas para Exclusoes com motivo (a copia de T-188 tem o mesmo sha256 da ferramenta viva ja congelada, 31ed901c..., por sha256sum; rg-em-lotes.js so e requerido pelo teste existente, que e executado; C-074/evidencia.md so precisa existir para o comando de OP-770). Moderado para a porta: recusar `contexto_pronto` quando `Referencias nao resolvidas` do bundle nao estiver vazia — possivelmente o mesmo conserto de OP-771/T-203.

## Critério de morte

Depois do conserto da porta, uma fixture com uma linha de `## Arquivos` nao resolvida ainda chega a `contexto_pronto` sem recusa. Para T-204: o bundle remontado ainda lista referencia nao resolvida.

## Busca de duplicata

`grep -l "validateBundleReady|nao resolvid" research/oportunidades/OP-*.md` listou OP-025, OP-101, OP-113, OP-120, OP-141, OP-157, OP-165, OP-170, OP-174, OP-186 (e outras alem das 10 primeiras, nao conferidas); o mais proximo por titulo e OP-771 (build move linha para nao resolvidas sem falhar, caminho fora de research/), em_tarefa em T-203. Esta OP pode ser absorvida por OP-771 se o conserto de T-203 cobrir tambem caminho dentro de research/ e a porta de contexto_pronto; quem decide e o planejador.

## Decisão

**Aceita pelo planejador em 2026-10-01 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

**Não pode ser recusada sem efeito colateral**: é a causa do bloqueio de `T-204` (`grep -h '^oportunidade:' research/tarefas/T-204/eventos/000005*` -> `OP-789`), e `recusada` derruba bloqueio (`despertar.js:706`). São duas partes. (1) `T-204`: o caminho é reescopo pelo `diretor` e nova montagem com os três ids corrigidos ou as linhas em Exclusões — não é tarefa nova. (2) A porta: `contexto_pronto` não recusa bundle com referência não resolvida. Esta parte fica para a tarefa que suceder `T-203` (`bloqueada` por `OP-791`; `OP-771` está `em_tarefa` nela): a própria OP diz que pode ser o mesmo conserto, e criar tarefa paralela sobre `montar-contexto.js`/`tarefas.js` antes de `T-203` fechar duplicaria o trabalho.

Seis perguntas: (1) vivo, medido em `prova-contexto.md` de `T-204`; (2) morte observável, nas duas partes; (3) —; (4) vizinha de `OP-771`, não duplicata (caminho dentro de `research/` e porta de `contexto_pronto`); (5) nomeado; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
