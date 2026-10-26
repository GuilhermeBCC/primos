---
id: RES-T-269
tipo_documento: avaliacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-26
atualizado_em: 2026-10-26
tarefa_id: T-269
gerado_por: agente-cientifico
---

# RES-T-269 — medido: nos 486644 zeros-no-lugar, v2 = -(2s'+t') com o (s',t') da cornacchia original (E1 = 0, E2 = 2), e o par tem ordem fixa por ramo; que ao=0 equivale a a_p=-c0' e por construcao do laco, nao medida; o criterio de morte nao dispara

## 0. Estado e rigor

- **Estado de execucao: `passou`** (CTL1-CTL8 ok; criterio de morte nao dispara). Rigor R2. `passou` nao prova hipotese, nao promove claim.
- Pre-registro: `tabelas/preregistro.txt`, sha256 (LF) `c895e232...` em `tabelas/congelamento.txt` junto com `orig-t269.cpp`, `cmp-t269.cpp`, `gera-copias-t269.js`, `roda-t269.sh`, `stats-t269.js`. Conferencia: `tr -d '\r' < arquivo | sha256sum` contra `congelamento.txt` (seis de seis iguais, rodado ao fim). Ordem por mtime + hash, nao por git: `stat -c %y` deu preregistro.txt 12:39:18.208, congelamento.txt 12:39:18.616, psie_rec.cpp (gerado) 12:39:29.756, psie_rec.exe 12:39:35.262, rec_000.bin 12:40:01.936, em 2026-10-26 (-0300).
- Corrida unica, sem repeticao: `roda-t269.sh <scratch> 6`; agregacao por `node codigo/stats-t269.js agrega <scratch>` (-> `tabelas/stats_t269.txt`). Entre a compilacao e a corrida houve uma execucao de fumaca em [5, 10^5] (psie_rec.exe e cmp_t269.exe, um intervalo pequeno, sem arquivo guardado) so para ver se o formato rodava; nenhum numero dela entra aqui.
- `codigo/qui2-t269.js` (secao 5) foi escrito DEPOIS de ver o resultado, nao esta no congelamento e e pos-hoc.
- Motor: g++ 15.2.0 (MinGW-W64 ucrt), `-O3 -march=native -ffp-contract=off -std=c++17`; node v26.7.0. Fontes verbatim: `tabelas/gera-copias.log` (sha256 de m2_ec_psiE.cpp `56570a3d...` e de m2_ec_fast_v2.cpp `17b272d5...`, iguais aos do manifesto do bundle).

## 1. O que foi medido

Para os 5761453 primos p em [5, 10^8] (CTL1): `ao` = `compute_ap_fast` do original; `(s',t')` = o par que `cornacchia` (via 1) ou, se falha, `eisenstein_bf` (via 2) devolve, na mesma sequencia de chamadas de `compute_ap_fast`; `av` = `compute_ap_fast_sucessor`. H = [av = -(2s'+t')]. Z = {ao = 0 e av != 0}. Fonte de todos os numeros abaixo: `tabelas/stats_t269.txt` (linhas CONTAGENS, K, MAT2, CRITERIO).

## 2. Controles (fonte: `tabelas/stats_t269.txt`, linhas CTL)

CTL1 primos>=5 = 5761453, +2 = 5761455 = pi(10^8): ok. CTL2 original pos=1440485 neg=953387 zeros=3367581 soma a_p=4760770089 zeros_p1=486645, igual a T-268 `stats_t268.txt`: ok. CTL3 mu original 0.12655748 e mu v2 0.00013127: ok. CTL4 Hasse/cm/p2nz zero nos dois lados, cornacchia_v2 sem falha, v3 usado 2 vezes: ok. CTL5 discordancias tipos 0/1/2/3 = 4/486644/1/0: ok. CTL6 MAT (quadro de v2) identica a de T-268 nas 64 celulas: ok. CTL7 {s',t'} = {s,t} em todo primo com par (npar = 2880516) e ao em {0, c'[0..5]} em todos: ok. CTL8 40 de 40 pedacos de rec, n igual ao de cmp, `g_ap_fail_count` somado = 486644, via0/1/2/3 = 2880937/407649/2472867/0: ok.

Ressalva de ancoramento (papel §3): CTL2-CTL6 cobrem contagens e o quadro de v2, nao o par (s',t'). O par e ancorado por construcao (chamada verbatim das mesmas funcoes na mesma sequencia) e por H = [av = -(2s'+t')]: a troca s' <-> t' em todo registro mudaria 2s'+t' para s'+2t' e H deixaria de dar A = 486644 (so a ordem correta fecha a contagem); CTL7 compara conjuntos e, sozinho, nao detecta a troca.

## 3. Resultado

### 3.1 Contagens da hipotese (fonte: `stats_t269.txt`, CONTAGENS DA HIPOTESE)
| categoria | n |
|---|---:|
| A: ao = 0, av != 0, H | 486644 |
| B = E1: ao = 0, av != 0, nao-H | 0 |
| C = E2: ao != 0, H | 2 |
| D: resto | 2393871 |

Z = A + B = 486644, o mesmo numero do sentinela de falhas ja registrado em `T-248/outbox/resultado.md` linha 48 (`sed -n 48p` sobre a copia do bundle: "orig 10^8 = 486644 falhas de a_p devolvidas como 0") e em T-268; a contagem nao e nova. O que T-269 acrescenta e o par (s',t') por primo. Identidades que fecham: 486644 = 416622 + 70022 (A por via: via 2/g=0 416622, via 1/g=1 70022, tabela K); primos com v2 = -(2s'+t') = A + C = 486646 = (1+1+416622) + 70022, soma das linhas v2=1 de MAT2 (g=0: 416624; g=1: 70022).

**Excecoes a hipotese: 2** (E1 = 0, E2 = 2), contra 486644 zeros-no-lugar. As duas (lista em `stats_t269.txt`): p=28807 (ao=+260, av=-260, s'=67, t'=126, via 2) e p=19399069 (ao=-4078, av=-4723, s'=215, t'=4293, via 2; 2*215+4293 = 4723). Ambas ja eram nao nulas em T-268.

### 3.2 Criterio de morte e predicoes
- **Criterio de morte (tarefa.md, como escrito): E1 + E2 = 0 + 2 = 2, longe de 1000. Nao dispara.**
- P1 (E1 = 0): confirmada. P2 (E2 <= 5): confirmada, 2. **O parentetico de P2 no pre-registro estava errado em parte**: dos quatro sinais trocados de T-268, so um e E2 (MAT2 g=0, linha v2=1, coluna ao idx 0: 1, p=28807); os outros tres tem ao = +c1' e av = -c1' (MAT2 g=0 linha v2=3 coluna idx 2: 2; g=1 linha v2=3 coluna idx 2: 1) e caem em D. Esses tres nao sao da classe nunca testada. Lendo o laco, +c1' e testado antes de -c1' [leitura]; RC-T-269 (ponto 3) reporta ordens do ponto 52, 61, 487 e 26 para p=181, 11833, 3381727 e 28807 [relato: RC-T-269, medido pelo critico; nao medido por esta execucao], compativeis com essa leitura. Isto e complementar, nao entra em criterio e nao e apresentado como mecanismo.
- P3a: zeros com H e g=0 = 416622 (esperado 416622). P3b: com g=1 = 70022 (esperado 70022). P5: acertos MAT2 g=1 [v2 idx 3][ao idx 3] = 63574 (esperado 63574). P3 e P5 eram a mesma contagem de T-268 reescrita no quadro do original, como o pre-registro avisou; o que confirmam e que {s',t'} = {s,t} e que g separa as duas classes.
- Zeros do original em linha de v2 fora de idx 1 e 6: 0.

### 3.3 Regra de atribuicao pre-registrada
R1 (E1+E2 <= 1000): sim. R2 (E1 <= 486): sim, 0. R3 (mism = 0, ao fora de c' = 0): sim. R4 (CTL1-CTL8): sim. **A regra passa**: a contagem primo a primo sustenta que o par (s',t') da cornacchia original determina a classe zerada: a classe zerada e -(2s'+t'), que e -c0 de v2 quando s'<=t' e -c1 quando s'>t'. Sustenta, nao demonstra. Separacao: **por construcao** (leitura do laco, linha 133 de `m2_ec_psiE.cpp`, `grep -n "c[i] == -c[0]"` sobre a copia do bundle): -c[0] nunca e devolvido, logo ao=0 equivale a a_p=-c0' salvo outro candidato anular N*P; **medido**: a ordem do par por ramo (via 1 so g=1, via 2 so g=0), a particao 416622/70022, v2 = -(2s'+t') em todos os zeros, nenhum zero de ramo de falha de ponto em que v2 difira (E1 = 0), e E2 = 2.

### 3.4 Achado sobre a cornacchia original (fonte: `stats_t269.txt`, K via|g)
`cornacchia` tem exito em 407649 dos 2880516 primos com par (14.15%) e, nesses, g=1 em todos; `eisenstein_bf` cobre os 2472867 restantes (85.85%) e g=0 em todos; nenhum primo cai em via 3. Por isso g=1 equivale a "a cornacchia original teve exito" nesta amostra, e as duas classes zeradas (416622 e 70022) correspondem a duas rotas de codigo. Nao foi medido por que o ramo ordenado (`min`, `max`) nao produz s'<=t' (nenhum primo teve via 1 com g=0). Proposta de registro em `propostas.md`.

## 4. Anomalia (papel §7), pos-hoc e descritiva
A classe de v2 nao e independente de g: `node codigo/qui2-t269.js tabelas/stats_t269.txt` (-> `tabelas/qui2_t269.txt`) deu qui-quadrado 921.9 com 5 graus de liberdade (valor critico 20,515 em p=0,001 e constante tabulada digitada no proprio script [relato: tabela de qui-quadrado, nao regenerada aqui]). Fracao da classe +-c0 de v2: 0.157 em g=1 contra 0.168 em g=0; +-c1: 0.172 contra 0.166. Esperado: a uniformidade global (T-268 P4, n/6) nao implica independencia condicional. Nao distingue artefato do criterio de exito da cornacchia de estrutura aritmetica de p; nao foi pre-registrado, nao entra em criterio. Proposta de tarefa em `propostas.md`.

## 5. Tempo e carga (OP-440, informativo)
Fase rec: parede 39 s, cpu somada 216.48 s (cpu/parede = 216.48/39 = 5.55); fase cmp: parede 59 s, cpu somada 321.74 s (321.74/59 = 5.45); total 98 s (`tabelas/tempos.txt`). Carga antes / depois de rec / depois de cmp: LoadPercentage 27 / 21 / 23; memoria livre 11522108 / 11056368 / 11185292 KB (`tabelas/carga.txt`). 6 processos pedidos, em maquina de 12 nucleos.

## 6. Limites
So 10^8, so D=7 (y^2 = x^3 + 7); v2 nao e verificado primo a primo alem do oraculo de 25 primos de T-268 (esta tarefa nao reabre isso); sem modelo nulo (contagem exata); "sustenta" vale para o original em [5,10^8], nao para outras versoes de m2_ec_*. Nao se promove claim; a OP-941 nao foi tocada (movimentacao e do integrador).

## 7. Transferencia
**Hipotese de transferencia, nao medida.** Estrutura abstrata: laco que pula a negacao do primeiro candidato zera a classe fixada pela parametrizacao desse candidato. Frente candidata: `m2_ec_fast.cpp` linha 122 [candidato por leitura de RC-T-269, nao verificado aqui]. Custo de testar: reutilizar os drivers desta tarefa, minutos a 10^8, se o laco for equivalente. Risco de falsa analogia: a classe depende da ordem de (s',t'), que muda com o ramo de codigo.
