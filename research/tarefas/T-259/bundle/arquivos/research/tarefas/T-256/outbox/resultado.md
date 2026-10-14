---
id: RES-T-256
tipo_documento: avaliacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-14
atualizado_em: 2026-10-14
tarefa_id: T-256
gerado_por: agente-cientifico
---

# RES-T-256 — os seis theta de v2 (S1, psi_E, S3 a 10^7 e 10^8) são compatíveis com o nulo de sinais sorteados (FIX, M=2000); o critério de morte não dispara

## 0. Estado e rigor

- **Estado de execução: `passou`**, rigor **R2**. `passou` = a execução satisfez o critério pré-registrado (controle positivo reproduz T-248; critério avaliado como escrito). Não prova hipótese, não prova que v2 esteja correto e **não afirma nada sobre GRH**.
- **Critério de morte** (front matter de `T-256`): a leitura "θ de v2 é efeito de soma de média zero" seria abandonada se, a 10^7 ou a 10^8, algum θ de v2 ficasse fora de [p2,5 ; p97,5] do nulo FIX com M≥1000. Medido: **nenhuma das 6 células fora** (`outbox/tabelas/stats_t256.txt`, linha `CRITERIO DE MORTE`). **Não dispara.**
- Linguagem: os θ de v2 são **compatíveis com o nulo** de sinais independentes com |a_p| de v2 preservado. Isso é afirmação sobre esse nulo e esse critério; ver limites (§6), em especial o poder.
- Pré-registro: `outbox/tabelas/preregistro.txt`, sha256 (LF) = `9b01d81492805137ca45e89b93b26d3290ec87cec9342432fec9bd4494b5295a` (`tr -d '\r' < preregistro.txt | sha256sum`), calculado e gravado em `outbox/tabelas/congelamento.txt` (2026-10-14T11:51:42Z) **antes** da primeira corrida longa; o `.cpp` do driver, o gerador e o lançador estão no mesmo congelamento (sha256 LF por arquivo). `codigo/stats-t256.js` foi escrito durante a corrida e não está no congelamento; o que ele calcula está descrito no pré-registro (quantis tipo 7, bootstrap B=10000, xorshift64 com semente 20261014 = data sem hífens, definição arbitrária).
- Autoria: a hipótese é do Guilherme (OP-928, RC-T-248); aqui estão o teste computacional e o relato.

## 1. Montagem (etapa 0, mesmo ator)

Bundle: `totalBytes` 637703 de 1000000 (saída de `montar-contexto.js build`). Todos os `.cpp` necessários (`m2_ec_psiE.cpp`, `cornacchia-sucessor.cpp`, `compute-ap-sucessor.cpp`) foram declarados em `## Arquivos` do manifesto com `origem_estado` (`concluida` / `falhou` / vazio para fonte legada) **antes** do `build` (OP-921). O primeiro `build` recusou por `HASH_MISMATCH` em três saídas de T-248 (`out_v2_7.txt`, `out_v2_8.txt`, `out_orig_8.txt`): o manifesto tinha o sha256 dos bytes CRLF e a ferramenta normaliza para LF; examinei (arquivos de tarefa `concluida`, `file` os dá como UTF-8 com CRLF) e rodei `refresh`, que só trocou a coluna `sha256`. Exclusões e `## Referências não resolvidas` (vazia) estão no manifesto.

## 2. Método

- `outbox/codigo/gera-copias-t256.js` gera `psie_nulo.cpp` = `m2_ec_psiE.cpp` verbatim até antes de `main` + `cornacchia_v2` (T-235) + `compute_ap_fast_v2` (T-239) verbatim + o driver `outbox/codigo/nulo-t256.cpp`. sha256 (LF) de `psie_nulo.cpp` = `60ea89a31cfc7fff22d30d1b81705a76022eb05a843da5eadfdb11323d4aac4e` (`tabelas/gera-copias.log`). Motor: g++ 15.2.0 (MinGW-W64 ucrt-posix-seh), `-O3 -march=native -ffp-contract=off -std=c++17`.
- **Errata de nome (sem tocar o pré-registro):** o pré-registro cita `codigo/nulo-t256.inc` e um lançador sem extensão; os arquivos entregues são `nulo-t256.cpp` e `roda-t256.sh`, porque a allowlist da outbox só autoriza `.cpp/.js/.py/.sh`. O conteúdo é o descrito.
- Fase a_p: 40 pedaços de [5, 10^8], 8 processos por vez (`roda-t256.sh`, `xargs -P 8`), a_p de `compute_ap_fast_v2` em int16, em ordem. Fase nulo (um processo): lê os pedaços, confere, reconstrói os snapshots exatamente como `report_snap`, e para cada replica soma na mesma ordem e com as mesmas expressões do programa (`psiE += ap*log p`, `S1 += ap`, `S3 += ap/sqrt p`), aplica a `regress` e os filtros copiados do original (X≥5000; |ψ_E|>1; |S1|>1; |S3|>0,01). A escala 10^7 usa os snapshots com p≤10^7 (31 de 40, `SNAPS` em `out_nulo.txt`); a escala 10^8 usa os 40.
- Famílias: seed 0 = sinais reais de v2 (controle positivo); **FIX seeds 1..2000** (primária: estado inicial = `sm_mix(seed*0xD1B54A32D192ED03+0x2545F4914F6CDD1D)`, splitmix64, uma saída por primo ≥5, bit baixo = sinal); MT seeds 1..1000 (`std::mt19937_64`, sensibilidade).
- Máquina (OP-440, `tabelas/carga.txt`): `LoadPercentage` 48 antes, 82 depois da fase a_p, 52 depois do nulo; memória livre 13536476 KB antes. Parede da fase a_p 60 s, CPU somada dos 40 processos 398,51 s (`tabelas/tempos.txt`) = 6,64 núcleos efetivos de 8 pedidos (T-255 e T-257 rodavam na mesma máquina, a carga de 48% antes já os inclui); fase nulo 39 s de parede no shell, 34,6 s de CPU e 36,0 s de parede dentro do processo (`Tempo total`). Total 99 s de parede.

## 3. Ground truth e controles (fonte: `tabelas/out_nulo.txt`, `tabelas/stats_t256.txt`)

- **G1**: π(10^7)=664579 e π(10^8)=5761455 (linha `GT`; contagem de primos ≥5 = 5761453, mais 2 e 3); a_p lidos = 5761453. a_p≠0: 2880514; p≡2 mod 3 com a_p≠0: 0; violações de Hasse: 0; violações de 4p−a_p²=3b²: 0; zeros em p≡1 mod 3: 3 (7, 13, 181). (Isto confere a_p contra a forma CM; **não** é oráculo do sinal nem da variante de a_p.)
- **G2 (controle positivo)**: seed 0 reproduz os seis θ de v2 de T-248 (`resumo.tsv`) em 4 decimais e os dois R² de ψ_E: 10^7: S1 1.0059, ψ_E 1.0519, S3 0.4540, R²(ψ_E) 0.7288; 10^8: 0.9384, 1.0032, 0.3623, 0.8301 (`G2 RESULTADO` em `stats_t256.txt`). O instrumento reproduz o programa.
- **G3 (gerador de sinais)**: FIX: razão var(S1 final)/Σa_p² = 0.986007, |média|/sqrt(Σa_p²/n) = 0.3083 (limites pré-registrados: 1±0,08 e <3). MT: 1.034737 e 1.7379. Passam. S1 final real = 5386841.0, 0.322 do desvio sqrt(Σa_p²)=1.6709e7 (`node -p`).
- **G4 (FIX×MT)**: diferença das medianas / sd(FIX) entre 0.044 e 0.066 nas seis células; sds e quantis concordam em duas casas (`stats_t256.txt`, linhas `G4`).
- Replicas inválidas (n<3 pontos na regressão): 0 de 2000 em cada escala, FIX e MT.

## 4. Resultado principal — θ de v2 contra o nulo FIX (M=2000)

Quantidade: θ = expoente da regressão log-log do programa, adimensional. Quantis tipo 7 sobre 2000 replicas válidas; entre colchetes o intervalo bootstrap percentil (B=10000) do quantil. Fonte: `tabelas/stats_t256.txt`.

| escala | S | θ v2 | mediana nulo | p2,5 [boot] | p97,5 [boot] | fração nulo ≤ v2 | p bilateral emp. | fora de [p2,5;p97,5] |
|---|---|---|---|---|---|---|---|---|
| 10^7 | S1 | 1.0059 | 0.9651 | 0.6701 [0.6589;0.6830] | 1.2696 [1.2450;1.2855] | 0.6030 | 0.7940 | não |
| 10^7 | ψ_E | 1.0519 | 1.0480 | 0.7608 [0.7408;0.7700] | 1.3374 [1.3184;1.3473] | 0.5065 | 0.9870 | não |
| 10^7 | S3 | 0.4540 | 0.4663 | 0.0889 [0.0692;0.1102] | 0.8129 [0.7962;0.8300] | 0.4780 | 0.9560 | não |
| 10^8 | S1 | 0.9384 | 0.9615 | 0.7747 [0.7571;0.7850] | 1.1681 [1.1584;1.1818] | 0.4170 | 0.8340 | não |
| 10^8 | ψ_E | 1.0032 | 1.0379 | 0.8486 [0.8396;0.8611] | 1.2390 [1.2296;1.2465] | 0.3550 | 0.7100 | não |
| 10^8 | S3 | 0.3623 | 0.4671 | 0.2099 [0.1977;0.2212] | 0.7094 [0.6959;0.7227] | 0.2250 | 0.4500 | não |

- Todos os seis θ de v2 também ficam dentro de [p0,5;p99,5] e dentro dos mesmos intervalos da família MT (`stats_t256.txt`, blocos `MT`).
- Desvio-padrão do nulo FIX: S1 0.1544 (10^7) e 0.1034 (10^8); ψ_E 0.1508 e 0.1006; S3 0.1883 e 0.1301. Média do nulo ψ_E 1.0479 (10^7) e 1.0413 (10^8); S3 0.4615 e 0.4639; S1 0.9649 e 0.9653.
- **Multiplicidade (declarada no pré-registro):** são 6 células. Dentro da própria amostra FIX, a fração de replicas com ≥1 das 6 células fora de [p2,5;p97,5] é 0.1510 de 2000 (MT 0.1460 de 1000); por escala, 0.0930 (10^7) e 0.0920 (10^8). Ou seja, um disparo isolado do critério teria 15% de chance sob o nulo; o critério, como escrito, não dispara.
- **R² (informativo, fora do critério):** o R² de v2 também cai dentro de [p2,5;p97,5] do R² do nulo nas seis células (ex.: ψ_E 10^7: v2 0.7288, nulo p2,5 0.6016, mediana 0.8318, p97,5 0.9391; 10^8: v2 0.8301, nulo 0.7612, 0.8895, 0.9512). O R² de v2 em ψ_E fica abaixo da mediana do nulo nas duas escalas.

## 5. Predições pré-registradas contra o medido

- P1 (mediana do nulo ≈0,95–1,0 em S1, ≈1,0 em ψ_E, 0,4–0,5 em S3; seis θ de v2 dentro): S1 0.9651/0.9615 e S3 0.4663/0.4671 **acertaram**; ψ_E 1.0480/1.0379 ficou ~0,04 acima de "≈1,0" (a regressão sobre passeio com fator log dá θ acima de 1; a predição não previa o excesso) ; os seis θ de v2 dentro, **acertou**.
- P2 ("R² do nulo é baixo como o de v2"): **errou em parte** — a mediana do R² do nulo em ψ_E é 0.8318 e 0.8895, não "baixa"; v2 (0.7288, 0.8301) fica abaixo da mediana e dentro do intervalo. O resultado útil é a posição de v2, não a palavra "baixo".

## 6. Anomalias (papel §7) e limites

1. **Média do nulo de ψ_E acima de 1** (1.0479 e 1.0413): esperado, não verificado a priori por derivação; não é bug (G2, G3 passam).
2. **Poder.** O desvio-padrão do nulo é 0.10 a 0.19 em θ, e o intervalo [p2,5;p97,5] tem largura de 0.40 a 0.62 (S1 10^7: 1.2696−0.6701; S3 10^8: 0.7094−0.2099). [juízo, não medido]: o critério só separa estrutura de sinal que desloque θ em ~0,2 ou mais; "compatível" não mostra que v2 não tenha estrutura de sinal. A curva de poder não foi medida (proposta 1 em `propostas.md`).
3. Um único modelo nulo: sinais independentes e simétricos, |a_p| de v2 preservados; ignora a correlação real entre os sinais de a_p (caráter de Hecke). Nada se infere sobre o original (`compute_ap_fast`) nem sobre a leitura do documento publicado: o θ=1.500 publicado não foi posto contra nulo algum aqui (proposta 2).
4. v2 inteiro, não ablação da guarda (OP-925); só psiE; 10^9 não medido (OP-927); sem oráculo de a_p a 10^8 (a corretude vem de T-239, e G1 só confere a forma CM).
5. Uma tentativa por escala; as duas escalas vêm das mesmas replicas (a escala 10^7 é prefixo dos snapshots de 10^8, conforme o pré-registro).
6. Binários, pedaços de a_p e cópia gerada ficam em tmpdir fora do repositório; regeneráveis por `gera-copias-t256.js` + g++ + `roda-t256.sh <dir> 8 2000 1000`. Nada rodando ao entregar.

## 7. A estrutura abstrata aplica-se a outra frente?

**Sim.** Estrutura: "expoente de regressão log-log de uma soma com sinal, medido contra um nulo de sinais sorteados com as normas preservadas, sobre os mesmos snapshots". Frentes candidatas: θ_lin de logdetrend (T-255, em curso), os θ de `m2_ec_fast` (1.10/0.894) em OP-926, o θ=1.500 publicado do psiE original (proposta 2). Custo real: a_p de v2 a 10^8 em 60 s de parede com 8 processos e o nulo de 3000 replicas em ~36 s (`tempos.txt`); para o original, a_p exige rodar `compute_ap_fast` (171 s de parede por T-248). Risco de falsa analogia: o nulo apaga também a estrutura real de sinal; "compatível com o nulo" vale só para a estatística θ e não separa estrutura que mude pouco o expoente.
