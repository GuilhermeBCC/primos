#!/usr/bin/env bash
# T-180 -- regeneracao DO ZERO do ambiente Lean 4 + Mathlib medido nesta tarefa.
#
# Uso:
#   bash regenerar.sh <dir-da-outbox-de-T-180> <dir-NOVO-do-projeto> [<dir-dos-logs>]
#
# Pre-requisitos: elan instalado (ELAN_BIN, padrao ~/.elan/bin) e git no PATH.
# Nao usa `lake new` nem `lake update`: o projeto nasce dos tres arquivos de pinagem
# entregues (lean-toolchain, lakefile.toml, lake-manifest.json), e o lake resolve as
# dependencias pelas revisoes gravadas no manifesto. Por isso o ambiente regenerado e o
# ambiente medido, e nao o que o master do Mathlib fixar no dia em que alguem repetir.
#
# Saidas em <dir-dos-logs>: cache-get.txt, lake-build-frio.txt, regeneracao-pinos.txt.
# Codigo de saida: 0 somente se cache get e lake build sairem com 0.
set -u

OUTBOX=${1:?informe o diretorio da outbox de T-180}
DEST=${2:?informe um diretorio NOVO para o projeto}
LOGS=${3:-$DEST/logs}
ELAN_BIN=${ELAN_BIN:-$HOME/.elan/bin}
LAKE="$ELAN_BIN/lake"
ELAN="$ELAN_BIN/elan"

if [ -e "$DEST" ]; then
  echo "ABORT: $DEST ja existe; a regeneracao e do zero" >&2
  exit 2
fi
for f in lean-toolchain lakefile.toml lake-manifest.json piloto.lean; do
  [ -f "$OUTBOX/$f" ] || { echo "ABORT: falta $OUTBOX/$f" >&2; exit 2; }
done

OUTBOX=$(cd "$OUTBOX" && pwd)
mkdir -p "$DEST/PrimosLeanPiloto" "$LOGS"
LOGS=$(cd "$LOGS" && pwd)
DEST=$(cd "$DEST" && pwd)

# 1. os tres arquivos de pinagem entregues, byte a byte
cp "$OUTBOX/lean-toolchain" "$OUTBOX/lakefile.toml" "$OUTBOX/lake-manifest.json" "$DEST/"
# 2. o teorema (piloto.lean) e a raiz da biblioteca `lean_lib PrimosLeanPiloto`
cp "$OUTBOX/piloto.lean" "$DEST/PrimosLeanPiloto/Basic.lean"
printf 'import PrimosLeanPiloto.Basic\n' > "$DEST/PrimosLeanPiloto.lean"

cd "$DEST"

# roda um comando, grava cabecalho, saida (CR removido) e rodape com exit e segundos
rodar() {
  local log=$1; shift
  local t0 t1 rc
  t0=$(date +%s)
  {
    echo "# Comando: $*"
    echo "# Diretorio: $DEST"
    echo "# Inicio: $(date -Iseconds)"
  } > "$log"
  "$@" 2>&1 | tr -d '\r' >> "$log"
  rc=${PIPESTATUS[0]}
  t1=$(date +%s)
  {
    echo "EXIT_CODE=$rc"
    echo "# Fim: $(date -Iseconds)"
    echo "# Segundos de parede: $((t1 - t0))"
  } >> "$log"
  return "$rc"
}

# 3. dependencias pelas revisoes do manifesto + cache pre-compilado do Mathlib
rodar "$LOGS/cache-get.txt" "$LAKE" exe cache get
rc_cache=$?

# 4. build a frio do projeto (nenhum .olean do proprio projeto existe ainda)
rc_build=99
if [ "$rc_cache" -eq 0 ]; then
  rodar "$LOGS/lake-build-frio.txt" "$LAKE" build
  rc_build=$?
fi

# 5. conferencia: o lake nao reescreveu a pinagem e checou as revisoes do manifesto
{
  echo "# Conferencia de pinagem apos a regeneracao ($(date -Iseconds))"
  echo "# Diretorio: $DEST"
  echo
  echo "## sha256 (bytes brutos) no projeto regenerado"
  sha256sum lean-toolchain lakefile.toml lake-manifest.json PrimosLeanPiloto/Basic.lean PrimosLeanPiloto.lean
  echo
  echo "## sha256 (bytes brutos) na outbox"
  (cd "$OUTBOX" && sha256sum lean-toolchain lakefile.toml lake-manifest.json piloto.lean)
  echo
  echo "## revisao checada em cada pacote (git rev-parse HEAD)"
  for d in .lake/packages/*; do
    printf '%s %s\n' "$(basename "$d")" "$(git -C "$d" rev-parse HEAD 2>&1)"
  done
  echo
  echo "## revisoes gravadas em lake-manifest.json (name / rev)"
  grep -E '"(name|rev)":' lake-manifest.json | tr -d ' ,'
  echo
  echo "## toolchain ativa neste diretorio"
  "$ELAN" show 2>&1 | tr -d '\r'
  "$LAKE" --version 2>&1 | tr -d '\r'
  echo
  echo "rc_cache_get=$rc_cache rc_lake_build=$rc_build"
} > "$LOGS/regeneracao-pinos.txt" 2>&1

[ "$rc_cache" -eq 0 ] && [ "$rc_build" -eq 0 ]
