// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.remocao-classes
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-05
// atualizado_em: 2026-11-05
// Ideia do Guilherme (2026-11-05): partir de K_n e remover arestas uma a uma; conta classes de isomorfismo
// do grafo das arestas removidas por passo (n=6, ate 3 remocoes). Uso: node remocao-classes.js
// parte do completo K_n, remove arestas uma a uma; conta classes de isomorfismo dos grafos REMOVIDOS (complemento) por passo
const n=6;const pares=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pares.push([i,j]);
const perms=[];(function p(a,r){if(!r.length){perms.push(a);return}r.forEach((x,i)=>p([...a,x],[...r.slice(0,i),...r.slice(i+1)]))})([],[...Array(n).keys()]);
const canon=s=>{let best=null;for(const p of perms){const k=s.map(([a,b])=>{const x=p[a],y=p[b];return x<y?x*n+y:y*n+x}).sort((a,b)=>a-b).join(',');if(best===null||k<best)best=k}return best};
const nome=s=>{const g=Array(n).fill(0);s.forEach(([a,b])=>{g[a]++;g[b]++});return 'graus='+g.filter(x=>x).sort().join('')};
let nivel=new Map([['',[]]]);
for(let m=1;m<=3;m++){const prox=new Map();const pais=new Map();
 for(const [kp,s] of nivel)for(const e of pares){if(s.some(f=>f[0]===e[0]&&f[1]===e[1]))continue;const t=[...s,e];const c=canon(t);if(!prox.has(c)){prox.set(c,t);pais.set(c,new Set())}pais.get(c).add(kp)}
 console.log(`passo ${m}: classes=${prox.size}`);for(const [c,s] of prox)console.log(`  removidas=${JSON.stringify(s)} ${nome(s)} vem_de_classes=${pais.get(c).size}`);nivel=prox}
