// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.op1063.densidade
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-07
// atualizado_em: 2026-12-07
// Triagem da OP-1063: viés de densidade do G(n,p) do gerador antigo. Para cada (n, p), sorteia o grafo como
// aleatorio(n, p, semente) de dobra-local.js (um gerador novo por grafo, semente dada) em S sementes, e compara a
// média de arestas com n(n-1)/2·p, em desvios-padrão da média binomial. Mesmo cálculo com mulberry32 como controle.
const lcg = s => () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
const mb = s => { let a = (s * 2654435761) >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let z = a; z = Math.imul(z ^ (z >>> 15), z | 1); z ^= z + Math.imul(z ^ (z >>> 7), z | 61); return ((z ^ (z >>> 14)) >>> 0) / 4294967296; }; };
// Semente do grafo s: s·7919 + n, s = 1..S. Colunas: z = (média de arestas − n(n−1)/2·p)/(dp da média binomial), e a
// densidade média (arestas/pares).
// Uso: node op1063/densidade.js [S=200]
const S = +(process.argv[2] || 200);
console.log('n    p   | antigo: z      densidade média | mulberry32: z  densidade média');
for (const n of [40, 100, 200, 300]) for (const p of [0.3, 0.5, 0.7, 0.9]) {
  const N = n * (n - 1) / 2, esp = N * p, dp = Math.sqrt(N * p * (1 - p) / S), r = [];
  for (const G of [lcg, mb]) { let soma = 0; for (let s = 1; s <= S; s++) { const rnd = G(s * 7919 + n); let m = 0; for (let k = 0; k < N; k++) if (rnd() < p) m++; soma += m; } r.push(((soma / S - esp) / dp).toFixed(1).padStart(7) + '   ' + (soma / S / N).toFixed(4)); }
  console.log(`${String(n).padEnd(4)} ${p.toFixed(1)} | ${r[0].padEnd(29)} | ${r[1]}`);
}
