---
id: RES-T-258
tipo_documento: avaliacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-14
atualizado_em: 2026-10-14
tarefa_id: T-258
gerado_por: agente-cientifico
---

# RES-T-258 — o criterio de T-256 detecta vies de sinal uniforme a partir de f entre 0,002 e 0,005 em theta_psiE e theta_S1 a 10^8 (M=2000); o criterio de morte nao dispara

## 0. Estado e rigor

- **Estado de execucao: `passou`**, rigor **R2**. `passou` = a execucao satisfez o criterio pre-registrado (G2 e G5 reproduzem T-248 e T-256; criterio avaliado como escrito). Nao prova que v2 esteja correto, nao diz nada sobre a estrutura real dos sinais de a_p e **nao afirma nada sobre GRH**.
- **Criterio de morte** (front matter de `T-258`): a leitura "o criterio de T-256 discrimina estrutura de sinal" seria abandonada se o f minimo para 80% de deteccao em theta_psiE a 10^8, na grade da tarefa {0, 0,01, 0,02, 0,05, 0,10, 0,20} com M>=1000, fosse maior que 0,10. Medido: **f_min = 0,01** na grade da tarefa (fracao 0,9990 em f=0,01; `tabelas/stats_t258.txt`, linha `CRITERIO DE MORTE`). **Nao dispara.**
- Pre-registro: `tabelas/preregistro.txt`, sha256 (LF) = `2eb57e3ad3dd11937a5ae2f7f7f52742e42460662b8e7d7686f485c7b2fd1d6b` (`tr -d '\r' < preregistro.txt | sha256sum`, conferido apos a corrida), gravado em `tabelas/congelamento.txt` (2026-10-14T12:53:19Z, UTC) **antes** da primeira geracao de copia, compilacao e corrida, junto com `nulo-t258.cpp`, `gera-copias-t258.js`, `roda-t258.sh` e `stats-t258.js`. A copia gerada `psie_pod.cpp` (sha256 LF `7ed46a0eb31997046094577739b04fe4457fd2dfabe8af119a527e0da1a7da4e`, `tabelas/gera-copias.log`) foi anexada ao congelamento antes da primeira corrida.
- Autoria: a hipotese e do Guilherme (proposta de T-256, OP-928); aqui estao o teste computacional e o relato.

## 1. Montagem e ordem dos eventos (etapa 0, mesmo ator)

- Bundle `totalBytes` 621595 de 1000000 (`prova-contexto.md`, linha `totalBytes comparado ao teto`). Os `.cpp` usados (`m2_ec_psiE.cpp`, `cornacchia-sucessor.cpp`, `compute-ap-sucessor.cpp`, `nulo-t256.cpp`) foram declarados em `## Arquivos` de `manifesto-montagem.md` com `origem_estado` (`falhou` / `concluida` / vazio para fonte legada) **antes** do `build` (OP-921).
- **Defeito de montagem a declarar:** as `## Exclusoes` que escrevi em `manifesto-montagem.md` **nao entraram** no bundle congelado: o primeiro `build` rodou com a tabela vazia e o segundo foi recusado (`OUTPUT_EXISTS`, saida de `build`); `bundle/prova-contexto.md` mostra `Exclusoes` vazia (leitura da secao). As exclusoes escritas ficam so em `manifesto-montagem.md`: T-259..T-262, T-255, T-257, os `out_nulo.txt`/logs de T-256, T-252, T-248 exceto `resumo.tsv`, e documentos publicados. Nao alterei o bundle depois de congelar.
- **Ordem dos eventos:** a transicao para `executando` falhou (`CLAIM_LEASE_REQUIRED`; a lease de 5 min da reivindicacao venceu durante o pre-registro) e eu nao percebi na hora. O pre-registro foi congelado e a corrida feita com a tarefa ainda em `reivindicada`; `executando` foi registrado depois, com lease readquirida por `lease.js acquire`. O motivo da transicao diz isso. Oportunidade de defeito em `propostas.md`.

## 2. Metodo

- Driver `codigo/nulo-t258.cpp` = `nulo-t256.cpp` com **uma** mudanca de modelo: por primo p>=5, uma saida u do splitmix64 de FIX (mesmo estado inicial por semente); sinal + se `(u>>11) < floor(f*2^53)`, senao + se `(u&1)`. Logo P(+) = (1+f)/2 e, com f=0, os sinais sao bit a bit os do FIX de T-256. Mesmas sementes 1..2000 para todo f (numeros aleatorios comuns). `run_ap`, snapshots, `regress`, filtros e ordem de soma inalterados. Motor: g++ 15.2.0 (MinGW-W64 ucrt-posix-seh), `-O3 -march=native -ffp-contract=off -std=c++17`.
- Grade de f (12 valores): da tarefa {0; 0,01; 0,02; 0,05; 0,10; 0,20} + refinamento declarado no pre-registro {0,0001; 0,0002; 0,0005; 0,001; 0,002; 0,005}. M = 2000 por f. Deteccao = theta fora de [p2,5; p97,5] da amostra f=0 (tipo 7), qualquer lado; `f_min` = menor f cuja fracao e a de todos os f maiores da grade >= 0,80. IC de Wilson 95%. Comando: `node codigo/stats-t258.js <stats_t256.txt> tabelas/out_poder_A.txt tabelas/out_poder_B.txt tabelas/out_poder_C.txt > tabelas/stats_t258.txt`.
- Regeneracao: `node codigo/gera-copias-t258.js <bundle/arquivos> <outbox/codigo> <tmpdir>`, g++ como acima, `sh codigo/roda-t258.sh <tmpdir> 6 2000 0,0.0001,0.0002,0.0005 0.001,0.002,0.005,0.01 0.02,0.05,0.10,0.20`. Binarios, pedacos de a_p e a copia gerada ficam em tmpdir, fora do repositorio. Nada rodando ao entregar.
- Carga e tempo (OP-440; `tabelas/carga.txt`, `tabelas/tempos.txt`): `LoadPercentage` 74 antes, 100 depois da fase a_p e 100 depois da fase poder; memoria livre 13455596 KB antes. Fase a_p: parede 105 s, CPU somada 359,56 s = 3,42 nucleos efetivos de 6 pedidos (`node -p 359.56/105`). Fase poder (3 processos): parede 928 s; CPU 635,7 + 633,4 + 656,5 = 1925,6 s = 2,07 nucleos efetivos de 3 (`node -p`). Total 1033 s de parede. O pre-registro estimou ~12 ms por replica a partir de T-256 (34,6 s / 3000 replicas); medido aqui 79,5 ms de CPU por replica (`node -p 635.7/8001*1000`), 6,9 vezes mais, com a maquina a 100%. Leitura, nao medido por mim: contencao com T-259..T-262; o numero e de uma sessao so e nao serve de base de custo.

## 3. Ground truth e controles (fonte: `tabelas/stats_t258.txt`, `tabelas/out_poder_*.txt`)

- **G1** (3 processos, iguais): pi(10^7)=664579, pi(10^8)=5761455; a_p lidos = primos>=5 = 5761453; a_p!=0: 2880514; p=2 mod 3 com a_p!=0: 0; Hasse: 0; 4p-a_p^2=3b^2: 0; zeros em p=1 mod 3: 3 (7, 13, 181). Confere a forma CM; nao e oraculo do sinal.
- **G2** (controle positivo; seed 0, uma copia por processo): os seis theta e os dois R2_psiE de v2 de T-248 reproduzidos a 4 casas nas 3 copias (`G2 RESULTADO`).
- **G3** (gerador de vies): fracao de sinais + sobre todas as replicas e primos com a_p!=0 em (1+f)/2; |z| <= 1,556 nas 12 linhas `G3` (pior: f=0,2, z=-1,556); SE binomial 6,59e-06, tratando sinais como independentes. S1 final medio = f*sum|a_p| dentro de 0,4% para f>=0,001 e 5% para f=0,0001 (por ex. f=0,1: 2,393696e9 contra 2,393843e9; f=0,0001: 2,274425e6 contra 2,393843e6), com sum|a_p| = 2,393843e10 (`sum_abs_ap`).
- **G5** (f=0 contra T-256): p2,5, mediana e p97,5 do f=0 (seeds 1..2000) coincidem com as linhas FIX de `stats_t256.txt` a 4 casas nas 6 celulas (`G5 RESULTADO`). A curva e comparavel ao nulo de T-256.
- Replicas invalidas (n<3 pontos): 0 de 2000 em toda f e escala (coluna `invalidas`).

## 4. Resultado principal — curva de poder (fonte: `tabelas/stats_t258.txt`)

Quantidade: fracao de replicas (de M=2000) com theta fora de [p2,5;p97,5] do f=0; em f=0 e **0,0500** por construcao (100 de 2000, 50 de cada lado), o nivel nominal.

| f | S1 10^8 | psi_E 10^8 | S3 10^8 | S1 10^7 | psi_E 10^7 | S3 10^7 |
|---|---|---|---|---|---|---|
| 0 | 0,0500 | 0,0500 | 0,0500 | 0,0500 | 0,0500 | 0,0500 |
| 0,0001 | 0,0515 | 0,0465 | 0,0550 | 0,0500 | 0,0510 | 0,0500 |
| 0,0002 | 0,0510 | 0,0480 | 0,0610 | 0,0510 | 0,0530 | 0,0510 |
| 0,0005 | 0,0630 | 0,0690 | 0,0640 | 0,0490 | 0,0575 | 0,0525 |
| 0,001 | 0,1030 | 0,1020 | 0,0900 | 0,0580 | 0,0590 | 0,0570 |
| 0,002 | 0,2960 | 0,3080 | 0,2335 | 0,0780 | 0,0830 | 0,0725 |
| 0,005 | 0,8895 | 0,9035 | 0,7435 | 0,2175 | 0,2400 | 0,2025 |
| 0,01 | 0,9980 | 0,9990 | 0,9640 | 0,6230 | 0,6575 | 0,5140 |
| 0,02 | 1,0000 | 1,0000 | 1,0000 | 0,8880 | 0,9235 | 0,7600 |
| 0,05 | 1,0000 | 1,0000 | 1,0000 | 0,9980 | 0,9995 | 0,9455 |
| 0,10 | 1,0000 | 1,0000 | 1,0000 | 1,0000 | 1,0000 | 0,9995 |
| 0,20 | 1,0000 | 1,0000 | 1,0000 | 1,0000 | 1,0000 | 1,0000 |

Intervalos de Wilson em `stats_t258.txt` (ex.: psi_E 10^8, f=0,005: [0,8898; 0,9157]; f=0,002: [0,2882; 0,3286]).

**f minimo para 80%** (linhas `F MINIMO PARA 80%`):

| celula | grade completa | so grade da tarefa | intervalo do limiar (adjacentes da grade) |
|---|---|---|---|
| psi_E 10^8 (criterio) | 0,005 | **0,01** | (0,002 ; 0,005], fracoes 0,3080 e 0,9035 |
| S1 10^8 | 0,005 | 0,01 | (0,002 ; 0,005], fracoes 0,2960 e 0,8895 |
| S3 10^8 | 0,01 | 0,01 | (0,005 ; 0,01], fracoes 0,7435 e 0,9640 |
| psi_E 10^7 | 0,02 | 0,02 | (0,01 ; 0,02] |
| S1 10^7 | 0,02 | 0,02 | (0,01 ; 0,02] |
| S3 10^7 | 0,05 | 0,05 | (0,02 ; 0,05] |

Tentativa unica, sem nova grade: o limiar so e conhecido pelo intervalo entre pontos da grade. O limite inferior de Wilson passa de 0,80 a partir de f=0,005 em psi_E e S1 a 10^8.

## 5. Predicoes pre-registradas contra o medido

- P1 (deteccao satura bem antes de f=0,01 a 10^8; f_min < 0,01): **acertou** em psi_E e S1 (f_min 0,005 na grade completa), com ressalva: a saturacao em 0,9990/0,9980 so aparece em f=0,01, e a 0,005 a fracao e 0,9035/0,8895, nao "muito antes".
- P2 (S3 com f_min maior que S1 e psi_E): **acertou** (0,01 contra 0,005 a 10^8).
- P3 (10^7 com f_min maior que 10^8): **acertou** (0,02 contra 0,005 em psi_E e S1).

## 6. Anomalias (papel §7) e limites

1. Assimetria de lado: acima do limiar superior, quase toda a deteccao (ex.: psi_E 10^8, f=0,002: 615 acima, 1 abaixo, de 616; `stats_t258.txt`). Esperado para vies +, pois a inclinacao sobe de ~1 para ~1,5; nao e bug (G3, G5 passam). Um teste unilateral superior teria mais poder a nivel menor; nao medido.
2. **Interpretacao do f.** [juizo, nao medido] f=0,005 equivale a 50,25% de sinais + (G3 em f=0,005: frac_mais 0,50249643). Para o sinal real de v2, `S1_FINAL_REAL`/`sum_abs_ap` = 2,25e-4 (`node -p 5386841.0/2.393843e10`), ou seja, cerca de 22 vezes abaixo do f_min de 0,005 (`node -p 0.005/(5386841.0/2.393843e10)` = 22,22). Isso e a razao entre a soma liquida de a_p e a soma de |a_p|, nao um f estimado do gerador; so mostra que um excesso liquido dessa ordem **nao** seria detectado por este criterio (fracao 0,0465 a 0,0690 em f de 0,0001 a 0,0005).
3. **Limites do modelo.** Um unico alternativo (vies uniforme, sinais independentes entre primos, mesma f para todo p). Nao e a estrutura de Hecke; nao tem correlacao entre primos nem vies dependente de p. Poder de teste bilateral de nivel nominal 5% **por celula**, sem correcao para multiplicidade (T-256: 15% de falso alarme conjunto nas 6 celulas, `resultado.md` de T-256 §4). Numeros aleatorios comuns entre f: a curva nao tem erro independente entre pontos. As duas escalas vem das mesmas replicas. v2 inteiro (OP-925); 10^9 nao medido (OP-927); a corretude de a_p vem de T-239.
4. A frase util: o criterio de T-256 **tem** poder >= 0,80 contra vies uniforme de sinal a partir de f entre 0,002 e 0,005 (psi_E e S1 a 10^8) e entre 0,005 e 0,01 (S3), e **nao** o tem abaixo de ~0,002 (fracao <= 0,31). "Compativel com o nulo" em T-256 exclui vies uniforme maior que 0,005 e nao exclui menor que 0,001.

## 7. A estrutura abstrata aplica-se a outra frente?

**Sim.** Estrutura: "poder de um teste de expoente de regressao log-log contra um deslocamento de media injetado em um nulo de sinais, com numeros aleatorios comuns e f=0 como controle exato". Frentes candidatas: theta_lin de logdetrend (T-255), os theta de `m2_ec_fast` (OP-926), e o nulo de mu (T-250/T-252) — todos tem a pergunta "o que o criterio enxerga". Custo real: 1033 s de parede neste ambiente sob contencao; o driver reaproveita a_p ja gerado. Risco de falsa analogia: o deslocamento injetado aqui e linear em |a_p|; outra estatistica pode ser cega a outro tipo de estrutura.
