#!/bin/sh
# research-meta
# id: T-216-criterio1
# tipo_documento: evidencia.codigo
# estado_documental: ativo
# autoria: Guilherme Farias Lima
# criado_em: 2026-10-05
# atualizado_em: 2026-10-05
# Criterios (1) e (2) de T-216 pelo CLI do portao VIVO: linhas devolvidas por termo e arquivo.
P=research/ferramentas/portao-precedencia.js
linhas() { node $P buscar --termo "$1" --em "$2" --max-hits 100000 | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const r=JSON.parse(s);console.log(r.total_hits+" hits: "+r.hits.map(h=>h.arquivo.split("/").pop()+":"+h.linha).join(","))})'; }
echo "ln REGISTRY.md: $(linhas ln fontes-legadas/brain/REGISTRY.md)"
echo "zeta MOTOR_SEA_CM_KERNEL.md: $(linhas zeta fontes-legadas/labs/curvas_elipticas_schoof/MOTOR_SEA_CM_KERNEL.md)"
echo "omega duas_forcas_padrao_N.md: $(linhas omega fontes-legadas/brain/shared/teorias/duas_forcas_padrao_N.md)"
echo "MAX_P fontes-legadas/brain/: $(linhas MAX_P fontes-legadas/brain)"
echo "MAX_P T-092 congelado: $(linhas MAX_P research/tarefas/T-092/bundle/arquivos/fontes-legadas/brain)"
