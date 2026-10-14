---
id: RES-T-266
tipo_documento: avaliacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-14
atualizado_em: 2026-10-14
tarefa_id: T-266
gerado_por: agente-cientifico
---

# RES-T-266 — R = soma_{a>0}|a| / soma_{a<0}|a| do psiE ORIGINAL a 10^8 cai FORA do nulo por permutacao (R 1.660196 contra [1.508267; 1.513572], M=5000); o criterio de morte nao dispara

## 0. Estado e rigor

- **Estado de execucao: `passou`**, rigor **R2**. `passou` = a execucao satisfez o criterio pre-registrado (controles G1, C2, C3 ok; criterio avaliado como escrito). Nao prova hipotese, nao promove claim, nao afirma nada sobre GRH e **nao afirma mecanismo**.
- **Criterio de morte** (front matter de `T-266`): a leitura "o nivel da soma bruta de S1 (4760770089) exige modulo maior nos a_p positivos" seria abandonada se R do original caisse DENTRO de [p2,5;p97,5] da distribuicao por permutacao. Medido (esquema primario G, `tabelas/out_perm.txt`, linha `RES esquema=G_global_PRIMARIO`): R_real = 1.660196; [p2,5;p97,5] = [1.508267; 1.513572]; media do nulo 1.510919, sd 0.001370; das 5000 replicas, **0** tem R >= R_real (`n_R>=real=0`). **Fora; nao dispara.** p empirico bilateral = 0.00039992, que e o piso da resolucao (`2/(5000+1)`, `node -p 2/(5000+1)`), nao um p-valor exato.
- Linguagem: o R do original e **incompativel com o nulo de permutacao de rotulos** (contagem de positivos fixa). "Nao refutada" nao e "confirmada": o que se mediu e a associacao entre rotulo de sinal e modulo, nao a necessidade ("exige") nem a causa.
- Pre-registro: `tabelas/preregistro.txt`, sha256 (LF) = `27bb1d66775be57cf5509cb9fd868b3125482f270407aac516f03f1b7549b291` (`tr -d '\r' < preregistro.txt | sha256sum`), em `tabelas/congelamento.txt` (2026-10-14T17:30:45Z) **antes** da primeira compilacao e corrida, junto com `perm-t266.cpp` e `roda-t266.sh`. **Errata datada** (no mesmo arquivo): a primeira compilacao de `perm-t266.cpp` falhou por uma quebra de linha literal na linha 148 (introduzida por edicao via `node -e`, antes de qualquer corrida); a correcao e mecanica (linhas 148-149 viram uma; `diff` mostra so isso) e o novo sha256 esta registrado. Nenhum dado foi visto antes da correcao.
- Autoria: a leitura e do Guilherme (via T-263/proposta); aqui estao o teste computacional e o relato.

## 1. Montagem (etapa 0, mesmo ator)

Bundle `bundle:2f12bb7f-284b-43ee-ba2e-c10914848e07`, `totalBytes` 620434 de 1000000 (`bundle/prova-contexto.md`, linha `totalBytes comparado ao teto`). `build` ok na primeira tentativa. Os dois `.cpp` do bundle (`m2_ec_psiE.cpp`, `nulo-t263.cpp`) foram declarados no manifesto de montagem **antes** do `build` (OP-921); `perm-t266.cpp` nasceu na outbox depois. `out_nulo.txt` de T-263 (1433334 bytes) ficou em `Exclusoes` com motivo; `S1_FINAL_REAL`, `G1c` e `G3` estao em `stats_t263.txt`. v2 (`m2_ec_fast_v2.cpp`) e T-249/T-257 ficaram **fora** (Exclusoes): a tarefa mede o original e nao pede comparacao; `## Referencias nao resolvidas` vazia.

## 2. Metodo

- `psie_nulo.cpp` = `m2_ec_psiE.cpp` verbatim + `nulo-t263.cpp`, gerado por `gera-copias-t263.js` do bundle; sha256 (LF) = `9b01288916c06609bb3c47f2e460abb3b2101131d3c001b807af2775c8373d54` (`tabelas/gera-copias.log`), **igual** ao de T-263. Motor: g++ 15.2.0 (MinGW-W64 ucrt-posix-seh), `-O3 -march=native -ffp-contract=off -std=c++17`.
- Fase a_p: 40 pedacos de [5, 10^8], 6 processos por vez (`roda-t266.sh`; modo `ap`). Fase de permutacao: `perm_t266.exe` (`perm-t266.cpp`), crivo proprio ate 10^8, le os 40 pedacos em ordem.
- Estatistica primaria: R com a contagem de positivos fixa (1440485); nulo = embaralhamento parcial de Fisher-Yates dos |a| sobre os 2393872 a_p diferentes de zero (os primeiros 953387 do vetor sao os "negativos"), RNG splitmix64, M=5000 (esquema G, semente 20261014*1000+0). Quantis tipo 7.
- **Um teste, nao quatro.** Com K e soma|a| fixos, R, soma_neg, S1 final, a razao das medias m+/m- e o r ponto-bisserial sao funcoes monotonas uma da outra (pre-registro). Conferencia numerica: R_real/R_nulo_media = 1.098799 (`node -p 1.660196/1.510919`) e a razao das medias vale 1.098803 (`out_perm.txt`, `razao_medias_abs_pos_neg`): coincidem a 5 algarismos, como a algebra manda.
- Sensibilidade (fora do criterio, M=2000): estratos = 40 pedacos (C), classe p mod 12 (K), pedaco x p mod 12 (CK).
- Maquina (OP-440; `tabelas/carga.txt`, `tabelas/tempos.txt`): `LoadPercentage` 3 antes, 82 depois da fase a_p, 54 depois da permutacao; memoria livre 14237596 KB antes. Fase a_p: parede 44 s, CPU somada 215.19 s = 4.89 nucleos efetivos de 6 pedidos (`node -p 215.19/44`); fase de permutacao: parede 34 s, `cpu_clock_s` 30.41 (CPU/parede = 0.89, `node -p 30.41/34`). T-264/T-265 podiam correr em paralelo; os tempos nao servem de base de custo para outra tarefa.

## 3. Ground truth e controles (fonte: `tabelas/out_perm.txt`)

- **G1/CTL**: pi(10^7)=664579 e pi(10^8)=5761455 (linha `GT`, crivo proprio); a_p lidos = 5761453 = pi(10^8)-2 (`CTL`), sem primos restantes; nenhum a_p != 0 com p=2 mod 3 (o programa abortaria); pos=1440485, neg=953387, zeros=3367581 e **soma a_p = 4760770089 exata** (linha `G1 RESULTADO ... OK`); soma|a| = 19183053973 (`1.918305e+10`, confere com T-263). Zeros com p=1 mod 3: 486645; soma de `fail` dos 40 pedacos = 486644 (`awk '/^AP/{split($5,a,"=");s+=a[2]} END{print s}' tabelas/ap_chunks.txt`), a diferenca de 1 e p=7 (como em T-263). Esses conferem a **forma** do a_p lido, nao o **sinal**: nao ha oraculo de sinal para o original a 10^8.
- **C2 (momentos das replicas de soma_neg contra o exato da amostragem sem reposicao)**, por esquema: z_media -0.258 (G), 0.018 (C), -0.710 (K), -0.328 (CK), todos |z|<3; razao de variancias 1.023672, 1.022891, 0.974268, 0.987216, todas em 1+-0.10 (linhas `C2`). Passa.
- **C3 (controle negativo, esquema G)**: 20 pseudo-originais (outras permutacoes) contra o mesmo vetor de R: **1 de 20** fora de [p2,5;p97,5] (`C3`; limite pre-registrado <=3; esperado ~1). Passa.
- Nao rodei controle com efeito injetado (pre-registrado como nao feito): o poder e lido do z exato.

## 4. Resultado principal (fonte: `tabelas/out_perm.txt`)

Quantidades: R = razao de duas somas de |a_p| (adimensional, razao); z = (soma_neg_real - E)/sqrt(V) com E e V exatos da amostragem sem reposicao (aproximacao normal; **nao** e p-valor); r = correlacao ponto-bisserial entre rotulo +-1 e |a_p|.

| esquema | estratos | M | R_real | media do nulo (sd) | p2,5 | p97,5 | n_R>=real | z exato | r |
|---|---|---|---|---|---|---|---|---|---|
| G (primario) | 1 | 5000 | 1.660196 | 1.510919 (0.001370) | 1.508267 | 1.513572 | 0 | -104.07 | 0.067260 |
| C (pedaco) | 40 | 2000 | 1.660196 | 1.511692 (0.001148) | 1.509415 | 1.513941 | 0 | -123.58 | 0.067260 |
| K (p mod 12) | 2 | 2000 | 1.660196 | 1.510934 (0.001337) | 1.508367 | 1.513530 | 0 | -104.07 | 0.067260 |
| CK | 80 | 2000 | 1.660196 | 1.511696 (0.001127) | 1.509446 | 1.513929 | 0 | -123.59 | 0.067260 |

- Em termos de massa: a soma de |a| nos negativos reais e 7211141942 contra E=7.639871e9 sob permutacao, um **deficit** de 428729058 (`node -p 7.639871e9-7211141942`), 5.61% de E (`node -p` do deficit sobre E). Mesmo dado, outra escrita: m+ = 8311.0286, m- = 7563.7091, m+/m- = 1.098803 (linha `DESC`). Os positivos tem |a_p| medio 9.8803% maior (razao 1.098803 menos 1, `node -p 1.098803-1`).
- **Correlacao sinal-modulo medida: r = 0.067260** (linha `RES`, campo `r_sinal_modulo`). E pequena em magnitude absoluta e enorme frente ao nulo (sd de r sob permutacao ~ 1/sqrt(2393872) = 0.00064632, `node -p 1/Math.sqrt(2393872)`; r/sd = 104.07, `node -p 0.067260*Math.sqrt(2393872)`, igual ao |z exato| de G, como a equivalencia manda).
- A estratificacao por pedaco e/ou por p mod 12 **nao reduz** o efeito (R fora em C, K, CK com z mais negativo em C/CK): a associacao nao e artefato de o sinal ou |a| variarem com p ou com a classe de resto. Isto era a predicao pre-registrada; ela se confirmou.
- Por pedaco (linhas `PED`), R varia de 1.62461 a 1.69171 e a razao das medias por pedaco tem minimo 1.08960 (`grep ^PED tabelas/out_perm.txt | awk` sobre os 40 pedacos; minimo de R 1.62461): em **todos** os 40 pedacos os positivos tem |a_p| medio maior, o efeito nao e de um pedaco so.
- Relacao com o z=59.9 de T-263: **nao e replicacao independente**. O 59.9 compara S1 final com o nulo Bernoulli FIXB (variancia maior, tambem sorteia a contagem de positivos); o -104.07 daqui condiciona na contagem. P_w>P_cnt de T-263 e a mesma assimetria vista de outro angulo (mesmos a_p, mesma soma). O que a permutacao acrescenta e a **localizacao** da assimetria no par (rotulo, modulo), e a descartada hipotese de que fosse efeito de contagem.

## 5. Predicoes pre-registradas contra o medido

- R_real = 1.6601966 (a mao, `node -p`) contra 1.660196 medido: **acertou**. E[R] ~ K/(n-K) = 1.5109132 contra 1.510919 medido: **acertou** (diferenca de 5.8e-6, `node -p 1.510919-1.5109132`). "Fora por dezenas de sd, |z|>~50": **acertou** (-104.07). "Efeito sobrevive em C, K e CK": **acertou**.
- A ordem de grandeza do sd de soma_neg (~4e6) estava **errada**: o exato e sqrt(1.697282e13) = 4119808 (`node -p Math.sqrt(1.697282e13)`), mesma ordem de grandeza (~4e6) que o pre-registro previa. Sem erro material.

## 6. Anomalias (papel §7)

1. **Mudanca de f+ entre as faixas 4 e 5 de x = |a_p|/(2 sqrt p)** (fronteira x=0.5, resolucao 0.1: so se sabe que ocorre entre a faixa 4 e a faixa 5, nao onde exatamente) (linha `DESC fracao de +`, 10 faixas iguais de x). Esperava-se, sem registro previo (o pre-registro nao contem essa expectativa; juizo posterior), uma associacao suave. Observado: nas faixas 0 a 4 (x<0.5) a fracao de positivos e 0.5004, 0.4998, 0.4998, 0.4995, 0.4996 (nenhum vies); nas faixas 5 a 9 e 0.8288, 0.8271, 0.8996, 0.7277, 0.5462. Totais das faixas 0-4: 480084 positivos e 480444 negativos (f+ = 0.49981); faixas 5-9: 960401 e 472943 (f+ = 0.67004; `node -p` sobre as somas das linhas). O excesso de positivos e **todo** de |a_p| acima de sqrt(p) (a_p^2 > p) e a fracao cai de volta a 0.5462 na ultima faixa. As faixas 7 (0.8996) e 9 (0.5462) mostram que **nao e um degrau unico**: f+ sobe, passa por maximo na faixa 7 e cai. Por que e estranho [juizo]: um vies de sinal "medio" nao teria essa estrutura em x. Teste que distingue bug de fenomeno: localizar a fronteira com faixas finas e comparar com o a_p correto (v2); proposta 1. [hipotese, nao medida: que isto seja a assinatura do defeito de `compute_ap_fast` (guarda que nunca testa -c[0], relato de T-249 citado na tarefa); esta tarefa nao toca o codigo do defeito e nao tem v2 no bundle.] Esta descricao foi lida do `DESC` da corrida primaria, nao foi pre-registrada: e exploratoria.
2. **P_w > P_cnt e a assimetria de modulo parecem a mesma coisa vista duas vezes, e a mudanca entre as faixas 4 e 5 sugere onde mora.** Em x<0.5 a fracao de positivos e 0.5 (nem vies de contagem nem de modulo); o excesso de positivos e o excesso de modulo moram em x>=0.5. [juizo: a decomposicao; os numeros que a sustentam estao na linha `DESC`; **a relacao modulo-sinal condicional em x NAO foi medida**: nao testei se o modulo medio dos positivos supera o dos negativos dentro de uma mesma faixa de x (nem dentro de x>=0.5); a assimetria global de modulo pode ser inteiramente efeito de a fracao de positivos variar com x.]

## 7. Limites

- Um unico objeto (o original a 10^8), uma realizacao deterministica; 10^9 e outros psi nao medidos. Sem oraculo de sinal para o original: o sinal e dado, nao verificado (v2 e a candidata a referencia, nao usada aqui por pedido da tarefa).
- A permutacao condiciona em K (contagem de positivos), portanto **nao testa** o vies de contagem; testa so a associacao rotulo-modulo dado K.
- p empirico limitado a 2/(M+1); o z exato assume aproximacao normal da soma sem reposicao (n=2393872, m=953387, razoavel mas nao verificado alem do C2 que bate a media e a variancia, nao a cauda).
- R, S1 final, razao das medias e r nao sao evidencias separadas (um teste).
- Maquina nao saturada nesta medicao (`LoadPercentage` 3, 82, 54), mas tempos de parede ainda nao sao denominador (OP-440).
- Binarios, pedacos de a_p e copia gerada em tmpdir (`C:\Users\guilh\AppData\Local\Temp\t266`), fora do repositorio; regeneraveis por `gera-copias-t263.js` + g++ + `roda-t266.sh <dir> 6 5000 2000 20`. Nada rodando ao entregar.

## 8. A estrutura abstrata aplica-se a outra frente?

**Sim.** Estrutura: "um nulo de rotulos permutados dentro da amostra (marginais fixas) separa associacao rotulo-magnitude de vies marginal de rotulo; e a fracao de rotulo positivo em funcao de uma magnitude normalizada (|a|/(2 sqrt p)) localiza onde o vies mora". Frentes candidatas: `m2_ec_fast` (theta 1.10/0.894, OP-926) e qualquer soma ponderada de a_p com defeito de sinal. Custo real de testar: 78 s de parede no total aqui (`tempos.txt`, `total parede_s=78`) para 10^8; mais barato se os a_p ja estiverem em disco. Risco de falsa analogia: a mudanca entre as faixas 4 e 5 (x=0.5, resolucao 0.1) foi vista num so objeto e nao foi pre-registrada; em outro `compute_ap` o defeito (se existir) pode ter outra assinatura.
