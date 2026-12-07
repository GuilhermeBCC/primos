// research-meta
// id: research.labs.curvas-elipticas-schoof.experimentos.xp-colisoes-n-t1
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-07
// atualizado_em: 2026-12-07
// Conferência pelas fórmulas de n(p) e t_1(p) (ambas conferidas contra os 667 grafos de xp-ida-e-volta.js 5000):
//   (a) todo primo 5<=p<=PMAX está em {12n-13, 12n-7, 12n-5, 12n+1};  (b) lista TODAS as colisões de (n, t_1) com p>=17.
// Uso: node xp-colisoes-n-t1.js [pMax=5000]
'use strict';
const PMAX = Number(process.argv[2] || 5000);
const ehP=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true};
const pm=(b,e,m)=>{let r=1n,B=BigInt(b)%BigInt(m),E=BigInt(e),M=BigInt(m);while(E>0n){if(E&1n)r=r*B%M;B=B*B%M;E>>=1n}return Number(r)};
const L=(a,p)=>{a=((a%p)+p)%p;return a===0?0:pm(a,(p-1)/2,p)===1?1:-1};
const n=p=>Math.floor(p/12)+({1:0,5:1,7:1,11:2})[p%12], t1=p=>(1-L(-8,p))/2+(1-L(-7,p))+(1-L(-4,p))/2;
const g=new Map();for(let p=17;p<=PMAX;p++)if(ehP(p)){const k=n(p)+','+t1(p);if(!g.has(k))g.set(k,[]);g.get(k).push(p)}
const col=[...g.values()].filter(v=>v.length>1);
console.log(`classes com colisão (n,t1), 17<=p<=${PMAX}`+', pelas fórmulas:',col.length,'; todas são pares com diferença 8:',col.every(v=>v.length===2&&v[1]-v[0]===8));
console.log('candidatos de n: p em {12n-13,12n-7,12n-5,12n+1}: confere',[...Array(PMAX+1).keys()].filter(p=>p>=5&&ehP(p)).every(p=>[12*n(p)-13,12*n(p)-7,12*n(p)-5,12*n(p)+1].includes(p)));
console.log('todas as colisões:', JSON.stringify(col));
