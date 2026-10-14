---
id: RES-T-250
tipo_documento: avaliacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-13
atualizado_em: 2026-10-13
tarefa_id: T-250
gerado_por: agente-cientifico
---

# RES-T-250 — a 10^9 o original reproduz 0,12652340; mu(v2) = 0,00013099 fica 1,83 sigma acima do nulo e ACIMA do p95 (1 de 40 replicas a supera): o criterio de morte literal dispara, sem sustentar refutacao forte

## 0. Estado e rigor

- **Estado de execucao: `falhou`** (criterio de morte pre-registrado, perna (b), dispara literalmente). Rigor R2. Leitura abaixo: `falhou` e estado de execucao, nao diz que a hipotese esta refutada nem que o defeito nao existe.
- Pre-registro: `tabelas/preregistro.txt`, sha256 (LF) = `ccd64ffdb48f013e9b1e3e51ca1a65ab000cb3ffedfc2879bd93768728f23a4b` (comando: `tr -d '\r' < tabelas/preregistro.txt | sha256sum`; calculado antes da primeira compilacao e corrida; conferido de novo ao entregar, mesmo valor). Declara `mu(v2) > p95` unilateral como morte, e 3 sigma_previsto como criterio secundario de OP-927.
- Manifesto: os tres .cpp (m2_ec_logdetrend de T-211, compute-ap-sucessor de T-239 com `origem_estado=falhou`, cornacchia-sucessor de T-235) declarados antes do primeiro `build` (OP-921); `find bundle -name '*.cpp'` -> 3 arquivos.

## 1. Controle do instrumento (perna (a) do criterio)

- Original (bytes da fonte de T-211, sem edicao; `tabelas/gera-copias-saida.txt` mostra sha256 igual ao do manifesto) a 10^9: `mu_linear = 0.12652340` (`tabelas/out_logd_orig.txt` l.15), igual ao publicado em `resultados_m2_ec_logdetrend_2026-05-17.md` l.53, diferenca 0 nos 8 decimais (limite 1e-6). Controle **passa**. Tambem `Total: 50847534 primos` = pi(10^9) (l.10) e `S2=6433402.87`, igual ao publicado; LINEAR theta 0.8934 (publicado: 0.893).
- Controle positivo do driver do nulo: seed 0 = `mu 0.00013099, theta_lin 0.8839` = `logd_v2` (`out_nulo_9.txt` x `out_logd_v2.txt`), igual nos algarismos impressos. `GT pi(1000000000)=50847534`. Hasse violado 0; zeros de v2 em p=1 mod 3: 3 (7, 13, 181), como T-239/T-245.
- Piloto a 10^7 (`tabelas/piloto_7_*.txt`, copias com MAX_P editado por `sed`, so calibracao): mu orig 0.12569862, v2 -0.00074189, theta_lin 0.9667/1.0165, nulo <mu> 0.00112029, sd 0.0010032, p95 0.00227564 — identicos a T-245.

## 2. Resultados a 10^9 (fonte: tabelas/out_logd_*.txt, tabelas/out_nulo_9.txt, tabelas/stats_9.txt; comando: `node codigo/stats-t250.js <dir> 9`)

| quantidade | valor |
|---|---|
| mu_linear original | 0,12652340 |
| mu_linear v2 | 0,00013099 |
| theta_lin original / v2 | 0,8934 / 0,8839 |
| nulo (40 replicas, seeds 1..40): <mu> +- sigma | -0,0000670110 +- 0,00010821 |
| nulo: min / max / p95 (tipo 7) | -0,000307220 / 0,000143010 / 0,000105632 |
| nulo: p95 de abs(mu) | 0,000234602 |
| nulo: <theta_lin> +- sigma | 0,946890 +- 0,071216 |
| sigma_previsto sqrt(E[a_p^2/p]/pi) | 1,402333e-4 (E=0,999937; saida do nulo) |
| z de mu(v2) = (mu(v2)-<mu>)/sigma | 1,83 (calculo de stats-t250.js) |
| replicas com mu > mu(v2) | 1 de 40 (awk sobre as linhas SEED) |

mu e a diferenca absoluta por primo (S2/pi(X)); theta_lin e a linha `LINEAR (mu*pi)` de logdetrend.

## 3. Criterio de morte

- (a) original reproduz 0,12652340 a 1e-6: **sim** (instrumento valido).
- (b) mu(v2) > p95 do nulo: 0,00013099 > 0,000105632 -> **verdadeiro; o criterio literal dispara**, estado `falhou`.
- Leitura (juizo do executor, nao altera o estado): a ultrapassagem e pequena e compativel com o acaso — 1 replica de 40 supera mu(v2), z=1,83 (<2), e abs(mu(v2)) fica abaixo do p95 de abs(mu) do nulo (0,000234602); o criterio secundario de OP-927 (3 sigma_previsto = 4,2e-4) nao dispara (mu(v2) = 0,93 sigma_previsto). Com 40 replicas o p95 e estimado por interpolacao entre o 38o e o 39o valor e tem resolucao grosseira; o p95 unilateral foi escrito assim no pre-registro e e esse que vale para o estado. Em contraste, mu(orig) esta a 1169,81 z do nulo (stats-t250.js) — a queda de 0,1265 para 1,3e-4 e ~3 ordens de grandeza maior que qualquer flutuacao do nulo; o que o criterio unilateral mede aqui e o residuo de ~1 sigma, nao a existencia do efeito. Nao reescrevo o criterio depois do resultado: `falhou` fica, e a recomendacao ao revisor e decidir se (b) era bem posto (unilateral, 40 replicas) — ver propostas.
- Observacao de anomalia (§7 do papel): a 10^7 mu(v2) caiu em z=-1,86, a 10^8 em z=-0,32 (T-245), a 10^9 em z=+1,83; sinais trocam, sem tendencia monotona -> compativel com ruido. theta nao discrimina: sigma do theta no nulo (0,07) maior que |theta(v2)-theta(orig)| = 0,0095.

## 4. Metodo e custo (OP-440)

Motor: g++ 15.2.0 (MinGW-W64 ucrt), `-O3 -march=native -ffp-contract=off -std=c++17`; `-DMAXP_VAL=1000000000LL` so no nulo. Gerador `codigo/gera-copias-t250.js` (adaptacao de T-245); driver `codigo/nulo-main.inc` verbatim de T-245; lancador `codigo/roda-t250.ps1`. Tres processos monothread em paralelo. Carga antes: `LoadPercentage=85`, memoria livre 11221664 KB (`tabelas/carga_9_antes.txt`), com T-249 e outros em execucao competindo pela CPU de 12 nucleos. Parede (`Tempo total` impresso): original 2264,7 s, v2 3244,7 s, nulo 3282,9 s (3254,1 s dos quais calculando a_p de v2; 40 replicas + controle em ~29 s). Razao v2/orig = 1,43. **CPU somada NAO medida**: o lancador gravou `exit/parede/cpu` vazios (`tabelas/tempos_9.txt`: ExitTime/TotalProcessorTime indisponiveis apos o fim); os programas sao monothread, cpu~parede e inferencia. Estimativa de pre-registro (v2 ~4300 s) superestimou: medido 3244,7 s. Nulo rodou a 10^9 direto, 40 replicas (nao extrapolado).

## 5. Limites

Um unico modelo nulo (sinais independentes, |a_p| preservado); p95 de 40 replicas tem piso p97,5; comparacao e v2 inteiro, nao ablacao so da guarda (OP-925). Nao se promove claim nem se retrata C-012/C-013. Binarios e copias em tmpdir fora do repositorio (regeneraveis por gera-copias-t250.js + g++).

## 6. Transferencia

Nao: o resultado e comparar um estimador contra seu nulo de sinais aleatorios; a estrutura ja e a mesma de T-245 e nao muda de frente com este numero.
