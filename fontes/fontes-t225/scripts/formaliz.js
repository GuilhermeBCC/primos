const fs=require("fs");const t=fs.readFileSync(process.argv[2],"utf8").replace(/\r\n/g,"\n");const names=process.argv.slice(3);
const L=t.split("\n");const out=[];
const si=L.findIndex(l=>/^status:/.test(l));out.push(...L.slice(si,si+3));
for(let i=si;i<L.length;i++){const m=L[i].match(/comparator_config: ComparatorChallenges\/(\w+)\.json/);if(m&&names.includes(m[1])){let j=i;const blk=[L[i]];while(++j<L.length&&L[j].trim()&&!/^\s*- comparator_config/.test(L[j]))blk.push(L[j]);out.push("",...blk);}}
const ri=L.findIndex(l=>/^review:/.test(l));out.push("",...L.slice(ri,ri+2));
console.log(out.join("\n"));
