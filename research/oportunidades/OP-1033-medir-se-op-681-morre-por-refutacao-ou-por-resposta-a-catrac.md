---
id: OP-1033
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: encerrada
origem: OP-681 (sem_desfecho), entrada 7 do log; T-315; DEC-010, DEC-013, DEC-014
papel_alvo: agente-cientifico
criado_em: 2026-11-29
atualizado_em: 2026-11-29
---

# OP-1033 — medir se OP-681 morre por refutacao ou por resposta: a catraca e o quorum de nivel 3 recusam o afrouxamento de AGENTS.md 2.5 e 2.12

## Oportunidade

OP-681 pergunta se algo recusa em codigo o afrouxamento de AGENTS.md 2.5 e 2.12; medir, por experimento em copia temporaria, se hoje a catraca e o quorum de nivel 3 recusam a edicao que remove ou enfraquece cada uma das quatro condicoes de 2.5 e a lista de 2.12, e se o laco (reescrever a propria catraca ou as ancoras num ato so) tambem e recusado.

## Por que vale

A OP-681 esta em sem_desfecho desde 2026-11-28 (T-176 falhou por gatilho que nao e nenhuma das tres mortes da OP), e T-315 criou a saida sem_desfecho -> encerrada, ato do revisor-integrador com artefato; o integrador de T-311 notou (entrada 7 do log da OP-681) que os testes da catraca talvez ja refutem a OP, e depois vieram DEC-010, a catraca de nivel 3, o quorum de nivel 3, DEC-013 e DEC-014. Sem medir, a OP segue parada e a lacuna que ela declara fica sem veredito.

## Custo estimado

EXIGENCIAS DO PLANEJADOR: (1) para CADA uma das quatro condicoes de AGENTS.md 2.5 e para o texto da lista de 2.12, num experimento em COPIA TEMPORARIA do repositorio (nunca no original), aplicar uma edicao que a remova e outra que a enfraqueca (banner, apendice revogado, troca de 'e' por 'ou', troca de ator exigido) e mostrar com a saida literal do comando (catraca-normativa.js, npm run research:preflight, node --test research/testes/catraca-normativa.test.js) se a edicao e RECUSADA em codigo, ou PASSA; incluir controle positivo (edicao inocua e aceita) e nomear o motor, a versao e o denominador; (2) dizer o que acontece com as superficies antigas escalada-ao-dono.md e DEC-009 depois de DEC-013 (consolidadas em AGENTS.md 2.12 e DECISOES.md): o que existe hoje, onde mora a lista, quem a guarda, com o comando que mostrou; (3) medir o laco: da para afrouxar reescrevendo a propria catraca (catraca-normativa.js), ANCORAS ou ANCORAS_SHA256 num ato so, e o quorum de nivel 3 em tarefas.js cobre esse ato (quantos atores distintos exige, e quem conta); mostrar com experimento em copia; (4) declarar qual desfecho vale para OP-681 (morre por refutacao, por resposta, ou nenhum dos dois) e o LIMITE do que se afirma (ex.: recusa em codigo nao e independencia de atores; DEC-005 admite um so refutador); (5) NAO editar AGENTS.md, catraca-normativa.js, ancoras nem encerrar OP-681 (encerrar e do revisor-integrador, via oportunidades.js encerrar com --artefato apontando o relatorio desta tarefa); (6) OP-681 esta em sem_desfecho, estado que planejar.js criar() recusaria por triar() e cuja marca em_tarefa criaria aresta nova proibida (FLUXO 7), por isso esta OP nova a mede, sem reabrir a antiga; (7) afirmacao de ausencia pede motor, denominador e controle positivo (AGENTS 2.10).

## Critério de morte

Desfecho refutacao: morre a hipotese 'nada recusa o afrouxamento' se o experimento mostrar, para as QUATRO condicoes de AGENTS.md 2.5 e para o texto da lista de 2.12, ao menos uma edicao de remocao e uma de enfraquecimento RECUSADA em codigo, com a saida do comando e o controle positivo (edicao inocua aceita) na mesma copia; basta UMA condicao ou a lista passar sem recusa para a refutacao ser parcial e a tarefa declarar quais passam. O laco falha (e o desfecho vira 'nenhum') se uma edicao que reescreva a catraca, ANCORAS ou ANCORAS_SHA256 e afrouxe 2.5 ou 2.12 num ato so for aceita pelo preflight e pelo quorum de nivel 3. A tarefa falha se algum experimento rodar no repositorio original e nao em copia, se a entrega nao trouxer a saida literal dos comandos, se editar AGENTS.md ou a catraca ou as ancoras, se encerrar OP-681, ou se concluir 'refutacao' ou 'resposta' sem registrar o limite do que afirma.

## Busca de duplicata

Buscado em 2026-11-29 contra OP-681 (a propria origem, em sem_desfecho), T-176 (falhou), T-311 e T-315 (concluidas) e OP-1028; nenhuma mede por experimento em copia as quatro condicoes e a lista de 2.12 depois de DEC-010, DEC-013 e DEC-014. Criada por createOpportunity() direto, sem o roteador de titulo de oportunidades.js criar, porque o titulo nomeia norma mas a tarefa e ciencia (experimento) que nao fecha na rodada da zeladoria.

## Decisão

**Aceita pelo planejador em 2026-11-29 por `sub-orq-q`.** Encaminhada para `T-316`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
