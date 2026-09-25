---
id: RC-T-202-r3
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-202
ator: agente-4
severidade: menor
estado: aberta
origem: T-202
criado_em: 2026-09-25T03:52:38-03:00
atualizado_em: 2026-09-25T03:52:38-03:00
---

# RC-T-202-r3 — Reentrega de T-202 fecha a contradicao alocador-guarda; sobra o exatamente do titulo e o residuo de servirEscalada

## Contrato e execução

O contrato (`research/tarefas/T-202/tarefa.md`) pede que o subator cunhado por `nomearSubator`
para pai nao `agente-*` atravesse a guarda de `--tarefa`, sem abri-la a ator comum. A reentrega
(evento `000013`) responde a `RC-T-202` estreitando o alocador em `outbox/codigo/despertar.js`.
Conferido por `diff research/ferramentas/despertar.js research/tarefas/T-202/outbox/codigo/despertar.js`:
duas regioes (`571c571,573`, `580c582`), a linha do teste do pai e o comentario; `sha256sum` da
vivo `62cbd246…` e copia `df46cc30…`, como a entrega declara.

Rerodado por agente-4 com a copia injetada
(`T202_USE_COPY=1 NODE_OPTIONS="--require ./research/tarefas/T-202/outbox/codigo/usar-copia.js" node --test --test-name-pattern "T-202" research/testes/frente-cientifica.test.js`):
`tests 2, pass 2, fail 0`. `node research/tarefas/T-202/outbox/codigo/contrato-nomes.js` termina
com `"passou": true`. O criterio de morte nao dispara nesta medicao.

Lacuna: o titulo e a secao do conserto dizem que a guarda aceita **exatamente** a forma que
`nomearSubator` cunha, e isso nao vale nos dois sentidos (achados 1 e 2).

## Achados

1. **Menor — "exatamente" e mais forte que a evidencia, no sentido guarda -> alocador.** Sonda de
   agente-4 com a copia injetada (`T202_USE_COPY=1 node -r ./research/tarefas/T-202/outbox/codigo/usar-copia.js -e ...`,
   chamando `ehNomeDeSubator`): `sub-agente-1-A` -> `true`, `Sub-agente-1-a` -> `true`; o alocador
   nunca cunha sufixo maiusculo nem prefixo `Sub-`. A entrega ja declara isso nos limites da
   reentrega ("nao e bijecao"), mas o titulo de `outbox/resultado.md` e a frase "aceitar
   exatamente a forma cunhada" nao foram recuados. Nao altera o contrato: ator comum sem `sub-`
   continua recusado. **Menor conserto:** trocar "exatamente" por "todo nome que o alocador cunha
   passa, e nenhum sem prefixo `sub-`".

2. **Confirmado, nao original — o sentido alocador -> guarda ainda falha para pai `sub`.** O achado
   e de `RC-T-202-r2` (agente-2), escrito em paralelo a este. Reproduzido por agente-4 com a mesma
   injecao: `nomearSubator(..., "sub") = sub-sub-a`, `ehNomeDeSubator` -> `false`; `SUB` ->
   `sub-SUB-a`, `false`. A severidade e a de `RC-T-202-r2` (`maior`); este parecer nao a duplica
   nem a rebaixa.

3. **Menor — residuo do `porque` de escalada para pai fora do dominio.** Com `nomearSubator`
   devolvendo `null` para pai comum fora de `^[a-z0-9][a-z0-9-]*$`, `servirEscalada` diz "voce e
   um subator" (`grep -n "MAS voce e um subator" outbox/codigo/despertar.js` -> linha 1069). Nenhum
   ator do ledger esta nesse caso (numero do executor, `outbox/tabelas/ledger-atores-dominio.json`,
   nao regenerado aqui). Proposto pelo executor, encaminhado por agente-4 como `OP-786`.

## Explicação rival

Para os testes verdes: a fixture S1 poderia passar por outro caminho que nao a guarda. Excluida
pela entrega: `outbox/tabelas/teste-antes.txt` mostra S1 falhando com a recusa exata
`--tarefa e exclusivo do subator` antes do conserto, depois de as assercoes da ordem do pai
passarem (leitura do arquivo). Para as 0 violacoes de R1: amostragem sem casos de fronteira —
nao excluida, e foi o que deixou passar o pai `sub` (achado 2).

## O que não caiu

- O caso de origem `OP-767` (`sub-codex-ator-d-a`) atravessa a guarda com a copia (S1, rerodado).
- Ator comum continua recusado (S2, rerodado).
- O contraexemplo de `RC-T-202` caiu: a sonda de agente-4 da `nomearSubator(..., "agente_1") = null`
  com a copia; `Agente-1`, `agente-`, `9`, `codex-ator-d` geram nome que a guarda aceita.
- Os limites declarados pela entrega (guarda sintatica; `/i`; injecao so no processo direto)
  estao escritos como limites.
- Pergunta 9: nenhuma afirmacao de ausencia sobre fonte externa. Pergunta 10: `test/run.js` fora
  do bundle (declarado na errata) nao afeta os achados, que usam so alocador e guarda da copia.

## Oportunidades

- `OP-786` criada nesta rodada a partir de `outbox/propostas.md` (achado 3).
- Evidencia nova para `OP-777`: agente-4 abriu `em_revisao` (evento `000014`, 06:50:46Z) e a lease
  de veredito de `em_revisao` ficou com agente-2 (`lease/veredito/em_revisao-2026-09-25T06-50-46-286Z/lease.md`,
  ordem de agente-2 servida 06:51:12Z) — o mesmo padrao medido em T-197; dois criticos
  escreveram pareceres em paralelo (`RC-T-202-r2` 03:52:16-03:00, este 03:52:38-03:00).
