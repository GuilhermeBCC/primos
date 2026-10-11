// Regra mecanica de excerto (T-225 etapa 0). Uso: node excerto.js <txt-layout> [--dry]
const fs=require("fs");
const file=process.argv[2]; const dry=process.argv.includes("--dry");
const raw=fs.readFileSync(file,"utf8").replace(/\r\n/g,"\n");
const L=raw.split("\n").map(l=>l.replace(/ {2,}/g," ").replace(/\s+$/,"")); // espacos colapsados
const n=L.length;
const isHead=(re)=>L.findIndex(l=>re.test(l));
// (A) cabecalho: linha 1 ate o primeiro "Contents"/"1 Introduction" (abstract)
let introStart=-1; for(let i=0;i<n;i++){ if(/^\s*1\.?\s+Introduction$/.test(L[i])){introStart=i;break;} }
let sec2=-1; if(introStart>=0) for(let i=introStart+1;i<n;i++){ if(new RegExp("^\\s*"+(process.env.SECFIM||"2")+"\\.?\\s+[A-Z]").test(L[i]) && /[a-z]$/.test(L[i]) && /^\s*\d\.?\s+[A-Z][^.]*[a-z]$/.test(L[i]) && !/\d$/.test(L[i])){sec2=i;break;} }
let refStart=-1; for(let i=n-1;i>0;i--){ if(/^\s*(References|REFERENCES|Bibliography)$/.test(L[i])){refStart=i;break;} }
if(refStart<0){ const j=L.findIndex(l=>/^\s*\[1\]\s/.test(l)); if(j>0) refStart=Math.max(0,j-1); }
const keep=new Array(n).fill(false); const why=new Array(n).fill("");
const mark=(a,b,t)=>{for(let i=Math.max(0,a);i<Math.min(n,b);i++){keep[i]=true; if(!why[i])why[i]=t;}};
const absEnd = introStart>=0? introStart : 40;
mark(0, Math.min(absEnd, 40), "A-abstract");          // ate 40 linhas iniciais (titulo+abstract)
if(introStart>=0) mark(introStart, sec2>0?sec2:introStart+400, "B-secao1");
if(refStart>=0) mark(refStart, n, "C-referencias");
const KW=/jacobsthal|primorial|cram[eé]r|riemann hypothesis|zero-free|zero free|vinogradov|korobov|mertens|liouville|chowla|poisson.dirichlet|dickman|pomerance|entrop|\blean\b|formali[sz]|referee|peer.review|acknowledg/i;
let hits=0; for(let i=0;i<n;i++){ if(KW.test(L[i]) && !(i>=refStart && refStart>=0)){ hits++; mark(i-6,i+7,"D-janela"); } }
let out=[]; let prev=-2;
for(let i=0;i<n;i++){ if(!keep[i]) continue; if(i!==prev+1 && i>0) out.push(`[... linhas omitidas ${prev+2}-${i} do texto integral ...]`); out.push(L[i]); prev=i; }
if(prev<n-1) out.push(`[... linhas omitidas ${prev+2}-${n} do texto integral ...]`);
const txt=out.join("\n")+"\n";
console.error(JSON.stringify({file,n,introStart:introStart+1,sec2:sec2+1,refStart:refStart+1,hits,bytes:Buffer.byteLength(txt),kept:keep.filter(Boolean).length}));
if(!dry) process.stdout.write(txt);
