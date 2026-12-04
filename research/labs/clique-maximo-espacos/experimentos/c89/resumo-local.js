// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.c89.resumo-local
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
// §89 de claims-certas. Uso, da pasta experimentos/c89: node resumo-local.js local-g2.txt > rl-g2.txt
// resume LOCAL: por grafo, fração de W=V fora do maior e média local (fora/|W|), e quantas arestas partem
const fs=require("fs");for(const f of process.argv.slice(2)){for(const l of fs.readFileSync(f,"utf8").trim().split("\n")){
 const c=l.split(" | "), nome=c[1].replace(/juncao de /,"J ").replace(/ sem 20 arestas/,"").replace(/adversario /,"adv "), n=+c[2].split(" ")[1], corte=c[3];
 const g=c[4].match(/pedacos (\d+), maior (\d+), fora do maior (\d+)/), a=c[5].match(/\|W\| medio ([\d.]+), partem (\d+), pedacos medio ([\d.]+), maior medio ([\d.]+), fora do maior medio ([\d.]+)/);
 console.log([corte.padEnd(8),nome.padEnd(48),"V: fora/n "+(g[3]/n).toFixed(3),"| arestas: partem "+a[2].padStart(3)+", fora/|W| "+(a[5]/a[1]).toFixed(3)+", fora "+a[5]].join(" "));}}
