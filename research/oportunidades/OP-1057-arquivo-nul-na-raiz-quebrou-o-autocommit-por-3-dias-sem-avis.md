---
id: OP-1057
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: sessão do lab de clique, 2026-12-03: git log mostra último commit 58783c34 (2026-11-30); 'git add --dry-run nul' dá 'short read while indexing nul'
destino: lab
criado_em: 2026-12-03
atualizado_em: 2026-12-03
---

# OP-1057 — Arquivo nul na raiz quebrou o autocommit por 3 dias sem aviso

## Oportunidade

Um arquivo com nome reservado do Windows (`nul`) na raiz faz `git add -A` falhar, e o hook Stop global (`... && git add -A && git commit ... || true`, em `~/.claude/settings.json`) engole a falha: de 2026-11-30 11:12 (último autocommit, `git log -3`) a 2026-12-03 nenhum commit saiu, e `git status --short | wc -l` deu 221.

## Por que vale

Git local é o único mecanismo de recuperação (AGENTS.md §2.7). Três dias de trabalho de vários agentes ficaram fora dele sem que ninguém visse. O arquivo veio de redirecionamento `> nul` sob bash no Windows (conteúdo: tabela TSV de T-317), erro que se repete.

## Custo estimado

Pequeno: o hook trocar `|| true` por um aviso visível quando o commit falha, e o preflight recusar `nul`, `con`, `prn`, `aux` na árvore. O hook é configuração pessoal do dono, fora do repositório.

## Critério de morte

Recriar um arquivo `nul` na raiz e rodar o hook: se a falha continuar silenciosa (sem aviso e sem recusa do preflight), a tarefa derivada falhou.

## Busca de duplicata

`grep -l -i -E "autocommit" research/oportunidades/OP-*.md` (GNU grep, 2110 arquivos .md de OP varridos) achou 36 arquivos, nenhum com título sobre commit bloqueado; `grep -l -E "nome reservado|nul"` achou só OP-1042 (bytes NUL na catraca, outro defeito). Controle positivo: as duas buscas reencontraram a própria OP-1057.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
