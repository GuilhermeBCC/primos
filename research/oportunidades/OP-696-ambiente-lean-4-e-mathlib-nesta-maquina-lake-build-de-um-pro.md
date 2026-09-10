---
id: OP-696
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: OP-691 recusada em 2026-09-09 pelo planejador sub-arquiteto-a; fatia 1 de 2 (ambiente)
papel_alvo: planejador
criado_em: 2026-09-09
atualizado_em: 2026-09-10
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

**Aceita pelo planejador em 2026-09-09 por `sub-arquiteto-b`.** Encaminhada para `T-180`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Aceita pelo planejador em 2026-09-09 por `sub-arquiteto-b`** — seis respostas positivas (`planejador.md` §2), cada uma com o comando que eu mesmo rodei. O dono pode reverter.

Declaro a linhagem: sou subator da sessão `arquiteto`, que escreveu esta oportunidade e a `OP-691` de que ela é fatia. Trio por ordem direta do dono em 2026-09-09 ("roda o planejador na OP-696 também"). O protocolo diz que quem detecta não decide se vale; a saída honesta é decidir com a linhagem declarada aqui e no histórico, e com medição própria em vez da leitura de quem escreveu (precedente: `research/tarefas/T-159/eventos/000009-tarefa-transicao.md`, linha 19).

1. **Critérios vivos?** Sim. `which lean lake elan` devolve "no lean / no lake / no elan" (exit 3) e `ls ~/.elan` devolve "No such file or directory", em 2026-09-09. Nenhum dos três critérios de morte está decidido pela evidência escrita: o 1 só se decide rodando `lake build`; o 2 e o 3 são cláusulas sobre a entrega. Sem modelo nulo, não há limiar de vacuidade a declarar.
2. **Critério de morte?** Sim, três medições observáveis: `lake build` não completa (1); entrega sem os artefatos regeneráveis e o comando (2); tentar provar `c3` (3). Herdado intacto de propósito: o escopo da OP e o da tarefa são o mesmo (produzir o ambiente), então copiar não inverte o sinal. Leitura que a tarefa precisa carregar: no desfecho 1 quem morre é a **oportunidade**, não a tarefa — entregar "não completa, por este erro, com o comando" é entrega válida, não falha.
3. **Artefato existe ou é produzível?** Produzível, e produzi-lo é o objeto. Insumos conferidos em 2026-09-09: `curl -sS -o /dev/null -I -w "http_code=%{http_code} time_total=%{time_total}" https://github.com/leanprover-community/mathlib4` dá `http_code=200 time_total=0.773090`; o mesmo em `https://release.lean-lang.org/` dá `http_code=200 time_total=0.187361`; `df -h .` dá `476G 424G 53G 89%` em `C:`; `cmd /c ver` dá `10.0.26200.9445`. `WinGet/Links` e `chocolatey/bin` não têm `elan`, `lean` nem `lake`.
4. **Duplicata?** Não. `grep -li -E "lean 4|lean4|mathlib" research/oportunidades/OP-*.md | grep -v '\.log\.md' | xargs -r grep -l -E '^estado: (aberta|aceita|em_tarefa|sem_desfecho)'` devolve só `OP-696` e `OP-697`; `OP-697` é a fatia de matemática (`aberta`) e depende desta. O mesmo padrão em `research/tarefas/*/tarefa.md` devolve zero (exit 1). `OP-691` está `recusada` (`grep -m1 '^estado:'`) e esta é a parte (i) que a `## Decisão` dela nomeou — "critério 1 atual como critério de morte, sem matemática" — confere.
5. **Menor conserto nomeado?** Sim: §Custo lista a sequência (`elan` → `lean-toolchain` → `lake new` → `require mathlib` → `lake exe cache get` → `lake build`) e o teorema é trivial por contrato.
6. **Cabe num ciclo?** Sim — e é a pergunta que derrubou `OP-691`: lá o contrato amarrava ambiente + `c3` + `c4`; aqui é só o ambiente, sem matemática. A única porta por onde ainda não caberia é compilar Mathlib do zero se o cache falhar, e o "não faça" abaixo a fecha. O dry-run de `triar-dec011.js` dá `classe_tarefa=plataforma`; a tarefa nasce com `papel agente-cientifico` e prioridade 1 (`PRIORIDADE_TAREFA.defeito` em `planejar.js`).

**Não faça (a tarefa referencia esta OP):**

- não compilar Mathlib do zero: se `lake exe cache get` falhar, isso **é** o desfecho 1 — registrar comando e erro exato, e parar. É o teto que faz a tarefa caber num ciclo;
- não pedir segunda rodada: ao fim do ciclo, `lake build` completou ou não, e a entrega registra qual dos dois;
- não criar o projeto Lean dentro da árvore git deste repositório: `.lake/` tem gigabytes e um hook Stop global faz `git add -A` a cada turno. Criar fora (sob o perfil do usuário, por exemplo) e copiar para a outbox só o regenerável: `lakefile` (`.lean` ou `.toml`), `lean-toolchain`, `lake-manifest.json` (é o que fixa a revisão de Mathlib — sem ele "repetir do zero" não repete a mesma coisa), o `.lean` do teorema trivial, a saída de `lake build`, e `elan --version` / `lean --version` com o comando completo;
- não instalar nada fora do diretório do projeto Lean ou do perfil do usuário (`elan` instala em `~/.elan` por padrão); não alterar PATH de sistema; se o instalador alterar o PATH do usuário, registrar na entrega exatamente o que mudou;
- não baixar toolchain ou Mathlib de fonte que não seja a oficial (`elan` de `github.com/leanprover/elan`; toolchain de `release.lean-lang.org` ou `github.com/leanprover/lean4`; Mathlib de `github.com/leanprover-community/mathlib4` e seu cache oficial);
- não tocar em `c3`, Paley, `legendreSym` ou qualquer enunciado de `OP-697`: o único teorema é trivial.
