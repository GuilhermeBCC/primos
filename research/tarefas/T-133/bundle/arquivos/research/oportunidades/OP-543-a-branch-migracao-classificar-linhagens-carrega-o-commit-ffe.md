---
id: OP-543
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: recusada
origem: T-133
papel_alvo: revisor-integrador
criado_em: 2026-08-31
atualizado_em: 2026-09-24
---

# OP-543 — a branch migracao/classificar-linhagens carrega o commit ffed4303 que classifica 547 linhagens, posterior a entrega de T-133 e anterior a revisao do achado que o motiva

## Oportunidade

A `tarefa.md` de T-133 manda que o trabalho fique na branch e *"a entrega volta por merge"*.
A branch hoje carrega, **depois** do commit da entrega, um segundo commit que classifica as
547 linhagens — o ato que T-133 proibiu em duas linhas. Quem for integrar precisa saber que
o merge da entrega e o merge da classificação são o mesmo merge, e decidir isso de propósito.

## Por que vale

Estado medido em 2026-08-31 na branch `migracao/classificar-linhagens`:

| commit | o que faz |
|---|---|
| `3c7686f1` | **T-133**: bundle + outbox. Toca somente `research/tarefas/T-133/`. Nenhum documento classificado |
| `ffed4303` | *"Insere classificação proposta nas 547 linhagens (preparada+validada), sem rodar nada"* — **1096 arquivos, 7222 inserções** |
| `ac6eac7e` | autocommit |

A §7 da entrega diz *"Não classifiquei nenhum documento"*, e **isso é verdade** para o commit
de T-133 — conferido, `3c7686f1` não sai da pasta da tarefa. O ramo (b) do critério de morte
(*"CLASSIFICAÇÃO INVENTADA"*) não disparou, e `RC-T-133` registra isso a favor da entrega.

Três coisas ficam para o integrador, e nenhuma é achado de mérito de T-133:

1. **O merge não separa os dois.** A `tarefa.md` diz *"não classificar"*, *"o produto é o
   número e a regra, não os campos preenchidos"*. Integrar a entrega pelo caminho que a
   própria tarefa prescreve traz junto 1096 arquivos classificados;
2. **A ordem de operações inverteu.** A mensagem de `ffed4303` diz que a classificação
   *"desbloqueia o achado de T-133 (0/374 classificáveis pela regra estrita)"*. Mas
   `RC-T-133` é **bloqueante**, e derruba a base desse achado: o censo lê errado a saída do
   próprio scanner — *"ambos = 0"* são 11, *"declaram nada"* são 248 e não 351, e a faixa de
   sinal mecânico tem 115 documentos e não 23. A classificação foi inserida contra um número
   que a revisão não sustenta;
3. **Ela é declaradamente proposta, não decidida.** A própria mensagem diz que a
   classificação é *"PROPOSTA, marcada como pendente de confirmação do revisor"*, citando
   `migracao-entidade.md`. Isso é a favor dela — não promove nada —, e é justamente por isso
   que o veredito de quem confirma deveria vir depois da revisão do censo, não antes.

Registro, e não acusação: `ffed4303` é ordem direta do dono via `/goal`, com trilha própria e
mensagem que declara o que fez e o que não fez. O que não existe é o encontro entre essa
trilha e a de T-133.

## Custo estimado

Nenhum de código. É uma decisão de integração: separar os dois merges, ou integrar juntos com
a divergência declarada por escrito.

## Critério de morte

Não se aplica — é registro para quem integrar.

## Busca de duplicata

Buscado em `oportunidades.js listar --papel-alvo revisor-integrador --estado aberta` e na
lista servida na ordem de `agente-2` em 2026-08-31. `OP-159` é sobre consertos de `RC-T-051`
que fecham não aplicados — parente no tema *"o texto afirma um estado que o artefato não
tem"*, mas de outra tarefa e outro artefato. Nenhuma duplicata encontrada.

## Decisão

**Recusada pelo planejador em 2026-09-24 por `planejador-g1`**. O dono pode reverter.

**Motivo: a premissa não reproduz mais.** A OP pede ao integrador decidir se o commit `ffed4303` da branch `migracao/classificar-linhagens` entra junto ou separado da entrega de `T-133`. `git merge-base --is-ancestor ffed4303 HEAD` e `git merge-base --is-ancestor 0867f6fa HEAD` saem ambos com código 0 (rodados por `planejador-g1` em 2026-09-24): os dois já estão em `main`, integrados juntos. É o que `OP-600` (`aceita`, registro) mediu em 2026-09-04; o que sobra — declarar por escrito a divergência que o merge não declarou — está em `OP-600`, e não aqui.

**Aceita em 2026-09-01.** Achado correto e reconfirmado nesta rodada: `git log --oneline
migracao/classificar-linhagens` continua mostrando `ffed4303` depois de `3c7686f1` (T-133), e
`RC-T-133` segue `estado: aberta`/bloqueante (achados 1-4, contagens do censo). Bloqueado por
algo real e fora do meu alcance: decidir COMO integrar essa branch — separar os dois merges ou
integrá-los juntos com a divergência declarada — é ato de `revisor-integrador`/dono sobre
histórico de `git` e sobre uma classificação marcada como proposta pendente de confirmação
(`migracao-entidade.md`); não é conserto de arquivo `.md` isolado nem coisa que um executor
decida por conta própria no meio de uma rodada de fila. Fica exatamente como a OP pede: registro
para quem for integrar, com os três pontos já nomeados (merge não separa os dois; ordem de
operações inverteu — classificação citou um número que `RC-T-133` desmente; classificação é
declaradamente proposta, não decidida).
