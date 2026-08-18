---
id: OP-142
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-056 (agente-3, montador-contexto)
papel_alvo: planejador
criado_em: 2026-08-17
atualizado_em: 2026-08-17
---

# OP-142 — propor.js confirmar descarta as linhas de continuacao dos campos da proposta: T-056 nasceu com objetivo de 78 dos 337 B e criterio de morte de 86 dos 403 B, ambos cortados no meio da frase

## Oportunidade

**Duplicata de `OP-138`.** Este documento nao abre eixo novo: mede, numa segunda tarefa, o
mesmo defeito que `OP-138` ja descreve em `research/ferramentas/propor.js`, funcao `ler` —
o campo de proposta e casado por `/^-\s*([a-z_]+)\s*:\s*(.+)$/i` linha a linha, e toda linha
de continuacao e descartada em silencio.

Foi criado antes da busca de duplicata, por erro do montador de `T-056`, e esta **encerrado**
no mesmo turno. A medicao abaixo fica registrada porque corrobora `OP-138` numa tarefa
diferente da que o originou, e o corroborante nao existia la.

## Por que vale

**Medido em 2026-08-17**, sobre `research/tarefas/T-043/outbox/propostas.md` (bloco
`### tarefa: medir se o teto de precisao de 9.49e7...`) contra
`research/tarefas/T-056/tarefa.md`, que `propor.js confirmar` criou dele:

| campo | linhas na proposta | bytes na proposta | bytes em `T-056/tarefa.md` | fracao entregue |
|---|--:|--:|--:|--:|
| `objetivo` | 4 | 337 | 78 | **23%** |
| `morte` | 5 | 403 | 86 | **21%** |
| `porque` | 8 | 668 | 83 | **12%** |

O corte cai no meio da frase nos tres. O `objetivo` de `T-056` termina em
*"foram computadas a `X = 10^8` sobre"* — a preposicao e a ultima palavra. O
`criterio_de_morte` termina em *"medir o tipo usado na multiplicacao modular. Se"*, e o `Se`
que abre a condicao de falseamento e a ultima palavra que sobrevive: as quatro saidas que a
proposta enumera (`inteiro de 64 bits`, `__int128`, `Montgomery`, `qualquer aritmetica exata`,
mais a contagem zero de primos na faixa) **nao chegam a tarefa**.

Isto e o segundo caso medido, depois do de `T-058` em `OP-138`, e o padrao e o mesmo:
o campo que o fluxo inteiro existe para proteger — o criterio de morte — e o que perde a
clausula que o torna falseavel.

## Custo estimado

Nenhum aqui: o conserto e o de `OP-138`. O custo desta duplicata foi um ID gasto.

## Critério de morte

Herdado de `OP-138`: se um campo `- morte:` escrito em varias linhas produzir
`criterio_de_morte` completo na `tarefa.md` criada, o achado morre — nas duas.

## Busca de duplicata

Feita **depois** da criacao, e foi ela que encontrou o problema. Busca:
`grep -il "propor.js|trunc" research/oportunidades/OP-*.md`, 21 documentos lidos por titulo.

- `OP-138` — **mesma causa, mesma funcao, mesmo efeito**. Duplicata exata. Este documento
  encerra em favor dela;
- `OP-046` (`section()` de `montar-contexto.js` truncando `Instrucoes` na flag `m`),
  `OP-043` (`instrucoes.md` de 347 B), `OP-075` e `OP-094` (`preparar-linhagem.js`) — mesma
  familia de sintoma, ferramentas e trechos de codigo diferentes; nao sao duplicata de
  `OP-138` nem desta;
- `OP-067` — tambem em `propor.js`, mas no `tipo` do bloco, nao no corte de linha.

## Decisão

`encerrada` em 2026-08-17 pelo montador-contexto de `T-056`, por duplicata de `OP-138`.
O achado vive em `OP-138`; o conserto e de la.
