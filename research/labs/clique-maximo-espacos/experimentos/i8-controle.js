// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.i8-controle
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Controle positivo de i8-colisoes.c: escreve c8dup.bin com cada classe de c8.bin seguida de uma cópia renomeada.
// Uso (na pasta das classes): node i8-controle.js ; depois: i8-colisoes 8 c8dup.bin saida.txt -> espera 12346 pares
// duplica cada classe de c8 com uma renomeação aleatória; o crivo tem de achar 12346 pares
const fs=require('fs');const b=fs.readFileSync('c8.bin'),n=8,out=Buffer.alloc(b.length*2);let s=7;const r=k=>{s=(s*1103515245+12345)>>>0;return s%k};
for(let i=0;i<b.length/8;i++){const m=b.readBigUInt64LE(i*8);const p=[...Array(n).keys()];for(let j=n-1;j>0;j--){const k=r(j+1);[p[j],p[k]]=[p[k],p[j]]}
let m2=0n;for(let bb=1;bb<n;bb++)for(let a=0;a<bb;a++)if((m>>BigInt(bb*(bb-1)/2+a))&1n){let x=p[a],y=p[bb];if(x>y)[x,y]=[y,x];m2|=1n<<BigInt(y*(y-1)/2+x)}
out.writeBigUInt64LE(m,i*16);out.writeBigUInt64LE(m2,i*16+8)}fs.writeFileSync('c8dup.bin',out);
