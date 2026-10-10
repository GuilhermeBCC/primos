// research-meta
// id: research.tarefas.t-229.a09-cubo-do-nao-residuo
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-09
// atualizado_em: 2026-10-09
//
// T-229, afirmacao A-09 (m2_ec_fast.cpp, l.16-22 do bundle): a funcao `cornacchia` toma
// g = menor nao-residuo QUADRATICO (laco `g=2; while(powmod(g,(p-1)/2,p)!=p-1) g++`) e usa
// w = g^((p-1)/3) como raiz cubica primitiva da unidade. Isso so vale se g NAO for cubo mod p.
// Quando g e cubo, w = 1, r = 2w+1 = 3, e r^2 = 9 nao e -3 mod p (p > 3), logo a reducao
// devolve lixo, a checagem s^2+st+t^2 == p falha e o chamador cai em `eisenstein_bf` (O(sqrt p)).
// Este script CONTA, para p = 1 mod 3 em [7, PMAX], quantos primos caem nesse caso, e
// publica max n(p) na faixa (custo do laco de busca). Nao executa o .cpp: reproduz so as
// duas linhas do laco e da potencia, com BigInt (sem __int128).
//
// Uso: node a09-cubo-do-nao-residuo.js [PMAX=1000000]

const PMAX = Number(process.argv[2] || 1000000);

function crivo(n) {
  const c = new Uint8Array(n + 1); c[0] = c[1] = 1;
  for (let i = 2; i * i <= n; i++) if (!c[i]) for (let j = i * i; j <= n; j += i) c[j] = 1;
  return c;
}
function powmod(b, e, m) {
  let r = 1n; b = BigInt(b) % BigInt(m); let E = BigInt(e); const M = BigInt(m);
  while (E > 0n) { if (E & 1n) r = (r * b) % M; b = (b * b) % M; E >>= 1n; }
  return r;
}

function main() {
  const c = crivo(Math.max(PMAX, 1000000));
  // ground truth (papel §3): pi(10^6) = 78498
  let pi6 = 0; for (let i = 2; i <= 1000000; i++) if (!c[i]) pi6++;
  console.log(`ground_truth pi(10^6) = ${pi6} (esperado 78498) ${pi6 === 78498 ? "OK" : "FALHOU"}`);
  if (pi6 !== 78498) { process.exitCode = 1; return; }
  // ground truth n(p): n(7)=3, n(13)=2, n(73)=5, n(1009)=11 (tabela MED-C081 §9 para 13, 73, 1009)
  const nqr = (p) => { let g = 2; while (powmod(g, (p - 1) / 2, p) !== BigInt(p - 1)) g++; return g; };
  const gt = [[13, 2], [73, 5], [1009, 11], [7, 3]];
  for (const [p, n] of gt) { const v = nqr(p); console.log(`ground_truth n(${p}) = ${v} (esperado ${n}) ${v === n ? "OK" : "FALHOU"}`); if (v !== n) { process.exitCode = 1; return; } }

  // Porte linha a linha de `cornacchia` (m2_ec_fast.cpp l.16-65 do bundle), para p <= 1e6
  // (produtos < 2^53, aritmetica de Number exata). Devolve true se achou s,t com s^2+st+t^2 = p.
  function cornacchiaCpp(p) {
    if (p === 3 || p === 7) return true;
    if (p % 3 !== 1) return false;
    let g = 2; while (powmod(g, (p - 1) / 2, p) !== BigInt(p - 1)) g++;
    const w = Number(powmod(g, (p - 1) / 3, p));
    let r = (2 * w + 1) % p; if (r < 0) r += p;
    if ((r * r) % p !== (((p - 3) % p) + p) % p) r = p - r;
    let r0 = r; if (r0 > p) r0 -= p;
    let a = p, b = r0;
    const lim = Math.trunc(Math.sqrt(p) * 1.16) + 1;
    while (b > lim) { const t = a % b; a = b; b = t; }
    for (let sign = 0; sign < 2; sign++) {
      const bb = sign ? a : b;
      for (let k = 0; k < 4; k++) {
        let u = bb; if (k >= 2) u = 2 * p - bb; if (k % 2 === 1) u = p - bb;
        if (u < 0 || u > 2 * p) continue;
        const rem = 4 * p - u * u;
        if (rem < 0 || rem % 3 !== 0) continue;
        const v2 = rem / 3; const v = Math.round(Math.sqrt(v2));
        if (v * v !== v2) continue;
        if ((u - v) % 2 === 0 && (u - v) >= 0) { const s = (u - v) / 2, t = v; if (s * s + s * t + t * t === p) return true; }
        if ((u + v) % 2 === 0 && (u + v) >= 0) { const s = (u + v) / 2, t = v; if (s * s + s * t + t * t === p) return true; }
        if ((u - v) % 2 === 0) { const ss = Math.abs((u - v) / 2), tt = v; if (ss * ss + ss * tt + tt * tt === p) return true; }
      }
    }
    return false;
  }

  let total = 0, cubo = 0, maxN = 0, maxNp = 0; const exemplos = [];
  let falhaCubo = 0, falhaNaoCubo = 0;
  for (let p = 7; p <= PMAX; p++) {
    if (c[p] || p % 3 !== 1) continue;
    total++;
    const g = nqr(p);
    if (g > maxN) { maxN = g; maxNp = p; }
    const w = powmod(g, (p - 1) / 3, p);
    const ok = cornacchiaCpp(p);
    if (w === 1n) { cubo++; if (!ok) falhaCubo++; if (exemplos.length < 10) exemplos.push(`${p}:g=${g}`); }
    else if (!ok) falhaNaoCubo++;
  }
  console.log(`cornacchia_porte_devolve_false_quando_g_e_cubo = ${falhaCubo}`);
  console.log(`cornacchia_porte_devolve_false_quando_g_nao_e_cubo = ${falhaNaoCubo}`);
  console.log(`faixa: primos p = 1 mod 3, 7 <= p <= ${PMAX}`);
  console.log(`primos_na_faixa = ${total}`);
  console.log(`g_menor_nao_residuo_e_cubo (w = 1, Cornacchia cai no fallback O(sqrt p)) = ${cubo}`);
  console.log(`fracao = ${(cubo / total).toFixed(4)}`);
  console.log(`primeiros_exemplos = ${exemplos.join(", ")}`);
  console.log(`max_n(p)_na_faixa = ${maxN} em p = ${maxNp}`);

}

module.exports = { crivo, powmod, main };

if (require.main === module) main();
