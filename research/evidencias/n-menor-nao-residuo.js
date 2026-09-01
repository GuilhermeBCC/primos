// research-meta
// id: research.evidencias.n-menor-nao-residuo
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-31
// atualizado_em: 2026-08-31
//
// n-menor-nao-residuo.js — produtor da coluna n(p) de MED-C081 secao 9 (OP-206)
//
// n(p) = menor inteiro positivo que NAO e residuo quadratico modulo p.
// {0,1,...,n(p)-1} e clique do grafo de Paley P_p porque toda diferenca nesse
// segmento e < n(p) e portanto residuo quadratico (definicao de n(p)); logo
// omega(P_p) >= n(p) — a cota inferior usada em MED-C081 secao 2 e secao 6.
//
// omega-paley-exato.c (o produtor das colunas p,omega,ratio) NAO computa esta
// coluna: `grep -i "residuo\|residue\|n(p)\|nqr" research/evidencias/omega-paley-exato.c`
// devolve zero. Nenhum artefato anterior que a produziu foi congelado no
// repositorio (os dois scripts citados em MED-C081 secao 6/§reproducao —
// checks.js do executor de T-052 e a peneira independente do revisor — nao
// sobreviveram fora de prosa). Este arquivo e o produtor nomeado e congelado.
//
// Uso: node n-menor-nao-residuo.js <p_max>
// Imprime p,n(p) para todo primo p = 1 mod 4, p <= p_max (mesma faixa de MED-C081 secao 9).

function ehPrimo(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
  return true;
}

function residuosQuadraticos(p) {
  const rq = new Set();
  for (let x = 1; x < p; x++) rq.add((x * x) % p);
  return rq;
}

function menorNaoResiduo(p) {
  const rq = residuosQuadraticos(p);
  for (let n = 1; n < p; n++) if (!rq.has(n)) return n;
  return null; // nao deveria ocorrer para p primo > 2
}

function main() {
  const pMax = Number(process.argv[2] || 1493);
  console.log("p,n_p");
  for (let p = 5; p <= pMax; p++) {
    if (!ehPrimo(p) || p % 4 !== 1) continue;
    console.log(`${p},${menorNaoResiduo(p)}`);
  }
}

if (require.main === module) main();

module.exports = { menorNaoResiduo, residuosQuadraticos };
