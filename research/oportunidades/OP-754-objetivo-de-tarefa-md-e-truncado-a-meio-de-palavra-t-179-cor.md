---
id: OP-754
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-179 (montagem por agente-1)
papel_alvo: diretor
criado_em: 2026-09-17
atualizado_em: 2026-09-25
---

# OP-754 — objetivo de tarefa.md e truncado a meio de palavra: T-179 corta o enunciado falseavel em 'a pa', a ferramenta que gerou a tarefa perde o resto da medicao

## Oportunidade

**Enunciado falseável:** `research/ferramentas/planejar.js:371` grava o campo `objective` da
tarefa criada como `(op.oportunidade || op.titulo).split(/\r?\n/).join(" ").slice(0, 400)` —
um corte cego em 400 caracteres, sem checar limite de palavra e sem marcar a truncagem (nenhum
`...` ou aviso). Falsifica-se mostrando uma tarefa cujo `## Objetivo` termina em meio de
palavra sem indicação de corte. Medido em `research/tarefas/T-179/tarefa.md`:

```
node -e "const t=require('fs').readFileSync('research/tarefas/T-179/tarefa.md','utf8'); console.log(JSON.stringify(t.match(/## Objetivo\n\n([\s\S]*?)\n\n## Instrucoes/)[1]))"
# "...um registro que um terceiro consiga verificar sem acesso a esta máquina.  **Medido em 2026-09-09, a pa"
```

O enunciado termina em `"a pa"` — a oportunidade de origem (`OP-694`) continua com
`"a partir da raiz do repositório:"` e mais quatro comandos medidos, todos perdidos no corte.

## Por que vale

Quem executa a tarefa (etapa 1 do `agente-cientifico`) lê `tarefa.md` como o objetivo
congelado; se o bundle não incluir a oportunidade de origem por outra via, a medição que
sustenta o enunciado falseável desaparece sem deixar rastro de que foi cortada — o executor não
sabe que há mais texto, porque não há reticências nem nota. Nesta montagem (T-179) o dano foi
contido porque a oportunidade de origem (`OP-694`) entrou no bundle por linha manual, mas isso
dependeu do montador notar a citação em prosa; `montar-contexto.js plan` não segue path em
prosa (só `[[wikilink]]`), então o texto cortado é a via **padrão** de chegar ao executor.

## Custo estimado

**Pequeno.** Trocar `.slice(0, 400)` por um corte que para em limite de palavra e acrescenta
marcador (`"…"` ou `"[cortado, ver oportunidade de origem]"`) quando `length > 400`. Não muda
formato do documento nem exige migração do que já existe.

## Critério de morte

A tarefa derivada falha se, depois do conserto, uma nova tarefa criada a partir de uma
oportunidade com `## Oportunidade` acima de 400 caracteres continuar produzindo `## Objetivo`
sem nenhum marcador de corte, ou se o corte novo quebrar no meio de uma palavra em pelo menos
um caso de teste sintético com um espaço posicionado deliberadamente perto do caractere 400.

## Busca de duplicata

Buscado em 2026-09-17: `grep -rli "planejar.js:371\|slice(0, 400)\|objective.*400" research/oportunidades/OP-*.md | grep -v '\.log\.md'` não retornou nenhuma oportunidade viva sobre este corte especificamente (retornou só esta, `OP-754`).

## Decisão

**Aceita pelo planejador em 2026-09-24 por `planejador-g1`.** Encaminhada para `T-206`.

Premissa reconferida por `grep -n "slice(0, 400)" research/ferramentas/planejar.js` → linha 371, 2026-09-24. Classe 2. Esta tarefa foi criada por `planejador-g1` à mão (não por `planejar.js criar`), então o objetivo dela não passa pelo corte.

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. O conserto é local a `criar()` em `research/ferramentas/planejar.js`: cortar em limite de palavra e marcar o corte. Esta rodada contornou o defeito escrevendo objetivos com menos de 400 caracteres nas tarefas criadas diretamente.

Seis perguntas: (1) vivo: a OP cita o `.slice(0, 400)`, e o `grep` da linha confirma o padrão; (2) morte observável com caso sintético; (3) código existe; (4) sem duplicata; (5) conserto nomeado; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
