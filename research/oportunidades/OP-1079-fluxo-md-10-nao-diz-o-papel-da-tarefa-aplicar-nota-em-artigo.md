---
id: OP-1079
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: OP-920; revisor-integrador-enc-1209-A, 2026-12-09; research/governanca/FLUXO.md §10
papel_alvo: planejador
criado_em: 2026-12-09
atualizado_em: 2026-12-09
---

# OP-1079 — FLUXO.md §10 nao diz o papel da tarefa 'aplicar nota' em artigos/ nem trata nota-datada.md na allowlist da outbox

## Oportunidade

`research/governanca/FLUXO.md` §10 (`artigos/`) diz quem escreve em `artigos/` (o `agente-cientifico` propõe na outbox, o integrador aplica), mas não diz qual `papel` a tarefa "aplicar nota" carrega nem trata `nota-datada.md` na allowlist da outbox. Medido pelo integrador na rodada que não encerrou OP-920: das tarefas T-24x, 9 são `agente-cientifico` e só T-244 é `revisor-integrador`; `grep -rn nota-datada research/ferramentas research/governanca research/schemas` devolve 0 ocorrências.

## Por que vale

Sem a frase, o desvio de T-244 (integrador escrevendo a nota) pode repetir: a regra existia antes dele (`git show 348f3182:...FONTES-E-ESCRITA.md` §7) e foi desrespeitada mesmo assim, porque a norma consolidada por DEC-013 não fixa o papel da tarefa nem a allowlist.

## Custo estimado

Uma a duas frases em `FLUXO.md` §10. Cabe num ciclo. FLUXO.md é norma: segue o rito normal de edição de norma.

## Critério de morte

Morre se, depois de reler `FLUXO.md` §10, ele já disser o papel da tarefa "aplicar nota" e tratar `nota-datada.md` na allowlist (`grep -n -i -E "aplicar nota|nota-datada" research/governanca/FLUXO.md` devolve a regra), ou se o dono/planejador declarar a ambiguidade intencional.

## Busca de duplicata

OP-920 (origem; ficou aberta porque a convenção de §10 cobre quem escreve em `artigos/`, não este defeito). Nenhuma outra OP aberta trata do papel da tarefa "aplicar nota": busca por "nota datada" e "allowlist" nos títulos de `oportunidades.js listar`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
