// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.c89.resumo89
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
// §89 de claims-certas. Uso, da pasta experimentos/c89: node resumo89.js > r89.txt
// §89: contagens sobre j89.txt (saída de juntar.js)
const fs=require("fs"),L=fs.readFileSync(__dirname+"/j89.txt","utf8").trim().split("\n").slice(1,-1).map(l=>l.split(" | "));
const v=s=>s==="tempo"?"T":s.startsWith(">")?Infinity:s==="?"?undefined:+s, adv=r=>r[0].includes("adversario");
for(const [rot,grupo] of [["70",L.filter(r=>!adv(r))],["adv12",L.filter(adv)]]){
 const ped=grupo.map(r=>v(r[2])),dir=grupo.map(r=>v(r[3])),wv=grupo.map(r=>v(r[4])),sel=grupo.map(r=>v(r[5]));
 const fin=a=>a.filter(x=>typeof x==="number"&&isFinite(x)), mx=a=>Math.max(...fin(a)), naoAcaba=a=>a.filter(x=>x==="T"||x===Infinity).length;
 const par=(a,b,f)=>grupo.filter((_,i)=>typeof a[i]==="number"&&isFinite(a[i])&&typeof b[i]==="number"&&isFinite(b[i])&&f(a[i],b[i])).length;
 const ambos=(a,b)=>par(a,b,()=>true), rz=(a,b)=>grupo.map((_,i)=>typeof a[i]==="number"&&isFinite(a[i])&&typeof b[i]==="number"&&isFinite(b[i])?a[i]/b[i]:null).filter(x=>x!==null).sort((x,y)=>x-y);
 const med=a=>a.length?(a.length%2?a[(a.length-1)/2]:(a[a.length/2-1]+a[a.length/2])/2):NaN, f=x=>x.toPrecision(4);
 console.log(`${rot} (${grupo.length} grafos)`);
 console.log(`  nao acabam (tempo ou CAP): aresta+pedacos ${naoAcaba(ped)}, aresta+direto ${naoAcaba(dir)}, W=V pedacos ${naoAcaba(wv)}, SEL+X ${naoAcaba(sel)}`);
 console.log(`  maior valor medido: aresta+pedacos ${mx(ped)}, aresta+direto ${mx(dir)}, W=V pedacos ${mx(wv)}, SEL+X ${mx(sel)}`);
 for(const [n,a,b] of [["aresta+pedacos / W=V pedacos",ped,wv],["aresta+pedacos / SEL+X",ped,sel],["aresta+direto / SEL+X",dir,sel],["aresta+pedacos / aresta+direto",ped,dir]]){const r=rz(a,b);
  console.log(`  ${n}: ambos medidos ${ambos(a,b)}, abaixo de 1 em ${par(a,b,(x,y)=>x<y)}, razao min ${f(r[0])} mediana ${f(med(r))} max ${f(r[r.length-1])}`);}
 // quem acaba quando o outro nao
 const so=(a,b)=>grupo.filter((_,i)=>typeof a[i]==="number"&&isFinite(a[i])&&!(typeof b[i]==="number"&&isFinite(b[i]))).map(r=>r[0].replace(/juncao de /,"J ").replace(/ sem 20 arestas/,"")).join("; ");
 console.log(`  acaba aresta+pedacos e nao W=V: ${so(ped,wv)||"nenhum"}`); console.log(`  acaba W=V e nao aresta+pedacos: ${so(wv,ped)||"nenhum"}`);
 console.log(`  acaba aresta+pedacos e nao SEL+X: ${so(ped,sel)||"nenhum"}`); console.log(`  acaba aresta+direto e nao SEL+X: ${so(dir,sel)||"nenhum"}`); console.log(`  acaba SEL+X e nao aresta+direto: ${so(sel,dir)||"nenhum"}`);}
