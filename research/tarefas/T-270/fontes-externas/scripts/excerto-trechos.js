// research-meta
// id: research.tarefas.t-270.fontes-externas.scripts-excerto-trechos
// tipo_documento: evidencia.codigo
// estado_documental: final
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-26
// atualizado_em: 2026-10-26
// excerto por intervalos fixos de linhas do texto -layout (pdftotext), espacos colapsados.
// Uso: node excerto-trechos.js <texto.txt> a-b a-b ...   (intervalos 1-based, inclusivos)
const fs=require("fs");const L=fs.readFileSync(process.argv[2],"utf8").split("\n");let prev=0;const out=[];
for(const r of process.argv.slice(3)){const [a,b]=r.split("-").map(Number);
 if(a>prev+1)out.push(`[... linhas omitidas ${prev+1}-${a-1} do texto integral ...]`);
 for(let i=a;i<=b;i++){const l=(L[i-1]||"").replace(/\s+/g," ").trim();if(l)out.push(l);}prev=b;}
console.log(out.join("\n"));
