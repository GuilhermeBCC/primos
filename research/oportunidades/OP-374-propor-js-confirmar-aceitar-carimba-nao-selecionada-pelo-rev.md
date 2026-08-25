---
id: OP-374
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: recusada
origem: T-106
papel_alvo: revisor-critico
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# OP-374 — propor.js confirmar --aceitar carimba 'nao selecionada pelo revisor' em proposta de OPORTUNIDADE omitida da lista, indistinguivel de recusa de merito, e re-rodar para corrigir duplicaria a tarefa ja criada

## Oportunidade

`propor.js confirmar --aceitar <lista>` testa a lista ANTES do tipo da proposta, entao uma proposta de **oportunidade** omitida da lista fica gravada como `recusada: nao selecionada pelo revisor` — o mesmo carimbo de uma recusa de merito — em vez do encaminhamento `encaminhar por 'oportunidades.js criar'` que o proprio codigo escreveria sem `--aceitar`.

## Por que vale

**Medido nesta rodada**, em `research/tarefas/T-106`, por `agente-1` no papel de `revisor-critico`:

- `research/ferramentas/propor.js`, funcao `confirmar`, laco sobre as propostas: a guarda `if (aceitas.size && !aceitas.has(marca)) { ...recusadas.push({motivo: "nao selecionada pelo revisor"}); continue; }` vem **antes** de `if (p.tipo === "tarefa")`. O ramo `else`, que grava `encaminhar por 'oportunidades.js criar'`, so e alcancado quando a proposta passa a lista;
- executado: `propor.js confirmar --task-dir research/tarefas/T-106 --ator agente-1 --aceitar 2`. Saida: `criada T-107`, `recusada 1 (...): nao selecionada pelo revisor`, **`recusada 3 (...): nao selecionada pelo revisor`** — sendo a 3 um bloco `### oportunidade:` que eu de fato encaminhei, e que virou `OP-373`;
- `registrarDecisao` grava esse texto no proprio `outbox/propostas.md`, que e o registro duravel que o `revisor-integrador` le.

**Ganho concreto:** o registro passa a distinguir *recusei o merito* de *encaminhei por outro canal*, que sao decisoes opostas com o mesmo carimbo hoje.

**O que se perde ao nao fazer:** `propostas.md` de T-106 afirma que `agente-1` recusou a proposta 3, e o que aconteceu foi o contrario — ela virou `OP-373`. Quem auditar a cadeia le a negativa e nao a oportunidade.

**Por que nao corrigi re-rodando:** `confirmar` nao e idempotente. `--aceitar 2,3` re-executaria `createTask` sobre a proposta 2 e criaria uma **segunda** tarefa duplicando `T-107`. A correcao ficou no corpo de `RC-T-106` e de `OP-373`, e nao no arquivo — que e exatamente o transporte a mao que `DESPERTAR.md` secao 2 diz que nao fecha o ciclo.

## Custo estimado

Muito baixo: mover a guarda de `--aceitar` para depois do teste de tipo, ou fazer o ramo de oportunidade/lab ignorar `--aceitar` (o encaminhamento nao cria nada na fila, entao seleciona-lo nunca foi decisao de admissao). ~3 linhas em `research/ferramentas/propor.js`. O que a encarece e a idempotencia ausente, que impede corrigir registro ja gravado.

## Critério de morte

Rodar `confirmar --aceitar` numa outbox com um bloco `### tarefa:` e um `### oportunidade:`, selecionando so a tarefa. Se `propostas.md` gravar para a oportunidade um motivo que a distinga de recusa de merito, o defeito caiu. Se continuar gravando `nao selecionada pelo revisor`, ou se a correcao passar a criar a oportunidade automaticamente (dual-write que `confirmar` proibe de proposito no comentario do proprio ramo `else`), a tarefa derivada falhou.

## Busca de duplicata

Buscado na fila por `propor.js`, `confirmar`, `--aceitar` e `propostas.md`. Encontradas e conferidas: `OP-138` (regex de UMA linha em `ler`, trunca campo no newline — outro defeito, outra funcao), `OP-212` (`confirmar` carimba `agente-cientifico`/`pesquisa`/`prioridade 3` em toda tarefa criada — sobre a tarefa criada, nao sobre a recusada), `OP-291` (`propostas.md` nao tem campo `classe`), `OP-067` (canal do cabecalho vencendo o campo `- tipo:`, ja consertado no codigo lido). **Nenhuma cobre o carimbo da recusa.** Nao e duplicata.

## Decisão

**Recusada em 2026-08-25 por duplicata semantica de `OP-215`.** `OP-150` e `OP-368` ja
haviam sido recusadas pela mesma identidade: o filtro `--aceitar` corre antes do despacho
por canal e grava oportunidade encaminhada como `nao selecionada`. A ocorrencia de `T-106`
acrescenta evidencia, mas nao pede outra tarefa nem outro conserto.
