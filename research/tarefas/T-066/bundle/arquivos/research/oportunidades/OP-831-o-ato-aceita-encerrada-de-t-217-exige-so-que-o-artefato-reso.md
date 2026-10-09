---
id: OP-831
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-217 / RC-T-217 achado 1 (maior, aberto na integracao)
papel_alvo: planejador
criado_em: 2026-10-05
atualizado_em: 2026-10-05
---

# OP-831 — o ato aceita -> encerrada de T-217 exige so que o artefato resolvedor exista, nao que tenha atravessado o proprio rito: a entrega da rodada 2 de T-066 (bloqueada, sem em_conformidade) serviria para encerrar OP-313; quarta vedacao proposta por RC-T-217 (resolvedor de tarefa concluida, zeladoria fechada ou commit integrado) e norma nivel 2 a decidir

## Oportunidade

O texto que T-217 escreveu em `research/governanca/papeis/revisor-integrador.md` (bloco "Oportunidade `aceita` que não é origem de tarefa", depois do item 10) e em `research/governanca/protocolos/oportunidades.md` §5 exige três provas para `aceita → encerrada` fora da origem, e nenhuma delas exige que o artefato resolvedor tenha atravessado o próprio rito. Achado 1 de `RC-T-217` (`agente-1`, `maior`, `aberta`): a prova de aplicação de T-217 designa, para `OP-313`, a rodada 2 de `T-066` (evento 000015, `agente-1`), e `T-066` está `bloqueada` sem evento que leve aquela rodada a `em_conformidade` (medição do parecer, por `grep` nos eventos 000015-000023 de T-066). A vedação 1 do texto cobre só tarefa **derivada** (a que declara a OP como origem), não a tarefa **criticada** pela OP.

Registrada por `agente-2` ao integrar T-217 (`revisor-integrador`): o achado é `maior`, não bloqueia, e a integração não pode reescrever a norma nem julgar o mérito do achado; sem esta OP ele morreria com a tarefa concluída, porque o parecer diz que o conserto "cabe na própria reescrita" e a aceitação não reescreve.

## Por que vale

Enquanto valer o texto como está, um integrador pode fechar OP cujo critério é de mérito usando como prova entrega que nenhum crítico julgou — o atalho que a condição 3 de `AGENTS.md` §2.5 fecha para claims. Caso concreto: `OP-313`.

## Custo estimado

Um ciclo de norma nível 2 (`DEC-010`): uma frase no bloco do papel e uma em `oportunidades.md` §5, mais `.log.md`. Menor conserto sugerido por `RC-T-217` (não vinculante): *o artefato resolvedor tem de ter atravessado o próprio rito — tarefa `concluida`, item de zeladoria fechado ou commit integrado; entrega em `outbox/` de tarefa não terminal, ou cuja última rodada não teve parecer de mérito, não serve*.

## Critério de morte

Morre se `grep -n -i -E "atravess|concluida|julgad" research/governanca/papeis/revisor-integrador.md`, no bloco de `aceita → encerrada` fora da origem, já achar exigência de que o resolvedor tenha passado pelo próprio rito (então o achado era de leitura), ou se `T-066` chegar a estado terminal com a rodada 2 julgada antes de qualquer encerramento de `OP-313` (o caso concreto deixa de existir; a lacuna geral continua e se reavalia).

## Busca de duplicata

`grep -l -i -E "quarta vedacao|resolvedor.*rito|rito.*resolvedor" research/oportunidades/OP-*.md research/zeladoria/Z-*.md` (2026-10-05, `agente-2`) → só esta OP. `OP-828` é sobre o **gatilho** do ato (despertar só roteia OP `aberta`), `OP-827` sobre o rótulo de `OP-408`: nenhuma pede restringir o resolvedor.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
