---
id: T-314
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-314
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: Morre se o conserto fizer sub-orq-a e orq-a deixarem de contar como duas linhagens (caso f), se exigir alterar ANCORAS ou ANCORAS_SHA256, se tocar rotuloDe, se sub-sub-critico ou sub- sozinho continuarem contando como linhagem depois do conserto, ou se o teste novo passar tambem contra a versao atual do arquivo (nao falha antes, logo nao prova nada).
criado_em: 2026-11-29T04:41:13.043Z
atualizado_em: 2026-11-29T04:46:27.475Z
---

# T-314 — rotulo sub-sub-critico e sub- sozinho ainda contam como linhagem no quorum (regex ^sub- tira uma vez so)

## Objetivo

`ehNomeDePapel` em catraca-normativa.js tira `sub-` uma vez so, entao `sub-sub-critico` e `sub-` sozinho contam como linhagem; trocar `/^sub-/` por `/^(?:sub-)+/` fecha isso (RC-T-313 achado 1, menor).

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-1031-rotulo-sub-sub-critico-e-sub-sozinho-ainda-contam-como-linha.md (OP-1031). Por que vale: Fecha a ultima variante de nome de papel que passa o filtro. Menor: o filtro nunca foi barreira de independencia (DEC-014). Custo estimado pela oportunidade: Uma linha de regex e um caso em research/testes/linhagem-rotulo.test.js; toca nivel 3, exige tres linhagens. NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Morre se o conserto fizer sub-orq-a e orq-a deixarem de contar como duas linhagens (caso f), se exigir alterar ANCORAS ou ANCORAS_SHA256, se tocar rotuloDe, se sub-sub-critico ou sub- sozinho continuarem contando como linhagem depois do conserto, ou se o teste novo passar tambem contra a versao atual do arquivo (nao falha antes, logo nao prova nada). Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

## EXIGENCIAS DO PLANEJADOR

Origem: `OP-1031`, aceita em 2026-11-29 pelo planejador `sub-orq-i`; decisão `DEC-014`. Leitura, não medição, onde disser "lendo". Busca de duplicata (script node no scratchpad `dup.js`, node v26.7.0): 2093 arquivos `.md/.js/.txt` varridos em `research/oportunidades` e `research/testes`, 0 ignorados, mais 314 `tarefa.md`; `sub-sub` ou `(?:sub-)+` só em OP-1031 e num teste de `linhagemDe` (`frente-cientifica.test.js`, não relacionado), nenhuma tarefa; controle positivo: `ehNomeDePapel` reencontrado na própria OP-1031.

**Decisão sobre `sub-` sozinho (critério):** é rótulo vazio, não nome de papel. Um rótulo sem raiz não identifica contexto de subagente algum e não pode comprar linhagem; logo não conta e vai para `nomeDePapel`, junto de `sub-sub-`, `sub-sub-sub-` etc. O mesmo vale para a string vazia depois de remover todos os `sub-` iniciais.

Escopo, só em `research/ferramentas/catraca-normativa.js`, só na função `ehNomeDePapel`:

1. tirar o prefixo com `/^(?:sub-)+/` (todas as repetições, não uma) e tratar o resto vazio como nome de papel (não conta). `rotuloDe` NÃO muda: a chave de linhagem continua o rótulo completo, e `sub-orq-a` e `orq-a` continuam duas linhagens.
2. caso novo (h) em `research/testes/linhagem-rotulo.test.js`: `sub-sub-critico` e `sub-` vão para `nomeDePapel` e não contam; `sub-sub-orq-a` conta como linhagem própria. Casos (a) a (g) intactos, sem edição.

Prova de que o teste é sensível: salvar a versão atual com `git show <commit>:research/ferramentas/catraca-normativa.js` no scratchpad, rodar o caso (h) contra ela (falha) e contra a versão consertada (passa). Sem `git stash` nem `git checkout`.

Não fazer: não tocar `rotuloDe`, `linhagemDe`, `ANCORAS` nem `ANCORAS_SHA256`; não editar `FLUXO.md` nem `AGENTS.md`.

Aceitação: o caso (h) falha antes e passa depois; (a) a (g) passam; `ANCORAS` e `ANCORAS_SHA256` sem diff; catraca, `npm test` e `npm run research:preflight` passam.

Critério de morte: o do front matter. Concluir cobra 3 rótulos distintos de subagente (executor, crítico, integrador).
