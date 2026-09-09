---
id: OP-696
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aberta
origem: OP-691 recusada em 2026-09-09 pelo planejador sub-arquiteto-a; fatia 1 de 2 (ambiente)
papel_alvo: planejador
criado_em: 2026-09-09
atualizado_em: 2026-09-09
---

# OP-696 — ambiente Lean 4 e Mathlib nesta maquina: lake build de um projeto minimo passa ou nao passa, e sem isso nenhuma prova verificada por maquina e produzivel (fatia 1 de OP-691)

## Oportunidade

**Enunciado falseável:** nesta máquina, um projeto Lean 4 mínimo com dependência de Mathlib
completa `lake build` (com `lake exe cache get` antes) e verifica **um teorema trivial** com zero
`sorry`. Falsifica-se se, ao fim de uma tarefa de plataforma inteira, o `lake build` não
completar — e aí a resposta é tão útil quanto a outra: "Lean não é atingível neste ambiente",
por escrito, com o erro.

É a **fatia 1** da `OP-691`, recusada em 2026-09-09 pelo planejador (`planejador.md` §2,
perguntas 3 e 6: instrumento inexistente e contrato que não cabe num ciclo). A `## Decisão`
dela nomeia a reabertura em três partes; esta é a parte **sem matemática**. O único teorema do
piloto é trivial (um lema de Mathlib reexportado, ou `2 + 2 = 4`) — provar `c3` é `OP-697`, e
misturar as duas é o erro que `OP-691` cometeu.

**Medido em 2026-09-09:**

```sh
which lean lake elan
# nenhum dos três no PATH (Windows 11)
```

É `passivo-cientifico`: o acervo não consegue produzir prova verificada por máquina, e isso é
o registro de pesquisa fino num eixo — não é defeito de ferramenta do fluxo.

## Por que vale

**Alinhamento à diretriz 1 (`DEC-009` §7):** `DEC-011` §4 L1 mede que nenhum dos 76 claims é
verificado por máquina, e que a condição 1 de `AGENTS.md` §2.5 admite *"prova formal completa"*
sem que ninguém a use nessa forma. Toda prova mecanizada do projeto — `OP-697` primeiro —
depende deste ambiente existir. O planejador recusou `OP-691` exatamente por isto (pergunta 3:
"artefato existe ou é produzível?" — não). Fazer esta fatia **sozinha e primeiro** é o que torna
`OP-697` aceitável na triagem: ela nasce com `artefato: ausente` e passa a `pronto` quando esta
encerra.

**O que se perde ao não fazer:** `OP-697` fica na classe 4 da triagem (pesquisa sem artefato)
indefinidamente, e a lição L1 de `DEC-011` fica como prosa.

## Custo estimado

**Uma tarefa de plataforma.** Instalar `elan`, fixar a toolchain por `lean-toolchain`, `lake new`,
`require mathlib`, `lake exe cache get`, `lake build`. O que o torna caro: Windows (caminhos,
cache, antivírus), o cache de Mathlib (gigabytes, precisa de rede), e nenhum ator do fluxo ter
trilha de Lean registrada. Nada de matemática — é por isso que cabe num ciclo.

## Critério de morte

1. **Morre por infraestrutura:** depois de uma tarefa de plataforma inteira, `lake build` não
   completa. A tarefa registra o comando e a saída exata do erro, e a oportunidade encerra com
   o artefato "Lean não atingível neste ambiente, por este erro". `OP-697` morre junto, por falta
   de artefato, sem gastar tarefa;
2. **A tarefa derivada falha** se entregar ambiente sem artefato regenerável: `lakefile`,
   `lean-toolchain`, o `.lean` do teorema trivial e a saída de `lake build` têm de estar na
   outbox, com o comando que qualquer ator repete do zero;
3. **A tarefa derivada falha** se instalar Lean e tentar já provar `c3` — isso é `OP-697`, e o
   contrato desta é só o ambiente.

## Busca de duplicata

Buscado em 2026-09-09:

```sh
grep -li -E "lean 4|lean4|mathlib" research/oportunidades/OP-*.md | grep -v '\.log\.md' \
  | xargs -r grep -l -E '^estado: (aberta|aceita|em_tarefa|sem_desfecho)'
# OP-696 (esta) e OP-697 (fatia 2). OP-691 está recusada e é a mãe das duas.
```

Zero tarefas em `research/tarefas/*/tarefa.md` citam Lean ou Mathlib (mesmo padrão). `OP-697`
não é duplicata: depende desta e não se sobrepõe — lá é matemática, aqui é instrumento.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
