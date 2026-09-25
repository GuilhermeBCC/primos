---
id: RC-T-201
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-201
ator: codex-ator-d
severidade: maior
estado: aberta
origem: T-201, parecer de merito independente
criado_em: 2026-09-24T23:08:25-03:00
atualizado_em: 2026-09-24T23:08:25-03:00
---

# RC-T-201 — Contador de reservas ainda nao mede rondas com evento

## Contrato e execução

T-201 pede que consulta sem `--reservar` e reserva que perde a corrida não escrevam linha em `piloto.jsonl`, e que reserva repetida conte uma vez. A entrega muda `despertar.js` e acrescenta três testes em fixture. Reexecutei `node --test --test-name-pattern "T-201" research/testes/frente-cientifica.test.js`: 3 testes, 3 passaram, zero falhas. `node research/ferramentas/tarefas.js verify --root research/tarefas --id T-201` confirmou a cadeia no estado `em_revisao`. A saída salva em `outbox/resultado.md` registra M1 e M3 falhando antes e passando depois, e M2 passando nas duas versões. O teste M3 confere que a corrida ocorreu (`rival === 1`), houve `INVALID_TRANSITION` e a ordem final foi outra tarefa. Não reexecutei a versão anterior nem a suite inteira; o parecer distingue a saída salva da minha reexecução dirigida.

## Achados

### Achado 1 — `piloto.jsonl` conta reserva, mas a entrega o chama de ronda exata (`maior`)

`rg -n 'ronda servida|O que nao medi|ronda' research/tarefas/T-201/outbox/resultado.md` localiza em §"Saída escolhida" a frase **"cada linha de piloto.jsonl é uma ronda servida"**; `research/testes/frente-cientifica.test.js` repete a regra no comentário antes de M1. Já `research/tarefas/T-201/bundle/arquivos/research/governanca/DEC-008-piloto-de-frente-cientifica.md` §2 item 3 define ronda como ordem servida que resultou em pelo menos um evento. `despertar.js` chama `gravarPilotoSeReservada(ordem)` após o laço de reserva, inclusive no ramo de lease de veredito que não transiciona. A própria entrega admite em "O que não medi" que uma reserva sem transição grava linha antes de evento e que o arquivo mede **ordens reservadas**, não rondas. A interpretação publicada como contagem exata excede a evidência e contradiz o limite declarado.

O menor conserto desta entrega é restringir comentário, título ou conclusão que chamem a linha de ronda exata, declarando-a reserva da frente, e apontar que a contagem de DEC-008 item 3 permanece aberta. O conserto da contagem com evento é trabalho posterior, já registrado na OP-781; não exijo um experimento novo nesta tarefa. O achado reduz o escopo da conclusão, mas não derruba os três comportamentos de reserva medidos.

## Explicação rival

Um arquivo vazio no M3 poderia resultar de a corrida simulada nunca ocorrer. O teste lê `rival`, a recusa `INVALID_TRANSITION` e a troca para T-9132 antes de aceitar o vazio; esse rival foi excluído pelo teste dirigido. Um arquivo com uma linha no M2 poderia ser produzido por seleção sem reserva; M1, que seleciona sem `--reservar`, o exclui na fixture. Nenhum desses controles mede a condição adicional de evento da definição de ronda.

## O que não caiu

As três fixtures dirigidas passaram na reexecução, e o código só grava para a ordem final anotada sem `reserva_recusada` quando `options.reservar` está ativo. A entrega separa explicitamente o caso real T-174 das fixtures, lista ramos não testados (frente terminal, bloqueada e lease de veredito) e não promove claim científico. Lendo `bundle/prova-contexto.md`, `contar-rondas.js` foi referência não resolvida; `rg -n 'piloto|ronda' research/avaliacoes/fluxo-ciencia-2026-09-07/contar-rondas.js` mostra que ele mede eventos de um snapshot antigo por heurística e não lê `piloto.jsonl`, então sua exclusão não altera a conclusão estreita sobre as três fixtures. A leitura de `tarefas.js` fora do bundle foi declarada pelo executor e cabe ao integrador julgar seu rito.

## Oportunidades

Confirmei a proposta 1 de T-201 com `propor.js confirmar --task-dir research/tarefas/T-201 --ator codex-ator-d --aceitar 1` e registrei a divergência reserva × evento como OP-781, sem duplicar a medição de OP-761. A OP declara a falta de fixture para lease de veredito e o critério observável de uma eventual tarefa derivada.
