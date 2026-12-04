// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.c91.ramos-visitados
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-01
// atualizado_em: 2026-12-01
// §91, M268: nas rodadas de c fixo da §90 que acabaram com log2(ramos) estimado > 30 (as 17 da M263), compara a
// estimativa (c90/forma90.txt) com os ramos visitados e possíveis ("ramos X de Y" de c90/p90-c*-g2.txt e c90/p88.txt).
// Uso, da pasta experimentos/c91: node ramos-visitados.js
process.chdir(__dirname + "/../c90");
const fs=require("fs"),L=f=>fs.readFileSync(f,"utf8").split("\n"),nm=s=>s.replace(/_/g," ");
const est={};for(const l of L("forma90.txt")){const m=l.match(/^(g[23]) \| (.*?) \| FORMA \| c (\d) \| .*log2 ramos ([\d.]+)/);if(m)est[m[1]+"|"+nm(m[2])+"|"+m[3]]=+m[4];}
const rod=[];for(const c of [0,1,2])for(const l of L(`p90-c${c}-g2.txt`))rod.push(["g2",c,l]);
for(const l of L("p88.txt")){const m=l.match(/^CORTE (\d) \| (.*)/);if(m)rod.push(["g3",+m[1],m[2]]);}
let n=0,todos=0;for(const [g,c,l] of rod){if(!l.startsWith("PEDACOS"))continue;const nome=l.split(" | ")[1].replace(/H (\d)/g,"H_$1"),r=l.match(/ramos (\d+) de (\d+)/);if(!r)continue;
 const k=Object.keys(est).find(k=>k===g+"|"+nome+"|"+c||k.replace(/H_/g,"H ")===g+"|"+nome.replace(/H_/g,"H ")+"|"+c);const e=est[k];if(e===undefined||e<=30)continue;n++;if(r[1]===r[2])todos++;
 console.log(`${g} | ${nome} | c=${c} | est ${e} | ramos ${r[1]} de ${r[2]} | log2 real ${Math.log2(+r[2]).toFixed(1)}`);}
console.log(`RESUMO | rodadas que acabaram com estimativa > 30: ${n}; com todos os ramos visitados: ${todos}`);
