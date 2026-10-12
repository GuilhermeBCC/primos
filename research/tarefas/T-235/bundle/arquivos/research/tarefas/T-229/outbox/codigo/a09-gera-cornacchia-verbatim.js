// research-meta
// id: research.tarefas.t-229.a09-gera-cornacchia-verbatim
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-09
// atualizado_em: 2026-10-09
//
// Copia VERBATIM as linhas 1..(linha de "// Fallback brute-force Eisenstein") - 1 da copia
// congelada de m2_ec_fast.cpp no bundle de T-229 (includes, mulmod, powmod, modinv e a funcao
// `cornacchia` inteira) e acrescenta um `main` de contagem. Nada da funcao e alterado.
// Saida: o .cpp gerado no caminho do argumento 2.
// Uso: node a09-gera-cornacchia-verbatim.js <m2_ec_fast.cpp do bundle> <saida.cpp>
const fs = require("fs");
const crypto = require("crypto");
function main() {
  const [src, out] = process.argv.slice(2);
  const raw = fs.readFileSync(src);
  const linhas = raw.toString("utf8").split("\n");
  const fim = linhas.findIndex((l) => l.startsWith("// Fallback brute-force Eisenstein"));
  if (fim < 0) { console.error("marcador nao achado"); process.exitCode = 2; return; }
  const corpo = linhas.slice(0, fim).join("\n");
  const main = `
// ---- main de contagem acrescentado por T-229 (nao faz parte de m2_ec_fast.cpp) ----
int main(int argc,char**argv){
    i64 PMAX = argc>1 ? atoll(argv[1]) : 1000000;
    std::vector<char> c(PMAX+1,0); c[0]=c[1]=1;
    for(i64 i=2;i*i<=PMAX;i++) if(!c[i]) for(i64 j=i*i;j<=PMAX;j+=i) c[j]=1;
    i64 pi6=0; for(i64 i=2;i<=1000000 && i<=PMAX;i++) if(!c[i]) pi6++;
    printf("ground_truth pi(min(PMAX,10^6)) = %lld (esperado 78498 se PMAX>=10^6)\\n", pi6);
    i64 total=0, falha=0, falha_cubo=0, cubo=0;
    for(i64 p=7;p<=PMAX;p++){
        if(c[p]||p%3!=1) continue;
        total++;
        i64 g=2; while(powmod(g,(p-1)/2,p)!=p-1) g++;
        bool ehCubo = powmod(g,(p-1)/3,p)==1;
        if(ehCubo) cubo++;
        int s=0,t=0; bool ok=cornacchia(p,s,t);
        if(ok && (i64)s*s+(i64)s*t+(i64)t*t!=p){ printf("ERRO: cornacchia true com s,t errados em p=%lld\\n",p); return 1; }
        if(!ok){ falha++; if(ehCubo) falha_cubo++; }
    }
    printf("faixa: p = 1 mod 3, 7 <= p <= %lld\\n", PMAX);
    printf("primos_na_faixa = %lld\\n", total);
    printf("g_cubo = %lld\\n", cubo);
    printf("cornacchia_false_total = %lld\\n", falha);
    printf("cornacchia_false_com_g_cubo = %lld\\n", falha_cubo);
    printf("cornacchia_false_com_g_nao_cubo = %lld\\n", falha-falha_cubo);
    return 0;
}
  `;
  fs.writeFileSync(out, corpo + "\n#include <cstdlib>\n" + main);
  console.log(`fonte sha256 (bytes brutos) = ${crypto.createHash("sha256").update(raw).digest("hex")}`);
  console.log(`linhas copiadas verbatim = 1..${fim} de ${linhas.length}`);

}

module.exports = { main };

if (require.main === module) main();
