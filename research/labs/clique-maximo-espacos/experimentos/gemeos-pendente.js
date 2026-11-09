// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.gemeos-pendente
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Pedido do Guilherme (2026-11-09): lema irmão do lema da folha para o fator (1+2x) (consolidado §6f, §6g; OP-972).
// Lema do pendente (hipótese provada no §6g): u vértice de H; X ⊆ N(u) é uma componente de H − u; Z é uma componente
// de H − N[u] com I(Z) = I(X). Y = H − X mais as arestas u–z (z ∈ Z). Então I(H) = I(X)·I(Y).
// X = um vértice: lema da folha. X = uma aresta: "triângulo pendurado" em u, fator (1+2x).
//   G3  para todo H conexo até NMAX: procura (u, X, Z), monta Y, CONFERE a identidade, e conta, por fator f = I(X),
//       quantos gêmeos com parceiro de componente de polinômio f o lema explica.
// Uso: node gemeos-pendente.js <pasta das classes c<n>.bin> <NMAX>
'use strict';
const fs=require("fs");const dir=process.argv[2],NMAX=+process.argv[3];
