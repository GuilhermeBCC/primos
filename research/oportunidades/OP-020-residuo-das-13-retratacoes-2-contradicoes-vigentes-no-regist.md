---
id: OP-020
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: em_tarefa
origem: T-014 (entrega concluida), reaberto na avaliacao do quadro geral
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# OP-020 — residuo das 13 retratacoes: 2 contradicoes vigentes no REGISTRY e 4 sem explicacao declarada

## Oportunidade

T-014 categorizou as 13 retratacoes e deixou dois residuos nomeados, nenhum dos dois consertado ate hoje. (c) CONTRADICAO VIGENTE: o REGISTRY afirma os dois estados para C-012 e C-013 — a prosa da fronteira F-02 diz "Claims retratados: C-012, C-013" e a tabela diz confirmed e partial. O parser le a tabela, entao toda projecao derivada propagava o estado errado; desde 12/ago projetar.js MARCA a contradicao (campo registry_contradiction e selo no index.md), mas marcar nao e resolver. (g) SEM EXPLICACAO: R-01, R-02, R-05 e R-06 nao tem claim nem motivo declarado em lugar nenhum.

## Por que vale

Enquanto (c) durar, qualquer trabalho que use C-012 ou C-013 como premissa se apoia num claim que o proprio registro declara retratado — e a projecao, que e a superficie mais lida, mostrava confirmed limpo. As quatro de (g) sao conhecimento que o projeto pagou para produzir e nao consegue mais explicar: quem quiser saber por que aquilo caiu nao tem onde ler.

## Custo estimado

(c) e baixo em execucao e alto em autoridade: a correcao e uma linha do REGISTRY, mas REGISTRY vive em obsidian/, que e intocavel por qualquer papel do fluxo — precisa de decisao do dono sobre QUAL das duas afirmacoes vale, e isso e revisao cientifica, nao conserto de registro. (g) e arqueologia: buscar no historico do Git a origem de quatro retratacoes sem ligacao.

## Critério de morte

Duas medicoes independentes. (1) Se a origem legada de R-01, R-02, R-05 e R-06 nao permitir reconstruir o que cada uma retratou, elas ficam declaradas residuo irrecuperavel e a tarefa falha por criterio proprio nessa metade — nao se inventa ligacao. (2) A contradicao C-012/C-013 NAO e resolvida por esta tarefa em nenhuma hipotese: REGISTRY.md vive em obsidian/, intocavel, e escolher entre as duas afirmacoes e revisao cientifica. A tarefa entrega a escolha instruida ao dono; se nao conseguir instruir a escolha (isto e, se nao conseguir dizer que evidencia sustenta cada lado), falha.

## Busca de duplicata
OP-011 e a origem desta linhagem e foi consumida por T-014, que a refinou: os cinco "sem explicacao" viraram quatro, e a categoria (d) ligacao-invertida (R-07 nomeia o SUCESSOR C-051, nao a vitima) nao existia em OP-011. Esta oportunidade cobre so o residuo que T-014 declarou aberto, nao o que ela fechou.

## Decisão

**Aceita pelo planejador em 2026-08-12.** Encaminhada para `T-033`.
