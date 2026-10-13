---
id: RES-T-245
tipo_documento: avaliacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-13
atualizado_em: 2026-10-13
tarefa_id: T-245
gerado_por: agente-cientifico
---

# RES-T-245 — com v2, mu fica dentro do nulo a 10^7 e 10^8 (10^7 ja tinha precedente em T-213); o criterio de morte NAO dispara

## 0. Estado e rigor

- **Estado de execucao: `passou`** (controles ok, 40 replicas, ambas as escalas). Rigor R2. `passou` nao prova a hipotese: a hipotese ("o drift publicado e efeito da guarda -c[0]", OP-899) **sobrevive ao teste**; nao fica provada. A comparacao aqui e **v2 inteiro** (guarda corrigida + cornacchia_v2 + multiponto, `compute-ap-sucessor.cpp`) contra o original: o resultado e "efeito de v2", nao "efeito da guarda" isolado; a ablacao so-da-guarda em escala fica para OP-925.
- Criterio de morte (front matter da tarefa, OP-919): exige mu(v2) > p95 do nulo a 10^7 E a 10^8, E |theta_lin(v2) - theta_lin(orig)| < 0,05. A primeira perna e falsa nas duas escalas, logo **nao dispara**.
- Pre-registro: `tabelas/preregistro.txt`, sha256 (LF) = `e652d6680b1d92249ded1ebae18c78c567c3c93ca44e3ac54aa1d98ea7bf9304` (comando: `tr -d '\r' < preregistro.txt | sha256sum`, calculado ANTES de qualquer corrida; arquivo nao alterado depois).
- **Precedentes internos (RC-T-245 A1; integrador, evento 000019).** [relato: parecer RC-T-245 e evento 000019; os arquivos NAO estao no bundle de T-245 e nao foram lidos por este ator -- lacuna registrada] (a) `research/tarefas/T-213/outbox/tabelas/diff_10e7.txt` l.17-18: mu_oraculo=-0.00074188 e mu_fast-mu_oraculo=+0.12644050 a 10^7. Esta medicao a 10^7 de v2 (mu=-0,00074189) coincide com esse valor a 1e-8 e **nao e novidade**: e reproducao. (b) `research/tarefas/T-239/outbox/tabelas/medicao-ap-rodada1-so-guarda.txt`: ablacao so-da-guarda a 10^6, que separa a guarda do restante de v2 naquela escala; nada equivalente foi feito a 10^7/10^8. **Contribuicao nova de T-245:** a escala 10^8, o nulo de 40 replicas com sigma/min/max/p95 nas duas escalas, e a comparacao de theta.
- **Predicao de theta falhou (A3).** O pre-registro (`preregistro.txt` l.4) predisse |theta_lin(v2)-theta_lin(orig)| > 0,05. As quatro diferencas medidas (§4) sao 0,0498 e 0,0310 (theta_lin, 10^7 e 10^8) e 0,0485 e 0,0336 (theta_det): todas <= 0,05, **a predicao falhou nas quatro**. Isso nao e o criterio de morte (cuja perna de theta e < 0,05) mas e predicao pre-registrada refutada.
- **Comparacao com o mu publicado (A5).** v2 **nao foi medido a 10^9** (OP-927). O mu publicado 0,12652340 e a 10^9; comparar com mu(orig) a 10^7/10^8 (0,12569862; 0,12655748) e so de ordem de grandeza, nao de igualdade.
- Adotei do ator anterior `gera-copias.js`, `nulo-main.inc`, `oraculo-main.inc` (nunca rodados por ele). Unica alteracao: `nulo-main.inc` ganhou `static const i64 MAX_P=MAXP_VAL;` em escopo de arquivo (o original declara MAX_P local a main; sem isso nao compilava). O controle positivo (seed 0) valida o driver.

## 1. Montagem (etapa 0, ator s2)

Bundle anterior (s1) congelou sem `compute-ap-sucessor.cpp` (OP-921). Foi movido por `mv` (bytes preservados) para `research/tarefas/T-245/bundle-anterior-s1/bundle/` (nome `bundle` e excluido pelo validador); novo `bundle/` construido com `montar-contexto.js build` a partir do manifesto que ja declarava `origem_estado=falhou`. Conferencia: `find bundle -name '*.cpp'` -> 4 arquivos (m2_ec_fast, m2_ec_logdetrend, cornacchia-sucessor, compute-ap-sucessor); `## Referencias nao resolvidas` vazia; totalBytes 619114 < 1000000.

## 2. Metodo

Motor: g++ 15.2.0 (MinGW-W64 ucrt, Windows), `-O3 -march=native -ffp-contract=off -std=c++17`, `-DMAXP_VAL=<10^k>LL`. Copias geradas por `codigo/gera-copias.js` (sha256 LF no log da geracao: fast_orig fa809281..., fast_v2 192edba4..., logd_orig 3c54a23f..., logd_v2 c35e5fe8..., nulo efe5a42f..., oraculo e6910076...). Execucao por `codigo/roda.sh`, estatisticas por `codigo/stats.js` (percentil tipo 7, indice 0,95*(n-1), n=40, seeds 1..40; sigma amostral n-1).

## 3. Ground truth e controles (todos passaram)

- pi(10^6)=78498, pi(10^7)=664579, pi(10^8)=5761455 no campo `Total: N primes` de cada corrida (`tabelas/out_*_6|7|8.txt`) e no `GT pi(...)` do nulo.
- Controle das copias a 10^6: mu(orig)=0,12853071; mu(v2)=0,00241328 (iguais a T-239, medicao-ap-30000.txt linha EFEITO) (`out_fast_orig_6.txt`, `out_fast_v2_6.txt`).
- Controle positivo do nulo (seed 0 = sinais reais de v2) reproduz os programas v2 nos algarismos impressos: 10^7 mu -0,00074189, theta_det 1,0122, theta_lin 1,0165; 10^8 mu 0,00013127, theta_det 0,8047, theta_lin 0,8054 (`out_nulo_7|8.txt` linha `SEED 0` x `out_*_v2_*`). A 10^6 tambem (0,00241328; 0,9581; 0,9579).
- Oraculo independente (a_p por bitset de quadrados, forca bruta O(p)): [10^6,10^7] n=30: original certo 25, zero 5, errado nao-nulo 0; v2 certo 30. [9e7,1e8] n=8: original certo 7, zero 1 (p=95990131, oraculo -16039), v2 certo 8 (`out_oraculo_lo|hi.txt`). Hasse violado: 0; zeros de v2 em p=1 mod 3 ate 10^8: 3 (p=7, 13, 181), conforme T-239.
- Ressalva: o oraculo cobre 38 primos, nao 5,7 milhoes; a validade em escala vem de v2 == oraculo nessas amostras + Hasse 0.

## 4. Resultados (fonte: tabelas/out_*, tabelas/stats.txt)

mu = `Drift mu` (fast) / `mu_linear` (logdetrend) = S2/pi(X), diferenca absoluta por primo; theta_lin = linha `LINEAR (mu*pi)` de logdetrend; theta_det = `DETRENDED theta_EC` de fast.

| X | programa | mu | theta_lin (logd) | theta_det (fast) |
|---|---|---|---|---|
| 10^7 | original | 0,12569862 | 0,9667 | 0,9637 |
| 10^7 | v2 | -0,00074189 | 1,0165 | 1,0122 |
| 10^8 | original | 0,12655748 | 0,8364 | 0,8383 |
| 10^8 | v2 | 0,00013127 | 0,8054 | 0,8047 |

Nulo (40 replicas, sinais sorteados, |a_p| de v2 preservado):

| X | <mu> +- sigma | min | max | p95 (tipo 7) | z de mu(v2) | <theta_lin> +- sigma | <theta_det> +- sigma |
|---|---|---|---|---|---|---|---|
| 10^7 | 0,00112029 +- 0,0010032 | -0,00048291 | 0,00329418 | 0,00227564 | -1,86 | 0,8855 +- 0,1317 | 0,8856 +- 0,1322 |
| 10^8 | 0,000247909 +- 0,00036541 | -0,00068993 | 0,00110128 | 0,000834463 | -0,32 | 0,9186 +- 0,0705 | 0,9189 +- 0,0705 |

(z = (mu(v2) - <mu>nulo)/sigma nulo, calculo a mao a partir da tabela. sigma previsto sqrt(E[a_p^2/p]/pi): 1,2259e-3 a 10^7, 4,1654e-4 a 10^8, conferente com o sigma empirico. Os numeros desta secao foram copiados das saidas em tabelas/ (ponto decimal nas saidas, virgula aqui). O <mu> do nulo e positivo e nao nulo a 10^7 (0,00112 = 1,1 sigma); com 40 replicas isto e compativel com flutuacao, nao foi testado como vies.)

Criterio de morte:
- Perna 1 (mu(v2) > p95 do nulo): 10^7: -0,00074189 < 0,00227564 (falsa); 10^8: 0,00013127 < 0,000834463 (falsa). Tambem |mu(v2)| < p95 de |mu| nulo (mesmos p95, pois todos os p95 acima sao de |mu|=mu).
- Perna 2 (|theta_lin(v2) - theta_lin(orig)| < 0,05): 10^7: |1,0165-0,9667| = 0,0498 (verdadeira por 0,0002; theta impresso a 4 casas); 10^8: 0,0310 (verdadeira). Para theta_det: 0,0485 e 0,0336.
- A morte exigia a conjuncao; perna 1 falsa => **nao dispara**. Leitura (efeito de v2, nao da guarda isolada): a queda de mu com v2 e do tamanho do ruido do nulo; mu(orig) ~0,126 fica a ~100+ sigma do nulo. Isto e coerente com a hipotese da guarda, nao a prova (outras causas de vies que v2 tambem remova nao sao distinguidas aqui).
- Observacao: theta NAO discrimina: o desvio-padrao do theta no nulo (0,13 a 10^7, 0,07 a 10^8) e maior que as diferencas original-v2 (0,03-0,05). Theta e funcao pouco informativa nessa faixa; a diferenca de theta nao e evidencia de nada.

## 5. Tempo e carga (OP-440; informativo, nao e criterio)

Corrida a 10^8 com 5 processos monothread simultaneos (4 programas + nulo) numa maquina de 12 nucleos: carga antes da corrida `load=31` (%CPU, Win32_Processor), memoria livre 11097684 KB (`tabelas/carga_8_antes.txt`). Parede (`Tempo total` impresso por cada programa, `out_*_8.txt`): fast_orig 220,7 s, fast_v2 332,9 s, logd_orig 219,8 s, logd_v2 333,1 s; nulo 339,9 s (dos quais 333,1 s calculando a_p de v2, uma vez). Razao v2/orig = 1,51 em parede. Tempo de CPU somado NAO foi medido (o builtin `time` de Git Bash devolveu user~0 para subshells); os programas sao monothread, logo cpu ~ parede por processo, mas isso e inferencia, nao medida. 10^7: fast_orig 17,1 s, fast_v2 29,0 s, logd_orig 17,3 s, logd_v2 29,2 s, nulo 33,6 s (corrida em paralelo, carga ~20%).

## 6. Limites

- Um unico modelo nulo (sinais independentes, |a_p| preservado); nao testa dependencia entre sinais.
- p95 de 40 replicas: piso de resolucao p97,5.
- Nao se promove claim nem se retrata C-012/C-013 (escopo da tarefa).
- Binarios e copias em `/tmp/t245` (fora do repositorio); regeneraveis por `gera-copias.js` + g++ acima.
