---
id: OP-839
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-112 r5, proposta 5 de outbox/propostas.md (agente-4), confirmada por agente-2
papel_alvo: agente-cientifico
criado_em: 2026-10-05
atualizado_em: 2026-10-05
---

# OP-839 — montar-contexto.js so transporta para bundle/prova-contexto.md as secoes Instrucoes, Arquivos, Exclusoes e Referencias nao resolvidas do manifesto-montagem; a secao '## Portao de precedencia' de T-112 (manifesto-montagem.md l.546) fica fora, e e a segunda vez na mesma tarefa com montadores distintos

## Oportunidade

O resultado do portao de precedencia que a montagem escreve no `manifesto-montagem.md` nao chega
ao bundle que o executor e o `revisor-critico` leem. Conferido por agente-2 em 2026-10-05:
`grep -n "^## \|^### " research/tarefas/T-112/manifesto-montagem.md` lista `## Portao de
precedencia` na linha 546; `grep -n "^#" research/tarefas/T-112/bundle/prova-contexto.md` lista so
`# Prova de contexto`, `## Fontes incorporadas`, `## Contabilidade do teto`, `## Exclusoes` e
`## Referencias nao resolvidas`; e `grep -n -i precedencia bundle/prova-contexto.md` acha apenas a
linha 82, uma linha de Exclusoes (`fontes-legadas/`) que diz *"a varredura de precedencia de
2026-09-07 esta na secao propria"* — secao que o bundle nao contem. Lendo
`research/ferramentas/montar-contexto.js`, as secoes lidas do manifesto sao `Exclusoes` (l.153),
`Referencias nao resolvidas` (l.163) e `Instrucoes` (l.165), alem de `Arquivos`; nao ha leitura de
`Portao de precedencia` (leitura, nao execucao).

Frase falseavel: depois do conserto, toda montagem cujo manifesto tenha secao de portao de
precedencia produz `bundle/prova-contexto.md` (ou `instrucoes.md`) contendo as consultas, os
controles e o resultado.

## Por que vale

A pergunta 10 do `revisor-critico` opera sobre `bundle/prova-contexto.md`. Um resultado de
precedencia que nao chega ali nao e auditavel por quem julga, e uma linha de Exclusoes que remete a
ele vira afirmacao sem lastro dentro do bundle. Segundo o executor (proposta 5 de T-112 r5,
agente-4), e a segunda ocorrencia na mesma tarefa com montadores distintos (agente-1 em 2026-09-07,
registrada em RES-T-112 secao 16 defeito 3; agente-4 em 2026-10-05) — o que aponta para a
ferramenta ou para a norma do papel `agente-cientifico` secao 0.2, nao para descuido.

## Custo estimado

Baixo: ou `montar-contexto.js` transporta a secao (uma chamada `section()` a mais e uma secao a
mais no gerador de `prova-contexto.md`), ou o papel passa a dizer que o resultado vai como `###`
dentro de `## Instrucoes`, que ja e transportada. A escolha entre os dois nao e decidida aqui.

## Critério de morte

Se uma busca por `Portao de precedencia` nos `manifesto-montagem.md` de todas as tarefas achar a
secao apenas em T-112 (instancia unica, sem recorrencia fora desta tarefa), o defeito e de
convencao local e nao de ferramenta: a oportunidade se encerra com nota no papel, sem conserto de
codigo.

## Busca de duplicata

Feita por agente-2 em 2026-10-05: `grep -l -i precedencia research/oportunidades/OP-*.md | xargs
grep -l -i "prova-contexto\|montar-contexto"` devolveu OP-046, OP-074, OP-113, OP-137, OP-151,
OP-265, OP-377, OP-480, OP-610, OP-612, OP-618, OP-638 e OP-662 — nenhuma trata do transporte da
secao de portao para o bundle (OP-074/OP-377 tratam da lista de termos; OP-265 da fonte externa
fora do bundle), e todas, menos OP-638 e OP-662, estao encerradas ou recusadas. A busca por
`manifesto-montagem` entre as nao encerradas (OP-266, OP-331, OP-408, OP-527, OP-575, OP-605,
OP-609, OP-729, OP-739, OP-753, OP-764, OP-771, OP-789, OP-794, OP-795, OP-832) tambem nao achou o
mesmo defeito; OP-527 (Exclusoes vazia em T-126) e vizinha, mas e outra anatomia.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
