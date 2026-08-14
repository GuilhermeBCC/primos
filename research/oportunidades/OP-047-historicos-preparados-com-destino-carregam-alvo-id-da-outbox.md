---
id: OP-047
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-023
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-047 — historicos preparados com --destino carregam alvo/id da outbox e preparar-linhagem.js aplicar os copia sem reescrever

## Oportunidade

Na rota `--destino` (`OP-017` rota a), `createHistory` deriva `alvo` e `id` do caminho que
recebe — que é o da `outbox/` da tarefa — e `preparar-linhagem.js aplicar` copia o `.log.md`
para o canônico **sem reescrever nenhum dos dois**, de modo que o histórico integrado aponta
para um caminho transitório que deixa de existir assim que a tarefa fecha.

## Por que vale

Medido em T-023 (parecer de mérito, `agente-2`). Os 3 históricos preparados carregam

    alvo: research/tarefas/T-023/outbox/linhagens/lgb/LGB-gaitsgory-conexao.md
    id:   research.historico.tarefas-t-023-outbox-linhagens-lgb-lgb-gaitsgory-conexao

`historico.js:66,70` monta `id` e `alvo` a partir do destino recebido, e
`preparar-linhagem.js:259` faz `fs.copyFileSync(logOrigem, ...)` puro no ato de aplicar.

As **7 linhagens já na superfície canônica** (`ccl`, `ctb`, `ipr`, `mer`, `prp`, `psq`, `shd`)
têm `alvo` apontando para o próprio documento em `research/linhagens/<pfx>/` — foram preparadas
direto no canônico, antes da rota `--destino`, e por isso o defeito nunca apareceu. Integrar
T-023 como está grava os **três primeiros históricos do repositório cujo `alvo` aponta para
caminho inexistente**, e o protocolo de histórico de arquivo perde o elo que o sustenta: quem
audita `research/linhagens/lgb/` não consegue voltar do histórico ao documento.

Não fazer propaga o erro por todas as migrações de linhagem restantes, que são obrigadas a usar
`--destino` justamente para não escrever fora da outbox — ou seja, **a rota correta é a que
produz o defeito**.

## Custo estimado

Baixo. Reescrever `id` e `alvo` no `.log.md` durante o `aplicar` (o destino canônico já é
conhecido ali, é `m.destino`), ou regerar o histórico no destino em vez de copiá-lo. Encarece
se a correção tentar preservar entradas antigas de um histórico que já exista no destino: aí a
regra append-only obriga a mesclar, não sobrescrever.

## Critério de morte

Preparar uma linhagem com `--destino` numa outbox, aplicar, e ler os `.log.md` integrados. Se
qualquer um ainda trouxer `alvo` ou `id` nomeando `research/tarefas/`, o conserto falhou. Se o
`aplicar` passar a **perder entrada** de histórico preexistente no destino, também falhou.

## Busca de duplicata

Buscada a fila por `preparar-linhagem`, `historico`, `alvo` e `aplicar`. `OP-017` trata da
fronteira de escrita e das duas rotas da ferramenta, e é o que **criou** esta rota — mas não
mede o efeito no histórico. `OP-040` trata do portão de digest de 16 hex no `aplicar`, outro
eixo do mesmo comando. `OP-039` trata do transcritor de declaração. Nenhuma cobre `alvo`/`id`
do histórico.

## Decisão

**Consertada em 2026-08-14.** `aplicar` reescreve `alvo` e `id` do `.log.md` para o destino
canonico antes de gravar, em vez de copiar o arquivo como esta.

`createHistory` deriva os dois do caminho que recebe, e na rota `--destino` esse caminho e a
`outbox/` da tarefa — que deixa de existir quando ela fecha. O historico integrado ficava
apontando para o vazio, e `validateHistories` compara `alvo` com o arquivo ao lado.
