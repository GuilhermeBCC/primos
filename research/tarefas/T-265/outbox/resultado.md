---
id: RES-T-265
tipo_documento: avaliacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-14
atualizado_em: 2026-10-14
tarefa_id: T-265
gerado_por: agente-cientifico
---

# RES-T-265 — o theta_psiE do ORIGINAL (1.5001, 10^8) fica DENTRO de [p2,5;p97,5] do nulo em todos os P >= 0.505 testados; o criterio de morte DISPARA como escrito (4 de 4 dentro em P>=0.54) e a leitura da tarefa esta ABANDONADA como escrita

## 0. Estado e rigor

- **Estado de execucao: `passou`**, rigor **R2**. `passou` = a execucao satisfez o criterio pre-registrado (G2, G3, G5a, G5b ok; criterio avaliado como escrito). Nao e hipotese provada nem claim, e **nada diz sobre GRH**.
- **Criterio de morte (front matter de T-265): DISPARA.** Celula psiE 10^8, grade da tarefa com P >= 0.54 (0.54, 0.56, 0.58, 0.60): original 1.5001 **dentro** de [p2,5;p97,5] em todos os quatro (`tabelas/stats_t265.txt`, linha `CRITERIO DE MORTE`: `dentro em [0.54 0.56 0.58 0.6] ; fora em []`). Como o pre-registro manda, entrego em `resultado_entregue` e **a transicao terminal e do revisor-critico** (`--por-criterio-de-morte`); eu nao a pratico.
- Pre-registro: `tabelas/preregistro.txt`, sha256 (LF) `0afb0963e32aa0b744efba606f94fd1977f053fa46aad4482328bba4cfaa92ee` (`tr -d '\r' < preregistro.txt | sha256sum`), gravado em `tabelas/congelamento.txt` (2026-10-14T17:30:49Z) **antes** da primeira compilacao e corrida, junto com os hashes dos 4 arquivos de codigo. Uma **errata** (no mesmo arquivo, datada, antes de qualquer corrida): o primeiro `g++` falhou por duas quebras de linha reais dentro de `printf` em `nulo-t265.cpp`; corrigi para `\n`, nada mais. sha256 (LF) do `.cpp` corrigido: `9a4e82b9d6772d42b45bb5a74d3a678b424f76ac7a48d9c50adf9af10b5fc06d` (recalculado ao entregar com `tr -d '\r' < codigo/nulo-t265.cpp | sha256sum`: igual). Os outros tres arquivos de codigo e o pre-registro recalculados ao entregar: iguais aos do congelamento.
- Autoria: a leitura e do Guilherme (T-259/T-263); aqui estao o teste computacional e o relato.

## 1. Montagem (etapa 0, mesmo ator)

Bundle: `totalBytes` 660649 de 1000000 (`bundle/prova-contexto.md`). Os `.cpp` do bundle (`m2_ec_psiE.cpp`, `nulo-t263.cpp`; `find bundle -name *.cpp`) foram declarados no manifesto de montagem antes do `build` (OP-921); o `.cpp` desta tarefa (`nulo-t265.cpp`) nasceu na outbox depois. `Referencias nao resolvidas` vazia. `out_nulo.txt` de T-263 (1433334 bytes, `wc -c`) ficou em `Exclusoes`: P_cnt e P_w sao recalculados pelo programa (linha `G1c`).

## 2. Metodo

- `codigo/gera-copias-t265.js` gera `psie_nulo.cpp` = `m2_ec_psiE.cpp` **verbatim** ate antes de `main` + o driver `codigo/nulo-t265.cpp` (sha256 LF de `psie_nulo.cpp`: `b63ba158709f21ca19747a4ac29c8e3c4bebe3508b61ff0f5fec2ae4c1db5c91`, `tabelas/gera-copias.log`). Motor: g++ 15.2.0 (MinGW-W64 ucrt-posix-seh, `g++ --version`), `-O3 -march=native -ffp-contract=off -std=c++17`.
- `nulo-t265.cpp` = `nulo-t263.cpp` com **uma** mudanca de modelo: em vez de 4 familias fixas, recebe M e uma grade de P; o sinal sai de uma palavra de 64 bits por primo (inclusive a_p=0), `+` se `r < P*2^64` (P=0.5: limiar 2^63 exato), splitmix64 mixado, sementes **1..2000 iguais em todos os P** (numeros aleatorios comuns). MT e FIXW de T-263 nao foram repetidos.
- Grade rodada (M=2000 cada, 12 P): P_cnt (= 0.601738522, medido pelo programa, `G1c`), grade da tarefa 0.5, 0.52, 0.54, 0.56, 0.58, 0.6 e grade fina (acrescentada no pre-registro, fora do criterio) 0.5005, 0.501, 0.502, 0.505, 0.51. Comando: `sh codigo/roda-t265.sh <tmpdir> 8 2000 cnt 0.5 0.5005 0.501 0.502 0.505 0.51 0.52 0.54 0.56 0.58 0.6`. Estatistica: `codigo/stats-t265.js tabelas/out_nulo.txt 2000` (quantis tipo 7, bootstrap percentil B=2000, xorshift64 semente 20261014).
- Maquina (OP-440, `tabelas/carga.txt`, `tabelas/tempos.txt`): `LoadPercentage` 81 antes, 63 depois da fase a_p, 29 depois do nulo; memoria livre 14049236 KB antes. Fase a_p: parede 34 s, CPU somada 219.51 s = 6.46 nucleos efetivos de 8 pedidos (`node -p 219.51/34`); fase nulo: parede 234 s no shell, CPU 216.9 s e parede 231.2 s dentro do processo (`Tempo total`; CPU/parede 0.94); total 268 s. T-264 e T-266 rodaram em paralelo: parede de uma sessao so, nao e base de custo para outra.

## 3. Ground truth e controles (fonte: `tabelas/out_nulo.txt`, `tabelas/stats_t265.txt`)

- **G1**: pi(10^7)=664579, pi(10^8)=5761455 (linha `GT`); 5761453 a_p lidos; p=2 mod 3 com a_p diferente de 0: 0; Hasse: 0 violacoes; 4p-a_p^2=3b^2: 0 violacoes; pos/neg/zero = 1440485/953387/3367581 (`G1b`); soma de `fail` dos 40 pedacos = 486644 (`awk` sobre `tabelas/ap_chunks.txt`), igual ao valor pre-registrado.
- **G2**: seed 0 reproduz os seis theta e os dois R2 de psi_E do original de T-248 em 4 decimais (`stats_t265.txt`, `G2 RESULTADO`).
- **G3 (momentos de S1 final, por P)**: nos 12 P, |z_media| <= 0.805 (maximo em P=0.52) e razao de variancia entre 0.9470 (P=0.54) e 0.9801 (P=0.58) (`grep ^G3 tabelas/stats_t265.txt`); limites |z|<3 e razao em 1±0.08: **todos passam**. Nenhum P foi excluido do criterio ou da fronteira.
- **G5a (reproducao de T-263)**: P_cnt a 10^8 psi_E: mediana 1.5047 (T-263 FIXB 1.5044), p2,5 1.4780 (1.4783), p97,5 1.5399 (1.5417), sd 0.0161; tolerancia 0.5·sd: **OK**.
- **G5b (reproducao de T-259)**: P=0.5: mediana 1.0344 (1.0428), p2,5 0.8336 (0.8403), p97,5 1.2360 (1.2395), sd 0.1046: **OK**.
- Replicas invalidas: 0 em cada familia e escala (`grep -c "replicas 2000, validas 2000" tabelas/stats_t265.txt` = 24 de 24 linhas).

## 4. Resultado principal — celula do criterio (theta_psiE a 10^8, original 1.5001)

Quantidade: theta = expoente da regressao log-log do programa, adimensional. Quantis tipo 7 sobre 2000 replicas, colchetes = bootstrap percentil (B=2000). `z` = (orig − media)/sd; `separacao` = |mediana(P) − mediana(P_cnt)| / sd(P_cnt). Fonte: `stats_t265.txt` (linhas `P* 10^8 theta_psiE` e `CURVA`).

| P | 2P−1 | mediana | sd | p2,5 [boot] | p97,5 [boot] | z do orig | orig fora de [p2,5;p97,5] | separacao vs P_cnt |
|---|---|---|---|---|---|---|---|---|
| 0.5 | 0 | 1.0344 | 0.1046 | 0.8336 [0.8220;0.8443] | 1.2360 [1.2264;1.2453] | +4.426 | **sim** | 29.268 |
| 0.5005 | 0.001 | 1.0920 | 0.1086 | 0.8697 [0.8591;0.8878] | 1.2962 [1.2837;1.3064] | +3.794 | **sim** | 25.683 |
| 0.501 | 0.002 | 1.1754 | 0.1021 | 0.9643 [0.9509;0.9766] | 1.3595 [1.3540;1.3669] | +3.210 | **sim** | 20.492 |
| 0.502 | 0.004 | 1.2887 | 0.0863 | 1.1105 [1.1005;1.1208] | 1.4548 [1.4427;1.4651] | +2.484 | **sim** | 13.444 |
| 0.505 | 0.01 | 1.4301 | 0.0766 | 1.2786 [1.2719;1.2854] | 1.5742 [1.5675;1.5830] | +0.918 | nao | 4.643 |
| 0.51 | 0.02 | 1.5007 | 0.0810 | 1.3550 [1.3496;1.3585] | 1.6616 [1.6509;1.6724] | −0.024 | nao | 0.248 |
| 0.52 | 0.04 | 1.5179 | 0.0766 | 1.4075 [1.4037;1.4130] | 1.6980 [1.6875;1.7125] | −0.358 | nao | 0.824 |
| 0.54 | 0.08 | 1.5102 | 0.0478 | 1.4470 [1.4446;1.4492] | 1.6331 [1.6255;1.6393] | −0.380 | nao | 0.343 |
| 0.56 | 0.12 | 1.5069 | 0.0312 | 1.4631 [1.4606;1.4644] | 1.5834 [1.5801;1.5918] | −0.348 | nao | 0.137 |
| 0.58 | 0.16 | 1.5052 | 0.0214 | 1.4718 [1.4705;1.4730] | 1.5570 [1.5512;1.5597] | −0.335 | nao | 0.036 |
| 0.6 | 0.2 | 1.5045 | 0.0163 | 1.4775 [1.4758;1.4787] | 1.5419 [1.5385;1.5439] | −0.351 | nao | 0.010 |
| P_cnt (0.601738522) | 0.203477 | 1.5047 | 0.0161 | 1.4780 | 1.5399 | — | nao | 0 |

(2P−1 e a diferenca de colunas, aritmetica direta; para P_cnt, 2P−1 = 0.203477 do pre-registro.)

- **Criterio de morte, celula pre-registrada**: P = 0.54, 0.56, 0.58, 0.6 todos **dentro**. **Dispara.**
- **Fronteira** (menor P da grade com original dentro): entre P = 0.502 (fora, z +2.484, frac(theta_nulo<=orig) 0.9950) e P = 0.505 (dentro, z +0.918). Isso vale para as seis celulas ate o grao da grade: `grep ^FRONTEIRA tabelas/stats_t265.txt` da `fora` em P <= 0.502 e `dentro` em P >= 0.505 nas celulas S1 e psiE (10^7 e 10^8) e S3 a 10^8; **S3 a 10^7 e a unica que muda**: dentro ja em P = 0.502. Nenhuma celula tem original fora em algum P >= 0.505 (linhas `INFORMATIVO`: listas vazias para P >= 0.54, as seis celulas).
- **A curva do nulo**: a mediana do theta_psiE sobe de 1.0344 (P=0.5) a 1.5007 (P=0.51) e fica entre 1.5045 e 1.5179 de P=0.51 a P=0.6; o sd cai de 0.0766-0.0810 (P=0.505-0.52) a 0.0163 (P=0.6). O que muda com P acima de 0.51 e a largura do nulo, nao o centro. A distancia mediana−original em P=0.6 e 0.0044 (`node -p 1.5045-1.5001`).
- A separacao entre P=0.54 e P_cnt e 0.343 sd(P_cnt); entre P=0.58 e P_cnt, 0.036 sd. Pela localizacao (mediana) do nulo e por uma unica realizacao do original, o theta nao distingue esses niveis entre si; o sd do nulo, porem, ordena (0.0478, 0.0312, 0.0214, 0.0163 para P=0.54-0.60), e a coluna separacao divide por sd(P_cnt), o menor deles.

## 5. Predicoes pre-registradas contra o medido

- P1 (mediana satura em ~1.50-1.51 ja com 2P−1 da ordem de 0.01-0.02, quase constante em P; sd cai com P): **acertou parcialmente** — mediana 1.5007 em 2P−1 = 0.02 e 1.5045 em 0.2, mas 1.4301 em 2P−1 = 0.01 contra ~1.50-1.51 previsto (nao acertou nesse ponto) e 1.2887 em 0.004. O sd NAO e monotonico no comeco (0.0766 em P=0.505, 0.0810 em 0.51, 0.0766 em 0.52); cai a partir de P=0.52 (0.0478, 0.0312, 0.0214, 0.0163 em 0.54-0.60).
- P2 (original dentro em todos os P >= 0.52; criterio provavelmente dispara; incerteza perto de 0.5): **acertou** — dentro em todos os P >= 0.505 testados, e fora em P <= 0.502 (a incerteza perto de 0.5 era real).
- P3 (fronteira entre 0.501 e 0.51): **acertou** — entre 0.502 e 0.505.

## 6. Anomalias (papel §7) e limites

1. **O limiar de saturacao do theta (2P−1 ~ 0.01) e uma a duas ordens de grandeza acima do limiar de dominancia da media sobre o ruido em S1 final** (RC-T-263 achado 1: 2P−1 ≳ 7.8e-4 e a igualdade media=ruido em S1 FINAL a X=10^8 [relato: `RC-T-263`]; **nao e limiar do theta**, cuja regressao usa snapshots com X>=5000). Esperado: se o termo de media dominasse S1 em todos os snapshots, o theta estaria saturado ja em 2P−1 ~ 1e-3; observado: P=0.5005 (2P−1 = 0.001) tem mediana 1.0920 e P=0.502 (0.004) tem 1.2887. Hipotese [juizo, nao medida]: a regressao usa snapshots desde X = 5000, e nos X pequenos o ruido ainda domina a media; o expoente satura quando a media domina em grande parte dos snapshots, nao so no final. O teste que distingue (nao feito): theta calculado com snapshots a partir de X maior, ou o X em que a media cruza o ruido, por P.
2. **A leitura da tarefa esta ABANDONADA como escrita.** O criterio pre-registrado dispara: o original fica dentro de [p2,5;p97,5] em P = 0.54, 0.56, 0.58, 0.60 (4 de 4). A leitura 'o theta distingue vies de sinal de ausencia de vies' e abandonada; este resultado nao a resgata. Observacao POS-HOC, nao pre-registrada, R2, **nao claim**: nos nulos medidos, o original fica fora para P <= 0.502 (z de +2.484 a +4.426) e dentro para P >= 0.505. Na faixa 0.505-0.6017, pela localizacao dos nulos e por uma unica realizacao do original, 'dentro' vale para qualquer P e nao suporta atribuir o theta publicado ao nivel 0.6017; o sd do nulo ordena os P. A conclusao de T-263 fica compativel com vies de sinal positivo e nao desprezivel, nada alem. O que a morte do criterio abandona alem disso e decisao do revisor-critico.
3. **Extrapolacao nao medida.** A mediana do nulo parece convergir para ~1.504 e o sd cai com P; a distancia 0.0044 vs sd 0.0163 em P=0.6 implica que o original poderia sair do nulo para P bem acima de 0.6017 so porque o sd encolhe, sem estrutura de sinal [juizo; nao testado, P > 0.6 nao foi rodado]. Proposta 2.
4. Numeros aleatorios comuns: as replicas de P diferentes usam as mesmas sementes 1..2000, entao a curva em P e correlacionada entre pontos; os quantis por P sao validos individualmente. Comparacoes multiplas nao corrigidas (4 P no criterio, 1 celula): a regra "algum fora" e mais permissiva a disparar "fora" do que 5%, o que torna o disparo da morte (nenhum fora) ainda mais robusto do que um unico teste; nao quantifiquei.
5. P e estimado do proprio original (P_cnt) e a grade e arbitraria (definicao do pre-registro); as celulas de 10^7 e 10^8 vem das mesmas replicas (10^7 e prefixo). Um unico modelo de vies (Bernoulli independente por primo), so psiE no criterio, 10^9 nao medido, sem oraculo de a_p a 10^8 (o sinal do original e dado, nao verificado).
6. Binarios, pedacos de a_p e copia gerada em tmpdir fora do repositorio; regeneraveis por `gera-copias-t265.js` + g++ + `roda-t265.sh`. `tabelas/out_nulo.txt` tem 3824967 bytes (`wc -c`). Nada rodando ao entregar.

## 7. A estrutura abstrata aplica-se a outra frente?

**Sim.** Estrutura: "uma estatistica de expoente log-log sobre uma soma com sinal tem poder de deteccao so em faixa estreita de vies, saturando quando o termo de media domina; antes de ler 'dentro do nulo' como suporte, varrer o parametro do nulo e achar onde o nulo comeca a conter o observado". Frentes candidatas: `m2_ec_fast` (theta 1.10/0.894, OP-926), logdetrend (T-255) [relato: RES-T-263 §7]. Custo real de testar: 268 s de parede para 12 P × 2000 replicas, mais montagem (`tabelas/tempos.txt`). Risco de falsa analogia: o limiar (2P−1 ~ 0.01) e do par (X >= 5000 snapshots, |a_p| ~ sqrt p, psiE); noutra frente muda com os snapshots e a escala de |a_p|. Transferencia gera hipotese, nao prova.
