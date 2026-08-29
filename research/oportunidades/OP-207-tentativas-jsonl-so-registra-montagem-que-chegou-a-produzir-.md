---
id: OP-207
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-052, proposta 4 do executor agente-3, confirmada por agente-1 em RC-T-052
papel_alvo: revisor-integrador
criado_em: 2026-08-19
medido_em:
  - research/ferramentas/tarefas.js@6b169d230933
atualizado_em: 2026-08-27
---

# OP-207 — tentativas.jsonl so registra montagem que chegou a produzir bundle, e o portao de separacao le so ele: a tentativa de agente-3 em T-052 nao aparece e a separacao ficou correta por ausencia de registro

## Oportunidade

`agente-3` transicionou `T-052` de `contexto_pendente` para `montando_contexto` (evento `000003`) e a bloqueou em seguida (evento `000004`). O `tentativas.jsonl` da tarefa contem **uma unica linha**, `{"ator":"agente-1","estado":"montando_contexto"}` — a tentativa de `agente-3` nao aparece, porque a montagem nao chegou a produzir bundle. O portao de separacao le so esse ledger.

> Proposta pelo executor `agente-3` na `outbox/` de `T-052`; confirmada e encaminhada por `agente-1` no papel de `revisor-critico` (`RC-T-052`). O texto do *porque* e do executor; a conferencia do ledger e do revisor.

## Por que vale

Em 2026-08-19 o mesmo `agente-3` recebeu a ordem de **executar** `T-052` e o portao `SEPARACAO_VIOLADA` nao disparou.

**Neste caso concreto o resultado esta certo**, e o revisor confirmou lendo os eventos `000003` a `000009`: o bundle executado foi montado por `agente-1` (evento `000007`), e `agente-3` nao executou dentro de contexto que montou, porque a tentativa dele nao produziu contexto nenhum. Mas **o portao chegou a esse resultado por ausencia de registro, nao por medicao**: se `agente-3` tivesse concluido a montagem e depois a desfeito, ou se uma montagem parcial deixasse arquivos no bundle, o ledger leria exatamente a mesma coisa.

O que se perde ao nao fazer: a separacao de atores — que `DESPERTAR.md` secao 1 chama de *o que sustenta os papeis* — fica dependendo de a tentativa anterior ter **falhado cedo o bastante**. Isso e uma propriedade do acaso, nao do fluxo.

## Custo estimado

Baixo. Gravar a tentativa no momento em que o ator **entra** em `montando_contexto`, e nao quando o bundle fecha; ou fazer o portao ler `eventos/*.md` (que registram as duas transicoes de `agente-3`) em vez do ledger derivado. A segunda saida nao muda formato de arquivo nenhum.

## Critério de morte

Ler `research/ferramentas/tarefas.js`, funcao `exigirSeparacao`. Se ela ja consultar `eventos/` alem de `tentativas.jsonl`, o portao mede e nao infere, e este registro e leitura errada. Igualmente morre se `tentativas.jsonl` for gravado na entrada do estado — bastando entao mostrar uma tarefa onde a montagem abortada aparece no ledger.

## Busca de duplicata

Rodado `grep -ril "tentativas.jsonl" research/oportunidades/*.md` e `grep -ril "separacao" research/oportunidades/*.md`. A mais proxima e `OP-125` (*critico igual a montador: divergencia entre o papel, o DESPERTAR e o codigo*), que mede **qual combinacao de papeis e permitida**; esta mede **se o ledger que o portao le registra o que precisa registrar**. `OP-030` mede que `--reservar` transiciona sem conferir o artefato do papel. `OP-083` mede roteacao de ordem. Nenhuma mede a completude do ledger de tentativas. Nenhuma duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
