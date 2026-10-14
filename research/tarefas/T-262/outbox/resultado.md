---
id: RES-T-262
tipo_documento: avaliacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-14
atualizado_em: 2026-10-14
tarefa_id: T-262
gerado_por: agente-cientifico
---

# RES-T-262 — theta_lin e cego a deriva aditiva por primo (F = 0 nos 10 pontos com deriva da grade, nas duas escalas); o ramo (ii) do criterio de morte DISPARA

## 0. Estado e rigor

- **Estado de execucao: `passou`** (controles (a)-(f) do pre-registro conferem, abaixo). Rigor R2. **O criterio de morte da tarefa disparou pelo ramo (ii)** (ver §4); a execucao e entregue com essa declaracao e a transicao terminal fica com o revisor-critico. `passou` significa so que a execucao satisfez o pre-registro.
- Pre-registro: `tabelas/preregistro.txt`, sha256 (LF) `f7c0e7b108469aaf54db10656381b9bf452dbab71e88cc5fe719a9e61ade074e` (comando `tr -d '\r' < preregistro.txt | sha256sum`), gravado em `tabelas/preregistro.sha256.txt` antes da primeira compilacao (`gera-copias.log` e os binarios sao posteriores). Predicoes P1-P4 foram escritas antes de qualquer theta com deriva.
- Todos os `.cpp` (m2_ec_logdetrend T-211, cornacchia-sucessor T-235, compute-ap-sucessor T-239 com `origem_estado=falhou`) foram declarados com `origem_estado` em `manifesto-montagem.md` antes do primeiro build (OP-921); bundle `totalBytes` 898740 < 1000000.

## 1. Metodo

g++ 15.2.0 (MinGW-W64 ucrt; `g++ --version`), `-O3 -march=native -ffp-contract=off -std=c++17 -DMAXP_VAL=<10^k>LL`. `nulo.cpp` por `codigo/gera-copias-t262.js` (cabeca de `nulo-t255.inc` verbatim ate a marca de T-255; sha256 no `tabelas/gera-copias.log`). Replicas FIX sementes 1..1000 (as de T-255), pareadas com a mesma semente sem deriva. Variantes: A deriva aditiva `v=(±|v|)+mu_inj` com `mu=S2/total` recalculado (criterio); B deriva por desequilibrio de sinais; C = A com `mu` da replica sem deriva (controle positivo); W = C na grade larga `theta_de(...,-0.3,2.0,7999)` (passo identico; contem a grade original bit a bit: `node -e` conferiu 4000 de 4000 pontos). Grade `mu_inj`: 0, 0,0005, 0,001, 0,002, 0,005, 0,01, 0,02, 0,05, 0,10, mu_orig, 0,13; mu_orig = 0,12569862 (10^7) e 0,12655748 (10^8) (`mu_linear` de `out_logd_orig_{7,8}.txt` de T-245). Limiar: p95D de T-255 (0,28207 e 0,18456); F = fracao com `|theta_com - theta_sem| > p95D`. Estatistica: `codigo/stats-t262.js`; saidas `tabelas/stats_7.txt`, `tabelas/stats_8.txt`; brutos `tabelas/out_<k>_<A|B|C|Wlo|Whi|V>.txt`; lancador `codigo/roda-t262.js`.

## 2. Controles (fonte: `tabelas/stats_{7,8}.txt`, linhas `CONTROLE`)

- (a) GT `pi(10^7)=664579`, `pi(10^8)=5761455`; Hasse 0; zeros de v2 em p=1 mod 3: 7, 13, 181 (3).
- (b) SEED0: mu e theta_lin de v2 iguais a T-245/T-255 nos 5 fragmentos de cada escala (-0,00074189 / 1,0165; 0,00013127 / 0,8054).
- (c) base == T-255 FIX (theta a 6 casas e `mu_amostras` a `%.10e`, em texto): 1000 de 1000 (A, B, C) e 500 de 500 (Wlo, Whi) em cada escala. p95D recomputado = 0,28207 e 0,18456, iguais a T-255 a 5 casas.
- (d) `mu_inj=0`: 0 diferencas de theta e de mu em A, B, C e W, nas duas escalas.
- (e) deriva realizada em A: `|media(mu_com-mu_sem) - mu_inj|` ≤ 7,1e-13 em todos os pontos (limiar 1e-8).
- (f) controle positivo: max F de C = 50,00 por cento (10^7) e 84,20 por cento (10^8), acima de 20 por cento: o instrumento enxerga deriva quando `mu` nao a absorve.

## 3. Resultados

**Variante A (criterio).** F = 0,00 por cento (0 de 1000; Wilson95 [0,00 ; 0,38]) em todos os `mu_inj` > 0 e nas duas escalas; `|Delta theta|` maximo = 0,00000 (a 5 casas) em todos os pontos; incluindo mu_orig (`A g=9`). Mecanismo, confirmado pelo numero: `S2(x) = S2_0(x) + mu_inj*pi(x)` e `mu = mu_0 + mu_inj`, logo `d(x)` e igual em aritmetica exata; a diferenca medida e zero na impressao de 6 casas do theta (que cobre o passo da grade 1/3999 = 2,5006e-4; `theta` identico em 6 casas, 11000 linhas DER A por escala, 10000 com deriva; `grep -c "^DER A" tabelas/out_7_A.txt`).

**Variante C (deriva nao subtraida).** F por escala (Wilson95 em `stats_*.txt`): 10^7: 3,3 / 4,1 / 6,8 / 19,5 / 41,1 / 49,6 / 50,0 / 50,0 / 50,0 / 50,0 por cento nos `mu_inj` 0,0005 ... 0,13; 10^8: 3,8 / 12,7 / 41,2 / 79,8 / 84,2 e 84,2 constante dai em diante.

**Variante W (grade larga, mesmo pareamento).** 10^7: F = 3,2 / 4,0 / 7,2 / 19,7 / 49,9 / 79,3 / 92,1 / 93,7 / 94,3 / 94,3 por cento; 10^8: 3,8 / 12,7 / 41,2 / 84,2 / 97,0 / 99,4 / 99,8 / 99,9 / 100,0 / 100,0 por cento.

**Curva de potencia (menor `mu_inj` da grade com F ≥ 80 por cento; linha `CURVA DE POTENCIA`).**

| escala | A (criterio) | B | C (grade original) | W (grade larga) |
|---|---|---|---|---|
| 10^7 | nao atingido (F = 0) | nao atingido (max 7,8 por cento) | nao atingido (max 50,0 por cento) | 0,05 (F 92,1 por cento) |
| 10^8 | nao atingido (F = 0) | nao atingido (max 4,90 por cento em mu_orig; `grep "^B g=" tabelas/stats_8.txt`) | 0,01 (F 84,2 por cento) | 0,005 (F 84,2 por cento) |

**Variante B (secundaria, nao e criterio).** F cresce com `mu_inj` (10^7: 0,5 ... 7,8 por cento; 10^8: 0,2 a 4,9 por cento; em mu_orig 6,90 por cento a 10^7 e 4,90 por cento a 10^8). Trocar sinais muda a realizacao do ruido, nao so a deriva: F de B mede perturbacao de ruido misturada com deriva (a deriva em si e absorvida pelo `mu`, como em A). Nao se separa as duas aqui.

## 4. Criterio de morte (tarefa.md, aplicado como escrito a A)

- Ramo (i): para `mu_inj = mu(original)`, F = 0,00 por cento em 10^7 e 10^8, nao e > 5 por cento. **Nao dispara.**
- Ramo (ii): em todos os `mu_inj` da grade F fica dentro de 3 pontos percentuais de F(0) = 0 (max F = 0,00 por cento nas duas escalas, linhas `CRITERIO DE MORTE`). **Dispara.**
- Leitura: theta_lin, como definido e medido, e cego a deriva aditiva por primo, por construcao algebrica (nao por falta de potencia estatistica). "theta nao discrimina" (T-245/T-255) deixa de ser ausencia de evidencia e passa a propriedade medida **para esse tipo de deriva**; consequencia: a igualdade de theta_lin entre original e v2 nao e evidencia de que tenham a mesma deriva. Nao decide se a deriva do original e aditiva (a do original vem de `a_p` enviesados; B mostra que sob desequilibrio de sinais a resposta nao e nula mas e confundida com ruido).

## 5. Anomalias (reportadas antes de interpretar)

1. **A saturacao do teto (OP-933) cria um patamar artificial de F na variante C.** Esperado: F crescente ate ~100 por cento. Observado: 50,00 por cento (10^7) e 84,20 por cento (10^8) constantes a partir de `mu_inj` 0,05 e 0,01. Mecanismo (verificado nos numeros): com deriva grande `theta` fica no teto 1,2 em 1000 de 1000 replicas (coluna `teto ... com-deriva 1000`), logo `Delta = 1,2 - theta_base`; `Delta > p95D` equivale a `theta_base < 1,2 - p95D`. A 10^7, `1,2 - 0,28207 = 0,91793` e exatamente a mediana da base (0,91793): F = P(theta_base < mediana) = 50 por cento. Em palavras: o p95D de T-255 a 10^7 coincide com a distancia da mediana ao teto, o que sugere que o teto participa da determinacao de p95D (11 de 1000 replicas no teto: `SATURACAO base`). A 10^8 nao ha replica base no teto (0 de 1000) e 1,2 - 0,18456 = 1,01544 e o quantil 84,2 por cento da base. Em W (teto 2,2, 0 replicas no teto), F sobe a 94,3 e 100,0 por cento. Efeito da saturacao sobre a medida: **trunca o salto de C** (media de Delta 0,295 contra 0,491 em W a 10^7 em mu_orig) e **cria o patamar**; a curva de potencia em C subestima a de W (nao atinge 80 por cento a 10^7; 0,01 contra 0,005 a 10^8). Sobre o criterio (variante A): nenhum efeito, `Delta = 0` independe do teto; mas o p95D usado como limiar depende dele a 10^7: p95D_W = 0,28910 contra 0,28207 (razao 1,0249), na grade larga o maximo da base sobe de 1,2000 a 1,3538 (13 replicas deslocadas, `GRADE LARGA`), a 10^8 nada muda (razao 1,0000, 1000 de 1000 iguais). P4 do pre-registro (p95D_W ≥ p95D de T-255 a 10^7) confirmada.
2. F de A e exatamente zero, nao "pequeno": 10000 pares com deriva sem diferenca em 6 casas por escala. Distinguindo bug de fenomeno: (d) mostra caminho de codigo identico em `mu_inj=0`; C e W (mesmas amostras, `mu` nao subtraido) respondem fortemente; (e) mostra que a deriva entrou. Logo e fenomeno algebrico, nao deriva nao injetada.

## 6. Predicoes do pre-registro

P1 (A: F = 0): **confirmada**. P2 (C cresce; a 10^7 limitada pelo teto; F_W ≥ F_C): **confirmada** (50,0 contra 94,3 por cento). P3 (B: F nao nula e crescente): **confirmada** (ate 7,8 por cento; sem separar deriva de ruido). P4: **confirmada** a 10^7 (§5).

## 7. Tempo e carga (OP-440; informativo)

Maquina de 12 nucleos logicos (`Get-CimInstance Win32_Processor`, campo `NumberOfLogicalProcessors` = 12), compartilhada. Fase V (a_p de v2 e cache, 2 processos): parede 1262,8 s (`APV2 tempo_s` 743,7 a 10^7; 1231,0 a 10^8); `LoadPercentage` 100 antes e durante, CPU somado lido 448,8 s (subestima). Primeira tentativa com prioridade abaixo do normal ficou faminta (CPU 3,5 s em 4 min com carga 100): errata em `roda-t262.js`; prioridade normal desde entao. Fase F (10 fragmentos em paralelo): parede 2326,8 s; CPU somado da ultima leitura 14435,6 s, razao `cpu/parede` ≥ 14435,6/2326,8 = 6,20 nucleos efetivos (piso; fonte `tabelas/tempos_F78.txt`); `LoadPercentage` 99, 80, 97 nas ultimas leituras (`tabelas/carga_F78.txt`). Custo CPU previsto no pre-registro [juizo] ~5500 s por escala; medido ≈ 14436 s para as duas escalas juntas (a estimativa nao e comparavel em forma, so em ordem de grandeza).

## 8. Limites

Um unico modelo nulo; p95D de T-255; so duas formas de deriva (aditiva e por sinais); A e algebricamente cega (o que mede e o `mu*pi` subtraido por theta_lin, nao a estimativa estatistica); B nao separa deriva de ruido; a deriva do original nao e dessas formas; nao promove claim nem retrata C-012/C-013. Binarios e cache de V em tmpdir (`C:/Users/guilh/AppData/Local/Temp/t262`), regeneraveis por `gera-copias-t262.js` + g++ + `roda-t262.js V` e `F`.

## 9. Impedimento de processo

A lease de reivindicacao (5 min, `CLAIM_TTL_MS`) expirou antes de `reivindicada -> executando` (eu havia filtrado o token da saida com `grep`); nao ha aresta de readquirir. Registrado como `OP-935`; a tarefa esta `bloqueada` por ela e a reabertura (`--superar-bloqueio`) e decisao de quem nao seja eu. As medicoes foram feitas com a tarefa em `reivindicada`/`bloqueada`; nenhuma transicao `executando -> resultado_entregue` foi registrada.

## 10. A estrutura abstrata se aplica a outra frente?

**Sim.** Estrutura: "estatistica que subtrai um ajuste linear estimado dos proprios dados e invariante a uma familia inteira de perturbacoes (aqui deriva aditiva), logo comparar seu valor entre dois objetos nao testa a perturbacao"; e "limiar construido de uma distribuicao truncada por teto de grade". Frentes candidatas: qualquer estatistica de T-249/T-254 que subtraia `mu*pi` ou ajuste de tendencia; o p95D de qualquer theta com teto de grade (OP-933). Custo real de testar: ordem de minutos a uma hora por escala (§7) mais a_p uma vez. Risco de falsa analogia: a invariancia depende de a perturbacao ser exatamente linear em `pi(x)`; perturbacao nao linear (ex.: `C*log X`, que T-245 chama de correta) nao esta coberta.
