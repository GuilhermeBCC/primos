// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.misto-andador-cores
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-10
// atualizado_em: 2026-11-18
// Item 6 do §6 de aresta-pascal-vizinhanca-2026-11-08.md (pedido do Guilherme, 2026-11-10): o misto do §5r.
//  M(τ): o ramifica-e-corta com cores gulosas (regra MCQ de andador-clique-maximo.js / pior-caso-passos.js), mas em
//   cada nó, com candidatos P (|P| ≥ τ+2), mede a largura gulosa das ausentes A[P] (eliminação por menor grau no
//   grafo preenchido, abandonada assim que o menor grau passa de τ). Se a largura cabe em τ, o nó NÃO ramifica:
//   resolve α(A[P]) com o andador do §5r (W[DOM+COTA,mf], sem COMP) usando como piso externo recorde − tam, e fecha.
//   Correção: o andador devolve max(α(A[P]), piso) (piso só serve para cortar); tam + α(A[P]) é o melhor clique
//   que contém o caminho atual, que é o que o ramo inteiro do MCQ devolveria. M(0) ≈ MCQ (largura 0 = P sem
//   ausentes, um clique) e τ = ∞ = andador na raiz.
//  nós = nós do MCQ; gerados = gerados somados das chamadas do andador; trocas = quantas vezes trocou;
//  custo = mesma unidade de andador-clique-maximo.js (MCQ: |X| por operação de conjunto; andador: o dele), mais o
//   teste de largura (+1 por vértice examinado por passo, +|S|² por preenchimento). O min-fill dentro do andador NÃO
//   é contado em custo (como no §5r); os ms o pegam.
// Uso: node misto-andador-cores.js conferir
//      node misto-andador-cores.js familias [nomes] [arquivos DIMACS]
//      node misto-andador-cores.js amostra "n:p:Q;..."
// Ambiente: TEMPO_MS (prazo por execução, padrão 20000), PERFIL (padrão C33; PERFIL=C32, C31 ou C27 voltam a eles; PERFIL=antigo = TAUS "4,8,12,16,log" e
//  tudo desligado, como até o §5z3).
'use strict';
// PERFIL (item 18 do §6, pedido do Guilherme em 2026-11-11): o padrão é o C27 do §5z3/§5z4. Cada chave do C27 que
//  não veio no ambiente recebe o valor do C27 ANTES de qualquer leitura (inclusive a de CONTA_MF em
//  andador-clique-maximo.js). Chave dada no ambiente vence. PERFIL=antigo não preenche nada: volta aos padrões
//  desligados de antes, que é o que os comandos de regeneração do §5r ao §5z3 supõem.
// Item 24 do §6 (2026-11-17): o padrão passa a ser o C31 = C27 + B1_PINTA=4 TETO_PINTA=4 (§5z9, cota provada de
//  22,8145·MCQ sem termo aditivo). PERFIL=C27 volta ao C27 (B1_PINTA e TETO_PINTA ficam em 0, desligadas), que é o
//  que os comandos de regeneração do §5z4 ao §5z8 supõem.
const C27 = { COTA_DENTRO: '0', TAUS: 'c40', ORD_A: 'mg', CONTA_MF: '1', KAPPA: '1', BANCO0: '1', RAMO: '1', RETOMA: '1', RAIZ_TETO: '1', TETO: '1', TAU_PEQ: '4' };
// Item 25 (2026-11-17): o padrão passa a ser o C32 = C31 + PARA=1 RECUO=2 (§5z11). PERFIL=C31 volta ao C31.
const C31 = Object.assign({}, C27, { B1_PINTA: '4', TETO_PINTA: '4' });
const C32 = Object.assign({}, C31, { PARA: '1', RECUO: '2' });
// Item 26 (2026-11-18): o padrão passa a ser o C33 = C32 + PODA=1 REUSA=1 ORDEM=MA (§5z12; cota 5,2035·MCQ sem termo
//  aditivo, contra 22,8145 do C32). PERFIL=C32 volta ao C32.
const C33 = Object.assign({}, C32, { PODA: '1', REUSA: '1', ORDEM: 'MA' });
if (process.env.PERFIL !== 'antigo') { const P = { C27, C31, C32, C33 }[process.env.PERFIL || 'C33'] || C33; for (const k in P) if (process.env[k] === undefined) process.env[k] = P[k]; }
const path = require('path');
const W = require('./andador-clique-maximo.js');
const { andar, compl, induz, mk, aleat, mulberry32, naoArestas, omegaBruta, lerDimacs, bits, baixo, pc, cheio, BIT, confere } = W;
const TEMPO = Number(process.env.TEMPO_MS || 20000);
const TAUS = (process.env.TAUS || '4,8,12,16,log').split(',').map(x => x === 'log' || x[0] === 'c' ? x : Number(x)); // 'cN' = corrida (§5t)
const COTA_DENTRO = process.env.COTA_DENTRO === '0' ? 0 : 1; // COTA_DENTRO=0: andador interno só com DOM (a COTA custa O(n²) por passo, §5r)
const W_SO = { dom: 1, cota: 1, comp: 1, ord: 'mf' }; // coluna "W" (andador sozinho, §5r) quando COM_W=1
let MX;
// largura gulosa de A[P] ≤ τ? (menor grau no grafo preenchido; abandona no primeiro passo com grau > τ)
// lim (opcional, item 8): orçamento do próprio teste; passou dele, devolve false (não troca — escolha conservadora,
//  a resposta continua certa porque o nó só segue ramificando)
function largAte(A, P, tau, lim = Infinity) { const c0 = MX.custo, t0 = process.hrtime.bigint(); try { return (LARG_VELHO ? largAte0 : largAte1)(A, P, tau, c0 + lim); } finally { MX.custoLarg = (MX.custoLarg || 0) + MX.custo - c0; MX.nsLarg = (MX.nsLarg || 0) + Number(process.hrtime.bigint() - t0); } } // nsLarg: tempo do teste (item 11, §5x)
function largAte0(A, P, tau, ate) { const h = new Map(); for (const v of bits(P)) h.set(v, A[v] & P);
  let vivo = P;
  while (vivo) { if (MX.custo > ate) { MX.largAbort = (MX.largAbort || 0) + 1; return false; } let v = -1, bd = Infinity;
    for (const w of bits(vivo)) { MX.custo++; const d = pc(h.get(w) & vivo); if (d < bd) { bd = d; v = w; if (d === 0) break; } }
    if (bd > tau) return false;
    const S = bits(h.get(v) & vivo); MX.custo += S.length * S.length;
    for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) { h.set(S[i], h.get(S[i]) | BIT[S[j]]); h.set(S[j], h.get(S[j]) | BIT[S[i]]); }
    vivo &= ~BIT[v]; }
  return true; }
// Item 11 do §6 (§5x): a mesma conta de largAte0, com vetores de 32 bits em índices locais 0..m−1 em vez de Map e
//  BigInt. Mesma ordem de varredura (índice crescente), mesmo desempate, mesmo custo contado: só o tempo muda.
//  LARG_VELHO=1 volta para largAte0 (conferência de que as duas dão o mesmo resultado e o mesmo custo).
//  Domínio da igualdade: τ ≥ 0 (com τ < 0 o atalho CEDO cobra m e largAte0 para no grau 0) e n ≤ 512 (BIT e LOC);
//  com PESO_K=1 o custo deixa de ser igual ao de largAte0.
const LARG_VELHO = process.env.LARG_VELHO === '1';
const pc32 = x => { x -= (x >>> 1) & 0x55555555; x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24; };
const LOC = new Int32Array(512), CEDO = process.env.CEDO !== '0', PESO_K = process.env.PESO_K === '1'; // CEDO=0 desliga o atalho do 1º passo (§5x)
// Palavras globais: A em Uint32Array (n linhas de G = ⌈n/32⌉ palavras), feito uma vez por grafo; a tabela do teste
//  copia só as linhas de P, com as colunas nos índices globais. Montar vira E de palavras, sem quebrar BigInt em bits
//  (a montagem por bits era 89% do tempo do teste no brock200_2, §5x).
const PALAVRAS = new WeakMap();
function palavras(A) { let r = PALAVRAS.get(A); if (r) return r; const n = A.length, G = (n + 31) >>> 5, W = new Uint32Array(n * G);
  for (let v = 0; v < n; v++) { let x = A[v]; for (let k = 0; k < G; k++) { W[v * G + k] = Number(x & 0xffffffffn); x >>= 32n; } }
  r = { W, G }; PALAVRAS.set(A, r); return r; }
function largAte1(A, P, tau, ate) { const vs = bits(P), m = vs.length;
  if (PARA && (CORTA_FIM ? m > tau + 1 : m > 1) && ate - MX.custo < (CORTA_FIM ? m - tau - 2 : m - 1) * (PESO_K ? (A.length + 31) >>> 5 : 1)) return false; // PARA: aprovar custa ≥ m−1 passos antes do último (com CORTA_FIM, ≥ m−τ−2: o laço aprova em resta = τ+1 sem olhar o orçamento; correção D1 do revisor do item 25)
  if (CEDO && m > 0) { // 1º passo direto no BigInt, sem montar a tabela. Se ele já reprova, cobra a mesma varredura que
    //  largAte0 cobraria (m unidades, nunca há grau 0 aqui porque bd > τ ≥ 0) e sai; se aprova, não cobra nada: o laço
    //  abaixo refaz e cobra o 1º passo do jeito de sempre. O custo contado fica igual ao de largAte0.
    if (MX.custo > ate) { MX.largAbort = (MX.largAbort || 0) + 1; return false; }
    let bd = Infinity; for (let i = 0; i < m && bd > tau; i++) { const d = pc(A[vs[i]] & P); if (d < bd) bd = d; }
    if (bd > tau) { MX.custo += m * (PESO_K ? (A.length + 31) >>> 5 : 1); return false; } }
  const { W, G } = palavras(A), K = G, vivo = new Uint32Array(G); { let x = P; for (let k = 0; k < G; k++) { vivo[k] = Number(x & 0xffffffffn); x >>= 32n; } }
  const h = new Uint32Array(m * G);
  for (let i = 0; i < m; i++) { LOC[vs[i]] = i; const o = i * G, a = vs[i] * G; for (let k = 0; k < G; k++) h[o + k] = W[a + k] & vivo[k]; }
  const S = new Int32Array(m), UK = PESO_K ? G : 1; // PESO_K=1: cada grau custa G palavras, não 1 (§5x)
  for (let resta = m; resta > 0; resta--) { if (CORTA_FIM && resta <= tau + 1) return true; // §5z: daqui em diante todo grau ≤ resta−1 ≤ τ
    if (MX.custo > ate) { MX.largAbort = (MX.largAbort || 0) + 1; return false; }
    let v = -1, bd = Infinity;
    varre: for (let k = 0; k < K; k++) { let x = vivo[k];
      while (x) { const b = x & -x, w = (k << 5) + 31 - Math.clz32(b); x ^= b; MX.custo += UK; if (PARA && MX.custo > ate && resta > 1 && !(CORTA_FIM && resta - 1 <= tau + 1)) return false; // PARA: o passo seguinte abortaria
        let d = 0; const o = LOC[w] * K; for (let t = 0; t < K; t++) d += pc32(h[o + t] & vivo[t]);
        if (d < bd) { bd = d; v = w; if (d === 0) break varre; } } }
    if (bd > tau) return false;
    let s = 0; const ov = LOC[v] * K; for (let k = 0; k < K; k++) { let x = h[ov + k] & vivo[k]; while (x) { const b = x & -x; x ^= b; S[s++] = (k << 5) + 31 - Math.clz32(b); } }
    if (PARA && MX.custo + s * s > ate && resta > 1 && !(CORTA_FIM && resta - 1 <= tau + 1)) return false; // PARA: idem, sem pagar o preenchimento
    MX.custo += s * s;
    for (let i = 0; i < s; i++) { const oi = LOC[S[i]] * K; for (let j = 0; j < s; j++) if (j !== i) h[oi + (S[j] >>> 5)] |= 1 << (S[j] & 31); }
    vivo[v >>> 5] &= ~(1 << (v & 31)); }
  return true; }
function gulosaCores(P, g) { const ordem = [], cor = []; let U = P, c = 0;
  while (U) { c++; let Q = U; while (Q) { const v = baixo(Q); MX.custo += 1 + pc(Q); Q &= ~(g[v] | BIT[v]); U &= ~BIT[v]; MX.custo++; ordem.push(v); cor.push(c); } }
  return [ordem, cor]; }
// Corrida (item 7 do §6, §5t): τ = 'cN'. No primeiro nó (de cima para baixo) em que a largura gulosa de A[P] cabe em
//  N, o misto não escolhe pela largura: alterna os dois lados com orçamento de custo que dobra. Andador (W[DOM], sem
//  COTA) com orçamento b; se estoura, MCQ puro (sem troca dentro) com orçamento b; se estoura, b ← 2b. b começa em
//  max(256, |P|²). O trabalho dos ensaios perdidos fica no custo. Cada lado que falha gastou ≤ b + (um passo), então
//  o nó custa no máximo ≈ 8·min(custo do andador, custo do MCQ puro) [conta: o lado vencedor termina com b_final < 2·min; cada lado gastou ≤ b_final + b_final/2 + … ≤ 2·b_final; dois lados → ≤ 4·b_final < 8·min; por
//  rodada]; o "custo do MCQ puro" aqui já usa o recorde melhorado pelos ensaios anteriores, que só pode ajudar.
// Item 8 do §6 (§5u), cada um por variável de ambiente (padrão = §5t): ORDEM=MA (MCQ puro tenta primeiro; padrão AM),
//  FRAC_A (o andador recebe b·FRAC_A; padrão 1), PMIN (só corre se |P| ≥ PMIN; padrão 2), ORD_A=mg (ordem de eliminação
//  do andador na corrida; padrão mf), e CONTA_MF=1 em andador-clique-maximo.js (a ordem de eliminação entra no custo).
const ORDEM = process.env.ORDEM === 'MA' ? 'MA' : 'AM', FRAC_A = Number(process.env.FRAC_A || 1), PMIN = Number(process.env.PMIN || 2), ORD_A = process.env.ORD_A === 'mg' ? 'mg' : 'mf';
//  KAPPA (padrão 0 = sem limite): o teste de largura de cada nó gasta no máximo KAPPA × o custo da pintura do nó.
const KAPPA = Number(process.env.KAPPA || 0), BANCO0 = Number(process.env.BANCO0 || 1); // BANCO0: saldo inicial do banco, em unidades de n²
// Item 9 do §6 (§5v): ADIADO=1 — o banco começa em BANCO0·n² (sem o termo n·τ²) e um teste de largura só começa se o
//  saldo já cobre o preço cheio |P|² + |P|·min(τ,|P|)² (nada de teste abortado no meio). MMD=1 — antes, a cota
//  inferior MMD+ (contração no vizinho de menor grau, custo ≈ |P|² sem preenchimento) descarta o nó se passa de τ.
//  Com ADIADO=1, total dos testes ≤ BANCO0·n² + κ·pinturas + um teste (o preço é teto, o gasto real é menor ou igual).
const ADIADO = process.env.ADIADO === '1', MMD = process.env.MMD === '1';
// RHO (padrão −1 = desligado, como no §5u): com RHO ≥ 0 e ADIADO desligado, o banco começa em BANCO0·n², e o crédito
//  da raiz BANCO0·n·τ² só entra se a MMD+ de A inteiro for ≤ RHO·τ. MMD=1 aqui filtra cada nó antes do teste limitado.
const RHO = process.env.RHO === undefined ? -1 : Number(process.env.RHO);
// MMD+ (min-d) em A[P]: elimina o vértice de menor grau contraindo-o no vizinho de menor grau; o maior desses graus é
//  cota inferior da largura de árvore de A[P] [relato: técnica da literatura de largura de árvore, de memória, NÃO LIDO]
//  e, portanto, da largura gulosa que largAte mede.
function mmdMais(A, P) { const h = new Map(); for (const v of bits(P)) h.set(v, A[v] & P); let vivo = P, L = 0;
  while (vivo) { let v = -1, bd = Infinity;
    for (const w of bits(vivo)) { MX.custo++; const x = pc(h.get(w) & vivo); if (x < bd) { bd = x; v = w; } }
    if (bd > L) L = bd;
    const nb = h.get(v) & vivo & ~BIT[v];
    if (nb) { let u = -1, du = Infinity; for (const w of bits(nb)) { MX.custo++; const x = pc(h.get(w) & vivo); if (x < du) { du = x; u = w; } }
      h.set(u, h.get(u) | (nb & ~BIT[u])); for (const w of bits(nb)) { MX.custo++; if (w !== u) h.set(w, h.get(w) | BIT[u]); } }
    vivo &= ~BIT[v]; }
  return L; }
// Item 10 do §6 (§5w): RAMO=1 — banco por ramo. Antes de descer no filho i (contando de trás, ainda restam ≤ i+1 filhos),
//  o nó entrega ao filho ⌊saldo/(i+1)⌋ e guarda o resto; a sobra do filho volta ao nó. O dinheiro só muda de mão,
//  então a cota do §5u (total dos testes ≤ banco inicial + κ·pinturas + um passo) continua valendo.
const RAMO = process.env.RAMO === '1', RETOMA = process.env.RETOMA === '1';
// RAIZ_TETO=c (§5y): o teste da raiz gasta no máximo c·n²; o resto do crédito inicial fica para os filhos (com RAMO=1,
//  repartido). Em G(60; 0,5) o teste da raiz falha (largura 48 > 40) e era ele que gastava o crédito.
const RAIZ_TETO = Number(process.env.RAIZ_TETO || 0);
// PULA=1 (§5y): com |P| ≤ τ+1 a largura de A[P] é ≤ |P|−1 ≤ τ, então o teste sempre aprova; pula e vai direto à corrida.
const PULA = process.env.PULA === '1';
// Item 13 do §6 (§5z). CORTA_FIM=1: o teste de largura (largAte1) aprova assim que restam ≤ τ+1 vértices, porque dali
//  em diante todo grau no grafo preenchido é ≤ resta−1 ≤ τ (mesma decisão, menos custo). PRECO_PULA=c: com |P| ≤ τ+1
//  (o teste sempre aprovaria) não roda o teste; entra na corrida só se o banco tem c·|P|², e desconta c·|P|² do banco.
//  O banco continua sendo o porteiro das corridas pequenas, sem pagar o preenchimento do teste.
// TETO=c (§5z): todo teste de largura gasta no máximo c·|P|² (o RAIZ_TETO estendido a todos os nós). Pedaço estreito
//  termina barato e entra na corrida; pedaço largo bate no teto e segue ramificando.
const TETO = Number(process.env.TETO || 0);
// TAU_PEQ=t (item 15, §5z3): com |P| ≤ τ+1, o teste usa o limiar t < τ em vez de τ (com τ ele sempre aprovaria).
//  Pedaço estreito (largura ≤ t) passa e entra na corrida; pedaço denso falha cedo e segue ramificando. Tem
//  precedência sobre PRECO_PULA e PULA; o TETO vale para ele também.
const TAU_PEQ = Number(process.env.TAU_PEQ || 0);
const CORTA_FIM = process.env.CORTA_FIM === '1', PRECO_PULA = Number(process.env.PRECO_PULA || 0);
// Item 22 do §6 (pior caso, 2026-11-14): o C27 paga dois termos de ordem |P|² num nó que o MCQ fecha quase de graça —
//  o orçamento da 1ª rodada da corrida, max(256, |P|²), e o teto do teste de largura, TETO·|P|². As duas chaves ligam
//  esses gastos à PINTURA do nó, que o MCQ puro também paga:
//   B1_PINTA=c    → 1ª rodada da corrida com orçamento max(B1_PISO, c·pintura); B1_PISO (padrão 0).
//   TETO_PINTA=c  → cada teste de largura gasta no máximo c·pintura (tem precedência sobre TETO).
//  Padrão até 2026-11-16: desligadas. Desde o item 24 (2026-11-17) o PERFIL padrão as liga em 4 (C31); PERFIL=C27
//  as desliga. B1_PINTA só age no caminho KAPPA > 0 sem ADIADO, que é o do C27; nos outros
//  dois (ADIADO=1, ou KAPPA=0) a corrida é chamada sem a pintura e usa o orçamento antigo.
const B1_PINTA = Number(process.env.B1_PINTA || 0), B1_PISO = Number(process.env.B1_PISO || 0), TETO_PINTA = Number(process.env.TETO_PINTA || 0);
// Item 25 do §6 (2026-11-17): nos grafos difíceis para o MCQ o C31 paga em todo nó um teste de largura que reprova ou
//  para no orçamento (soma ≈ 1,06 a 1,13 × o MCQ inteiro, §5z10). Duas chaves, desligadas por padrão:
//   PARA=1   → o teste para assim que não pode mais aprovar: orçamento < m−1 antes de começar (aprovar custa ≥ m−1
//              antes do último passo), ou orçamento já estourado com ≥ 2 vértices por eliminar (o passo seguinte
//              abortaria). A resposta do teste é a mesma (false); deixa de pagar o resto do passo e o preenchimento.
//              Com PARA, todo teste custa ≤ max(0, orçamento) + UK (UK = 1 no padrão; maior com PESO_K=1).
//   RECUO=J  → cada teste sem aprovação no caminho dobra o intervalo até o próximo teste nesse caminho: com k testes
//              reprovados no caminho, o nó só testa se pulou 2^min(k−1,J) − 1 nós desde o último (J = 0: desligado).
//  As duas só pulam um teste ou baixam o seu gasto; não tocam em best, P nem na corrida. Mas o teste mais barato
//  muda o saldo do banco que irmãos e filhos recebem, e por isso pode mudar QUAIS nós correm: a decisão é igual por
//  teste, não por execução (revisor do item 25: em 103 de 3000 grafos o número de corridas mudou).
//  Padrão desde 2026-11-17 (item 25): PARA=1 RECUO=2 (perfil C32 = C31 + essas duas). PERFIL=C31 as desliga.
const PARA = process.env.PARA === '1', RECUO = Number(process.env.RECUO || 0);
// Item 26 do §6 (2026-11-18): no LEQUE2 cada filho da raiz é fechado pelo MCQ só com a pintura (cores ≤ recorde), mas o
//  misto pinta, testa, corre o andador e o MCQ da corrida pinta de novo. Chaves, desligadas por padrão:
//   PODA=1   → depois de pintar, se tam + (maior cor) ≤ best o nó fecha ali: é o 1º corte do laço do MCQ, feito antes
//              do teste e da corrida em vez de depois. Não toca em best nem na árvore (o MCQ fecharia o mesmo nó).
//   REUSA=1  → a corrida entrega ao 1º quadro do puroG a pintura já feita no nó (mesmo P, mesmo g: mesma pintura).
//   ADAPTA=1 → a corrida começa pelo lado (AM ou MA) que venceu a corrida anterior; a primeira usa ORDEM.
const PODA = process.env.PODA === '1', REUSA = process.env.REUSA === '1', ADAPTA = process.env.ADAPTA === '1'; let ULT = 'AM';
const corre_tmax = tau => typeof tau === "string" && tau[0] === "c" ? Number(tau.slice(1)) : 0;
const ORC_M = new Error('ORC_M');
function misto(g, tau) { ULT = ORDEM; const A = compl(g); let best = 0, limM = Infinity, banco = BANCO0 * (g.length * g.length + (ADIADO || RHO >= 0 ? 0 : (corre_tmax(tau) ** 2) * g.length));
  if (RHO >= 0 && !ADIADO && g.length) { const c0 = MX.custo; const d = mmdMais(A, cheio(g.length)); // crédito da raiz (item 9, §5v): n·τ² só se MMD+(A) ≤ RHO·τ; o custo da MMD+ entra no custo
    MX.mmdRaiz = d; if (d <= RHO * corre_tmax(tau)) banco += BANCO0 * (corre_tmax(tau) ** 2) * g.length;
    if (process.env.RAIZ_COBRA === '1') banco -= MX.custo - c0; } // padrão: a MMD+ da raiz é custo fixo (≈ n²) fora do banco; cobrá-la do banco o zerava e fazia a união explodir (§5v) // banco do teste de largura (KAPPA > 0): começa em BANCO0·(n² + n·τ²) (o preço de um teste inteiro na raiz), recebe κ × cada pintura; total dos testes ≤ κ·(pinturas) + banco inicial + um passo
  const corre = typeof tau === 'string' && tau[0] === 'c', tmax = corre ? Number(tau.slice(1)) : 0;
  const puro = (tam, P) => { MX.nos++; confere(); if (MX.custo > limM) throw ORC_M;
    if (!P) { if (tam > best) best = tam; return; }
    const [ordem, cor] = gulosaCores(P, g);
    for (let i = ordem.length - 1; i >= 0; i--) { if (tam + cor[i] <= best) return; const v = ordem[i]; MX.custo += pc(P); puro(tam + 1, P & g[v]); P &= ~BIT[v]; MX.custo++; } };
  // Item 12 do §6 (§5y): RETOMA=1 — na corrida, o MCQ puro é um gerador que pausa quando passa do orçamento e continua
  //  de onde parou na rodada seguinte, em vez de recomeçar. Quando o MCQ vence, o custo dele na corrida é o custo de
  //  um MCQ só (mais o que o recorde do andador poupou), e não a soma das tentativas. Mesma árvore, mesma poda.
  function* puroG(tam, P, c0 = null) { MX.nos++; confere(); while (MX.custo > limM) yield;
    if (!P) { if (tam > best) best = tam; return; }
    const [ordem, cor] = c0 || gulosaCores(P, g); // c0: pintura já feita no nó (REUSA)
    for (let i = ordem.length - 1; i >= 0; i--) { if (tam + cor[i] <= best) return; const v = ordem[i]; MX.custo += pc(P); yield* puroG(tam + 1, P & g[v]); P &= ~BIT[v]; MX.custo++; } }
  const corrida = (tam, P, pinta, cores0 = null) => { MX.trocas++; const m = pc(P); let b = process.env.ORC0 ? Number(process.env.ORC0) : B1_PINTA && pinta !== undefined ? Math.max(B1_PISO, Math.ceil(B1_PINTA * pinta)) : Math.max(256, m * m); // ORC0: orçamento inicial forçado (conferência do caminho que estoura)
    let semA = false; // RangeError (tabela > limite do Map) é determinístico: o andador sai da corrida e o MCQ corre sozinho
    const tentaA = () => { if (semA) return false; const st = W.getST(); W.setLimCusto(st.custo + Math.max(1, Math.floor(b * FRAC_A)));
      try { const r = andar(induz(A, P), { dom: 1, cota: 0, comp: 0, ord: ORD_A }); W.setLimCusto(Infinity); if (tam + r > best) best = tam + r; MX.venceA++; return true; }
      catch (e) { W.setLimCusto(Infinity); if (e instanceof RangeError) semA = true; else if (e.message !== 'ORC') throw e; return false; } };
    let itM = null;
    const tentaM = () => { limM = semA ? Infinity : MX.custo + b;
      if (RETOMA) { if (!itM) itM = puroG(tam, P, REUSA ? cores0 : null); const r = itM.next(); limM = Infinity; if (r.done) { MX.venceM++; return true; } return false; }
      try { puro(tam, P); limM = Infinity; MX.venceM++; return true; } catch (e) { limM = Infinity; if (e !== ORC_M) throw e; return false; } };
    for (;;) {
      if ((ADAPTA ? ULT : ORDEM) === 'MA') { if (tentaM()) { ULT = 'MA'; return; } if (tentaA()) { ULT = 'AM'; return; } } else { if (tentaA()) { ULT = 'AM'; return; } if (tentaM()) { ULT = 'MA'; return; } }
      b *= 2; MX.rodadas++; } };
  const expande = (tam, P, hk = 0, hz = 0) => { MX.nos++; confere(); let nk = hk, nz = hz + 1; // RECUO: hk testes reprovados no caminho, hz nós desde o último teste
    if (!P) { if (tam > best) best = tam; return; }
    const m = pc(P);
    let cores = null;
    if (corre) { if (m >= Math.max(2, PMIN)) {
      if (KAPPA > 0) { const c1 = MX.custo; cores = gulosaCores(P, g); // pinta antes; o teste de largura gasta do banco
        const pintaC = MX.custo - c1; banco += KAPPA * pintaC; if (PODA && tam + cores[1][cores[1].length - 1] <= best) return; const teto = TETO_PINTA ? Math.min(banco, Math.ceil(TETO_PINTA * pintaC)) : TETO ? Math.min(banco, TETO * m * m) : -1;
        if (!ADIADO) { let passa = true;
          if (MMD) { const v12 = process.env.MMD_LIM === "tau"; /* MMD_LIM=tau: versão C12 do §5v (limite τ em todo nó, raiz recalculada) */ const lim = RHO >= 0 && !v12 ? RHO * tmax : tmax; if (tam === 0 && MX.mmdRaiz !== undefined && !v12) passa = MX.mmdRaiz <= lim; // raiz: MMD+ já calculada no início, sem cobrar de novo
            else if (banco >= m * m) { const c3 = MX.custo; passa = mmdMais(A, P) <= lim; banco -= MX.custo - c3; } else passa = false; if (!passa) MX.filtroMMD = (MX.filtroMMD || 0) + 1; }
          if (RECUO && hk > 0 && hz + 1 < 2 ** Math.min(hk - 1, RECUO)) passa = false; // RECUO: pula o teste
          else if (passa) { const c2 = MX.custo; const ok = TAU_PEQ && m <= tmax + 1 ? largAte(A, P, TAU_PEQ, teto >= 0 ? teto : banco) : PRECO_PULA && m <= tmax + 1 ? (banco >= PRECO_PULA * m * m ? (banco -= PRECO_PULA * m * m, true) : false) : PULA && m <= tmax + 1 ? true : largAte(A, P, tmax, teto >= 0 ? teto : RAIZ_TETO && tam === 0 ? Math.min(banco, RAIZ_TETO * m * m) : banco); banco -= MX.custo - c2; if (ok) { corrida(tam, P, pintaC, cores); return; } nk = hk + 1; nz = 0; } }
        else { // item 9 (§5v): só começa o que o banco já paga inteiro; MMD+ (cota inferior) filtra antes do teste caro
          let passa = true;
          if (MMD) { if (banco >= m * m) { const c3 = MX.custo; passa = mmdMais(A, P) <= tmax; banco -= MX.custo - c3; if (!passa) MX.filtroMMD = (MX.filtroMMD || 0) + 1; } else passa = false; }
          const preco = m * m + m * Math.min(tmax, m) ** 2;
          if (passa && banco >= preco) { const c2 = MX.custo; const ok = largAte(A, P, tmax); banco -= MX.custo - c2; if (ok) { corrida(tam, P); return; } } } }
      else if (largAte(A, P, tmax)) { corrida(tam, P); return; } } }
    else { const t = tau === 'log' ? Math.floor(Math.log2(m)) : tau; // 'log': τ(P) = ⌊log2 |P|⌋ (andador ≈ |P|·2^τ ≤ |P|²)
    if (m >= t + 2 && largAte(A, P, t)) { MX.trocas++;
      const r = andar(induz(A, P), { dom: 1, cota: COTA_DENTRO, comp: 0, ord: 'mf', piso: best - tam });
      if (tam + r > best) best = tam + r; return; } }
    const [ordem, cor] = cores || gulosaCores(P, g);
    for (let i = ordem.length - 1; i >= 0; i--) { if (tam + cor[i] <= best) return; const v = ordem[i]; MX.custo += pc(P);
      if (RAMO) { const tot = banco, parte = Math.floor(tot / (i + 1)); banco = parte; expande(tam + 1, P & g[v], nk, nz); banco = tot - parte + banco; } // item 10 (§5w): o filho só gasta a sua parte; a sobra volta ao pai
      else expande(tam + 1, P & g[v], nk, nz);
      P &= ~BIT[v]; MX.custo++; } };
  expande(0, cheio(g.length)); return best; }
function rodaMisto(g, tau) { MX = { nos: 0, custo: 0, trocas: 0, venceA: 0, venceM: 0, rodadas: 0 }; W.setLimCusto(Infinity); W.setST(W.novoST()); W.setPrazo(Date.now() + TEMPO); const t0 = Date.now(); let w = null;
  try { w = misto(g, tau); } catch (e) { if (e.message !== 'LIMITE' && !(e instanceof RangeError)) throw e; }
  const st = W.getST(); return { w, nos: MX.nos, trocas: MX.trocas, venceA: MX.venceA, venceM: MX.venceM, rodadas: MX.rodadas, custoLarg: MX.custoLarg || 0, msLarg: Math.round((MX.nsLarg || 0) / 1e6), gerados: st.gerados, custo: MX.custo + st.custo, ms: Date.now() - t0, est: w === null }; }
const cel = r => r.est ? `estourou (${r.ms} ms)` : `${r.nos}/${r.trocas}/${r.gerados}, ${r.custo}, ${r.ms}${r.venceA || r.venceM ? ` [A${r.venceA} M${r.venceM} r${r.rodadas} larg${r.custoLarg} tl${r.msLarg}]` : ''}`;
const modo = process.argv[2];
if (modo === 'conferir') {
  const taus = [0, 1, 2, 3, 4, 6, 100, 'log', 'c2', 'c8', 'c100']; let tot = 0, nG = 0, trocou = 0, rod = 0, vA = 0, vM = 0;
  const testa = (g, rot) => { const ref = omegaBruta(g); nG++;
    for (const t of taus) { const r = rodaMisto(g, t); tot++; if (r.trocas) trocou++; rod += r.rodadas || 0; vA += r.venceA || 0; vM += r.venceM || 0; if (r.w !== ref) { console.log('ERRO tau', t, rot, JSON.stringify(naoArestas(g)), r.w, ref); process.exit(1); } } };
  for (let n = 1; n <= 6; n++) { const pares = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pares.push([i, j]);
    for (let E = 0; E < 2 ** pares.length; E++) testa(mk(n, pares.filter((_, k) => E >> k & 1)), `n=${n} E=${E}`); }
  const rr = mulberry32(20261111);
  for (let q = 0; q < 3000; q++) { const n = 7 + (q % 12), p = 0.05 + 0.9 * rr(); testa(aleat(n, p, 8000000 + q), `n=${n} p=${p.toFixed(3)} sem=${8000000 + q}`); }
  console.log(`conferencia: ${tot} execucoes em ${nG} grafos (todos os rotulados n<=6 + 3000 aleatorios n=7..18, p uniforme [0,05;0,95], mulberry32 20261111, sementes 8000000+q), taus ${taus.join(',')}: todas = forca bruta; execucoes que trocaram para o andador: ${trocou}; corridas: andador venceu ${vA}, MCQ puro venceu ${vM}, orcamentos dobrados ${rod}`);
} else if (modo === 'familias' || modo === 'amostra') {
  const ciclo = vs => vs.map((v, i) => [v, vs[(i + 1) % vs.length]]);
  const range = (a, b, s = 1) => { const r = []; for (let i = a; i < b; i += s) r.push(i); return r; };
  const juncaoC5 = t => { const E = range(0, t).flatMap(i => ciclo(range(5 * i, 5 * i + 5))); for (let a = 0; a < 5 * t; a++) for (let b = a + 1; b < 5 * t; b++) if (Math.floor(a / 5) !== Math.floor(b / 5)) E.push([a, b]); return mk(5 * t, E); };
  const uniao = (g1, g2) => { const n1 = g1.length, E = []; for (let i = 0; i < n1; i++) for (const j of bits(g1[i])) if (j > i) E.push([i, j]); for (let i = 0; i < g2.length; i++) for (const j of bits(g2[i])) if (j > i) E.push([n1 + i, n1 + j]); return mk(n1 + g2.length, E); };

  const juncaoF = (t, F, k) => { const E = []; for (let i = 0; i < t; i++) for (const [a, b] of F) E.push([k * i + a, k * i + b]); return compl(mk(k * t, E)); };
  const Q3 = []; for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++) if (((a ^ b) & ((a ^ b) - 1)) === 0) Q3.push([a, b]);
  const PET = []; for (let i = 0; i < 5; i++) { PET.push([i, (i + 1) % 5]); PET.push([i, i + 5]); PET.push([5 + i, 5 + (i + 2) % 5]); }
  // Item 16 (§5z4): F_k = k-árvore parcial em 2k+4 vértices (k-árvore sorteada, depois cada aresta fica com prob. 0,6);
  //  largura de árvore ≤ k. SEM desloca as sementes das famílias JA, JB, JC e JK5..JK8 (de F e do G(40; 0,5) delas);
  //  as uniões com C5 não usam SEM. JA, JB e JC vêm do revisor do §5z3; JK5..JK8, do §5z4.
  const SEM = Number(process.env.SEM || 0);
  const ktreeParcial = (k, seed) => { const rr = mulberry32(seed), nv = 2 * k + 4, E = [];
    for (let a = 0; a <= k; a++) for (let b = a + 1; b <= k; b++) E.push([a, b]); const cl = [[...Array(k + 1).keys()]];
    for (let v = k + 1; v < nv; v++) { const C = cl[Math.floor(rr() * cl.length)], fora = Math.floor(rr() * (k + 1)); const S = C.filter((_, i) => i !== fora);
      for (const u of S) E.push([u, v]); cl.push([...S, v]); }
    return E.filter(() => rr() < 0.6); };
  const CC7 = []; for (let a = 0; a < 7; a++) for (let b = a + 1; b < 7; b++) { const d = (b - a) % 7; if (d !== 1 && d !== 6) CC7.push([a, b]); }
  const ehQR = q => { const s = new Set(); for (let x = 1; x < q; x++) s.add(x * x % q); return s; };
  const paley = q => { const R = ehQR(q), E = []; for (let a = 0; a < q; a++) for (let b = a + 1; b < q; b++) if (R.has(b - a)) E.push([a, b]); return mk(q, E); };
  const cols = [['MCQ', g => { const m = W.rodaM(g, false); return m.est ? `estourou (${m.ms} ms)` : `${m.nos}, ${m.custo}, ${m.ms}`; }, g => W.rodaM(g, false)],
    ...TAUS.map(t => [`M(${t})`, null, g => rodaMisto(g, t)])];
  if (process.env.COM_W === '1') cols.push(['W[DOM+COTA+COMP,mf]', null, g => { const r = W.rodaW(g, W_SO); return { w: r.w, est: r.est, ms: r.ms, nos: 0, trocas: 0, gerados: r.st.gerados, custo: r.st.custo }; }]);
  if (modo === 'familias') {
    const Fs = {
      'Paley P_q': { tam: [29, 53, 73, 109, 137], g: paley },
      'juncao de t C5 (n=5t)': { tam: [4, 8, 14, 30], g: juncaoC5 },
      'uniao disjunta: juncao t C5 + G(40,0.5)': { tam: [4, 6, 8, 10, 14], g: t => uniao(juncaoC5(t), aleat(40, .5, 4000000 + t)) },
      'uniao disjunta: juncao t C5 + Paley P_53': { tam: [4, 6, 8, 10], g: t => uniao(juncaoC5(t), paley(53)) },

      ...Object.fromEntries([5, 6, 7, 8].map(k => [`JK${k}: juncao t F_${k} (k-arvore parcial, larg <= ${k}) + G(40,.5)`, { tam: [3, 4, 6], g: t => uniao(juncaoF(t, ktreeParcial(k, 777 + 31 * k + 1000 * SEM), 2 * k + 4), aleat(40, .5, 4000000 + t + 100 * SEM)) }])),
      'JA: juncao t Q3 (ausentes=Q3, larg 3) + G(40,.5)': { tam: [4, 6, 8, 10, 14], g: t => uniao(juncaoF(t, Q3, 8), aleat(40, .5, 4000000 + t + 100 * SEM)) },
      'JB: juncao t Petersen (ausentes=Pet, larg 4) + G(40,.5)': { tam: [3, 4, 5, 6, 8], g: t => uniao(juncaoF(t, PET, 10), aleat(40, .5, 4000000 + t + 100 * SEM)) },
      'JC: juncao t C7 (ausentes=compl C7, larg 4) + G(40,.5)': { tam: [4, 6, 8, 10, 14], g: t => uniao(juncaoF(t, CC7, 7), aleat(40, .5, 4000000 + t + 100 * SEM)) },
      // MV(q,k) (item 22 do §6, do relatório de pior caso de 2026-11-13): multipartido completo com k partes de q vértices, mais
      //  um vértice espia ligado só ao primeiro vértice das partes 0..k-2. ω = k. O MCQ o fecha quase de graça.
      'MV: multipartido k partes de q, mais um espia (param q,k)': { tam: ['10,10', '15,15', '20,20', '26,19'], g: s => { const [q, k] = s.split(',').map(Number), v = q * k, E = [];
        for (let x = 0; x < v; x++) for (let y = x + 1; y < v; y++) if (Math.floor(x / q) !== Math.floor(y / q)) E.push([x, y]);
        for (let c = 0; c < k - 1; c++) E.push([c * q, v]); return mk(v + 1, E); } },
      'complemento de C_n': { tam: [40, 120, 200], g: n => compl(mk(n, ciclo(range(0, n)))) },
      'G(n, 0.5)': { tam: [60, 100, 140], g: n => aleat(n, .5, n * 100003 + 500 * 101 + 1) },
      'G(n, 0.9)': { tam: [60, 100, 140], g: n => aleat(n, .9, n * 100003 + 900 * 101 + 1) },
      'G(n, 0.95)': { tam: [60, 100, 140], g: n => aleat(n, .95, n * 100003 + 950 * 101 + 1) },
    };
    const arqs = process.argv.slice(4); if (arqs.length) Fs['DIMACS'] = { tam: arqs, g: a => lerDimacs(a), nome: a => path.basename(a) };
    const sel = process.argv[3] && process.argv[3] !== 'todas' ? process.argv[3].split(',') : Object.keys(Fs);
    console.log(`TEMPO_MS=${TEMPO}; MCQ: nos, custo, ms; M(tau): nos/trocas/gerados, custo, ms; coluna que estoura deixa de rodar nas linhas seguintes`);
    for (const nome of Object.keys(Fs)) { if (!sel.some(s => nome.startsWith(s))) continue; const f = Fs[nome];
      console.log(`== ${nome}`); console.log(`param | n | ausentes | omega | ${cols.map(c => c[0]).join(' | ')}`); const para = cols.map(() => false);
      for (const t of f.tam) { const g = f.g(t); let ref = null; const out = [];
        cols.forEach(([, , run], i) => { if (para[i]) { out.push('-'); return; } const r = run(g); if (r.est) { para[i] = true; out.push(`estourou (${r.ms} ms)`); return; }
          if (ref === null) ref = r.w; else if (r.w !== ref) { console.log('ERRO discordam', nome, t, i, r.w, ref); process.exit(1); }
          out.push(i === 0 ? `${r.nos}, ${r.custo}, ${r.ms}` : cel(r)); });
        console.log(`${f.nome ? f.nome(t) : t} | ${g.length} | ${naoArestas(g).length} | ${ref ?? '?'} | ${out.join(' | ')}`); if (para.every(Boolean)) break; } }
  } else {
    console.log(`TEMPO_MS=${TEMPO}; celula = custo medio / MAX (estouros); grafos = aleat(n,p,n*100003+round(1000p)*101+q), sementes de andador-clique-maximo.js`);
    console.log(`n | p | Q | ${cols.map(c => c[0]).join(' | ')} | trocas medias por tau`);
    for (const lin of (process.argv[3] || '').split(';').filter(Boolean)) { const [n, p, Q] = lin.split(':').map(Number);
      const S = cols.map(() => ({ s: 0, m: 0, ok: 0, e: 0, tr: 0 }));
      for (let q = 1; q <= Q; q++) { const g = aleat(n, p, n * 100003 + Math.round(p * 1000) * 101 + q); let ref = null;
        cols.forEach(([, , run], i) => { const r = run(g), o = S[i]; if (r.est) { o.e++; return; } o.ok++; o.s += r.custo; o.m = Math.max(o.m, r.custo); o.ms = (o.ms || 0) + r.ms; o.tr += r.trocas || 0;
          if (ref === null) ref = r.w; else if (r.w !== ref) { console.log('ERRO discordam', n, p, q, i, r.w, ref); process.exit(1); } }); }
      const c = o => o.ok ? `${(o.s / o.ok).toFixed(0)} / ${o.m} [${o.ms} ms]${o.e ? ` (${o.e})` : ''}` : `- (${o.e})`;
      console.log(`${n} | ${p} | ${Q} | ${S.map(c).join(' | ')} | ${S.slice(1).map(o => o.ok ? (o.tr / o.ok).toFixed(1) : '-').join(', ')}`); }
  }
} else console.log('uso: conferir | familias [nomes] [arquivos DIMACS] | amostra "n:p:Q;..."');
