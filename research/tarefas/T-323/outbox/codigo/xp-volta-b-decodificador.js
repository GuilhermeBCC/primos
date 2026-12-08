// research-meta
// id: research.labs.curvas-elipticas-schoof.experimentos.xp-volta-b-decodificador
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-07
// atualizado_em: 2026-12-07
// Volta B por fórmula: com c(D) = (1 - (D/p))/2 (p não divide D), a fórmula de traço de Brandt (Eichler; forma de Gross,
// LEMBRADA, não lida nesta sessão) dá, para p >= 11:
//   n   = (p-1)/12 + (2/3) c(-3) + (1/2) c(-4)
//   t_1 = tr B(2)          = c(-8) + 2 c(-7) + c(-4)
//   t_2 = tr B(4) + 2n     = 2n + (p-1)/12 + (3/2) c(-4) + 4 c(-15) + (8/3) c(-3) + 2 c(-7)     [B(2)^2 = B(4) + 2 B(1)]
// Decodificador (álgebra, sem tabela):  u = t_2 - 3n = c4 + 2 c3 + 2 c7 + 4 c15
//   c4 = u mod 2 ; c8 = (t_1 - c4) mod 2 ; c7 = (t_1 - c4 - c8)/2 ; c3 = ((u - c4)/2 - c7) mod 2 ;  p = 12n + 1 - 8 c3 - 6 c4
// Este script: (1) confere as três fórmulas contra os grafos medidos (n, tr M, tr M^2); (2) roda o decodificador nos
// valores MEDIDOS e confere que devolve p; (3) roda o decodificador nos valores das fórmulas até P2 (conferência do código).
// Uso: node xp-volta-b-decodificador.js [pMaxGrafos=3000] [pMaxFormula=1000000]
'use strict';
const { construirXp, tracos, legendre, ehPrimo } = require('./xp-ida-e-volta.js');
const PG = Number(process.argv[2] || 3000), PF = Number(process.argv[3] || 1000000);

const c = (D, p) => (1 - legendre(D, p)) / 2;
const formulas = p => {
  const A = (p - 1) / 12, c3 = c(-3, p), c4 = c(-4, p), c7 = c(-7, p), c8 = c(-8, p), c15 = c(-15, p);
  const n = A + (2 / 3) * c3 + (1 / 2) * c4;
  return { n, t1: c8 + 2 * c7 + c4, t2: 2 * n + A + 1.5 * c4 + 4 * c15 + (8 / 3) * c3 + 2 * c7 };
};
const quase = (a, b) => Math.abs(a - b) < 1e-9;
function decodificar(n, t1, t2) {
  const u = Math.round(t2 - 3 * n);
  const c4 = ((u % 2) + 2) % 2, c8 = (((t1 - c4) % 2) + 2) % 2, c7 = (t1 - c4 - c8) / 2;
  const v = (u - c4) / 2, c3 = (((v - c7) % 2) + 2) % 2, c15 = (v - c7 - c3) / 2;
  const valido = [c3, c4, c7, c8, c15].every(x => x === 0 || x === 1);
  return { p: 12 * n + 1 - 8 * c3 - 6 * c4, valido };
}

// [T-323] unica mudanca em relacao ao original do lab: o corpo abaixo foi movido para principal() e roda sob require.main===module (portao CODIGO_SEM_INTERFACE); a logica e identica.
function principal() {
// (1) e (2): grafos medidos
let nG = 0, fN = 0, fT1 = 0, fT2 = 0, fDec = 0; const ex = [];
const t0 = Date.now();
for (let p = 5; p <= PG; p++) {
  if (!ehPrimo(p)) continue;
  const X = construirXp(p), [t1, t2] = tracos(X, 2);
  if (p < 11) { console.log(`p=${p} (fora do domínio p>=11): n=${X.n} t1=${t1} t2=${t2} -> decodifica ${decodificar(X.n, t1, t2).p}`); continue; }
  nG++; const F = formulas(p);
  if (!quase(F.n, X.n)) fN++; if (!quase(F.t1, t1)) fT1++; if (!quase(F.t2, t2)) { fT2++; if (ex.length < 5) ex.push({ p, t2, formula: F.t2 }); }
  const d = decodificar(X.n, t1, t2); if (d.p !== p || !d.valido) { fDec++; if (ex.length < 5) ex.push({ p, dec: d }); }
}
console.log(`grafos medidos, 11<=p<=${PG}: ${nG} (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
console.log(`  fórmula de n: falhas ${fN}; fórmula de t_1: falhas ${fT1}; fórmula de t_2: falhas ${fT2}`);
console.log(`  decodificador nos valores MEDIDOS devolve p: falhas ${fDec}`, ex);

// (3): decodificador nos valores das fórmulas
let nF = 0, fF = 0;
for (let p = 11; p <= PF; p += 2) { if (!ehPrimo(p)) continue; nF++; const F = formulas(p), d = decodificar(Math.round(F.n), Math.round(F.t1), Math.round(F.t2)); if (d.p !== p || !d.valido) fF++; }
console.log(`decodificador nos valores das FÓRMULAS, 11<=p<=${PF}: ${nF} primos, falhas ${fF}`);
}
module.exports = { formulas, decodificar };
if (require.main === module) principal();
