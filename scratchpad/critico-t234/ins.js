const fs=require("fs");
const r=fs.readFileSync("research/tarefas/T-234/outbox/resultado.md","utf8");
const b=r.match(/```latex\r?\n([\s\S]*?)```/)[1];
let t=fs.readFileSync("artigos/05_riemann_geometric_constraint/pt/main.tex","utf8").split(/\r?\n/);
const i=98;
console.log(i+1, t[97], t[98]);
t.splice(i,0,b.trimEnd());
fs.writeFileSync("scratchpad/critico-t234/main.tex",t.join("\n").replace("amsmath,amssymb,amsthm","amsmath,amssymb"));
