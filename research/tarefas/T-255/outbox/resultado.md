---
id: RES-T-255
tipo_documento: avaliacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-14
atualizado_em: 2026-10-14
tarefa_id: T-255
gerado_por: agente-cientifico
---

# RES-T-255 — com theta_lin por replica FIX (M=1000), |theta_lin(v2)-theta_lin(orig)| fica abaixo do p95 do nulo nas duas escalas; o criterio de morte NAO dispara

## 0. Estado e rigor

- **Estado de execucao: `passou`** (todos os controles do pre-registro conferem; M=1000 primaria e M=2000 secundaria nas duas escalas). Rigor R2. `passou` significa que a execucao satisfez o criterio pre-registrado; **nao prova** "theta nao discrimina": delta <= p95D e ausencia de evidencia de discriminacao com uma estatistica de dispersao, e nao e potencia nem equivalencia (ver §6 e a proposta 1).
- Pre-registro: `tabelas/preregistro.txt`, sha256 (LF) = `5dc212cd8bf62e4e01731a3f5d74ea8f4086d65f6920f88279f0069af96c7e27` (comando: `tr -d '\r' < preregistro.txt | sha256sum`, calculado antes da primeira compilacao; arquivo nao alterado depois; valor gravado em `tabelas/preregistro.sha256.txt`).
- Criterio de morte (tarefa.md): "theta nao discrimina" e abandonada se, a 10^7 ou a 10^8, delta = |theta_lin(original) - theta_lin(v2)| > p95D, onde p95D = p95 tipo 7 de |theta_lin - mediana| do nulo FIX com M>=1000. Medido: 10^7 delta 0,0498 contra p95D 0,28207; 10^8 delta 0,0310 contra p95D 0,18456 (`tabelas/stats_7.txt`, `tabelas/stats_8.txt`, linha `CRITERIO DE MORTE`). **Nao dispara em nenhuma escala.**
- Criterio de OP-932 (sd de theta FIX dentro de 10 por cento do de T-245 => conclusao de T-245 intacta): sd FIX/sd T-245 = 0,13676/0,13174 = 1,0381 a 10^7 (dentro: a conclusao de T-245 fica intacta *nesse sentido* a 10^7) e 0,09276/0,070464 = 1,3164 a 10^8 (fora: o sd correto e 32 por cento MAIOR que o de T-245, sentido que reforca "theta e ruidoso"; nao o contradiz). Quocientes recomputados dos `sd` de `stats_*.txt` (FIX_PRIM) e do `sd` de T-245 `stats.txt`, linhas `7 theta_lin` e `8 theta_lin`.

## 1. Montagem (etapa 0, ator cientifico-T255-s1)

Bundle congelado por `montar-contexto.js build` (totalBytes 626640 < 1000000, `bundle/prova-contexto.md`). Os tres `.cpp` (m2_ec_logdetrend de T-211, cornacchia-sucessor de T-235, compute-ap-sucessor de T-239 — este com `origem_estado=falhou`) foram declarados em `manifesto-montagem.md` com `origem_estado` antes do primeiro build (OP-921). `T-253/outbox/tabelas/out_nulo_{7,8}.txt` (406911 e 413047 bytes) ficaram em Exclusoes (estourariam o teto); o controle cruzado com T-253 usa so `stats_prim_{7,8}.txt`. As hashes de tabelas de T-245 em `manifesto-montagem.md` foram atualizadas por `montar-contexto.js refresh` (o `build` as acusou como divergentes porque minha primeira conferencia usou bytes CRLF crus; a ferramenta hasheia normalizado) — o refresh veio antes do congelamento.

## 2. Metodo

Motor: g++ 15.2.0 (MinGW-W64 ucrt, Windows; `g++ --version`), `-O3 -march=native -ffp-contract=off -std=c++17 -DMAXP_VAL=<10^k>LL`. `nulo.cpp` gerado por `codigo/gera-copias-t255.js` (sha256 LF no `tabelas/gera-copias.log`: nulo.cpp 173f995c61b7f8a3ced860b8d49a879b2cbaf7a63ec24b128289c56a3ebda2c8; a cabeca de `nulo-t255.inc` e igual byte a byte ao prefixo de `nulo-t252.inc` de T-252: linha `cabeca(T-252, ate marca)==cabeca(T-255): true`).

Extensao (`codigo/nulo-t255.inc`): por replica FIX, `replica_fix` (mu pelo caminho de T-252, modo 1) **e** `amostras_fix` + `theta_de(sl,mu,-0.3,1.0,4000)` pelo mesmo fluxo de sinais — a mesma `theta_de` e os mesmos parametros do `SEED0`. Nulo: sinais sorteados com |a_p| de v2 preservado; a_p de v2 calculado uma vez por escala. Comando por escala: `nulo_k.exe <cache> 40 2000` (LEG 1..40 com theta, FIX 1..2000). Lancador `codigo/roda-t255.js`; estatistica `codigo/stats-t255.js` (p95 tipo 7; bootstrap percentil B=10000, xorshift64 semente 20261014 — escolha do pre-registro).

## 3. Controles (todos conferem)

Fonte de todos: `tabelas/out_nulo_7.txt`, `tabelas/out_nulo_8.txt` e `tabelas/stats_7|8.txt`.

- GT: `GT pi(10000000)=664579`, `GT pi(100000000)=5761455`; Hasse violado 0; zeros de v2 em p=1 mod 3: 3 (7, 13, 181).
- SEED0 (sinais reais de v2): 10^7 mu -0,00074189, theta_lin 1,0165; 10^8 mu 0,00013127, theta_lin 0,8054 — iguais aos de T-245 (`stats_*.txt` linha `SEED0 ... igual em 4 casas: true`). **Ressalva:** a referencia de theta so tem 4 casas (T-245 imprime `%.4f`), logo OP-932 pedia "8 decimais" e so 4 sao verificaveis; mu confere em 8.
- LEG seeds 1..40 contra as 40 linhas `SEED 1..40` de T-245 `out_nulo_{7,8}.txt`: mu igual em 8 casas **40 de 40**, theta_lin igual em 4 casas **40 de 40**, nas duas escalas (`CONTROLE LEG`). Isto valida `amostras`+`theta_de` na corrida; sd LEG da corrida 0,13174 e 0,07046 reproduzem o de T-245 `stats.txt`.
- Caminhos de mu: `mu_replica != mu_amostras` bit a bit: **0 de 2000** nas duas escalas (`FIM_FAMILIA FIX ... mu_diferente_entre_caminhos=0`).
- FIX mu M=1000 contra T-253 `stats_prim_{7,8}.txt`: 10^7 mean 5,31872e-5, sd 1,21422e-3, p95 2,06718e-3 (iguais); 10^8 mean 1,16983e-6, sd 4,10521e-4, p95 6,66908e-4 (iguais) (`CONTROLE FIX mu`).
- Determinismo: repeticao completa (`out_nulo_{7,8}_rep.txt`, V lido do cache) e identica a primeira, linha a linha, excluindo as linhas de tempo/cache/APV2/ZEROS: `cmp` sem diferencas, 2045 linhas por escala.

## 4. Resultados (fonte: `tabelas/stats_7.txt`, `tabelas/stats_8.txt`)

delta = |theta_lin(v2) - theta_lin(orig)| com theta de `out_logd_{orig,v2}_{7,8}.txt` de T-245 (linha `LINEAR (mu*pi)`, 4 casas): 10^7: |1,0165 - 0,9667| = 0,0498; 10^8: |0,8054 - 0,8364| = 0,0310.

| X | M | mean | sd | mediana | min | max | p95D (tipo 7) | IC95 boot de p95D | delta | delta/p95D | replicas D >= delta | delta > p95D |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 10^7 | 1000 (primaria) | 0,90511 | 0,13676 | 0,91793 | 0,3313 | 1,2000 | 0,28207 | [0,26117 ; 0,30920] | 0,0498 | 0,1766 | 657 de 1000 (65,70 por cento) | nao |
| 10^7 | 2000 (secundaria) | 0,90244 | 0,13757 | 0,91218 | 0,2613 | 1,2000 | 0,28782 | [0,26982 ; 0,28782] | 0,0498 | 0,1730 | 1331 de 2000 (66,55 por cento) | nao |
| 10^8 | 1000 (primaria) | 0,92720 | 0,09276 | 0,92768 | 0,4668 | 1,1990 | 0,18456 | [0,17781 ; 0,19386] | 0,0310 | 0,1680 | 718 de 1000 (71,80 por cento) | nao |
| 10^8 | 2000 (secundaria) | 0,92697 | 0,09393 | 0,92668 | 0,4668 | 1,2000 | 0,18907 | [0,18005 ; 0,19630] | 0,0310 | 0,1640 | 1453 de 2000 (72,65 por cento) | nao |

Complementares (`FIX_PRIM`): delta/sd = 0,3641 (10^7) e 0,3342 (10^8). Nulo de uma *diferenca* entre duas realizacoes independentes (pares disjuntos de sementes 2j-1, 2j): p95 de |theta_a - theta_b| = 0,38533 (10^7) e 0,23837 (10^8); pares com diferenca >= delta: 369 de 500 (73,80 por cento) e 407 de 500 (81,40 por cento). Nota: original e v2 compartilham quase todos os sinais, logo este nulo de pares e conservador *contra* "discrimina" (como dito no pre-registro); e informativo, nao e o criterio.

Predicoes do pre-registro (juizo) contra a medida: P1 (delta < p95D nas duas escalas, fracao D >= delta acima de 50 por cento): **confirmada** (65,70 e 71,80 por cento). P2 (razao sd FIX/LEG fora de 0,9-1,1 em ao menos uma escala): **confirmada** em 10^8 (1,3164), nao em 10^7 (1,0381, `sd theta FIX_PRIM / sd theta LEG` com LEG=40 replicas da corrida). P3 (distribuicao nao gaussiana, p95D maior que 1,645 sd e cauda esquerda mais pesada): **confirmada** — p95D/(1,645 sd) = 0,28207/(1,645*0,13676) = 1,25 e 0,18456/(1,645*0,09276) = 1,21 (aritmetica a mao sobre `stats_*.txt`); media abaixo da mediana (0,90511 < 0,91793; 0,92720 < 0,92768) e q05 mais distante da mediana que q95 a 10^7 (0,6668 contra 1,1155).

## 5. Anomalia (reportada antes de interpretar)

**theta_lin satura na borda superior da grade de alpha.** A funcao `theta_de` varre `a = -0.3 + t/3999`, `t=0..3999`, e devolve `a+0.5`; o teto e 1,2000. Contagem (`awk` sobre as linhas `FIX` de `out_nulo_{7,8}.txt`, coluna theta >= 1,1999): **23 de 2000 replicas a 10^7 (1,15 por cento) e 2 de 2000 a 10^8**; nenhuma na borda inferior (theta <= 0,2001: 0 e 0). O esperado era minimo interior; o observado e minimo na fronteira, onde o ranking e artefato da grade. Efeito no criterio: trunca a cauda direita de D e deixa a cauda esquerda sem teto; com 1,15 por cento das replicas no teto nao ha razao para o p95D de 10^7 mudar o sinal da conclusao (delta/p95D = 0,18), mas **nao testei** a sensibilidade do p95D a alargar a grade (nao e o objeto desta tarefa, `nulo-t255.inc` usa a grade do original). Distingue bug de fenomeno: o teto aparece tambem no programa original? Nao verificado aqui. Registrado como oportunidade em `propostas.md`.

## 6. Leitura (o que o numero sustenta e o que nao)

- Com sementes independentes e M=1000, o delta de theta_lin entre original e v2 (0,0498 e 0,0310) esta no **34,3 e 28,2 por cento inferiores** da distribuicao de |theta - mediana| do nulo (1 - 0,657 e 1 - 0,718, das contagens da tabela §4) e e 17,7 e 16,8 por cento do p95D. Isto e **compativel com** "theta nao discrimina" de T-245 (o sd do nulo, 0,137 e 0,093, e maior que delta), agora medido com sementes independentes em vez de correlacionadas; a afirmacao de T-245 nao e provada por isto.
- O que **nao** se segue: (i) delta vem de **uma** realizacao de original e **uma** de v2, com 4 casas; (ii) o nulo preserva |a_p| de **v2**, nao o do original; (iii) "dentro do nulo" nao e equivalencia nem potencia: o teste nao diz se theta *detectaria* a deriva de 0,126 por primo do original se a detectabilidade fosse medida injetando-a. Leitura (nao medida aqui): `theta_lin` subtrai `mu*pi` antes de ajustar, entao deriva linear deve ser quase invisivel a ele. A proposta 1 testa isso.
- O sinal da correcao T-245->FIX para o sd de theta e **dependente da escala**: 10^7 +3,8 por cento, 10^8 +31,6 por cento (§0); nao ha direcao fixa, como T-253 ja viu para mu (OP-931).

## 7. Tempo e carga (OP-440; informativo, nao e criterio)

Maquina: 12 nucleos logicos (inferencia da carga e do `%CPU` de `Win32_Processor`; nao medi o numero de nucleos nesta tarefa). Outras tarefas (T-256, T-257) rodaram em paralelo, carga nao controlada. Programas monothread, 2 processos simultaneos.
- **1a corrida** (a_p de v2 + LEG + FIX 2000; `tabelas/*_7.txt`, `*_8.txt`): parede 226,0 s (10^7) e 572,8 s (10^8), dos quais a_p de v2 26,7 s e 342,4 s (`APV2 tempo_s=`). Carga (`Win32_Processor.LoadPercentage`, %): antes 34 e 34; durante 100, 100, 71, 80, 39; depois 51 e 16. Memoria livre antes 13845504 e 13845480 KB. **CPU somado NAO foi medido nesta corrida**: o lancador leu `TotalProcessorTime` com virgula decimal (cultura pt-BR) e devolveu `NaN` (`tempos_7.txt`, `tempos_8.txt`); corrigido e documentado como errata no cabecalho de `roda-t255.js`.
- **2a corrida** (identica, V lido do cache, sem a_p; `tabelas/*_rep.txt`): parede 152,6 s (10^7) e 233,2 s (10^8); CPU da ultima leitura em execucao 124,1 s e 202,5 s, razao cpu/parede 0,813 e 0,868 (a ultima leitura precede o fim em ate 15 s, logo e piso). Carga antes 62 e 64 por cento; durante 23 e 22; depois 4 e 24. Memoria livre antes 13558236 e 13583032 KB.
- Custo por replica FIX com theta: (207,7 - 29,0)/2000 s = 0,089 s a 10^7 e (564,2 - 347,4)/2000 = 0,108 s a 10^8 (tempos `FIM_FAMILIA` da 1a corrida; contenção diferente entre as duas escalas).

## 8. Limites

Um unico modelo nulo (sinais independentes, |a_p| de v2 preservado); delta de uma realizacao com 4 casas; grade de alpha com teto (§5); nao ha ablacao da guarda (OP-925); nao reavalia mu (feito em T-253); nao promove claim nem retrata C-012/C-013. Binarios, cache de V e saidas brutas em tmpdir (`C:/Users/guilh/AppData/Local/Temp/t255`); regeneraveis por `gera-copias-t255.js` + g++ + `roda-t255.js`.

## 9. Digests (sha256 de bytes LF, 16 primeiros caracteres; `tr -d '\r' < arquivo | sha256sum`)

nulo-t255.inc e1193ad0113f4ddd ; gera-copias-t255.js 0dfd19b2812fcc0e ; stats-t255.js ab10d7638bafa477 ; roda-t255.js (versao corrigida) 4f0ba78ae02e8a61 ; out_nulo_7.txt a5170a3976b85f68 ; out_nulo_8.txt 5bcbe77fc567930a ; out_nulo_7_rep.txt e15478d17d27d776 ; out_nulo_8_rep.txt d5e490ddf05628bb ; stats_7.txt 943fef56b7a15a13 ; stats_8.txt e9e63983bcc50aef. Comando que gera as estatisticas: `node codigo/stats-t255.js out_nulo_k.txt out_logd_orig_k.txt out_logd_v2_k.txt out_nulo_T245_k.txt stats_prim_T253_k.txt stats_T245.txt k 1000`.

## 10. A estrutura abstrata se aplica a outra frente?

**Sim.** Estrutura: "estatistica secundaria (theta) medida em uma realizacao e comparada a um sd de nulo calculado com replicas correlacionadas" — o defeito de semente de OP-931 corrige o sd, mas o sentido e o tamanho da correcao dependem da escala (+3,8 e +31,6 por cento aqui). Frentes candidatas: qualquer estatistica de T-249/T-254 que reutilize o nulo correlacionado. Custo real de testar: ordem de minutos por escala (0,09-0,11 s por replica, §7) mais a_p uma vez. Risco de falsa analogia: o sinal do viés varia com a escala e com a estatistica; nao se transfere o sentido, so a necessidade de refazer o nulo.
