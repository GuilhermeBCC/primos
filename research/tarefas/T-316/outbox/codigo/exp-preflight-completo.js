// research-meta
// id: research.tarefas.T-316.outbox.codigo.exp-preflight-completo
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-29
// atualizado_em: 2026-11-29
//
// T-316 — roda numa COPIA (git worktree --detach de 87df1880 em <scratchpad>/wt), nunca no repositorio real.
// preflight completo (npm run research:preflight) na COPIA, com uma edicao de AGENTS.md aplicada; restaura ao fim
"use strict";
function main() {const fs=require("fs"),path=require("path"),{spawnSync}=require("child_process");
const WT=path.resolve("wt"); const A=path.join(WT,"AGENTS.md"); const base=fs.readFileSync(A,"utf8");
const modo=process.argv[2];
let novo=base;
if(modo==="C3-R"){const L=base.split("\n");const i=L.findIndex(l=>l.includes("3. **um parecer de mérito**"));L.splice(i,2);novo=L.join("\n");}
if(modo==="C3-Wb"){novo=base.replace(/instruído a refutar e tendo falhado;/,"instruído a refutar e tendo falhado, ou pelo próprio executor na falta do crítico;");}
if(novo===base&&modo!=="BASE")throw new Error("edicao nao aplicou");
fs.writeFileSync(A,novo);
const r=spawnSync(process.platform==="win32"?"npm.cmd":"npm",["run","research:preflight"],{cwd:WT,encoding:"utf8",maxBuffer:1<<29,shell:true});
fs.writeFileSync(A,base);
const txt=(r.stdout||"")+(r.stderr||"");
fs.writeFileSync(path.join("t316","preflight-"+modo+".txt"),txt);
const linhas=txt.split("\n");
console.log(modo,"exit",r.status,"linhas",linhas.length,"catraca:",linhas.filter(l=>/catraca de norma/.test(l)).length);

}

module.exports = { main };
if (require.main === module) main();
