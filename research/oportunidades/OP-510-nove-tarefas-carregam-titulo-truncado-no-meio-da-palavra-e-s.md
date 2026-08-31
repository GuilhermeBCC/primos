---
id: OP-510
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-121 (proposta 3, confirmada por agente-3)
papel_alvo: diretor
criado_em: 2026-08-27
atualizado_em: 2026-08-29
---

# OP-510 — nove tarefas carregam titulo truncado no meio da palavra e sem marca, e Z-018 encaminhou o conserto para uma fila onde nenhuma oportunidade foi aberta

## Oportunidade

Nove tarefas tem `titulo` cortado em exatamente 120 caracteres, no meio da palavra e **sem marca**, e o corte apaga conteudo que muda o que a tarefa parece ser; `Z-018` consertou os dois chamadores em codigo e encaminhou o residuo de dados para a fila de oportunidades, onde nenhuma foi aberta ate agora.

## Por que vale

`Z-018` mediu que `propor.js:195` e `planejar.js:335` cortavam com `slice(0, 120)` cru, sem fronteira de palavra e sem reticencia, e consertou os dois com `tituloDeTarefa` (commit `68d51da2`, `2026-08-27T07:30:22-03:00`). O codigo esta certo agora; o residuo esta nos dados.

Caso medido: `T-121` nasceu em `2026-08-27T08:34:04Z`, cerca de duas horas **antes** do conserto, e o titulo dela em disco termina em `"... e pr"`, no meio de `propriedade`. O que o corte apagou e `"opriedade da serie ou de ordenar com Q negativo"` — a disjuncao inteira que nomeia as duas hipoteses concorrentes da tarefa. Quem lesse so o titulo nao saberia que `T-121` e um teste de atribuicao. Nao e saida de `tituloDeTarefa`, que devolveria 118 caracteres com reticencia.

`Z-018` contou oito tarefas com titulo de exatamente 120 caracteres e decidiu explicitamente nao tocar `T-120`, dizendo que titulo de tarefa e artefato de tarefa e nao de zeladoria — encaminhando para esta fila. Com `T-121` sao nove.

Ganho concreto: um levantamento das nove e a decisao explicita de reescrever ou nao, com a fonte de cada titulo (a proposta que o gerou, congelada em outbox). Reescrever titulo muda `tarefa_sha256`, e por isso e decisao de escopo, do `diretor`.

O que se perde ao nao fazer: nove tarefas ficam com o objeto pela metade no unico campo que aparece em toda listagem, projecao e ordem de despertar — e o defeito e invisivel, porque o corte nao deixa marca. Foi essa invisibilidade que `Z-018` identificou como o pior da coisa.

## Custo estimado

Medio. Levantar as nove e barato (uma varredura por `titulo` de 120 caracteres exatos). O caro e a decisao: reescrever muda `tarefa_sha256` e alcanca prova de contexto de bundles ja congelados que citam a tarefa pelo hash. Provavelmente a saida certa e **nao** reescrever as concluidas e reescrever so as vivas, mas isso e escopo, e escopo e do `diretor`.

## Critério de morte

Se o levantamento mostrar que em nenhuma das nove o corte apaga informacao que mude o objeto da tarefa — isto e, se em todas os 120 caracteres ja contiverem o predicado inteiro e o que falta for so ornamento —, entao o residuo e cosmetico, nao vale mexer em `tarefa_sha256`, e a tarefa derivada **falha**. `T-121` sozinha ja e contraexemplo dessa hipotese, entao o criterio se decide no resto das oito.

## Busca de duplicata

Buscado em `research/oportunidades/` por `truncad`, `titulo` e `slice`. `OP-043` e `OP-046` sao sobre `bundle/instrucoes.md` truncado na montagem; `OP-094` e sobre `preparar-linhagem.js` truncando id e nome de arquivo em 54 chars; `OP-138` e sobre `propor.js` ler campo de proposta com regex de uma linha. Nenhuma trata do `titulo` de tarefa cortado em 120 no dado ja gravado. `Z-018` e o item de zeladoria que encaminhou para ca, e nao e oportunidade.

## Decisão

Aceita em 2026-08-29, com **preservacao dos dados historicos**. A varredura regeneravel

```powershell
Get-ChildItem research/tarefas -Recurse -Filter tarefa.md
```

com selecao do titulo do H1 de comprimento exatamente `120` encontrou doze tarefas, e nao
as nove da medicao de 2026-08-27: `T-043`, `T-044`, `T-049`, `T-054`, `T-057`, `T-080`,
`T-084`, `T-085`, `T-086`, `T-112`, `T-121` e `T-122`. Os estados lidos do campo
`estado_operacional` sao nove terminais (`concluida` ou `falhou`), duas bloqueadas
(`T-080`, `T-112`) e uma em `resultado_entregue` (`T-122`).

Nao se reescrevem esses titulos: eles pertencem ao evento imutavel de criacao, participam
do `tarefa_sha256` e ja foram congelados em bundles. Alterar apenas a projecao criaria
divergencia com a cadeia; reescrever evento e bundles apagaria o fato historico. Nas tres
tarefas ainda nao terminais, o objeto completo permanece em `Objetivo` e `Instrucoes`, de
modo que o corte prejudica a listagem, mas nao perdeu o contrato executavel.

O produtor foi corrigido por `Z-018`: `propor.js` e `planejar.js` usam
`tituloDeTarefa`, que respeita fronteira e marca a abreviacao. Assim, esta oportunidade se
encerra como residuo deliberadamente preservado e risco de apresentacao aceito, nao como
alegacao de que os doze titulos antigos foram reparados. Qualquer renomeacao futura exige
um evento proprio e uma regra de projecao; nao deve adulterar os eventos existentes.
