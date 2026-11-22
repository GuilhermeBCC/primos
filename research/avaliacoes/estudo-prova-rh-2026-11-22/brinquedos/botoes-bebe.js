// research-meta
// id: research.avaliacoes.estudo-prova-rh-2026-11-22.brinquedos.botoes-bebe
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Teste de brinquedo do estudo da prova anunciada da RH: mecanismo isolado, nao verifica a prova.
// Bebe de partnerMX_of_parts + theoremMXB_of_point (RestTM). Conta inteira, exata.
// t botoes, cada um anda em W numeros seguidos. O botao i da um fator com d raizes, que muda com os outros botoes.
//   1. perda total > t*E  =>  algum botao perde > E          (no Lean: codim da intersecao <= soma das codim)
//   2. trava os outros, anda um botao: ruins*(E+1)*(p-1) <= d*(W + (p-1)h)    (no Lean: windowFullAP)
//   3. soma tudo: ruins <= t vezes a cota de um botao          (no Lean: troca de somas)
// Fora do modelo: reticulado, troca pelo peso do topo (hMono) e o custo e^3 (RestRatio).
'use strict';
let contas = 0, falhas = 0;
const q = { 'limiar sem o t': 0, 'contar um botao so': 0, 'andar de p em p': 0, 'janela sem borda': 0 };
for (const p of [2, 3, 5, 7]) for (const t of [2, 3]) for (const W of [4, 7, 9, 16, 25]) for (const d of [1, 2, 3])
for (const E of [1, 2, 3, 4]) for (let ini = 1; ini <= 12; ini++) for (const c of [0, 1, 2]) for (const passo of [1, p]) {
  const N = W ** t, linha = Array.from({ length: t }, () => new Map()), porBotao = new Array(t).fill(0);
  let max = 1, ruins = 0, semT = 0;
  for (let k = 0; k < N; k++) {
    const n = []; for (let i = 0, r = k; i < t; i++, r = Math.floor(r / W)) n.push((r % W) * passo + (passo === 1 ? ini : ini * p));
    let total = 0, algum = false;
    for (let i = 0; i < t; i++) {
      let outros = 0; for (let j = 0; j < t; j++) if (j !== i) outros += n[j];
      let v = 0;
      for (let z = 0; z < d; z++) { let x = n[i] + c * outros + z * (passo === 1 ? 1 : p); if (x > max) max = x; while (x % p === 0) { x /= p; v++; } }
      total += v;
      if (v > E) {
        algum = true; porBotao[i]++;
        const chave = k - Math.floor(k / W ** i) % W * W ** i;
        linha[i].set(chave, (linha[i].get(chave) || 0) + 1);
      }
    }
    if (total > t * E) { ruins++; if (!algum && passo === 1) falhas++; }
    if (total > E) semT++;
  }
  let h = 0; while (p ** (h + 1) <= max) h++;
  const teto = d * (W + (p - 1) * h), um = (E + 1) * (p - 1);
  const soma = porBotao.reduce((s, x) => s + x, 0);
  if (passo !== 1) { if (soma * um > t * (N / W) * teto) q['andar de p em p']++; continue; }
  contas++;
  for (const m of linha) for (const b of m.values()) if (b * um > teto) falhas++;
  if (ruins > soma || ruins * um > t * (N / W) * teto) falhas++;
  if (semT > soma) q['limiar sem o t']++;
  if (ruins > porBotao[0]) q['contar um botao so']++;
  if (soma * um > t * (N / W) * d * W) q['janela sem borda']++;
}
console.log(`contas=${contas} falhas=${falhas} | ` + Object.entries(q).map(([k, v]) => `mutante ${k} quebra=${v}`).join(' | '));
