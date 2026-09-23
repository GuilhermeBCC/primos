---
id: OP-753
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aceita
origem: T-178 (montagem por agente-2)
papel_alvo: agente-cientifico
criado_em: 2026-09-17
atualizado_em: 2026-09-23
---

# OP-753 — montar-contexto.js plan so segue wikilink, e T-178 nomeia revisao-critica.md por caminho em crase no objetivo: o arquivo fica fora do bundle sem entrar em Exclusoes

## Oportunidade

`montar-contexto.js plan` resolve fontes seguindo `[[wikilink]]` a partir de `tarefa.md`,
`papel.md` e `instrucoes.md`, mas não resolve um caminho citado só entre crases (código
inline) dentro do corpo de `tarefa.md` — e quando esse caminho fica de fora, ele também não
aparece em `## Exclusões` de `prova-contexto.md`, violando a regra de `agente-cientifico.md`
§0.3 ("Fonte que existe no disco no instante da montagem e não entra no bundle cai
obrigatoriamente em Exclusões, com motivo escrito").

Medido em `T-178`: o `Objetivo` da tarefa nomeia duas fontes como o escopo inteiro do rito
sob teste — `` `research/governanca/papeis/revisor-critico.md` `` e
`` `research/governanca/protocolos/revisao-critica.md` `` —, ambas em crase, nenhuma em
`[[wikilink]]`. `montar-contexto.js plan --task-dir research/tarefas/T-178 --project-root .`
devolveu `exclusions: []` e `unresolvedReferences: []`, e `research/governanca/papeis/
revisor-critico.md` entrou no bundle (via wikilink do próprio `papel.md`, coincidência de
papel == arquivo citado), mas `research/governanca/protocolos/revisao-critica.md` — que
existe no disco (`research/governanca/protocolos/revisao-critica.md`, conferido por leitura
direta) — não entrou em `arquivos/`, não apareceu em `Fontes incorporadas`, não apareceu em
`Exclusões` e não apareceu em `Referências não resolvidas`. A montagem produziu prova de
contexto que, por omissão silenciosa, afirma implicitamente que nada ficou de fora.

## Por que vale

Isto é a mesma anatomia de `OP-367` (série de arquivos fora do padrão detectado) e `OP-451`
(afirmar ausência sobre arquivo já hasheado sem busca), agora numa terceira forma: arquivo
citado no **próprio objetivo falseável da tarefa**, nomeado por caminho e não por wikilink,
fica fora do bundle sem deixar rastro. Quem executa `agente-cientifico` sobre um bundle assim
mede metade do que a tarefa promete medir e não tem como saber, porque a prova de contexto
não acusa nada. Sem o conserto, toda tarefa cujo objetivo cite arquivo por caminho solto
(prática comum em `tarefa.md` gerado de oportunidade, que copia prosa e não wikilinks) corre o
mesmo risco.

## Custo estimado

Pequeno: `montar-contexto.js` já teria de comparar `tarefa.md` contra o resultado de
`sources.resolved`, algo próximo do que `entradasNaoCongeladas` (`OP-534`/`OP-538`/`OP-542`)
já faz para a seção `ENTRADAS POR CAMINHO` — mas aquele mecanismo só varre uma seção
estruturada, não o corpo livre do `Objetivo`. Estender a varredura a caminhos entre crases no
corpo inteiro de `tarefa.md`, reportando como `Entradas nomeadas na tarefa e não congeladas`
(a mesma tabela não-bloqueante que já existe), resolve sem exigir wikilink disciplinado em
toda tarefa nova.

## Critério de morte

A tarefa derivada falha se, depois da mudança, `montar-contexto.js plan` sobre uma cópia de
`research/tarefas/T-178/manifesto-montagem.md` (ou tarefa equivalente cujo `Objetivo` cite um
caminho de arquivo existente, entre crases, fora de `[[wikilink]]` e fora de `ENTRADAS POR
CAMINHO`) **não** listar esse caminho em `Entradas nomeadas na tarefa e não congeladas` (ou
não incorporá-lo). Falha também se a mudança fizer `montar-contexto.js plan` estourar o teto
de bytes de alguma tarefa que hoje monta dentro do limite, sem que isso seja o objeto medido.

## Busca de duplicata

Busquei por `OP-367`, `OP-451`, `OP-534`, `OP-538`, `OP-542` (via leitura de
`research/governanca/papeis/agente-cientifico.md` §0.3, que já cita os quatro primeiros) e por
`entradasNaoCongeladas` em `research/ferramentas/montar-contexto.js` (grep, 1 definição + 1
uso). O mecanismo existente (`entradasNaoCongeladas`) cobre só a seção `ENTRADAS POR CAMINHO`
de `tarefa.md`, que `T-178` não usa — o objetivo cita os dois arquivos em prosa corrida. Não
encontrei oportunidade aberta cobrindo "caminho citado em crase no corpo livre do Objetivo,
fora de ENTRADAS POR CAMINHO". Se for duplicata de algo fora deste conjunto, o planejador
funde.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**. Há duas partes. (a) `T-178`, `bloqueada` por esta OP, não depende do conserto de ferramenta: o reescopo pelo `diretor` pode nomear o caminho em `ENTRADAS POR CAMINHO`, que `montar-contexto.js` já confere (`entradasNaoCongeladas`, segundo a própria OP). `aceita` não trava `BLOQUEIO_AINDA_ABERTO`. (b) O conserto de ferramenta (caminho entre crases no corpo, fora de wikilink, fica fora do bundle **e** fora de Exclusões, contra `agente-cientifico.md` §0.3) é real e tem critério de morte observável. Espera vaga.

Seis perguntas: (1) vivo pela leitura; (2) morte observável sobre cópia do manifesto de `T-178`; (3) ferramenta existe; (4) sem duplicata: `OP-534`, `OP-538` e `OP-542` cobriram só a seção estruturada; (5) conserto aproximado nomeado; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
