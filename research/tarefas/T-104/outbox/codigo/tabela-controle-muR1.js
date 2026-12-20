// T-104: compara o controle mu=R1 (saida_controle_muR1_*) com T-096 (restrito) e com a serie dd (mu=R2). Uso: node tabela-controle-muR1.js <pasta-tabelas>
// Interface: main() executa a rotina; o arquivo so roda sozinho sob require.main === module.
function main(){
const fs=require("fs"),path=require("path"); const dir=process.argv[2];
const T096={"1e6":{base:"0.414918165457",amb:"0.415582044617"},"1e7":{base:"0.474195881933",amb:"0.471077861798"},"1e8":{base:"0.455760473621",amb:"0.454167687886"},"1e9":{base:"0.454876448575",amb:"0.456202873555"}};
const ref=(f)=>{const p=path.join(dir,f);if(!fs.existsSync(p))return null;const m=fs.readFileSync(p,"utf8").match(/REFINO LINEAR\s+\S+\s+(\S+)/);return m?m[1]:null;};
let o="# controle mu=R1: alpha_ref LINEAR (12 digitos) contra T-096:resultado (restrito) e contra a serie dd com mu=R2\nescala | baseline R1 | T096 baseline | igual(12 dig) | ambas R1 | T096 ambas | igual(12 dig) | ambas-baseline R1 | ambas-baseline R2 (dd)\n";
for(const e of ["1e6","1e7","1e8","1e9"]){const b=ref(`saida_controle_muR1_baseline_${e}.txt`),a=ref(`saida_controle_muR1_ambas_${e}.txt`);
 const bd=ref(`saida_dd_baseline_${e}.txt`),ad=ref(`saida_dd_ambas_${e}.txt`);
 if(!b||!a){o+=`${e} | (controle ausente ou incompleto)\n`;continue;}
 o+=`${e} | ${b} | ${T096[e].base} | ${b===T096[e].base} | ${a} | ${T096[e].amb} | ${a===T096[e].amb} | ${(parseFloat(a)-parseFloat(b)).toExponential(6)} | ${(parseFloat(ad)-parseFloat(bd)).toExponential(6)}\n`;}
fs.writeFileSync(path.join(dir,"tabela_controle_muR1.txt"),o);console.log(o);
}
module.exports={main};
if (require.main === module) main();
