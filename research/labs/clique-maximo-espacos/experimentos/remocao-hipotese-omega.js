// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.remocao-hipotese-omega
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-05
// atualizado_em: 2026-11-05
// Ideia do Guilherme (2026-11-05): arvore de remocoes de K7 por grupos isomorfos, ate o grupo original ter <=2.
// Mostra omega e os grupos de vertices (* = esta em alguma cobertura minima das removidas). Testa: queda de omega <=1;
// versao ingenua (um conjunto marcado fixo); versao refinada (omega cai sse a aresta nova nao toca vertice *).
// Uso: node remocao-hipotese-omega.js
// K7: arvore de remocoes por orbitas, ate original<=2. Testa a hipotese "omega depende so de quantos vertices marcados a aresta nova forca".
const n=7,L='ABCDEFG';const perms=[];(function p(a,r){if(!r.length){perms.push(a);return}r.forEach((x,i)=>p([...a,x],[...r.slice(0,i),...r.slice(i+1)]))})([],[...Array(n).keys()]);
const key=(a,b)=>a<b?a*n+b:b*n+a,u_=k=>Math.floor(k/n),v_=k=>k%n,nm=k=>L[u_(k)]+L[v_(k)];
const pc=m=>{let c=0;while(m){c+=m&1;m>>=1}return c};
function covers(H){let t=99,all=[];for(let m=0;m<(1<<n);m++){if(H.every(k=>(m>>u_(k)&1)||(m>>v_(k)&1))){const c=pc(m);if(c<t){t=c;all=[m]}else if(c===t)all.push(m)}}return{t,all}}
function orbitas(E){const aut=perms.filter(p=>[...E].every(k=>E.has(key(p[u_(k)],p[v_(k)]))));const o=(it,img)=>{const vis=new Set(),out=[];for(const x of it){if(vis.has(x))continue;const s=new Set(aut.map(p=>img(p,x)));s.forEach(y=>vis.add(y));out.push([...s].sort((a,b)=>a-b))}return out};
 return{v:o([...Array(n).keys()],(p,x)=>p[x]),e:o([...E].sort((a,b)=>a-b),(p,k)=>key(p[u_(k)],p[v_(k)]))}}
let passos=0,quedaMaior1=0,gulosoErra=0,gulosoTot=0,h3erra=0,exGuloso=null;
function vai(E,H,orig,M,rot,niv){const {t,all}=covers(H);const omega=n-t;const marc=all.reduce((a,m)=>a|m,0);const o=orbitas(E);
 const g=o.v.map(c=>'{'+c.map(x=>L[x]).join('')+(marc>>c[0]&1?'*':'')+'}').join(' ');
 console.log(`${'  '.repeat(niv)}${rot}  w=${omega}  ${g}${orig.size<=2?'  -> PARA original='+orig.size:''}`);
 if(orig.size<=2)return;
 for(const grp of o.e){const k=grp[0];const E2=new Set(E);E2.delete(k);const H2=[...H,k];const o2=new Set(orig);o2.delete(u_(k));o2.delete(v_(k));
  const t2=covers(H2).t;passos++;if(t2-t>1)quedaMaior1++;
  // versao ingenua: um conjunto marcado fixo M, carregado; aresta nao coberta forca 1 (marca a ponta de menor letra)
  const forcaM=((M>>u_(k)&1)||(M>>v_(k)&1))?0:1;const M2=forcaM?M|(1<<u_(k)):M;gulosoTot++;if(pc(M2)!==t2){gulosoErra++;if(!exGuloso)exGuloso=`${H2.map(nm).join(',')}: marcado fixo diz w=${n-pc(M2)}, real w=${n-t2}`}
  // versao refinada: forca 1 sse nenhuma ponta esta num grupo marcavel (*)
  const forcaZ=((marc>>u_(k)&1)||(marc>>v_(k)&1))?0:1;if(t+forcaZ!==t2)h3erra++;
  vai(E2,H2,o2,M2,`remove ${nm(k)}`,niv+1)}}
const E=new Set();for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.add(key(i,j));
vai(E,[],new Set([...Array(n).keys()]),0,'K7',0);
console.log(`\npassos=${passos} | queda de w maior que 1: ${quedaMaior1}`);
console.log(`ingenua (um conjunto marcado fixo): erra ${gulosoErra}/${gulosoTot}  ex: ${exGuloso}`);
console.log(`refinada (cai sse a aresta nao toca grupo marcavel *): erra ${h3erra}/${passos}`);
