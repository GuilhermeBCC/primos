// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.remocao-grupos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-05
// atualizado_em: 2026-11-05
// Ideia do Guilherme (2026-11-05): de K_n, remover arestas de forma que qualquer escolha do mesmo grupo de arestas
// (orbita) de grafo isomorfo; mostra grupos de vertices, omega e o grupo original (vertices sem aresta removida);
// para quando o original tem <=2. Uso: node remocao-grupos.js N   (N = 5, 6)
global.omegaDe=function(E,n){let best=0;for(let m=1;m<(1<<n);m++){const vs=[];for(let i=0;i<n;i++)if(m>>i&1)vs.push(i);if(vs.length<=best)continue;let ok=true;for(let i=0;i<vs.length&&ok;i++)for(let j=i+1;j<vs.length;j++){const a=vs[i],b=vs[j];if(!E.has(a*n+b)){ok=false;break}}if(ok)best=vs.length}return best};
// K5: a cada passo, agrupa as arestas restantes em orbitas (remover qualquer uma do mesmo grupo da grafo isomorfo)
// e os vertices em orbitas. "original" = vertices que ainda nao perderam aresta. Para quando original <= 2.
const n=+process.argv[2]||6,L="ABCDEFG";const perms=[];(function p(a,r){if(!r.length){perms.push(a);return}r.forEach((x,i)=>p([...a,x],[...r.slice(0,i),...r.slice(i+1)]))})([],[...Array(n).keys()]);
const key=(a,b)=>a<b?a*n+b:b*n+a;const nm=k=>L[Math.floor(k/n)]+L[k%n];
function analisa(E){const aut=perms.filter(p=>[...E].every(k=>E.has(key(p[Math.floor(k/n)],p[k%n]))));
 const orb=(itens,img)=>{const vis=new Set(),out=[];for(const x of itens){if(vis.has(x))continue;const o=new Set(aut.map(p=>img(p,x)));o.forEach(y=>vis.add(y));out.push([...o].sort((a,b)=>a-b))}return out};
 return{aut:aut.length,v:orb([...Array(n).keys()],(p,x)=>p[x]),e:orb([...E].sort((a,b)=>a-b),(p,k)=>key(p[Math.floor(k/n)],p[k%n]))}}
function passo(E,orig,rot,nivel){const a=analisa(E);const ind='  '.repeat(nivel);
 console.log(`${ind}${rot} | clique max=${omegaDe(E,n)} | grupos: ${a.v.map(o=>'{'+o.map(x=>L[x]).join('')+'}').join(' ')} | original={${[...orig].map(x=>L[x]).join('')}}`);
 if(orig.size<=2){console.log(`${ind}  -> PARA: original tem ${orig.size}`);return}

 a.e.forEach((g,i)=>{const k=g[0];const E2=new Set(E);E2.delete(k);const o2=new Set(orig);o2.delete(Math.floor(k/n));o2.delete(k%n);passo(E2,o2,`remove ${nm(k)}`,nivel+1)})}
const E=new Set();for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.add(key(i,j));
passo(E,new Set([...Array(n).keys()]),'K'+n,0);
