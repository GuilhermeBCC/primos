#!/usr/bin/env bash
# research-meta
# id: T-198.regenerar-c3
# tipo_documento: evidencia.codigo
# estado_documental: em_revisao
# autoria: Guilherme Farias Lima
# criado_em: 2026-09-24
# atualizado_em: 2026-09-24
#
# T-198 -- compila paley-c3.lean no ambiente pinado por T-180.
#
# Uso:
#   bash regenerar-c3.sh <outbox-de-T-180> <outbox-de-T-198> <dir-NOVO> [<dir-packages-existente>]
#
# Com o 4o argumento, .lake/packages do projeto novo aponta (link/junction) para um
# diretorio de pacotes ja baixado, cujas revisoes o script confere contra lake-manifest.json;
# sem ele, roda `lake exe cache get` (usa a rede), como regenerar.sh de T-180.
# Saida: <dir-NOVO>/logs/lake-build.txt e <dir-NOVO>/logs/pinos.txt.
# Codigo de saida: 0 somente se lake build sair com 0 e as revisoes conferirem.
set -u
T180=${1:?outbox de T-180}; T198=${2:?outbox de T-198}; DEST=${3:?diretorio novo}; PKG=${4:-}
ELAN_BIN=${ELAN_BIN:-$HOME/.elan/bin}; LAKE="$ELAN_BIN/lake"
[ -e "$DEST" ] && { echo "ABORT: $DEST ja existe" >&2; exit 2; }
mkdir -p "$DEST/PrimosLeanPiloto" "$DEST/logs" "$DEST/.lake"
cp "$T180/lean-toolchain" "$T180/lakefile.toml" "$T180/lake-manifest.json" "$DEST/"
cp "$T198/codigo/paley-c3.lean" "$DEST/PrimosLeanPiloto/Basic.lean"
printf 'import PrimosLeanPiloto.Basic\n' > "$DEST/PrimosLeanPiloto.lean"
cd "$DEST"
rc_pin=0
if [ -n "$PKG" ]; then
  if command -v cygpath >/dev/null 2>&1; then
    cmd //c mklink //J "$(cygpath -w "$DEST/.lake/packages")" "$(cygpath -w "$PKG")" >/dev/null || exit 3
  else
    ln -s "$PKG" .lake/packages || exit 3
  fi
  for d in .lake/packages/*; do
    n=$(basename "$d"); got=$(git -C "$d" rev-parse HEAD)
    want=$(node -e 'const m=require("./lake-manifest.json");const p=m.packages.find(x=>x.name===process.argv[1]);console.log(p?p.rev:"AUSENTE")' "$n")
    echo "$n got=$got want=$want" >> logs/pinos.txt
    [ "$got" = "$want" ] || rc_pin=1
  done
else
  "$LAKE" exe cache get > logs/cache-get.txt 2>&1 || exit 4
fi
t0=$(date +%s)
{ echo "# Comando: $LAKE build"; echo "# Inicio: $(date -Iseconds)"; } > logs/lake-build.txt
"$LAKE" build 2>&1 | tr -d '\r' >> logs/lake-build.txt
rc=${PIPESTATUS[0]}
{ echo "EXIT_CODE=$rc"; echo "# Segundos de parede: $(( $(date +%s) - t0 ))"; } >> logs/lake-build.txt
grep "depends on axioms" logs/lake-build.txt
echo "rc_build=$rc rc_pinos=$rc_pin"
[ "$rc" -eq 0 ] && [ "$rc_pin" -eq 0 ]
