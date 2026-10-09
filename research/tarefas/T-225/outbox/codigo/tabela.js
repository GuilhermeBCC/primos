// research-meta
// id: T-225.tabela
// tipo_documento: codigo.experimento
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientifico-T225-s1)
// criado_em: 2026-10-09
// finalidade: fonte unica da tabela familia x afirmacao de T-225. Gera tabelas/familia-x-afirmacao.csv
//   (matriz completa, 6 familias x 23 afirmacoes) e imprime a contagem por classe. A classificacao
//   e juizo do executor sobre trechos citados (verificados por verifica-trechos.js), nao medicao.
// uso: node research/tarefas/T-225/outbox/codigo/tabela.js
// /research-meta
"use strict";
const fs = require("fs");
const path = require("path");

const FAMILIAS = ["003", "007", "011", "012", "021", "026"];
// id, objetivo, fonte (arquivo:linha no bundle), resumo do enunciado do projeto
const AFIRMACOES = [
  ["O6-a", "6", "fontes-t225/git/brain-README.md:83", "Obj 6: 'validado matematicamente' que a roda impede falso zero em sigma>1/2; framework condicional"],
  ["O6-b", "6", "artigos/.../paper_primorial_dilation.md:14", "zero com sigma>1/2 'geometricamente proibido' pela estrutura CRT (Teorema Condicional)"],
  ["O6-c", "6", "fontes-legadas/.../artigo_final_primorial_dilation.md:230", "teorema condicional: N^sigma <= sqrt(N) ln N sse sigma<=1/2"],
  ["O6-d", "6", "artigos/coordenadas_primoriais/en/preprint_v1.0.tex:345", "equivalencia RH <=> conservacao de entropia tensorial"],
  ["O6-e", "6", "fontes-legadas/brain/REGISTRY.md:155-157", "C-109 (no-go de Parseval), C-110 (CUN forte falsa), C-111 (reducao condicional x^(2/3))"],
  ["O6-f", "6", "artigos/05_riemann_geometric_constraint/en/main.tex:99", "condicional em C_k=O(k): nenhum zero com Re>1/2"],
  ["O6-g", "6", "fontes-legadas/.../17_fatos.md:180", "psi(x)-x oscila sem crescer ate 10^10"],
  ["O6-h", "6", "fontes-legadas/.../uniformidade_elliott_halberstam.md:109", "tipo BV para modulos primoriais, nivel 1-eps (condicional)"],
  ["O6-i", "6", "fontes-legadas/.../teoria_rh/RESUMO.md:62", "proximo passo: provar que CRT/IE restringe variancia mais que Vinogradov-Korobov"],
  ["O6-i2", "6", "fontes-legadas/.../analise_gap_circularidade_completa_2026-05-15.md:8", "pergunta aberta: CRT/primorial prova Var(psi)=o(X^sigma), sigma>1/2?"],
  ["O6-j", "6", "artigos/10_rh_primorial_obstructions/README.md:150", "margem de Nicolas: um zero em sigma>1/2 dominaria o residuo"],
  ["O6-k", "6", "research/labs/mertens-oscilacao-segunda-ordem/lab.md:20; MER-P-003:138", "lab mertens: oscilacao do produto de Mertens; Diamond-Pintz, Lamzouri (RH+LI)"],
  ["O1-a", "1", "fontes-t225/git/brain-README.md:50-54", "Obj 1: crivos de roda primorial, desempenho vs primesieve"],
  ["O1-b", "frente C/G, sem objetivo (registrada, nao conta)", "fontes-legadas/brain/REGISTRY.md:116; resultados_np_cm_transition:72", "C-020, componente Frente C: K_crit ~ 0.43 pi(B)^2 no Jacobsthal boundary"],
  ["O1-c", "frente C/G, sem objetivo (registrada, nao conta)", "fontes-legadas/.../primos_gaps/conexao_cramer_crt.md:38", "A_c = gap_real/Jacobsthal ~ 12.5x"],
  ["O1-d", "frente C/G, sem objetivo (registrada, nao conta)", "fontes-legadas/.../Bacias Compostas Induzidas por CRT.md:613,653", "K_crit(97)=257 plausivel, falta prova de UNSAT; nao reivindica valores exatos de Jacobsthal"],
  ["O1-e", "frente C/G, sem objetivo (registrada, nao conta)", "fontes-legadas/.../complexidade_np_bacias_crt/RESUMO.md:22,37", "K_crit ~ 0.43 pi(B)^2, escala quadratica, 'Validado analiticamente'; alinhado com Iwaniec (1978)"],
  ["O1-f", "frente C/G, sem objetivo (registrada, nao conta)", "fontes-legadas/.../primos_gaps/RESUMO.md:22,53", "'Escala quadratica: K_crit ~ 0.43 pi(B)^2 (Iwaniec 1978) Analitico'; comparar com Jacobsthal exatos e Ford-Green-Konyagin"],
  ["O1-g", "frente C/G, sem objetivo (registrada, nao conta)", "fontes-legadas/brain/REGISTRY.md:175-176,222,227", "F-06: C-050 (Poisson x S2), C-051 (nao-GUE), R-02, R-07"],
  ["O1-h", "frente C/G, sem objetivo (registrada, nao conta)", "research/labs/informacao-crivo-gaps/lab.md; ICG-N-001, ICG-N-002", "lab informacao-crivo-gaps: B_excesso; baseline Poisson (Gallagher) e Cramer crivado"],
  ["O5-a", "5", "fontes-t225/git/brain-README.md:74-78", "Obj 5: entropia de Shannon, gas primonico; modelo empirico nao causal"],
  ["O5-b", "5", "fontes-legadas/brain/REGISTRY.md:167", "C-044: 4 leis termodinamicas primorial"],
  ["O5-c", "5", "fontes-legadas/.../B-005-ponte-fatoracao-um-sobre-log.md", "ICG-B-005: ponte fatoracao finita -> densidade 1/ln x (R1, sem originalidade)"],
];

// Celulas nao-intocadas: [familia, afirmacao, classe, trecho do manuscrito, nota]
const NAO_INTOCADAS = [
  ["003", "O6-a", "superada", "003a.excerto.txt:102-103 [LIDO - excerto §1, Teorema 1.1]", "so na faixa sigma>7/8: o projeto trata a exclusao de zeros como condicional; o manuscrito declara a faixa sigma>7/8 incondicional, por metodo alheio ao CRT. Faixa (1/2, 7/8] intocada; o manuscrito diz que nao prova RH (l.109)"],
  ["003", "O6-b", "superada", "003a.excerto.txt:102-103,109 [LIDO - excerto §1]", "idem O6-a: a implicacao condicional continua; a conclusao na faixa sigma>7/8 deixa de depender da hipotese do projeto. FORA da definicao de canonica de tarefa.md (listada pelas instrucoes; nao conta)"],
  ["003", "O6-c", "superada", "003a.excerto.txt:102-103 [LIDO - excerto §1]", "idem O6-a, so na faixa sigma>7/8. FORA da definicao de canonica de tarefa.md (listada pelas instrucoes; nao conta)"],
  ["003", "O6-f", "superada", "003a.excerto.txt:102-103 [LIDO - excerto §1]", "idem O6-a; a hipotese C_k=O(k) do artigo 05 esta retratada (R-04, REGISTRY:224), o que nao e objeto desta tarefa. FORA da definicao de canonica de tarefa.md (listada pelas instrucoes; nao conta)"],
  ["003", "O6-i", "superada", "003a.excerto.txt:93-97,102-103 [LIDO - excerto §1]", "o termo de comparacao do proximo passo (regioes classicas tipo Vinogradov-Korobov, que se aproximam de Re s=1) e superado por um semiplano fixo, se o manuscrito estiver correto. FORA da definicao de canonica de tarefa.md (listada pelas instrucoes; nao conta)"],
  ["003", "O6-e", "complementada", "003a.excerto.txt:102-103 [LIDO - excerto §1]", "C-111 (x^(2/3), condicional) e mais forte que o que 7/8 da por consequencia classica (nao enunciada no excerto); C-109 e C-110 intocados"],
  ["003", "O6-i2", "complementada", "003a.excerto.txt:102-103 [LIDO - excerto §1]", "a pergunta e sobre o METODO (CRT/primorial); 7/8 vem de outro metodo. Consequencia classica para psi (nao enunciada no excerto) cobriria so sigma>7/8"],
  ["003", "O6-j", "complementada", "003a.excerto.txt:102-103 [LIDO - excerto §1]", "o cenario 'zero em sigma>1/2' fica restrito a (1/2, 7/8]; verificacao de Nicolas intocada"],
  ["021", "O1-b", "contradita", "021a.excerto.txt:64-67,87; lean-docs/021.md:9 [LIDO - excerto §1, Teorema 1.1]", "so o componente Frente C, lido como lei assintotica: K_crit = j(P_k)-1 <= h(k)-1 << k^2/(loglog 3k)^2, logo K_crit/pi(B)^2 -> 0; a constante 0.43 nao pode valer assintoticamente. Como ajuste numa faixa finita de B, intocado. O claim C-020 propriamente (Ressonador NP x CM) e intocado. Leitura rival A4: como cota superior, nada e contradito"],
  ["021", "O1-e", "contradita", "021a.excerto.txt:77-87,64-67 [LIDO - excerto §1]", "'escala quadratica... Validado analiticamente' contradito como lei assintotica; 'alinhado com Iwaniec (1978)': o manuscrito atribui a Iwaniec a cota k^2 log^2 k (l.77-79,84-85), que nao e 0.43 k^2, e declara melhora-la (superada). Leitura rival (RC-T-225 A4): lida como cota superior de ordem pi(B)^2, 021a CONFIRMA a escala quadratica (resposta afirmativa a h(k) << k^2, 021a:61); a contradicao vale so na leitura assintotica com a constante 0.43"],
  ["021", "O1-f", "contradita", "021a.excerto.txt:77-87,64-67 [LIDO - excerto §1]", "mesma afirmacao de O1-e com 'Analitico'; o item 'comparar com Jacobsthal exatos e Ford-Green-Konyagin' (l.53) e complementado pelas refs. de 021a (Hajdu-Saradha, Ziller, Costello-Watts, FGKMT l.107-131). Leitura rival A4: como cota superior, 021a confirma"],
  ["021", "O1-c", "complementada", "021a.excerto.txt:64-67 [LIDO - excerto §1]", "razao empirica gap_real/Jacobsthal; o denominador ganha cota superior provada; a razao medida nao muda"],
  ["021", "O1-d", "complementada", "021a.excerto.txt:107-123 [LIDO - excerto §1]", "a literatura citada computa j(P_k) e h(k) (Hajdu-Saradha k<=23 e j(P24)=234; Ziller ate 43 fatores); o valor para k=25=pi(97) NAO esta no excerto. Pode virar perde-precedencia: ver proposta 1"],
  ["026", "O1-g", "complementada", "026a.integral-colapsado.txt:47-50,83-85 [LIDO - texto inteiro, §1]", "C-050 (Poisson x S2) e empirico; 026 prova incondicionalmente proporcao positiva de gaps > C log p e cita Poisson de Gallagher como condicional. C-051, R-02, R-07 intocados"],
  ["026", "O1-h", "complementada", "026a.integral-colapsado.txt:47-50,83-87 [LIDO - texto inteiro, §1]", "o baseline Poisson (Gallagher, condicional) do lab ganha uma afirmacao incondicional sobre a cauda; B_excesso intocado"],
];

function main() {
  const mapa = new Map(NAO_INTOCADAS.map((c) => [`${c[0]}|${c[1]}`, c]));
  const esc = (s) => `"${String(s).replace(/"/g, '""')}"`;
  const linhas = [["familia", "afirmacao", "objetivo", "classe", "trecho_manuscrito", "fonte_afirmacao", "afirmacao_resumo", "nota"].join(",")];
  const contagem = {};
  for (const f of FAMILIAS) {
    for (const [id, obj, fonte, resumo] of AFIRMACOES) {
      const c = mapa.get(`${f}|${id}`);
      const classe = c ? c[2] : "intocada";
      contagem[classe] = (contagem[classe] || 0) + 1;
      linhas.push([f, id, obj, classe, c ? c[3] : "", fonte, resumo, c ? c[4] : ""].map(esc).join(","));
    }
  }
  const saida = path.join(__dirname, "..", "tabelas", "familia-x-afirmacao.csv");
  fs.writeFileSync(saida, linhas.join("\n") + "\n");
  console.log(`celulas: ${linhas.length - 1} (${FAMILIAS.length} familias x ${AFIRMACOES.length} afirmacoes)`);
  console.log("por classe:", JSON.stringify(contagem));
  const criticas = NAO_INTOCADAS.filter((c) => ["superada", "contradita", "perde-precedencia"].includes(c[2]));
  console.log("superada|contradita|perde-precedencia:", criticas.map((c) => `${c[0]}x${c[1]}=${c[2]}`).join("; "));
  // Reentrega (RC-T-225 A1/A2): so conta afirmacao canonica (claim C-NNN, retratacao ou texto de
  // objetivo) sob Obj 1, 5 ou 6; das celulas criticas, so O6-a.
  const CANONICAS = new Set(["O6-a", "O6-e", "O1-a", "O5-a", "O5-b"]);
  const porObj = {};
  for (const c of criticas) { const o = AFIRMACOES.find((a) => a[0] === c[1])[1]; porObj[o] = (porObj[o] || 0) + 1; }
  console.log("criticas por objetivo/frente:", JSON.stringify(porObj));
  const contam = criticas.filter((c) => CANONICAS.has(c[1]) && /^[156]$/.test(AFIRMACOES.find((a) => a[0] === c[1])[1]));
  console.log("contam para o criterio (canonicas sob Obj 1, 5, 6):", contam.map((c) => `${c[0]}x${c[1]}=${c[2]}`).join("; ") || "nenhuma");
}

module.exports = { FAMILIAS, AFIRMACOES, NAO_INTOCADAS, main };

if (require.main === module) main();
