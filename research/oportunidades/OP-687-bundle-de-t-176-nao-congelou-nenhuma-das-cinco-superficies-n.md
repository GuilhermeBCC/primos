---
id: OP-687
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: recusada
origem: T-176
papel_alvo: agente-cientifico
criado_em: 2026-09-09
atualizado_em: 2026-09-23
---

# OP-687 — bundle de T-176 nao congelou nenhuma das cinco superficies normativas que a tarefa manda ler (AGENTS.md, escalada-ao-dono.md, DEC-005, DEC-009, DEC-010) e a tabela de Exclusoes do prova-contexto ficou vazia, entao a omissao nao aparece onde a pergunta 10 do revisor-critico a procura

## Oportunidade

O bundle de uma tarefa cujo objeto e o TEXTO de documentos normativos pode ser montado sem congelar nenhum deles, e a tabela de Exclusoes de prova-contexto.md fica vazia porque nada foi excluido por criterio: as fontes simplesmente nao foram selecionadas.

## Por que vale

Medido em T-176: prova-contexto.md lista 37 fontes e nenhuma e AGENTS.md, escalada-ao-dono.md, DEC-005, DEC-009 ou DEC-010 — os cinco que tarefa.md manda ler antes de escrever qualquer linha, e de onde as 26 ancoras da catraca foram copiadas verbatim. A conclusao de T-176 sobreviveu porque git status nas tres superficies sai vazio, mas nao existe copia congelada que prove qual era a redacao no instante da montagem. A pergunta 10 do revisor-critico manda ler a lista de exclusoes para saber o que ficou de fora; uma lista vazia le como "nada ficou de fora", que e falso.

## Custo estimado

Pequeno se a correcao for so a montagem declarar as superficies citadas pela tarefa. Cresce se exigir que montar-contexto.js resolva referencias a documentos de norma automaticamente a partir do texto da tarefa.

## Critério de morte

Falha se, depois da entrega, um bundle novo montado para uma tarefa que cite AGENTS.md ou uma DEC-* no corpo continuar sem essas fontes em prova-contexto.md E sem nenhuma linha na tabela de Exclusoes explicando a ausencia. Comando: montar o bundle e conferir as duas tabelas.

## Busca de duplicata

Busquei em research/oportunidades por "prova-contexto", "exclusoes" e "montar-contexto" na data de 2026-09-09. Nao achei achado que medisse ausencia de fonte NAO declarada como exclusao; OP-027 (bundle de T-032 omitiu pareceres) e o vizinho mais proximo e trata de pareceres, nao de superficie normativa.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: duplicata de `OP-753` em substância.** As duas medem o mesmo defeito de `montar-contexto.js`: uma fonte que a tarefa nomeia no corpo fica fora do bundle **e** fora da tabela de Exclusões, e a omissão some onde o revisor a procura. `OP-753` (`aceita` nesta rodada) tem o mecanismo nomeado (caminho fora de wikilink não é seguido) e um critério de morte sobre uma cópia do manifesto. Os cinco documentos normativos de `T-176` entram lá como segundo caso. Se parte da omissão vier da recusa de `AGENTS.md` fora de `research/`, isso é `OP-609`, também aceita.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
