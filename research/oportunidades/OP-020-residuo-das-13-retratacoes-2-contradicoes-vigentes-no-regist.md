---
id: OP-020
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-014 (entrega concluida), reaberto na avaliacao do quadro geral
criado_em: 2026-08-12
medido_em:
  - research/entregas/T-033-revisao-critica.md@ausente
  - research/ferramentas/recertificar.js@ausente
  - research/tarefas/T-014/bundle/arquivos/obsidian/brain/.research/RETRACTIONS.md@662e222bdca8
  - research/tarefas/T-014/bundle/arquivos/obsidian/brain/REGISTRY.md@036c032f3424
  - research/tarefas/T-014/bundle/arquivos/research/migracao/propriedade.md@31eef0040d1a
atualizado_em: 2026-08-31
---

# OP-020 — residuo das 13 retratacoes: 2 contradicoes vigentes no REGISTRY e 4 sem explicacao declarada

## Oportunidade

T-014 categorizou as 13 retratacoes e deixou dois residuos nomeados, nenhum dos dois consertado ate hoje. (c) CONTRADICAO VIGENTE: o REGISTRY afirma os dois estados para C-012 e C-013 — a prosa da fronteira F-02 diz "Claims retratados: C-012, C-013" e a tabela diz confirmed e partial. O parser le a tabela, entao toda projecao derivada propagava o estado errado; desde 12/ago projetar.js MARCA a contradicao (campo registry_contradiction e selo no index.md), mas marcar nao e resolver. (g) SEM EXPLICACAO: R-01, R-02, R-05 e R-06 nao tem claim nem motivo declarado em lugar nenhum.

## Por que vale

Enquanto (c) durar, qualquer trabalho que use C-012 ou C-013 como premissa se apoia num claim que o proprio registro declara retratado — e a projecao, que e a superficie mais lida, mostrava confirmed limpo. As quatro de (g) sao conhecimento que o projeto pagou para produzir e nao consegue mais explicar: quem quiser saber por que aquilo caiu nao tem onde ler.

## Custo estimado

(c) e baixo em execucao e alto em autoridade: a correcao e uma linha do REGISTRY, mas REGISTRY vive em obsidian/, que e intocavel por qualquer papel do fluxo — precisa de decisao do dono sobre QUAL das duas afirmacoes vale, e isso e revisao cientifica, nao conserto de registro. (g) e arqueologia: buscar no historico do Git a origem de quatro retratacoes sem ligacao.

## Critério de morte

Duas medicoes independentes. **(1) reescrito em 2026-08-21 pelo achado 2.1 de `RC-T-033`, que e bloqueante e mede que a redacao anterior presumia a resposta.** A redacao anterior era: *"se a origem legada de R-01, R-02, R-05 e R-06 nao permitir reconstruir o que cada uma retratou, elas ficam declaradas residuo irrecuperavel e a tarefa falha por criterio proprio nessa metade"*. O parecer mostrou que **ausencia nao e perda**: em `RETRACTIONS.md`, as linhas de R-01 e R-02 tem quatro campos onde as demais tem cinco — o campo de artefato nao esta vazio, **nao existe** —, e as quatro sem campo de evidencia sao exatamente a categoria (g). A hipotese de que nunca houve artefato separado (notas de red team escritas direto no ledger) explica o mesmo dado e nao foi excluida. **Nova redacao:** a tarefa deve separar as duas leituras e declarar qual sustenta, usando como teste a coluna `Evidencia` do ledger; "nunca houve artefato separado" e **desfecho valido e nao e falha**. So falha se nao conseguir distinguir as duas leituras com o dado disponivel, e ai declara isso — nao se inventa ligacao, e tambem nao se chama de perda o que pode nunca ter existido. (2) A contradicao C-012/C-013 NAO e resolvida por esta tarefa em nenhuma hipotese: REGISTRY.md vive em obsidian/, intocavel, e escolher entre as duas afirmacoes e revisao cientifica. A tarefa entrega a escolha instruida ao dono; se nao conseguir instruir a escolha (isto e, se nao conseguir dizer que evidencia sustenta cada lado), falha.

## Busca de duplicata
OP-011 e a origem desta linhagem e foi consumida por T-014, que a refinou: os cinco "sem explicacao" viraram quatro, e a categoria (d) ligacao-invertida (R-07 nomeia o SUCESSOR C-051, nao a vitima) nao existia em OP-011. Esta oportunidade cobre so o residuo que T-014 declarou aberto, nao o que ela fechou.

## Decisão

**Aceita pelo planejador em 2026-08-12.** Encaminhada para `T-033`.

**Reaberta em 2026-08-21 pelo arquiteto, por ordem do dono de destravar os pareceres bloqueantes.**
`T-033` chegou a `concluida` em 14/ago, mas o parecer de merito (`research/entregas/T-033-revisao-critica.md`)
foi escrito 13 minutos DEPOIS do estado terminal e derrubou o rotulo da metade (g). A proposta `P1` do executor —
uma tarefa para fechar (g) com o papel certo e com o criterio de morte reescrito — foi **aceita e reescopada** pelo
critico na §5 daquele parecer, e **nunca foi criada**. Enquanto isso `OP-020` ficou em `em_tarefa` apontando para
uma tarefa encerrada: fila parada por apontar para o passado. Volta a `aberta`, com o criterio (1) ja reescrito
acima, para a proxima triagem do planejador.

**O que mudou no custo, e muda a leitura da secao acima:** esta oportunidade declarava que a metade (c) era
"alta em autoridade" porque `REGISTRY.md` vivia em `obsidian/`, "intocavel por qualquer papel do fluxo".
Duas coisas mudaram desde 12/ago: o legado foi renomeado para `legacy/`, e `research/ferramentas/recertificar.js`
(14/ago) tornou barata a edicao que antes derrubava o digest de 84 entidades em `propriedade.md`. Em 21/ago o
`REGISTRY` foi editado tres vezes por ordem do dono, para fechar `RC-C-020`, `RC-C-043` e `RC-C-097`.
**A barreira de autoridade continua de pe — a de custo, nao.** O criterio (2) segue valendo como esta:
escolher entre `C-012` e `C-013` e revisao cientifica, e a tarefa entrega a escolha instruida ao dono.

**Recusada pelo planejador em 2026-08-31** (revertido no mesmo dia — ver parágrafo seguinte).
A fila de tarefas está no teto (22 vivas contra teto de 12, vagas = -10): nenhuma oportunidade
pode virar tarefa nesta rodada. Isso não é julgamento de mérito — a oportunidade passa
razoavelmente bem nas seis perguntas (critério de morte já reescrito e falseável por
`RC-T-033`, sem duplicata, motivo textual específico) —, mas hoje não há vaga para abrir a
tarefa que faltou ser criada desde 21/ago.

**Reclassificada de `recusada` para `aceita` em 2026-08-31**, por auditoria externa: `recusada`
tira a oportunidade da fila triável e do `aferir` (envelhecimento), e o texto acima já diz que
o julgamento é de mérito positivo, só sem vaga — `aceita` é o estado que descreve isso e mantém
a oportunidade viva para a próxima triagem, sem perder o critério de morte já reescrito acima.
