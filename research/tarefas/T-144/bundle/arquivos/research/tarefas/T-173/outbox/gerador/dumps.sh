#!/bin/sh
# dumps.sh — gera os tres dumps que censo.js le como entrada.
# Rode a partir da RAIZ do repositorio.
#   uso: sh dumps.sh <dir-de-saida>
# Producao original desta entrega: 2026-09-08 09:40 (BRT) = 2026-09-08T12:40Z,
# com `git rev-list --all --count` = 1054.
set -e
OUT="$1"
if [ -z "$OUT" ]; then echo "uso: sh dumps.sh <dir-de-saida>" >&2; exit 2; fi
mkdir -p "$OUT"

# 1. arvore de trabalho, sem .git/ e sem .claude/, caminhos relativos sem o "./"
find . -type f -not -path "./.git/*" -not -path "./.claude/*" | sed 's|^\./||' > "$OUT/tree.txt"

# 2. so as worktrees de .claude/ — usadas apenas para a sensibilidade
#    "citacoes_que_virariam_presente_se_claude_contasse"
find . -type f -path "./.claude/*" | sed 's|^\./||' > "$OUT/tree_claude.txt"

# 3. historico completo: linha "C:<sha>" por commit, seguida das linhas name-status
git log --all --name-status --format="C:%H" > "$OUT/histdump.txt"

wc -l "$OUT/tree.txt" "$OUT/tree_claude.txt" "$OUT/histdump.txt"
git rev-list --all --count
