---
id: RES-T-267
tipo_documento: avaliacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-14
atualizado_em: 2026-10-26
tarefa_id: T-267
gerado_por: agente-cientifico
---

# RES-T-267 — a estatistica de nivel R = S1_final/sqrt(sum a_p^2) teria detectado a cadeia K1 rho = 0,30 em 13,05% das replicas (261 de 2000; Wilson [11,64%; 14,60%]; nivel nominal 5%); o criterio de morte (< 20%) dispara

## 0. Estado e rigor

- **Estado de execucao: `falhou`** no sentido do papel §8 e da regra pre-registrada (`tabelas/preregistro.txt`, secao CRITERIO DE MORTE): o criterio de morte dispara com todos os controles validos e o IC de Wilson 95% (11,64% a 14,60%) fica inteiro abaixo de 20% (`tabelas/stats_t267.txt`, linhas `CRITERIO DE MORTE` e `ESTADO`). Rigor **R2**. Isto abandona a leitura "uma estatistica de nivel enxerga a cadeia que theta nao enxerga" **na celula do criterio**; nao diz nada sobre a estrutura real dos sinais de a_p e **nao afirma nada sobre GRH**. O executor nao pratica a transicao terminal: entrega em `resultado_entregue` e o `revisor-critico` decide `--por-criterio-de-morte`.
- Pre-registro: `tabelas/preregistro.txt`, sha256 (LF) `37b775fd902c875661231e54d11c1520888e29ec919477a91d078fe2c9c2c578` (`tr -d '\r' < preregistro.txt | sha256sum`), gravado em `tabelas/congelamento.txt` (2026-10-14T22:23:54Z) junto com `nulo-t267.cpp`, `gera-copias-t267.js`, `roda-t267.sh` e `stats-t267.js`, **antes** da geracao da copia, da compilacao e da corrida. A copia `psie_pod.cpp` (sha256 LF `aa3f23e04394140ebef7c4da0d01bbb7a673e3d4a8a84edf12527f7bf9f8a332`, `tabelas/gera-copias.log`) foi anexada ao congelamento antes da primeira corrida. Reconferido ao fim: o sha256 do pre-registro e o de `stats-t267.js` (`71f55481...`) continuam os do congelamento. Nenhum erratum.
- O pre-registro fixou **antes** o G3 com o SE de cadeia (RC-T-264 achado 1) e **apostou contra a hipotese** (predicao: fracao ~ 0,13, faixa 0,10 a 0,17). Medido 0,1305.
- Autoria: a hipotese e do Guilherme (proposta de T-264 confirmada por critico-T264-s1); aqui estao o teste computacional e o relato.
- Linguagem: "teria detectado em X% das replicas" e poder dentro de dois modelos sinteticos; **nao e exclusao** de nenhuma estrutura real.

## 1. Montagem e ordem dos eventos

- Bundle `totalBytes` 700325 de 1000000 (`bundle/prova-contexto.md`, linha `totalBytes comparado ao teto`). Os `.cpp` (`m2_ec_psiE.cpp`, `cornacchia-sucessor.cpp`, `compute-ap-sucessor.cpp`, `nulo-t264.cpp`) foram declarados em `## Arquivos` de `manifesto-montagem.md` com `origem_estado` **antes** do `build` (OP-921). O `nulo-t267.cpp` nasce nesta tarefa, esta na outbox e e identificado por sha256 em `congelamento.txt`; nao esta no bundle. Exclusoes no manifesto antes do build; bundle nao renomeado nem alterado. Um `HASH_MISMATCH` em `T-264/outbox/tabelas/carga.txt` (CRLF; `tr -d '\r' < carga.txt | sha256sum` = `f80538ff...`, o valor do manifesto depois do `refresh`) foi resolvido por `refresh`, que mudou so aquela linha.
- Ordem: `contexto_pronto` -> `reivindicada` -> `executando` em sequencia imediata (eventos 000005 e 000006, 17:37Z), com `--claim-token`/`--owner`, antes de qualquer pre-registro. **Defeito de lease registrado:** o turno foi interrompido por limite de API e retomado 4 h 45 min depois; a lease de `executando` (4 h) venceu em 21:37:54Z sem corrida nenhuma. Readquiri com `node research/ferramentas/lease.js acquire --lease research/tarefas/T-267/lease --owner cientifico-T267-s1 --ttl-ms 14400000` (token novo, 22:23:01Z) **antes** do pre-registro final, do congelamento e da corrida. Estado de `tarefa.md` conferido com `grep estado_operacional` = `executando` em cada passo. Pre-registro, congelamento, build e corrida ocorreram com a tarefa em `executando`.
- Nota de ordem: `nulo-t267.cpp`, `gera-copias-t267.js`, `roda-t267.sh` e `stats-t267.js` foram escritos **antes** do pre-registro de texto (a interrupcao caiu entre o codigo e o texto); o texto do pre-registro declara hipotese, predicao, limiares e controles e **nenhum** deles foi alterado depois de ver dado; o dado so existiu depois do congelamento de ambos.

## 2. Metodo

- Driver `codigo/nulo-t267.cpp`: `run_ap` e o gerador de sinais de `nulo-t264.cpp` (T-264), sem theta, sem a familia C. Por primo p>=5 (a_p=0 inclusive) uma saida u do splitmix64 FIX de T-256; `(u>>11)` decide e `u&1` e o sinal fresco; U, K1 e K2 como em T-264. Por replica imprime `S1_final` (inteiro), `S1` em p<=10^7 (inteiro) e a soma dos sinais dos a_p != 0. Motor: g++ 15.2.0 (MinGW-W64 ucrt-posix-seh), `-O3 -march=native -ffp-contract=off -std=c++17`.
- Estatistica: R = S1_final/sqrt(SUMSQ), SUMSQ = 279186737077255 (inteiro exato, linha `SUMSQ` das saidas; em T-264 `2.791867e+14`). Sob U, Var(R) = 1 exatamente. R7 (p<=10^7) informativo.
- Grade: U com 20000 replicas; K1 rho in {0,05; 0,10; 0,20; 0,30; 0,45; 0,60; 0,80; 0,90; 0,95; 0,98} e K2 rho in {0,05; 0,10; 0,30; 0,60; 0,90; 0,98}, M = 2000 (sementes 1..2000 = as de T-264). Os rho 0,10, 0,30 e 0,60 sao os da tarefa; o resto e extensao declarada no pre-registro. Deteccao primaria = R fora de [p2,5; p97,5] de U (sementes 1..2000, tipo 7): `[-1,9200 ; 1,9808]` a 10^8. Wilson 95%.
- Variancia exata sob a cadeia (linhas `TEO`): recursao `F_{i+1} = rho (F_i + w_i)`, sem truncamento e sem aproximacao; so a forma gaussiana de R, usada na coluna "poder gaussiano", e hipotese.
- Comando de estatistica: `node codigo/stats-t267.js <bundle/arquivos/research/tarefas/T-264/outbox/tabelas/stats_t264.txt> tabelas/out_poder_1.txt ... out_poder_5.txt > tabelas/stats_t267.txt`.
- Regeneracao: `node codigo/gera-copias-t267.js <bundle/arquivos> <outbox/codigo> <tmpdir>`, g++ como acima, `sh codigo/roda-t267.sh <tmpdir> 6 2000 "U:0@20000" "K1:0.05,K1:0.10,K1:0.20,K1:0.30" "K1:0.45,K1:0.60,K1:0.80,K1:0.90" "K1:0.95,K1:0.98,K2:0.05,K2:0.10" "K2:0.30,K2:0.60,K2:0.90,K2:0.98"`. Binarios e pedacos de a_p ficam em tmpdir. Nada rodando ao entregar.
- Carga e tempo (OP-440; `tabelas/carga.txt`, `tabelas/tempos.txt`): `LoadPercentage` 31 antes, 32 depois da fase a_p, 2 depois da fase poder (lido depois de os processos terminarem; nao descreve a carga durante a corrida); memoria livre 11313108 KB antes. Fase a_p: parede 59 s, CPU somada 312,47 s = 5,30 nucleos efetivos (`node -p 312.47/59`). Fase poder (5 processos, 52000 replicas): parede 812 s, CPU somada 2319,5 s (`node -p 763.2+395.3+370.2+359.2+431.6`) = 2,86 nucleos efetivos (`node -p 2319.5/812`); 44,6 ms de CPU por replica (`node -p 2319.5/52000*1000`), contra 94,5 ms em T-264 (que calculava theta). Total 871 s de parede. T-265 e T-266 rodavam em paralelo na mesma maquina; o numero e de uma sessao so e nao serve de base de custo.

## 3. Ground truth e controles (fonte: `tabelas/stats_t267.txt`, `tabelas/out_poder_*.txt`)

- **GT**: pi(10^7)=664579, pi(10^8)=5761455 e 5761453 primos>=5 em todos os 5 processos. **G1**: linha identica a de T-264 em todos (a_p != 0: 2880514; p=2 mod 3 com a_p != 0: 0; Hasse 0; 4p-a^2=3b^2: 0; zeros em p=1 mod 3: 3).
- **G2**: `S1_FINAL_REAL` = 5386841 em todos os processos, igual a T-264 (5386841.0). `S1_7_REAL` = -1404083 (sem referencia anterior).
- **G5**: a `S1final_media` (sementes 1..2000, `%.6e`) reproduz a de T-264 nos 7 algarismos em **9 de 9** familias comuns (U_0; K1 e K2 em rho 0,05; 0,10; 0,30; 0,60): `G5 RESULTADO: 9 familias reproduzem ...; 0 divergem`. Isto prova que os sinais sao bit a bit os de T-264 e, via G5 de T-264, os do nulo FIX de T-256.
- **G3 com SE de cadeia (pre-registrado)**: as 17 familias passam, |z| <= 2,076; o pior e `K1_0.600000`, z=2,076 (em T-264, com SE de sinais independentes, z=4,151 e a linha virou `erro`; a razao `node -p 4.151/2.076` = 2,0 e a esperada `sqrt((1+0.6)/(1-0.6))` = 2). A linha K1 rho=0,60 **passa aqui** e entra nos resultados; isto nao altera o estado da mesma linha em T-264.
- **G4 (SE exato)**: |z| <= 1,970 nas 16 familias K (pior: `K1_0.800000`). Gap medio entre a_p != 0 consecutivos: 1,0000 em K1 e 2,0001 em K2.
- **G7 (variancia de R e da soma de sinais contra a exata)**: var(R)/V_teo entre 0,9500 (K1 0,45) e 1,0380 (K1 0,80); |z| <= 1,58 em R nas 17 familias; var(soma de sinais)/W entre 0,9155 e 1,0657, |z| <= 2,67 (K1 0,45), todas < 4. Em K1 de rho 0,05 a 0,60 a razao var(soma)/W fica abaixo de 1 em todas (0,92 a 0,97); ver anomalia 1.
- Sementes de cada familia = 1..M exatamente; nenhuma replica descartada. U_0 (sementes 1..2000) fora dos limiares primarios: 100 de 2000, por construcao.

## 4. Resultado principal — curva de poder de R a 10^8 (fonte: `tabelas/stats_t267.txt`, blocos `PODER K1 10^8 R` e `PODER K2 10^8 R`)

Quantidade: fracao de replicas (M=2000) com R fora de `[-1,9200 ; 1,9808]`. Em U e 0,0500 por construcao. "Gauss" = poder se R fosse N(0, V_teo) com o mesmo limiar (informativo). "theta" = fracao de theta_psiE a 10^8 de T-264 no mesmo rho (linhas `PODER K1/K2 10^8 theta_psiE` de `stats_t264.txt`; numero de referencia, sem teste de diferenca).

| familia | rho | V_teo | R: fora de 2000 | R: fracao [Wilson 95%] | Gauss | theta (T-264) |
|---|---|---|---|---|---|---|
| K1 | 0,05 | 1,0853 | 112 | 0,0560 [0,0467; 0,0670] | 0,0613 | 0,0580 |
| K1 | 0,10 | 1,1801 | 134 | 0,0670 [0,0569; 0,0788] | 0,0727 | 0,0590 |
| K1 | 0,20 | 1,4053 | 188 | 0,0940 [0,0820; 0,1076] | 0,1000 | - |
| **K1** | **0,30** | **1,6948** | **261** | **0,1305 [0,1164; 0,1460]** | 0,1342 | 0,0535 |
| K1 | 0,45 | 2,3265 | 380 | 0,1900 [0,1734; 0,2078] | 0,2011 | - |
| K1 | 0,60 | 3,4320 | 579 | 0,2895 [0,2700; 0,3098] | 0,2925 | 0,0590 (`erro` em T-264) |
| K1 | 0,80 | 7,4856 | 965 | 0,4825 [0,4607; 0,5044] | 0,4760 | - |
| K1 | 0,90 | 15,593 | 1247 | 0,6235 [0,6020; 0,6445] | 0,6214 | - |
| K1 | 0,95 | 31,806 | 1457 | 0,7285 [0,7086; 0,7475] | 0,7295 | - |
| K1 | 0,98 | 80,447 | 1671 | 0,8355 [0,8186; 0,8511] | 0,8279 | - |
| K2 | 0,05 | 1,0378 | 100 | 0,0500 [0,0413; 0,0604] | 0,0557 | 0,0550 |
| K2 | 0,10 | 1,0802 | 102 | 0,0510 [0,0422; 0,0615] | 0,0607 | 0,0590 |
| K2 | 0,30 | 1,3167 | 175 | 0,0875 [0,0759; 0,1007] | 0,0893 | 0,0615 |
| K2 | 0,60 | 2,1491 | 369 | 0,1845 [0,1681; 0,2021] | 0,1835 | 0,0520 |
| K2 | 0,90 | 8,1725 | 967 | 0,4835 [0,4617; 0,5054] | 0,4951 | - |
| K2 | 0,98 | 40,555 | 1504 | 0,7520 [0,7326; 0,7704] | 0,7594 | - |

**Criterio de morte** (K1, rho = 0,30, R a 10^8, limiares primarios, M=2000): 261 de 2000 = 0,1305 < 0,20 => **dispara** (`CRITERIO DE MORTE` em `stats_t267.txt`). Os limiares secundarios (20000 replicas de U: `[-1,9557 ; 1,9734]`) dao 0,1280 e o limiar teorico |R| > 1,959964 da 0,1290: nenhuma das duas leituras alternativas passa de 0,20.

**rho minimo para 80%** (linhas `V MINIMO PARA 80%`): K1 a 10^8 = **0,98** (fracao em 0,95: 0,7285; limite inferior de Wilson em 0,98 = 0,8186); K2 = **nenhum na grade** (maior rho da grade, 0,98, da 0,7520). Intervalo do limiar K1: (0,95; 0,98]. Tentativa unica; sem nova grade.

**Leitura em termos de poder.** R *teria detectado* a cadeia K1 com rho = 0,30 em 13,05% das replicas (nivel 5%), com rho = 0,60 em 28,95% e so a partir de rho em (0,95; 0,98] em pelo menos 80%. A K2 (cadeia por todos os primos) ele detectaria em 18,45% com rho = 0,60 e em 75,20% com rho = 0,98. Sob a mesma cadeia K1 com rho = 0,30, theta_psiE detectou 5,35% em T-264; R detecta 13,05%, isto e, R enxerga mais que theta de rho = 0,30 em diante (K1 0,30: 0,1305 contra 0,0535; K1 0,60: 0,2895 contra 0,0590; K2 0,30: 0,0875 contra 0,0615; K2 0,60: 0,1845 contra 0,0520); com rho <= 0,10 a diferenca esta dentro do ruido de M=2000 (K1 0,10: R 0,0670 [0,0569; 0,0788] contem theta 0,0590; K1 0,05: 0,0560 contra 0,0580; K2 0,05 e 0,10: 0,0500 e 0,0510 contra 0,0550 e 0,0590). R detecta **menos de um quinto** das replicas na celula do criterio.

**O limiar 0,20 era inatingivel nessa celula por estatistica de nivel, e isso ja estava determinado por V antes de qualquer replica.** Checagem teorica do RC-T-267 (`research/revisoes/RC-T-267-t-267-sobrevive-a-refutacao-criterio-de-morte-dispara-como-e.md`): para correlacao rho^|i-j| e pesos nao negativos, V <= (1+rho)/(1-rho) = 1,857 em K1 rho = 0,30 (`node -p 1.3/0.7`), e o poder bilateral de N(0,V) contra limiares de N(0,1) e <= 0,153 < 0,20 (V_teo medido 1,6948; poder gaussiano 0,1342, coluna Gauss da tabela). A corrida confirmou (0,1305); o disparo do criterio decorre de V, nao de um achado sobre os dados.

## 5. Escala 10^7 (informativo; blocos `PODER K1 10^7 R7`, `PODER K2 10^7 R7`)

R7 se comporta como R: K1 rho = 0,30 da 0,1375 [0,1231; 0,1533] (275 de 2000), rho = 0,60 da 0,2960, rho = 0,98 da 0,8360; K2 rho = 0,60 da 0,1840 e rho = 0,98 da 0,7685. Nenhuma celula a 10^7 inverte a conclusao a 10^8. As duas escalas vem das mesmas replicas.

## 6. Predicoes pre-registradas contra o medido

- V_teo(K1, 0,30): predito ~1,69 (por 8/pi^2 = 0,8106, suposto); medido **1,6948** (linha `TEO K1_0.300000`) — a suposicao serviu a 0,3% nesta celula (a razao 0,8106 e juizo meu sobre a distribuicao do angulo; o V_teo medido vem do calculo exato, nao dela).
- Fracao K1 0,30: predita ~0,13 (faixa 0,10 a 0,17); medida **0,1305**: acertou. Criterio de morte dispara: acertou. K1 0,45 ~0,20: medida 0,1900; K1 0,60 ~0,29: 0,2895; K1 0,80 ~0,47: 0,4825; K1 0,98 ~0,83: 0,8355. K2 abaixo de K1 no mesmo rho: acertou em todas as celulas comuns (K2 0,10 = 0,0510 < K1 0,10 = 0,0670; K2 0,60 = 0,1845 < K1 0,60 = 0,2895; K2 0,98 = 0,7520 < K1 0,98 = 0,8355). v_min K1 = 0,98: acertou.

## 7. Anomalias (papel §7) e limites

1. **var(soma de sinais)/W abaixo de 1 em K1** de rho 0,05 a 0,60 (0,9546; 0,9428; 0,9239; 0,9377; 0,9155; 0,9729): todos dentro de |z| < 4 (pior z = -2,67), mas sistematicamente do mesmo lado. [hipotese, nao testada] ruido: as familias usam as mesmas sementes e portanto as razoes nao sao independentes entre si; U_0 e K2 nao mostram o padrao (U com 20000 replicas da 1,0168). Nao muda a conclusao: var(R)/V_teo, que e o que o poder usa, fica em 0,95 a 1,04.
2. A fracao de R fora dos limiares e simetrica (acima/abaixo, ex. K1 0,30: 125 e 136), como esperado de cadeia simetrica; `media(R)` de K1 0,60 tem z = 2,04 (informativo, < 4).
3. R de K1 rho = 0,98 tem V_teo = 80 e fracao 0,8355, perto do gaussiano 0,8279; a forma gaussiana de R vale ate onde ha comparacao (colunas Gauss), com diferenca absoluta maxima de 0,0116 em K2 rho = 0,90 a 10^8 (`node -p 0.4951-0.4835`; as outras 15 linhas diferem menos, de 0,0010 a 0,0111 em K1 0,45).
4. **Limites do modelo.** K1 e K2 sao cadeias de memoria curta e simetricas, sem dependencia em p mod algo, nem estrutura de Hecke. R usa **um** numero por sequencia (compara S1_final com +-1,96 sqrt(SUMSQ)). [juizo] Dado V, o poder de R e o gaussiano (colunas Gauss e medido concordam a 0,0116), e o poder baixo vem de testar uma unica variavel contra um aumento de variancia de fator < 7; V depende de E|a|^2/E a^2 dos a_p de v2 (V_teo e calculado exato sobre os |a_p| de v2, mas a generalizacao a outros a_p nao foi medida). Teste bilateral de nivel 5% por celula, sem correcao. Numeros aleatorios comuns entre familias. v2 inteiro (OP-925); 10^9 nao medido.
5. Poder dentro destes dois modelos **nao** e poder contra o sinal real. Descritivo, nao criterio: o S1 real de v2 da R = 0,3224 (`REAL (descritivo)`), dentro dos limiares primarios, na posicao 0,6259 entre as 20000 replicas de U; R7 real = -0,7851, posicao 0,2121. O valor de R real e compativel com U e com qualquer cadeia da grade; como a detectabilidade e baixa, isso nao distingue.

## 8. A estrutura abstrata aplica-se a outra frente?

**Sim.** Estrutura: "uma estatistica de nivel que usa um unico valor da sequencia tem poder baixo contra dependencia que apenas escala a variancia da soma (fator V), pois o poder cresce como 2(1-Phi(1,96/sqrt(V)))". [juizo] Uma estatistica que usa a **variancia de incrementos em blocos** (muitos graus de liberdade) teria muito mais poder contra o mesmo V, e o resultado aqui e de uma estatistica fraca, nao de uma limitacao dos dados; essa estatistica nao foi medida (proposta 1 em `propostas.md`). [hipotese, nao medida] Extensao a outros usos de somas de sinais (nulo de mu, T-250/T-252; `m2_ec_fast`, OP-926). Custo real: 871 s de parede neste ambiente (2,86 nucleos efetivos). Risco de falsa analogia: a vantagem dos blocos depende de a correlacao ser estacionaria e de curto alcance e de a variancia por bloco ser estimavel; sob K de memoria longa (rho proximo de 1) os blocos tambem se correlacionam.

## 9. Fonte dos numeros

Todo numero deste documento vem de `tabelas/stats_t267.txt` (comando da secao 2), de `tabelas/out_poder_*.txt`, `tabelas/carga.txt`, `tabelas/tempos.txt` ou `tabelas/congelamento.txt`, lidos nesta sessao; os de T-264 vem de `stats_t264.txt` do bundle. As razoes e somas citadas trazem o `node -p` que as recomputa. [aviso] o gancho pessoal de numeros acusa como "sem fonte" numeros com virgula decimal lidos de arquivo; a fonte esta aqui.
