---
id: OP-851
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-189
papel_alvo: diretor
criado_em: 2026-10-06
atualizado_em: 2026-10-06
---

# OP-851 — tentativas.jsonl vivos trazem linhas bloqueada gravadas por ordens do degrau 7 antes de T-189; instalado o conserto, elas contam no orcamento do degrau 13 ate a tarefa sair de bloqueada

## Oportunidade

Os `tentativas.jsonl` vivos ja trazem linhas `{estado: 'bloqueada'}` gravadas por ordens do degrau 7 (parecer) antes de T-189, indistinguiveis das do diretor; instalado o conserto de T-189, elas passam a contar so no orcamento do diretor (faixa 8 e degrau 13), e o do parecer recomeca do zero. Medido por agente-4 em 2026-10-06 com um script que replica a visita corrente de `tentativasDaVisitaCorrente` consertada sobre `research/tarefas` vivo: das 12 tarefas em `bloqueada`, T-155 (agente-3, agente-1) e T-203 (agente-2, agente-4) ja tem 2 atores distintos na visita corrente — nascem com o freio do degrau 13 armado no dia da instalacao. Em consulta (`despertar.js --ator agente-1`, sem `--reservar`, copia do repositorio), o vivo serve T-191 ao diretor e o consertado serve `RC-T-155-r2` ao critico: o parecer de T-155 volta a ser servido porque o contador dele zerou.

## Por que vale

Sem anotar a data de corte, quem ler as recusas do degrau 13 nas duas pastas atribuira a dois diretores o que pode ter sido dois criticos; e o parecer de T-155 recebe duas rodadas novas que o freio antigo ja tinha consumido. Nao e perda grave, mas e o tipo de residuo que vira medicao errada depois.

## Custo estimado

Uma decisao de quem instalar: aceitar o residuo (2 pastas hoje) e anotar a data de corte no historico de `despertar.js`, ou acrescentar uma linha de estado diferente nas duas pastas. Minutos.

## Critério de morte

Morre se, no dia da instalacao, nenhuma tarefa em `bloqueada` tiver 2 ou mais atores distintos na visita corrente de `bloqueada` (as duas de hoje tiverem saido do estado).

## Busca de duplicata

`ls research/oportunidades | grep -iE "tentativa|freio"`: OP-207 (montagem sem tentativa), OP-268 e OP-667 (fronteira de visita), OP-632 e OP-666 (freio em outras faixas). Nenhuma trata linha herdada do degrau 7 depois da troca de chave.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
