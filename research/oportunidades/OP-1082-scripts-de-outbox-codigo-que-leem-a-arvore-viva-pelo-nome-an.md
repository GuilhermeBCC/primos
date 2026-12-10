---
id: OP-1082
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-328 (parecer RC-T-328, proposta 1 do executor)
criado_em: 2026-12-10
atualizado_em: 2026-12-10
---

# OP-1082 — Scripts de outbox/codigo que leem a arvore viva pelo nome antigo fontes-tNNN/ dao ENOENT depois do movimento para fontes/

## Oportunidade

Dos scripts de `research/tarefas/*/outbox/codigo/` que citam `fontes-legadas/` ou `fontes-tNNN/`, os que leem a ARVORE VIVA por esse nome (e nao o bundle nem uma copia temporaria) dao ENOENT depois do movimento de T-328 para `fontes/`; a hipotese e que sao poucos (2 a 3, nao os 95) e que o ENOENT some se cada um ganhar uma errata datada ao lado com o comando corrigido, sem reescrever o script.

## Por que vale

A condicao 1 da barra (AGENTS.md §2.5) exige artefato regeneravel: script + comando + saida. `resolverCompat` de `lib/legado.js` so cobre quem passa por ele; script que faz `path.join(RAIZ, "fontes-t225", ...)` nao passa. Medido pelo critico de T-328 (parecer RC-T-328), motor `git grep` do Git 2.47.1.windows.2: `git grep -l -E "fontes-(legadas|t[0-9]+)" -- ":(glob)research/tarefas/*/outbox/codigo/**"` devolve 95 arquivos de 570 rastreados sob `research/tarefas/*/outbox/codigo/**` (`git ls-files` com o mesmo glob); a linha por chamada de leitura (`join|resolve|readFileSync|existsSync|readdirSync|statSync` na mesma linha da raiz) reduz a 29 arquivos, e as linhas listadas por esse mesmo grep mostram que a maioria monta o caminho a partir de variaveis `bund`/`BUNDLE`/`copia`/`raiz` de bundle ou de copia temporaria, nao da arvore viva (leitura das linhas, nao execucao dos scripts). Leem a arvore viva por leitura: `T-228/outbox/codigo/conferir-oam.js:25` (`path.join(RAIZ, "fontes-t225", "openai-math", "SHA256SUMS-downloads.txt")`), `T-237/outbox/codigo/aplicar-norma-t237.js:77` e `T-243/outbox/codigo/montar-contexto.test.js:222`. O resultado de T-328 (resultado.md §6) declara o limite mas nao o classificou; sem a lista, quem tentar regenerar um numero de T-228 ou T-237 depois do movimento recebe ENOENT e nao sabe se o numero ou o caminho mudou. Perda ao nao fazer: regeneracao falha em silencio de erro de caminho, que a barra le como artefato nao regeneravel.

## Custo estimado

Baixo: uma passada de leitura sobre 29 a 95 arquivos (a classificacao ja esta na ordem de grandeza de 10 minutos de leitura) e uma errata de 1 a 3 linhas ao lado de cada script que leia a arvore viva. O que encarece e rodar os scripts para provar que a errata resolve: alguns exigem argumentos e downloads que talvez nao existam mais.

## Critério de morte

A tarefa derivada falha se, rodando em copia descartavel do repositorio depois do movimento (`fontes/` presente, raizes antigas ausentes) cada script classificado como `le a arvore viva`, ou (a) nao dar ENOENT de caminho de fonte com o comando original, caso em que a classificacao estava errada, ou (b) continuar dando ENOENT com o comando da errata. Tambem falha se a classificacao exigir reescrever o corpo de algum script ou registro historico datado (AGENTS.md §2.4).

## Busca de duplicata

Motor `grep` GNU 3.0 (Git Bash), denominador 2160 arquivos `research/oportunidades/OP-*.md` (inclui os `.log.md`, e as duas OPs desta rodada). `grep -l -E ENOENT` acha OPs como OP-262, OP-317 e OP-363, todas sobre `obsidian/`/`legacy/` apagados em agosto (controle positivo: o proprio motor reencontra OP-262); `grep -l outbox/codigo | xargs grep -l fontes-(legadas|t[0-9]+)` acha OP-145, OP-160, OP-161, OP-162, OP-1019, OP-1024 e outras, que citam script de outbox lendo fonte para medir ciencia, nenhuma sobre o caminho quebrar por movimento. Nenhuma OP anterior trata este defeito. Origem: proposta 1 de `research/tarefas/T-328/outbox/propostas.md`; o limite esta em `research/tarefas/T-328/outbox/tabelas/limite-compatibilidade.txt`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
