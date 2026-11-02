// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.modos-numeros-5v
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Observacao do Guilherme (2026-11-02): os modos C, D e E tambem precisam ser contas sobre NUMEROS de camada,
// como A e B. Este script mostra, no grafo de 5v sem {1,3} e {4,5} (G = 509), cada modo como copias de numeros + AND.
// modos A..E como contas sobre NUMEROS de camada, 5v sem {1,3} e {4,5}
// camada k = numero com um bit por k-conjunto (ordem lex, bit 0 = primeiro conjunto, escrito a direita)
const sub=(s,k)=>k===0?[[]]:s.length<k?[]:[...sub(s.slice(1),k-1).map(x=>[s[0],...x]),...sub(s.slice(1),k)];
const V=[1,2,3,4,5],C={};for(let k=1;k<=5;k++)C[k]=sub(V,k);
const pos=(k,S)=>C[k].findIndex(x=>x+''===S+'');
const bin=(x,k)=>x.toString(2).padStart(C[k].length,'0');
const G=509;const N={2:G};
// copia: para cada conjunto S da camada k, pega o bit do pedaco escolhido(S) na camada j
const copia=(num,j,k,escolhe)=>C[k].reduce((acc,S,t)=>acc|(((num>>pos(j,escolhe(S)))&1)<<t),0);
const show=(nome,x,k)=>console.log(`  ${nome.padEnd(34)} ${bin(x,k)} = ${x}`);
console.log('ordem camada 3:',C[3].map(s=>'{'+s+'}').join(' '),'| camada 4:',C[4].map(s=>'{'+s+'}').join(' '));
console.log('G = L2 =',bin(G,2),'=',G);
for(const k of [3,4]){console.log(`=== camada ${k}`);
 // modo C
 const c1=copia(N[k-1],k-1,k,S=>S.slice(0,k-1)), c2=copia(N[k-1],k-1,k,S=>[...S.slice(0,k-2),S[k-1]]), c3=copia(G,2,k,S=>[S[k-2],S[k-1]]);
 console.log(' modo C:');show(`copia de L${k-1} (sem o ultimo)`,c1,k);show(`copia de L${k-1} (sem o penultimo)`,c2,k);show('copia de G (penultimo-ultimo)',c3,k);
 const LC=c1&c2&c3;show('AND',LC,k);
 // modo D
 let LD=copia(N[k-1],k-1,k,S=>S.slice(0,k-1));console.log(' modo D:');show(`copia de L${k-1} (sem o ultimo)`,LD,k);
 for(let i=0;i<k-1;i++){const c=copia(G,2,k,S=>[S[i],S[k-1]]);show(`copia de G (vertice ${i+1} - ultimo)`,c,k);LD&=c;}show('AND',LD,k);
 // modo A
 let LA=(1<<C[k].length)-1;for(let i=0;i<k;i++)LA&=copia(N[k-1],k-1,k,S=>S.filter((_,j)=>j!==i));
 // modo E (metades)
 const a=Math.floor(k/2);let LE=copia(a===1?(1<<C[1].length)-1:N[a],a,k,S=>S.slice(0,a))&copia(N[k-a],k-a,k,S=>S.slice(a));
 for(let x=0;x<a;x++)for(let y=a;y<k;y++)LE&=copia(G,2,k,S=>[S[x],S[y]]);
 // modo B
 let LB=(1<<C[k].length)-1;for(const [u,v] of C[2].filter((_,t)=>!(G>>t&1))){const K=C[k].reduce((m,S,t)=>S.includes(u)&&S.includes(v)?m|1<<t:m,0);LB&=~K;}
 console.log(` todos: A=${LA} B=${LB} C=${LC} D=${LD} E=${LE}`);
 N[k]=LC;}
