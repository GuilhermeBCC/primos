---
id: OP-132
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: recusada
origem: T-044 (proposta do executor agente-3, confirmada por agente-2 em revisao critica)
papel_alvo: planejador
criado_em: 2026-08-16
atualizado_em: 2026-08-31
---

# OP-132 — criterio de morte com ramos insatisfaziveis por construcao passa como se discriminasse: T-044 so podia fechar pelo ramo (iii)

## Oportunidade

Um criterio de morte pode exigir **localizar** um artefato datado sem que ninguem compare aquela
data com a cobertura do universo de busca — e entao a tarefa fecha pelo unico ramo alcancavel,
com a aparencia de ter discriminado entre alternativas.

Falseavel: se o baseline versionado do repositorio for **anterior** a mai/2026, os ramos (i) e
(ii) de `OP-032`/`T-044` eram alcancaveis, e este achado morre.

## Por que vale

**Medido em `T-044` §7 (executor `agente-3`) e conferido em `RC-T-044` (revisor `agente-2`).**

O criterio de `OP-032`/`T-044` mandava localizar o script ou log de mai/2026 que produziu
`5.38M`, e ramificava em: **(i)** ele existe e usa `ln(10¹²)`; **(ii)** ele existe e usa
`ln(10⁸)`; **(iii)** nao existe nenhum dos dois. O baseline versionado do repositorio e de
**14/jul/2026** e `R-06` e de **mai/2026**: nao existe estado versionado anterior ao texto do
ledger. Logo **(i) e (ii) eram insatisfaziveis desde a formulacao**, quaisquer que fossem os
achados da varredura, e **(iii) nao foi o resultado da busca — era o unico resultado que a busca
podia ter**.

O custo ja realizado: uma tarefa `pesquisa` de prioridade 1, com bundle de 41 fontes e 329.380 B
congelados, montagem, execucao, revisao, para chegar ao unico ramo possivel. O que sobrou de util
foi a medicao *lateral* (`OP-131`) e o proprio limite, nao a discriminacao prometida.

**O ganho concreto, e ele e barato:** no ato de formular o criterio, quando ele exigir **localizar**
artefato datado, comparar a data exigida com a cobertura do universo de busca e **declarar qual
ramo e alcancavel**. Duas linhas na formulacao. **O que se perde ao nao fazer:** rodadas gastas
para chegar ao unico ramo possivel, e um *"fechou pelo criterio"* que parece medicao e e
tautologia — que e exatamente o que o gate de tautologia do `revisor-critico` existe para pegar
em formula fechada, e que aqui aparece no **instrumento**, nao no objeto.

## Custo estimado

Baixo. Nao envolve codigo: e um passo a mais na formulacao do criterio, do lado do `planejador`
(e do `diretor`, quando decompoe). O que a tornaria cara e so decidir se o passo vira porta de
ferramenta ou permanece norma escrita.

## Critério de morte

Reler o criterio de `T-044` contra a data do baseline (`git log` da primeira revisao versionada
de `obsidian/brain/`). Se o baseline preceder mai/2026, os ramos eram alcancaveis e este achado
esta errado. Para a forma geral: varrer os criterios de morte ja escritos que contenham o verbo
*localizar* e contar quantos exigem artefato anterior a cobertura do universo de busca; se o
numero for **zero** alem de `T-044`, o defeito e episodico e nao merece porta.

## Busca de duplicata

`grep -ril "insatisfaziv\|tautolog\|modelo nulo" research/oportunidades/*.md`. A mais proxima e
`OP-118` — *nulo entra como controle sem que ninguem meca o poder dele contra os candidatos que
deveria testar* —, e a `T-044` §9 registra a ligacao: `OP-118` e esta medem **a mesma forma**
(instrumento pre-registrado que nao podia produzir outra resposta, lido depois como se tivesse
discriminado) em **instrumentos diferentes** — modelo nulo la, criterio de morte aqui. Nenhuma das
outras (`OP-085`, `OP-093`, `OP-102`) mede a formulacao do criterio. Nenhuma duplicata; se o
planejador preferir, `OP-118` e esta podem ser triadas juntas.

## Decisão

**Recusada pelo planejador em 2026-08-31.** Tem papel_alvo: planejador e o próprio conteúdo é uma prática de formulação de critérios de morte (comparar a data exigida com a cobertura do universo de busca antes de fechar), não um defeito que vire tarefa — é hábito a adotar nas próximas formulações, não trabalho a agendar.
