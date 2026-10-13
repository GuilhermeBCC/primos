const fs=require('fs');
function main(dir){ process.chdir(dir||'.');
for(const s of [6,7,8]){ if(!fs.existsSync(`out_nulo_${s}.txt`))continue;
const L=fs.readFileSync(`out_nulo_${s}.txt`,'utf8').split('\n').filter(l=>l.startsWith('SEED ')).map(l=>l.split(' ').slice(1).map(Number));
const r=L.filter(x=>x[0]>0);const q=(a,p)=>{a=[...a].sort((x,y)=>x-y);const i=p*(a.length-1),lo=Math.floor(i);return a[lo]+(a[Math.min(lo+1,a.length-1)]-a[lo])*(i-lo)};
for(const [nm,k] of [['mu',1],['theta_det',3],['theta_lin',4]]){const v=r.map(x=>x[k]);const m=v.reduce((a,b)=>a+b)/v.length;const sd=Math.sqrt(v.reduce((a,b)=>a+(b-m)**2,0)/(v.length-1));
console.log(s,nm,'n',v.length,'mean',m.toPrecision(6),'sd',sd.toPrecision(5),'min',Math.min(...v).toPrecision(6),'max',Math.max(...v).toPrecision(6),'p95t7',q(v,.95).toPrecision(6),'seed0',L[0][k]);}
const a=r.map(x=>Math.abs(x[1]));console.log(s,'|mu| p95t7',q(a,.95).toPrecision(6));}
}
module.exports={main};
if(require.main===module)main(process.argv[2]);
