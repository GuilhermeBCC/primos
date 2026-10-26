// research-meta
// id: research.tarefas.t-270.fontes-externas.scripts-extrato-lean
// tipo_documento: evidencia.codigo
// estado_documental: final
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-26
// atualizado_em: 2026-10-26
// extrai de lean/formalization.yaml o cabecalho (status), as entradas cujo comparator_config casa com os
// caminhos pedidos e o bloco review. Uso: node extrato-lean.js <formalization.yaml> <config>...
const fs=require("fs");const t=fs.readFileSync(process.argv[2],"utf8").replace(/\r\n/g,"\n");const nomes=process.argv.slice(3);
const L=t.split("\n");const out=[];const si=L.findIndex(l=>/^status:/.test(l));out.push(...L.slice(si,si+3));
for(let i=si;i<L.length;i++){const m=L[i].match(/comparator_config: (\S+)/);if(m&&nomes.includes(m[1])){let j=i;const b=[L[i]];while(++j<L.length&&L[j].trim()&&!/^\s*- comparator_config/.test(L[j]))b.push(L[j]);out.push("",...b);}}
const ri=L.findIndex(l=>/^review:/.test(l));out.push("",...L.slice(ri,ri+2));console.log(out.join("\n"));
