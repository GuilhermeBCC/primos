// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.melhor-identificador
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Pedido do Guilherme (2026-11-02): "faça uma busca pelo melhor identificador, que traria os melhores resultados"
// (continuação de xor-identificadores.js: cada aresta joga identificadores nas casas dos grupos que toca).
// Espaço de busca, para uma camada k (cada grupo tem C(k,2) posições de aresta: ab, ac, bc, ...):
//   - cada posição j recebe um identificador v_j de b bits (o mesmo em todos os grupos);
//   - operação: XOR, OR, AND, ou SOMA mod 2^b;
//   - lado: aplicar sobre as arestas PRESENTES do grupo, ou sobre as AUSENTES;
//   - teste final da casa: casa == alvo, onde alvo é a casa do grupo completo.
// Um identificador é EXATO se nenhum grupo incompleto bate no alvo, para todo subconjunto de arestas.
// Busca exaustiva (multiconjuntos de v_j, já que a ordem das posições não importa para a exatidão), b = 1..6,
// k = 3, 4, 5. Mede o menor b exato de cada (operação, lado) e dá um identificador exemplo.
// Custo por camada: b * C(n,k) bits de memória; leituras = arestas do lado escolhido * C(n-2,k-2) casas.
const ops = { XOR: [(a, b) => a ^ b, () => 0], OR: [(a, b) => a | b, () => 0], AND: [(a, b) => a & b, b => (1 << b) - 1], SOMA: [null, () => 0] };
function exato(v, op, lado, b) { const P = v.length, M = (1 << b) - 1, [f, id] = ops[op]; const comb = op === "SOMA" ? (a, x) => (a + x) & M : f;
  const casa = T => { let c = id(b); for (let j = 0; j < P; j++) if (T >> j & 1) c = comb(c, v[j]); return c; };
  const cheio = (1 << P) - 1, conjunto = T => lado === "presentes" ? T : cheio ^ T;   // T = arestas presentes
  const alvo = casa(conjunto(cheio));
  for (let T = 0; T < cheio; T++) if (casa(conjunto(T)) === alvo) return false; return true; }
function* multiconjuntos(P, maxV, ini = 0, pre = []) { if (pre.length === P) { yield pre; return; } for (let x = ini; x <= maxV; x++) yield* multiconjuntos(P, maxV, x, [...pre, x]); }
console.log("BUSCA | k | operacao | lado | menor b exato (bits por grupo) | identificador exemplo | multiconjuntos testados");
for (const k of [3, 4, 5]) { const P = k * (k - 1) / 2;
  for (const op of Object.keys(ops)) for (const lado of ["presentes", "ausentes"]) { let achado = null, testados = 0, bMax = 0;
    for (let b = 1; b <= 6 && !achado; b++) { const lim = { 3: 6, 6: 4, 10: 3 }[P]; if (b > lim && P > 3) break;
      for (const v of multiconjuntos(P, (1 << b) - 1)) { testados++; if (exato(v, op, lado, b)) { achado = [b, v.join(",")]; break; } } bMax = b; }
    console.log(`BUSCA | ${k} | ${op} | ${lado} | ${achado ? achado[0] : "> " + bMax + " (limite da busca)"} | ${achado ? achado[1] : "-"} | ${testados}`); } }
