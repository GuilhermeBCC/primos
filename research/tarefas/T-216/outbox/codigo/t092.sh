#!/bin/sh
# research-meta
# id: T-216-t092-consultas
# tipo_documento: evidencia.codigo
# estado_documental: ativo
# autoria: Guilherme Farias Lima
# criado_em: 2026-10-05
# atualizado_em: 2026-10-05
# As 20 consultas de precedencia de T-092 (manifesto-montagem.md de T-092, secao 4) com os dois
# controles, sobre a raiz viva (vivo) ou com o REGISTRY congelado de T-092 (congelado).
# Uso: sh t092.sh vivo|congelado  (roda o portao-precedencia.js VIVO; cwd = raiz do repositorio)
if [ "$1" = congelado ]; then R=research/tarefas/T-092/bundle/arquivos/fontes-legadas/brain/REGISTRY.md; else R=fontes-legadas/brain/REGISTRY.md; fi
T=""
for t in 0.083951 0,083951 0.084428 0,084428 6590 56109 664579 78498 compute_ap_fast compute_ap divergencia_ap divap m2_ec_detrended MAX_P cornacchia eisenstein C-013 theta_EC 0.894 0,894; do T="$T --termo $t"; done
node research/ferramentas/portao-precedencia.js buscar $T --em $R --em fontes-legadas/brain/.research/RETRACTIONS.md --em fontes-legadas/brain/.research/STATE.md --controle "C-013::$R" --controle "0.894::$R"
