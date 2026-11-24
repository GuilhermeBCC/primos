# research-meta
# id: research.labs.clique-maximo-espacos.experimentos.krpan-povh.compilar
# tipo_documento: evidencia.codigo
# estado_documental: rascunho
# autoria: Guilherme Farias Lima
# criado_em: 2026-11-24
# atualizado_em: 2026-11-24
#
# Compila o ub_improve de Krpan-Povh (arXiv:2607.11726) no Windows com MinGW g++, sem Boost e sem MOSEK.
# O codigo deles NAO esta neste repositorio (o repositorio deles nao tem licenca). Clone antes:
#   git clone --depth 1 https://github.com/Rudolfovoorg/Improving_Upper_Bounds_of_MCP_using_Reduction_Rules.git <REPO>
#   (conferido em 2026-11-24 no commit 79d3fe7dcfb09237042ad5059a4f1352838e3ba2)
# Uso: sh compilar.sh <REPO> <PASTA_DE_SAIDA>
# - shim/boost/dynamic_bitset.hpp: substituto minimo do boost::dynamic_bitset<> (so a API que o codigo usa).
# - o teto "sdp" (MOSEK) fica indisponivel: as tres classes Mosek* lancam erro. trivial, degree_density e dsatur
#   funcionam.
# - -include cassert/cstdlib/list: custom_lower_bounds.h inclui <cassert> dentro de uma classe, o que quebra no MinGW.
# - -static: sem isso o .exe sai com 127 por falta das DLLs do MinGW.
# Controle (2026-11-24): C125-9 com "greedy dsatur tc" por 120 s repete, linha por linha, os 21 primeiros tetos do
# registro deles em data/paper_picked_graphs/small_graphs/paper_results/DSatur/tc/C125-9.out (52 ate 38, d ate 3).
set -e
R="$1"; B="$2"; AQUI="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$B"
head -229 "$R/src/custom_upper_bounds.cpp" > "$B/custom_upper_bounds_sem_mosek.cpp"
cat >> "$B/custom_upper_bounds_sem_mosek.cpp" <<'FIM'
#include <stdexcept>
int MosekThetaUpperBound::compute_impl(const Graph&, const dbs_t&) { throw std::runtime_error("sdp indisponivel: compilado sem MOSEK"); }
int MosekVectorColorUpperBound::compute_impl(const Graph&, const dbs_t&) { throw std::runtime_error("sdp indisponivel: compilado sem MOSEK"); }
int MosekSdpUpperBound::compute_impl(const Graph&, const dbs_t&) { throw std::runtime_error("sdp indisponivel: compilado sem MOSEK"); }
FIM
g++ -std=c++17 -O2 -static -include cassert -include cstdlib -include list -DCONSOLE_OUTPUT_OVERRIDE=true \
  -I "$AQUI/shim" -I "$R/include" \
  "$R/src/graph.cpp" "$R/src/reductions.cpp" "$R/src/upper_bound_improvement.cpp" "$R/src/output.cpp" \
  "$R/src/tests.cpp" "$R/src/custom_lower_bounds.cpp" "$R/src/ub_improve.cpp" "$B/custom_upper_bounds_sem_mosek.cpp" \
  -o "$B/ub_improve.exe"
echo "ok: $B/ub_improve.exe"
