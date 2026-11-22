// research-meta
// id: research.tarefas.T-286.outbox.codigo.verificacao-independente
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Verificacao independente (T-286, ator cientifico-T286-s1). NAO importa o contador do lab.
// Quantidades: (1) C(4343,2081) squarefree? (maior_menor_parte reportado pelo lab para K=2);
// (2) A(2,2,N) por Legendre direto, N=2000, contra 21998 do lab; (3) para D=3 e D=4, N pequeno:
// todo vetor com multinomial squarefree tem C(n,k2) squarefree (k2 = segunda maior parte) e
// A <= D*r*soma_{n<=N, k<=n/2, C(n,k) sqfree}(k+1)^(r-1)  (passo "reducao" da prova).
'use strict';
const N0 = 4400, P = [];
for (let i = 2; i <= N0; i++) { let ok = true; for (const p of P) { if (p * p > i) break; if (i % p === 0) { ok = false; break; } } if (ok) P.push(i); }
const leg = (n, p) => { let r = 0; for (let q = p; q <= n; q *= p) r += Math.floor(n / q); return r; };
function sqfreeMulti(parts) { // multinomial (soma parts)!/prod parts_i! sem p^2
  const n = parts.reduce((a, b) => a + b, 0);
  for (const p of P) { if (p > n) break; let e = leg(n, p); for (const x of parts) e -= leg(x, p); if (e >= 2) return false; }
  return true;
}
const sq = (n, k) => sqfreeMulti([k, n - k]);
function principal() {
  const out = [];
  out.push(`C(4343,2081) squarefree: ${sq(4343, 2081)}`);
  let c2 = 0; for (let n = 0; n <= 2000; n++) for (let k = 0; k <= n; k++) if (sq(n, k)) c2++;
  out.push(`A(2,2,2000) por Legendre direto: ${c2} (lab: 21998)`);
  for (const [D, N] of [[3, 120], [4, 40]]) {
    const r = D - 1; let A = 0, violacoes = 0;
    const rec = (xs, s) => {
      if (xs.length === D) {
        if (!sqfreeMulti(xs)) return; A++;
        const o = [...xs].sort((a, b) => b - a);
        if (!sq(s, o[1])) violacoes++;
        return;
      }
      for (let x = 0; s + x <= N; x++) rec([...xs, x], s + x);
    };
    rec([], 0);
    let B = 0;
    for (let n = 0; n <= N; n++) for (let k = 0; 2 * k <= n; k++) if (sq(n, k)) B += (k + 1) ** (r - 1);
    B *= D * r;
    out.push(`D=${D} N=${N}: A(D,2,N)=${A}; violacoes_da_reducao=${violacoes}; cota D*r*soma=${B}; A<=cota: ${A <= B}; A>=D*N+1: ${A >= D * N + 1}`);
  }
  return out.join('\n');
}
module.exports = { leg, sqfreeMulti, sq, principal };
if (require.main === module) console.log(principal());
