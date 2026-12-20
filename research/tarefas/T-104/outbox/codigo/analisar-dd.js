// T-104: le as saidas saida_dd_*.txt e gera tabelas. Uso: node analisar-dd.js <pasta-tabelas>
// Interface: main() executa a rotina; o arquivo so roda sozinho sob require.main === module.
function main(){
const fs=require("fs"),path=require("path"),crypto=require("crypto"),cp=require("child_process");
const dir=process.argv[2]; const here=__dirname;
const esc=["1e6","1e7","1e8","1e9"];
const T096={ "1e6":{base:"0.414918165457",amb:"0.415582044617",restr:6.638792e-4,livre:6.638792e-4},
 "1e7":{base:"0.474195881933",amb:"0.471077861798",restr:-3.118020e-3,livre:-3.050803e-3},
 "1e8":{base:"0.455760473621",amb:"0.454167687886",restr:-1.592786e-3,livre:1.833662e-3},
 "1e9":{base:"0.454876448575",amb:"0.456202873555",restr:1.326425e-3,livre:4.989895e-4}};
const T096coef={"baseline":{"1e6":[0.12853071,884.0233,-7464.7859,0.635],"1e7":[0.12569862,4501.4136,-41457.3163,0.523655],"1e8":[0.12655748,26301.5938,-261878.4494,0.436796],"1e9":[0.12652340,166987.7708,-1788483.4390,0.376120]},
 "ambas":{"1e6":[0.12853071,869.0340,-7292.9908,0.632488],"1e7":[0.12569862,4438.9403,-40650.6975,0.521346],"1e8":[0.12655748,26054.8506,-258375.9578,0.435429],"1e9":[0.12652340,165737.4882,-1769211.1781,0.375183]}};
function rd(v,e,s=""){const f=path.join(dir,`saida_dd_${v}_${e}${s}.txt`);return fs.existsSync(f)?fs.readFileSync(f,"utf8"):null;}
function parse(t){ if(!t||!/tempo_de_parede_s/.test(t))return null; const g=re=>{const m=t.match(re);return m?m[1]:null};
 const refino={};for(const m of t.matchAll(/^\s*REFINO (RAW|LINEAR|LOG|LOGFIT)\s+(\S+) (\S+) (\S+)\s+(\d+) (\S+)/gm))refino[m[1]]={grade:m[2],ref:m[3],bracket:m[4],iters:+m[5],estado:m[6]};
 const th=t.match(/RESULTADO[\s\S]*?theta_Riemann/); 
 return {refino,R1:g(/MU_R1_intacta\s*=\s*(\S+)/),R2:g(/MU_R2_incremento\s*=\s*(\S+)/),R3:g(/MU_R3_media_de_razoes\s*=\s*(\S+)/),
  janela:g(/(MU_JANELA[^\n]*)/),A:g(/Log fit: S2 ~ (\S+) \*/),B:g(/\* ln\(X\) \+ \((\S+)\)/),R2fit:g(/R2=(\S+)/),total:g(/Total: (\d+) primos/),
  amostras:g(/(\d+) amostras em/),wall:g(/tempo_de_parede_s=(\S+)/),cpu:g(/cpu_user_s=(\S+)/),
  sha:crypto.createHash("sha256").update(t.replace(/\r\n/g,"\n")).digest("hex")}; }
const P={};for(const v of["baseline","ambas"])for(const e of esc){P[v+e]=parse(rd(v,e));}
let o="";const L=s=>{o+=s+"\n"};
L("# serie duplamente restrita: alpha_refinado da linha REFINO LINEAR (12 digitos); ambas - baseline");
L("escala | alpha_ref(baseline) | alpha_ref(ambas) | duplamente_restrito(ambas-baseline) | restrito_T096 | |dd-restrito| | multiplos_de_1e-5 | veredito_1e-5");
let fora=0,n=0;const serie={};
for(const e of esc){const b=P["baseline"+e],a=P["ambas"+e]; if(!b||!a){L(`${e} | (corrida ausente ou incompleta)`);continue;}
 const d=parseFloat(a.refino.LINEAR.ref)-parseFloat(b.refino.LINEAR.ref); serie[e]=d; const dif=Math.abs(d-T096[e].restr); n++; if(dif>1e-5)fora++;
 L(`${e} | ${b.refino.LINEAR.ref} | ${a.refino.LINEAR.ref} | ${d.toExponential(6)} | ${T096[e].restr.toExponential(6)} | ${dif.toExponential(3)} | ${(dif/1e-5).toExponential(3)} | ${dif<=1e-5?"DENTRO":"FORA"}`);}
L(`pontos avaliados=${n} fora_de_1e-5=${fora}. Criterio de morte (todos os pontos dentro) ${n===4&&fora===0?"DISPAROU":"NAO disparou"} (se n<4, a serie esta incompleta)`);
fs.writeFileSync(path.join(dir,"tabela_serie_dd.txt"),o);o="";
L("# tabela_coeficientes: mu_R1, mu_R2, mu_R3, A, B, R2 de cada corrida, ao lado de T-096:resultado secao 10 (faixa inteira)");
L("corrida | mu_R1 | mu_R2 (usada) | mu_R3 | A(C_log) | B | R2 | | T096 mu | T096 A | T096 B | T096 R2 | MU_JANELA");
for(const v of["baseline","ambas"])for(const e of esc){const r=P[v+e];if(!r){L(`${v} ${e} | ausente`);continue;}const t=T096coef[v][e];
 L(`${v} ${e} | ${r.R1} | ${r.R2} | ${r.R3} | ${r.A} | ${r.B} | ${r.R2fit} | | ${t[0]} | ${t[1]} | ${t[2]} | ${t[3]} | ${r.janela}`);}
fs.writeFileSync(path.join(dir,"tabela_coeficientes.txt"),o);o="";
L("# tabela_comparacao_t096: NIVEL e contraste. alpha_refinado LINEAR: duplamente restrito | restrito (T-096) | livre (T-094/T-089 -> contraste livre so)");
L("escala | ambas-baseline duplamente restrito | restrito T-096 | livre T-094 (secao 11)");
for(const e of esc)L(`${e} | ${serie[e]!==undefined?serie[e].toExponential(6):"ausente"} | ${T096[e].restr.toExponential(6)} | ${T096[e].livre.toExponential(6)}`);
L("NIVEL: alpha_ref LINEAR baseline/ambas duplamente restrito vs T-096 (restrito):");
for(const e of esc){const b=P["baseline"+e],a=P["ambas"+e];if(b&&a)L(`${e} | baseline dd ${b.refino.LINEAR.ref} vs T096 ${T096[e].base} (dif ${(parseFloat(b.refino.LINEAR.ref)-parseFloat(T096[e].base)).toExponential(3)}) | ambas dd ${a.refino.LINEAR.ref} vs T096 ${T096[e].amb} (dif ${(parseFloat(a.refino.LINEAR.ref)-parseFloat(T096[e].amb)).toExponential(3)})`);}
fs.writeFileSync(path.join(dir,"tabela_comparacao_t096.txt"),o);o="";
L("# tabela_por_modo: alpha_refinado (e estado) por modo, reportado, nao concluido");
L("corrida | RAW(estado) | LINEAR | LOG | LOGFIT");
for(const v of["baseline","ambas"])for(const e of esc){const r=P[v+e];if(!r)continue;const f=m=>`${r.refino[m].ref}(${r.refino[m].estado},it=${r.refino[m].iters})`;L(`${v} ${e} | ${f("RAW")} | ${f("LINEAR")} | ${f("LOG")} | ${f("LOGFIT")}`);}
fs.writeFileSync(path.join(dir,"tabela_por_modo.txt"),o);o="";
L("# tempos e digests (tempo de parede de varias corridas simultaneas na mesma maquina: nao e denominador, OP-440)");
for(const v of["baseline","ambas"])for(const e of esc){const r=P[v+e];if(r)L(`${v} ${e} wall_s=${r.wall} cpu_user_s(bash time, subcontabiliza no MSYS)=${r.cpu} total_primos=${r.total} amostras=${r.amostras} sha256_saida_lf=${r.sha}`);}
fs.writeFileSync(path.join(dir,"tabela_tempos_digests.txt"),o);o="";
L("# curvatura da bacia (curvatura.js, janela fixa 5.0e-4 em alpha)");
for(const v of["baseline","ambas"])for(const e of esc){const r=P[v+e];if(!r)continue;const out=cp.spawnSync("node",[path.join(here,"curvatura.js"),path.join(dir,`saida_dd_${v}_${e}.txt`),r.refino.LINEAR.ref,"5.0e-4"],{encoding:"utf8"});L(`${v} ${e}: ${out.stdout.replace(/\s+/g," ")}${out.stderr?" ERR "+out.stderr:""}`);}
fs.writeFileSync(path.join(dir,"saida_curvatura.txt"),o);o="";
L("# diffs de reproducao (saida de cada _repro contra a primeira corrida, sem as linhas de cabecalho/tempo)");
const strip=t=>t.split(/\r?\n/).filter(l=>!/^(sha256_binario|sha256_copia_editada|compilacao|variante=|tempo_de_parede|fim=|# T-104|\s+Tempo:|Tempo total|.*ETA)/.test(l)).filter(l=>!/^\s+Tempo:/.test(l));
for(const v of["baseline","ambas"])for(const e of esc){const a=rd(v,e),b=rd(v,e,"_repro");if(!a||!b)continue;const A=strip(a),B=strip(b);let nd=0;const ex=[];for(let i=0;i<Math.max(A.length,B.length);i++)if(A[i]!==B[i]){nd++;if(ex.length<5)ex.push(`  linha ${i}: ${A[i]} || ${B[i]}`);}L(`${v} ${e}: linhas_comparadas=${A.length} linhas_diferentes=${nd}`);ex.forEach(x=>L(x));}
fs.writeFileSync(path.join(dir,"saida_diffs.txt"),o);
console.log("ok",fs.readFileSync(path.join(dir,"tabela_serie_dd.txt"),"utf8"));
}
module.exports={main};
if (require.main === module) main();
