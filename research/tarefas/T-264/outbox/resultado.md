---
id: RES-T-264
tipo_documento: avaliacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-14
atualizado_em: 2026-10-14
tarefa_id: T-264
gerado_por: agente-cientifico
---

# RES-T-264 — contra vies de sinal concentrado em p > 10^7 o criterio de T-256 teria detectado em >= 80% das replicas a partir de f entre 0,005 e 0,01 (theta_psiE, 10^8, M=2000); contra a cadeia de Markov de sinais ele teria detectado em no maximo 7,05% (nivel nominal 5%) para K1 ate rho = 0,30 e K2 ate rho = 0,60 (a linha K1 rho = 0,60 e `erro`); o criterio de morte nao dispara

## 0. Estado e rigor

- **Estado de execucao: `passou` para a pergunta da tarefa (familia C e criterio de morte; K1 ate rho = 0,30 e K2 ate rho = 0,60); a linha K1 rho = 0,60 e `erro`**, porque o pre-registro (`preregistro.txt`, secao CONTROLES) manda estado `erro` se um controle falhar e fixa G3 com |z| < 4, e `stats_t264.txt` registra `G3 K1_0.600000 ... z=4.151`. Rigor **R2**. `passou` = a execucao satisfez o criterio pre-registrado e os controles que condicionam a pergunta da tarefa (G2, G5, G6, G3 e G3H de todas as familias C, G4); nao prova que v2 esteja correto, nao diz nada sobre a estrutura real dos sinais de a_p e **nao afirma nada sobre GRH**.
- **Criterio de morte** (front matter de `T-264`): a leitura "o poder de T-258 (f_min 0,005 em psi_E a 10^8) vale para vies nao uniforme" seria abandonada se, em p > 10^7, o f minimo para 80% em theta_psiE a 10^8 fosse maior que 0,05, com M >= 1000 por f. Medido: **f_min = 0,01** (fracao 0,9425 em f=0,01; 0,7015 em f=0,005; `tabelas/stats_t264.txt`, linhas `CRITERIO DE MORTE` e `C 10^8 theta_psiE`). **Nao dispara.**
- Pre-registro: `tabelas/preregistro.txt`, sha256 (LF) `e24cab065687abd603c907b5b6d7ed93adce78a200bae4ecfda1b02c21a5374c` (`tr -d '\r' < preregistro.txt | sha256sum`), gravado em `tabelas/congelamento.txt` (2026-10-14T17:05:30Z) junto com `nulo-t264.cpp`, `gera-copias-t264.js`, `roda-t264.sh` e `stats-t264.js`, **antes** da geracao da copia, da compilacao e da corrida. A copia `psie_pod.cpp` (sha256 LF `c844b5560bcc4009c01e30d88976755660a989f89ab8a5210e22264c4370727d`, `tabelas/gera-copias.log`) foi anexada ao congelamento antes da primeira corrida.
- Autoria: a hipotese e do Guilherme (proposta de T-258, confirmada por critico-T258-s1); aqui estao o teste computacional e o relato.
- Linguagem: "teria detectado em X% das replicas" e poder dentro de dois modelos sinteticos; **nao e exclusao** de nenhuma estrutura real.

## 1. Montagem e ordem dos eventos (etapa 0, mesmo ator)

- Bundle `totalBytes` 688686 de 1000000 (`prova-contexto.md`, linha `totalBytes comparado ao teto`). Todas as fontes `.cpp` que entram na copia (`m2_ec_psiE.cpp`, `cornacchia-sucessor.cpp`, `compute-ap-sucessor.cpp`, `nulo-t256.cpp`) e o driver `nulo-t258.cpp` foram declaradas em `## Arquivos` de `manifesto-montagem.md` com `origem_estado` (`falhou` / `concluida` / vazio para fonte legada) **antes** do `build` (OP-921). O `nulo-t264.cpp` nasce nesta tarefa, esta na outbox e e identificado por sha256 em `congelamento.txt`; nao esta no bundle.
- As `## Exclusoes` foram postas no manifesto **antes** do build e estao no bundle (`bundle/prova-contexto.md`); o bundle nao foi renomeado nem alterado depois de congelado. Um `HASH_MISMATCH` em `T-258/outbox/tabelas/carga.txt` no primeiro `build` (hash do manifesto calculado sobre os bytes crus; o montador normaliza fim de linha) foi examinado e resolvido por `refresh`, que mudou so aquela linha.
- Ordem: `contexto_pronto` -> `reivindicada` -> `executando` em sequencia imediata, antes de escrever o pre-registro. A primeira tentativa de `executando` falhou com `CLAIM_LEASE_REQUIRED` porque faltou `--claim-token` (o token esta no `lease.md` da tarefa e na saida da reivindicacao); a segunda, com o token, entrou (`grep estado_operacional tarefa.md` = `executando`). Pre-registro, congelamento, build e corrida ocorreram com a tarefa em `executando`.

## 2. Metodo

- Driver `codigo/nulo-t264.cpp` = `nulo-t258.cpp` com outro modelo alternativo, **mesmo nulo FIX de T-256** como referencia: por primo p>=5 uma saida u do splitmix64; `(u>>11)` decide, `u&1` e o sinal fresco. Tres familias: **C f** (`bit = (p>10^7 e (u>>11)<floor(f*2^53)) ou u&1`: P(+)=(1+f)/2 so acima de 10^7), **K1 rho** (cadeia sobre primos consecutivos de a_p != 0: copia o anterior com prob. rho, senao sinal fresco; P(+)=1/2, correlacao de lag k = rho^k), **K2 rho** (idem, mas a cadeia anda por todos os primos >= 5, a_p=0 incluidos). Com f=0 ou rho=0 os sinais sao bit a bit os de T-256 (**U_0**). Sementes 1..2000 comuns a todas as familias. `run_ap`, snapshots, `regress`, filtros e ordem de soma inalterados. Motor: g++ 15.2.0 (MinGW-W64 ucrt-posix-seh), `-O3 -march=native -ffp-contract=off -std=c++17`.
- Grade (20 familias, M = 2000): C f in {0,0002; 0,0005; 0,001; 0,002; 0,005; 0,01; 0,02; 0,05; 0,10}; K1 e K2 rho in {0,01; 0,05; 0,10} (da tarefa) + {0,30; 0,60} (extensao informativa declarada no pre-registro). Deteccao = theta fora de [p2,5; p97,5] da amostra U_0 (tipo 7), qualquer lado; `v_min` = menor valor da grade cuja fracao e a de todos os maiores >= 0,80; IC de Wilson 95%.
- Comando de estatistica: `node codigo/stats-t264.js <T-256/outbox/tabelas/stats_t256.txt> tabelas/out_poder_1.txt ... out_poder_5.txt > tabelas/stats_t264.txt`.
- Regeneracao: `node codigo/gera-copias-t264.js <bundle/arquivos> <outbox/codigo> <tmpdir>`, g++ como acima, `sh codigo/roda-t264.sh <tmpdir> 6 2000 "U:0,C:0.0002,C:0.0005,C:0.001" "C:0.002,C:0.005,C:0.01,C:0.02" "C:0.05,C:0.10,K1:0.01,K1:0.05" "K1:0.10,K1:0.30,K1:0.60,K2:0.01" "K2:0.05,K2:0.10,K2:0.30,K2:0.60"`. Binarios, pedacos de a_p e a copia gerada ficam em tmpdir. Nada rodando ao entregar.
- Carga e tempo (OP-440; `tabelas/carga.txt`, `tabelas/tempos.txt`): `LoadPercentage` 88 antes, 96 depois da fase a_p, 14 depois da fase poder (esta ultima lida **depois** de os processos terminarem; nao descreve a carga durante a corrida); memoria livre 14682820 KB antes. Fase a_p: parede 112 s, CPU somada 406,05 s = 3,63 nucleos efetivos (`node -p 406.05/112`). Fase poder (5 processos): parede 989 s, CPU somada 3780,7 s (`node -p 638.7+659.0+730.7+816.8+935.5`) = 3,82 nucleos efetivos (`node -p 3780.7/989`); 94,5 ms de CPU por replica (`node -p 3780.7/40000*1000`), acima dos ~80 ms por replica do pre-registro [relato: T-258]. Total 1101 s de parede (`tempos.txt`). Leitura, nao medido: contencao com T-262/T-263; o numero e de uma sessao so e nao serve de base de custo.

## 3. Ground truth e controles (fonte: `tabelas/stats_t264.txt`, `tabelas/out_poder_*.txt`)

- **G1** (5 processos, iguais): pi(10^7)=664579, pi(10^8)=5761455; a_p lidos = primos>=5 = 5761453; a_p != 0: 2880514; p=2 mod 3 com a_p != 0: 0; Hasse: 0; 4p-a_p^2=3b^2: 0; zeros em p=1 mod 3: 3 (7, 13, 181). Confere a forma CM; nao e oraculo do sinal.
- **G2** (controle positivo; seed 0, uma copia por processo): `G2 RESULTADO (5 copias de seed 0, uma por processo)`: os seis theta e os dois R2_psiE de v2 de T-248 reproduzidos a 4 casas nas 5 copias.
- **G5** (U_0 contra T-256): p2,5, mediana e p97,5 coincidem com as linhas FIX de `stats_t256.txt` a 4 casas nas 6 celulas (`G5 RESULTADO`). A curva e comparavel ao nulo de T-256 e a T-258 (o `G3 U_0` e identico ao `G3 f=0` de T-258: frac_mais 0,49999488).
- **G6** (vies nao vaza para p <= 10^7): em cada uma das 9 familias C, 0 de 2000 replicas tem theta (a 6 casas) ou n de pontos diferente de U_0 na escala 10^7 (`G6 RESULTADO`). Consequencia: a coluna 10^7 de C e igual a de U_0 por construcao (0,0500).
- **G3** (frequencia de sinais +): 19 das 20 linhas com |z| <= 2,061 (pior entre elas: `K2_0.600000`, z=2,061; entre as C o pior e z=-0,746 em f=0,0002); **uma linha excede o limite pre-registrado |z| < 4: `K1_0.600000`, frac_mais=0,50002735, z=4,151**. G3H (C, p <= 10^7): frac_mais=0,49997270, z=-1,408, igual nas 9 familias C (mesmas sementes e mesmos sinais).
  - **Desvio declarado.** O pre-registro escreveu o SE do G3 como binomial com sinais independentes e ressalvou a aproximacao so no G4; para K isso esta errado, porque a soma de sinais de uma cadeia com correlacao rho tem variancia ~(1+rho)/(1-rho) vezes a independente (4 em rho=0,6, `node -p (1+0.6)/(1-0.6)`), logo o SE correto e ~2 vezes maior e o z corrigido seria ~2,08 (`node -p 4.151/Math.sqrt(4)` = 2,0755). [juizo, posterior ao resultado: a correcao por SE de cadeia e leitura, nao muda o criterio pre-registrado e nao reabilita a linha.] **A regra escrita falha em K1 rho = 0,60: essa linha e `erro`** e nenhum numero de K1 rho = 0,60 sustenta conclusao. As conclusoes sobre K valem so para K1 ate rho = 0,30 e K2 ate rho = 0,60 (K1 rho <= 0,3 e K2 passam em G3 e G4).
- **G4** (cadeia): fracao de pares consecutivos de a_p != 0 com sinais iguais contra o esperado `(1+rho^g)/2` com o g realizado: |z| <= 1,479 nas 10 linhas (por ex. `K1_0.600000`: 0,80000501 contra 0,80000009; `K2_0.600000`: 0,70805694 contra 0,70805687); gap medio entre primos de a_p != 0 consecutivos = 1,0000 em K1 e 2,0001 em K2 (coluna `gap_medio_em_primos`). O SE do G4 tambem e o binomial independente (aproximado, como declarado).
- Replicas invalidas (n<3 pontos): 0 de 2000 em toda familia e escala (coluna `invalidas`).

## 4. Resultado principal — vies concentrado em p > 10^7 (familia C; fonte: `tabelas/stats_t264.txt`, blocos `PODER C`)

Quantidade: fracao de replicas (de M=2000) com theta fora de [p2,5; p97,5] de U_0; em f=0 e 0,0500 por construcao (100 de 2000). Para comparacao, a coluna "T-258" e a fracao do **vies uniforme** da mesma celula (`research/tarefas/T-258/outbox/tabelas/stats_t258.txt`, bloco `PODER 10^8 theta_psiE`).

| f | psi_E 10^8 (C) | psi_E 10^8 (T-258, uniforme) | S1 10^8 (C) | S3 10^8 (C) | qualquer theta a 10^7 (C) |
|---|---|---|---|---|---|
| 0 | 0,0500 | 0,0500 | 0,0500 | 0,0500 | 0,0500 |
| 0,0002 | 0,0505 | 0,0480 | 0,0580 | 0,0515 | 0,0500 |
| 0,0005 | 0,0645 | 0,0690 | 0,0655 | 0,0545 | 0,0500 |
| 0,001 | 0,0815 | 0,1020 | 0,0870 | 0,0625 | 0,0500 |
| 0,002 | 0,2080 | 0,3080 | 0,1960 | 0,1230 | 0,0500 |
| 0,005 | 0,7015 | 0,9035 | 0,6715 | 0,4375 | 0,0500 |
| 0,01 | 0,9425 | 0,9990 | 0,9305 | 0,7275 | 0,0500 |
| 0,02 | 0,9975 | 1,0000 | 0,9970 | 0,9205 | 0,0500 |
| 0,05 | 1,0000 | 1,0000 | 1,0000 | 0,9940 | 0,0500 |
| 0,10 | 1,0000 | 1,0000 | 1,0000 | 1,0000 | 0,0500 |

(IC de Wilson em `stats_t264.txt`; ex. psi_E 10^8: f=0,005 [0,6811; 0,7212], f=0,01 [0,9314; 0,9519].)

**f minimo para 80%** (linhas `V MINIMO PARA 80% C`): psi_E 10^8 = **0,01**; S1 10^8 = 0,01; S3 10^8 = 0,02; a 10^7 nenhum (0,0500 em todas). Intervalo do limiar em psi_E 10^8: (0,005; 0,01], fracoes 0,7015 e 0,9425. O limite inferior de Wilson passa de 0,80 em f=0,01. Tentativa unica; sem nova grade.

**Leitura em termos de poder.** O criterio de T-256 *teria detectado* o vies concentrado em p > 10^7 em pelo menos 80% das replicas a partir de f entre 0,005 e 0,01 (psi_E e S1 a 10^8), e em 94,25% das replicas em f=0,01 (psi_E). Com f=0,0002 (ponto da grade mais proximo de S1_real/sum|a_p| = 2,25e-4, `node -p 5386841.0/2.393843e10` = 0,000225029) ele teria detectado em 5,05% (psi_E) e 5,80% (S1), isto e, no nivel nominal. Em termos do excesso medio de S1 em f: f=0,01 equivale a 2,306932e8 (coluna `f*sum_abs_ap_p>1e7` de `G3H C_0.010000`), contra 2,393843e8 do vies uniforme com o mesmo f (`f*sum|a_p|`, T-258) — a razao `sum_abs_ap_p>1e7 / sum_abs_ap` = 0,9637 (`node -p 2.306932e10/2.393843e10`): quase todo o peso de |a_p| esta acima de 10^7, e por isso o f_min muda pouco; [juizo, nao medido: nao isolei o mecanismo] a diferenca de poder que aparece (ex. 0,7015 contra 0,9035 em f=0,005) talvez venha de o vies agir so nos ~9 snapshots acima de 10^7.

## 5. Resultado secundario — sinais correlacionados (K1 e K2; blocos `PODER K1`, `PODER K2`)

Fracao de deteccao, psi_E a 10^8 (nominal 0,0500; `stats_t264.txt`):

| rho | K1 (cadeia entre primos de a_p != 0) | K2 (cadeia entre todos os primos) |
|---|---|---|
| 0,01 | 0,0535 | 0,0595 |
| 0,05 | 0,0580 | 0,0550 |
| 0,10 | 0,0590 | 0,0590 |
| 0,30 | 0,0535 | 0,0615 |
| 0,60 | `erro` (G3 z=4,151; nao usar; valor medido 0,0590, sem peso) | 0,0520 |

- Maximo da fracao de deteccao sobre **todas** as 12 celulas (K1/K2 x S1/psi_E/S3 x 10^7/10^8) e todos os rho validos (K1 ate 0,30; K2 ate 0,60; K1 rho=0,60 excluida por `erro`): **0,0705** (K2, S1, 10^8, rho=0,30; limite inferior de Wilson 0,0601). O 0,067 de K1 rho=0,60 (S1, 10^8) vem da linha `erro` e nao conta. `v_min` de K1 e K2 = `null` nas 6 celulas.
- Leitura em termos de poder: o criterio de T-256 *teria detectado* a cadeia de Markov simetrica em no maximo 7,05% das replicas (K1 ate rho=0,30, K2 ate rho=0,60), contra 5% do nivel. Dentro da grade da tarefa (rho <= 0,10) o maximo sobre as 12 celulas e 0,0645 (K2, psi_E, 10^7, rho=0,05; awk sobre `stats_t264.txt`); na celula do criterio (psi_E 10^8) e 0,0595 (K2, rho=0,01). Esse criterio nao enxerga esse tipo de estrutura; **nao** e evidencia de que ela esteja ausente em a_p.
- [juizo, nao medido] Mecanismo: uma cadeia simetrica multiplica a variancia das somas por um fator ~(1+rho)/(1-rho) em todas as escalas, e a inclinacao da regressao log-log mede forma, nao nivel. Nao medi uma estatistica de nivel (ex. S1 final sobre sqrt(sum a_p^2)); a proposta 1 em `propostas.md` pede isso.
- Os excessos de 0,005 a 0,02 sobre 0,05 em K nao crescem com rho (K1 psi_E: 0,0535 em rho=0,01, 0,0535 em rho=0,30). [juizo] Compativel com ruido de amostragem de M=2000 e numeros aleatorios comuns; nao medi isso.

## 6. Predicoes pre-registradas contra o medido

- P1 (f_min de C em psi_E 10^8 <= 0,05, em {0,005; 0,01; 0,02}, mais provavel 0,01): **acertou** (0,01).
- P2 (C a 10^7 igual a U, 0,0500, em todo f): **acertou**, e e identidade por construcao (G6: 0 de 2000 diferentes).
- P3 (K1 psi_E 10^8, rho <= 0,10: fracao < 0,15): **acertou** (0,0535 a 0,0590).
- P4 (K2 <= K1 no mesmo rho): **nao confirmada**. Em psi_E 10^8, K2 > K1 em rho=0,01 e 0,30 e K2 < K1 em 0,05 (rho=0,60 de K1 e `erro`); os ICs de Wilson se sobrepoem em todos. Sem diferenca resolvida a M=2000; a leitura "K2 e menos correlacionado nos termos que pesam" so vale como juizo (G4: gap medio 2,0001 contra 1,0000).

## 7. Anomalias (papel §7) e limites

1. G3 de `K1_0.600000` (z=4,151) acima do limite pre-registrado: ver §3 (desvio declarado; aplica-se a uma familia informativa).
2. Assimetria de lado em C: acima do limiar superior vem quase toda a deteccao (ex. psi_E 10^8, f=0,005: 1403 acima, 0 abaixo; `PODER C 10^8 theta_psiE`). Esperado para vies +; nao e bug (G3, G5 e G6 passam).
3. Em f=0,001 a fracao de C em psi_E (0,0815) esta abaixo da uniforme (0,1020) e no intervalo de Wilson proprio [0,0703; 0,0943]; a comparacao C x uniforme usa amostras de mesma semente mas ruido proprio de cada curva (nao medi a diferenca com erro).
4. **Limites do modelo.** C e um degrau (f constante acima de 10^7, zero abaixo), nao uma rampa; K e uma cadeia de memoria curta com correlacao geometrica rho^k entre vizinhos no indice de primo, sem dependencia em p mod algo; nenhum dos dois e a estrutura de Hecke. Teste bilateral de nivel 5% **por celula**, sem correcao para multiplicidade (T-256: 15% de falso alarme conjunto). Numeros aleatorios comuns: as curvas nao tem erro independente entre pontos. As duas escalas vem das mesmas replicas. v2 inteiro (OP-925); 10^9 nao medido (OP-927); a corretude de a_p vem de T-239. A grade de C e discreta: o limiar so e conhecido pelo intervalo (0,005; 0,01].
5. Poder medido dentro destes dois modelos **nao** e poder contra o sinal real; o que se pode dizer sobre o real e so que um excesso liquido de S1 de ordem 2,25e-4 de sum|a_p| nao seria percebido por este criterio sob C nem sob o vies uniforme de T-258.

## 8. A estrutura abstrata aplica-se a outra frente?

**Sim.** Estrutura: "poder de um teste de expoente de regressao log-log contra familias de alternativos que mudam nivel, forma ou dependencia da soma, com numeros aleatorios comuns e o nulo exato como controle". [juizo] O resultado K sugere que o expoente e cego a mudanca de nivel (variancia) neste gerador. [hipotese, nao medida] Extensao a outros `theta` do repositorio (theta_lin de logdetrend, T-255; os theta de `m2_ec_fast`, OP-926; o nulo de mu, T-250/T-252): nao testada aqui. Custo real: 1101 s de parede neste ambiente; o driver reaproveita a_p. Risco de falsa analogia: a cegueira de theta a variancia depende de a correlacao ser estacionaria e de curto alcance.
