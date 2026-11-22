// research-meta
// id: research.avaliacoes.estudo-prova-rh-2026-11-22.brinquedos.media-bebe
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Teste de brinquedo do estudo da prova anunciada da RH: mecanismo isolado, nao verifica a prova.
// Conta do lema da janela (GramWindow2 / windowFullAP), em versao pequena e exata.
// M(t) = matriz n x n com entradas soma c_i C(t,i), c_i inteiro, i <= del.
// Ruim em t = quantos expoentes de Smith >= E. Teto em W valores seguidos, p^h >= W e p^h >= del+1:
//   ruins <= n*del + [ W*(v(lider de det) + grau/(p-1)) + n*del*h ] / E
// E o teto do Lean multiplicado por W, com n*La0 no menor valor que ele permite. Analogia: so confere a aritmetica.
'use strict';
const INF = 1e9;
function v(x, p) { if (x === 0) return INF; let k = 0; while (x % p === 0) { x /= p; k++; } return k; }
function C(t, i) { let r = 1; for (let j = 0; j < i; j++) r = r * (t - j) / (j + 1); return r; }
function produto(k, R, fn, a = []) {
  if (a.length === k) return fn(a);
  for (let x = -R; x <= R; x++) { a.push(x); produto(k, R, fn, a); a.pop(); }
}
const r = { contas: 0, falhas: 0, passo: 0, zeros: 0, lider: 0 };
function testa(n, del, R) {
  produto(n * n * (del + 1), R, c => {
    const ent = (t, e) => { let s = 0; for (let i = 0; i <= del; i++) s += c[e * (del + 1) + i] * C(t, i); return s; };
    const det = t => n === 1 ? ent(t, 0) : ent(t, 0) * ent(t, 3) - ent(t, 1) * ent(t, 2);
    let dif = Array.from({ length: n * del + 1 }, (_, t) => det(t)), grau = -1, topo = 0;
    for (let d = 0; dif.length; d++) { if (dif[0] !== 0) { grau = d; topo = dif[0]; } dif = dif.slice(1).map((x, i) => x - dif[i]); }
    if (grau < 0) return;
    let fat = 1; for (let i = 2; i <= grau; i++) fat *= i;
    for (const p of [2, 3, 5]) {
      const vl = v(topo, p) - v(fat, p);
      for (const W of [1, 2, 4, 9, 16]) {
        let h = 1; while (p ** h < Math.max(W, del + 1)) h++;
        for (const t0 of [0, 1, 7]) for (const E of [1, 2, 3, 5]) {
          const conta = passo => {
            let q = 0;
            for (let j = 0; j < W; j++) {
              const t = t0 + passo * j, total = v(det(t), p);
              if (n === 1) { if (total >= E) q++; continue; }
              let m = INF; for (let e = 0; e < 4; e++) m = Math.min(m, v(ent(t, e), p));
              if (m >= E) q++;
              if ((total === INF ? INF : total - m) >= E) q++;
            }
            return q * E * (p - 1);
          };
          const base = W * (vl * (p - 1) + grau) + n * del * h * (p - 1), zero = n * del * E * (p - 1), q = conta(1);
          r.contas++;
          if (q > base + zero) r.falhas++;
          if (q > base) r.zeros++;                                        // mutante: esquecer as raizes
          if (q > base + zero - W * v(topo, p) * (p - 1)) r.lider++;      // mutante: esquecer o p que divide tudo
          if (conta(p) > base + zero) r.passo++;                          // mutante: numeros pulando de p em p
        }
      }
    }
  });
}
testa(1, 1, 8); testa(1, 2, 5); testa(1, 3, 3); testa(2, 1, 1);
console.log(`contas=${r.contas} falhas=${r.falhas} | mutante sem raizes quebra=${r.zeros} | mutante sem lider quebra=${r.lider} | mutante de p em p quebra=${r.passo}`);
