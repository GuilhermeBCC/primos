// research-meta
// id: research.avaliacoes.estudo-prova-rh-2026-11-22.brinquedos.tau-bebe
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Teste de brinquedo do estudo da prova anunciada da RH: mecanismo isolado, nao verifica a prova.
// Bebe do lema `kink` + `ask_add_Mn` (PartnerCountOfCentral.lean). So a parte principal do tau, primo grande.
// Roda de n casas (n par). Topo tipo V = casa par. Conta inteira: tudo vezes q^E, series cortadas em E = 2n.
//   lucro = soma(todos) a/q^e - soma(topos nao V) min(a/q^e, W)      (e impar)
//   ASK   = soma(todos) max(0, a/q^e - W)
//   tau   = soma(y nao V) min(W y, a(x)/q^d), x = topo V mais perto para tras
//   afirma: ASK + tau <= lucro
// Fora do modelo: Pr, folgas, arredondamentos, Dp, primo pequeno e a soma nos primos.
'use strict';
let casos = 0, falhas = 0, iguais = 0;
const ruim = { 'sem cupom': 0, 'olhar para frente': 0, 'sem o minimo': 0, 'cobrar dobrado': 0 };
for (const q of [2, 3, 5]) for (const n of [2, 4, 6, 8]) {
  if (q === 5 && n === 8) continue; // passaria do inteiro exato
  const E = 2 * n, pot = Array.from({ length: E + 1 }, (_, e) => q ** (E - e)), U = q ** E;
  // seis estados por casa: sem topo (W) ou com topo (a,W)
  const est = [[-1, 1], [-1, 4], [1, 1], [1, 4], [20, 1], [20, 4]];
  for (let c = 0; c < 6 ** n; c++) {
    const a = [], W = [];
    for (let i = 0, r = c; i < n; i++, r = Math.floor(r / 6)) { a.push(est[r % 6][0]); W.push(est[r % 6][1]); }
    let ask = 0, lucro = 0, semCupom = 0;
    for (let s = 0; s < n; s++) if (a[s] >= 0) for (let e = 1; e < E; e += 2) {
      const A = a[s] * pot[e], w = W[(s + e) % n] * U, m = Math.min(A, w);
      ask += A - m; semCupom += A - m;
      lucro += s % 2 ? A - m : A;
    }
    let tau = 0, frente = 0, semMin = 0;
    for (let y = 1; y < n; y += 2) if (a[y] >= 0) {
      let achou = false;
      for (let d = 1; d < n; d += 2) {
        const x = (y - d + n) % n; if (a[x] < 0) continue;
        const A = a[x] * pot[d], m = Math.min(W[y] * U, A);
        if (!achou) { tau += m; semMin += A; achou = true; }
      }
      for (let d = 1; d < n; d += 2) {
        const x = (y + d) % n; if (a[x] < 0) continue;
        frente += Math.min(W[y] * U, a[x] * pot[d]); break;
      }
    }
    casos++;
    if (ask + tau > lucro) falhas++;
    if (ask + tau === lucro) iguais++;
    if (ask + tau > semCupom) ruim['sem cupom']++;
    if (ask + frente > lucro) ruim['olhar para frente']++;
    if (ask + semMin > lucro) ruim['sem o minimo']++;
    if (ask + 2 * tau > lucro) ruim['cobrar dobrado']++;
  }
}
console.log(`casos=${casos} falhas=${falhas} iguais=${iguais} | ` + Object.entries(ruim).map(([k, v]) => `mutante ${k} quebra=${v}`).join(' | '));
