// Interface: main() executa a rotina; o arquivo so roda sozinho sob require.main === module.
function main(){
const fs=require("fs");
let s=fs.readFileSync("nw4.cpp","utf8");
const once=(a,b)=>{const n=s.split(a).length-1; if(n!==1) throw new Error("ocorrencias "+n+" de: "+a); s=s.replace(a,()=>b);};
once("    for(auto&s:samples){lxs.push_back(log(s.X)); sys.push_back(s.s2r);}","    for(auto&s:samples){if(s.X<5e2||s.X>5e6)continue;lxs.push_back(log(s.X)); sys.push_back(s.s2r);}");
const blocoOld="    double mu = S2 / total_p;  // linear drift per prime\n    printf(\"  mu_linear = %.8f\\n\", mu);\n";
const bloco=`    // === T-104: as tres leituras de mu, todas impressas ===
    // R1 (intacta), R2 (incremento sobre a faixa das amostras restritas, ESCOLHIDA),
    // R3 (media das razoes cumulativas das amostras restritas).
    double mu_R1 = S2 / total_p;
    double mu_R2 = 0.0, mu_R3 = 0.0;
    {
        const Sample *first = nullptr, *last = nullptr;
        double acc = 0.0; long long cnt = 0;
        for (auto &s : samples) {
            if (s.X < 5e2 || s.X > 5e6) continue;
            if (!first) first = &s;
            last = &s;
            if (s.pi_x > 0) { acc += s.s2r / (double)s.pi_x; cnt++; }
        }
        if (first && last && last->pi_x > first->pi_x)
            mu_R2 = (last->s2r - first->s2r) / (double)(last->pi_x - first->pi_x);
        if (cnt > 0) mu_R3 = acc / (double)cnt;
        printf("  MU_JANELA amostras_na_uniao=%lld X_primeira=%.6f X_ultima=%.6f\\n",
               cnt, first ? first->X : 0.0, last ? last->X : 0.0);
    }
    printf("  MU_R1_intacta          = %.12f\\n", mu_R1);
    printf("  MU_R2_incremento       = %.12f\\n", mu_R2);
    printf("  MU_R3_media_de_razoes  = %.12f\\n", mu_R3);
    double mu = mu_R2;   // T-104: leitura R2, ver bundle/instrucoes.md defeito 1
    printf("  mu_linear = %.8f\\n", mu);
`;
once(blocoOld,bloco);
fs.writeFileSync("dd.cpp",s);
const cnt=(a)=>s.split(a).length-1;
const chk=[["double mu = S2 / total_p;  // linear drift per prime",0],["double mu = mu_R2;",1],["MU_R2_incremento",1],["if(s.X<5e2||s.X>5e6)continue;",1],["w<NW;w++",0],["w<NW_CV;w++",3],["wi<NW;wi++",1],["int NW=7;",1]];
for(const [a,e] of chk) console.log(cnt(a)===e?"OK":"FALHA",cnt(a),e,a);
}
module.exports={main};
if (require.main === module) main();
