const fs=require("fs");const t=fs.readFileSync(process.argv[2],"utf8");
const fams=process.argv.slice(3);
const lines=t.split("\n");let cur=null;const out={};
for(const l of lines){const m=l.match(/^\*\*(\d{3})\. /);if(m){cur=m[1];out[cur]=[];}
 if(cur&&fams.includes(cur))out[cur].push(l);}
for(const f of fams){console.log("=====",f);console.log(out[f].filter(x=>x.trim()&&!/^<\/?t/.test(x.trim())).join("\n"));}
